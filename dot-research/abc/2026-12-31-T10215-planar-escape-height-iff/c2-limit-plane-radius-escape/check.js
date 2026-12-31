"use strict";
const gcd=(a,b)=>{if(a<0n)a=-a;if(b<0n)b=-b;while(b){let t=a%b;a=b;b=t;}return a||1n;};
function F(n,d=1n){n=BigInt(n);d=BigInt(d);if(!d)throw Error("zero denominator");if(d<0n){n=-n;d=-d;}let g=gcd(n,d);return [n/g,d/g];}
const Z=F(0),O=F(1),T=F(2),add=(a,b)=>F(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>F(-a[0],a[1]),sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>F(a[0]*b[0],a[1]*b[1]),div=(a,b)=>F(a[0]*b[1],a[1]*b[0]),sq=a=>mul(a,a),eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];
const zeros=n=>Array.from({length:n},()=>Z),unit=(n,i)=>Array.from({length:n},(_,j)=>j===i?O:Z),dot=(a,b)=>a.reduce((s,x,i)=>add(s,mul(x,b[i])),Z),norm=a=>dot(a,a),plus=(a,b)=>a.map((x,i)=>add(x,b[i])),minus=(a,b)=>a.map((x,i)=>sub(x,b[i])),scale=(a,t)=>a.map(x=>mul(x,t)),cat=(a,b)=>a.concat(b),pow=(a,n)=>F(a[0]**BigInt(n),a[1]**BigInt(n));


let counter={assertions:0,rationalSphereBanks:0,actualSphericalPoints:0,exactDeterminantRatios:0,oppositeAspectPairs:0,finitePathBanks:0,pathQuads:0,pathOffBoundarySigns:0,actualPathCircumspheres:0,pathOrientationSwaps:0,planarEscapeBanks:0,actualInsideOutsideWitnesses:0,quantitativeSquaredRadiusChecks:0};
function ck(ok,m){counter.assertions++;if(!ok)throw Error(m);}
function qck(a,b,m){ck(eq(a,b),m);}
const abs=a=>a[0]<0n?neg(a):a,le=(a,b)=>a[0]*b[1]<=b[0]*a[1],lt=(a,b)=>a[0]*b[1]<b[0]*a[1],sgn=a=>a[0]===0n?0:a[0]>0n?1:-1;
const tr=A=>A[0].map((_,i)=>A.map(r=>r[i])),mv=(A,x)=>A.map(r=>dot(r,x));
function rref(A,n){A=A.map(r=>r.slice());let piv=[],r=0;for(let j=0;j<n&&r<A.length;j++){let k=r;while(k<A.length&&!A[k][j][0])k++;if(k===A.length)continue;[A[r],A[k]]=[A[k],A[r]];let t=A[r][j];A[r]=A[r].map(x=>div(x,t));for(let i=0;i<A.length;i++)if(i!==r&&A[i][j][0])A[i]=minus(A[i],scale(A[r],A[i][j]));piv.push(j);r++;}return {A,piv};}
function solve(A,b){let n=A.length,R=rref(A.map((r,i)=>cat(r,[b[i]])),n);ck(R.piv.length===n,"invertible calibration evaluation");return R.A.map(r=>r[n]);}
function det(A){A=A.map(r=>r.slice());let d=O,n=A.length;for(let j=0;j<n;j++){let k=j;while(k<n&&!A[k][j][0])k++;if(k===n)return Z;if(k!==j){[A[j],A[k]]=[A[k],A[j]];d=neg(d);}let t=A[j][j];d=mul(d,t);for(let i=j+1;i<n;i++)if(A[i][j][0]){let s=div(A[i][j],t);for(let l=j;l<n;l++)A[i][l]=sub(A[i][l],mul(s,A[j][l]));}}return d;}
const phi=p=>[O,p[0],p[1],sq(p[1]),sq(p[0])],G=p=>cat([O],cat(p,[norm(p)]));
const cardinal=(a,b,d)=>[[mul(a,d),Z],[Z,mul(b,d)],[neg(mul(a,d)),Z],[Z,neg(mul(b,d))]];
function stereo(x,y){let den=add(add(O,sq(x)),sq(y));return [div(mul(T,x),den),div(mul(T,y),den),div(sub(O,add(sq(x),sq(y))),den)];}
const matrices=[[[O,Z],[Z,O]],[[F(2),F(1,2)],[F(1,3),O]],[[F(-1),F(2)],[F(1,5),F(3)]]];
for(let M of matrices)for(let d of [F(1,2),F(1,8),F(1,64),F(1,512),F(1,4096),F(1,32768)]){
 let [vx,vy]=tr(M),gx=norm(vx),gy=norm(vy),b=O,signs=[],detM=det(M);
 for(let a of [F(1,32),F(32)]){
  let P=cardinal(a,b,d),X=P.map(p=>stereo(...mv(M,p)));
  for(let x of X){qck(norm(x),O,"actual rational unit sphere");counter.actualSphericalPoints++;}
  let ds=det(P.map(p=>phi(p).slice(0,4))),dt=det(X.map(x=>cat([O],x))),A=mul(sq(a),gx),B=mul(sq(b),gy),
  leading=div(mul(F(8),mul(detM,sub(A,B))),sq(b)),den=mul(sq(add(O,mul(sq(d),A))),sq(add(O,mul(sq(d),B))));
  qck(abs(ds),mul(F(4),mul(a,mul(pow(b,3),pow(d,4)))),"source determinant cardinal magnitude");
  qck(div(dt,ds),div(leading,den),"exact physical sphere determinant ratio equals limiting factor divided by positive residual");
  qck(mul(div(dt,ds),den),leading,"normal second-order limit coefficient exact");
  ck(sgn(div(dt,ds))===sgn(leading)&&sgn(leading)!==0,"spherical orientation sign");
  counter.exactDeterminantRatios++;signs.push(sgn(div(dt,ds)));
 }
 ck(signs[0]===-signs[1],"aspect endpoints force opposite physical orientation");counter.oppositeAspectPairs++;counter.rationalSphereBanks++;
}
// Independent finite admissible paths using rational perturbations around four role points; no extra boundary label is checked per fitted quad.
let seed=783;function rn(){seed=(1664525*seed+1013904223)>>>0;return Number(seed%199)-99;}
function fit(P){let rows=P.map(p=>phi(p).slice(0,4));return cat(solve(rows,P.map(p=>neg(sq(p[0])))),[O]);}
function ellipseOK(q){let C=q[3];if(C[0]<=0n)return false;let h=neg(div(q[1],T)),k=neg(div(q[2],mul(T,C))),r=sub(add(sq(h),mul(C,sq(k))),q[0]);return r[0]>0n&&le(r,sq(sub(F(4),abs(h))))&&le(div(r,C),sq(sub(F(4),abs(k))));}
for(let bank=0;bank<3;bank++){
 let P=[],groups=[];
 for(let j=0;j<=5;j++){groups.push([]);for(let p0 of cardinal(add(F(1,2),F(j,3)),O,F(1,2))){
  groups[j].push(P.length);P.push(plus(p0,[F(rn(),1000000),F(rn(),1000000)]));
 }}
 let eExpected,eps=F(bank+1,10n**30n),X=P.map(([x,y])=>[x,y,mul(eps,sq(y))]);
 for(let j=0;j<groups.length-1;j++){
  for(let mask=0;mask<16;mask++){
   let I=groups[j].map((id,k)=>(mask>>k)&1?groups[j+1][k]:id),q=fit(I.map(i=>P[i]));ck(ellipseOK(q),"true compact fitted ellipse under each mixed role choice");
   let rows=I.map(i=>cat([O],X[i])),coef=solve(rows,I.map(i=>neg(norm(X[i])))),C=scale(coef.slice(1),neg(F(1,2))),r2=sub(norm(C),coef[0]);ck(r2[0]>0n,"actual positive unique path sphere");
   let es=sgn(div(det(rows),det(I.map(i=>phi(P[i]).slice(0,4)))));ck(es!==0,"nonzero actual orientation");
   if(eExpected===undefined)eExpected=es;else ck(eExpected===es,"persistent finite path orientation");
   for(let i=0;i<P.length;i++){let src=dot(q,phi(P[i])),phys=sub(norm(minus(X[i],C)),r2);
    if(I.includes(i)){qck(src,Z,"true ellipse boundary");qck(phys,Z,"true sphere boundary");}
    else {ck(sgn(src)!==0,"no extra actual boundary label");ck(sgn(phys)===sgn(src),"strict actual off-boundary sign");counter.pathOffBoundarySigns++;}
   }
   counter.pathQuads++;counter.actualPathCircumspheres++;
  }
  for(let k=0;k<4;k++){let mask=(1<<k)-1,mask2=(1<<(k+1))-1,I=groups[j].map((id,t)=>(mask>>t)&1?groups[j+1][t]:id),J=groups[j].map((id,t)=>(mask2>>t)&1?groups[j+1][t]:id);ck(I.filter(id=>J.includes(id)).length===3,"physical label path one replacement");counter.pathOrientationSwaps++;}
 }
 counter.finitePathBanks++;
}
// True planar escape family. Ellipse x²+A y²=a² and near-boundary inside/outside labels.
for(let a of [F(2),F(3),F(5,2)])for(let t of [F(1,8),F(1,32),F(1,128),F(1,512),F(1,2048)]){
 let A=sq(a),c=[Z,Z,div(sub(O,A),mul(T,t))],r2=add(norm(c),A),P=cardinal(a,O,O),L=P.map(([x,y])=>[O,x,y,add(sq(x),sq(y))]);
 ck(det(L)[0]!==0n,"four planar source boundary labels are nonconcyclic");
 let et=mul(F(4),t),F0=Z;
 for(let p of P){
  let Y=cat(p,[Z]),val0=sub(norm(minus(Y,c)),r2);
  if(p[0][0])qck(val0,Z,"x-axis boundary planar power");else qck(val0,sub(O,A),"y-axis boundary planar power");
  for(let side of [-1,1]){
   let z=scale(p,add(O,mul(F(side),sq(t)))),X=cat(z,[mul(t,sq(z[1]))]),q=sub(add(sq(z[0]),mul(A,sq(z[1]))),A),val=sub(norm(minus(X,c)),r2);
   qck(val,add(q,sq(mul(t,sq(z[1])))),"true sphere witness residual");
   ck(sgn(q)===side&&sgn(val)===side,"strict actual near-boundary sign bracket");
   ck(le(norm(minus(X,Y)),sq(et)),"actual image distance within combined modulus");
   counter.actualInsideOutsideWitnesses++;
  }
 }
 let recovered=solve(L,P.map(p=>sub(norm(minus(cat(p,[Z]),c)),r2)));
 qck(recovered[3],O,"physical plane sphere power quadratic coefficient exactly one");
 qck(recovered[0],neg(A),"physical plane sphere power constant");
 ck(le(sq(div(sub(A,O),T)),mul(r2,sq(t))),"quantitative true squared radius at least forced 1/t²");
 ck(le(sq(sub(A,O)),mul(r2,sq(et))),"positive uniform modulus times radius lower");counter.quantitativeSquaredRadiusChecks+=2;counter.planarEscapeBanks++;
}
console.log(JSON.stringify(counter,null,2));
