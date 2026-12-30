"use strict";
const F=x=>((x%3)+3)%3;
function rr(A,n){
 A=A.map(a=>a.slice());let r=0,piv=[];
 for(let j=0;j<n&&r<A.length;j++){let i=r;while(i<A.length&&!A[i][j])i++;if(i===A.length)continue;[A[r],A[i]]=[A[i],A[r]];let inv=A[r][j];for(let k=j;k<n;k++)A[r][k]=F(A[r][k]*inv);for(let h=0;h<A.length;h++)if(h!==r&&A[h][j]){let a=A[h][j];for(let k=j;k<n;k++)A[h][k]=F(A[h][k]-a*A[r][k]);}piv.push(j);r++}
 return{rows:A.slice(0,r),piv,r,n}
}
function red(v,A){v=v.slice();for(let i=0;i<A.r;i++){let j=A.piv[i],a=v[j];if(a)for(let k=j;k<A.n;k++)v[k]=F(v[k]-a*A.rows[i][k]);}return v}
function nullspace(A,n){let R=rr(A,n),free=Array.from({length:n},(_,i)=>i).filter(i=>!R.piv.includes(i));return free.map(j=>{let v=Array(n).fill(0);v[j]=1;R.piv.forEach((i,k)=>v[i]=F(-R.rows[k][j]));return v})}
function projkey(v){let a=v.find(x=>x);if(!a)return null;return v.map(x=>F(x*a)).join("")}
function parity(x){let r=0;for(;x;x&=x-1)r^=1;return r}
function prod(a,b){let z=[];for(let i=0;i<a.length;i++)for(let j=i;j<a.length;j++)z.push(F(i===j?a[i]*b[i]:a[i]*b[j]+a[j]*b[i]));return z}
function core(T,F0,compressed){
 let m=T.length,W=[...new Set(T.flatMap(a=>T.map(b=>a^b)))].sort((a,b)=>a-b),idx=new Map(W.map((v,i)=>[v,i])),R0=rr(F0,m),q=m-R0.r;
 let R,sig,w,collRank=null;
 if(!compressed){
  w=W.length;
  R=rr(F0.flatMap(f=>T.map(s=>{let r=Array(w).fill(0);T.forEach((t,j)=>{r[idx.get(t^s)]=f[j]});return r})),w);
  sig=W.map((_,i)=>{let v=Array(w).fill(0);v[i]=1;return red(v,R)});
 }else{
  let free=Array.from({length:m},(_,i)=>i).filter(i=>!R0.piv.includes(i));w=q*(q+1)/2;
  let Q=T.map((_,i)=>{let v=Array(m).fill(0);v[i]=1;let r=red(v,R0);return free.map(j=>r[j])});
  let reps=new Map,C=[];
  for(let i=0;i<m;i++)for(let j=i;j<m;j++){
   let s=T[i]^T[j],z=prod(Q[i],Q[j]);
   if(reps.has(s))C.push(z.map((v,k)=>F(v-reps.get(s)[k])));else reps.set(s,z);
  }
  R=rr(C,w);collRank=R.r;sig=W.map(s=>red(reps.get(s),R));
 }
 let quotDim=w-R.r, sigKey=sig.map(projkey),zero=sigKey.some(v=>v===null),binomial=new Set(sigKey).size!==sigKey.length;
 let act=rr(T.map(t=>sig[idx.get(t)]),w),actualRank=act.r;
 let res={q,quotDim,actualRank,zero,binomial,collRank};
 if(zero){res.stage="zero";return res}
 if(binomial){res.stage="binomial";return res}
 if(actualRank!==q){res.stage="newAffine";return res}
 let outs=sig.map(v=>red(v,act));
 let closed=T.filter(s=>T.every(t=>outs[idx.get(s^t)].every(v=>v===0)));
 let B=[],cur=rr([],w);
 for(let t of T){let v=sig[idx.get(t)];if(red(v,cur).some(x=>x)){B.push(t);cur=rr([...cur.rows,v],w)}}
 if(B.length!==q||B[0]!==0)throw Error("basis");
 let constraints=[];for(let t of B)for(let z=0;z<w;z++){let r=B.map(s=>outs[idx.get(s^t)][z]);if(r.some(v=>v))constraints.push(r)}
 let U=nullspace(constraints,q);
 res.closed=closed;res.B=B;res.multBasis=U;res.multDim=U.length;res.stage=closed.length>1?"closed":U.length>1?"strict":"const";
 return res;
}
let counts={},profiles=0,dictionaries=0,strict=0;
let options=[3,5,6,7];
for(let mask=0;mask<16;mask++){
 let T=[0,1,2,4,...options.filter((_,i)=>(mask>>i)&1)].sort((a,b)=>a-b);dictionaries++;
 for(let z=1;z<3**T.length;z++){
  let v=z,f=[];for(let i=0;i<T.length;i++){f.push(v%3);v=Math.floor(v/3)}
  if(f.find(x=>x)!==1)continue;profiles++;
  let a=core(T,[f],false),b=core(T,[f],true);
  for(let k of ["q","quotDim","actualRank","zero","binomial","stage","multDim"])if(a[k]!==b[k])throw Error("quotient mismatch "+k);
  if(a.closed&&a.closed.join()!==b.closed.join())throw Error("closed mismatch");
  counts[a.stage]=(counts[a.stage]||0)+1;if(a.stage==="strict")strict++;
 }
}
let a=1,b=2,c=4,d=8,e=16,T=[0,a,b,c,d,a^c,a^d,b^c,b^d,e^a,e^b,e^c,e^d];
const vec=(pairs)=>{let v=Array(T.length).fill(0);for(let [t,k] of pairs){let j=T.indexOf(t);if(j<0)throw Error("label");v[j]=F(v[j]+k)}return v};
let F0=[];for(let u of [a,b])for(let w of [c,d])F0.push(vec([[u^w,1],[u,-1],[w,-1],[0,1]]));
F0.push(vec([[e^b,1],[e^a,-1],[a,1],[b,-1]]),vec([[e^c,1],[e^a,-1],[a,1],[c,1],[0,-2]]),vec([[e^d,1],[e^a,-1],[a,1],[d,1],[0,-2]]));
let strictAnalytic=core(T,F0,true),direct=core(T,F0,false);
if(strictAnalytic.stage!=="strict"||strictAnalytic.multDim!==2||direct.multDim!==2||strictAnalytic.quotDim!==8||strictAnalytic.collRank!==13)throw Error("analytic strict");
let S=[];for(let h=0;h<32;h++)if(F0.every(f=>F(T.reduce((s,t,j)=>s+f[j]*(parity(t&h)?2:1),0))===0))S.push(h);
let fvalues=S.map(h=>F((parity((e^a)&h)?2:1)-(parity(a&h)?2:1)+1));
if(fvalues.some((v,i)=>v!==(parity(e&S[i])?2:1)))throw Error("virt");
let strictTranslation=core([0,1,2,3,4],[[1,1,1,1,1]],true);
if(!strictTranslation.binomial)throw Error("strict trans");
let result={exhaustiveD3:{dictionaries,profiles,stageCounts:counts,strict,compressedCrossChecks:profiles},analyticNoncharacter:{T,F0,strictAnalytic,direct,S,virtualEValues:fvalues},strictTranslation,status:"PASS"};
console.log(JSON.stringify(result,null,2));
