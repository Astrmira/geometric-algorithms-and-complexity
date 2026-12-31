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

// Inverse-gap controls: exact rational polygon chain and finite-direction private queries.
I={chainBanks:0,chainSites:0,chainPairs:0,endpointRows:0,irregularBanks:0,cantorBanks:0,finiteBanks:0,finiteSites:0,finitePairs:0,thinningBanks:0,thinningBlocks:0,largeDeltaBanks:0};
function J(a){return[neg(a[1]),a[0]]}
function max(a){return a.reduce((m,x)=>cmp(x,m)>0?x:m,a[0])}
function min(a){return a.reduce((m,x)=>cmp(x,m)<0?x:m,a[0])}
function chain(T,kind){T=T.slice().sort(cmp).filter((x,i,a)=>!i||!eq(x,a[i-1]));let U=T.map(unit),n=U.length,ss=[];ck(U.every(a=>cmp(a[0],q(7,8))>=0),"actual short arc centered");for(let i=0;i<n-1;i++){ss.push(cross(U[i],U[i+1]));ck(sign(ss[i])>0,"ordered rational unit gap positive");}
 let S=sum(ss.map(x=>div(O,x))),z=2n,k,d;do{z*=2n;k=sub(O,q(1,z*z));d=sub(O,sq(k))}while(cmp(mul(d,S),q(1,64))>0||cmp(d,q(1,4))>0);
 let V=[[O,Z]],total=Z;
 for(let i=0;i<n-1;i++){let E=scale(J(vadd(U[i],U[i+1])),div(mul(q(2),d),ss[i]));V.push(vadd(V[i],E));ck(eq(dot(U[i],E),neg(mul(q(2),d))),"negative endpoint exact support gap");ck(eq(dot(U[i+1],E),mul(q(2),d)),"positive endpoint exact support gap");ck(sign(E[1])>0,"strict monotone physical chain");total=add(total,upper(norm(E)));I.endpointRows+=3;}
 ck(cmp(total,q(1,8))<0,"outward-rounded total chain length below 1/8");let P=V.map(inv);
 for(let i=0;i<n;i++){let s=dot(U[i],V[i]),h=sub(s,d),Q=scale(U[i],div(O,mul(q(2),h)));ck(cmp(s,q(3,4))>=0&&cmp(h,q(1,2))>=0,"actual support and threshold");ck(cmp(norm(V[i]),q(81,64))<=0,"actual radius upper");ck(actualBad(Q,P[i],k),"private query truly bad physically");I.chainSites++;
  for(let j=0;j<n;j++)if(i!==j){ck(cmp(dot(U[i],vsub(V[i],V[j])),mul(q(2),d))>=0,"all-pair own support gap at least 2delta");ck(cmp(dist(Q,P[j]),norm(Q))>0,"all other original targets strictly farther");I.chainPairs++;}
 }
 I.chainBanks++;if(kind==="cantor")I.cantorBanks++;if(kind==="irregular")I.irregularBanks++;
}
chain([Z],"single");
for(let b=0;b<28;b++){let n=3+b%17,T=[];for(let i=0;i<n;i++){let den=b%3===0?1000000000:100000,base=b%3===0?1000:1,T0=q(rnd(20001)-10000,100000);if(b%3===0&&i<n/2)T0=q(10000000+i*base+rnd(10),den);T.push(T0);}chain(T,"irregular");}
for(let l=1;l<=6;l++){let T=[Z];for(let i=1;i<=l;i++)T=T.flatMap(a=>[a,add(a,q(2,3n**BigInt(i)))]);T=T.map(a=>sub(div(a,q(4)),q(1,8)));chain(T,"cantor");}
for(let b=0;b<30;b++){let n=2+b%15,T=[];while(T.length<n){let t=q(rnd(10001)-5000,177);if(T.every(x=>!eq(x,t)))T.push(t);}let U=T.map(unit),P=U.slice(),m=max(U.flatMap((u,i)=>U.filter((_,j)=>i!==j).map(v=>dot(u,v)))),k;
 let z=2n;do{k=sub(O,q(1,z*z));z*=2n;}while(cmp(div(add(O,k),q(2)),m)<=0);let hi=div(add(O,k),q(2)),lo=max([m,div(sub(O,k),q(2)),Z]),h=div(add(lo,hi),q(2));ck(cmp(h,hi)<0&&cmp(h,lo)>0,"finite support positive private radial threshold");
 for(let i=0;i<n;i++){let Q=scale(U[i],div(O,mul(q(2),h)));ck(actualBad(Q,P[i],k),"finite support actual bad");for(let j=0;j<n;j++)if(i!==j){ck(!acc(Q,P[j]),"finite support all other actual sites reject");I.finitePairs++;}I.finiteSites++}I.finiteBanks++}
for(let b=0;b<300;b++){let n=1+rnd(60),G=Array.from({length:n},()=>q(1+rnd(100000),1+rnd(100000))),raw=sum(G.map(x=>div(O,x))),thin=Z;for(let i=0;i+8<=G.length;i+=8){let A=G.slice(i,i+8),cg=div(O,sum(A)),old=sum(A.map(x=>div(O,x)));ck(cmp(mul(q(64),cg),old)<=0,"exact reciprocal-rescaling Cauchy");thin=add(thin,cg);I.thinningBlocks++;}ck(cmp(mul(q(64),thin),raw)<=0,"total retained reciprocal budget");I.thinningBanks++;}
for(let k of [q(1,100),q(1,2),q(1,4),q(3,4)]){let d=sub(O,sq(k));ck(cmp(d,q(1,4))>0,"large delta regime");let u=unit(q(1,5));ck(actualBad(u,u,k),"single physical site at query mandatory");I.largeDeltaBanks++}
console.log(JSON.stringify({I,assertions},null,2));