"use strict";
const gcd=(a,b)=>{if(a<0n)a=-a;if(b<0n)b=-b;while(b){let t=a%b;a=b;b=t;}return a||1n;};
function F(n,d=1n){n=BigInt(n);d=BigInt(d);if(!d)throw Error("zero denominator");if(d<0n){n=-n;d=-d;}let g=gcd(n,d);return [n/g,d/g];}
const Z=F(0),O=F(1),T=F(2),add=(a,b)=>F(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>F(-a[0],a[1]),sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>F(a[0]*b[0],a[1]*b[1]),div=(a,b)=>F(a[0]*b[1],a[1]*b[0]),sq=a=>mul(a,a),eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];
const zeros=n=>Array.from({length:n},()=>Z),unit=(n,i)=>Array.from({length:n},(_,j)=>j===i?O:Z),dot=(a,b)=>a.reduce((s,x,i)=>add(s,mul(x,b[i])),Z),norm=a=>dot(a,a),plus=(a,b)=>a.map((x,i)=>add(x,b[i])),minus=(a,b)=>a.map((x,i)=>sub(x,b[i])),scale=(a,t)=>a.map(x=>mul(x,t)),cat=(a,b)=>a.concat(b),pow=(a,n)=>F(a[0]**BigInt(n),a[1]**BigInt(n));




let maxerrs=[Z,Z,Z,Z];function errRatio(i,e,t){let q=div(abs(e),sq(t)); if(lt(maxerrs[i],q))maxerrs[i]=q;}

let counter={assertions:0,evenDimensions:0,coefficientChecks:0,endpointQChecks:0,hermiteCutSearches:0,bisectionSteps:0,actualOrdinaryBalls:0,actualSpherePowers:0,strictRealTraceSigns:0,anchoredExtraRunPatterns:0,forbiddenExtraRunPatterns:0,badSymmetricDeformations:0,badActualRuns:0,anchorExchangeChecks:0,nestedOneStepChecks:0,exactAnchoredThresholds:0};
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

const lt=(a,b)=>sub(a,b)[0]<0n,cmp=(a,b)=>lt(a,b)?-1:lt(b,a)?1:0,mid=(a,b)=>div(add(a,b),T);
const choose=(n,k)=>{let a=1n;for(let i=1;i<=k;i++)a=a*BigInt(n-i+1)/BigInt(i);return a;};
for(let d=2;d<=150;d+=2){
 let D=d-1,a=Array.from({length:D},(_,k)=>choose(d+2+k,d+2));
 for(let k=0;k<D;k++){
  let coef=0n;for(let i=0;i<D;i+=2){let j=2*k-i;if(j>=0&&j<D&&j%2===0)coef+=a[i]*a[j];}
  let rhs=BigInt(D)*coef,lhs=BigInt(D-k)*a[k]*a[k];
  ck(rhs>=lhs&&(k===0?rhs===lhs:rhs>lhs),"even derivative coefficient bound");counter.coefficientChecks++;
 }
 if(d>2){
  let K=F(d,d-2),A=div(add(K,O),T),B=div(sub(O,K),T);
  for(let t of [Z,F(1,3),F(-1,2)]){let tr=Z;for(let k=0;k<D;k+=2)tr=add(tr,mul(F(a[k]),pow(t,k)));let h=add(mul(A,tr),mul(B,F(D)));ck(t[0]?h[0]>0n:!h[0],"even exact spectral endpoint");counter.endpointQChecks++;}
 }
 counter.evenDimensions++;
}
const pm=(a,b)=>{let c=zeros(a.length+b.length-1);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]=add(c[i+j],mul(a[i],b[j]));return c;};
const pe=(a,t)=>a.reduceRight((r,x)=>add(x,mul(t,r)),Z);
const p=(t,d)=>Array.from({length:d},(_,i)=>pow(t,i+1));
const affine=(v,s)=>{let a=div(add(O,s),T),b=div(sub(O,s),T),d=v.length;return v.map((x,i)=>i===0?x:add(mul(a,x),mul(b,v[d-i])));};
function hpoly(d,s){
 let h=zeros(2*d+1),a=div(add(O,s),T),b=div(sub(O,s),T);h[2]=O;
 for(let j=2;j<=d;j++){let k=d+2-j;h[2*j]=add(h[2*j],sq(a));h[2*k]=add(h[2*k],sq(b));h[d+2]=add(h[d+2],mul(T,mul(a,b)));}return h;
}
function rem(h,cuts){
 let W=[O];for(let t of cuts)W=pm(W,[neg(t),O]);let q=h.slice(),degree=W.length-1;
 for(let i=q.length-1;i>=degree;i--){let a=q[i];if(!a[0])continue;for(let j=0;j<W.length;j++)q[i-degree+j]=sub(q[i-degree+j],mul(a,W[j]));}
 return q.slice(0,degree);
}
function runs(mask,n){let rr=[];for(let i=0;i<n;i++)if(mask&(1<<i)){let l=i;while(i+1<n&&(mask&(1<<(i+1))))i++;rr.push([l,i]);}return rr;}
function cutFor(rr,ts){let n=ts.length,cuts=[];for(let [l,r] of rr){cuts.push(l?mid(ts[l-1],ts[l]):sub(ts[0],O));cuts.push(r+1<n?mid(ts[r],ts[r+1]):add(ts[n-1],O));}return cuts;}
function physical(d,s,ts,want,P,h){
 let b=Array.from({length:d},(_,i)=>F(i%3-1,4)),v=scale(affine(P.slice(1),div(O,s)),F(-1,2)),cen=minus(b,v),r2=add(P[0],norm(v));
 ck(r2[0]>0n,"actual positive sphere radius");counter.actualOrdinaryBalls++;
 for(let i=0;i<ts.length;i++){let x=plus(affine(p(ts[i],d),s),b),power=sub(norm(minus(x,cen)),r2);qck(power,sub(pe(h,ts[i]),pe(P,ts[i])),"real affine sphere power");counter.actualSpherePowers++;ck(power[0]!==0n&&(power[0]<0n)===!!(want&(1<<i)),"strict real ball sign");counter.strictRealTraceSigns++;}
}
function maybeP(remP,d,ts,want,h){
 let P=remP.slice(0,d+1),inmax=null,outmin=null;
 for(let i=0;i<ts.length;i++){let f=sub(pe(h,ts[i]),pe(P,ts[i]));if(want&(1<<i)){if(inmax===null||lt(inmax,f))inmax=f;}else if(outmin===null||lt(f,outmin))outmin=f;}
 if(outmin!==null&&!lt(inmax,outmin))return null;
 let th=outmin===null?add(inmax,O):mid(inmax,outmin);P[0]=add(P[0],th);return P;
}
function findP(h,d,ts,want,cuts,kind){
 let make=u=>rem(h,kind==="double"?cuts.concat([u,u]):[u,...cuts.slice(1)]),hi=kind==="double"?O:ts[0],lo=kind==="double"?F(-1):sub(ts[0],O),pHi=make(hi),pLo=make(lo);
 let attempts=0;
 while(pLo[d+1][0]>=0n){lo=kind==="double"?mul(lo,T):sub(ts[0],mul(sub(ts[0],lo),T));pLo=make(lo);if(++attempts>50)throw Error("low bracket");}
 while(pHi[d+1][0]<=0n){ck(kind==="double","anchored upper dd strictly positive");hi=mul(hi,T);pHi=make(hi);if(++attempts>100)throw Error("high bracket");}
 counter.hermiteCutSearches++;
 for(let j=0;j<128;j++){let x=mid(lo,hi),P=make(x);counter.bisectionSteps++;let good=maybeP(P,d,ts,want,h);if(good)return good;if(P[d+1][0]<0n)lo=x;else hi=x;}
 throw Error("strict representative search failed");
}
const cases=[{d:2,s:O,n:5},{d:4,s:F(7,5),bad:F(3,2),n:7},{d:6,s:F(6,5),bad:F(5,4),n:8}];let rows=[];
for(let {d,s,bad,n} of cases){
 let m=d/2,ts=Array.from({length:n},(_,i)=>F(i+1,3)),h=hpoly(d,s),good=0,extra=0,forbid=0;
 for(let want=1;want<1<<n;want++){
   let rr=runs(want,n);if(rr.length>m+1)continue;
   let cuts=cutFor(rr,ts);
   if(rr.length<=m){
      for(let j=rr.length;j<m;j++)cuts.push(add(ts[n-1],F(2*(j-rr.length)+2)),add(ts[n-1],F(2*(j-rr.length)+3)));
      let P=findP(h,d,ts,want,cuts,"double");physical(d,s,ts,want,P,h);good++;
   }else if(want&1){
      let P=findP(h,d,ts,want,cuts,"first");physical(d,s,ts,want,P,h);extra++;counter.anchoredExtraRunPatterns++;
   }else{
      let low=[];for(let [l,r] of rr)low.push(ts[l-1],ts[r]);let z=rem(h,low);ck(z[d+1][0]>0n,"forbidden unanchored cuts positive lower dd");forbid++;counter.forbiddenExtraRunPatterns++;
   }
 }
 if(bad){
   let hb=hpoly(d,bad),bts=Array.from({length:d+3},(_,i)=>F(i-(m+1),1000)),bc=bts.slice(0,-1).map((x,i)=>mid(x,bts[i+1])),rp=rem(hb,bc);
   ck(!rp[d+1][0],"symmetric bad interpolation drops odd leading term");let want=bts.reduce((a,x,i)=>i%2===0?a|(1<<i):a,0);physical(d,bad,bts,want,rp.slice(0,d+1),hb);counter.badSymmetricDeformations++;counter.badActualRuns+=m+2;
 }
 rows.push({d,n,baseRunPatterns:good,extraAnchoredPatterns:extra,unanchoredForbidden:forbid,badRuns:bad?m+2:null});
}
const pop=x=>{let n=0;while(x){x&=x-1;n++;}return n;};
function gaps(mask,n){let g=[0];for(let i=0;i<n;i++)if(mask&(1<<i))g.push(0);else g[g.length-1]++;return g;}
const top=(a,m)=>a.slice().sort((x,y)=>y-x).slice(0,m).reduce((a,b)=>a+b,0);
function anchoredMiss(mask,n,m){let gs=gaps(mask,n);return gs[0]+top(gs.slice(1),m);}
function repl(S){return S?1|(S^(S&-S)):0;}
for(let n=1;n<=12;n++)for(let m=1;m<=Math.min(4,n);m++){
 let best=Array(n+1).fill(Infinity),other=Array(n).fill(Infinity);
 for(let S=0;S<1<<n;S++){
   let b=pop(S),a=anchoredMiss(S,n,m);best[b]=Math.min(best[b],a);
   if(S){ck(pop(repl(S))===b&&anchoredMiss(repl(S),n,m)<=a,"actual first-label exchange preserves missed bound");counter.anchorExchangeChecks++;}
   if(S&1){let others=S>>1;other[b-1]=Math.min(other[b-1],top(gaps(others,n-1),m));}
   if(S)for(let i=0;i<n;i++)if(!(S&(1<<i))){let T=S|(1<<i);ck((repl(S)&repl(T))===repl(S),"nested exchange one-step inclusion");counter.nestedOneStepChecks++;}
 }
 for(let k=1;k<=n;k++){
  let a=best.findIndex(v=>v<k),b=other.findIndex(v=>v<k);ck(a===1+b,"exact anchored net=first+other optimum");counter.exactAnchoredThresholds++;
 }
}
console.log(JSON.stringify({scope:"even-dimensional actual affine ball traces, exact Hermite divided difference localization, anchored gap/nested exchange",counter,rows},null,2)+"\n");
