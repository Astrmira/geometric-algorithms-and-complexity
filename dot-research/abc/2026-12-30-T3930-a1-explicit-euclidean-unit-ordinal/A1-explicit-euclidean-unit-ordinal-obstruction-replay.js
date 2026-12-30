"use strict";
// Exact prime-order Euclidean ordinal obstruction: cyclotomic source relations/norm determinants.
const gcd=(a,b)=>{if(a<0n)a=-a;while(b)[a,b]=[b,a%b];return a};function R(n,d=1n){n=BigInt(n);d=BigInt(d);if(!d)throw Error("zero den");if(d<0n){n=-n;d=-d}const g=gcd(n,d);return[n/g,d/g]}
const ra=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),rn=a=>[-a[0],a[1]],rs=(a,b)=>ra(a,rn(b)),rm=(a,b)=>R(a[0]*b[0],a[1]*b[1]),rd=(a,b)=>R(a[0]*b[1],a[1]*b[0]),sg=a=>a[0]>0n?1:a[0]<0n?-1:0,rc=(a,b)=>sg(rs(a,b)),rz=R(0),ro=R(1);
const rv=(a,b)=>a.map((x,i)=>rs(x,b[i])),rdot=(a,b)=>a.reduce((s,x,i)=>ra(s,rm(x,b[i])),rz);
const va=(a,b)=>a.map((x,i)=>x+b[i]),sub=(a,b)=>a.map((x,i)=>x-b[i]),shift=(a,k)=>a.map((_,i)=>a[(i-k%a.length+a.length)%a.length]),can=a=>a.map(x=>x-a.at(-1)),iszero=a=>can(a).every(x=>x===0n),eq=(a,b)=>iszero(sub(a,b)),l1=a=>a.reduce((s,x)=>s+(x<0n?-x:x),0n),unit=(r,j,a=1n)=>Array.from({length:r},(_,i)=>i===j?a:0n);
function det(A){let a=A.map(r=>r.slice()),s=1n,last=1n,n=a.length;if(n===1)return a[0][0];for(let k=0;k<n-1;k++){if(!a[k][k]){let j=k+1;while(j<n&&!a[j][k])j++;if(j===n)return 0n;[a[j],a[k]]=[a[k],a[j]];s=-s}const pivot=a[k][k];for(let i=k+1;i<n;i++)for(let j=k+1;j<n;j++){let v=a[i][j]*pivot-a[i][k]*a[k][j];if(v%last)throw Error("Bareiss");a[i][j]=v/last}for(let i=k+1;i<n;i++)a[i][k]=0n;last=pivot}return s*a[n-1][n-1]}
function prime(q){if(q<2)return false;for(let i=2;i*i<=q;i++)if(q%i===0)return false;return true}
function partitions(n,lo=1){if(!n)return[[]];let a=[];for(let i=lo;i<=n;i++)for(const p of partitions(n-i,i))a.push([i,...p]);return a}
let seed=786329;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)|0;return (seed>>>0)%n}
const banks=[];
for(const D of [1,2,3,4,5,6,8,10,12,16,20]){
 let r=D+1;while(!prime(r))r++;const M=r+2,K=3*D+3,zero=unit(r,0,0n);
 let sourceRelations=0;for(let i=0;i<r;i++){if(!eq(shift(unit(r,i),r),unit(r,i))||!eq(shift(unit(r,i),1),unit(r,(i+1)%r)))throw Error("rotation");sourceRelations+=2;
 for(let j=0;j<r;j++){if(!eq(va(unit(r,i),unit(r,j)),va(unit(r,j),unit(r,i))))throw Error("commute");sourceRelations++}}
 let a=zero;for(let i=0;i<r;i++)a=va(a,unit(r,i));if(!iszero(a))throw Error("root sum");sourceRelations++;if(iszero(unit(r,0,BigInt(r))))throw Error("nonzero power");sourceRelations++;
 let wordChecks=0,stock=[];for(let j=0;j<40;j++){let x=zero;for(let m=0;m<K;m++){const type=rnd(3);if(type===0)x=shift(x,rnd(r));else if(type===1)x=va(x,unit(r,rnd(r),BigInt(rnd(2*M+1)-M)));else{const k=rnd(r+1);let add=zero;for(let j=0;j<k;j++)add=va(add,unit(r,j));x=va(x,add)}
 if(l1(x)>BigInt((m+1)*M))throw Error("coefficient bound");wordChecks++}stock.push(x)}
 let norms=0,minAbsNorm=null,maxAbsNorm=null;for(let i=0;i<stock.length;i+=3)for(let j=i+1;j<stock.length;j+=7){let z=sub(stock[i],stock[j]);if(iszero(z))continue;const B=l1(z);if(B>BigInt(2*K*M))throw Error("difference norm bound");
 const Mx=Array.from({length:r-1},(_,i)=>Array.from({length:r-1},(_,j)=>can(shift(z,j))[i])),N=det(Mx),absN=N<0n?-N:N;if(!absN||absN>B**BigInt(r-1))throw Error("algebraic norm");norms++;if(minAbsNorm===null||absN<minAbsNorm)minAbsNorm=absN;if(maxAbsNorm===null||absN>maxAbsNorm)maxAbsNorm=absN}
 let partitionChecks=0;for(let m=1;m<=D;m++)for(const ks of partitions(m)){if(ks.every(k=>r%k===0)&&ks.some(k=>k!==1))throw Error("prime cycle");partitionChecks++}
 banks.push({D,r,K,M,sourceRelations,wordChecks,norms,minAbsNorm:String(minAbsNorm),maxAbsNorm:String(maxAbsNorm),partitionChecks})
}
let tieLinks=0;for(let i=1;i<=120;i++){let a=[R(i,123),R(i%7,17)];let b;
 b=[ra(a[0],R(i%9+1,1000)),ra(a[1],R(i%11+1,1500))];const h=rv(b,a),s=rdot(h,h),r2=R(1,16),mid=a.map((x,j)=>rd(ra(x,b[j]),R(2))),w=[rn(h[1]),h[0]],rad=rd(rs(r2,rd(s,R(4))),s);if(sg(rad)<=0)throw Error("link step");
 for(const x of [a,b]){const v=rv(mid,x);if(sg(rdot(v,w))||rc(ra(rdot(v,v),rm(rad,rdot(w,w))),r2))throw Error("tie link");tieLinks++}}
const out={banks,tieLinks};if(typeof process!=="undefined")console.log(JSON.stringify(out,null,2));
