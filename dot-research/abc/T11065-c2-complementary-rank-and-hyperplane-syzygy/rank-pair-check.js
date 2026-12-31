"use strict";
const gcd=(a,b)=>{if(a<0n)a=-a;if(b<0n)b=-b;while(b){let t=a%b;a=b;b=t;}return a||1n;};
function F(n,d=1n){n=BigInt(n);d=BigInt(d);if(!d)throw Error("zero denominator");if(d<0n){n=-n;d=-d;}let g=gcd(n,d);return [n/g,d/g];}
const Z=F(0),O=F(1),T=F(2),add=(a,b)=>F(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>F(-a[0],a[1]),sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>F(a[0]*b[0],a[1]*b[1]),div=(a,b)=>F(a[0]*b[1],a[1]*b[0]),sq=a=>mul(a,a),eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];
const zeros=n=>Array.from({length:n},()=>Z),unit=(n,i)=>Array.from({length:n},(_,j)=>j===i?O:Z),dot=(a,b)=>a.reduce((s,x,i)=>add(s,mul(x,b[i])),Z),norm=a=>dot(a,a),plus=(a,b)=>a.map((x,i)=>add(x,b[i])),minus=(a,b)=>a.map((x,i)=>sub(x,b[i])),scale=(a,t)=>a.map(x=>mul(x,t)),cat=(a,b)=>a.concat(b),pow=(a,n)=>F(a[0]**BigInt(n),a[1]**BigInt(n));




let maxerrs=[Z,Z,Z,Z];function errRatio(i,e,t){let q=div(abs(e),sq(t)); if(lt(maxerrs[i],q))maxerrs[i]=q;}

let counter={assertions:0,actualComplementarySourceRanks:0,exactDualLorentzNullChecks:0,actualSourceKernelSplitChecks:0,zeroPureBlockFeatureChecks:0,actualMixedNormIdentityChecks:0,actualRankSevenSphereControls:0,actualModuleBoundaryRanks:0,actualOrdinaryBallPowers:0};
function ck(ok,m){counter.assertions++;if(!ok)throw Error(m);}
function qck(a,b,m){ck(eq(a,b),m);}
const tr=A=>A[0].map((_,i)=>A.map(r=>r[i])),mv=(A,x)=>A.map(r=>dot(r,x)),mm=(A,B)=>A.map(r=>tr(B).map(s=>dot(r,s)));
function rank(A,n){let R=A.map(r=>r.slice()),r=0;for(let j=0;j<n&&r<R.length;j++){let k=r;while(k<R.length&&!R[k][j][0])k++;if(k===R.length)continue;[R[r],R[k]]=[R[k],R[r]];let v=R[r][j];R[r]=R[r].map(x=>div(x,v));for(let i=r+1;i<R.length;i++)if(R[i][j][0])R[i]=minus(R[i],scale(R[r],R[i][j]));r++;}return r;}
const qmul=(a,b)=>{
 let [w,x,y,z]=a,[W,X,Y,Z]=b;
 return [
  sub(sub(sub(mul(w,W),mul(x,X)),mul(y,Y)),mul(z,Z)),
  add(add(mul(w,X),mul(x,W)),sub(mul(y,Z),mul(z,Y))),
  add(add(mul(w,Y),mul(y,W)),sub(mul(z,X),mul(x,Z))),
  add(add(mul(w,Z),mul(z,W)),sub(mul(x,Y),mul(y,X)))
 ];
};
const conj=a=>[a[0],neg(a[1]),neg(a[2]),neg(a[3])];
const omul=(a,b)=>{let A=a.slice(0,4),B=a.slice(4),C=b.slice(0,4),D=b.slice(4);return cat(minus(qmul(A,C),qmul(conj(D),B)),plus(qmul(D,A),qmul(B,conj(C))));};
const cmul=(a,b)=>[sub(mul(a[0],b[0]),mul(a[1],b[1])),add(mul(a[0],b[1]),mul(a[1],b[0]))];
const pad=(a,n)=>a.concat(zeros(n-a.length)),phi=(u,v,B)=>[O,...u,...v,norm(u),norm(v),...B(u,v)],
      key=x=>x.map(r=>r.join("/")).join(",");

let seed=4513;function rn(){seed=(1664525*seed+1013904223)>>>0;return Number(seed%29)-14;}
const prod=(u,v)=>cat(qmul(u.slice(0,4),v),qmul(u.slice(4),v)),J=(j,u)=>prod(u,unit(4,j)),JT=(j,u)=>j===0?u:scale(J(j,u),neg(O)),A=F(3,4),L=scale(unit(8,0),A),K=u=>J(3,u),y0=scale(K(L),neg(O));
function frame(u,v){return prod(u,[...v,dot(L,u)]);}
function features(x){let u=x.slice(0,8),v=x.slice(8),la=dot(L,u),U=norm(u),E=add(norm(v),sq(la)),F0=frame(u,v);return {U,E,F0};}
let dy=norm(y0);
function transformed(x){let p=features(x),U=add(p.U,div(add(p.E,mul(T,dot(y0,p.F0))),dy)),E=p.E,F1=plus(p.F0,scale(y0,div(p.E,dy)));return {U,E,F1};}
function matQ(f,n){let e=Array.from({length:n},(_,i)=>unit(n,i)),D=e.map(f);return e.map((a,i)=>e.map((b,j)=>i===j?D[i]:div(sub(sub(f(plus(a,b)),D[i]),D[j]),T)));}
function nullBasis(A,n){let R=A.map(r=>r.slice()),piv=[],r=0;for(let j=0;j<n&&r<R.length;j++){let k=r;while(k<R.length&&!R[k][j][0])k++;if(k===R.length)continue;[R[r],R[k]]=[R[k],R[r]];R[r]=scale(R[r],div(O,R[r][j]));for(let i=0;i<R.length;i++)if(i!==r&&R[i][j][0])R[i]=minus(R[i],scale(R[r],R[i][j]));piv.push(j);r++;}
 let out=[];for(let j=0;j<n;j++)if(!piv.includes(j)){let e=unit(n,j);for(let i=0;i<piv.length;i++)e[piv[i]]=neg(R[i][j]);out.push(e);}return out;}
let n=11,QU=matQ(x=>transformed(x).U,n),QE=matQ(x=>transformed(x).E,n);
ck(rank(QU,n)===7&&rank(QE,n)===4,"actual complementary PSD ranks 7+4");counter.actualComplementarySourceRanks++;
let ub=nullBasis(QE,n),vb=nullBasis(QU,n);ck(ub.length===7&&vb.length===4&&rank([...ub,...vb],n)===n,"actual source kernels complementary");
function evaluateBasis(b,c){let x=zeros(b[0].length);for(let j=0;j<b.length;j++)x=plus(x,scale(b[j],c[j]));return x;}
for(let a of ub)for(let b of vb){qck(dot(a,mv(QU,b)),Z,"actual no cross U");qck(dot(a,mv(QE,b)),Z,"actual no cross E");counter.actualSourceKernelSplitChecks++;}
for(let r=0;r<80;r++){
 let u=evaluateBasis(ub,Array.from({length:7},()=>F(rn(),13))),v=evaluateBasis(vb,Array.from({length:4},()=>F(rn(),11))),a=transformed(u),b=transformed(v),c=transformed(plus(u,v)),x=features(plus(u,v));
 qck(norm(x.F0),mul(x.U,x.E),"actual original Lorentz dual null");qck(norm(c.F1),mul(c.U,c.E),"actual transformed dual Lorentz null");counter.exactDualLorentzNullChecks++;
 qck(norm(a.F1),Z,"transformed features vanish on pure u");qck(norm(b.F1),Z,"transformed features vanish on pure v");counter.zeroPureBlockFeatureChecks++;
 qck(c.U,a.U,"exact whitenable pure U block");qck(c.E,b.E,"exact whitenable pure E block");qck(norm(c.F1),mul(a.U,b.E),"true bilinear norm identity for pure block split");counter.actualMixedNormIdentityChecks++;
}
// Exact actual rank-seven sphere locus, rank-four point, and rank-eight outside on source.
function rawQ(y,x){let p=features(x);return add(add(mul(norm(y),p.U),p.E),mul(T,dot(y,p.F0)));}
let center=scale(K(L),F(-1,2)),radius=F(3,8),plane=Array.from({length:5},(_,i)=>unit(8,i+3)); // e3..e7, orthogonal to free L,e1,e2.
for(let j=0;j<45;j++){
 let u=Array.from({length:4},()=>F(rn(),7)),den=add(O,norm(u)),co=[div(sub(O,norm(u)),den),...scale(u,div(T,den))],direction=evaluateBasis(plane,co),y=plus(center,scale(direction,radius)),Q=matQ(x=>rawQ(y,x),n);
 qck(norm(minus(y,center)),sq(radius),"actual S4 radius");ck(rank(Q,n)===(norm(y)[0]?7:4),"actual module S4 deficient source rank");counter.actualRankSevenSphereControls++;
 let yout=scale(unit(8,4),F(2));ck(rank(matQ(x=>rawQ(yout,x),n),n)===8,"outside lower-rank sphere actual rank8");counter.actualModuleBoundaryRanks++;
}
ck(rank(matQ(x=>features(x).E,n),n)===4,"actual rank4 pure E endpoint");
// True actual graph physical chart and ordinary spheres.
let R=[F(5,4),...Array(7).fill(O)],recs=[];
for(let j=0;j<27;j++){let u=j===0?zeros(8):Array.from({length:8},()=>F(rn(),11)),v=j===0?zeros(3):Array.from({length:3},()=>F(rn(),13)),p=features([...u,...v]),d=add(O,p.U),l=[...p.F0,...v,O,...u.map((x,i)=>mul(x,R[i]))],X=scale(l,div(O,d));qck(norm(l),mul(d,add(p.E,O)),"actual module physical homogeneous SOS");recs.push({u,v,d,X,...p});}
for(let j=0;j<5;j++){let a=F(j+2),c=F(j+3),b=Array.from({length:8},(_,i)=>F((i*3+j)%11-5,11)),Du=Array.from({length:8},(_,i)=>F((i*5+j)%13-6,13)),Gv=Array.from({length:3},(_,i)=>F((i*7+j)%9-4,9)),H=F(-j-1),lin=[...b,...Gv,sub(sub(H,a),c),...Du.map((x,i)=>div(x,R[i]))],center=scale(lin,neg(div(O,mul(T,c)))),r2=sub(norm(center),div(a,c));
 ck(sub(a,div(norm(b),mul(F(4),c)))[0]>0n&&r2[0]>0n,"actual module true positive ordinary ball");
 for(let p of recs){let q=add(add(mul(a,p.U),mul(c,p.E)),add(dot(b,p.F0),add(dot(Du,p.u),add(dot(Gv,p.v),H)))),power=sub(norm(minus(p.X,center)),r2);qck(power,div(q,mul(c,p.d)),"actual ordinary sphere exact module source power");counter.actualOrdinaryBallPowers++;}
}
console.log(JSON.stringify(counter,null,2));