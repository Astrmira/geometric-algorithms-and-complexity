'use strict';
const result=(()=>{
/* Global unequal-margin transportation inequality, exact finite audit. */
let stats={asserts:0,rootBounds:0,quadratics:0,endpointChecks:0,vertexChecks:0,certifications:0,excluded:0,varianceStocks:0};
const assert=(x,m)=>{stats.asserts++;if(!x)throw Error(m||"assert")},B=BigInt,abs=x=>x<0n?-x:x,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b){let r=a%b;a=b;b=r}return a},R=(n,d=1n)=>{n=B(n);d=B(d);assert(d!==0n);if(d<0n){n=-n;d=-d}let g=gcd(n,d);return[n/g,d/g]},add=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),sub=(a,b)=>add(a,[-b[0],b[1]]),mul=(a,b)=>R(a[0]*b[0],a[1]*b[1]),div=(a,b)=>R(a[0]*b[1],a[1]*b[0]),cmp=(a,b)=>{let z=a[0]*b[1]-a[1]*b[0];return z<0n?-1:z>0n?1:0},sq=a=>mul(a,a),Z=R(0),O=R(1),sum=a=>a.reduce(add,Z),sumI=a=>a.reduce((s,x)=>s+x,0n),range=n=>Array.from({length:n},(_,i)=>i);

function isqrt(n){assert(n>=0n);if(n<2n)return n;let x=1n<<BigInt(Math.ceil(n.toString(2).length/2));while(true){let y=(x+n/x)/2n;if(y>=x){assert(x*x<=n&&(x+1n)*(x+1n)>n);return x}x=y}}
const S=1n<<120n;
function sqrtB(X){assert(X[0]>=0n);let k=isqrt(X[0]*S*S/X[1]),lo=R(k,S),hi=R(k+1n,S);assert(cmp(sq(lo),X)<=0&&cmp(sq(hi),X)>0);stats.rootBounds++;return [lo,hi]}
let ser=x=>x.map(String),TWO=R(2);
function setup(m,r){let t=m-1,A=R(1n+B(r)*B(m)*B(t)),p=sqrtB(add(O,R(1,m*t))),pHi=sub(p[1],O),base=sqrtB(add(O,mul(A,R(t,m)))),u=div(sub(base[0],O),A);assert(cmp(u,Z)>0);assert(cmp(sub(add(mul(A,sq(u)),mul(TWO,u)),R(t,m)),Z)<=0);
let k=div(add(R(1,m),mul(TWO,u)),R(B(r)*B(m)-1n)),l0=sqrtB(k)[0],l=cmp(l0,u)>0?l0:u,lower=div(add(u,mul(R(t-1),l)),R(t));assert(cmp(l,u)>=0);let S0=add(u,mul(R(t-1),l)),A0=add(sq(u),mul(R(t-1),sq(l))),V2=R(t-1),V1=mul(TWO,sub(l,S0)),V0=div(add(sub(A0,mul(TWO,mul(l,S0))),sq(S0)),R(t));return {t,u,l,lower,pHi,S0,A0,V2,V1,V0}}
function polyAt(p,x){return add(add(mul(p[0],sq(x)),mul(p[1],x)),p[2])}
function quadratic(m,r,T,B0){let {t,u,l,S0,A0,V2,V1,V0,lower,pHi}=B0,F=mul(R(t),add(sub(O,T),div(sq(sub(T,O)),sub(mul(T,R(m)),R(2))))),kap=div(sub(T,O),sub(T,TWO)),K=sub(mul(kap,R(t)),mul(R(t,m),sub(O,R(1,B(r)*B(m))))),f=R(t,B(r)*B(m)*B(m)),c=sub(mul(T,R(t)),O),R0=sub(sub(R(t,m),mul(T,R(t*t,m))),F);
let P2=sub(add(mul(f,c),R0),mul(K,V2)),P1=sub(mul(TWO,mul(f,c)),mul(K,V1)),P0=sub(mul(f,sub(R(t,m),mul(T,R(1,m)))),mul(K,V0));
assert(cmp(K,Z)>0);let P=[P2,P1,P0];
function independent(x){let E=sub(mul(R(t),x),S0),varNumer=sub(add(add(A0,mul(TWO,mul(l,E))),sq(E)),mul(R(t),sq(x))),VB=div(varNumer,R(t)),unit=sub(R(2*m-1,m),sq(add(O,x))),cen=sub(add(O,R(1,m*t)),sq(add(O,x))),LHS=add(mul(f,sub(unit,mul(T,mul(R(t),cen)))),mul(R0,sq(x)));assert(cmp(VB,polyAt([V2,V1,V0],x))===0);let v=sub(LHS,mul(K,VB));assert(cmp(v,polyAt(P,x))===0);return v}
let vL=independent(lower),vH=independent(pHi),min=cmp(vL,vH)<=0?vL:vH,arg=cmp(vL,vH)<=0?lower:pHi,loc=cmp(vL,vH)<=0?"lower":"upper";stats.endpointChecks+=2;
if(cmp(P2,Z)>0){let x=div([-P1[0],P1[1]],mul(TWO,P2));if(cmp(x,lower)>0&&cmp(x,pHi)<0){let val=independent(x);assert(cmp(val,min)<=0);min=val;arg=x;loc="vertex";stats.vertexChecks++}}
stats.quadratics++;return {no:cmp(min,Z)>0,min,arg,loc,T,P}}
function cert(m,r,taus,all=false){stats.certifications++;let B0=setup(m,r);if(cmp(B0.lower,B0.pHi)>0){stats.excluded++;return {no:true,reason:"empty axis mean interval",B0}}
let best=null;for(let tau of taus){let Q=quadratic(m,r,R(tau),B0);if(!best||cmp(Q.min,best.min)>0)best=Q;if(Q.no&&!all){stats.excluded++;return {...Q,B0}}}if(best.no)stats.excluded++;return {...best,B0}}
function encode(q){return {no:q.no,reason:q.reason??"quadratic",tau:q.T?.map(String),min:q.min?.map(String),arg:q.arg?.map(String),loc:q.loc,poly:q.P?.map(ser),axis:{u:ser(q.B0.u),l:ser(q.B0.l),lower:ser(q.B0.lower),upper:ser(q.B0.pHi)}}}
let results=[],ms=[...range(126).map(i=>i+3),160,192,256,384,512,768,1024,2048,4096,8192,16384];
for(let m of ms){let old=4*m*(m-1)+2,upper=4*m*m+1,lo=old-1,hi=upper,taus=[...new Set([3,4,5,6,8,12,Math.max(3,Math.floor(Math.sqrt(m))),Math.max(3,Math.ceil(Math.sqrt(m)*2)),Math.max(3,Math.floor(m**.7)),m,2*m,4*m])];let high=cert(m,upper,taus);assert(!high.no,"must not exclude known real construction");
while(hi-lo>1){let r=Math.floor((lo+hi)/2);if(cert(m,r,taus).no)lo=r;else hi=r}
let C=cert(m,lo,taus,true);if(lo>=old)assert(C.no);results.push({m,old,improved:lo+1,upper,remaining:upper-lo-1,scaledDeficit:[String(4*m*m-lo-1),String(m)],cert:encode(C),subsequentNotExcluded:!cert(m,hi,taus).no})
}
// Independent finite check of variance relaxation for sorted rational rows with valid lower baselines.
let seed=188239;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return Math.floor(seed/4294967296*n)}
for(let t=2;t<=32;t++)for(let k=0;k<100;k++){let x=range(t).map(()=>rnd(1000)+1).sort((a,b)=>a-b).map(a=>R(a,5000)),u=mul(x[0],R(3,4)),l=mul(x[1],R(4,5));if(cmp(l,u)<0)l=u;
let mu=div(sum(x),R(t)),E=sub(mul(R(t),mu),add(u,mul(R(t-1),l)));assert(cmp(E,Z)>=0);let actual=div(sum(x.map(a=>sq(sub(a,mu)))),R(t)),bound=div(sub(add(add(add(sq(u),mul(R(t-1),sq(l))),mul(TWO,mul(l,E))),sq(E)),mul(R(t),sq(mu))),R(t));assert(cmp(actual,bound)<=0);stats.varianceStocks++}
let cRoot=sqrtB(R(2)),cLo=sub(R(12),mul(R(8),cRoot[1])),cHi=sub(R(12),mul(R(8),cRoot[0]));function limitP(c){return add(sub(sq(c),mul(R(24),c)),R(16))}assert(cmp(limitP(cLo),Z)>=0&&cmp(limitP(cHi),Z)<=0);assert(cmp(cLo,Z)>0&&cmp(cHi,O)<0);
return {stats,constant:{lo:ser(cLo),hi:ser(cHi)},results};
})();
console.log(JSON.stringify(result));