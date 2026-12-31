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

I={physicalBanks:0,noncommonBanks:0,actualOldCentroid:0,unitRows:0,pairRows:0,meanRows:0,heightRows:0,matrixBanks:0,inverseEntries:0,negativeCross:0,schurEntries:0,traceRows:0,residualRows:0,smallFreeRows:0};
function isqrt(n){if(n<2n)return n;let x=1n<<BigInt(Math.ceil(n.toString(2).length/2));while(1){let y=(x+n/x)>>1n;if(y>=x)return x;x=y;}}
function sqrtRat(Q){let a=isqrt(Q[0]),b=isqrt(Q[1]);return a*a===Q[0]&&b*b===Q[1]?q(a,b):null;}
function actual(K,T,h,p){K=BigInt(K);T=BigInt(T);h=BigInt(h);p=BigInt(p);let M=K+h,N=K-T,r=T-1n-p,ratio=M/T;
 ck(M%T===0n&&ratio>=2n&&N>=2n&&r>0n,"actual reciprocal arithmetic parameters");
 let k=isqrt(T),c=ceil(q(4n*T*K*(k+1n),h*h*k)),X2=q(M,c*T),delta=q(1,2n*M-1n),a=mul(q(M-1n),delta),b=mul(q(M),delta),s2=mul(div(delta,q(M)),X2),f=field(X2),{fa,plus,minus,mulf,scaleF,sign,eqf,fn}=f,X=fa(Z,O);
 function divf(a,b){let v=sqrtRat(X2);if(v){let ar=add(a[0],mul(a[1],v)),br=add(b[0],mul(b[1],v));return fa(div(ar,br));}let d=sub(sq(b[0]),mul(X2,sq(b[1])));ck(cmp(d,Z)!==0,"quadratic denominator nonzero");return scaleF(mulf(a,[b[0],neg(b[1])]),div(O,d));}
 let x1=plus(fa(O),X),Z0=scaleF(fa(sub(sub(q(M,T),O),div(X2,q(M))),q(-2)),delta),Zreq=scaleF(mulf(x1,x1),mul(delta,q(N,h+T))),eps=p>0n?scaleF(minus(Z0,Zreq),q(1,2)):fa(Z),Zg=minus(Z0,eps);
 ck(sign(minus(Z0,Zreq))>0&&sign(Zg)>0,"positive actual physical interpolation slack");if(p>0n)ck(sign(eps)>0,"genuine noncommon high residual norm");let v2=divf(scaleF(mulf(x1,x1),sq(delta)),Zg),off=scaleF(minus(scaleF(v2,q(N)),fa(a)),q(1,N-1n)),cross=scaleF(x1,neg(delta));ck(sign(minus(off,fa(neg(delta))))<=0,"true low-low pair dot bound");ck(sign(minus(fa(a),v2))>0,"positive low simplex contrast radius");
 // Actual special norm and old dot, then physical special-pair and high-low constraints.
 let old=mul(q(c*M*(T-1n)),s2),e=fa(add(b,s2),mul(q(2),delta));ck(eqf(plus(plus(plus(e,fa(old)),Zg),eps),fa(O)),"actual high unit norm with residual");I.unitRows++;
 ck(eqf(plus(plus(minus(e,fa(mul(q(c*M),s2))),Zg),eps),fa(a)),"same residual class high pair bound");ck(sign(minus(plus(minus(e,fa(mul(q(c*M),s2))),Zg),fa(a)))<=0,"different residual class high pair bound");ck(eqf(plus(plus(fa(b),scaleF(X,delta)),cross),fa(a)),"actual high/low full dot");I.pairRows+=3;
 // Exact low Gram row sums and inverse projection on constant cross data (nontrivial matrix in low span).
 let row=plus(fa(a),scaleF(off,q(N-1n)));ck(eqf(row,scaleF(v2,q(N))),"actual low Gram row sum");ck(sign(minus(row,fa(q(1,4n*ratio))))>0,"actual low block strong row dominance");ck(sign(off)<0,"actual low offdiag negative");
 let proj=divf(scaleF(mulf(cross,cross),q(N)),row);ck(eqf(proj,Zg),"actual Schur projection Gram");I.smallFreeRows++;
 // Real residual vectors use p orthogonal axes in addition to low rank N. Group memberships need not coincide.
 let classes=[],sqCounts=0n;if(p>0n){for(let i=0n;i<p;i++){let n0=T/p+(i<T%p?1n:0n);sqCounts+=n0*n0;}ck(p<T-1n,"actual free rank N+p");let tr=scaleF(eps,q(T)),fb=scaleF(mulf(eps,eps),q(sqCounts));ck(sign(minus(scaleF(fb,q(p)),mulf(tr,tr)))>=0,"true residual trace rank/Frobenius");I.noncommonBanks++;I.residualRows++;}
 let mean=plus(plus(scaleF(Zg,q(T*T)),scaleF(v2,q(N*N))),scaleF(cross,q(2n*T*N)));mean=plus(mean,scaleF(eps,q(sqCounts)));
 let theta=scaleF(X,q(2n*T,h)),rhs=scaleF(minus(fa(O),theta),mul(q(K*h),delta));ck(sign(mean)>=0&&sign(minus(rhs,mean))>=0,"true global free mean norm");I.meanRows++;
 // Each top height equal and all other labels zero; pure rows ensure exact whole old centroid.
 ck(sign(minus(fa(O),theta))>=0,"actual total-height constraint");let prob=q(1,T);ck(cmp(add(prob,mul(q(r),prob)),O)<=0&&cmp(q(r,T),O)<0,"actual higher-r affine kernel choice");I.heightRows++;ck(M%T===0n,"actual pure-score column row centroid");I.actualOldCentroid++;
 I.physicalBanks++;
}
for(let q0 of [2n,3n,4n])for(let h of [1n,3n])for(let k of [20n,100n,1000n]){let T=k*k,M=q0*T,K=M-h;actual(K,T,h,0);actual(K,T,h,k);}
function invMat(A){let n=A.length,B=A.map((row,i)=>row.slice().concat(Array.from({length:n},(_,j)=>q(i===j?1:0))));for(let i=0;i<n;i++){let j=B.findIndex((row,j)=>j>=i&&!eq(row[i],Z));ck(j>=0,"SPD inverse pivot exists");[B[i],B[j]]=[B[j],B[i]];let d=B[i][i];B[i]=B[i].map(x=>div(x,d));for(let j=0;j<n;j++)if(j!==i){let e=B[j][i];B[j]=B[j].map((x,t)=>sub(x,mul(e,B[i][t])));}}return B.map(row=>row.slice(n));}
for(let b=0;b<120;b++){
 let n=3+rnd(7),m=4+rnd(12),R=q(1,3),A=Array.from({length:n},()=>Array(n).fill(Z));for(let i=0;i<n;i++)for(let j=0;j<i;j++)A[i][j]=A[j][i]=q(-1-rnd(10),1000);for(let i=0;i<n;i++)A[i][i]=sub(R,sum(A[i]));let B=invMat(A);
 for(let i=0;i<n;i++)for(let j=0;j<n;j++){ck(cmp(B[i][j],Z)>=0,"exact positive row SPD Z inverse nonnegative");ck(eq(dot(A[i],B.map(row=>row[j])),i===j?O:Z),"exact inverse");I.inverseEntries++;}
 let C=Array.from({length:n},()=>Array.from({length:m},()=>q(-1-rnd(10),100000))),G=C[0].map((_,i)=>C.map(row=>row[i])),P=G.map(a=>G.map(b=>dot(a,B.map(row=>dot(row,b))))),tr=sum(P.map((row,i)=>row[i])),F=sum(C.flat().map(sq));for(let i=0;i<m;i++)for(let j=0;j<m;j++){ck(cmp(P[i][j],Z)>=0,"negative cross vectors projected Gram nonnegative");I.schurEntries++;}
 ck(cmp(tr,div(F,R))<=0,"exact Schur projection trace bound");I.traceRows++;I.negativeCross+=n*m;
 let rank=2+rnd(3),V=Array.from({length:m},()=>Array.from({length:rank},()=>q(rnd(11)-5,100*m))),U=V.map(a=>V.map(b=>dot(a,b))),trace=sum(U.map((row,i)=>row[i])),pos=Z,negmass=Z,fb=Z;
 for(let i=0;i<m;i++)for(let j=0;j<m;j++){fb=add(fb,sq(U[i][j]));if(i===j)continue;if(cmp(U[i][j],Z)>0)pos=add(pos,U[i][j]);else negmass=sub(negmass,U[i][j]);ck(cmp(U[i][j],q(1,m))<=0,"actual residual offdiag upper");}
 ck(cmp(negmass,add(trace,pos))<=0,"PSD total sum bounds negative mass");ck(cmp(sq(trace),mul(q(rank),fb))<=0,"actual residual rank/Frobenius trace bound");I.residualRows++;I.matrixBanks++;
}
console.log(JSON.stringify({I,assertions},null,2));