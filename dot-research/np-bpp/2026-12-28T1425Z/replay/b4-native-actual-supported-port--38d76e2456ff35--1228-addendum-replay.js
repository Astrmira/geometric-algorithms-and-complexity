"use strict";
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){[a,b]=[b,a%b]}return a}
function R(a,b=1n){a=BigInt(a);b=BigInt(b);if(!b)throw Error("zero");if(b<0n){a=-a;b=-b}let g=gcd(a,b);return[a/g,b/g]}
function ra(x,y){return R(x[0]*y[1]+y[0]*x[1],x[1]*y[1])}function rm(x,y){return R(x[0]*y[0],x[1]*y[1])}function rd(x,y){return R(x[0]*y[1],x[1]*y[0])}function rn(x){return R(-x[0],x[1])}function abs(x){return x[0]<0n?rn(x):x}function le(x,y){return x[0]*y[1]<=y[0]*x[1]}function rp(x,k){return R(x[0]**BigInt(k),x[1]**BigInt(k))}
function C(x=R(0),y=R(0)){return[x,y]}function ca(x,y){return C(ra(x[0],y[0]),ra(x[1],y[1]))}function cm(x,y){return C(ra(rm(x[0],y[0]),rn(rm(x[1],y[1]))),ra(rm(x[0],y[1]),rm(x[1],y[0])))}function cn(x){return C(rn(x[0]),rn(x[1]))}function norm(x){return ra(abs(x[0]),abs(x[1]))}function cp(x,k){let p=C(R(1));for(;k;k>>=1,x=cm(x,x))if(k&1)p=cm(p,x);return p}
function root(x,q,P=240){if(x[0]<0n)throw Error("negative");if(!x[0])return R(0);let B=BigInt(x[0].toString(2).length),den=1n<<BigInt(P),hi=1n<<(B+BigInt(P)),lo=0n;while(hi-lo>1n){let m=(hi+lo)>>1n;if(m**BigInt(q)*x[1]<=x[0]*den**BigInt(q))lo=m;else hi=m}return R(lo,den)}
function phase(q,h){h=((h%(2*q))+2*q)%(2*q);if(q===1)return C(R(h?-1:1));let co=R(0),si=R(1);for(let j=2;j<q;j*=2){let old=co;co=root(rd(ra(R(1),old),R(2)),2);si=root(rd(ra(R(1),rn(old)),R(2)),2)}return cp(C(co,si),h)}
function parity(x){let p=0;for(;x;x&=x-1)p^=1;return p}
const delta=R(1,1n<<30n);
function approx(r,A0,B0){let n=(1<<r)-1,q=1<<(r-1),A=A0[0]?A0:rd(delta,R(8)),B=B0.map(x=>x[0]?x:rd(delta,R(8*n))),b=B.map(x=>rd(x,A)),rr=[];
 for(let a=1;a<=n;a++){let U=R(1),h=0;for(let l=1;l<=n;l++){let s=parity(a&l)?1:-1,v=b[l-1];U= s>0?rm(U,abs(v)):rd(U,abs(v));if(v[0]<0n)h+=s}rr.push(cm(C(root(U,q)),phase(q,h)))}
 let err=abs(ra(A,rn(A0)));let emax=R(0);
 for(let l=1;l<=n;l++){let p=C(A);for(let a=1;a<=n;a++)if(parity(a&l))p=cm(p,rr[a-1]);let e=norm(ca(p,C(rn(B0[l-1]))));err=ra(err,e);if(le(emax,e))emax=e}
 if(!le(err,delta))throw Error("orbit coeff error "+r);
 return {A,rr,error:err,maxError:emax}
}
function sig(r,A,B){let t=[];for(let x=0;x<(1<<r);x++){let y=A;for(let l=1;l<(1<<r);l++)y=ra(y,parity(x&l)?rn(B[l-1]):B[l-1]);t.push(y)}return t}
function spec(r,values){return Array.from({length:1<<r},(_,l)=>rd(values.reduce((s,x,j)=>ra(s,parity(l&j)?rn(x):x),R(0)),R(1<<r)))}
function exactRound(x){let [a,b]=x;if(a<0n)return-exactRound(R(-a,b));return (2n*a+b)/(2n*b)}
function testApprox(r,A,B,tag){let a=R(A),b=B.map(x=>R(x)),z=approx(r,a,b),t=sig(r,a,b);return{tag,r,types:(1<<r)-1,zeros:B.filter(x=>x===0).length,A:String(A),positive:t.every(x=>x[0]>0n),errorExceeds2neg30:!le(z.error,delta)}}
function left(q){return q&3}
function right(q,r){return r===3?((q&1)|((q>>1)&2)):((q>>2)&3)}
function vecS(mask){let z=0;for(let i=0;i<3;i++)if((mask>>i)&1)z^=i+1;return z}
function wtab(weights){let w=[0n,0n,0n,0n];for(let x=0;x<8;x++){let p=1n;for(let i=0;i<3;i++)p*=weights[i][(x>>i)&1];w[vecS(x)]+=p}return w}
function ports(r,reps,runUnary){
 const n=(1<<r)-1,k=n*reps,T=Array.from({length:k},(_,j)=>j%n+1),L=wtab([[2n,3n],[5n,1n],[7n,4n]]),M=wtab([[3n,2n],[2n,7n],[1n,6n]]);
 let counts=Array(1<<r).fill(0n),Z=0n;
 for(let t=0;t<2**k;t++){let q=0;for(let j=0;j<k;j++)if((t>>j)&1)q^=T[j];counts[q]++;Z+=L[left(q)]*M[right(q,r)]}
 let mult=1n<<BigInt(k-r);if(counts.some(x=>x!==mult))throw Error("fibers");
 let proj=0n,words=0;for(let x=0;x<8;x++)for(let y=0;y<8;y++)if(r===4||((vecS(x)^vecS(y))&1)===0){words++;let wx=[[2n,3n],[5n,1n],[7n,4n]].reduce((p,a,i)=>p*a[(x>>i)&1],1n),wy=[[3n,2n],[2n,7n],[1n,6n]].reduce((p,a,i)=>p*a[(y>>i)&1],1n);proj+=wx*wy}
 if(Z!==mult*proj)throw Error("projection normalization");
 let unary=null;if(runUnary){let Fourier=spec(r,Array.from({length:1<<r},(_,q)=>R(M[right(q,r)]))),fit=approx(r,Fourier[0],Fourier.slice(1)),sum=C();for(let t=0;t<2**k;t++){let q=0,p=C(fit.A);for(let j=0;j<k;j++){let bit=(t>>j)&1;if(bit)q^=T[j];let a=T[j]-1,rr=j<n?fit.rr[a]:C(R(1));p=cm(p,ca(C(R(1)),bit?cn(rr):rr))}sum=ca(sum,cm(p,C(R(L[left(q)]))))}
 let e=norm(ca(sum,C(R(-Z))));if(!le(e,R(1,4))||exactRound(sum[0])!==Z)throw Error("exact rounding");unary={absoluteErrorBelowQuarter:true,roundedTuplePartition:String(exactRound(sum[0])),imaginaryPartExactlyZero:sum[1][0]===0n}}
 return{r,reps,portBits:k,quotientPhases:1<<r,projectedWords:words,multiplicity:String(mult),tuplePartition:String(Z),projectedPartition:String(proj),unary}
}
let tests=[testApprox(2,4,[-1,-1,-1],"negative square"),testApprox(2,4,[1,2,0],"two nonzero"),testApprox(2,5,[1,2,3],"irrational root"),testApprox(2,0,[-1,0,2],"signed zero constant"),testApprox(3,100,[3,-2,0,1,-1,0,2],"full 7 types"),testApprox(4,100,Array.from({length:15},(_,i)=>i%3===0?0:(i%5)-2),"full 15 types")];
let result={tests,ports:[ports(3,1,true),ports(3,2,false),ports(4,1,false)],incomplete:{types:[1,2],targetNormalized:["1/4","1/4","1/4"],requiredThird:"1/16",strictlyPositive:true}};
JSON.stringify(result,null,2)