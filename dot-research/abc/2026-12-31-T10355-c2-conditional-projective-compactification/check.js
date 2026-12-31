"use strict";
const gcd=(a,b)=>{if(a<0n)a=-a;if(b<0n)b=-b;while(b){let t=a%b;a=b;b=t;}return a||1n;};
function F(n,d=1n){n=BigInt(n);d=BigInt(d);if(!d)throw Error("zero denominator");if(d<0n){n=-n;d=-d;}let g=gcd(n,d);return [n/g,d/g];}
const Z=F(0),O=F(1),T=F(2),add=(a,b)=>F(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>F(-a[0],a[1]),sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>F(a[0]*b[0],a[1]*b[1]),div=(a,b)=>F(a[0]*b[1],a[1]*b[0]),sq=a=>mul(a,a),eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];
const zeros=n=>Array.from({length:n},()=>Z),unit=(n,i)=>Array.from({length:n},(_,j)=>j===i?O:Z),dot=(a,b)=>a.reduce((s,x,i)=>add(s,mul(x,b[i])),Z),norm=a=>dot(a,a),plus=(a,b)=>a.map((x,i)=>add(x,b[i])),minus=(a,b)=>a.map((x,i)=>sub(x,b[i])),scale=(a,t)=>a.map(x=>mul(x,t)),cat=(a,b)=>a.concat(b),pow=(a,n)=>F(a[0]**BigInt(n),a[1]**BigInt(n));




let maxerrs=[Z,Z,Z,Z];function errRatio(i,e,t){let q=div(abs(e),sq(t)); if(lt(maxerrs[i],q))maxerrs[i]=q;}

let counter={assertions:0,independentMonomials:0,quadraticKernelRepeats:0,rankFourBanks:0,rankThreeLineBanks:0,rankThreeCircleBanks:0,exactPullbackChecks:0,oneAxisKernelChecks:0,trueLinePoints:0,trueCirclePoints:0,exactProjectiveParameterChecks:0,nullDenominatorChecks:0,exactOneDimensionalDistances:0,rankOneConstantBanks:0};
function ck(ok,m){counter.assertions++;if(!ok)throw Error(m);}
function qck(a,b,m){ck(eq(a,b),m);}
const abs=a=>a[0]<0n?neg(a):a,le=(a,b)=>a[0]*b[1]<=b[0]*a[1],lt=(a,b)=>a[0]*b[1]<b[0]*a[1];
const tr=A=>A[0].map((_,i)=>A.map(r=>r[i])),mv=(A,x)=>A.map(r=>dot(r,x)),mm=(A,B)=>A.map(r=>tr(B).map(s=>dot(r,s)));
function rank(A,n){let R=A.map(row=>row.slice()),r=0;for(let j=0;j<n&&r<R.length;j++){let k=r;while(k<R.length&&!R[k][j][0])k++;if(k===R.length)continue;[R[r],R[k]]=[R[k],R[r]];let v=R[r][j];R[r]=R[r].map(x=>div(x,v));for(let i=r+1;i<R.length;i++)if(R[i][j][0])R[i]=minus(R[i],scale(R[r],R[i][j]));r++;}return r;}
const Q5=z=>sub(mul(z[0],z[4]),norm(z.slice(1,4))),Q3=z=>sub(mul(z[0],z[2]),sq(z[1])),V1=x=>[O,x,sq(x)],phi=([x,y])=>[O,x,y,sq(x),sq(y)],G=x=>cat([O],cat(x,[norm(x)]));
let exps=[[0,0],[1,0],[0,1],[2,0],[0,2]],groups={};for(let i=0;i<5;i++)for(let j=i;j<5;j++){let e=exps[i].map((x,k)=>x+exps[j][k]).join(",");(groups[e]??=[]).push([i,j]);}
ck(Object.keys(groups).length===13,"all independent source monomial coefficients");counter.independentMonomials=Object.keys(groups).length;
let repeated=Object.entries(groups).filter(([e,v])=>v.length>1);ck(repeated.length===2&&groups["2,0"].length===2&&groups["0,2"].length===2,"exact two quadratic relations only");counter.quadraticKernelRepeats=repeated.length;
const testZ=Array.from({length:20},(_,i)=>[F(i+1,11),F(i-2,7),F(3-i,5),F(i+5,13),F(9-i,17)]);
for(let a of [O,F(3,2),F(5)])for(let b of [F(1,3),F(2)]){
 let M=[[O,Z,Z,Z,Z],[Z,a,Z,Z,Z],[Z,Z,b,Z,Z],[Z,Z,Z,Z,Z],[Z,Z,Z,sq(a),sq(b)]];
 ck(rank(M,5)===4,"positive two-axis rank4 physical embedding");
 for(let z of testZ){qck(Q5(mv(M,z)),add(mul(sq(a),sub(mul(z[0],z[3]),sq(z[1]))),mul(sq(b),sub(mul(z[0],z[4]),sq(z[2])))),"exact positive two-axis pencil");counter.exactPullbackChecks++;}
 counter.rankFourBanks++;
}
let configs=[[F(2),F(1,3),F(1,5),O],[F(1),F(2),Z,F(3)],[F(-2),F(1,7),F(1,3),F(5,2)],[F(3),F(-1),F(1,4),F(2)]];
const lineOrigin=[Z,O,Z],e=[O,Z,Z],AL=[[O,Z,Z],...[0,1,2].map(i=>[lineOrigin[i],e[i],Z]),[norm(lineOrigin),mul(T,dot(lineOrigin,e)),O]],inversion=[[Z,Z,Z,Z,O],[Z,O,Z,Z,Z],[Z,Z,O,Z,Z],[Z,Z,Z,O,Z],[O,Z,Z,Z,Z]];
for(let side of [0,1])for(let sScale of [O,F(3,2)])for(let [a,b,c,d] of configs){
 let det2=sub(mul(a,d),mul(b,c)),B=[[sq(d),mul(T,mul(c,d)),sq(c)],[mul(b,d),add(mul(a,d),mul(b,c)),mul(a,c)],[sq(b),mul(T,mul(a,b)),sq(a)]].map(r=>scale(r,div(O,abs(det2))));
 ck(rank(B,3)===3,"actual conic Möbius-square map invertible");qck(sub(mul(F(4),mul(B[0][0],B[0][2])),sq(B[0][1])),Z,"null dual quadratic denominator");counter.nullDenominatorChecks++;
 let C= side===0?[[O,Z,Z,Z,Z],[Z,sScale,Z,Z,Z],[Z,Z,Z,sq(sScale),Z]]:[[O,Z,Z,Z,Z],[Z,Z,sScale,Z,Z],[Z,Z,Z,Z,sq(sScale)]],
     M=mm(AL,mm(B,C)),Mc=mm(inversion,M);
 ck(rank(M,5)===3&&rank(Mc,5)===3,"actual line/circle physical rank3");
 for(let j of (side===0?[2,4]:[1,3])){ck(M.every(row=>eq(row[j],Z))&&Mc.every(row=>eq(row[j],Z)),"other original axis and square exactly vanish");counter.oneAxisKernelChecks++;}
 for(let z of testZ){let r=mul(sq(sScale),side===0?sub(mul(z[0],z[3]),sq(z[1])):sub(mul(z[0],z[4]),sq(z[2])));qck(Q5(mv(M,z)),r,"one-axis physical line pullback");qck(Q5(mv(Mc,z)),r,"one-axis actual circle pullback after inversion");counter.exactPullbackChecks+=2;}
 let rays=[],rs=[],dens=[],ss=[];
 for(let x of [F(-1,2),Z,F(1,3),F(3,5),F(2)])for(let other of [F(-5),F(3,2)]){
  let s=mul(sScale,x),den=add(mul(c,s),d);if(!den[0])continue;let p=side===0?[x,other]:[other,x],r=div(add(mul(a,s),b),den),m=mv(M,phi(p)),mc=mv(Mc,phi(p)),P=scale(m.slice(1,4),div(O,m[0])),Pc=scale(mc.slice(1,4),div(O,mc[0]));
  qck(P[0],r,"actual fractional line coordinate");qck(P[1],O,"physical line constant second coordinate");qck(P[2],Z,"physical line third coordinate zero");
  qck(div(m[4],m[0]),norm(P),"true physical line lifted sphere feature");
  let inv=scale(P,div(O,norm(P)));for(let k=0;k<3;k++)qck(inv[k],Pc[k],"actual inverted circle coordinate");
  qck(add(sq(Pc[0]),sq(sub(Pc[1],F(1,2)))),F(1,4),"actual circle radius one half");
  qck(Pc[2],Z,"actual circle plane");qck(div(mc[4],mc[0]),norm(Pc),"true physical circle lifted feature");
  qck(m[0],dot(B[0],V1(s)),"true homogeneous denominator");
  counter.trueLinePoints++;counter.trueCirclePoints++;counter.exactProjectiveParameterChecks++;ss.push(s);rs.push(r);dens.push(m[0]);
 }
 for(let i=0;i<ss.length;i++)for(let j=i+1;j<ss.length;j++){qck(sq(sub(rs[i],rs[j])),div(sq(sub(ss[i],ss[j])),mul(dens[i],dens[j])),"exact one-dimensional null-pair distance");counter.exactOneDimensionalDistances++;}
 counter.rankThreeLineBanks++;counter.rankThreeCircleBanks++;
}
for(let P of [[Z,Z,Z],[F(2),F(-1),F(3,5)]]){
 let g=G(P),cov=[O,T,F(1,3),Z,F(2,7)],M=g.map(x=>scale(cov,x));ck(rank(M,5)===1,"totally isotropic rank one");
 for(let z of testZ){qck(Q5(mv(M,z)),Z,"zero pencil rank1 actual point");counter.exactPullbackChecks++;}
 counter.rankOneConstantBanks++;
}
console.log(JSON.stringify(counter,null,2));
