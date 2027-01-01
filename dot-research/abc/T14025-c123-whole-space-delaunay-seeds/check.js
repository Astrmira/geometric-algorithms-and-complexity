// Packet 267 exact local reflection physical lift mixtures.
let assertions=0,banks=0,lpCases=0,lpCandidates=0,decompNodes=0,recessionNodes=0,actualCenters=0,boundedCones=0,unboundedCones=0,trueHullRays=0,trueVorVertices=0,pointChecks=0,shrunkChecks=0,infiniteExteriorHits=0,tiedQueries=0;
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

function feasibleVertex(A,d){
 const rows=A.map(([a,b])=>intRow(a,b));
 for(let ids of choose(A.length,d)){
   const M=ids.map(i=>rows[i].slice(0,d)),h=ids.map(i=>rows[i][d]),D=det(M);if(!D)continue;
   const c=Array.from({length:d},(_,j)=>R(det(M.map((row,i)=>row.map((x,k)=>k===j?h[i]:x))),D));
   if(fea(A,c))return c;
 }
 return null;
}
const eta=R(1,2);
function containsShrunk(a,y){
 const rr=norm2(a),dd=norm2(y);
 if(cmp(rr,mul(sq(eta),dd))<=0)return false;
 const gap=add(sub(mul(R(2),dot(a,y)),dd),mul(sq(eta),dd));
 return cmp(gap,z)>0&&cmp(sq(gap),mul(mul(R(4),sq(eta)),mul(rr,dd)))>0;
}
function halfContains(r,y){let b=dot(r,y);return cmp(b,z)>0&&cmp(sq(b),mul(sq(eta),mul(norm2(r),norm2(y))))>0}
function rays(A,h,r,d){
 if(cmp(norm2(r),z)===0)return [];
 const hr=dot(h,r);ok(cmp(hr,z)>0,"positive recession normalizer");
 const rec=A.map(([a])=>[a,z]),B=[...rec,[h,one],[scale(h,R(-1)),R(-1)]],v=scale(r,div(one,hr));
 let D=decompose(B,v,d);ok(cmp(norm2(D.rec),z)===0,"compact slice no recession");
 const out=D.verts.map(([_,v])=>v);
 for(let v of out){
   ok(fea(rec,v)&&cmp(dot(h,v),one)===0,"actual normalized recession ray");
   const act=rec.filter(([a])=>cmp(dot(a,v),z)===0).map(([a])=>a);
   ok(rref(act,d).rank===d-1,"true physical hull facet rank");
   trueHullRays++;
 }
 return out;
}
function check(P0){
 const P=P0.map(a=>a.map(v=>R(v))),N=P.length,d=P[0].length;
 const qin=scale(P.reduce((a,q)=>vecadd(a,q),zero(d)),R(1,N)); // finite test only, proof uses simplex centroid for bits.
 ok(rref(P.slice(1).map(q=>vecsub(q,P[0])),d).rank===d,"full dim");
 const Q=[];
 for(let [i,j] of choose(N,2))Q.push({x:scale(vecadd(P[i],P[j]),R(1,2)),inside:true});
 for(let i=0;i<5;i++){
  let w=P.map((_,j)=>R(1+(i*3+j*5)%7)),s=sum(w);Q.push({x:P.reduce((a,p,j)=>vecadd(a,scale(p,div(w[j],s))),zero(d)),inside:true});
 }
 for(let j=0;j<d;j++)for(let s of [-1,1]){
  Q.push({x:scale(unit(d,j),R(10*s)),inside:false});
  Q.push({x:scale(unit(d,j),R(100*s)),inside:false});
  Q.push({x:vecadd(scale(unit(d,j),R(10*s)),scale(unit(d,(j+1)%d),R(3))),inside:false});
 }
 const groups=new Map();
 for(let {x,inside} of Q){
  const dd=P.map(p=>dist2(p,x)),m=dd.reduce((a,b)=>cmp(a,b)<=0?a:b);if(cmp(m,z)===0)continue;
  const ids=P.map((p,i)=>i).filter(i=>cmp(dd[i],m)===0);if(ids.length>1)tiedQueries++;
  for(let i of ids){const y=vecsub(x,P[i]),S=sector(y,d),key=i+":"+S.key;if(!groups.has(key))groups.set(key,{i,S,Y:[]});groups.get(key).Y.push({y,inside})}
 }
 for(let {i,S,Y} of groups.values()){
  const p=P[i],h=vecsub(p,qin),A=P.filter((_,j)=>j!==i).map(q=>{let a=vecsub(q,p);return [scale(a,R(2)),norm2(a)]});
  const rec=A.map(([a])=>[a,z]),ray=feasibleVertex([...rec,...S.B,[S.w,one],[scale(S.w,R(-1)),R(-1)]],d);
  let V=[],Rays=[];
  if(ray!==null){
   unboundedCones++;
   Rays=rays(A,h,ray,d);
   for(let {y} of Y)ok(halfContains(ray,y),"actual unbounded cone shrunk halfspace");
  }else{
   boundedCones++;const c=LP([...A,...S.B],S.w),out=decompose(A,c,d);
   V=out.verts.map(([_,v])=>v);Rays=rays(A,h,out.rec,d);
   for(let {y} of Y){ok(cmp(dot(S.w,c),dot(S.w,y))>=0,"bounded cone optimum");ok(containsShrunk(c,y),"actual bounded cone shrunk empty ball");}
  }
  for(let v of V){
   const act=A.filter(([a,b])=>cmp(dot(a,v),b)===0).map(([a])=>a);
   ok(rref(act,d).rank===d,"actual full Voronoi vertex");
   for(let q of P)ok(cmp(dist2(q,vecadd(p,v)),norm2(v))>=0,"actual empty sphere");
   trueVorVertices++;
  }
  for(let r of Rays)for(let q of P)ok(cmp(dot(r,vecsub(q,p)),z)<=0,"actual hull outward halfspace empty");
  for(let {y,inside} of Y){
   const hits=v=>cmp(mul(R(2),dot(v,y)),norm2(y))>0;
   const fh=V.some(hits),ih=Rays.some(r=>cmp(dot(r,y),z)>0);
   ok(fh||ih,"strict finite/infinite center seed");
   if(inside)ok(fh&&!ih,"hull query only finite");else if(ih)infiniteExteriorHits++;
   pointChecks++;
   const tests=[y,scale(y,R(5,4)),scale(y,R(3,4))];
   for(let j=0;j<d;j++){
    let q=cmp(y[j],z)<0?neg(y[j]):y[j];
    if(cmp(q,z)>0){tests.push(vecadd(y,scale(unit(d,j),div(q,R(4)))));tests.push(vecsub(y,scale(unit(d,j),div(q,R(4)))))}
   }
   for(let x of tests){ok(cmp(dist2(x,y),mul(sq(eta),norm2(y)))<0,"actual inside rational shrunk target");
    ok(V.some(v=>cmp(mul(R(2),dot(v,x)),norm2(x))>0)||Rays.some(r=>cmp(dot(r,x),z)>0),"true entire-target sample cover");
    shrunkChecks++;
   }
  }
 }
 banks++;
}
check([[0,0],[2,0],[0,2],[2,2],[1,1]]);
check([[-2,0],[2,0],[0,-2],[0,2],[1,1]]);
check([[0,0,0],[2,0,0],[0,2,0],[0,0,2],[1,1,1]]);
check(Array.from({length:8},(_,i)=>[(i&1)?1:-1,(i&2)?1:-1,(i&4)?1:-1]));
console.log(JSON.stringify({scope:"278 exact unbounded/finite cone LP, actual hull extreme rays and whole-space strict shrunk covers",banks,boundedCones,unboundedCones,lpCases,lpCandidates,decompNodes,recessionNodes,trueHullRays,trueVorVertices,pointChecks,shrunkChecks,infiniteExteriorHits,tiedQueries,assertions}));
