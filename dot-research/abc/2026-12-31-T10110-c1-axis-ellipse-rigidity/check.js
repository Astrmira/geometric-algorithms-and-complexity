"use strict";
const gcd=(a,b)=>{if(a<0n)a=-a;if(b<0n)b=-b;while(b){let t=a%b;a=b;b=t;}return a||1n;};
function F(n,d=1n){n=BigInt(n);d=BigInt(d);if(!d)throw Error("zero denominator");if(d<0n){n=-n;d=-d;}let g=gcd(n,d);return [n/g,d/g];}
const Z=F(0),O=F(1),T=F(2),add=(a,b)=>F(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>F(-a[0],a[1]),sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>F(a[0]*b[0],a[1]*b[1]),div=(a,b)=>F(a[0]*b[1],a[1]*b[0]),sq=a=>mul(a,a),eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];
const zeros=n=>Array.from({length:n},()=>Z),unit=(n,i)=>Array.from({length:n},(_,j)=>j===i?O:Z),dot=(a,b)=>a.reduce((s,x,i)=>add(s,mul(x,b[i])),Z),norm=a=>dot(a,a),plus=(a,b)=>a.map((x,i)=>add(x,b[i])),minus=(a,b)=>a.map((x,i)=>sub(x,b[i])),scale=(a,t)=>a.map(x=>mul(x,t)),cat=(a,b)=>a.concat(b),pow=(a,n)=>F(a[0]**BigInt(n),a[1]**BigInt(n));

let counter={assertions:0,ellipseInterpolationBanks:0,fittedPositiveEllipses:0,transversePencilBanks:0,commonActualBoundaryPoints:0,perturbedPencilSignArcs:0,physicalLiftTripleRanks:0,collinearLiftTriples:0,projectiveDerivativeBanks:0,exactProjectiveLineChecks:0,degenerateRelations:0,nondegeneratePullbacks:0};
function ck(ok,m){counter.assertions++;if(!ok)throw Error(m);}
function qck(a,b,m){ck(eq(a,b),m);}
function vck(a,b,m){for(let i=0;i<a.length;i++)qck(a[i],b[i],m+"["+i+"]");}
const abs=a=>a[0]<0n?neg(a):a,le=(a,b)=>a[0]*b[1]<=b[0]*a[1],lt=(a,b)=>a[0]*b[1]<b[0]*a[1],outer=(a,b)=>a.map(x=>b.map(y=>mul(x,y))),mv=(A,x)=>A.map(r=>dot(r,x)),tr=A=>A[0].map((_,j)=>A.map(r=>r[j])),mm=(A,B)=>A.map(r=>tr(B).map(s=>dot(r,s))),qf=(A,x)=>dot(x,mv(A,x));
function rref(A,n){A=A.map(r=>r.slice());let piv=[],r=0;for(let j=0;j<n&&r<A.length;j++){let k=r;while(k<A.length&&!A[k][j][0])k++;if(k===A.length)continue;[A[r],A[k]]=[A[k],A[r]];let t=A[r][j];A[r]=A[r].map(x=>div(x,t));for(let i=0;i<A.length;i++)if(i!==r&&A[i][j][0]){let s=A[i][j];A[i]=minus(A[i],scale(A[r],s));}piv.push(j);r++;}return {A,piv};}
function rank(A,n){return rref(A,n).piv.length;}
const phi=(p)=>[O,p[0],p[1],sq(p[0]),sq(p[1])],val=(q,p)=>dot(q,phi(p)),G=p=>cat([O],cat(p,[norm(p)]));
function fit(ps){let rows=ps.map(p=>{let f=phi(p);return [f[0],f[1],f[2],f[4],neg(f[3])];}),rr=rref(rows,4);ck(rr.piv.length===4,"real ellipse interpolation normalized invertible");let a=rr.A.map(r=>r[4]);return [a[0],a[1],a[2],O,a[3]];}
function baseq(h,k,a,b){let l=div(sq(a),sq(b));return [sub(add(sq(h),mul(l,sq(k))),sq(a)),neg(mul(T,h)),neg(mul(T,mul(l,k))),O,l];}
function circle(t){return [div(sub(O,sq(t)),add(O,sq(t))),div(mul(T,t),add(O,sq(t)))];}
function onellipse(h,k,a,b,t){let v=circle(t);return [add(h,mul(a,v[0])),add(k,mul(b,v[1]))];}
function centerRadius(q){let h=neg(div(q[1],T)),k=neg(div(q[2],mul(T,q[4]))),r=sub(add(sq(h),mul(q[4],sq(k))),q[0]);return {h,k,rx2:r,ry2:div(r,q[4])};}
for(let h of [F(-1),Z,F(2,3)])for(let k of [F(-2,3),F(1,4)])for(let a of [F(1),F(2)])for(let b of [F(1,2),F(3,2)]){
 let q=baseq(h,k,a,b),vertices=[[add(h,a),k],[sub(h,a),k],[h,add(k,b)],[h,sub(k,b)]];
 ck(rank(vertices.map(phi),5)===4,"real ellipse vertices full four evaluations");vck(fit(vertices),q,"baseline normalized ellipse unique");
 for(let i=0;i<4;i++)qck(val(q,vertices[i]),Z,"actual boundary at baseline vertices");
 for(let bank=0;bank<12;bank++){
  let ps=vertices.map((p,i)=>plus(p,[F(((i*3+bank)%5)-2,1000),F(((i+bank*2)%7)-3,1000)]));
  let q1=fit(ps),r=centerRadius(q1);
  ck(q1[4][0]>0n&&r.rx2[0]>0n&&r.ry2[0]>0n,"perturbed actual positive ellipse");
  ck(le(r.rx2,sq(sub(F(10),abs(r.h))))&&le(r.ry2,sq(sub(F(10),abs(r.k)))),"compact containment explicit");
  for(let p of ps)qck(val(q1,p),Z,"actual perturbed boundary point");counter.fittedPositiveEllipses++;
 }counter.ellipseInterpolationBanks++;
 // Direction with exact rational simple zeros sin=±4/5,cos=±3/5.
 // v_raw=(16/a²)(x-h)²-(9/b²)(y-k)², subtract normalized q x² term.
 let ia=div(F(16),sq(a)),ib=div(F(-9),sq(b)),raw=[add(mul(ia,sq(h)),mul(ib,sq(k))),mul(F(-2),mul(ia,h)),mul(F(-2),mul(ib,k)),ia,ib],v=minus(raw,scale(q,ia));qck(v[3],Z,"direction in normalized ellipse parameter chart");
 for(let t of [F(1,2),F(2),F(-1,2),F(-2)]){
  let p=onellipse(h,k,a,b,t),cs=circle(t),dth=mul(F(-50),mul(cs[0],cs[1]));qck(val(q,p),Z,"baseline actual ellipse boundary");qck(val(v,p),Z,"actual pencil common intersection");
  ck(dth[0]!==0n,"real transverse angular derivative");
  for(let u of [F(-1,1000),F(1,1000),F(1,2000)]){let qp=plus(q,scale(v,u)),r=centerRadius(qp);ck(qp[4][0]>0n&&r.rx2[0]>0n,"actual nearby pencil ellipse");qck(val(qp,p),Z,"pencil common true boundary point");counter.commonActualBoundaryPoints++;}
  // An actual continuous sign bracket after a small rational affine perturbation.
  let vl=plus(v,[F(1,10000),F(-1,20000),F(1,30000),Z,Z]),p0=onellipse(h,k,a,b,sub(t,F(1,100))),p1=onellipse(h,k,a,b,add(t,F(1,100)));
  let f0=val(vl,p0),f1=val(vl,p1);ck(f0[0]*f1[0]<0n,"perturbed direction has genuine real IVT crossing in each disjoint arc");counter.perturbedPencilSignArcs++;
 }counter.transversePencilBanks++;
}
for(let i=0;i<100;i++){
 let p=[F(i-10,3),F(i+2,5),F(1,i+1)],u=[F(1),F(i+1,7),F(-2,3)],w=[Z,F(1),Z],
  a=plus(p,scale(u,F(-2))),b=plus(p,scale(u,F(1,3))),c=plus(p,scale(u,F(3)));
 ck(rank([G(a),G(b),G(c)],5)===3,"physical paraboloid lifts of three collinear distinct sites independent");counter.physicalLiftTripleRanks++;counter.collinearLiftTriples++;
 c=plus(c,w);ck(rank([G(a),G(b),G(c)],5)===3,"physical paraboloid lifts of noncollinear triple independent");counter.physicalLiftTripleRanks++;
}
let exps=[[0,0],[1,0],[0,1],[2,0],[0,2]],mon=[];for(let i=0;i<5;i++)for(let j=i;j<5;j++)mon.push([exps[i][0]+exps[j][0],exps[i][1]+exps[j][1]]);
let set=[...new Set(mon.map(x=>x.join(",")))];ck(set.length===13,"only 13 distinct monomials in 15 products");
let map=mon.map(e=>set.map(s=>e.join(",")===s?O:Z));ck(rank(map,13)===13,"quadratic substitution kernel exactly dimension two");
function rel(l,m){let A=Array.from({length:5},()=>zeros(5));A[0][3]=A[3][0]=div(l,T);A[0][4]=A[4][0]=div(m,T);A[1][1]=neg(l);A[2][2]=neg(m);return A;}
function coeffs(A){let c=zeros(13),k=0;for(let i=0;i<5;i++)for(let j=i;j<5;j++){let v=i===j?A[i][j]:mul(T,A[i][j]);let l=set.indexOf(mon[k++].join(","));c[l]=add(c[l],v);}return c;}
for(let l of [F(-2),F(-1,3),Z,F(1),F(4)])for(let m of [F(-1),Z,F(3,2),F(2)]){
 let A=rel(l,m),nullv=[Z,Z,Z,m,neg(l)];vck(coeffs(A),zeros(13),"exact quadratic relation substitution vanishes");
 if(l[0]||m[0]){ck(norm(nullv)[0]>0n,"explicit nontrivial null vector");vck(mv(A,nullv),zeros(5),"exact degeneracy");ck(rank(A,5)<5,"rank deficient");}counter.degenerateRelations++;
}
let L=Array.from({length:5},()=>zeros(5));L[0][4]=L[4][0]=F(1,2);for(let i=1;i<4;i++)L[i][i]=F(-1);ck(rank(L,5)===5,"actual homogeneous sphere Lorentz form nondegenerate");
for(let bank=0;bank<60;bank++){
 let M=Array.from({length:5},(_,i)=>Array.from({length:5},(_,j)=>j<i?Z:i===j?F(1+i+bank):F((i*7+j*5+bank)%13-6,3+j)));
 let pull=mm(mm(tr(M),L),M);ck(rank(pull,5)===5,"invertible congruence nondegenerate");ck(coeffs(pull).some(v=>v[0]!==0n),"nondegenerate relation cannot vanish on axis lift");counter.nondegeneratePullbacks++;
}
// Explicit real projective map P(z)=(Az+b)/(gamma·z+d), rational C∞ derivative identities.
for(let bank=0;bank<30;bank++){
 let A=Array.from({length:4},(_,i)=>Array.from({length:4},(_,j)=>i===j?F(2+i):F((3*i+7*j+bank)%9-4,20))),b=Array.from({length:4},(_,i)=>F((i+bank)%7-2,15)),gamma=Array.from({length:4},(_,i)=>F((i+bank)%5-2,20)),d=F(5);
 let M=A.map((r,i)=>cat(r,[b[i]])).concat([cat(gamma,[d])]);ck(rank(M,5)===5,"explicit projective transformation invertible");
 let z=Array.from({length:4},(_,i)=>F((i*3+bank)%9-4,7)),evalp=x=>scale(plus(mv(A,x),b),div(O,add(dot(gamma,x),d))),P=evalp(z),h=add(dot(gamma,z),d),alpha=scale(gamma,neg(div(O,h)));
 let di=Array.from({length:4},(_,i)=>scale(minus(mv(A,unit(4,i)),scale(P,gamma[i])),div(O,h)));
 ck(rank(di,4)===4,"explicit local diffeomorphism");
 for(let i=0;i<4;i++)for(let j=0;j<4;j++){
  let d2=plus(scale(di[i],alpha[j]),scale(di[j],alpha[i])),
      explicit=scale(plus(scale(minus(mv(A,unit(4,i)),scale(P,gamma[i])),neg(gamma[j])),scale(minus(mv(A,unit(4,j)),scale(P,gamma[j])),neg(gamma[i]))),div(O,sq(h)));
  vck(d2,explicit,"projective derivative PDE exact");qck(div(mul(gamma[i],gamma[j]),sq(h)),mul(alpha[i],alpha[j]),"integrability identity exact");
 }
 for(let i=0;i<10;i++){
  let v=Array.from({length:4},(_,j)=>F((i*5+j*3+bank)%9-4,4)),Dv=zeros(4);for(let j=0;j<4;j++)Dv=plus(Dv,scale(di[j],v[j]));
  for(let t of [F(-1,5),F(1,7)]){
   let P1=evalp(plus(z,scale(v,t))),expected=scale(Dv,div(mul(t,h),add(h,mul(t,dot(gamma,v)))));vck(minus(P1,P),expected,"exact image of affine pencil collinear with differential");counter.exactProjectiveLineChecks++;
  }
 }counter.projectiveDerivativeBanks++;
}
console.log(JSON.stringify(counter,null,2));
