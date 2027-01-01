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
const expNeg=X=>div(rat(1),expPos(X));
function cert(){
 const p=rat(13,25),q=rat(12,25),P2=rat(36,625),L=rat(589,625),P3=rat(157,625),a=rat(9,10000),b=rat(1,5),ln2=logI(rat(2));
 const test=(X,m)=>{if(X[0]<=0n)throw Error(m);return X};
 let checks={};
 checks.typeMass=test(sub(L,rat(9,10)),"odd mass");checks.type3=test(sub(mul(L,p),P3),"odd p");checks.largeAlpha=test(sub(rat(18,25),ln2),"large alpha");checks.flipCoeff=test(sub(sub(rat(3),div(scale(P2,4),p)),rat(51,20)),"flipped coeff"); // 2.55
 function H(x){return neg(add(mul(x,logI(x)),mul(sub(rat(1),x),logI(sub(rat(1),x)))))}
 checks.smallFlip=test(sub(scale(P2,4),H(a)),"tiny flipped");
 for(let [name,k]of [["normal",rat(11)],["flipped",rat(46,5)]])for(let [tag,x]of [["lo",a],["hi",b]])checks[name+tag]=test(add(sub(k,scale(x,24)),logI(x)),"entropy "+name+tag);
 let oddSmall=mul(sub(rat(4),rat(1,1000)),sub(rat(3),rat(6,1000)));
 checks.smallExponent=test(sub(oddSmall,rat(1197,100)),"small support exponent");
 let r=scale(expNeg(rat(1097,100)),25);checks.r=test(sub(rat(1),r),"geometric r");checks.rTiny=test(sub(rat(1,2000),r),"r tiny");
 let cyc=div(pow(r,2),scale(sub(rat(1),r),2)),xilower=div(pow(r,3),scale(sub(rat(1),r),225));
 let lo=rat(99999,100000),hi=rat(1),F=x=>sub(rat(1),expNeg(scale(pow(x,2),12)));
 checks.rootLower=test(sub(F(lo),lo),"root lower");
 checks.contract=test(sub(rat(1,1000),scale(expNeg(scale(pow(lo,2),12)),24)),"contraction");
 let x=[lo[0],hi[1]];for(let i=0;i<12;i++){let low=F(I(x[0])),high=F(I(x[1]));x=[low[0],high[1]]}
 let theta=mul(sub(rat(1),x),sub(sub(scale(pow(x,2),8),scale(x,4)),rat(3))),iso=expNeg(rat(12)),extra=sub(theta,iso);
 checks.thetaLower=test(sub(theta,rat(614466,100000000000)),"theta lower");checks.thetaUpper=test(sub(rat(614467,100000000000),theta),"theta upper");
 const T=1000000000000000000n,fmt=x=>[fl(x[0]*T,S).toString(),ce(x[1]*T,S).toString()];
 return{scale:T.toString(),checks:Object.fromEntries(Object.entries(checks).map(([k,v])=>[k,fmt(v)])),x:fmt(x),theta:fmt(theta),iso:fmt(iso),extra:fmt(extra),r:fmt(r),cyclicExponent:fmt(cyc),treeSeriesTailStarting3:fmt(xilower)}
}
console.log(JSON.stringify(cert(),null,2))
