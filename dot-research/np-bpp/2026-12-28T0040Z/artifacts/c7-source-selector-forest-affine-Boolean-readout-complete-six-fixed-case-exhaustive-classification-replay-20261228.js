#!/usr/bin/env node
"use strict";
const cases=[
 {name:"single",n:3,clauses:[[[0,1],[1,1],[2,1]]]},
 {name:"pair_same",n:5,clauses:[[[0,1],[1,1],[2,1]],[[0,1],[3,-1],[4,1]]]},
 {name:"pair_opposite",n:5,clauses:[[[0,1],[1,-1],[2,1]],[[0,-1],[3,1],[4,-1]]]},
 {name:"disjoint_pair",n:6,clauses:[[[0,1],[1,1],[2,-1]],[[3,-1],[4,1],[5,1]]]},
 {name:"chain3",n:7,clauses:[[[0,1],[1,-1],[2,1]],[[2,-1],[3,1],[4,-1]],[[4,1],[5,1],[6,-1]]]},
 {name:"star3",n:7,clauses:[[[0,1],[1,1],[2,-1]],[[0,-1],[3,1],[4,1]],[[0,1],[5,-1],[6,1]]]}
];
const abs=x=>x<0n?-x:x,gcd=(a,b)=>b===0n?abs(a):gcd(b,a%b);
const frac=(n,d=1n)=>{if(!d)throw Error("zero den");if(d<0n){n=-n;d=-d;}const g=gcd(n,d);return [n/g,d/g]};
const fsub=(a,b)=>frac(a[0]*b[1]-b[0]*a[1],a[1]*b[1]);
const fmul=(a,b)=>frac(a[0]*b[0],a[1]*b[1]);
const fdiv=(a,b)=>frac(a[0]*b[1],a[1]*b[0]);
function inverseInt(A){
 const n=A.length;let Z=A.map((r,i)=>[...r.map(x=>frac(BigInt(x))),
   ...Array.from({length:n},(_,j)=>frac(BigInt(i===j?1:0)))]);
 for(let j=0;j<n;j++){
  let k=j;while(k<n&&Z[k][j][0]===0n)k++;if(k===n)throw Error("singular");
  [Z[j],Z[k]]=[Z[k],Z[j]];
  let p=Z[j][j];Z[j]=Z[j].map(x=>fdiv(x,p));
  for(let i=0;i<n;i++)if(i!==j&&Z[i][j][0]){
   let a=Z[i][j];Z[i]=Z[i].map((x,k)=>fsub(x,fmul(a,Z[j][k])));
  }
 }
 return Z.map(r=>r.slice(n));
}
const P=1000003,mod=x=>((x%P)+P)%P,mpow=(a,b)=>{
 let r=1;while(b){if(b&1)r=r*a%P;a=a*a%P;b=Math.floor(b/2)}return r;};
function basisRows(rows,d){
 let R=[],ids=[];
 for(let i=0;i<rows.length&&ids.length<d;i++){
  let v=rows[i].map(mod);
  for(const [j,w] of R){let q=v[j];if(q)v=v.map((x,k)=>mod(x-q*w[k]))}
  let j=v.findIndex(x=>x!==0);if(j<0)continue;
  const inv=mpow(v[j],P-2);v=v.map(x=>x*inv%P);
  R.push([j,v]);R.sort((a,b)=>a[0]-b[0]);ids.push(i);
 }
 if(ids.length!==d)throw Error("span");return ids;
}
const out=[];
for(const C of cases){
 const {n,clauses}=C,m=clauses.length,d=n+2*m+1;
 const menu=[];
 for(let x=0;x<(1<<n);x++){
  const a=Array.from({length:n},(_,j)=>(x>>j)&1);
  const elig=clauses.map(c=>c.map(([v,s],i)=>(s===1?a[v]:1-a[v])===1?i:-1).filter(i=>i>=0));
  if(elig.some(e=>!e.length))continue;
  function rec(i,h){
   if(i===m){menu.push([1,...a,...h]);return;}
   for(const p of elig[i])rec(i+1,[...h,p===0?1:0,p===1?1:0]);
  }
  rec(0,[]);
 }
 const B=basisRows(menu,d),A=B.map(i=>menu[i]),AI=inverseInt(A);
 let Di=AI.map(row=>row.reduce((s,x)=>s*x[1]/gcd(s,x[1]),1n));
 let N=AI.map((row,i)=>row.map(x=>x[0]*Di[i]/x[1]));
 const actual=new Set();let integerCandidates=0;
 for(let bits=0;bits<(1<<d);bits++){
  const num=N.map(row=>row.reduce((s,x,j)=>((bits>>j)&1)?s+x:s,0n));
  if(num.some((x,i)=>x%Di[i]))continue;
  integerCandidates++;
  const f=num.map((x,i)=>Number(x/Di[i]));
  if(f.some(x=>!Number.isSafeInteger(x)))throw Error("coeff");
  if(A.some((r,i)=>r.reduce((s,x,j)=>s+x*f[j],0)!==((bits>>i)&1)))throw Error("substitute");
  if(menu.every(r=>{const z=r.reduce((s,x,j)=>s+x*f[j],0);return z===0||z===1}))
   actual.add(f.join(","));
 }
 const dictionary=new Set(),zero=()=>Array(d).fill(0),
 one=()=>{const v=zero();v[0]=1;return v;},
 add=(a,b)=>a.map((x,j)=>x+b[j]),sub=(a,b)=>a.map((x,j)=>x-b[j]);
 function put(v){dictionary.add(v.join(","));dictionary.add(sub(one(),v).join(","));}
 put(zero());
 for(let v=0;v<n;v++){let z=zero();z[v+1]=1;put(z);}
 const occ=[];
 for(let r=0;r<m;r++)for(let i=0;i<3;i++){
  let h=zero();
  if(i<2)h[1+n+2*r+i]=1;
  else{h[0]=1;h[1+n+2*r]=-1;h[1+n+2*r+1]=-1;}
  const [v,sign]=clauses[r][i];
  let L=zero();L[0]=sign===1?0:1;L[v+1]=sign;
  let s=sub(L,h);
  put(h);put(s);occ.push({r,v,sign,bits:[h,s]});
 }
 for(let i=0;i<occ.length;i++)for(let j=0;j<i;j++)
  if(occ[i].r!==occ[j].r&&occ[i].v===occ[j].v&&occ[i].sign===-occ[j].sign)
   for(const v of occ[i].bits)for(const w of occ[j].bits)put(add(v,w));
 const extra=[...actual].filter(x=>!dictionary.has(x)),missing=[...dictionary].filter(x=>!actual.has(x));
 out.push({name:C.name,n,m,d:d-1,menu:menu.length,affineAssignments:1<<d,integerCandidates,
  actual:actual.size,dictionary:dictionary.size,extra,missing});
}
console.log(JSON.stringify(out,null,2));
const expected=[20,36,40,38,60,60];
if(out.some((x,i)=>x.actual!==expected[i]||x.dictionary!==expected[i]||x.extra.length||x.missing.length))
 throw Error("unexpected fixed enumeration");
