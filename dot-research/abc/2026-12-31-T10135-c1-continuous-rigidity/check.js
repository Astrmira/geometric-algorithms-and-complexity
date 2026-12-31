"use strict";
const gcd=(a,b)=>{if(a<0n)a=-a;if(b<0n)b=-b;while(b){let t=a%b;a=b;b=t;}return a||1n;};
function F(n,d=1n){n=BigInt(n);d=BigInt(d);if(!d)throw Error("zero denominator");if(d<0n){n=-n;d=-d;}let g=gcd(n,d);return [n/g,d/g];}
const Z=F(0),O=F(1),T=F(2),add=(a,b)=>F(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>F(-a[0],a[1]),sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>F(a[0]*b[0],a[1]*b[1]),div=(a,b)=>F(a[0]*b[1],a[1]*b[0]),sq=a=>mul(a,a),eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];
const zeros=n=>Array.from({length:n},()=>Z),unit=(n,i)=>Array.from({length:n},(_,j)=>j===i?O:Z),dot=(a,b)=>a.reduce((s,x,i)=>add(s,mul(x,b[i])),Z),norm=a=>dot(a,a),plus=(a,b)=>a.map((x,i)=>add(x,b[i])),minus=(a,b)=>a.map((x,i)=>sub(x,b[i])),scale=(a,t)=>a.map(x=>mul(x,t)),cat=(a,b)=>a.concat(b),pow=(a,n)=>F(a[0]**BigInt(n),a[1]**BigInt(n));

let counter={assertions:0,segregationBanks:0,segregationInteriorPoints:0,skewThirdSegmentDefects:0,conePlaneBanks:0,planeIntersections:0,projectiveSimplexBanks:0,positiveBarycentricPoints:0,edgeRatioIdentities:0,nonunitPowerTriangleDefects:0};
function ck(ok,m){counter.assertions++;if(!ok)throw Error(m);}
function qck(a,b,m){ck(eq(a,b),m);}
function vck(a,b,m){for(let i=0;i<a.length;i++)qck(a[i],b[i],m+"["+i+"]");}
const abs=a=>a[0]<0n?neg(a):a,le=(a,b)=>a[0]*b[1]<=b[0]*a[1];
function rank(rows,n){let A=rows.map(r=>r.slice()),r=0;for(let j=0;j<n&&r<A.length;j++){let k=r;while(k<A.length&&!A[k][j][0])k++;if(k===A.length)continue;[A[r],A[k]]=[A[k],A[r]];let t=A[r][j];for(let i=j;i<n;i++)A[r][i]=div(A[r][i],t);for(let i=r+1;i<A.length;i++)if(A[i][j][0]){let t0=A[i][j];for(let l=j;l<n;l++)A[i][l]=sub(A[i][l],mul(t0,A[r][l]));}r++;}return r;}
function normL(x){let s=x.reduce(add,Z);return scale(x,div(O,s));}
function defect(z,k){return sub(mul(z[0],z[3]),mul(k,mul(z[1],z[2])));}
let us=[F(1,9),F(1,3),F(3,4),O,F(5,3),F(7),F(11)],ks=[F(1,7),F(1,2),O,F(7,3),F(5)];
function seg(U,V,k){return normL([O,U,V,mul(k,mul(U,V))]);}
for(let k of ks){
 for(let U of us)for(let V of us){
  let z=seg(U,V,k);qck(defect(z,k),Z,"positive skew-grid Segre patch");ck(z.every(a=>a[0]>0n),"strict interior 4 coords");
  qck(div(z[1],z[0]),U,"bottom edge ratio");qck(div(z[2],z[0]),V,"left edge ratio");
  qck(div(z[3],z[2]),mul(k,U),"top edge ratio");qck(div(z[3],z[1]),mul(k,V),"right edge ratio");
  // Verify actual vertical and horizontal interpolation coefficients on opposite edge pairs.
  let bottom=normL([O,U,Z,Z]),top=normL([Z,Z,O,mul(k,U)]),left=normL([O,Z,V,Z]),right=normL([Z,O,Z,mul(k,V)]);
  let t=add(z[2],z[3]),s=add(z[1],z[3]);
  vck(z,plus(scale(bottom,sub(O,t)),scale(top,t)),"preserved vertical segment");vck(z,plus(scale(left,sub(O,s)),scale(right,s)),"preserved horizontal segment");counter.segregationInteriorPoints++;
 }
 for(let i=0;i<us.length;i++)for(let j=i+1;j<us.length;j++)for(let v of [F(1,3),F(3,5),F(1,2)]){
  let a=seg(us[i],us[i+1<us.length?i+1:i],k),b=seg(us[j],mul(T,us[j]),k);
  if(eq(div(a[2],a[0]),div(b[2],b[0])))continue;
  let z=plus(scale(a,v),scale(b,sub(O,v))),u1=div(a[1],a[0]),u2=div(b[1],b[0]),v1=div(a[2],a[0]),v2=div(b[2],b[0]);
  let ex=mul(mul(k,mul(v,sub(O,v))),mul(mul(a[0],b[0]),mul(sub(u1,u2),sub(v1,v2))));
  qck(defect(z,k),ex,"exact forbidden third-pencil chord defect");ck(ex[0]!==0n,"third pencil can't stay on skew Segre quadric");counter.skewThirdSegmentDefects++;
 }counter.segregationBanks++;
}
// Explicit open-cone plane intersections, with two cone directions in each.
// cone around e0: positive first coordinate and sum |transverse| < first/2.
function inCone(v){let s=v.slice(1).reduce((a,b)=>add(a,abs(b)),Z);return v[0][0]>0n&&le(mul(F(3),s),v[0]);}
for(let w of [[O,Z,Z,Z],[Z,O,Z,Z],[Z,Z,O,Z],[Z,Z,Z,O],[F(1),F(-2),F(3),F(-4)]]){
 for(let i=1;i<4;i++)for(let j=i+1;j<4;j++){
  let v1=plus(unit(4,0),scale(unit(4,i),F(1,10))),v2=plus(unit(4,0),scale(unit(4,j),F(1,12)));
  if(rank([w,v1,v2],4)!==3)continue;
  let eps=F(1,1000),u1=plus(v1,scale(w,eps)),u2=plus(v2,scale(w,eps));
  ck([v1,v2,u1,u2,plus(v1,u1),plus(v2,u2)].every(inCone),"two planes each contain three admissible cone directions");
  ck(rank([v1,u1],4)===2&&rank([v2,u2],4)===2,"independent two-direction parallelograms");
  ck(rank([v1,u1,v2,u2],4)===3,"two source planes sum dimension3");counter.conePlaneBanks++;counter.planeIntersections++;
 }
}
// Positive simplex projective frame normalization and ratio equations.
for(let n=2;n<=6;n++){
 let beta=normL(Array.from({length:n+1},(_,i)=>F((i+1)*(i+2),i+3)));
 let P=Array.from({length:n+1},(_,i)=>i===n?zeros(n):unit(n,i));
 let Q=P.map((v,i)=>plus(scale(v,F(2)),Array.from({length:n},(_,j)=>F(j+1,7))));
 ck(rank(P.map(v=>cat(v,[O])),n+1)===n+1&&rank(Q.map(v=>cat(v,[O])),n+1)===n+1,"source/target simplex frame affine independent");
 let image=(x)=>Q.reduce((v,q,i)=>plus(v,scale(q,div(mul(beta[i],x[i]),dot(beta,x)))),zeros(n));
 let source=(x)=>P.reduce((v,p,i)=>plus(v,scale(p,x[i])),zeros(n));
 let star=Array.from({length:n+1},()=>F(1,n+1)),targetStar=Q.reduce((v,q,i)=>plus(v,scale(q,beta[i])),zeros(n));
 vck(image(star),targetStar,"projective frame sends barycenter to its positive specified image");
 for(let bank=0;bank<20;bank++){
  let x=normL(Array.from({length:n+1},(_,i)=>F(1+(i*3+bank)%9,2+i))),y=x.map((v,i)=>div(mul(beta[i],v),dot(beta,x)));
  qck(y.reduce(add,Z),O,"positive projective target weights");ck(y.every(a=>a[0]>0n),"interior maps to interior");
  let rev=normL(y.map((v,i)=>div(v,beta[i])));vck(rev,x,"exact inverse positive barycentric weights");
  let mid=source(x),target=image(x);ck(mid.every(a=>a[0]>=0n)&&target.every(a=>a[0]>0n),"actual source and target simplex points");
  for(let power of [1,2,3,4]){
   let g=normL(x.map(a=>pow(a,power)));for(let i=0;i<n+1;i++)for(let j=i+1;j<n+1;j++){
    let r=div(x[i],x[j]);qck(div(g[i],g[j]),pow(r,power),"edge ratio power formula");counter.edgeRatioIdentities++;
   }
   for(let i=0;i<n-1;i++){let r=div(x[i],x[i+1]),s=div(x[i+1],x[i+2]);qck(pow(mul(r,s),power),mul(pow(r,power),pow(s,power)),"multiplicative ratio identity");counter.edgeRatioIdentities++;}
  }counter.positiveBarycentricPoints++;
 }
 for(let k=2;k<=9;k++){
  let a=[F(1,2),F(1,2),Z],b=[F(1,2),Z,F(1,2)],mid=scale(plus(a,b),F(1,2)),g=x=>normL(x.map(v=>pow(v,k)));
  vck(g(a),a,"edge midpoint fixed");vck(g(b),b,"other edge midpoint fixed");ck(!eq(g(mid)[0],F(1,2)),"nonunit power violates true triangular segment");counter.nonunitPowerTriangleDefects++;
 }
 counter.projectiveSimplexBanks++;
}
console.log(JSON.stringify(counter,null,2));
