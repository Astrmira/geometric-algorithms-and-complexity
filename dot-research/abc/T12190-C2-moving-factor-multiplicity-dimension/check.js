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

let result={assertions:0,sharpSpanBanks:0,sharpSpanRanks:0,nonlinearGraphFiltrationBanks:0,nonlinearGraphIndependentFunctions:0,circleArcFiltrationBanks:0,circleArcIndependentFunctions:0};
function verifyRank(F,expect,label){let cols=[...new Set(F.flatMap(P=>[...P.keys()]))];if(modRank(F.map(P=>cols.map(c=>P.get(c)||0n)))!==expect)throw Error(label);result.assertions++}
function ppow(P,n){let r=mk(2,[]);for(let i=0;i<n;i++)r=pmul(r,P);return r}
for(let p=1;p<=5;p++)for(let h=1;h<=5;h++){
 const expected=(h+1)*(1+h*(p-1)/2),F=[];
 for(let trial=0;trial<3*expected;trial++){
  let g=mk(2,[0,1]);
  for(let i=0;i<p;i++)g=padd(g,mk(2,[i,0],BigInt(ri(97)-48)));
  F.push(ppow(g,h))
 }
 verifyRank(F,expected,"sharp g_theta graph powers span");result.sharpSpanBanks++;result.sharpSpanRanks+=expected;
 // genuinely nonlinear base graph and normal velocity monomials.
 for(let H of [h,h+2]){
  let g=padd(mk(2,[0,1]),mk(2,[Math.max(3,p),0],-1n)),Q=padd(mk(2,[]),mk(2,[0,1])),basis=[];
  for(let j=0;j<=h;j++)for(let a=0;a<=j*(p-1);a++){
   let coef=1n;for(let l=0;l<j;l++)coef*=BigInt(H-l);
   basis.push(pscale(pmul(pmul(ppow(g,H-j),Q),mk(2,[a,0])),coef))
  }
  verifyRank(basis,expected,"normal-order graph derivative independence");result.nonlinearGraphFiltrationBanks++;result.nonlinearGraphIndependentFunctions+=expected;
 }
}
for(let h=1;h<=7;h++)for(let H of [h,h+2]){
 let g=padd(padd(mk(2,[2,0]),mk(2,[0,2])),mk(2,[],-1n)),Q=padd(mk(2,[]),mk(2,[0,1])),B=[];
 // g_theta=x²+y²-1-theta1*x-theta2*y; x/y ratio on a regular arc varies.
 for(let j=0;j<=h;j++)for(let a=0;a<=j;a++){
  let coef=1n;for(let l=0;l<j;l++)coef*=BigInt(H-l);
  B.push(pscale(pmul(pmul(ppow(g,H-j),Q),mk(2,[a,j-a])),coef))
 }
 const expected=(h+1)*(h+2)/2;
 verifyRank(B,expected,"circle real arc normal velocity product filtration");
 result.circleArcFiltrationBanks++;result.circleArcIndependentFunctions+=expected
}
process.stdout.write(JSON.stringify(result)+"\n");