"use strict";
const gcd=(a,b)=>{if(a<0n)a=-a;if(b<0n)b=-b;while(b){let t=a%b;a=b;b=t;}return a||1n;};
function F(n,d=1n){n=BigInt(n);d=BigInt(d);if(!d)throw Error("zero denominator");if(d<0n){n=-n;d=-d;}let g=gcd(n,d);return [n/g,d/g];}
const Z=F(0),O=F(1),T=F(2),add=(a,b)=>F(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>F(-a[0],a[1]),sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>F(a[0]*b[0],a[1]*b[1]),div=(a,b)=>F(a[0]*b[1],a[1]*b[0]),sq=a=>mul(a,a),eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];
const zeros=n=>Array.from({length:n},()=>Z),unit=(n,i)=>Array.from({length:n},(_,j)=>j===i?O:Z),dot=(a,b)=>a.reduce((s,x,i)=>add(s,mul(x,b[i])),Z),norm=a=>dot(a,a),plus=(a,b)=>a.map((x,i)=>add(x,b[i])),minus=(a,b)=>a.map((x,i)=>sub(x,b[i])),scale=(a,t)=>a.map(x=>mul(x,t)),cat=(a,b)=>a.concat(b),pow=(a,n)=>F(a[0]**BigInt(n),a[1]**BigInt(n));




let maxerrs=[Z,Z,Z,Z];function errRatio(i,e,t){let q=div(abs(e),sq(t)); if(lt(maxerrs[i],q))maxerrs[i]=q;}

let counter={assertions:0,widthBanks:0,densityChecks:0,truncatedPowerDerivativeChecks:0,signedConvolutionIdentityChecks:0,totalVariationBounds:0,ratioIdentityChecks:0,beurlingStepIdentities:0};
function ck(ok,m){counter.assertions++;if(!ok)throw Error(m);}
function qck(a,b,m){ck(eq(a,b),m);}
const tr=A=>A[0].map((_,i)=>A.map(r=>r[i])),mv=(A,x)=>A.map(r=>dot(r,x)),mm=(A,B)=>A.map(r=>tr(B).map(s=>dot(r,s)));
function rank(A,n){let R=A.map(r=>r.slice()),r=0;for(let j=0;j<n&&r<R.length;j++){let k=r;while(k<R.length&&!R[k][j][0])k++;if(k===R.length)continue;[R[r],R[k]]=[R[k],R[r]];let v=R[r][j];R[r]=R[r].map(x=>div(x,v));for(let i=r+1;i<R.length;i++)if(R[i][j][0])R[i]=minus(R[i],scale(R[r],R[i][j]));r++;}return r;}
const qmul=(a,b)=>{
 let [w,x,y,z]=a,[W,X,Y,Z]=b;
 return [
  sub(sub(sub(mul(w,W),mul(x,X)),mul(y,Y)),mul(z,Z)),
  add(add(mul(w,X),mul(x,W)),sub(mul(y,Z),mul(z,Y))),
  add(add(mul(w,Y),mul(y,W)),sub(mul(z,X),mul(x,Z))),
  add(add(mul(w,Z),mul(z,W)),sub(mul(x,Y),mul(y,X)))
 ];
};
const conj=a=>[a[0],neg(a[1]),neg(a[2]),neg(a[3])];
const omul=(a,b)=>{let A=a.slice(0,4),B=a.slice(4),C=b.slice(0,4),D=b.slice(4);return cat(minus(qmul(A,C),qmul(conj(D),B)),plus(qmul(D,A),qmul(B,conj(C))));};
const cmul=(a,b)=>[sub(mul(a[0],b[0]),mul(a[1],b[1])),add(mul(a[0],b[1]),mul(a[1],b[0]))];
const pad=(a,n)=>a.concat(zeros(n-a.length)),phi=(u,v,B)=>[O,...u,...v,norm(u),norm(v),...B(u,v)],
      key=x=>x.map(r=>r.join("/")).join(",");

const abs=a=>a[0]<0n?neg(a):a,le=(a,b)=>a[0]*b[1]<=b[0]*a[1],nn=8;
const fact=n=>{let z=1n;for(let i=2;i<=n;i++)z*=BigInt(i);return z;};
function sumsub(widths){let out=[{s:Z,sign:1n}];for(let a of widths)out=out.concat(out.map(q=>({s:add(q.s,a),sign:-q.sign})));return out;}
function makeDensity(widths,m){
 let ds=widths.length-1-m;
 if(ds<1)throw Error("need continuous derivative");
 let den=widths.reduce((a,b)=>mul(a,b),F(fact(ds))),terms=sumsub(widths);
 return x=>{let y=Z;for(let q of terms){let t=sub(x,q.s);if(t[0]>0n)y=add(y,mul(F(q.sign),pow(t,ds)));}return div(y,den);};
}
const banks=[{name:"factorial-squared",mu:m=>BigInt(m*m),L:m=>BigInt(Math.ceil(Math.sqrt(m)))},{name:"factorial-cubed-shifted",mu:m=>BigInt((m+1)**3),L:m=>BigInt(m)},{name:"exponential-ratios",mu:m=>2n**BigInt(m),L:m=>BigInt(m+1)}];
let results=[];
for(let b of banks){
 let widths=[F(1),...Array.from({length:nn-1},(_,i)=>F(b.L(i+1),b.mu(i+1)))],span=widths.reduce(add,Z),points=Array.from({length:33},(_,i)=>mul(span,F(i,32))).concat([F(-1),add(span,O)]);
 points=points.concat(sumsub(widths).slice(0,20).map(x=>x.s));let bankChecks=0,maximumD0=Z;
 for(let m=0;m<=nn-2;m++){
  let direct=makeDensity(widths,m),remaining=[widths[0],...widths.slice(m+1)],rest=makeDensity(remaining,0),shifts=sumsub(widths.slice(1,m+1)),coef=widths.slice(1,m+1).reduce((a,b)=>div(a,b),O);
  let bound=mul(F(2n**BigInt(m)),coef),M=1n,L=1n;for(let i=1;i<=m;i++){M*=b.mu(i);L*=b.L(i);}
  qck(coef,F(M,L),"exact convolution width product derivative weight");counter.ratioIdentityChecks++;
  for(let x of points){
    let a=direct(x);counter.truncatedPowerDerivativeChecks++;
    let via=mul(coef,shifts.reduce((s,q)=>add(s,mul(F(q.sign),rest(sub(x,q.s)))),Z));
    qck(a,via,"signed interval derivative convolution identity");counter.signedConvolutionIdentityChecks++;
    ck(le(abs(a),bound),"signed-measure total variation derivative bound");counter.totalVariationBounds++;bankChecks++;
    if(m===0){ck(a[0]>=0n,"finite physical probability density");counter.densityChecks++;if(le(maximumD0,a))maximumD0=a;}
  }
 }
 for(let h of [O,F(1,2),F(1,4),F(1,16)]){
   let B=O,L=1n;
   for(let m=1;m<=100;m++){
     L*=b.L(m);let next=div(F(2n**BigInt(m),L),pow(h,m));
     qck(next,mul(B,div(T,mul(h,F(b.L(m))))),"normalized Beurling estimate ratio");
     if(le(F(2),mul(h,F(b.L(m)))))ck(le(next,B),"after threshold ratio nonincrease");
     B=next;counter.beurlingStepIdentities++;
   }
 }
 counter.widthBanks++;results.push({bank:b.name,intervals:nn,gridPoints:points.length,derivativeOrders:nn-1,finiteIdentityChecks:bankChecks,maxDensityOnGrid:keyQ(maximumD0)});
}
function keyQ(x){return x.join("/");}
console.log(JSON.stringify({scope:"exact finite uniform interval convolution controls; infinite smooth/Beurling bump proof is analytical",counter,results},null,2)+"\n");
