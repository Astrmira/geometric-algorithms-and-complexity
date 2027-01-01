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
function cert(){let x=[rat(99999,100000)[0],S],F=x=>sub(rat(1),expNeg(scale(pow(x,2),12)));for(let i=0;i<12;i++)x=[F(I(x[0]))[0],F(I(x[1]))[1]];
 let z=scale(mul(x,sub(rat(1),x)),24),lo=sum(Array.from({length:7},(_,j)=>div(pow(z,j+2),rat(2*(j+2))))),tail=div(pow(z,9),scale(sub(rat(1),z),18)),lam=[lo[0],lo[1]+tail[1]],rank=expNeg(lam),T=1000000000000000000000000n,fmt=x=>[fl(x[0]*T,S).toString(),ce(x[1]*T,S).toString()];
 if(z[1]>=S||lam[0]<=0n)throw Error("bad rate");
 return{scale:T.toString(),x:fmt(x),zeta:fmt(z),collisionMean:fmt(scale(x,12)),poissonMean:fmt(lam),fullCoreRankLimit:fmt(rank),tail:fmt(tail)}
}
console.log(JSON.stringify(cert(),null,2))
