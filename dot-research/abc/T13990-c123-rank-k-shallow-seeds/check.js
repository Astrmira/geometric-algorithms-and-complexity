// Packet 267 exact local reflection physical lift mixtures.
let assertions=0,banks=0,lpCases=0,lpCandidates=0,decompNodes=0,recessionNodes=0,actualCenters=0,seedTests=0,trimmedTests=0,halfOnly=0,branchChecks=0,branchNodes=0,shallowChecks=0;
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

function violationLP(A,H,w,budget){
 const B=[...A,...H],d=w.length,rows=B.map(([a,b])=>intRow(a,b));let best=null,bval=null;
 for(let ids of choose(B.length,d)){
  const M=ids.map(i=>rows[i].slice(0,d)),b=ids.map(i=>rows[i][d]),D=det(M);if(D===0n)continue;
  const c=Array.from({length:d},(_,j)=>R(det(M.map((row,i)=>row.map((x,k)=>k===j?b[i]:x))),D));lpCandidates++;
  if(!fea(H,c)||A.filter(([a,b])=>cmp(dot(a,c),b)>0).length>budget)continue;
  const val=dot(w,c);if(best===null||cmp(val,bval)>0){best=c;bval=val;}
 }
 ok(best!==null,"bounded exact violation LP");lpCases++;
 return best;
}
function solveSquare(A,b){
 const rows=A.map((r,i)=>intRow(r,b[i])),d=b.length,M=rows.map(r=>r.slice(0,d)),rhs=rows.map(r=>r[d]),D=det(M);
 if(!D)return null;return Array.from({length:d},(_,j)=>R(det(M.map((r,i)=>r.map((x,k)=>k===j?rhs[i]:x))),D));
}
function inHull(P,x){
 const d=x.length;
 for(let ids of choose(P.length,d+1)){
  const cols=ids.map(j=>[one,...P[j]]),A=cols[0].map((_,j)=>cols.map(v=>v[j])),lam=solveSquare(A,[one,...x]);
  if(lam&&lam.every(a=>cmp(a,z)>=0))return true;
 }
 return false;
}
function branch(A,H,w,k){
 function go(A0,left){
  branchNodes++;
  const c=LP([...A0,...H],w);let best=c;
  if(!left)return best;
  const active=[...A0.map((r,i)=>[r,i]),...H.map(r=>[r,-1])].filter(([r])=>cmp(dot(r[0],c),r[1])===0),d=w.length;
  let chosen=null;
  for(let C of choose(active.length,d)){
   const cols=C.map(i=>active[i][0][0]),M=cols[0].map((_,j)=>cols.map(a=>a[j])),l=solveSquare(M,w);
   if(l&&l.every(v=>cmp(v,z)>=0)){chosen=C;break;}
  }
  ok(chosen!==null,"optimal active conic certificate");
  for(let i of chosen){let j=active[i][1];if(j<0)continue;const v=go(A0.filter((_,k)=>j!==k),left-1);if(cmp(dot(w,v),dot(w,best))>0)best=v;}
  return best;
 }
 return go(A,k);
}
function check(P0,k){
 const P=P0.map(a=>a.map(v=>R(v))),N=P.length,d=P[0].length;
 const rems=[...choose(N,k-1)];
 for(let S of rems){let T=P.filter((_,i)=>!S.includes(i));ok(rref(T.slice(1).map(q=>vecsub(q,T[0])),d).rank===d,"robust affine rank");}
 const L=P.reduce((a,p)=>P.reduce((b,q)=>p.reduce((c,v,i)=>cmp(absR(sub(v,q[i])),c)>0?absR(sub(v,q[i])):c,b),a),z);
 const Q=[];
 for(let [i,j] of choose(N,2))Q.push(scale(vecadd(P[i],P[j]),R(1,2)));
 for(let [i,j,h] of choose(N,3))if((i+j+h)%4===0)Q.push(scale(vecadd(vecadd(P[i],P[j]),P[h]),R(1,3)));
 for(let r=0;r<5;r++){let ws=P.map((_,i)=>R(1+((r*7+i*3)%5))),w=sum(ws);Q.push(P.reduce((a,p,i)=>vecadd(a,scale(p,div(ws[i],w))),zero(d)));}
 const groups=new Map();
 for(let x of Q){
  const trim=rems.every(S=>inHull(P.filter((_,i)=>!S.includes(i)),x)),ds=P.map(p=>dist2(p,x));
  for(let i=0;i<N;i++)if(cmp(ds[i],z)>0&&ds.filter(q=>cmp(q,ds[i])<0).length<=k-1){
    let y=vecsub(x,P[i]),S=sector(y,d),key=i+":"+S.key;
    if(!groups.has(key))groups.set(key,{i,S,ys:[]});groups.get(key).ys.push({y,trim});
  }
 }
 let iter=0;
 for(let {i,S,ys} of groups.values()){
  const A=P.filter((_,j)=>i!==j).map(q=>{let a=vecsub(q,P[i]);return [scale(a,R(2)),norm2(a)]});
  const box=[];for(let j=0;j<d;j++)box.push([unit(d,j),L],[scale(unit(d,j),R(-1)),L]);
  const H=[...S.B,...box],c=violationLP(A,H,S.w,k-1);
  if(iter++%13===0){
    let other=branch(A,H,S.w,k-1);ok(cmp(dot(S.w,c),dot(S.w,other))===0,"branch vs exact arrangement optimum");branchChecks++;
  }
  const red=A.filter(([a,b])=>cmp(dot(a,c),b)<=0);
  ok(A.length-red.length<=k-1,"actual violation budget");
  let out=decompose(red,c,d);
  for(let [_,v] of out.verts){
    let interior=P.filter(q=>cmp(dist2(q,vecadd(v,P[i])),norm2(v))<0).length;
    ok(interior<=k-1,"actual shallow sphere interior count");
    ok(rref(red.filter(([a,b])=>cmp(dot(a,v),b)===0).map(([a])=>a),d).rank===d,"full-dimensional shallow circumsphere");shallowChecks++;
  }
  for(let {y,trim} of ys){
    ok(fea(H,y)&&A.filter(([a,b])=>cmp(dot(a,y),b)>0).length<=k-1,"rank query in violation LP");
    ok(cmp(dot(S.w,c),dot(S.w,y))>=0&&cmp(mul(R(2),dot(c,y)),norm2(y))>0,"strict elementary shallow ball");
    const hit=out.verts.some(([_,v])=>cmp(mul(R(2),dot(v,y)),norm2(y))>0),half=cmp(dot(out.rec,y),z)>0;
    ok(hit||half,"actual sphere or shallow halfspace hit");
    if(half&&!hit)halfOnly++;
    if(trim){ok(!half&&hit,"true finite sphere in k-trimmed hull");trimmedTests++}
    seedTests++;
  }
 }
 banks++;
}
check([[0,0],[2,0],[0,2],[2,2],[1,1],[3,1]],2);
check([[-2,0],[2,0],[0,-2],[0,2],[-1,-1],[1,1],[-1,1],[1,-1]],3);
check(Array.from({length:8},(_,i)=>[(i&1)?1:-1,(i&2)?1:-1,(i&4)?1:-1]),2);
check([[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]],2);
console.log(JSON.stringify({scope:"276 exact violation LP vs branching, actual shallow spheres/halfspaces and trimmed hull tests",banks,lpCases,lpCandidates,branchChecks,decompNodes,recessionNodes,actualCenters,shallowChecks,seedTests,trimmedTests,halfOnly,assertions}));
