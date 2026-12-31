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
function makeBank(K,T,h,c0,kind){
 K=BigInt(K);T=BigInt(T);h=BigInt(h);let M=K+h,c=BigInt(c0),N=K-T,base=M/T,rem=M%T;
 ck(T>=2n&&N>=2n&&base>=2n&&c%T===0n,"valid actual balanced parameters");
 let delta=q(1,2n*M-1n),a=mul(q(M-1n),delta),b=mul(q(M),delta),k1=mul(q(M,T),add(q(T-rem,base),q(rem,base+1n))),kappa=sub(k1,O);
 ck(cmp(k1,q(T))>=0&&cmp(k1,mul(q(T),add(O,q(2n*T*T,M*M))))<=0,"exact balanced-bin harmonic bound");if(rem===0n)ck(eq(k1,q(T)),"divisible bins no imbalance");I.binRows++;
 let X2=div(q(M),mul(q(c),k1)),s2=mul(div(delta,q(M)),X2);

 let f=field(X2),{fa,plus,minus,mulf,scaleF,sign,eqf}=f,X=fa(Z,O),Zby=fa(sub(sub(div(q(M),k1),O),div(X2,q(M))),q(-2)),ZZ=scaleF(Zby,delta);
 let req=scaleF(mulf(plus(fa(O),X),plus(fa(O),X)),q(N,h+T));
 ck(sign(minus(Zby,req))>=0&&sign(ZZ)>0,"true physical remaining simplex condition");ck(cmp(a,mul(q(h+T,N),delta))>0,"positive remaining true simplex radius");I.actualPairRows++;
 let theta2=mul(q(4n*T*T,h*h),X2);ck(cmp(theta2,O)<=0,"actual total height bound");
 let oldNorm=mul(mul(mul(q(c),q(M)),kappa),s2),e=fa(add(b,s2),mul(q(2),delta));
 ck(eqf(plus(plus(e,fa(oldNorm)),ZZ),fa(O)),"actual special exact unit norm");I.normRows++;
 ck(eqf(plus(minus(e,fa(mul(q(c*M),s2))),ZZ),fa(a)),"actual special distinct pair exact upper dot");
 ck(eq(mul(q(c*M),mul(k1,s2)),b),"pair equality parameter");
 ck(sign(minus(fa(sub(div(b,q(T)),delta)),ZZ))>=0,"actual special group mean cap");
 ck(sign(minus(fa(mul(q(c*M),s2)),ZZ))>=0,"actual pair free norm cap");I.groupMeanRows++;
 let alpha=q(c*h*h,K),r=T-1n;ck(cmp(alpha,sub(q(4n*r),q(h,2)))>0,"unrestricted finite saving lower on actual bank");I.finiteLowerRows++;
 let p=q(1,T);ck(eq(add(p,mul(q(r),p)),O),"actual common-free difference kernel exclusion constraint");
 if(M<=100n){let bins=[],i0=0;for(let j=0n;j<T;j++){let n=Number(base+(j<rem?1n:0n)),B=[];for(let i=0;i<Number(M);i++)B.push(i>=i0&&i<i0+n?sub(q(M,n),O):neg(O));bins.push(B);i0+=n;ck(eq(sum(B),Z)&&B.every(x=>cmp(x,neg(O))>=0),"actual old score array exact sum and lower");ck(eq(mul(s2,dot(B,B)),mul(q(M),mul(sub(q(M,n),O),s2))) ,"actual old contrast norm");I.explicitScoreRows++;}
  for(let i=0;i<bins.length;i++)for(let j=0;j<i;j++){ck(eq(mul(s2,dot(bins[i],bins[j])),neg(mul(q(M),s2))),"real disjoint balanced score pair overlap");I.explicitScoreRows++;}
  let norms=bins.map(B=>mul(s2,dot(B,B))),mean=div(sum(norms),q(T));ck(eq(mul(q(c),mean),oldNorm),"cycling exactly equal special old norms");I.explicitScoreBanks++;
 }
 if(kind==="fixed")I.fixedBanks++;else if(kind==="grow")I.growingBanks++;else I.divisibleBanks++;
}
for(let h of [1,2,3,7])for(let T of [2,3,4,7,12]){
 let K=BigInt(10000*(h+T)**2+((h*T)%5)),A=h+2*T+2*Math.sqrt(T*(T+h))+0.2,c=BigInt(Math.ceil(A*Number(K)/(h*h*T)))*BigInt(T);
 makeBank(K,T,h,c,"fixed");
}
for(let h of [1,2])for(let T=2;T<=7;T++){let M=10*T,K=M-h;makeBank(K,T,h,100000*T,"fixed")}
for(let h of [1n,3n,5n])for(let z of [1000n,10000n,10000n*10000n]){
 let T=z,K=z*z+7n,c=T*ceil(q(17n*K,4n*h*h));makeBank(K,T,h,c,"grow");
}
for(let h of [1n,4n])for(let z of [1000n,10000n,100000n]){let T=z*z*z,K=z**5n+7n,c=T*ceil(q(17n*K,4n*h*h));makeBank(K,T,h,c,"grow");}
for(let h of [1n,2n,7n])for(let z of [100n,1000n,10000n]){
 let T=z*z*z,K=z**4n-h,c=T*ceil(q(17n*K,4n*h*h));makeBank(K,T,h,c,"div");
}
for(let b=0;b<5000;b++){let a=q(1+rnd(10000),1+rnd(100)),h=q(1+rnd(100)),t=q(rnd(1001),1000),gap=add(div(mul(a,sub(O,sq(t))),q(4)),div(h,q(8))),cross2=div(mul(mul(h,a),mul(sq(t),sub(O,t))),q(4));ck(cmp(sq(gap),cross2)>=0,"exact general finite completed-square bound");I.completionRows++;}
function nullVec(A,n){let B=A.map(x=>x.slice()),piv=[],i=0;for(let j=0;j<n&&i<B.length;j++){let k=B.findIndex((x,t)=>t>=i&&!eq(x[j],Z));if(k<0)continue;[B[i],B[k]]=[B[k],B[i]];let a=B[i][j];B[i]=B[i].map(x=>div(x,a));for(let k=0;k<B.length;k++)if(k!==i){let a=B[k][j];B[k]=B[k].map((x,t)=>sub(x,mul(a,B[i][t])));}piv.push(j);i++;}
 let f=Array.from({length:n},(_,j)=>j).find(j=>!piv.includes(j));if(f===undefined)throw Error("expected kernel");let x=Array(n).fill(Z);x[f]=O;for(let i=0;i<piv.length;i++)x[piv[i]]=neg(B[i][f]);return x;}
for(let b=0;b<200;b++){let K=12+rnd(18),r=2+rnd(7),B=Array.from({length:K},(_,i)=>Array.from({length:r},(_,j)=>i<r?q(i===j?1:0):q(rnd(9)-4)));B[K-1]=Array.from({length:r},(_,j)=>neg(sum(B.slice(0,-1).map(row=>row[j]))));let s=Array.from({length:K},()=>q(1+rnd(100),17)),ids=Array.from({length:K},(_,i)=>i).sort((i,j)=>cmp(s[j],s[i])),excluded=ids.slice(0,r-1),a=nullVec(excluded.map(i=>B[i]),r),x=B.map(row=>dot(row,a));
 ck(eq(sum(x),Z)&&x.some(a=>cmp(a,Z)>0)&&x.some(a=>cmp(a,Z)<0),"real affine coefficient kernel");ck(excluded.every(i=>eq(x[i],Z)),"top r−1 excluded");let ps=sum(x.filter(a=>cmp(a,Z)>0)),ns=neg(sum(x.filter(a=>cmp(a,Z)<0))),u=div(sum(x.map((a,i)=>cmp(a,Z)>0?mul(a,s[i]):Z)),ps),v=div(sum(x.map((a,i)=>cmp(a,Z)<0?mul(neg(a),s[i]):Z)),ns),p=div(minq([u,v]),sum(s)),q0=div(maxq([u,v]),sum(s));ck(cmp(add(p,mul(q(r),q0)),O)<=0,"any chosen affine kernel p+r q≤1");ck(cmp(q0,q(1,r))<0,"strict q<1/r");I.kernelRows++;I.strictKernels++;
}
console.log(JSON.stringify({I,assertions},null,2));