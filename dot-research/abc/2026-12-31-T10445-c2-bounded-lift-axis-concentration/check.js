"use strict";
const gcd=(a,b)=>{if(a<0n)a=-a;if(b<0n)b=-b;while(b){let t=a%b;a=b;b=t;}return a||1n;};
function F(n,d=1n){n=BigInt(n);d=BigInt(d);if(!d)throw Error("zero denominator");if(d<0n){n=-n;d=-d;}let g=gcd(n,d);return [n/g,d/g];}
const Z=F(0),O=F(1),T=F(2),add=(a,b)=>F(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>F(-a[0],a[1]),sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>F(a[0]*b[0],a[1]*b[1]),div=(a,b)=>F(a[0]*b[1],a[1]*b[0]),sq=a=>mul(a,a),eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];
const zeros=n=>Array.from({length:n},()=>Z),unit=(n,i)=>Array.from({length:n},(_,j)=>j===i?O:Z),dot=(a,b)=>a.reduce((s,x,i)=>add(s,mul(x,b[i])),Z),norm=a=>dot(a,a),plus=(a,b)=>a.map((x,i)=>add(x,b[i])),minus=(a,b)=>a.map((x,i)=>sub(x,b[i])),scale=(a,t)=>a.map(x=>mul(x,t)),cat=(a,b)=>a.concat(b),pow=(a,n)=>F(a[0]**BigInt(n),a[1]**BigInt(n));




let maxerrs=[Z,Z,Z,Z];function errRatio(i,e,t){let q=div(abs(e),sq(t)); if(lt(maxerrs[i],q))maxerrs[i]=q;}

let counter={assertions:0,actualLineSpikeBanks:0,actualSourceLabels:0,axisLabelCount:0,offAxisLabelCount:0,trueRepresentativeEllipses:0,strictEscapedPoleChecks:0,actualSourceBallSigns:0,actualInvertedBallSigns:0,exactPhysicalPowerIdentities:0,actualBoundedSites:0,axisSpikeChecks:0,offAxisCollapseChecks:0,physicalVarianceBoundChecks:0,positiveDefiniteDualCandidates:0,actualViolatingEllipseWitnesses:0,axisLineDualConeChecks:0};
function ck(ok,m){counter.assertions++;if(!ok)throw Error(m);}
function qck(a,b,m){ck(eq(a,b),m);}
const abs=a=>a[0]<0n?neg(a):a,le=(a,b)=>a[0]*b[1]<=b[0]*a[1],lt=(a,b)=>a[0]*b[1]<b[0]*a[1],inv=p=>scale(p,div(O,norm(p)));
function qval(q,u,v){return add(add(sq(u),mul(q.A,sq(v))),add(add(mul(q.D,u),mul(q.E,v)),q.F0));}
function ellipse(A,h,k,r2){return{A,D:neg(mul(T,h)),E:neg(mul(T,mul(A,k))),F0:sub(add(sq(h),mul(A,sq(k))),r2),h,k,r2};}
for(let n of [3,5,9]){
 let P=[],L=F(100*n*n),Delta=F(1,n**4),eps=div(Delta,L),t=F(1,10n**18n*BigInt(n*n)),axes=0;
 for(let i=1-n;i<n;i++)for(let j=1-n;j<n;j++){P.push([F(i,n),F(j,n)]);if(i===0)axes++;}
 counter.actualSourceLabels+=P.length;counter.axisLabelCount+=axes;counter.offAxisLabelCount+=P.length-axes;
 let qs=[ellipse(F(1,2),Z,Z,F(1,5)),ellipse(F(2),F(1,5),F(-1,5),F(1,7)),ellipse(F(4),F(-1,7),F(1,3),F(1,11)),ellipse(F(1,3),Z,Z,F(1,13))];
 let H=P.map(([x,y])=>[x,mul(eps,sub(y,L))]),pre=H.map(([x,y])=>[x,y,mul(t,sq(y))]),X=pre.map(z=>scale(inv(z),Delta));
 ck(new Set(X.map(x=>x.map(v=>v.join("/")).join(","))).size===X.length,"actual distinct line-spike sites");
 for(let q of qs){
  let C=div(q.A,sq(eps)),E=div(add(mul(T,mul(q.A,L)),q.E),eps),F0=qval(q,Z,L);
  ck(F0[0]>0n&&sub(L,q.k)[0]>0n&&lt(q.r2,mul(q.A,sq(sub(L,q.k)))),"whole true ellipse projection strictly excludes escaping pole");counter.strictEscapedPoleChecks++;
  let c=scale([q.D,E,div(sub(C,O),t)],neg(F(1,2))),r2=sub(norm(c),F0),ci=scale(c,div(Delta,F0)),ri2=mul(r2,sq(div(Delta,F0)));
  ck(r2[0]>0n&&ri2[0]>0n,"both actual spheres genuine positive radius");
  for(let i=0;i<P.length;i++){
   let src=qval(q,...P[i]),p0=sub(norm(minus(pre[i],c)),r2),p1=sub(norm(minus(X[i],ci)),ri2);
   qck(p0,add(src,sq(pre[i][2])),"actual thin escaping-pole sphere power");
   qck(p1,div(mul(sq(Delta),p0),mul(F0,norm(pre[i]))),"actual physical inverted scaled sphere power");
   ck((src[0]<0n)===(p0[0]<0n),"exact source vs original actual ball membership");
   ck((src[0]<0n)===(p1[0]<0n),"exact source vs final physical ball membership");
   counter.actualSourceBallSigns++;counter.actualInvertedBallSigns++;counter.exactPhysicalPowerIdentities+=2;
  }
  counter.trueRepresentativeEllipses++;
 }
 for(let i=0;i<P.length;i++){
  ck(le(norm(X[i]),F(4)),"uniformly bounded actual maps");counter.actualBoundedSites++;
  if(P[i][0][0]===0n){
   qck(X[i][0],Z,"actual line spike x zero");
   ck(le(abs(add(X[i][1],O)),F(1,10*n*n))&&le(abs(X[i][2]),mul(Delta,t)),"axis actual physical macroscopic unit offset");counter.axisSpikeChecks++;
  }else{ck(le(norm(X[i]),F(1,n**6)),"off-axis actual points collapse uniformly");counter.offAxisCollapseChecks++;}
 }
 // Exact mean-square upper from verified pointwise bounds, no enormous common denominator sum.
 let meanSqUpper=div(add(F(4*axes),F(P.length-axes,n**6)),F(P.length)),bound=add(F(4,2*n-1),F(1,n**6));
 ck(le(meanSqUpper,bound),"whole original physical variance bounded by verified population mean-square upper");
 ck(lt(F(1,2),norm(minus(X[P.findIndex(p=>p[0][0]===0n)],X[P.findIndex(p=>p[0][0]!==0n)]))),"macroscopic actual physical diameter survives");
 counter.physicalVarianceBoundChecks++;counter.actualLineSpikeBanks++;
}
let Qs=[];
for(let a of [O,F(16),F(256)])for(let c of [O,F(16),F(256)])for(let h of [Z,F(-1,8),F(1,8),F(-1,4),F(1,4)])for(let k of [Z,F(-1,8),F(1,8),F(-1,4),F(1,4)])for(let r2 of [F(1,100),F(1,10000)]){
 let q=[sub(add(mul(a,sq(h)),mul(c,sq(k))),r2),neg(mul(T,mul(a,h))),neg(mul(T,mul(c,k))),a,c];
 ck(lt(r2,mul(a,sq(sub(O,abs(h)))))&&lt(r2,mul(c,sq(sub(O,abs(k))))),"true tested compact source ellipse");Qs.push(q);
}
for(let x0 of [-2,-1,0,1,2])for(let x1 of [-2,0,2])for(let x2 of [-2,0,2])for(let x3 of [-1,0,1]){
 let nu=[F(x0),F(x1),F(x2),F(x3),F(-x3)];if(nu.every(x=>x[0]===0n))continue;
 qck(add(nu[3],nu[4]),Z,"isolated-positive-definite d annihilation");
 let witness=Qs.find(q=>dot(q,nu)[0]<0n);ck(!!witness,"tested nonzero annihilator violates true compact ellipse dual cone");
 counter.positiveDefiniteDualCandidates++;counter.actualViolatingEllipseWitnesses++;
}
for(let q of Qs.slice(0,100)){
 let nu=[Z,Z,Z,Z,O];qck(dot([Z,Z,Z,O,Z],nu),Z,"axis-line d annihilator");
 ck(dot(q,nu)[0]>0n,"axis-line exceptional nonzero positive dual remains possible");counter.axisLineDualConeChecks++;
}
console.log(JSON.stringify(counter,null,2));
