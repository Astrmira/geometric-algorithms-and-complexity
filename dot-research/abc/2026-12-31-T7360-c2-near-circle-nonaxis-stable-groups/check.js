// Rational near-circle carrier separation and actual projection-sign
// controls. Labels are genuinely perturbed in radius/plane normal; their
// chosen nearest circle projections are exact by construction.
function assert(x,m){if(!x)throw Error(m)}
const abs=x=>x<0n?-x:x;function gcd(a,b){a=abs(a);b=abs(b);while(b){let t=a%b;a=b;b=t}return a}
function R(a,b=1n){a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}const g=gcd(a,b)||1n;return [a/g,b/g]}
const add=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),sub=(a,b)=>R(a[0]*b[1]-b[0]*a[1],a[1]*b[1]),mul=(a,b)=>R(a[0]*b[0],a[1]*b[1]),div=(a,b)=>R(a[0]*b[1],a[1]*b[0]),sq=a=>mul(a,a),aa=a=>[abs(a[0]),a[1]],zero=R(0),one=R(1);
const cmp=(a,b)=>{let x=a[0]*b[1]-b[0]*a[1];return x<0n?-1:x>0n?1:0},eq=(a,b)=>cmp(a,b)===0,max=(a,b)=>cmp(a,b)>=0?a:b;
const dot=(a,b)=>a.reduce((s,x,i)=>add(s,mul(x,b[i])),zero),norm2=a=>dot(a,a),sv=(a,b)=>a.map((x,i)=>sub(x,b[i])),av=(a,b)=>a.map((x,i)=>add(x,b[i])),scale=(a,b)=>a.map(x=>mul(x,b));
const vec=a=>a.map(x=>R(x)),key=p=>p.map(x=>x[0]+"/"+x[1]).join(",");
const delta=R(1,10000000),tol=R(2,10000000),theta=R(1,20),theta2=sq(theta),theta4=sq(theta2);
const P=[],dict=new Map();function addp(p){let k=key(p);if(!dict.has(k)){dict.set(k,P.length);P.push(p)}return dict.get(k)}
function circ(name,o,rad,axes){
 o=vec(o);rad=R(rad);const u=[zero,zero,zero],v=[zero,zero,zero],n=[zero,zero,zero];u[axes[0]]=one;v[axes[1]]=one;n[3-axes[0]-axes[1]]=one;
 const C={name,o,rad,u,v,n,axes,stock:[],projs:[],set:new Set(),tol};
 let i=0;
 for(let t=-60;t<=60;t++){
   const a=R(t,24),d=add(one,sq(a)),cs=div(sub(one,sq(a)),d),sn=div(mul(R(2),a),d),unit=av(scale(u,cs),scale(v,sn));
   push(unit,i++,(t===0||eq(sn,zero)));
 }
 push(scale(u,R(-1)),i++,true);
 function push(unit,i,endpoint){
    const q=av(o,scale(unit,rad));
    // Shared physical offsets on the common x-axis for the first two and
    // tangent third carrier: perturb exactly radially, no angular change.
    let p;
    if(endpoint&&eq(q[1],zero)&&eq(q[2],zero)&&(eq(q[0],one)||eq(q[0],R(-1))))p=av(q,[delta,zero,zero]);
    else{const eps=i%2?delta:scale([delta],R(-1))[0],normal=i%3===0?zero:div(delta,R(2));
       p=av(av(o,scale(unit,add(rad,eps))),scale(n,normal))}
    const id=addp(p);C.stock.push(id);C.projs.push(q);C.set.add(id);
    assert(cmp(norm2(sv(p,q)),sq(tol))<=0,"actual tube projection displacement");
    const plane=dot(n,sv(q,o));assert(eq(plane,zero)&&eq(norm2(sv(q,o)),sq(rad)),"exact projected carrier");
    // Nearest projection verification: p-o is positive radial multiple
    // of q-o plus normal displacement; tangent component identically zero.
    const pp=sv(p,o),w=sv(q,o),ppPlane=sv(pp,scale(n,dot(pp,n))),mulR=div(dot(ppPlane,w),sq(rad));
    assert(cmp(mulR,zero)>0&&ppPlane.every((x,j)=>eq(x,mul(w[j],mulR))),"chosen q is actual nearest circle point");
 }
 return C
}
const C=[circ("XY",[0,0,0],1,[0,1]),circ("XZ",[0,0,0],1,[0,2]),circ("shifted XY",[3,0,0],2,[0,1]),circ("separated YZ",[12,0,0],1,[1,2])];
function coeffsCircle(C,a,b,c){return [a,b,c]}
function evalPlane(D,q){return dot(D.n,sv(q,D.o))}
function evalSphere(D,q){return sub(norm2(sv(q,D.o)),sq(D.rad))}
function H2(g){return max(sq(g[0]),add(sq(g[1]),sq(g[2])))}
function passes(g,s){return cmp(H2(g),zero)>0&&cmp(mul(R(128n*128n),sq(s)),mul(theta4,H2(g)))<=0}
function trigResidual(C,D){
 let w=sv(C.o,D.o);
 return [[dot(D.n,w),mul(C.rad,dot(D.n,C.u)),mul(C.rad,dot(D.n,C.v))],
 [sub(add(norm2(w),sq(C.rad)),sq(D.rad)),mul(mul(R(2),C.rad),dot(w,C.u)),mul(mul(R(2),C.rad),dot(w,C.v))]]
}
function trigBall(C,c,r2){const w=sv(c,C.o);
 return [sub(r2,add(norm2(w),sq(C.rad))),mul(mul(R(2),C.rad),dot(w,C.u)),mul(mul(R(2),C.rad),dot(w,C.v))]
}
function occupancy(C){
 const limit=mul(sq(C.rad),theta2);let m=0;
 for(const q of C.projs){let n=C.projs.filter(p=>cmp(norm2(sv(p,q)),limit)<=0).length;m=Math.max(m,n)}return m
}
C.forEach(c=>c.occ=occupancy(c));
// Check sublevel projected pattern has <=2 short cyclic angular runs;
// chord diameter test is an exact necessary condition of their arc width.
let sublevels=0,runChecks=0;
function runs(C,V,s){
 const A=V.map(x=>cmp(aa(x),s)<=0),n=A.length,starts=A.map((x,i)=>x&&!A[(i+n-1)%n]?i:-1).filter(i=>i>=0);
 assert(!A.every(Boolean),"nonzero small sublevel cannot be whole carrier here");
 assert(starts.length<=2,"at most two physical ordered angular sublevel runs");
 let count=0;for(const j of starts){let ids=[],i=j;while(A[i]){ids.push(i);i=(i+1)%n}
    const limit=mul(sq(C.rad),theta2);for(const a of ids)for(const b of ids){assert(cmp(norm2(sv(C.projs[a],C.projs[b])),limit)<=0,"short arc chord diameter");runChecks++}
    count+=ids.length;
 }assert(count===A.filter(Boolean).length&&count<=2*C.occ,"sublevel occupancy");sublevels++;
 return A
}
let pairTests=0,crossHits=0,sphereBranch=0,planeBranch=0;
for(let i=0;i<C.length;i++)for(let j=i+1;j<C.length;j++){
 let use=null;
 for(const [x,y] of [[C[i],C[j]],[C[j],C[i]]]){
   const g=trigResidual(x,y),d=add(x.tol,y.tol),errs=[d,mul(add(mul(R(2),y.rad),d),d)];
   // deliberately prefer radial residual if both available, exercising it
   for(let m of [1,0])if(passes(g[m],errs[m])){use={x,y,m,s:errs[m]};break}
   if(use)break
 }
 assert(use!==null,"genuine separated tube pair");
 const {x,y,m,s}=use,V=x.projs.map(q=>m===0?evalPlane(y,q):evalSphere(y,q));
 const A=runs(x,V,s),common=x.stock.map((p,j)=>y.set.has(p)?j:-1).filter(j=>j>=0);
 assert(common.every(j=>A[j]),"every real common tube label near residual zero");crossHits+=common.length;pairTests++;
 if(m===0)planeBranch++;else sphereBranch++;
}
// Actual ball tests use exact squared radius of a projected boundary label.
// A conservative rational bound r_ball<=2r_C gives s<= (4r_C+tol)tol.
let balls=0,powerComparisons=0,mismatches=0,nearMismatches=0,zeroBoundary=0;
for(const C0 of C)for(let i=0;i<C0.projs.length;i+=7)for(const off of [5,21,49]){
 const c=C0.projs[i],q0=C0.projs[(i+off)%C0.projs.length],r2=norm2(sv(q0,c)),g=trigBall(C0,c,r2),
       s=mul(add(mul(R(4),C0.rad),C0.tol),C0.tol);
 assert(passes(g,s),"nonzero actual restricted ball passes coefficient test");
 const V=C0.projs.map(q=>sub(r2,norm2(sv(q,c)))),A=runs(C0,V,s);balls++;
 for(let j=0;j<C0.stock.length;j++){
   const fp=sub(r2,norm2(sv(P[C0.stock[j]],c))),q=V[j];if(eq(q,zero))zeroBoundary++;
   if((cmp(fp,zero)>0)!==(cmp(q,zero)>0)){
     assert(A[j]&&cmp(aa(q),s)<=0,"actual projection mismatch near sublevel");mismatches++;nearMismatches++;
   }powerComparisons++
 }
}
// Own-circle sphere: G identically zero, alternating radial perturbations
// produce many genuine hits not represented by the projected open arc.
const c0=C[0],g0=trigBall(c0,c0.o,sq(c0.rad));assert(eq(H2(g0),zero),"own-circle zero restricted power");
let ownHits=0;for(const p of c0.stock)if(cmp(sub(sq(c0.rad),norm2(sv(P[p],c0.o))),zero)>0)ownHits++;
assert(ownHits>30,"genuine alternating radial hits despite zero projected arc");
// Distinct concentric near-equal circle may share all tube points; the
// sphere residual's coefficient/error ratio necessarily fails.
const near={...c0,rad:add(c0.rad,delta),tol:mul(R(2),tol)};
const gNear=trigResidual(c0,near),d=add(c0.tol,near.tol),s2=mul(add(mul(R(2),near.rad),d),d);
assert(eq(H2(gNear[0]),zero)&&!passes(gNear[1],s2),"nearly coincident circle separation fails");
for(let j=0;j<c0.stock.length;j++){
 const unit=scale(sv(c0.projs[j],c0.o),div(one,c0.rad)),q=av(near.o,scale(unit,near.rad));
 assert(cmp(norm2(sv(P[c0.stock[j]],q)),sq(near.tol))<=0,"same physical stock genuinely in both near tubes")
}
const ans={stock:P.length,carriers:C.map(c=>({name:c.name,labels:c.stock.length,anchorChordOccupancy:c.occ})),pairTests,crossHits,sphereBranch,planeBranch,sublevels,runChecks,balls,powerComparisons,mismatches,nearMismatches,zeroBoundary,adverse:{ownSphereProjectedAmplitudeZero:true,ownSphereActualHits:ownHits,nearConcentricSharedStock:c0.stock.length}};
if(typeof module!=="undefined")module.exports=ans;if(typeof console!=="undefined")console.log(JSON.stringify(ans,null,2));
