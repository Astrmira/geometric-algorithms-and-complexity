'use strict';
// Independent arithmetic replay. Run: node A5-one-neither-clique-spherical-code-replay.js
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){const t=a%b;a=b;b=t;}return a||1n;}
function Q(a,b=1){a=BigInt(a);b=BigInt(b);if(!b)throw Error('zero denominator');if(b<0n){a=-a;b=-b;}const g=gcd(a,b);return [a/g,b/g];}
const add=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),sub=(a,b)=>Q(a[0]*b[1]-b[0]*a[1],a[1]*b[1]);
const mul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]),div=(a,b)=>Q(a[0]*b[1],a[1]*b[0]);
const cmp=(a,b)=>a[0]*b[1]<b[0]*a[1]?-1:a[0]*b[1]>b[0]*a[1]?1:0,abs=a=>[a[0]<0n?-a[0]:a[0],a[1]];
const eq=(a,b)=>cmp(a,b)===0,Z=Q(0),ONE=Q(1),HALF=Q(1,2),minQ=(a,b)=>cmp(a,b)<=0?a:b;
function assert(x,msg){if(!x)throw Error(msg);}
function solve(A,B){let n=A.length,M=A.map((a,i)=>a.concat(B[i])),b=B[0].length;
 for(let j=0;j<n;j++){let k=j;while(k<n&&eq(M[k][j],Z))k++;assert(k<n,'singular');[M[k],M[j]]=[M[j],M[k]];
 let p=M[j][j];for(let i=j;i<n+b;i++)M[j][i]=div(M[j][i],p);
 for(let r=0;r<n;r++)if(r!==j&&!eq(M[r][j],Z)){p=M[r][j];for(let i=j;i<n+b;i++)M[r][i]=sub(M[r][i],mul(p,M[j][i]));}}
 return M.map(a=>a.slice(n));}
function psdRank(G){let A=G.map(r=>r.slice()),n=G.length,rank=0;
 for(let i=0;i<n;i++){let p=A[i][i];assert(cmp(p,Z)>=0,'not PSD');if(eq(p,Z)){for(let j=i+1;j<n;j++)assert(eq(A[i][j],Z),'zero diag nonzero row');continue;}rank++;
 for(let j=i+1;j<n;j++)for(let k=j;k<n;k++)A[j][k]=A[k][j]=sub(A[j][k],div(mul(A[i][j],A[i][k]),p));}return rank;}
function bound(m,q){const h=Math.ceil(m/2)-1,c=Q(1,q+2),tau=Q(q,2*(q+1));
 const s=h===0?ONE:Q(m-2*h,h*(m-2));assert(cmp(s,c)>0,'not closed code regime');
 const e=mul(HALF,minQ(Q(1,4*q),minQ(Q(1,56),div(sub(s,c),Q(28)))));
 return {h,c,tau,s,e};}
function upper(m,q,repeat){
 const {c,tau,s,e}=bound(m,q),d=Math.ceil(m/2),labels=[];
 for(let g=0;g<q;g++)for(let a=0;a<(repeat?1+(g%3):1);a++)labels.push({g});
 for(let j=0;j<m;j++)labels.push({j});
 const N=labels.length,r=labels.map((_,i)=>add(ONE,mul(Q(2),mul(e,Q(i,N-1))))); // observed R=1+2e.
 const psc=(i,j)=>i===j?ONE:Math.floor(i/2)===Math.floor(j/2)?Q(-1):Z;
 function gram(i,j){let a=labels[i],b=labels[j];if(i===j)return ONE;
  if(a.g!==undefined&&b.g!==undefined)return a.g===b.g?ONE:HALF;
  if((a.g!==undefined)!==(b.g!==undefined))return HALF;
  return add(tau,mul(sub(ONE,tau),psc(a.j,b.j)));}
 // Different verification: explicit vector in q+1 coordinates (e0+eg)/sqrt2,
 // B projection coordinates (q,1,...,1)/(sqrt2*(q+1)), plus signed unit axis.
 function factorDot(a,b){
  let coeffs=x=>x.g!==undefined?{first:1,support:[x.g],common:false}:{first:q,support:[],common:true};
  const aa=coeffs(a),bb=coeffs(b);
  let numerator=aa.first*bb.first,denom=2;
  if(aa.common&&bb.common){numerator+=q;denom*=(q+1)*(q+1);}
  else if(aa.common||bb.common){numerator++;denom*=q+1;}
  else if(aa.support[0]===bb.support[0])numerator++;
  let v=Q(numerator,denom);
  if(aa.common&&bb.common){const sameAxis=Math.floor(a.j/2)===Math.floor(b.j/2);const sign=(a.j%2)===(b.j%2)?1:-1;v=add(v,mul(sub(ONE,tau),Q(sameAxis?sign:0)));}
  return v;}
 let checks=0,both=0,neither=0,middle=0,reconstructed=0;
 for(let i=0;i<N;i++)for(let j=i;j<N;j++){
  let g=gram(i,j);
  assert(eq(g,factorDot(labels[i],labels[j])),'factor not equal');reconstructed++;
  if(i===j)continue;
  const dist=sub(add(mul(r[i],r[i]),mul(r[j],r[j])),mul(Q(2),mul(g,mul(r[i],r[j]))));
  assert(cmp(dist,Z)>0,'different physical labels');
  let a=labels[i],b=labels[j],type=a.j!==undefined&&b.j!==undefined?'neither':a.g!==undefined&&a.g===b.g?'both':'middle';
  const ij=cmp(dist,mul(r[j],r[j])),ji=cmp(dist,mul(r[i],r[i]));
  assert(ij!==0&&ji!==0,'non-strict row');
  if(type==='neither'){assert(ij>0&&ji>0,'neither');neither+=2;}
  else if(type==='both'){assert(ij<0&&ji<0,'both');both+=2;}
  else{assert(ij<0&&ji>0,'middle orientation');middle+=2;}
  checks+=2;}
 let S=Array.from({length:m},(_,i)=>Array.from({length:m},(_,j)=>mul(sub(ONE,tau),psc(i,j))));
 assert(psdRank(S)===d,'residual rank');
 return {m,q,N,repeat,rank:q+d,checks,both,neither,middle,reconstructed,e:e.join('/'),s:s.join('/')};}
function perturb(m,q,id){
 let tau=Q(q,2*(q+1)),e=Q(1,1000*(q+m+id+1));
 const A=Array.from({length:q},(_,i)=>Array.from({length:q},(_,j)=>i===j?ONE:add(HALF,mul(Q((((i+j)*17+id*13)%7)-3,3),e))));
 const B=Array.from({length:q},(_,i)=>Array.from({length:m},(_,j)=>add(HALF,mul(Q(((i*31+j*17+id*7)%9)-4,4),e))));
 const C=Array.from({length:m},(_,i)=>Array.from({length:m},(_,j)=>i===j?ONE:tau));
 const X=solve(A,B),D=Array.from({length:m},(_,i)=>Array.from({length:m},(_,j)=>B.reduce((s,a,k)=>add(s,mul(a[i],X[k][j])),Z)));
 const S=C.map((r,i)=>r.map((x,j)=>sub(x,D[i][j]))),L=mul(Q(7),e),base=sub(ONE,tau),cap=div(add(sub(HALF,tau),L),sub(base,L));
 assert(psdRank(A)===q&&psdRank(S)===m,'perturb rank');
 // These synthetic Gram controls test the componentwise dot envelope only;
 // they are not all strict-middle tables for one radius schedule.
 for(let i=0;i<q;i++)for(let j=0;j<q;j++)if(i!==j)assert(cmp(abs(sub(A[i][j],HALF)),e)<=0,'A envelope');
 for(let i=0;i<q;i++)for(let j=0;j<m;j++)assert(cmp(abs(sub(B[i][j],HALF)),e)<=0,'B envelope');
 let pair=0;
 for(let i=0;i<m;i++){
  assert(cmp(S[i][i],sub(base,L))>=0,'Schur diagonal bound');
  for(let j=0;j<m;j++){
   assert(cmp(abs(sub(D[i][j],tau)),L)<=0,'Schur entry bound');
   if(i!==j&&cmp(S[i][j],Z)>0)assert(cmp(mul(S[i][j],S[i][j]),mul(mul(cap,cap),mul(S[i][i],S[j][j])))<=0,'normalized cosine');
   pair++;}}
 return {m,q,id,pair,rank:q+m};}
function run(){
 let upperCases=[],perturbCases=[];
 for(let m=2;m<=12;m++){
  let h=Math.ceil(m/2)-1,limit=h===0?0:Math.floor(h*(m-2)/(m-2*h)),q0=Math.max(1,limit-1);
  for(let q of new Set([q0,q0+1,q0+5,Math.max(1,2*q0)]))for(let repeat of [false,true])upperCases.push(upper(m,q,repeat));}
 for(let q=1;q<=9;q++)for(let m=2;m<=9;m++)for(let id=0;id<3;id++)perturbCases.push(perturb(m,q,id));
 let sum=(a,k)=>a.reduce((s,x)=>s+(x[k]||0),0);
 return {upperCases,perturbCases,stats:{upper:upperCases.length,perturb:perturbCases.length,maxN:Math.max(...upperCases.map(x=>x.N)),maxRank:Math.max(...upperCases.map(x=>x.rank)),literalSigns:sum(upperCases,'checks'),both:sum(upperCases,'both'),neither:sum(upperCases,'neither'),middle:sum(upperCases,'middle'),factorChecks:sum(upperCases,'reconstructed'),schurEntryChecks:sum(perturbCases,'pair')}};}
if(typeof module!=='undefined'&&require.main===module)console.log(JSON.stringify(run(),null,2));

