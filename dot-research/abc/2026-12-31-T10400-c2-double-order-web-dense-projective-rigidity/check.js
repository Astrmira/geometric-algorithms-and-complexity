"use strict";
const gcd=(a,b)=>{if(a<0n)a=-a;if(b<0n)b=-b;while(b){let t=a%b;a=b;b=t;}return a||1n;};
function F(n,d=1n){n=BigInt(n);d=BigInt(d);if(!d)throw Error("zero denominator");if(d<0n){n=-n;d=-d;}let g=gcd(n,d);return [n/g,d/g];}
const Z=F(0),O=F(1),T=F(2),add=(a,b)=>F(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>F(-a[0],a[1]),sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>F(a[0]*b[0],a[1]*b[1]),div=(a,b)=>F(a[0]*b[1],a[1]*b[0]),sq=a=>mul(a,a),eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];
const zeros=n=>Array.from({length:n},()=>Z),unit=(n,i)=>Array.from({length:n},(_,j)=>j===i?O:Z),dot=(a,b)=>a.reduce((s,x,i)=>add(s,mul(x,b[i])),Z),norm=a=>dot(a,a),plus=(a,b)=>a.map((x,i)=>add(x,b[i])),minus=(a,b)=>a.map((x,i)=>sub(x,b[i])),scale=(a,t)=>a.map(x=>mul(x,t)),cat=(a,b)=>a.concat(b),pow=(a,n)=>F(a[0]**BigInt(n),a[1]**BigInt(n));




let maxerrs=[Z,Z,Z,Z];function errRatio(i,e,t){let q=div(abs(e),sq(t)); if(lt(maxerrs[i],q))maxerrs[i]=q;}

let counter={assertions:0,actualSevenRoleBanks:0,baselineFourIndependence:0,actualGenericFiveSets:0,actualMixedQuads:0,actualStrictOffSigns:0,positiveFrames:0,anchorRatioSignChecks:0,sourceGradientPairs:0,sourceNonzeroGradients:0,firstRatioOrderChecks:0,secondRatioOrderChecks:0,secondCoordinateSignChecks:0,oppositeSignRatioCoordinates:0,scalarWarpBanks:0,exactWarpOrderViolations:0};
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
let seed=903;function rn(){seed=(1664525*seed+1013904223)>>>0;return Number(seed%199)-99;}
let ts=[F(-5),F(-3),F(-2),F(-5,4),F(-2,3),F(-1,3),F(-1,7),Z,F(1,8),F(2,5),F(3,4),F(1),F(3,2),F(2),F(5)],baseline=[];
for(let t of ts){let p=circ(t),trial=baseline.concat([p]),r=Math.min(4,trial.length);if(combos(trial,r).every(S=>rank(S.map(B),4)===r))baseline=trial;if(baseline.length===7)break;}
ck(baseline.length===7,"seven genuine distinct ellipse role points");
for(let I of combos(baseline,4)){ck(det(I.map(B))[0]!==0n,"every mixed baseline source B independent");counter.baselineFourIndependence++;}
for(let bank=0;bank<3;bank++){
 let base=baseline.slice(bank).concat(baseline.slice(0,bank)),P;
 for(let trial=0;trial<40;trial++){
  let temp=base.slice(0,6).map(p=>plus(p,[F(rn(),10000000),F(rn(),10000000)]));
  let p0=plus(base[6],[F(rn(),10000000),F(rn(),10000000)]);for(let j=0;j<5;j++)temp.push(plus(p0,[F(rn(),1000000000000),F(rn(),1000000000000)]));
  if(combos(temp,5).every(S=>det(S.map(A))[0]!==0n)){P=temp;break;}
 }
 ck(!!P,"generic actual seven-role stock");let ids=P.map((_,i)=>i),anchors=ids.slice(0,6),probe=ids.slice(6),basis=anchors.slice(0,5);
 for(let I of combos(ids,5)){ck(det(I.map(i=>A(P[i])))[0]!==0n,"actual source five determinant generic");counter.actualGenericFiveSets++;}
 const X=P.map(([x,y])=>[x,y,mul(F(bank+1,10n**32n),sq(y))]);
 let e0,quads=combos(anchors,4);for(let I of combos(anchors,3))for(let p of probe)quads.push(I.concat([p]));
 for(let I of quads){
  let q=fit(I.map(i=>P[i]));ck(ellipseOK(q),"actual mixed four-role genuine compact ellipse");
  let s=sfit(I.map(i=>X[i])),e=sgn(div(det(I.map(i=>cat([O],X[i]))),det(I.map(i=>B(P[i])))));if(e0===undefined)e0=e;else ck(e===e0,"actual common orientation");
  for(let i of ids){let qv=dot(q,A(P[i])),sv=sub(norm(minus(X[i],s.c)),s.r2);
   if(I.includes(i)){qck(qv,Z,"actual source boundary");qck(sv,Z,"actual ordinary sphere boundary");}
   else{ck(sgn(qv)!==0&&sgn(qv)===sgn(sv),"all actual strict off-membership signs");counter.actualStrictOffSigns++;}
  }
  counter.actualMixedQuads++;
 }
 let Am=tr(basis.map(i=>A(P[i]))),Hm=tr(basis.map(i=>G(X[i]))),Ai=inv(Am),Hi=inv(Hm),
  alpha=mv(Ai,A(P[5])),beta=mv(Hi,G(X[5])),D=alpha.map((x,i)=>unit(5,i).map(y=>mul(y,div(beta[i],x))));
 for(let i=0;i<5;i++)ck(sgn(alpha[i])===sgn(beta[i])&&alpha[i][0]!==0n,"positive actual sixth anchor calibration");
 let M=mm(Hm,mm(D,Ai)),Mi=inv(M),U=P.map(p=>mv(Ai,A(p))),V=X.map(x=>mv(Ai,mv(Mi,G(x))));
 for(let i=0;i<5;i++)qck(V[5][i],alpha[i],"actual sixth frame ray exactly normalized");
 counter.positiveFrames++;
 function signedRat(v,i,j){return div(div(v[i],v[j]),div(alpha[i],alpha[j]));}
 for(let p of probe){
  for(let i=0;i<5;i++)ck(sgn(U[p][i])===sgn(V[p][i])&&sgn(U[p][i])===sgn(U[probe[0]][i]),"all actual probe chamber coordinate signs align");
  for(let i=0;i<4;i++){let r=signedRat(U[p],i,4),s=signedRat(V[p],i,4);ck(sgn(r)===sgn(s),"actual signed ratios same sign");if(r[0]<0n)counter.oppositeSignRatioCoordinates++;
   ck(sgn(sub(r,O))===sgn(sub(s,O))&&sgn(sub(r,O))!==0,"sixth-anchor comparison to one exact");counter.secondCoordinateSignChecks++;
  }
  counter.anchorRatioSignChecks+=5;
  let [x,y]=P[p],ux=mv(Ai,[Z,O,Z,Z,mul(T,x)]),uy=mv(Ai,[Z,Z,O,mul(T,y),Z]),gr=[];
  for(let i=0;i<4;i++){let grad=[sub(div(ux[i],U[p][i]),div(ux[4],U[p][4])),sub(div(uy[i],U[p][i]),div(uy[4],U[p][4]))];ck(grad.some(z=>z[0]!==0n),"source log ratio gradient nonzero");gr.push(grad);counter.sourceNonzeroGradients++;}
  let cover=new Set();for(let [i,j] of combos([0,1,2,3],2))if(det([gr[i],gr[j]])[0]){cover.add(i);cover.add(j);counter.sourceGradientPairs++;}
  ck(cover.size===4,"independent source ratio pairs cover every coordinate");
 }
 for(let [p,q] of combos(probe,2)){
  for(let [i,j] of combos([0,1,2,3,4],2)){
   let a=abs(div(U[p][i],U[p][j])),b=abs(div(U[q][i],U[q][j])),c=abs(div(V[p][i],V[p][j])),d=abs(div(V[q][i],V[q][j]));
   ck(sgn(sub(a,b))!==0&&sgn(sub(a,b))===sgn(sub(c,d)),"first exact ratio order");
   counter.firstRatioOrderChecks++;
  }
  for(let [i,j] of combos([0,1,2,3],2)){
   let a=abs(div(sub(signedRat(U[p],i,4),O),sub(signedRat(U[p],j,4),O))),b=abs(div(sub(signedRat(U[q],i,4),O),sub(signedRat(U[q],j,4),O))),c=abs(div(sub(signedRat(V[p],i,4),O),sub(signedRat(V[p],j,4),O))),d=abs(div(sub(signedRat(V[q],i,4),O),sub(signedRat(V[q],j,4),O)));
   ck(sgn(sub(a,b))!==0&&sgn(sub(a,b))===sgn(sub(c,d)),"second exact ratio-away-from-sixth order");
   counter.secondRatioOrderChecks++;
  }
 }
 counter.actualSevenRoleBanks++;
}
// Finite scalar counterbanks to nonidentity log-slope/offset; order of first ratios is retained.
for(let sign of [1,-1])for(let exponent of [2,4,8])for(let K of [O,T]){
 let grid=[F(21,20),F(11,10),F(6,5),F(13,10),F(3,2),F(9,5),F(2),F(5,2),F(3)],P=[];
 for(let x of grid)for(let y of grid){
  let X=mul(K,pow(x,exponent)),Y=mul(K,pow(y,exponent)),
   s=abs(div(sub(mul(F(sign),x),O),sub(mul(F(sign),y),O))),
   t=abs(div(sub(mul(F(sign),X),O),sub(mul(F(sign),Y),O)));
  P.push({first:div(x,y),firstWarp:div(X,Y),s,t});
 }
 let violations=0;
 for(let [p,q] of combos(P,2)){
  if(sgn(sub(p.first,q.first))!==sgn(sub(p.firstWarp,q.firstWarp))&&sgn(sub(p.first,q.first))!==0)throw Error("first exact web should order power ratios");
  if(sgn(sub(p.s,q.s))*sgn(sub(p.t,q.t))<0)violations++;
 }
 ck(violations>0,"nonidentity scalar warp violates second exact order on finite test bank");counter.exactWarpOrderViolations+=violations;counter.scalarWarpBanks++;
}
// Rational root-slope examples (small slope) use source fourth powers and target first powers.
for(let sign of [1,-1]){
 let P=[];for(let x of Array.from({length:14},(_,j)=>F(21+j*2,20)))for(let y of Array.from({length:14},(_,j)=>F(21+j*2,20))){
  let s=abs(div(sub(mul(F(sign),pow(x,4)),O),sub(mul(F(sign),pow(y,4)),O))),t=abs(div(sub(mul(F(sign),x),O),sub(mul(F(sign),y),O)));P.push([s,t]);
 }
 let violations=0;for(let [p,q] of combos(P,2))if(sgn(sub(p[0],q[0]))*sgn(sub(p[1],q[1]))<0)violations++;
 ck(violations>0,"rational root warp violates second order");counter.exactWarpOrderViolations+=violations;counter.scalarWarpBanks++;
}
console.log(JSON.stringify(counter,null,2));
