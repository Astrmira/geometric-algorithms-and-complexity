"use strict";
let assertions=0,permutationPatternCases=0,negativeAssociationCases=0,emptyBounds=0,arcBanks=0,arcWitnesses=0,actualPowerSigns=0;
function ok(x){assertions++;if(!x)throw Error("check "+assertions)}
function pop(x){let s=0;while(x){x&=x-1;s++}return s}
for(let m=2;m<=14;m++)for(let k=1;k*2<=m;k++)for(let t=0;t<=m;t++){
 const B=Math.floor(m/k),bm=Array.from({length:B},(_,j)=>((1<<k)-1)<<(j*k)),limit=1<<m;
 let total=0,empty=0,both=0,sing=0,other=0,all=0;
 for(let mask=0;mask<limit;mask++)if(pop(mask)===t){total++;permutationPatternCases++;let hits=bm.map(b=>(b&mask)!==0);if(!hits[0])empty++;if(hits[0])sing++;if(hits.slice(1).every(Boolean))other++;if(hits.every(Boolean))all++}
 ok(total>0);ok(BigInt(all)*BigInt(total)<=BigInt(sing)*BigInt(other));negativeAssociationCases++;
 // Exact all-hit <= product of equal block hit marginals, integer arithmetic.
 ok(BigInt(all)*BigInt(total)**BigInt(B-1)<=BigInt(sing)**BigInt(B));negativeAssociationCases++;
 if(t*4<=m){let lhs=BigInt(empty)*BigInt(m)**BigInt(k),rhs=BigInt(total)*BigInt(m-2*t)**BigInt(k);ok(lhs>=rhs);emptyBounds++}
}
// Rational points on unit circle in z=0. Scaffold outside the parent unit sphere.
// Every cyclic consecutive arc separated by chord between rational half-angle gap points.
const Q=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}let c=a<0n?-a:a,d=b;while(d){let e=c%d;c=d;d=e}return [a/c,b/c]};
const add=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]),sgn=a=>a[0]<0n?-1:a[0]>0n?1:0;
function circle(a,b){a=BigInt(a);b=BigInt(b);let z=a*a+b*b;return [Q(b*b-a*a,z),Q(2n*a*b,z),Q(0)]}
function q0(p){return sub(p.map(x=>mul(x,x)).reduce(add,Q(0)),Q(1))}
for(let n of [4,7,11,17,29]){
 arcBanks++;const P=Array.from({length:n},(_,i)=>circle(i,1)),gaps=Array.from({length:n},(_,i)=>i===n-1?circle(-1,1):circle(2*i+1,2));
 const X=P.concat([[Q(2),Q(0),Q(0)],[Q(0),Q(0),Q(3)],[Q(-2),Q(3),Q(1)]]);
 for(let l=0;l<n;l++)for(let k=1;k<n;k++){let a=gaps[(l+n-1)%n],b=gaps[(l+k-1)%n],dx=sub(b[0],a[0]),dy=sub(b[1],a[1]);
 function raw(p){return sub(mul(dx,sub(p[1],a[1])),mul(dy,sub(p[0],a[0])))}
 let orient=sgn(raw(P[l]));ok(orient!==0);const q1=p=>orient>0?neg(raw(p)):raw(p);
 let e=Q(1);while(X.slice(n).some(p=>sgn(add(q0(p),mul(e,q1(p))))<=0))e=mul(e,Q(1,2));
 for(let i=0;i<X.length;i++){const want=i<n&&((i-l+n)%n)<k;let v=add(q0(X[i]),mul(e,q1(X[i])));ok(sgn(v)===(want?-1:1));actualPowerSigns++}
 arcWitnesses++;
 }
}
console.log(JSON.stringify({assertions,permutationPatternCases,negativeAssociationCases,emptyBounds,arcBanks,arcWitnesses,actualPowerSigns},null,2));
