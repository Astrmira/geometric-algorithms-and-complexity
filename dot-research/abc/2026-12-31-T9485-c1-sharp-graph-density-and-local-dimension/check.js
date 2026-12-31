// Exact rational 3D arrangement vertex trace and Bernoulli Delaunay checks.
"use strict";
const gcd=(a,b)=>{if(a<0n)a=-a;if(b<0n)b=-b;while(b)[a,b]=[b,a%b];return a||1n};
class Q{
 constructor(n,d=1n){n=BigInt(n);d=BigInt(d);if(!d)throw Error("zero d");if(d<0n){n=-n;d=-d}let g=gcd(n,d);this.n=n/g;this.d=d/g}
 add(y){return new Q(this.n*y.d+y.n*this.d,this.d*y.d)}
 neg(){return new Q(-this.n,this.d)}
 sub(y){return this.add(y.neg())}
 mul(y){return new Q(this.n*y.n,this.d*y.d)}
 div(y){return new Q(this.n*y.d,this.d*y.n)}
 abs(){return this.n<0n?this.neg():this}
 cmp(y){let d=this.n*y.d-y.n*this.d;return d>0n?1:d<0n?-1:0}
 pow(k){let a=q(1);for(let i=0;i<k;i++)a=a.mul(this);return a}
}
const q=(n,d=1)=>new Q(n,d),sum=a=>a.reduce((s,x)=>s.add(x),q(0)),dot=(a,b)=>sum(a.map((x,i)=>x.mul(b[i]))),norm2=a=>dot(a,a),add=(a,b)=>a.map((x,i)=>x.add(b[i])),scale=(a,t)=>a.map(x=>x.mul(t));
function choose(n,k){let out=[];function rec(a,start){if(a.length===k){out.push(a.slice());return}for(let i=start;i<n;i++){a.push(i);rec(a,i+1);a.pop()}}rec([],0);return out}
const bits=x=>{let c=0;for(;x;x&=x-1)c++;return c},mask=a=>a.reduce((m,i)=>m|(1<<i),0);
function solve(A,b){
 let n=A.length,M=A.map((a,i)=>a.slice().concat([b[i]]));
 for(let c=0;c<n;c++){
  let r=c;while(r<n&&M[r][c].n===0n)r++;if(r===n)return null;
  [M[r],M[c]]=[M[c],M[r]];
  let z=M[c][c];M[c]=M[c].map(x=>x.div(z));
  for(let i=0;i<n;i++)if(i!==c&&M[i][c].n!==0n){let v=M[i][c];M[i]=M[i].map((x,j)=>x.sub(v.mul(M[c][j])))}
 }return M.map(a=>a[n])
}
let rng=0x7e6152e9;const rnd=()=>{rng=(Math.imul(rng,1664525)+1013904223)>>>0;return rng};
let checks={},out=[];function ok(k,x){checks[k]=(checks[k]||0)+1;if(!x)throw Error(k+":"+checks[k])}
function make(n){
 for(let t=0;t<10000;t++){
  let P=Array.from({length:n},()=>Array.from({length:3},()=>q((rnd()%101)-50)));
  let rows=P.map(p=>scale(p,q(-2)).concat([q(1)])),norms=P.map(norm2),tets=[],bad=false;
  for(let idx of choose(n,4)){
   let x=solve(idx.map(i=>rows[i]),idx.map(i=>norms[i].neg()));if(!x){bad=true;break}
   let powers=rows.map((r,i)=>dot(r,x).add(norms[i]));
   if(powers.some((z,i)=>!idx.includes(i)&&z.n===0n)){bad=true;break}
   tets.push({idx,bound:mask(idx),in:mask(powers.map((z,i)=>z.n<0n?i:-1).filter(i=>i>=0)),x,powers})
  }
  if(!bad)return{P,rows,norms,tets}
 }throw Error("no GP")
}
for(let n of [6,7,8,9]){
 let {P,rows,norms,tets}=make(n),cells=new Set(),traceVertex=Array(n+1).fill(0),traceCount=Array(n+1).fill(0);
 for(let T of tets){
  let {idx,x,powers}=T;
  for(let a=0;a<16;a++){
   let target=idx.map((_,j)=>q(a&(1<<j)?-1:1)),direction=solve(idx.map(i=>rows[i]),target),epsilon=q(1),changes=rows.map(row=>dot(row,direction));
   for(let i=0;i<n;i++)if(!idx.includes(i)&&changes[i].n!==0n){
    let bound=powers[i].abs().div(q(2).mul(changes[i].abs()));if(bound.cmp(epsilon)<0)epsilon=bound
   }
   let y=add(x,scale(direction,epsilon)),f=rows.map((r,i)=>dot(r,y).add(norms[i]));
   let hits=mask(f.map((z,i)=>z.n<0n?i:-1).filter(i=>i>=0));
   ok("strictPerturbAllSites",f.every(z=>z.n!==0n));
   ok("vertexLocalTrace",hits===(T.in|mask(idx.filter((_,j)=>a&(1<<j)))));
   if(hits)ok("realRadius",norm2(y.slice(0,3)).sub(y[3]).n>0n);
   cells.add(hits)
  }
 }
 for(let a of cells)traceCount[bits(a)]++;
 for(let k=1;k<=n;k++){
  traceVertex[k]=tets.filter(T=>bits(T.in)<=k).length;
  ok("traceCountBound",traceCount[k]<=16*traceVertex[k])
 }
 // Independently chosen real spheres, including constant trace, compare
 // with exact arrangement-vertex perturbation enumeration.
 for(let i=0;i<512;i++){
  let c=Array.from({length:3},()=>q((rnd()%201)-100)),rr=q(rnd()%20000),m=mask(P.map((p,i)=>norm2(add(p,scale(c,q(-1)))).cmp(rr)<0?i:-1).filter(i=>i>=0));
  ok("directRealBallTracePresent",cells.has(m))
 }
 let tc=[],ec=[];
 for(let a=0;a<1<<n;a++){
  let T=tets.filter(t=>(t.bound&a)===t.bound&&!(t.in&a));tc[a]=T.length;
  let E=new Set();
  if(bits(a)<=3){let v=Array.from({length:n},(_,i)=>i).filter(i=>a&(1<<i));for(let i=0;i<v.length;i++)for(let j=0;j<i;j++)E.add(v[j]*n+v[i])}
  else for(let t of T)for(let i=0;i<4;i++)for(let j=0;j<i;j++)E.add(t.idx[j]*n+t.idx[i]);
  ec[a]=E.size;ok("actualTetsLEEdges",tc[a]<=ec[a])
 }
 let stats=[];
 for(let k=2;k<=n;k++){
  let p=q(1,k),not=q(1).sub(p),E=q(0),T=q(0),Theo=q(0);
  for(let a=0;a<1<<n;a++){
   let w=p.pow(bits(a)).mul(not.pow(n-bits(a)));
   E=E.add(q(ec[a]).mul(w));T=T.add(q(tc[a]).mul(w))
  }
  for(let t of tets)Theo=Theo.add(p.pow(4).mul(not.pow(bits(t.in))));
  ok("actualBernoulliTetraIdentity",T.cmp(Theo)===0);
  ok("vertexProbabilityLower",q(traceVertex[k]).mul(p.pow(4)).mul(not.pow(k)).cmp(T)<=0);
  ok("sharpTraceCountUse",q(traceCount[k]).cmp(q(64).mul(q(k).pow(4)).mul(E))<=0);
  stats.push({k,exactKTraces:traceCount[k],shallowVertices:traceVertex[k],expectedEdges:E.n.toString()+"/"+E.d.toString()})
 }
 out.push({n,arrangementTraces:cells.size,tetrahedra:tets.length,stats})
}
console.log(JSON.stringify({scope:"exact rational true sphere arrangement and Bernoulli sample counts",out,checks,total:Object.values(checks).reduce((a,b)=>a+b,0)},null,2));
