"use strict";
const gcd=(a,b)=>{if(a<0n)a=-a;if(b<0n)b=-b;while(b){let t=a%b;a=b;b=t;}return a||1n;};
function F(n,d=1n){n=BigInt(n);d=BigInt(d);if(!d)throw Error("zero denominator");if(d<0n){n=-n;d=-d;}let g=gcd(n,d);return [n/g,d/g];}
const Z=F(0),O=F(1),T=F(2),add=(a,b)=>F(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>F(-a[0],a[1]),sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>F(a[0]*b[0],a[1]*b[1]),div=(a,b)=>F(a[0]*b[1],a[1]*b[0]),sq=a=>mul(a,a),eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];
const zeros=n=>Array.from({length:n},()=>Z),unit=(n,i)=>Array.from({length:n},(_,j)=>j===i?O:Z),dot=(a,b)=>a.reduce((s,x,i)=>add(s,mul(x,b[i])),Z),norm=a=>dot(a,a),plus=(a,b)=>a.map((x,i)=>add(x,b[i])),minus=(a,b)=>a.map((x,i)=>sub(x,b[i])),scale=(a,t)=>a.map(x=>mul(x,t)),cat=(a,b)=>a.concat(b),pow=(a,n)=>F(a[0]**BigInt(n),a[1]**BigInt(n));




let maxerrs=[Z,Z,Z,Z];function errRatio(i,e,t){let q=div(abs(e),sq(t)); if(lt(maxerrs[i],q))maxerrs[i]=q;}

function ck(ok,m){counter.assertions++;if(!ok)throw Error(m);}
function qck(a,b,m){ck(eq(a,b),m);}
const abs=a=>a[0]<0n?neg(a):a,le=(a,b)=>a[0]*b[1]<=b[0]*a[1],lt=(a,b)=>a[0]*b[1]<b[0]*a[1],sgn=a=>a[0]===0n?0:a[0]>0n?1:-1;
const tr=A=>A[0].map((_,i)=>A.map(r=>r[i])),mv=(A,x)=>A.map(r=>dot(r,x)),mm=(A,B)=>A.map(r=>tr(B).map(s=>dot(r,s)));
function rref(A,n){A=A.map(r=>r.slice());let piv=[],r=0;for(let j=0;j<n&&r<A.length;j++){let k=r;while(k<A.length&&!A[k][j][0])k++;if(k===A.length)continue;[A[r],A[k]]=[A[k],A[r]];let t=A[r][j];A[r]=A[r].map(x=>div(x,t));for(let i=0;i<A.length;i++)if(i!==r&&A[i][j][0])A[i]=minus(A[i],scale(A[r],A[i][j]));piv.push(j);r++;}return {A,piv};}
function solve(A,b){let n=A.length,R=rref(A.map((r,i)=>cat(r,[b[i]])),n);ck(R.piv.length===n,"invertible actual interpolation");return R.A.map(r=>r[n]);}
function inv(A){let n=A.length,R=rref(A.map((r,i)=>cat(r,unit(n,i))),n);ck(R.piv.length===n,"invertible homogeneous frame");return R.A.map(r=>r.slice(n));}
function rank(A,n){return rref(A,n).piv.length;}
function det(A){A=A.map(r=>r.slice());let d=O,n=A.length;for(let j=0;j<n;j++){let k=j;while(k<n&&!A[k][j][0])k++;if(k===n)return Z;if(k!==j){[A[j],A[k]]=[A[k],A[j]];d=neg(d);}let t=A[j][j];d=mul(d,t);for(let i=j+1;i<n;i++)if(A[i][j][0]){let s=div(A[i][j],t);for(let l=j;l<n;l++)A[i][l]=sub(A[i][l],mul(s,A[j][l]));}}return d;}
function combos(xs,k){let out=[];function rec(i,a){if(a.length===k){out.push(a.slice());return;}for(let j=i;j<=xs.length-(k-a.length);j++){a.push(xs[j]);rec(j+1,a);a.pop();}}rec(0,[]);return out;}
const B=p=>[O,p[0],p[1],sq(p[1])],A=p=>cat(B(p),[sq(p[0])]),G=p=>cat([O],cat(p,[norm(p)])),circ=t=>[div(sub(O,sq(t)),add(O,sq(t))),div(mul(T,t),add(O,sq(t)))];
function fit(P){return cat(solve(P.map(B),P.map(p=>neg(sq(p[0])))),[O]);}
function ellipseOK(q){let C=q[3];if(C[0]<=0n)return false;let h=neg(div(q[1],T)),k=neg(div(q[2],mul(T,C))),r=sub(add(sq(h),mul(C,sq(k))),q[0]);return r[0]>0n&&le(r,sq(sub(F(4),abs(h))))&&le(div(r,C),sq(sub(F(4),abs(k))));}
function sfit(P){let q=solve(P.map(p=>cat([O],p)),P.map(p=>neg(norm(p)))),c=scale(q.slice(1),neg(F(1,2))),r2=sub(norm(c),q[0]);ck(r2[0]>0n,"actual fitted positive sphere radius");return{c,r2};}

let counter={assertions:0,actualAnchorFiveChecks:0,strictAnchorProbeFiveChecks:0,actualAdmissibleQuads:0,actualStrictFiveRestrictionSigns:0,ignoredExtraBoundaryLabels:0,positiveFrames:0,actualPositiveHomogeneousDenominators:0,firstStrictOrders:0,firstSourceTies:0,secondStrictOrders:0,secondSourceTies:0,tiedTargetSplits:0,tieSandwichChecks:0,strictInwardIncrementChecks:0};
let seed=521;function rn(){seed=(1664525*seed+1013904223)>>>0;return Number(seed%199)-99;}
let ts=[F(-5),F(-3),F(-2),F(-5,4),F(-2,3),F(-1,3),F(-1,7),Z,F(1,8),F(2,5),F(3,4),F(1),F(3,2),F(2),F(5)],base=[];
for(let t of ts){let p=circ(t),trial=base.concat([p]),r=Math.min(4,trial.length);if(combos(trial,r).every(S=>rank(S.map(B),4)===r))base=trial;if(base.length===7)break;}
ck(base.length===7,"seven distinct role points");
function conicNear(q,p,eps){
 let grad=[add(mul(T,p[0]),q[1]),add(mul(T,mul(q[3],p[1])),q[2])],
      dir=[add(neg(grad[1]),eps),grad[0]],tau=neg(div(dot(grad,dir),add(sq(dir[0]),mul(q[3],sq(dir[1])))));
 return plus(p,scale(dir,tau));
}
let P,p0;
for(let trial=0;trial<30;trial++){
 let temp=base.slice(0,6).map(p=>plus(p,[F(rn(),10000000),F(rn(),10000000)])),p=plus(base[6],[F(rn(),10000000),F(rn(),10000000)]);
 if(combos(temp.concat([p]),5).every(S=>det(S.map(A))[0]!==0n)){P=temp;p0=p;break;}
}
ck(!!P,"six actual generic anchors and strict seventh role point");
let idsA=P.map((_,i)=>i),basis=idsA.slice(0,5),probe=[P.length];P.push(p0);
for(let I of [[0,1,2],[0,1,5]]){
 let q=fit(I.map(i=>P[i]).concat([p0]));ck(ellipseOK(q),"actual tied ellipse genuine");
 let p=conicNear(q,p0,F(1,1000000000));qck(dot(q,A(p)),Z,"actual nongeneric tied probe coelliptic");ck(!P.some(w=>eq(w[0],p[0])&&eq(w[1],p[1])),"actual distinct tied label");probe.push(P.length);P.push(p);
}
for(let I of combos(idsA,5)){ck(det(I.map(i=>A(P[i])))[0]!==0n,"actual anchor generic");counter.actualAnchorFiveChecks++;}
for(let I of combos(idsA,4))for(let p of probe){ck(det(I.concat([p]).map(i=>A(P[i])))[0]!==0n,"strict all four-anchor/probe five rows");counter.strictAnchorProbeFiveChecks++;}
let X=P.map(([x,y])=>[x,y,mul(F(1,10n**40n),sq(y))]),e0,quads=combos(idsA,4);
for(let I of combos(idsA,3))for(let p of probe)quads.push(I.concat([p]));
// Fit only the actual mixed-role quartet spheres. Off-boundary signs on each strict fifth suffice.
for(let I of quads){
 let q=fit(I.map(i=>P[i]));ck(ellipseOK(q),"actual mixed role true ellipse");
 let s=sfit(I.map(i=>X[i])),e=sgn(div(det(I.map(i=>cat([O],X[i]))),det(I.map(i=>B(P[i])))));
 if(e0===undefined)e0=e;else ck(e===e0,"actual strict restriction orientation");
 for(let i=0;i<P.length;i++){
  let qv=dot(q,A(P[i])),sv=sub(norm(minus(X[i],s.c)),s.r2);
  if(I.includes(i)){qck(qv,Z,"real ellipse boundary");qck(sv,Z,"true ordinary sphere boundary");}
  else if(qv[0]!==0n){ck(sgn(qv)===sgn(sv),"strict fifth true sphere sign");counter.actualStrictFiveRestrictionSigns++;}
  else counter.ignoredExtraBoundaryLabels++;
 }
 counter.actualAdmissibleQuads++;
}
let Am=tr(basis.map(i=>A(P[i]))),Hm=tr(basis.map(i=>G(X[i]))),Ai=inv(Am),Hi=inv(Hm),
 alpha=mv(Ai,A(P[5])),beta=mv(Hi,G(X[5])),D=alpha.map((x,i)=>unit(5,i).map(y=>mul(y,div(beta[i],x))));
for(let i=0;i<5;i++)ck(sgn(alpha[i])===sgn(beta[i])&&alpha[i][0]!==0n,"actual positive frame ratios");
let Mi=inv(mm(Hm,mm(D,Ai))),U=P.map(p=>mv(Ai,A(p))),Zs=X.map(x=>mv(Mi,G(x))),V=Zs.map(x=>mv(Ai,x));
for(let i=0;i<5;i++)qck(V[5][i],alpha[i],"sixth normalized homogeneous coordinate");counter.positiveFrames++;
function ratio(v,i,j){return div(div(v[i],v[j]),div(alpha[i],alpha[j]));}
for(let p of probe){ck(Zs[p][0][0]>0n,"actual positive first dehom denominator");counter.actualPositiveHomogeneousDenominators++;
 for(let i=0;i<5;i++)ck(sgn(U[p][i])===sgn(V[p][i])&&sgn(U[p][i])===sgn(U[probe[0]][i]),"probe coordinate signs fixed");
 for(let i=0;i<4;i++)ck(sgn(sub(ratio(U[p],i,4),O))===sgn(sub(ratio(V[p],i,4),O)),"comparison to sixth sign");
}
for(let [p,q] of combos(probe,2)){
 for(let [i,j] of combos([0,1,2,3,4],2)){
  let a=abs(div(U[p][i],U[p][j])),b=abs(div(U[q][i],U[q][j])),c=abs(div(V[p][i],V[p][j])),d=abs(div(V[q][i],V[q][j])),sig=sgn(sub(a,b)),act=sgn(sub(c,d));
  if(sig===0){counter.firstSourceTies++;if(act!==0)counter.tiedTargetSplits++;}
  else {ck(sig===act,"strict first order despite nongeneric probes");counter.firstStrictOrders++;}
 }
 for(let [i,j] of combos([0,1,2,3],2)){
  let a=abs(div(sub(ratio(U[p],i,4),O),sub(ratio(U[p],j,4),O))),b=abs(div(sub(ratio(U[q],i,4),O),sub(ratio(U[q],j,4),O))),c=abs(div(sub(ratio(V[p],i,4),O),sub(ratio(V[p],j,4),O))),d=abs(div(sub(ratio(V[q],i,4),O),sub(ratio(V[q],j,4),O))),sig=sgn(sub(a,b)),act=sgn(sub(c,d));
  if(sig===0){counter.secondSourceTies++;if(act!==0)counter.tiedTargetSplits++;}
  else {ck(sig===act,"strict second order despite nongeneric probes");counter.secondStrictOrders++;}
 }
}
ck(counter.firstSourceTies>0&&counter.secondSourceTies>0,"both genuine nongeneric source tie types exercised");
let pairs=[];for(let i=-10;i<=10;i++)for(let j=-1;j<=1;j++)pairs.push([F(i,10),add(F(i,2),F(j,100))]);
function step(a){let S=pairs.filter(([s])=>le(s,a));return S.reduce((m,p)=>lt(m,p[1])?p[1]:m,S[0][1]);}
for(let [s,t] of pairs.slice(3,-3)){
 let eta=F(1,20);ck(le(step(sub(s,eta)),t)&&le(t,step(add(s,eta))),"heterogeneous tied outputs strict step sandwich");counter.tieSandwichChecks++;
}
for(let i=-8;i<6;i++)for(let j=-8;j<7;j++){
 let a1=F(i,10),a2=F(i+3,10),b1=F(j,10),b2=F(j+2,10);
 ck(le(sub(step(b2),step(b1)),sub(step(a2),step(a1))),"longer strict increment bound");counter.strictInwardIncrementChecks++;
}
console.log(JSON.stringify(counter,null,2));
