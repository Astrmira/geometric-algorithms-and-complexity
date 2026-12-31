// d-wise exact projections and face-line worst-ratio threshold controls.
let seed=937512,assertions=0;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}function ck(x,m){assertions++;if(!x)throw Error(m)}
let stats={banks:0,d2:0,d3:0,d4:0,d5:0,projections:0,kkt:0,groupsVisited:0,groupsCertified:0,leafExact:0,prunedMembers:0,directLeafChecks:0,witnessReplays:0,reuseChecks:0,maxGroup:0,coarseRejectedButAllSafe:0,allRowsSafe:0,dualChecks:0,zeroGroup:0,equalityThresholds:0};
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a||1n}
function q(n,d=1n){n=BigInt(n);d=BigInt(d);if(d<0n){n=-n;d=-d}let g=gcd(n,d);return[n/g,d/g]}
const Z=q(0),O=q(1);
function add(a,b){return q(a[0]*b[1]+b[0]*a[1],a[1]*b[1])}function neg(a){return[-a[0],a[1]]}function sub(a,b){return add(a,neg(b))}function mul(a,b){return q(a[0]*b[0],a[1]*b[1])}function div(a,b){return q(a[0]*b[1],a[1]*b[0])}function cmp(a,b){let x=a[0]*b[1]-b[0]*a[1];return x>0n?1:x<0n?-1:0}function eq(a,b){return cmp(a,b)===0}
function dot(a,b){return a.reduce((s,x,i)=>add(s,mul(x,b[i])),Z)}function vadd(a,b){return a.map((x,i)=>add(x,b[i]))}function vsub(a,b){return a.map((x,i)=>sub(x,b[i]))}function scale(a,t){return a.map(x=>mul(x,t))}function zero(n){return Array(n).fill(Z)}function feasible(C,x){return C.every(c=>cmp(dot(c.u,x),c.b)<=0)}

// Exact controls for the actual planar arc law and weighted cyclic hull rounding.
let I={lowerBanks:0,lowerSites:0,lowerCross:0,arbitraryBanks:0,actualLabels:0,pairRows:0,mutualRows:0,cliqueRows:0,adjacentRows:0,originSkips:0,zeroHeightSkips:0,semicircleRows:0,circleWrapRows:0,dualRows:0,hullTransfers:0,traceRows:0,roundedRows:0};
function norm(a){return dot(a,a)}function sq(a){return mul(a,a)}function inv(a){return scale(a,div(O,norm(a)))}function dist(a,b){return norm(vsub(a,b))}
function cross(a,b){return sub(mul(a[0],b[1]),mul(a[1],b[0]))}
function sign(a){return cmp(a,Z)}function abs(a){return sign(a)<0?neg(a):a}
function pow2(n){return 1n<<BigInt(n)}
function isqrt(n){if(n<0n)throw Error("negative sqrt");if(n<2n)return n;let x=1n<<BigInt(Math.ceil(n.toString(2).length/2));while(1){let y=(x+n/x)>>1n;if(y>=x)return x;x=y}}
function rt(a){let M=pow2(90),v=isqrt(a[0]*M*M/a[1]);return[q(v,M),q(v+1n,M)]}
function upper(a){return rt(a)[1]}function lower(a){return rt(a)[0]}
function sum(a){return a.reduce(add,Z)}
function unit(t){let z=add(O,sq(t));return[div(sub(O,sq(t)),z),div(mul(q(2),t),z)]}
function rot(a,b){return[sub(mul(a[0],b[0]),mul(a[1],b[1])),add(mul(a[0],b[1]),mul(a[1],b[0]))]}
function actualBad(Q,P,k){return cmp(dist(Q,P),mul(sq(k),norm(Q)))<0}
function acc(Q,P){return cmp(dist(Q,P),norm(Q))<0}
function acW(Q,w){return cmp(mul(q(2),dot(Q,w)),O)>0}
function vec(x,y){return[q(x),q(y)]}
function edgeCmp(a,b){return cmp(a[0],b[0])||cmp(a[1],b[1]);}
function hull(V){let order=V.map((_,i)=>i).sort((i,j)=>edgeCmp(V[i],V[j])),L=[],U=[];function add1(A,i){while(A.length>1&&sign(cross(vsub(V[A[A.length-1]],V[A[A.length-2]]),vsub(V[i],V[A[A.length-1]])))<=0)A.pop();A.push(i)}
 for(let i of order)add1(L,i);for(let i of [...order].reverse())add1(U,i);return L.slice(0,-1).concat(U.slice(0,-1));}
function half(u){return sign(u[1])>0||(sign(u[1])===0&&sign(u[0])>=0)?0:1}
function angcmp(u,v){return half(u)-half(v)||-sign(cross(u,v));}
function bitcount(a){return a.toString(2).replaceAll("0","").length}

// Exact nonplanar smooth-curve fractional clique controls.
I={pairBanks:0,cliqueBanks:0,labels:0,mutualPairs:0,bandPairs:0,frameShort:0,frameLong:0,positiveCross:0,nonpositiveCross:0,descendingPositive:0,descendingNonpositive:0,curvedD3:0,curvedD5:0,bandSums:0,actualBad:0,actualCross:0,robustOnlyPairs:0,perturbedProgress:0,robustMargins:0};
function J(a){return[neg(a[1]),a[0]]}
function min(a){return a.reduce((m,x)=>cmp(x,m)<0?x:m,a[0])}
function max(a){return a.reduce((m,x)=>cmp(x,m)>0?x:m,a[0])}
function curve(t,kind){let [C,S]=unit(t),C2=sub(sq(C),sq(S)),S2=mul(q(2),mul(C,S));
 if(kind===0){let a=q(3,5),b=q(4,5);return{u:[mul(a,C),mul(a,S),b],v:[neg(S),C,Z],n:[neg(mul(b,C)),neg(mul(b,S)),a],speed:a,K:q(2)}}
 let A=q(15,19),B=q(10,19),C0=q(6,19),speed=q(25,19),base=[A,B,C0],e=[O,Z,Z],z=vsub(e,base),n0=vsub([Z,O,Z],scale(z,div(mul(q(2),z[1]),norm(z))));
 return{u:[mul(A,C),mul(A,S),mul(B,C2),mul(B,S2),C0],v:[neg(mul(q(3,5),S)),mul(q(3,5),C),neg(mul(q(4,5),S2)),mul(q(4,5),C2),Z],n:[mul(n0[0],C),mul(n0[0],S),mul(n0[1],C2),mul(n0[1],S2),n0[2]],speed,K:q(4)};
}
function atanI(x){ck(sign(x)>=0&&cmp(x,O)<0,"angle series domain");let s=Z,p=x,x2=sq(x),lo,hi;for(let i=0;i<30;i++){let t=div(p,q(2*i+1));s=i%2?sub(s,t):add(s,t);p=mul(p,x2);}lo=s;hi=add(s,div(p,q(61)));return[lo,hi];}
function gap(a,b){let z=div(sub(b.t,a.t),add(O,mul(a.t,b.t))),[lo,hi]=atanI(z),M=mul(q(2),a.speed);return[mul(M,lo),mul(M,hi)];}
function normI(x,y){let l0=lower(x),h0=upper(x),l1=lower(y),h1=upper(y);return[mul(l0,l1),mul(h0,h1)]}
function ratioI(num,norm2a,norm2b){let [lo,hi]=normI(norm2a,norm2b);ck(sign(lo)>0,"positive projection normalization denominator");return sign(num)>=0?[div(num,hi),div(num,lo)]:[div(num,lo),div(num,hi)];}
function cband(m2,sd){let mu=sd;while(cmp(m2,sq(mul(q(2),mu)))>=0)mu=mul(q(2),mu);return mu;}
function label(t,kind,co,k,scaleR=O){let C=curve(t,kind),r=vadd(vadd(scale(C.u,co[0]),scale(C.v,co[1])),scale(C.n,co[2]));ck(eq(norm(C.u),O)&&eq(norm(C.v),O)&&eq(norm(C.n),O)&&eq(dot(C.u,C.v),Z)&&eq(dot(C.u,C.n),Z)&&eq(dot(C.v,C.n),Z),"unit orthogonal moving control frame");ck(eq(norm(r),O),"rational unit actual target direction");
 let c=dot(C.u,r),b=dot(C.v,r),m2=add(sq(c),sq(b)),d=sub(O,sq(k));if(sign(c)<=0||cmp(sq(c),d)<=0)return null;
 let lo=div(c,q(2)),hi=c;for(let i=0;i<90;i++){let h=div(add(lo,hi),q(2)),f=add(sub(d,mul(q(4),mul(h,c))),mul(q(4),sq(h)));if(sign(f)<0)lo=h;else hi=h;}
 let w=scale(r,scaleR),H=mul(lo,scaleR),Q=scale(C.u,div(O,mul(q(2),H)));return{...C,t,r,c,b,m2,h:lo,R:scaleR,w,Q,p:inv(w),tau:div(d,q(8))};
}
function setR(a,R){let w=scale(a.r,R),Q=scale(a.u,div(O,mul(q(2),mul(a.h,R))));return{...a,R,w,Q,p:inv(w)}}
function mutual(a,b){return cmp(sub(dot(a.u,b.w),mul(a.tau,b.R)),mul(a.h,a.R))<=0&&cmp(sub(dot(b.u,a.w),mul(b.tau,a.R)),mul(b.h,b.R))<=0}
function checkPair(a,b,k,sd){if(cmp(a.t,b.t)>0)[a,b]=[b,a];ck(actualBad(a.Q,a.p,k)&&actualBad(b.Q,b.p,k),"actual real bad labels");ck(mutual(a,b),"actual mutual failure");I.mutualPairs++;I.actualBad+=2;I.actualCross+=2;if(acc(a.Q,b.p)||acc(b.Q,a.p))I.robustOnlyPairs++;for(let z of [a,b]){let H=mul(z.h,z.R),impr=sub(norm(z.Q),dist(z.Q,z.p));ck(cmp(sub(dot(z.u,z.w),mul(z.tau,z.R)),H)>0,"true bad own robust acceptance");ck(cmp(impr,div(z.tau,mul(H,z.R)))>0,"strict physical squared-distance robust margin");I.robustMargins++;let [cc,ss]=unit(div(z.tau,q(4))),v=vadd(scale(z.u,cc),scale(z.n,ss)),Q=scale(v,div(O,mul(q(2),H)));ck(eq(norm(v),O)&&cmp(dist(v,z.u),sq(z.tau))<=0,"exact allowed angular perturbation");ck(acc(Q,z.p),"same actual physical site improves perturbed query");I.perturbedProgress++;}
 let ac=sub(a.c,a.tau),bc=sub(b.c,b.tau);a={...a,c:ac,m2:add(sq(ac),sq(a.b))};b={...b,c:bc,m2:add(sq(bc),sq(b.b))};sd=div(sd,q(2));let mu=cband(a.m2,sd);if(!eq(mu,cband(b.m2,sd)))return;I.bandPairs++;
 let [hl,hh]=gap(a,b),K0=add(O,a.K),hF=div(mu,mul(q(32),K0)),d=sq(sd),x=sub(dot(b.u,a.r),a.tau),y=sub(dot(a.u,b.r),a.tau),det=sub(mul(a.c,b.b),mul(a.b,b.c)),desc=sign(det)<0;
 if(cmp(hh,hF)>0){I.frameLong++;return}I.frameShort++;
 function remainder(actual,c,b0){let E1=sub(sub(actual,c),mul(hl,b0)),E2=sub(sub(actual,c),mul(hh,b0));let ab=max([abs(E1),abs(E2)]);ck(cmp(ab,div(mul(a.K,sq(hl)),q(2)))<=0,"outward interval true Taylor remainder");}
 remainder(x,a.c,a.b);remainder(y,b.c,neg(b.b));
 if(sign(x)>0&&sign(y)>0){I.positiveCross++;if(desc)I.descendingPositive++;
  let [plo,phi]=ratioI(sub(mul(a.c,b.c),mul(x,y)),a.m2,b.m2);ck(cmp(plo,div(d,mul(q(16),sq(mu))))>=0,"actual normalized product slack ≥delta/(16mu²)");
  let [slo,shi]=ratioI(det,a.m2,b.m2),rhs=sub(div(d,mul(q(16),mul(sq(mu),hl))),mul(add(O,div(mul(q(2),a.K),mu)),hl));ck(cmp(slo,rhs)>=0,"strict normalized sine bound with outward angle/sqrt");
  if(desc)ck(!(cmp(a.b,a.c)>=0&&cmp(b.b,neg(b.c))<=0),"no descending angle ≤−3pi/4");
 }else{I.nonpositiveCross++;if(desc)I.descendingNonpositive++;
  ck(cmp(hl,div(sd,mul(q(4),mu)))>=0,"nonpositive actual cross gap minimum");
  if(sign(x)<=0){ck(sign(a.b)<0,"first nonpositive cross sign");let Ahi=div(a.c,lower(a.m2));ck(cmp(Ahi,mul(q(2),hl))<=0,"first projection near grazing endpoint");}
  if(sign(y)<=0){ck(sign(b.b)>0,"second nonpositive cross sign");let Ahi=div(b.c,lower(b.m2));ck(cmp(Ahi,mul(q(2),hl))<=0,"second projection near grazing endpoint");}
 }
}
function fit(a,b,k,sd){if(!a||!b)return false;let A0=dot(a.u,b.r),A=sub(A0,a.tau),B=sub(dot(b.u,a.r),a.tau),lo=sign(B)>0?div(B,b.h):Z,hi=sign(A)>0?div(a.h,A):null;if(hi&&cmp(lo,hi)>=0)return false;
 let ord=sign(A0)>0?div(a.h,A0):lo;let lo0=hi?max([lo,ord]):lo;let R=hi&&cmp(lo0,hi)<0?div(add(lo0,hi),q(2)):hi?div(add(lo,hi),q(2)):add(lo,O);if(!sign(R))R=O;b=setR(b,R);ck(mutual(a,b),"fitted exact radius pair mutual failures");checkPair(a,b,k,sd);I.pairBanks++;I.labels+=2;if(a.u.length===3)I.curvedD3++;else I.curvedD5++;return true;}
function local2(t){let [c,b]=unit(t);return[c,b,Z]}
for(let kind=0;kind<2;kind++)for(let z of [100,500,1000,10000]){
 let [k,sd]=unit(q(1,BigInt(z)**3n)),h=q(1,z);
 // descending near −pi/2 and actual nonpositive forward cross.
 fit(label(Z,kind,local2(add(q(-1),q(1,10*z))),k),label(h,kind,local2(add(q(-1),q(1,20*z))),k),k,sd);
 // Positive cross descending active-angle pair, curvature allows tiny slope reversal.
 {let co0=local2(q(1,10*z)),co1=local2(q(-1,10*z));fit(label(Z,kind,co0,k),label(h,kind,co1,k),k,sd);}
 // Dense fixed local slope opposing pair, support loss from positive angular separation.
 fit(label(Z,kind,local2(q(-1,2)),k),label(h,kind,local2(q(1,2)),k),k,sd);
}
for(let b=0;b<220;b++){
 let kind=b%2,z=1000+b%100,[k,sd]=unit(q(1,BigInt(z)**3n)),t=q(rnd(4001)-2000,10000),h=q(1+rnd(40),1000*z),a=local2(q(rnd(2001)-1000,1000)),c=local2(q(rnd(2001)-1000,1000));
 fit(label(t,kind,a,k),label(add(t,h),kind,c,k),k,sd);
}
for(let kind=0;kind<2;kind++)for(let b=0;b<12;b++){
 let z=10n**BigInt(4+b%6),[k,sd]=unit(q(1,z*z*z)),n=4+b%5,A=[],co;
 // Unit direction itself or a rational near-normal combination with tiny projected norm.
 if(b%3===0)co=[O,Z,Z];else{let r=unit(sub(O,q(1,10**(1+b%4))));co=[r[0],Z,kind===0?neg(r[1]):r[1]];}
 for(let i=0;i<n;i++){let t=q(i,z),a=label(t,kind,co,k);if(a)A.push(a);}
 // If harmonic radial normal choice was wrong, flip its perpendicular coefficient.
 if(kind===1&&!A.every((a,i)=>A.slice(0,i).every(b=>mutual(a,b)))){co=[co[0],co[1],neg(co[2])];A=Array.from({length:n},(_,i)=>label(q(i,z),kind,co,k));}
 if(!A.every((a,i)=>a&&A.slice(0,i).every(b=>mutual(a,b))))continue;
 for(let i=0;i<A.length;i++)for(let j=0;j<i;j++)checkPair(A[j],A[i],k,sd);
 let S=Z;for(let i=0;i+1<A.length;i++){let a=A[i],b=A[i+1],[hl,hh]=gap(a,b),mu=cband(add(sq(sub(a.c,a.tau)),sq(a.b)),div(sd,q(2))),hF=div(mu,mul(q(32),add(O,a.K)));if(cmp(hh,hF)<=0&&sign(sub(dot(a.u,b.r),a.tau))>0&&sign(sub(dot(b.u,a.r),a.tau))>0)S=add(S,div(O,hl));}
 let mu=cband(add(sq(sub(A[0].c,A[0].tau)),sq(A[0].b)),div(sd,q(2))),L=gap(A[0],A[A.length-1])[1],bound=mul(div(mul(q(16),sq(mu)),sq(div(sd,q(2)))),add(q(4),div(mul(q(120),mul(add(O,A[0].K),L)),mu)));ck(cmp(S,bound)<=0,"actual reciprocal-gap band budget");I.bandSums++;I.cliqueBanks++;I.labels+=A.length;if(kind===0)I.curvedD3++;else I.curvedD5++;
}
console.log(JSON.stringify({I,assertions},null,2));