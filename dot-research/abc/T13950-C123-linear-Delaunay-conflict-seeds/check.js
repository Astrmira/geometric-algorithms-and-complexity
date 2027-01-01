// Packet 267 exact local reflection physical lift mixtures.
let assertions=0,banks=0,lpCases=0,lpCandidates=0,decompNodes=0,recessionNodes=0,actualCenters=0,seedTests=0,tiedQueries=0,sitesTested=0,direct4=0;
function ok(x,m){assertions++;if(!x)throw Error(m)}
const abs=x=>x<0n?-x:x;
function gcd(x,y){x=abs(x);y=abs(y);while(y){let t=x%y;x=y;y=t}return x||1n}
function R(a,b=1n){a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}let g=gcd(a,b);return [a/g,b/g]}
const add=(a,b)=>R(a[0]*b[1]+a[1]*b[0],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>R(a[0]*b[0],a[1]*b[1]),div=(a,b)=>R(a[0]*b[1],a[1]*b[0]),sq=a=>mul(a,a);
const cmp=(a,b)=>{let z=a[0]*b[1]-b[0]*a[1];return z<0n?-1:z===0n?0:1};
const sum=X=>X.reduce(add,R(0));
const mix=(a,b,t)=>a.map((x,i)=>add(mul(sub(R(1),t),x),mul(t,b[i])));


const z=R(0),one=R(1),dot=(a,b)=>sum(a.map((x,i)=>mul(x,b[i]))),vecsub=(a,b)=>a.map((x,i)=>sub(x,b[i])),vecadd=(a,b)=>a.map((x,i)=>add(x,b[i])),scale=(a,t)=>a.map(x=>mul(x,t)),norm2=a=>dot(a,a),dist2=(a,b)=>norm2(vecsub(a,b)),zero=d=>Array(d).fill(z),unit=(d,i)=>Array.from({length:d},(_,j)=>R(i===j?1:0));
const absR=a=>a[0]<0n?neg(a):a,lc=(a,b)=>a/gcd(a,b)*b;
function vecEq(a,b,m){a.forEach((x,i)=>ok(cmp(x,b[i])===0,m))}
function floorR(a){let q=a[0]/a[1];return a[0]<0n&&a[0]%a[1]!==0n?q-1n:q}
function det(A){
 let M=A.map(r=>r.slice()),n=M.length,prev=1n,sgn=1n;
 for(let k=0;k<n-1;k++){
  let j=k;while(j<n&&M[j][k]===0n)j++;if(j===n)return 0n;
  if(j!==k){[M[j],M[k]]=[M[k],M[j]];sgn=-sgn}
  const p=M[k][k];
  for(let i=k+1;i<n;i++)for(let j=k+1;j<n;j++)M[i][j]=(M[i][j]*p-M[i][k]*M[k][j])/prev;
  for(let i=k+1;i<n;i++)M[i][k]=0n;prev=p;
 }
 return sgn*M[n-1][n-1];
}
function* choose(n,k,j=0,s=[]){if(k===0){yield s;return}for(let i=j;i<=n-k;i++)yield*choose(n,k-1,i+1,[...s,i]);}
function intRow(row,b){const X=[...row,b],D=X.reduce((a,v)=>lc(a,v[1]),1n);return X.map(v=>v[0]*(D/v[1]));}
function rref(A,d){
 let M=A.map(a=>a.slice()),piv=[],i=0;
 for(let j=0;j<d&&i<M.length;j++){
  let k=i;while(k<M.length&&cmp(M[k][j],z)===0)k++;
  if(k===M.length)continue;[M[k],M[i]]=[M[i],M[k]];
  M[i]=scale(M[i],div(one,M[i][j]));
  for(let l=0;l<M.length;l++)if(l!==i)M[l]=vecsub(M[l],scale(M[i],M[l][j]));
  piv.push(j);i++;
 }
 return {M,piv,rank:i};
}
function nullVec(A,d){const rr=rref(A,d),j=Array.from({length:d},(_,i)=>i).find(i=>!rr.piv.includes(i)),w=unit(d,j);rr.piv.forEach((k,i)=>w[k]=neg(rr.M[i][j]));return w;}
function fea(A,c){return A.every(([a,b])=>cmp(dot(a,c),b)<=0)}
function LP(A,w){
 const d=w.length,rows=A.map(([a,b])=>intRow(a,b));let best=null,bval=null;
 for(let ids of choose(A.length,d)){
  const M=ids.map(i=>rows[i].slice(0,d)),b=ids.map(i=>rows[i][d]),D=det(M);if(D===0n)continue;
  const c=Array.from({length:d},(_,j)=>R(det(M.map((row,i)=>row.map((x,k)=>k===j?b[i]:x))),D));lpCandidates++;
  if(!fea(A,c))continue;const val=dot(w,c);
  if(best===null||cmp(val,bval)>0){best=c;bval=val;}
 }
 ok(best!==null,"bounded exact LP vertex");lpCases++;
 return best;
}
function decompose(A,c,d,parentRank=-1){
 decompNodes++;ok(fea(A,c),"original Voronoi feasible");
 const act=A.filter(([a,b])=>cmp(dot(a,c),b)===0).map(([a])=>a),rank=rref(act,d).rank;
 ok(rank>parentRank,"active rank strictly increases");
 if(rank===d){actualCenters++;return {verts:[[one,c]],rec:zero(d)};}
 const w=nullVec(act,d);ok(act.every(a=>cmp(dot(a,w),z)===0)&&cmp(norm2(w),z)>0,"null active direction");
 let lo=null,hi=null;
 for(let [a,b] of A){
  const r=dot(a,w),g=sub(b,dot(a,c));
  if(cmp(r,z)>0){let t=div(g,r);if(hi===null||cmp(t,hi)<0)hi=t;}
  if(cmp(r,z)<0){let t=div(g,r);if(lo===null||cmp(t,lo)>0)lo=t;}
 }
 ok(lo!==null||hi!==null,"pointed cell");
 ok((lo===null||cmp(lo,z)<0)&&(hi===null||cmp(hi,z)>0),"strict initial interval");
 let out;
 if(lo!==null&&hi!==null){
  const a=decompose(A,vecadd(c,scale(w,lo)),d,rank),b=decompose(A,vecadd(c,scale(w,hi)),d,rank),la=div(hi,sub(hi,lo)),lb=div(neg(lo),sub(hi,lo));
  out={verts:[...a.verts.map(([l,v])=>[mul(l,la),v]),...b.verts.map(([l,v])=>[mul(l,lb),v])],rec:vecadd(scale(a.rec,la),scale(b.rec,lb))};
 }else{
  recessionNodes++;const t=lo===null?hi:lo,a=decompose(A,vecadd(c,scale(w,t)),d,rank);
  out={verts:a.verts,rec:vecadd(a.rec,scale(w,neg(t)))};
 }
 ok(out.verts.length<=2**(d-rank),"constant leaf count");
 ok(cmp(sum(out.verts.map(([l])=>l)),one)===0&&out.verts.every(([l])=>cmp(l,z)>=0),"convex weights");
 const res=vecadd(out.rec,out.verts.reduce((x,[l,v])=>vecadd(x,scale(v,l)),zero(d)));vecEq(c,res,"exact decomposition");
 ok(A.every(([a])=>cmp(dot(a,out.rec),z)<=0),"exact recession");
 return out;
}
function sector(y,d){
 let j=0;for(let i=1;i<d;i++)if(cmp(absR(y[i]),absR(y[j]))>0)j=i;
 const r=absR(y[j]),s=cmp(y[j],z)>0?1:-1,base=scale(unit(d,j),R(s)),m=8*d;
 let B=[[scale(base,R(-1)),z]],w=base.slice(),key=j+":"+s;
 for(let i=0;i<d;i++)if(i!==j){
  const bin=floorR(mul(R(m),div(y[i],r))),lo=R(bin,BigInt(m)),hi=R(bin+1n,BigInt(m));key+=":"+bin;
  B.push([vecsub(unit(d,i),scale(base,hi)),z],[vecsub(scale(unit(d,i),R(-1)),scale(base,neg(lo))),z]);
  w[i]=div(add(lo,hi),R(2));
 }
 return {key,B,w};
}
function check(P0,doLP=true){
 const P=P0.map(a=>a.map(v=>Array.isArray(v)?v:R(v))),N=P.length,d=P[0].length;
 ok(rref(P.slice(1).map(q=>vecsub(q,P[0])),d).rank===d,"full-dimensional stock");
 let L=z;for(let i=0;i<d;i++){let lo=P[0][i],hi=lo;for(let p of P){if(cmp(p[i],lo)<0)lo=p[i];if(cmp(p[i],hi)>0)hi=p[i]}if(cmp(sub(hi,lo),L)>0)L=sub(hi,lo);}
 const Q=[];
 for(let i=0;i<N;i++)for(let j=0;j<i;j++){Q.push(scale(vecadd(P[i],P[j]),R(1,2)));if((i+j)%2===0)Q.push(vecadd(scale(P[i],R(1,4)),scale(P[j],R(3,4))));}
 for(let k=0;k<6;k++){
  let ws=Array.from({length:N},(_,i)=>R(1+((i*7+k*3)%5))),w=sum(ws);Q.push(P.reduce((a,p,i)=>vecadd(a,scale(p,div(ws[i],w))),zero(d)));
 }
 const groups=new Map();
 for(let x of Q){
  const ds=P.map(p=>dist2(x,p)),q=ds.reduce((a,b)=>cmp(a,b)<=0?a:b);if(cmp(q,z)===0)continue;
  const ns=P.map((p,i)=>i).filter(i=>cmp(ds[i],q)===0);if(ns.length>1)tiedQueries++;
  for(let i of ns){
   const y=vecsub(x,P[i]),S=sector(y,d),key=i+":"+S.key;
   if(!groups.has(key))groups.set(key,{i,S,ys:[]});groups.get(key).ys.push(y);sitesTested++;
  }
 }
 for(let {i,S,ys} of groups.values()){
  const A=P.filter((_,j)=>i!==j).map(q=>{let a=vecsub(q,P[i]);return [scale(a,R(2)),norm2(a)]});
  const box=[];for(let k=0;k<d;k++)box.push([unit(d,k),L],[scale(unit(d,k),R(-1)),L]);
  const B=[...A,...S.B,...box];
  const seeds=new Map();
  if(doLP){
   const c=LP(B,S.w),out=decompose(A,c,d);for(let v of out.verts)seeds.set(v[1].map(x=>x.join("/")).join(","),v[1]);
   for(let y of ys){
    ok(fea(B,y),"query satisfies chosen LP");
    ok(cmp(dot(S.w,c),dot(S.w,y))>=0,"LP optimum covers scalar");
    const xy=dot(c,y);ok(cmp(mul(R(2),xy),norm2(y))>0,"strict elementary seed ball");
    ok(cmp(dot(out.rec,y),z)<=0,"convex hull recession sign");
   }
  }else{
   for(let y of ys){const out=decompose(A,y,d);for(let v of out.verts)seeds.set(v[1].map(x=>x.join("/")).join(","),v[1]);direct4++;
    ok(cmp(dot(out.rec,y),z)<=0,"4D recession sign");}
  }
  for(let b of seeds.values()){
   const act=A.filter(([a,h])=>cmp(dot(a,b),h)===0).map(([a])=>a);
   ok(rref(act,d).rank===d,"actual full Voronoi vertex");
   for(let j=0;j<N;j++)ok(cmp(dist2(vecadd(b,P[i]),P[j]),norm2(b))>=0,"true empty Delaunay ball");
  }
  for(let y of ys){
   const x=vecadd(P[i],y);
   ok([...seeds.values()].some(b=>cmp(dist2(x,vecadd(P[i],b)),norm2(b))<0),"certified actual strict Delaunay seed");
   seedTests++;
  }
 }
 banks++;
}
check([[0,0],[2,0],[0,2],[2,2],[1,1]]);
check([[0,0],[3,0],[0,4],[2,1]]);
check([[0,0,0],[2,0,0],[0,2,0],[0,0,2],[1,1,1]]);
check([[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]]);
check(Array.from({length:8},(_,i)=>[(i&1)?1:-1,(i&2)?1:-1,(i&4)?1:-1]));
check([Array(4).fill(0),...Array.from({length:4},(_,i)=>Array.from({length:4},(_,j)=>i===j?1:0))],false);
check(Array.from({length:8},(_,i)=>Array.from({length:4},(_,j)=>j===(i>>1)?(i%2?1:-1):0)),false);
console.log(JSON.stringify({scope:"274 rational LP enumeration + active-rank original-cell decomposition and true Delaunay seed coverage",banks,lpCases,lpCandidates,decompNodes,recessionNodes,actualCenters,seedTests,tiedQueries,sitesTested,direct4,assertions}));
