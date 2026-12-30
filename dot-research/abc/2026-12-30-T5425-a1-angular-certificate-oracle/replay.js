'use strict';
const result=(()=>{
/* Global unequal-margin transportation inequality, exact finite audit. */
let stats={asserts:0,rootEnclosures:0,signTests:0,hulls:0,features:0,angularSlots:0,endpointComparisons:0,endpointTies:0,binaryQueries:0,scanChecks:0,projectionChecks:0,projectionCandidates:0,actualTargetChecks:0,deletionEdits:0,inactiveDeletes:0,affectedDirections:0,sensitivityChecks:0,lowerDimensionChecks:0,segmentChecks:0,reverseInsertionChecks:0,validTargetCertificates:0};
const assert=(x,m)=>{stats.asserts++;if(!x)throw Error(m||"assert")},B=BigInt,abs=x=>x<0n?-x:x,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b){let r=a%b;a=b;b=r}return a},R=(n,d=1n)=>{n=B(n);d=B(d);assert(d!==0n);if(d<0n){n=-n;d=-d}let g=gcd(n,d);return[n/g,d/g]},add=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),sub=(a,b)=>add(a,[-b[0],b[1]]),mul=(a,b)=>R(a[0]*b[0],a[1]*b[1]),div=(a,b)=>R(a[0]*b[1],a[1]*b[0]),cmp=(a,b)=>{let z=a[0]*b[1]-a[1]*b[0];return z<0n?-1:z>0n?1:0},sq=a=>mul(a,a),Z=R(0),O=R(1),sum=a=>a.reduce(add,Z),sumI=a=>a.reduce((s,x)=>s+x,0n),range=n=>Array.from({length:n},(_,i)=>i);

function isqrt(n){assert(n>=0n);if(n<2n)return n;let x=1n<<BigInt(Math.ceil(n.toString(2).length/2));while(true){let y=(x+n/x)/2n;if(y>=x){assert(x*x<=n&&(x+1n)*(x+1n)>n);return x}x=y}}
const D=1n<<160n;
function sqrtBounds(a){assert(a[0]>=0n);let k=isqrt(a[0]*D*D/a[1]),l=R(k,D),h=R(k+1n,D);assert(cmp(sq(l),a)<=0&&cmp(sq(h),a)>0);stats.rootEnclosures++;return[l,h]}
const I=a=>[a,a],Iadd=(a,b)=>[add(a[0],b[0]),add(a[1],b[1])],Ineg=a=>[[-a[1][0],a[1][1]],[-a[0][0],a[0][1]]],Isub=(a,b)=>Iadd(a,Ineg(b)),imin=a=>a.reduce((p,q)=>cmp(p,q)<=0?p:q),imax=a=>a.reduce((p,q)=>cmp(p,q)>=0?p:q),Imul=(a,b)=>{let x=[mul(a[0],b[0]),mul(a[0],b[1]),mul(a[1],b[0]),mul(a[1],b[1])];return [imin(x),imax(x)]},Idiv=(a,b)=>{assert(cmp(b[0],Z)>0);return Imul(a,[div(O,b[1]),div(O,b[0])])},Isqrt=a=>{assert(cmp(a[0],Z)>=0);return [sqrtBounds(a[0])[0],sqrtBounds(a[1])[1]]},Iscale=(a,b)=>Imul(a,I(b)),Ione=I(O),Izero=I(Z),Isq=a=>Imul(a,a),sign=a=>{stats.signTests++;return cmp(a[0],Z)>0?1:cmp(a[1],Z)<0?-1:0},ser=x=>x.map(String),iser=x=>x.map(ser);

const V=(x,y)=>[R(x),R(y)],VA=(a,b)=>a.map((x,i)=>add(x,b[i])),VS=(a,b)=>a.map((x,i)=>sub(x,b[i])),SC=(a,s)=>a.map(x=>mul(x,s)),dot=(a,b)=>sum(a.map((x,i)=>mul(x,b[i]))),norm=a=>dot(a,a),cr=(a,b)=>sub(mul(a[0],b[1]),mul(a[1],b[0])),neg=a=>a.map(x=>[-x[0],x[1]]),sgn=x=>cmp(x,Z),key=a=>a.map(x=>x.join("/")).join(","),eqv=(a,b)=>a.every((x,i)=>cmp(x,b[i])===0),zeroV=V(0,0);
const IDot=(a,b)=>Iadd(Imul(a[0],b[0]),Imul(a[1],b[1])),ICr=(a,b)=>Isub(Imul(a[0],b[1]),Imul(a[1],b[0])),IVA=(a,b)=>a.map((x,i)=>Iadd(x,b[i])),ISC=(a,s)=>a.map(x=>Imul(x,s)),unitI=a=>{let n=sqrtBounds(norm(a));return a.map(x=>Idiv(I(x),n))};
function hull(S){stats.hulls++;let P=[...new Map([...S,zeroV].map(v=>[key(v),v])).values()].sort((a,b)=>cmp(a[0],b[0])||cmp(a[1],b[1]));if(P.length<=1)return P;let L=[],U=[];function put(q,v){while(q.length>=2&&sgn(cr(VS(q.at(-1),q.at(-2)),VS(v,q.at(-1))))<=0)q.pop();q.push(v)}
for(let v of P)put(L,v);for(let v of P.slice().reverse())put(U,v);return L.slice(0,-1).concat(U.slice(0,-1))}
function sd(A,a,B,b){ // sign of A/sqrt(a)-B/sqrt(b), a,b positive rational
let s=sgn(A),t=sgn(B);if(s!==t)return s<t?-1:1;if(!s)return 0;let cc=cmp(mul(sq(A),b),mul(sq(B),a));return s>0?cc:-cc}
function gradientSign(w,v,d,c2,op){let A=op(w,d),B=op(v,d);return sd(A,norm(w),B,div(norm(v),c2))}
function endpointEq(w,E,c2){return gradientSign(w,E.v,E.n,c2,cr)===0&&gradientSign(w,E.v,E.n,c2,dot)>0}
function endpoint(v,n,c2,key0){let U=unitI(v),N=unitI(n),c=sqrtBounds(c2),a=IDot(U,N),cu=ISC(U,c),ca=Imul(c,a),rho=Isub(Isqrt(Iadd(Isub(Ione,I(c2)),Imul(I(c2),Isq(a)))),ca),dir=IVA(cu,ISC(N,rho));assert(cmp(rho[0],Z)>0);return {kind:"E",v,n,dir,key:key0}}
function query(w){return {kind:"W",w,dir:unitI(w),key:"W:"+key(w)}}
function half(q,c2){let sy=sign(q.dir[1]);if(!sy){if(q.kind==="W")sy=sgn(q.w[1]);else{let a=endpointEq(V(1,0),q,c2),b=endpointEq(V(-1,0),q,c2);assert(a||b,"ambiguous cardinal");sy=0}}if(sy)return sy>0?0:1;return sign(q.dir[0])>0?0:1}
function acmp(a,b,c2){stats.endpointComparisons++;if(a===b||a.key===b.key)return 0;let ha=half(a,c2),hb=half(b,c2);if(ha!==hb)return ha-hb;let s=sign(ICr(a.dir,b.dir));if(s)return -s;
let tie=a.kind==="W"&&b.kind==="E"?endpointEq(a.w,b,c2):a.kind==="E"&&b.kind==="W"?endpointEq(b.w,a,c2):a.kind==="W"&&b.kind==="W"?sgn(cr(a.w,b.w))===0&&sgn(dot(a.w,b.w))>0:false;
assert(tie,"unresolved endpoint comparison");stats.endpointTies++;return 0}
function directionIn(q,a,b,c2,closed=false){let ab=acmp(a,b,c2),aq=acmp(a,q,c2),qb=acmp(q,b,c2);if(!ab)return closed&&aq===0;if(closed)return ab<0?aq<=0&&qb<=0:aq<=0||qb<=0;return ab<0?aq<0&&qb<0:aq<0||qb<0}
function edgeNormal(t){return [t[1],[-t[0][0],t[0][1]]]}
function build(S,c2){let C=hull(S),F=[],ends=[],slots=[],adj=[];if(C.length<3)return {C,F,ends,slots,adj,S,c2};
let n=C.length,T=C.map((v,i)=>VS(C[(i+1)%n],v)),N=T.map(edgeNormal),E0=[],E1=[];for(let i=0;i<n;i++){let v=C[i],q=C[(i+1)%n];E0[i]=norm(v)[0]!==0n?endpoint(v,N[i],c2,i+":start"):null;E1[i]=norm(q)[0]!==0n?endpoint(q,N[i],c2,i+":end"):null;if(sgn(dot(v,N[i]))>0){assert(E0[i]&&E1[i]);F.push({type:"edge",v,t:T[i],n:N[i],h:dot(v,N[i]),x0:dot(v,T[i]),x1:dot(q,T[i]),start:E0[i],end:E1[i],id:"e"+i})}}
for(let i=0;i<n;i++){let v=C[i];if(norm(v)[0]===0n)continue;let p=(i+n-1)%n;F.push({type:"vertex",v,in:T[p],out:T[i],start:E1[p],end:E0[i],id:"v"+i})}
stats.features+=F.length;ends=[...new Map(F.flatMap(f=>[f.start,f.end]).map(e=>[e.key,e])).values()].sort((a,b)=>acmp(a,b,c2));let idx=new Map(ends.map((e,i)=>[e.key,i])),M=ends.length;slots=Array(M).fill(null);adj=Array(M).fill(null);
for(let f of F){let a=idx.get(f.start.key),b=idx.get(f.end.key);assert(a!==b);adj[a]=f;adj[b]=f;for(let i=a;i!==b;i=(i+1)%M){assert(slots[i]===null,"positive feature intervals overlap");slots[i]=f;stats.angularSlots++}}
return {C,F,ends,slots,adj,S,c2,T,N,E0,E1}}
function exprValue(F,w,c2){if(!F)return [Z,Z];if(F.type==="vertex"){return [dot(w,F.v),mul(c2,mul(norm(w),norm(F.v)))]}
let d=norm(F.t),h2=div(sq(F.h),d),b=mul(h2,sub(mul(c2,norm(w)),div(sq(dot(w,F.t)),d))),a=div(mul(F.h,dot(w,F.n)),d);assert(sgn(b)>=0);return [a,b]}
function sqrtDiff(A,B,C,D){ // (A-sqrt(B)) vs (C-sqrt(D))
let delta=sub(A,C),bs=cmp(B,D),ds=sgn(delta);if(!ds)return -bs;if(!bs)return ds;
if(ds!==bs)return ds;let e=sub(sub(B,D),sq(delta)); // equality: sqrt(B)=delta+sqrt(D)
if(sgn(e)===ds||!sgn(e)&&!sgn(D)){if(cmp(sq(e),mul(R(4),mul(sq(delta),D)))===0){if(ds>0||cmp(D,sq(delta))>=0)return 0}}
let v=Isub(Isub(I(A),sqrtBounds(B)),Isub(I(C),sqrtBounds(D))),s=sign(v);assert(s!==0,"unresolved radical difference");return s}
const valCmp=(a,b)=>sqrtDiff(a[0],a[1],b[0],b[1]);
function fast(B,w){stats.binaryQueries++;let {C,ends,slots,adj,c2}=B;if(C.length<=2){stats.lowerDimensionChecks++;let best=[Z,Z];for(let v of C){if(norm(v)[0]===0n)continue;let a=exprValue({type:"vertex",v},w,c2);if(valCmp(a,best)>0)best=a}return best}let q=query(w),lo=0,hi=ends.length;
while(lo<hi){let mid=(lo+hi)>>1;if(acmp(ends[mid],q,c2)<0)lo=mid+1;else hi=mid}
let f=lo<ends.length&&acmp(ends[lo],q,c2)===0?adj[lo]:slots[(lo+ends.length-1)%ends.length];return exprValue(f,w,c2)}
function scan(B,w){let {C,F,c2}=B,best=[Z,Z];if(C.length<=2){for(let v of C)if(norm(v)[0]!==0n){let z=exprValue({type:"vertex",v},w,c2);if(valCmp(z,best)>0)best=z}return best}
for(let f of F){let ok=false;if(f.type==="vertex"){ok=gradientSign(w,f.v,f.in,c2,dot)>=0&&gradientSign(w,f.v,f.out,c2,dot)<=0}
else{if(sgn(dot(w,f.n))>0){let wt=dot(w,f.t),sw=norm(w),a=sd(wt,sw,dot(f.v,f.t),div(norm(f.v),c2)),last=VA(f.v,SC(f.t,R(1))),b=sd(wt,sw,dot(last,f.t),div(norm(last),c2));ok=a>=0&&b<=0}}
if(ok){let z=exprValue(f,w,c2);if(valCmp(z,best)>0)best=z;stats.scanChecks++}}
return best}
function project(S,w,c2){stats.projectionChecks++;let u=SC(w,div(O,norm(w))),alpha=sub(O,c2),center=SC(u,div(O,alpha)),radius2=div(mul(c2,norm(u)),sq(alpha));let candidates=[center];
for(let v of S){let a=div(sub(dot(center,v),R(1,2)),norm(v));candidates.push(VS(center,SC(v,a)))}
for(let i=0;i<S.length;i++)for(let j=i+1;j<S.length;j++){let a=S[i],b=S[j],d=cr(a,b);if(sgn(d))candidates.push([div(sub(b[1],a[1]),mul(R(2),d)),div(sub(a[0],b[0]),mul(R(2),d))])}
let best=null;for(let x of candidates){stats.projectionCandidates++;if(S.every(v=>cmp(dot(v,x),R(1,2))<=0)){let d=norm(VS(x,center));if(best===null||cmp(d,best)<0)best=d}}assert(best!==null);return cmp(best,radius2)>=0}
function report(B,w){let fastV=fast(B,w),scanV=scan(B,w);assert(valCmp(fastV,scanV)===0,"feature sweep vs independent gradient scan");let threshold=mul(R(1,2),mul(sub(O,B.c2),norm(w))),ok=valCmp(fastV,[threshold,Z])>=0;assert(ok===project(B.S,w,B.c2),"target status vs independent projection");stats.actualTargetChecks++;if(ok)stats.validTargetCertificates++;return ok}
function onSeg(x,a,b){return sgn(cr(VS(x,a),VS(b,a)))===0&&sgn(dot(VS(x,a),VS(x,b)))<=0}
function deleted(B,v){let {C,S,c2}=B,idx=C.findIndex(x=>eqv(v,x));if(idx<0){stats.inactiveDeletes++;return null}
if(C.length<3){stats.segmentChecks++;let W=VS(v,zeroV);return {seg:W}}
let n=C.length,p=(idx+n-1)%n,q=(idx+1)%n,prev=C[p],next=C[q],left=[...S,zeroV].filter(z=>!eqv(z,v)&&onSeg(z,prev,v)),right=[...S,zeroV].filter(z=>!eqv(z,v)&&onSeg(z,v,next));
let vp=left.reduce((a,b)=>cmp(norm(VS(a,v)),norm(VS(b,v)))<=0?a:b),vq=right.reduce((a,b)=>cmp(norm(VS(a,v)),norm(VS(b,v)))<=0?a:b);
let A=sgn(dot(v,B.N[p]))>0?endpoint(vp,B.N[p],c2,"delA"):B.E1[p],D=sgn(dot(v,B.N[idx]))>0?endpoint(vq,B.N[idx],c2,"delB"):B.E0[idx];
if(eqv(vp,prev))A=B.E0[p]||A;if(eqv(vq,next))D=B.E1[idx]||D; // only when h>0 or h=0 endpoint may differ: correct below
if(sgn(dot(v,B.N[p]))===0)A=B.E1[p];if(sgn(dot(v,B.N[idx]))===0)D=B.E0[idx];
return{A,D,vp,vq}}
function changedRegion(pred,w,c2){if(!pred)return false;if(pred.seg){let a=dot(w,pred.seg);return sgn(a)>0&&cmp(sq(a),mul(c2,mul(norm(w),norm(pred.seg))))>0}
return directionIn(query(w),pred.A,pred.D,c2,false)}
function compareDelete(B,v,queries){let B2=build(B.S.filter(z=>!eqv(z,v)),B.c2),pred=deleted(B,v);stats.deletionEdits++;for(let w of queries){let old=fast(B,w),now=fast(B2,w),delta=valCmp(old,now),yes=changedRegion(pred,w,B.c2);assert(delta>=0&&((delta>0)===yes),"deletion direction exact");stats.sensitivityChecks++;if(yes)stats.affectedDirections++;stats.reverseInsertionChecks++}}
let stocks=[[],[[1,0]],[[1,0],[2,0],[-1,0]],[[1,0],[0,1]],[[1,0],[-1,0],[0,1]],[[1,0],[2,0],[0,2],[-1,0],[0,.5]],[[1,0],[.4,.2],[.7,.1],[0,1]],[[1.6,-.2],[.4,.2]],[[1,0],[2,1],[3,0],[2,-1],[2,0],[.5,0]],[[2,0],[2,2],[0,2],[-2,2],[-2,0],[-2,-2],[0,-2],[2,-2],[1,0],[0,1]],[[1,0],[2,0],[3,0],[4,1],[4,-1],[2,1],[2,-1]]];
let seed=2894221;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return Math.floor(seed/4294967296*n)}
for(let b=0;b<45;b++){let P=[];for(let i=0;i<5+rnd(10);i++){let v=[rnd(21)-10,rnd(21)-10];if(v[0]||v[1])P.push(v)}stocks.push(P)}
function val(x){return R(Math.round(x*10),10)}
let banks=[];
for(let i=0;i<stocks.length;i++){let S=[...new Map(stocks[i].map(p=>p.map(val)).map(v=>[key(v),v])).values()],c2=[R(9,25),R(1,2),R(25,36)][i%3],B=build(S,c2),Q=[];
let Q0=[[1,0],[-1,0],[0,1],[0,-1],[4,3],[3,4],[4,-3],[-4,3],[-4,-3],[3,-4],[-3,4],[-3,-4],[1,1],[1,-1],[-1,1],[-1,-1]];
for(let q of Q0)for(let k of [1,2,5])Q.push(q.map(x=>R(x,k)));
for(let j=0;j<28;j++){let p=[rnd(31)-15,rnd(31)-15];if(p[0]||p[1])Q.push(p.map(x=>R(x,1+rnd(8))))}
let qs=[...new Map(Q.map(w=>[key(w),w])).values()];let ok=0;for(let w of qs)if(report(B,w))ok++;
let dels=0;for(let v of S){compareDelete(B,v,qs);dels++}
banks.push({i,stock:S.map(p=>p.map(ser)),c2:ser(c2),hullVertices:B.C.length,features:B.F.length,targets:qs.length,valid:ok,deletions:dels})}
return {stats,banks};
})();
console.log(JSON.stringify(result));