// d-wise exact projections and face-line worst-ratio threshold controls.
let seed=937512,assertions=0;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}function ck(x,m){assertions++;if(!x)throw Error(m)}
let stats={banks:0,d2:0,d3:0,d4:0,d5:0,projections:0,kkt:0,groupsVisited:0,groupsCertified:0,leafExact:0,prunedMembers:0,directLeafChecks:0,witnessReplays:0,reuseChecks:0,maxGroup:0,coarseRejectedButAllSafe:0,allRowsSafe:0,dualChecks:0,zeroGroup:0,equalityThresholds:0};
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a||1n}
function q(n,d=1n){n=BigInt(n);d=BigInt(d);if(d<0n){n=-n;d=-d}let g=gcd(n,d);return[n/g,d/g]}
const Z=q(0),O=q(1);
function add(a,b){return q(a[0]*b[1]+b[0]*a[1],a[1]*b[1])}function neg(a){return[-a[0],a[1]]}function sub(a,b){return add(a,neg(b))}function mul(a,b){return q(a[0]*b[0],a[1]*b[1])}function div(a,b){return q(a[0]*b[1],a[1]*b[0])}function cmp(a,b){let x=a[0]*b[1]-b[0]*a[1];return x>0n?1:x<0n?-1:0}function eq(a,b){return cmp(a,b)===0}
function dot(a,b){return a.reduce((s,x,i)=>add(s,mul(x,b[i])),Z)}function vadd(a,b){return a.map((x,i)=>add(x,b[i]))}function vsub(a,b){return a.map((x,i)=>sub(x,b[i]))}function scale(a,t){return a.map(x=>mul(x,t))}function zero(n){return Array(n).fill(Z)}function feasible(C,x){return C.every(c=>cmp(dot(c.u,x),c.b)<=0)}

// Exact quadratic arithmetic for balanced multipartite grouped saves.
let I={fixedBanks:0,growingBanks:0,divisibleBanks:0,explicitScoreBanks:0,explicitScoreRows:0,normRows:0,actualPairRows:0,groupMeanRows:0,finiteLowerRows:0,binRows:0,completionRows:0,kernelRows:0,strictKernels:0};
function sq(a){return mul(a,a)}function abs(a){return cmp(a,Z)<0?neg(a):a}
function sum(a){return a.reduce(add,Z)}
function floor(a){let n=a[0]/a[1];return a[0]<0n&&a[0]%a[1]!==0n?n-1n:n;}
function ceil(a){return -floor(neg(a));}
function qcmp(a,b){return cmp(a,b)}
function field(Q){
 function fa(a=Z,b=Z){return[a,b]}function plus(a,b){return[add(a[0],b[0]),add(a[1],b[1])]}function fn(a){return[neg(a[0]),neg(a[1])]}
 function minus(a,b){return plus(a,fn(b))}function mulf(a,b){return[add(mul(a[0],b[0]),mul(Q,mul(a[1],b[1]))),add(mul(a[0],b[1]),mul(a[1],b[0]))]}
 function scaleF(a,t){return[mul(a[0],t),mul(a[1],t)]}function sign(a){let u=cmp(a[0],Z),v=cmp(a[1],Z);if(!u)return v;if(!v)return u;if(u===v)return u;let x=cmp(sq(a[0]),mul(Q,sq(a[1])));return x===0?0:x>0?u:v}
 return{fa,plus,minus,mulf,scaleF,sign,fn,eqf:(a,b)=>sign(minus(a,b))===0};
}
function minq(a){return a.reduce((m,x)=>cmp(x,m)<0?x:m,a[0])}
function maxq(a){return a.reduce((m,x)=>cmp(x,m)>0?x:m,a[0])}

I={banks:0,fixedBanks:0,growingBanks:0,nondivisible:0,beyondTwoThirds:0,nonmultipleC:0,explicitBanks:0,scoreRows:0,scorePairs:0,rowCentroids:0,unitRows:0,pairRows:0,remainingRows:0,meanCapRows:0,lowerRows:0};
function makeBank(K,T,h,c,kind){
 K=BigInt(K);T=BigInt(T);h=BigInt(h);c=BigInt(c);let M=K+h,N=K-T,base=M/T,M0=base*T,e=M-M0;
 ck(T>=2n&&N>=2n&&base>=1n&&c>=2n,"valid shared remainder parameters");if(e)I.nondivisible++;if(c%T)I.nonmultipleC++;if(T*T*T>K*K)I.beyondTwoThirds++;
 let delta=q(1,2n*M-1n),a=mul(q(M-1n),delta),b=mul(q(M),delta),X2=q(M*M,c*M0*T),s2=mul(div(delta,q(M)),X2),f=field(X2),{fa,plus,minus,mulf,scaleF,sign,eqf}=f,X=fa(Z,O);
 let Zby=fa(sub(sub(q(M,T),O),div(X2,q(M))),q(-2)),ZZ=scaleF(Zby,delta),req=scaleF(mulf(plus(fa(O),X),plus(fa(O),X)),q(N,h+T));
 ck(sign(minus(Zby,req))>=0&&sign(ZZ)>0,"exact remaining simplex physical feasibility");ck(cmp(a,mul(q(h+T,N),delta))>0,"strict positive remaining simplex size");I.remainingRows++;
 let theta2=mul(q(4n*T*T,h*h),X2);ck(cmp(theta2,O)<=0,"global height bound");let oldNorm=mul(q(c*M0*(T-1n)),s2),e0=fa(add(b,s2),mul(q(2),delta));
 ck(eqf(plus(plus(e0,fa(oldNorm)),ZZ),fa(O)),"actual special unit norm");I.unitRows++;
 ck(eq(mul(q(c*M0*T),s2),b),"exact pair equality height");ck(eqf(plus(minus(e0,fa(mul(q(c*M0),s2))),ZZ),fa(a)),"actual special distinct pair within dot");I.pairRows++;
 ck(sign(minus(fa(sub(div(b,q(T)),delta)),ZZ))>=0,"actual mean cap");I.meanCapRows++;ck(cmp(q(c*h*h,K),sub(q(4n*(T-1n)),q(h,2)))>0,"general finite lower");I.lowerRows++;
 if(M<=100n){let B=[];for(let j=0n;j<T;j++){let v=[];for(let i=0n;i<M;i++)v.push(i>=M0?Z:i/base===j?q(T-1n):neg(O));B.push(v);ck(eq(sum(v),Z)&&v.every(x=>cmp(x,neg(O))>=0),"actual score column sum/lower");ck(eq(dot(v,v),q(M0*(T-1n))),"tight-frame norm coefficient");I.scoreRows++;}
  for(let i=0;i<B.length;i++)for(let j=0;j<i;j++){ck(eq(dot(B[i],B[j]),q(-M0)),"actual special contrast pair coefficient");I.scorePairs++;}
  for(let i=0;i<Number(M);i++){ck(eq(sum(B.map(v=>v[i])),Z),"every old vertex actual contrast centroid exactly zero");I.rowCentroids++;}I.explicitBanks++;
 }
 I.banks++;if(kind==="fixed")I.fixedBanks++;else I.growingBanks++;
}
for(let h of [1,2,5,9])for(let T of [2,3,4,7,13]){
 let K=BigInt(50000*(h+T)**2+1),alpha=h+2*T+2*Math.sqrt(T*(T+h))+.1,c=BigInt(Math.ceil(alpha*Number(K)/(h*h)))+1n;makeBank(K,T,h,c,"fixed");}
for(let h of [1,2,3])for(let T=2;T<8;T++){let M=7*T+1,K=M-h;makeBank(K,T,h,100000+T,"fixed");}
for(let h of [1n,3n,7n])for(let z of [100n,1000n,10000n]){let T=z*z*z+1n,K=z**4n+17n,c=ceil(q(17n*T*K,4n*h*h));makeBank(K,T,h,c,"grow");}
for(let h of [1n,3n])for(let z of [1000n,10000n,100000n]){let T=z**4n+17n,K=z**5n+27n,c=ceil(q(17n*T*K,4n*h*h));makeBank(K,T,h,c,"grow");}
console.log(JSON.stringify({I,assertions},null,2));