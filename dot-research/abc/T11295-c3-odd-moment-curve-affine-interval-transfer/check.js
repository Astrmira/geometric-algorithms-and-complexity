"use strict";
const gcd=(a,b)=>{if(a<0n)a=-a;if(b<0n)b=-b;while(b){let t=a%b;a=b;b=t;}return a||1n;};
function F(n,d=1n){n=BigInt(n);d=BigInt(d);if(!d)throw Error("zero denominator");if(d<0n){n=-n;d=-d;}let g=gcd(n,d);return [n/g,d/g];}
const Z=F(0),O=F(1),T=F(2),add=(a,b)=>F(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>F(-a[0],a[1]),sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>F(a[0]*b[0],a[1]*b[1]),div=(a,b)=>F(a[0]*b[1],a[1]*b[0]),sq=a=>mul(a,a),eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];
const zeros=n=>Array.from({length:n},()=>Z),unit=(n,i)=>Array.from({length:n},(_,j)=>j===i?O:Z),dot=(a,b)=>a.reduce((s,x,i)=>add(s,mul(x,b[i])),Z),norm=a=>dot(a,a),plus=(a,b)=>a.map((x,i)=>add(x,b[i])),minus=(a,b)=>a.map((x,i)=>sub(x,b[i])),scale=(a,t)=>a.map(x=>mul(x,t)),cat=(a,b)=>a.concat(b),pow=(a,n)=>F(a[0]**BigInt(n),a[1]**BigInt(n));




let maxerrs=[Z,Z,Z,Z];function errRatio(i,e,t){let q=div(abs(e),sq(t)); if(lt(maxerrs[i],q))maxerrs[i]=q;}

let counter={assertions:0,oddDimensions:0,traceNormCoefficientChecks:0,endpointQChecks:0,safePhysicalStocks:0,intervalPatterns:0,positiveRadiusBalls:0,physicalPowerChecks:0,exactTraceSigns:0,badActualDeformations:0,badAlternatingRuns:0,gapStocks:0,allGapSubsets:0,balancedGapMinima:0,exactThresholdFormula:0};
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

const choose=(n,k)=>{let a=1n;for(let i=1;i<=k;i++)a=a*BigInt(n-i+1)/BigInt(i);return a;};
for(let d=3;d<=149;d+=2){
 let a=Array.from({length:d},(_,k)=>choose(d+1+k,d+1));
 for(let k=0;k<d;k++){
  let coef=0n;for(let i=0;i<d;i+=2){let j=2*k-i;if(j>=0&&j<d&&j%2===0)coef+=a[i]*a[j];}
  let rhs=BigInt(d)*coef,lhs=BigInt(d-k)*a[k]*a[k];
  ck(rhs>=lhs&&(k===0?rhs===lhs:rhs>lhs),"coefficient bound");counter.traceNormCoefficientChecks++;
 }
 // Q=I+(kappa-1)(I-J)/2 at the exact spectral endpoint; compare at zero and two nonzero rationals.
 let K=F(d+1,d-1),A=div(add(K,O),T),B=div(sub(O,K),T);
 for(let t of [Z,F(1,3),F(-1,2)]){
  let trH=Z,rev=Z;
  for(let k=0;k<d;k+=2)trH=add(trH,mul(F(a[k]),pow(t,k)));
  rev=F(d);let h=add(mul(A,trH),mul(B,rev));
  ck(t[0]?h[0]>0n:!h[0],"exact endpoint Q derivative sign");counter.endpointQChecks++;
 }
 counter.oddDimensions++;
}
const p=(t,d)=>Array.from({length:d},(_,i)=>pow(t,i+1));
const affine=(v,s)=>v.map((x,i)=>add(mul(div(add(O,s),T),x),mul(div(sub(O,s),T),v[v.length-1-i])));
const polyMul=(a,b)=>{let c=zeros(a.length+b.length-1);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]=add(c[i+j],mul(a[i],b[j]));return c;};
const pe=(a,t)=>a.reduceRight((v,x)=>add(x,mul(t,v)),Z);
function interp(cuts,d,s){
 let P=zeros(d+1);
 for(let i=0;i<cuts.length;i++){
  let L=[O],den=O;
  for(let j=0;j<cuts.length;j++)if(j!==i){L=polyMul(L,[neg(cuts[j]),O]);den=mul(den,sub(cuts[i],cuts[j]));}
  P=plus(P,scale(L,div(norm(affine(p(cuts[i],d),s)),den)));
 }
 return P;
}
const pop=x=>{let n=0;while(x){x&=x-1;n++;}return n;};
function runs(mask,n){let rr=[];for(let i=0;i<n;i++)if((mask>>i)&1){let l=i;while(i+1<n&&((mask>>(i+1))&1))i++;rr.push([l,i]);}return rr;}
const cases=[{d:3,s:F(7,5),bad:F(3,2)},{d:5,s:F(6,5),bad:F(5,4)},{d:7,s:F(11,10),bad:F(6,5)}],report=[];
function checkPhysical(d,s,ts,cuts,want){
 let P=interp(cuts,d,s),b=Array.from({length:d},(_,i)=>F(i%3-1,3)),v=scale(affine(P.slice(1),div(O,s)),F(-1,2)),cen=minus(b,v),r2=add(P[0],norm(v));
 ck(r2[0]>0n,"positive true radius");counter.positiveRadiusBalls++;
 for(let i=0;i<ts.length;i++){
  let x0=affine(p(ts[i],d),s),x=plus(x0,b),power=sub(norm(minus(x,cen)),r2);
  qck(power,sub(norm(x0),pe(P,ts[i])),"actual lifted sphere power identity");counter.physicalPowerChecks++;
  ck(power[0]!==0n&&(power[0]<0n)===!!(want&(1<<i)),"strict genuine ball trace signs");counter.exactTraceSigns++;
 }
}
for(let c of cases){
 let {d,s,bad}=c,m=(d+1)/2,n=d+2,ts=Array.from({length:n},(_,i)=>F(2*i-n+1,4)),ct=0;
 for(let want=1;want<1<<n;want++){
  let rr=runs(want,n);if(rr.length>m)continue;
  let cuts=[];for(let [l,r] of rr){cuts.push(l?div(add(ts[l-1],ts[l]),T):sub(ts[0],O));cuts.push(r+1<n?div(add(ts[r],ts[r+1]),T):add(ts[n-1],O));}
  for(let i=rr.length;i<m;i++){cuts.push(add(ts[n-1],F(2*(i-rr.length)+2)),add(ts[n-1],F(2*(i-rr.length)+3)));}
  checkPhysical(d,s,ts,cuts,want);counter.intervalPatterns++;ct++;
 }
 counter.safePhysicalStocks++;
 let bs=Array.from({length:2*m+1},(_,i)=>F(i-m,1000)),cuts=bs.slice(0,-1).map((x,i)=>div(add(x,bs[i+1]),T)),want=bs.reduce((z,x,i)=>i%2===0?z|(1<<i):z,0);
 checkPhysical(d,bad,bs,cuts,want);counter.badActualDeformations++;counter.badAlternatingRuns+=m+1;
 report.push({dimension:d,physicalSafePatterns:ct,badRuns:m+1,minimumBadNodes:bs.length});
}
for(let n=1;n<=13;n++)for(let m=1;m<=Math.min(5,n);m++){
 let best=Array(n+1).fill(Infinity);
 for(let mask=0;mask<1<<n;mask++){
  let b=pop(mask),gs=[0];
  for(let i=0;i<n;i++)if(mask&(1<<i))gs.push(0);else gs[gs.length-1]++;
  let occ=gs.sort((a,b)=>b-a).slice(0,m).reduce((a,b)=>a+b,0);best[b]=Math.min(best[b],occ);counter.allGapSubsets++;
 }
 let formula=best.map((v,b)=>{let q=Math.floor((n-b)/(b+1)),u=(n-b)%(b+1),j=Math.min(m,b+1);return j*q+Math.min(j,u);});
 for(let b=0;b<=n;b++){ck(best[b]===formula[b],"exhaustive balanced-gap minima");counter.balancedGapMinima++;}
 for(let k=1;k<=n;k++){ck(best.findIndex(x=>x<k)===formula.findIndex(x=>x<k),"exact threshold net");counter.exactThresholdFormula++;}
 counter.gapStocks++;
}
console.log(JSON.stringify({scope:"independent odd-dimensional trace-norm audit, exact rational actual ball interpolation, exhaustive ordered gap nets",counter,report},null,2)+"\n");
