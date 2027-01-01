const S=1000000000000000000000000n;
function fl(a,b){let z=a/b;if(a<0n&&a%b)z--;return z}function ce(a,b){return-fl(-a,b)}
function rat(a,b=1){a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}return[fl(a*S,b),ce(a*S,b)]}
const I=x=>[x,x],add=(a,b)=>[a[0]+b[0],a[1]+b[1]],neg=a=>[-a[1],-a[0]],sub=(a,b)=>add(a,neg(b));
function mul(a,b){let P=[a[0]*b[0],a[0]*b[1],a[1]*b[0],a[1]*b[1]].sort((a,b)=>a<b?-1:a>b?1:0);return[fl(P[0],S),ce(P[3],S)]}
function div(a,b){if(b[0]<=0n)throw Error("division nonpositive");let P=[fl(a[0]*S,b[0]),fl(a[0]*S,b[1]),fl(a[1]*S,b[0]),fl(a[1]*S,b[1])],Q=[ce(a[0]*S,b[0]),ce(a[0]*S,b[1]),ce(a[1]*S,b[0]),ce(a[1]*S,b[1])];return[P.reduce((x,y)=>x<y?x:y),Q.reduce((x,y)=>x>y?x:y)]}
function pow(a,n){let r=rat(1);for(let j=0;j<n;j++)r=mul(r,a);return r}
function sum(L){return L.reduce(add,rat(0))}
function scale(a,k){return mul(a,rat(k))}
function logUnit(X,N=36){let z=div(sub(X,rat(1)),add(X,rat(1))),z2=mul(z,z),term=z,Y=rat(0);if(z[0]<-1n||z[1]>S/3n+3n)throw Error("unit log");
 for(let i=0;i<N;i++){Y=add(Y,div(term,rat(2*i+1)));term=mul(term,z2)}
 let lo=scale(Y,2),err=div(scale(term,2),mul(rat(2*N+1),sub(rat(1),z2)));return[lo[0],lo[1]+(err[1]>0n?err[1]:0n)]}
const LOG2=logUnit(rat(2));
function logPoint(x){if(x<=0n)throw Error("log nonpositive");let X=I(x),k=0;while(X[0]<S){X=scale(X,2);k--}while(X[1]>2n*S){X=div(X,rat(2));k++}
 if(X[0]<S||X[1]>2n*S+1n)throw Error("scaling");return add(logUnit(X),scale(LOG2,k))}
function logI(X){return[logPoint(X[0])[0],logPoint(X[1])[1]]}
function expPos(X,N=46){if(X[0]<0n)throw Error("exp neg");let T=rat(1),Y=T;for(let i=1;i<=N;i++){T=div(mul(T,X),rat(i));Y=add(Y,T)}let next=div(mul(T,X),rat(N+1)),ratio=div(X,rat(N+2));if(ratio[1]>=S)throw Error("exp tail");let tail=div(next,sub(rat(1),ratio));return[Y[0],Y[1]+tail[1]]}
const expNeg=X=>div(rat(1),expPos(X));const p=rat(13,25),q=rat(12,25),a=mul(p,q),B=pow(div(q,p),3),c=rat(4,3),P=[rat(0),rat(432,625),rat(36,625),rat(157,625)],f=[rat(0),rat(25,13),rat(25,169),rat(3925,2197)],s0=expNeg(scale(c,3));
const U0=[mul(q,q),a,a,mul(p,p)];
function uvec(r){let z=mul(a,r);return[add(U0[0],z),sub(a,z),sub(a,z),add(U0[3],z)].map(x=>[x[0]<0n?0n:x[0],x[1]<0n?0n:x[1]])}
function info(r){let U=uvec(r);return sum(U.map((x,i)=>x[1]===0n?rat(0):mul(x,logI(div(x,U0[i])))))}

function run(){
 let H0=rat(9,50),Tmax=add(mul(rat(3,4),H0),rat(1,4)),Tmin=rat(1,3),Ymin=sub(rat(4,3),scale(H0,3)),
 vlo=mul(rat(1,4),sub(Ymin,q)),vhi=add(mul(rat(3,4),H0),mul(rat(1,4),p)),slo=sub(div(vlo,mul(Tmax,p)),rat(1)),shi=sub(div(vhi,mul(Tmin,p)),rat(1)),smax=rat(31,50),R=div(Tmax,sub(rat(1),Tmax)),z=rat(1,4);
 if(slo[0]<=neg(smax)[1]||shi[1]>=smax[0])throw Error("spin bound");
 let pos=mul(mul(pow(smax,3),pow(R,2)),add(rat(1),div(pow(z,2),rat(3)))),neg0=mul(mul(pow(smax,3),pow(R,2)),z);
 if(pos[1]>=rat(1,10)[0]||neg0[1]>=rat(1,10)[0])throw Error("factor bound");
 let A=sum([mul(scale(mul(Tmax,pow(sub(rat(1),Tmax),2)),3),z),mul(scale(mul(pow(Tmax,2),sub(rat(1),Tmax)),3),pow(z,2)),mul(pow(Tmax,3),pow(z,3))]),E=mul(c,sub(logI(A),mul(scale(Tmax,3),logI(z)))),H=neg(sum([H0,sub(rat(1),H0)].map(v=>mul(v,logI(v))))),gap=neg(add(H,E)),factor=mul(c,logI(rat(11,10))),margin=sub(gap,factor);
 let deriv=sub(sub(div(rat(1),Tmax),div(rat(2),sub(rat(1),Tmax))),scale(logI(z),3));
 if(margin[0]<=0n||deriv[0]<=0n)throw Error("cover exponent");
 let fmt=a=>a.map(String);return{scale:S.toString(),weightedCandidate:[fmt(Tmin),fmt(Tmax)],minHighDegreeFraction:fmt(Ymin),conditionalSpinBounds:[fmt(slo),fmt(shi)],positiveExtra:fmt(pos),negativeExtra:fmt(neg0),monotonicDerivativeLower:fmt(deriv),nullCoverGap:fmt(gap),extraPlantPenalty:fmt(factor),fixedPriorCoverRejectionMargin:fmt(margin)}
}
if(typeof module!=="undefined")module.exports={run};
if(typeof require!=="undefined"&&require.main===module)console.log(JSON.stringify(run(),null,2));
