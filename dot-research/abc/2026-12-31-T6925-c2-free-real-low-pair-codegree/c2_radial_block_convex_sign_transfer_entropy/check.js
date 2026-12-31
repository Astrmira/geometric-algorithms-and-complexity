"use strict";
const gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b){const r=a%b;a=b;b=r}return a};
const q=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);if(!b)throw Error("zero denom");if(b<0n){a=-a;b=-b}const d=gcd(a,b);return [a/d,b/d]};
const add=(a,b)=>q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]), neg=a=>[-a[0],a[1]], sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>q(a[0]*b[0],a[1]*b[1]),div=(a,b)=>q(a[0]*b[1],a[1]*b[0]),cmp=(a,b)=>{const c=a[0]*b[1]-b[0]*a[1];return c<0n?-1:c>0n?1:0},sq=a=>mul(a,a);
const min=(a,b)=>cmp(a,b)<=0?a:b,max=(a,b)=>cmp(a,b)>=0?a:b;
const zero=q(0),one=q(1),two=q(2),four=q(4);
const sum=xs=>xs.reduce(add,zero), dot=(a,b)=>sum(a.map((x,j)=>mul(x,b[j]))), norm=a=>dot(a,a), scale=(a,b)=>a.map(x=>mul(x,b)), plus=(a,b)=>a.map((x,j)=>add(x,b[j])), minus=(a,b)=>plus(a,scale(b,q(-1)));
const assert=(s,msg)=>{if(!s)throw Error(msg)};
const score=(r,p)=>sub(sub(sub(sub(p[2],mul(r.alpha,p[0])),mul(r.beta,p[1])),mul(r.kappa,norm(p))),r.tau);
const ke=(r,t)=>add(r.kappa,mul(r.beta,t));
const repr=a=>a[0].toString()+"/"+a[1].toString(), label=p=>p.map(repr).join(",");
function center(r){return [div(neg(r.alpha),mul(two,r.kappa)),div(neg(r.beta),mul(two,r.kappa)),div(one,mul(two,r.kappa))]}
function checkPhysical(r,p){const c=center(r),R2=sub(norm(c),div(r.tau,r.kappa)),v=sub(R2,norm(minus(p,c)));assert(cmp(R2,zero)>0,"physical radius");assert(cmp(mul(v,r.kappa),score(r,p))===0,"actual ball power")}
const point=(t,s,L)=>{const Q=div(one,sum([sq(L),sq(t),sq(s)]));return {Q,plus:[mul(L,Q),mul(t,Q),mul(s,Q)],minus:[neg(mul(L,Q)),mul(t,Q),mul(s,Q)]}};

const result={physicalPowers:0,normalizedIdentities:0,exclusiveChecks:0,secantChecks:0,affineTests:0,signTransfers:0,robustHullChecks:0,heightChecks:0,tripleChecks:0,rankChecks:0,angularAdverse:0,banks:[]};
const power=(r,p)=>sub(r.R2,norm(minus(p,r.c))),proj=p=>[div(norm(p),p[0]),div(one,p[0])],Y=p=>div(p[1],p[0]);
const cross2=(a,b)=>sub(mul(a[0],b[1]),mul(a[1],b[0])),
 orient=(a,b,c)=>cross2(minus(b,a),minus(c,a)),
 affine=(A,X)=>add(add(mul(A[0],X[0]),mul(A[1],X[1])),A[2]),
 line=(p,q)=>[sub(p[1],q[1]),sub(q[0],p[0]),cross2(p,q)];
const equal=(a,b)=>label(a)===label(b);
function clip(poly,A){
 let out=[];
 if(!poly.length)return out;
 for(let i=0;i<poly.length;i++){
  const p=poly[i],q=poly[(i+1)%poly.length],a=affine(A,p),b=affine(A,q),sa=cmp(a,zero),sb=cmp(b,zero);
  if(sa>=0)out.push(p);if(sa*sb<0){const t=div(a,sub(a,b));out.push(plus(p,scale(minus(q,p),t)))}
 }
 return out.filter((x,i)=>i===0||!equal(x,out[i-1])).filter((x,i,a)=>i!==a.length-1||a.length===1||!equal(x,a[0]))
}
function testAff(A,blocks){
 if(A.every(x=>cmp(x,zero)===0))return;
 let mixed=0,zeroBlocks=0;
 for(const block of blocks){const signs=block.map(X=>cmp(affine(A,X),zero)),p=signs.includes(1),n=signs.includes(-1),z=signs.includes(0);if(p&&n)mixed++;if(z)zeroBlocks++;if(!z&&!(p&&n)){assert(signs.every(x=>x===signs[0]),"strict sign transfers");result.signTransfers+=signs.length}}
 assert(mixed<=3&&zeroBlocks<=2,"bounded bad color intervals");result.affineTests++;
}
for(const [M,K] of [[6,10],[8,18]]){
 const d=q(1,8),delta=q(1,512),rows=[],stock=[],owners=[],blocks=Array.from({length:K},()=>[]),selected=Array.from({length:M},()=>Array(K));
 const addp=(p,owner,g)=>{const id=stock.length;stock.push(p);owners.push(owner);blocks[g].push(id);return id};
 for(let i=0;i<M;i++){
  const t=q(2*i-(M-1),16),W=add(one,q(i,8)),C=mul(q(i+1),div(delta,q(2n**BigInt(8*(K+6))))),
    hh=scale([sub(delta,sq(t)),mul(two,t),q(-1)],W),c=scale(hh,q(1,2)),r={t,W,C,c,R2:sub(norm(c),C)};
  assert(cmp(r.R2,zero)>0,"ordinary sphere radius");
  for(let g=0;g<K;g++){
   const x=mul(q(1,16n**BigInt(2*(K+2-g))),add(one,q(i,100*M))),p=scale([one,t,sq(t)],x);
   selected[i][g]=addp(p,[i],g)
  } rows.push(r)
 }
 for(let i=0;i+1<M;i+=2){
  const g=2+i%Math.max(1,K-3),t=div(add(rows[i].t,rows[i+1].t),two),x=mul(q(1,16n**BigInt(2*(K+2-g))),q(17,16)),
    z=add(sub(sq(t),div(sq(d),q(4))),div(delta,q(4))),p=scale([one,t,z],x),
    id=addp(p,[i,i+1],g);
  selected[i][g]=selected[i+1][g]=id
 }
 assert(new Set(stock.map(label)).size===stock.length,"distinct labels");
 const X=stock.map(proj),H=stock.map(Y),Xblocks=blocks.map(a=>a.map(i=>X[i])),pairs=new Map();
 for(let i=0;i<M;i++){
  const r=rows[i],hits=[];
  for(let p=0;p<stock.length;p++){
   const u=stock[p],g=power(r,u),f=div(g,mul(u[0],r.W)),
    model=sum([delta,neg(sq(r.t)),mul(two,mul(r.t,H[p])),neg(div(u[2],u[0])),neg(div(X[p][0],r.W)),neg(div(mul(r.C,X[p][1]),r.W))]);
   assert(cmp(f,model)===0,"true projective normalized sphere score");
   assert(cmp(g,zero)===(owners[p].includes(i)?1:-1),"true actual contact traces");result.physicalPowers++;result.normalizedIdentities++;
   if(owners[p].includes(i))hits.push(p);
  }
  for(let j=0;j<hits.length;j++)for(let l=j+1;l<hits.length;l++){const key=hits[j]+":"+hits[l];pairs.set(key,(pairs.get(key)||0)+1)}
 }
 assert(Math.max(...pairs.values())===1,"true label-pair codegree");
 // All triples from distinct blocks, sampled all nearby triples and representative far triples.
 for(let a=0;a<K-2;a++)for(let b=a+1;b<K-1;b++)for(let c=b+1;c<K;c++){
  const A=blocks[a],B=blocks[b],C=blocks[c];
  for(let i=0;i<M;i++){
   const p=X[A[i%A.length]],q=X[B[(i+2)%B.length]],r=X[C[(i+4)%C.length]];
   assert(cmp(p[0],q[0])<0&&cmp(q[0],r[0])<0&&cmp(orient(p,q,r),zero)>0,"strict across-block convexity");result.secantChecks++
  }
 }
 const Aij=(i,j)=>{const r=rows[i],s=rows[j],den=mul(two,sub(s.t,r.t));
  return [div(sub(div(one,s.W),div(one,r.W)),den),div(sub(div(s.C,s.W),div(r.C,r.W)),den),div(sub(sq(s.t),sq(r.t)),den)]};
 for(let i=0;i<M;i++)for(let j=i+1;j<M;j++){
  const A=Aij(i,j);testAff(A,Xblocks);
  for(let p=0;p<stock.length;p++){
   const f=sub(div(power(rows[i],stock[p]),mul(stock[p][0],rows[i].W)),div(power(rows[j],stock[p]),mul(stock[p][0],rows[j].W))),
    model=mul(mul(two,sub(rows[j].t,rows[i].t)),sub(affine(A,X[p]),H[p]));
   assert(cmp(f,model)===0,"true exclusive angular coefficient cancel");
   if(owners[p].includes(i)!==owners[p].includes(j)){assert(cmp(sub(affine(A,X[p]),H[p]),zero)===(owners[p].includes(i)?1:-1),"affine height true exclusive");result.exclusiveChecks++}
  }
 }
 for(let i=0;i<M;i++)for(let j=i+1;j<M;j++)for(let k=j+1;k<M;k++){
  const A=minus(Aij(j,k),Aij(i,j));testAff(A,Xblocks);
  for(let p of selected[j])if(!owners[p].includes(i)&&!owners[p].includes(k)){assert(cmp(affine(A,X[p]),zero)>0,"middle exclusive difference");result.tripleChecks++}
 }
 for(let i=0;i<stock.length;i+=3)for(let j=i+1;j<stock.length;j+=9)testAff(line(X[i],X[j]),Xblocks);
 // Common o in robust hulls after up to h=1 (K=10) or 2 (K=18) marked deletions,
 // plus a fixed-representative halfplane-depth core. Exact polygon clipping of every possible hull chord.
 const h=K===10?1:2,rep=blocks.map(ids=>X[ids[0]]),constraints=[];
 for(const list of selected){const poly=list.map(i=>X[i]);for(let a=0;a<K;a++)for(let r=1;r<=2*h+1;r++)constraints.push(line(poly[a],poly[(a+r)%K]))}
 // For representatives also use all hulls deleting floor(K/3)-1 vertices.
 for(let a=0;a<K;a++)for(let r=1;r<=Math.floor(K/3);r++)constraints.push(line(rep[a],rep[(a+r)%K]));
 let poly=selected[0].map(i=>X[i]);for(const A of constraints){poly=clip(poly,A);assert(poly.length>=3,"common robust projected hull nonempty")}
 const o=scale(poly.reduce(plus,[zero,zero]),q(1,poly.length));
 for(const A of constraints){assert(cmp(affine(A,o),zero)>0,"strict common o in all survivor hulls");result.robustHullChecks++}
 // Private marks have H=t_i, at most one shared mark per row; removing it alongside h deletions stays ≤2h.
 for(let i=0;i<M;i++){assert(selected[i].filter(p=>cmp(H[p],rows[i].t)!==0).length<=1,"robust height private marks");for(let j=i+1;j<M;j++){
  const A=Aij(i,j),a=affine(A,o);assert(cmp(a,rows[i].t)>0&&cmp(a,rows[j].t)<0,"strict distinct robust heights");result.heightChecks++
 }}
 result.banks.push({M,K,N:stock.length,actualSharedLabels:M/2,robustHullVertices:poly.length,constraints:constraints.length,h});
}
// Physical alternating angular/radial pattern despite convex (T,U) projections.
{
 const N=16,G=16,Hh=q(16n*BigInt(G)**BigInt(N)),c=[zero,div(Hh,two),zero],R={c,R2:norm(c)},blocks=[];
 for(let i=1;i<=N;i++){
  const x=q(BigInt(G)**BigInt(i)),a=mul(i%2?q(2):q(1,2),div(x,Hh)),p=scale([one,a,sq(a)],x);
  assert(cmp(power(R,p),zero)===(i%2?1:-1),"true alternating angular pattern");result.angularAdverse++;blocks.push([proj(p)])
 }
 for(let i=0;i<N-2;i++)assert(cmp(orient(blocks[i][0],blocks[i+1][0],blocks[i+2][0]),zero)>0,"convex independent radial projection");
}
// Rank grouping with arbitrary occupied block addresses.
for(const N of [81,128,256,1024])for(const base of [4,5,9]){
 let depth=1,cap=base;while(cap<N){depth++;cap*=base}
 const colors=3,threshold=(colors-1)**depth;
 if(threshold>=N)continue;
 for(let trial=0;trial<17;trial++){
  const hit=Array.from({length:N},(_,i)=>i).filter(i=>(i*17+trial*31)%19<15);
  if(hit.length<=threshold)continue;
  function find(lo,w,H){
   if(w===1)return null;
   const c=w/base,groups=Array.from({length:base},(_,j)=>H.filter(x=>x>=lo+j*c&&x<lo+(j+1)*c));
   if(groups.filter(x=>x.length).length>=colors){return {lo,w,marks:groups.filter(x=>x.length).slice(0,colors).map(x=>x[0])}}
   for(let j=0;j<base;j++)if(groups[j].length){const r=find(lo+j*c,c,groups[j]);if(r)return r}
   return null
  }
  const r=find(0,cap,hit);assert(r&&new Set(r.marks.map(x=>Math.floor((x-r.lo)/(r.w/base)))).size===colors,"rank extraction distinct occupied children");result.rankChecks++;
 }
}
console.log(JSON.stringify(result,null,2));