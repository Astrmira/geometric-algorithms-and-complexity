// Packet 267 exact local reflection physical lift mixtures.
let assertions=0,omitChecks=0,implicationChecks=0,shrinkChecks=0,momentBanks=0,sphereCandidates=0,trueTets=0,guardChecks=0,incidentCenters=0;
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

const vs=vecsub;
function solveSquare(A,b){
 const rows=A.map((r,i)=>intRow(r,b[i])),d=b.length,M=rows.map(r=>r.slice(0,d)),rhs=rows.map(r=>r[d]),D=det(M);
 if(!D)return null;return Array.from({length:d},(_,j)=>R(det(M.map((r,i)=>r.map((x,k)=>k===j?rhs[i]:x))),D));
}

const inv=x=>scale(x,div(one,norm2(x)));
const inB=(a,x)=>cmp(mul(R(2),dot(a,x)),norm2(x))>0;
for(let d=2;d<=5;d++){
 const A=Array.from({length:2**d},(_,i)=>Array.from({length:d},(_,j)=>R((i>>j)&1?1:-1)));
 for(let c of A){
  const others=A.filter(a=>a!==c),w=scale(c,R(1,2*(d-1))),x=inv(w);
  ok(cmp(dot(c,w),R(1,2))>0&&others.every(a=>cmp(dot(a,w),R(1,2))<=0),"omitted vertex strict polar witness");
  ok(inB(c,x)&&others.every(a=>!inB(a,x)),"actual omitted tangent ball miss");omitChecks++;
 }
}
let seed=5658394;function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed}
for(let d=2;d<=4;d++)for(let i=0;i<60;i++){
 // Convex combinations + recession of a true slab Voronoi region for stock {0, ±2e1}.
 const A=Array.from({length:3},()=>Array.from({length:d},(_,j)=>j===0?R(rand()%3-1):R(rand()%7-3)));
 const r=Array.from({length:d},(_,j)=>j===0?z:R(rand()%5-2)),c=vecadd(A.reduce((s,a)=>vecadd(s,scale(a,R(1,4))),zero(d)),r);
 const P=[zero(d),scale(unit(d,0),R(2)),scale(unit(d,0),R(-2))];
 for(let a of [...A,c])for(let q of P)ok(cmp(dist2(a,q),norm2(a))>=0,"actual elementary empty balls");
 const x=Array.from({length:d},()=>R(rand()%11-5,2));if(cmp(norm2(x),z)===0)continue;const w=inv(x);
 for(let a of [...A,c])ok(inB(a,x)===(cmp(dot(a,w),R(1,2))>0),"exact tangent inversion equivalence");
 if(inB(c,x))ok(A.some(a=>inB(a,x))||cmp(dot(r,x),z)>0,"actual convexplus ray union implication");
 implicationChecks++;
}
for(let d=2;d<=4;d++)for(let i=0;i<100;i++){
 const a=Array.from({length:d},()=>R(rand()%9-4,2)),y=Array.from({length:d},()=>R(rand()%9-4,3)),eta=R(1+rand()%7,8),D2=norm2(y),R2=norm2(a);
 if(cmp(D2,z)===0||cmp(R2,z)===0)continue;
 const rho2=mul(sq(eta),D2),direct=add(sub(mul(R(2),dot(a,y)),D2),rho2);
 const containment=cmp(R2,rho2)>=0&&cmp(direct,z)>=0&&cmp(sq(direct),mul(R(4),mul(R2,rho2)))>=0;
 const sc=sub(D2,rho2),g=scale(y,div(one,sc)),ir2=div(rho2,sq(sc)),gap=sub(dot(a,g),R(1,2)),polar=cmp(gap,z)>0&&cmp(sq(gap),mul(R2,ir2))>=0;
 ok(containment===polar,"exact shrunk inversion distance predicate vs original containment");shrinkChecks++;
}
function solveSquare(A,b){
 const rows=A.map((r,i)=>intRow(r,b[i])),d=b.length,M=rows.map(r=>r.slice(0,d)),rhs=rows.map(r=>r[d]),D=det(M);
 if(!D)return null;return Array.from({length:d},(_,j)=>R(det(M.map((r,i)=>r.map((x,k)=>k===j?rhs[i]:x))),D));
}
for(let n=5;n<=13;n++){
 const P=Array.from({length:n},(_,i)=>{const t=R(i+1,n);return [t,sq(t),mul(t,sq(t))]});
 const pairs=new Set(),centers=new Set(),tets=[];
 for(let ids of choose(n,4)){
  const p=P[ids[0]],A=ids.slice(1).map(j=>scale(vs(P[j],p),R(2))),b=ids.slice(1).map(j=>sub(norm2(P[j]),norm2(p))),c=solveSquare(A,b),r2=dist2(c,p);sphereCandidates++;
  ok(c!==null,"noncoplanar old tetra");
  if(P.some(q=>cmp(dist2(c,q),r2)<0))continue;
  ok(P.filter(q=>cmp(dist2(c,q),r2)===0).length===4,"actual empty simplex sphere");
  const key=c.map(x=>x.join("/")).join(",");ok(!centers.has(key),"unique old Voronoi centers");centers.add(key);tets.push({c,r2,ids});
  for(let [a,b] of choose(4,2))pairs.add(ids[a]+":"+ids[b]);
 }
 ok(tets.length===(n-2)*(n-3)/2,"exact moment tetra count");ok(pairs.size===n*(n-1)/2,"complete real Delaunay graph");
 const M=R(BigInt(n)**30n),guards=Array.from({length:6},(_,i)=>scale(unit(3,i>>1),((i%2)?neg(M):M)));
 for(let F of tets){
  ok(cmp(norm2(F.c),div(sq(M),R(16)))<0&&cmp(F.r2,div(sq(M),R(16)))<0,"circumball strictly in guard octahedron");
  for(let q of guards){ok(cmp(dist2(F.c,q),F.r2)>0,"strict guard preservation");guardChecks++}
  for(let i of F.ids){
   const A=F.ids.filter(j=>j!==i).map(j=>vs(P[j],P[i]));ok(rref(A,3).rank===3,"old center still actual vertex of guarded cell");incidentCenters++;
  }
 }
 trueTets+=tets.length;momentBanks++;
}
console.log(JSON.stringify({scope:"279 exact tangent inversion, omitted extreme witness, shrunk inversion predicate and guarded 3D moment Delaunay counts",omitChecks,implicationChecks,shrinkChecks,momentBanks,sphereCandidates,trueTets,guardChecks,incidentCenters,assertions}));
