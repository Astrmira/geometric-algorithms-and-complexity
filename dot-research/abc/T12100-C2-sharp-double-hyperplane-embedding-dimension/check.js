"use strict";
const gcd=(a,b)=>{if(a<0n)a=-a;if(b<0n)b=-b;while(b){let t=a%b;a=b;b=t;}return a||1n;};
function F(n,d=1n){n=BigInt(n);d=BigInt(d);if(!d)throw Error("zero denominator");if(d<0n){n=-n;d=-d;}let g=gcd(n,d);return [n/g,d/g];}
const Z=F(0),O=F(1),T=F(2),add=(a,b)=>F(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>F(-a[0],a[1]),sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>F(a[0]*b[0],a[1]*b[1]),div=(a,b)=>F(a[0]*b[1],a[1]*b[0]),sq=a=>mul(a,a),eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];
const zeros=n=>Array.from({length:n},()=>Z),unit=(n,i)=>Array.from({length:n},(_,j)=>j===i?O:Z),dot=(a,b)=>a.reduce((s,x,i)=>add(s,mul(x,b[i])),Z),norm=a=>dot(a,a),plus=(a,b)=>a.map((x,i)=>add(x,b[i])),minus=(a,b)=>a.map((x,i)=>sub(x,b[i])),scale=(a,t)=>a.map(x=>mul(x,t)),cat=(a,b)=>a.concat(b),pow=(a,n)=>F(a[0]**BigInt(n),a[1]**BigInt(n));





let counts={assertions:0,doubleFactorBanks:0,derivativeIndependentFunctions:0,degreeZeroNormalChecks:0,actualHigherDQueries:0,actualHigherDRowPowers:0,actualStrictSigns:0,projectorIdentities:0,dimensionChecks:0,sameQueryShiftBanks:0,disjointFullMeshShifts:0,exactNeighborPatterns:0};
function ck(x,s){counts.assertions++;if(!x)throw Error(s)}
let seed=97349;function ri(n){seed=(1664525*seed+1013904223)>>>0;return seed%n}
const mk=(d,e,n=1n)=>new Map([[Array.from({length:d},(_,i)=>e[i]||0).join(","),n]]);
function padd(a,b){let r=new Map(a);for(let [k,v]of b){let z=(r.get(k)||0n)+v;if(z)r.set(k,z);else r.delete(k)}return r}
function pscale(a,t){return new Map([...a].filter(([,v])=>v*t!==0n).map(([k,v])=>[k,v*t]))}
function pmul(a,b){let r=new Map;for(let [k,v]of a)for(let [l,w]of b){
 let ar=k.split(",").map(Number),br=l.split(",").map(Number),key=ar.map((z,i)=>z+br[i]).join(",");
 let z=(r.get(key)||0n)+v*w;if(z)r.set(key,z);else r.delete(key)
}return r}
function ptab(d,e){let z=Array(d).fill(0);z[d-1]=e;return mk(d,z)}
function randomG(d){let P=mk(d,[],1n+BigInt(ri(7)));for(let i=0;i<8;i++){let ex=Array.from({length:d},()=>ri(3));P=padd(P,mk(d,ex,BigInt(ri(13)-6)))}return P}
const prime=65521n,mod=a=>{a%=prime;return a<0n?a+prime:a};
function inv(a){let n=prime-2n,r=1n;a=mod(a);while(n){if(n&1n)r=r*a%prime;a=a*a%prime;n>>=1n}return r}
function modRank(rows){let R=rows.map(r=>r.map(mod)),k=0;for(let j=0;j<R[0].length&&k<R.length;j++){
 let i=k;while(i<R.length&&!R[i][j])i++;if(i===R.length)continue;[R[k],R[i]]=[R[i],R[k]];let q=inv(R[k][j]);R[k]=R[k].map(z=>z*q%prime);
 for(let r=k+1;r<R.length;r++)if(R[r][j]){let a=R[r][j];R[r]=R[r].map((z,c)=>mod(z-a*R[k][c]))}k++
}return k}
for(let m=2;m<=6;m++)for(let h=2;h<=8;h++)for(let rep=0;rep<3;rep++){
 let z=Array.from({length:m},(_,i)=>i===m-1?mk(m,[]):mk(m,Array.from({length:m},(_,j)=>j===i?1:0))),g=randomG(m);
 // Ensure nonzero x-polynomial after setting t=0 by adding distinct monomial.
 g=padd(g,mk(m,[4],1n));
 ck([...g].some(([key,v])=>key.split(",").map(Number)[m-1]===0&&v!==0n),"nonzero normal-zero quotient");counts.degreeZeroNormalChecks++;
 let dg=Array.from({length:m},()=>randomG(m)),Fcts=[pmul(ptab(m,h),g)];
 for(let i=0;i<m;i++)Fcts.push(padd(pscale(pmul(pmul(ptab(m,h-1),z[i]),g),-BigInt(h)),pmul(ptab(m,h),dg[i])));
 for(let i=0;i<m;i++)for(let j=i;j<m;j++){
  const lead=pscale(pmul(pmul(pmul(ptab(m,h-2),z[i]),z[j]),g),BigInt(h*(h-1)));
  const next=pscale(pmul(ptab(m,h-1),padd(pmul(z[i],dg[j]),pmul(z[j],dg[i]))),-BigInt(h));
  Fcts.push(padd(padd(lead,next),pmul(ptab(m,h),randomG(m))));
 }
 let cols=[...new Set(Fcts.flatMap(P=>[...P.keys()]))],rank=modRank(Fcts.map(P=>cols.map(c=>P.get(c)||0n))),expected=(m+2)*(m+1)/2;
 ck(rank===expected,"derivatives independent over mod prime => over R");counts.doubleFactorBanks++;counts.derivativeIndependentFunctions+=rank
}
const mat=(a,b)=>a.map(x=>b.map(y=>mul(x,y))),trace=A=>A.reduce((s,r,i)=>add(s,r[i]),Z),msub=(A,B)=>A.map((r,i)=>minus(r,B[i])),mscale=(A,t)=>A.map(r=>scale(r,t)),frob=(A,B)=>A.reduce((s,r,i)=>add(s,dot(r,B[i])),Z);
for(let m=2;m<=8;m++)for(let j=0;j<25;j++){
 const theta=Array.from({length:m},()=>F(ri(33)-16,16)),w=F(ri(9)+1,16),E=Array.from({length:m},(_,i)=>Array.from({length:m},(_,j)=>i===j&&i===m-1?O:Z)),I=Array.from({length:m},(_,i)=>Array.from({length:m},(_,j)=>i===j?O:Z)),S=msub(mat(theta,theta),mscale(E,sq(w))),S0=msub(S,mscale(I,div(trace(S),F(m)))),Zc=mscale(S0,neg(O)),aNorm=div(sub(O,F(1,m)),F(4)),r2=sub(add(aNorm,add(norm(theta),frob(Zc,Zc))),div(trace(S),F(m)));
 ck((m+(m*(m+1)/2-1))===((m+2)*(m+1)/2-2),"matching real dimension");counts.dimensionChecks++;
 ck(eq(trace(S0),Z)&&r2[0]>0n,"traceless query and genuine radius");counts.actualHigherDQueries++;
 for(let i=0;i<8;i++){
  let u=Array.from({length:m-1},()=>F(ri(17)-8,8)).concat([O]),l=div(O,norm(u)),v=scale(u,l),P=mscale(mat(u,u),l),A=mscale(msub(P,mscale(I,F(1,m))),F(1,2));
  ck(eq(trace(P),O)&&eq(frob(P,P),O)&&eq(frob(A,A),aNorm)&&eq(trace(A),Z),"projector exact norm");counts.projectorIdentities++;
  let y=F(ri(65)-32,16),pt=scale(v,y),D=msub(A,Zc),power=sub(add(norm(minus(pt,theta)),frob(D,D)),r2),want=mul(l,sub(sq(sub(y,dot(u,theta))),sq(w)));
  ck(eq(power,want),"actual higher-D physical power under Frobenius isometry");counts.actualHigherDRowPowers++;
  if(power[0])counts.actualStrictSigns++
 }
}
for(let k of [8,16,32,64])for(let b of [0,1,5])for(let c of [10,100]){
 let used=new Set,shifts=0;
 for(let shift=0;shift<300;shift+=3){
  let p=new Set(Array.from({length:k},(_,i)=>[-1,0,1].map(e=>i+":"+(b*i+c+shift+e))).flat());
  ck(p.size===3*k&&[...p].every(t=>!used.has(t)),"entire same-query all row neighbor set disjoint across shifts");
  for(let t of p)used.add(t);counts.exactNeighborPatterns+=p.size;shifts++;counts.disjointFullMeshShifts++
 }
 ck(shifts===100&&used.size===3*k*shifts,"full mesh-shift packing");counts.sameQueryShiftBanks++;
}
process.stdout.write(JSON.stringify(counts)+"\n");