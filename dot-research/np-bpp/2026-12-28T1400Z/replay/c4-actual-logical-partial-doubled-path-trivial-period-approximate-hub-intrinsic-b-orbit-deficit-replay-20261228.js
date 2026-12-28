// Pure logical partial doubled paths, approximate periods and quotient support checks.
'use strict';const assert=require('node:assert/strict');
const rank=vs=>{let B=[];for(let x of vs)while(x){let j=31-Math.clz32(x);if(B[j])x^=B[j];else{B[j]=x;break}}return B.filter(Boolean).length}
const basis=vs=>{let B=[];for(let x of vs)while(x){let j=31-Math.clz32(x);if(B[j])x^=B[j];else{B[j]=x;break}}return B};
const red=(x,B)=>{for(let j=B.length-1;j>=0;j--)if((x>>j&1)&&B[j])x^=B[j];return x};
const deficit=(H,h)=>[...H].filter(v=>!H.has(v^h)).length;
const periods=H=>[...H].filter(h=>deficit(H,h)===0);
const expand=(H,U)=>{let X=new Set(H);for(let h of U){for(let v of [...X])X.add(v^h)}return X};
function comp(N){let B=[],C=[],p=N.map((_,i)=>i);function f(x){while(p[x]!==x)x=p[x];return x}function join(x,y){p[f(x)]=f(y)}for(let i=0;i<N.length;i++){let x=N[i],ids=new Set([i]);while(x){let j=31-Math.clz32(x);if(!B[j]){B[j]=x;C[j]=[...ids];break}x^=B[j];for(let t of C[j]){if(ids.has(t))ids.delete(t);else ids.add(t)}}if(!x){let a=[...ids];for(let u of a)join(a[0],u)}}return new Set(N.map((_,i)=>f(i))).size}
let out=[];
for(let n of [5,7,9]){
 let labels=[],N=[],value=[],rows=[];
 function V(name,a,b){labels.push(name);N.push(a);value.push(b);return labels.length-1}
 let xs=Array.from({length:n},(_,i)=>V('x'+i,1<<i,0));for(let i=0;i<n-1;i++){let z=V('z'+i,(1<<i)|(1<<(i+1)),1);rows.push([xs[i],xs[i+1],z])}
 let layers=[];
 for(let j=0;j<=3;j++){
  let d=n+j,s=N.length,H=new Set([0,...N]);assert.equal(H.size,s+1);assert.equal(rank(N),d);assert.equal(comp(N),1);
  const b=s-2*d+1;assert.equal(rows.length,s-d);assert.equal(new Set(rows.map(r=>r.slice().sort((a,b)=>a-b).join(','))).size,rows.length);for(let r of rows){assert.equal(r.reduce((x,i)=>x^N[i],0),0);assert.equal(r.reduce((x,i)=>x+value[i],0),1)}
  assert.deepEqual(periods(H),[0]);
  let r=null,bq=null;if(j){let h=1<<(n+j-1);r=deficit(H,h);assert.equal(r,1);let Q=[...new Set(N.map(v=>red(v,basis([h]))))].filter(Boolean);let prev=layers.at(-1);assert.equal(Q.length,prev.s);assert.equal(rank(Q),prev.d);bq=Q.length-2*rank(Q)+comp(Q);assert.equal(bq,prev.b);assert(2*bq<=b+r)}
  layers.push({j,s,d,b,r,bq,rows:rows.length});
  if(j<3){let old=N.length,h=V('h'+j,1<<(n+j),0);for(let i=1;i<old;i++){let z=V('new'+j+'_'+i,N[i]^N[h],1-value[i]);rows.push([h,i,z]);}}
 }
 out.push({n,layers});
}
// exact multishift discrepancy bound on arbitrary fixed nonempty sets from F2^4
let checks=0;const sets=[[0,1,2,3,4,6,9],[0,1,3,5,7,8,9,11],[0,1,2,4,8,15]];
for(let Z of sets){let H=new Set(Z);for(let a=1;a<16;a++)for(let b=1;b<16;b++)if(rank([a,b])===2)for(let c=0;c<16;c++)if(!c||rank([a,b,c])===3){let U=c?[a,b,c]:[a,b],X=expand(H,U),D=X.size-H.size,bd=U.reduce((s,h,j)=>s+(1<<j)*deficit(H,h),0);assert(D<=bd);let Q=new Set([...H].map(v=>red(v,basis(U))));assert.equal(X.size,(1<<U.length)*Q.size);checks++}}
console.log(JSON.stringify({out,checks}));
