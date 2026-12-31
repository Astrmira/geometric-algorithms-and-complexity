"use strict";
const gcd=(a,b)=>{if(a<0n)a=-a;if(b<0n)b=-b;while(b){let t=a%b;a=b;b=t;}return a||1n;};
function F(n,d=1n){n=BigInt(n);d=BigInt(d);if(!d)throw Error("zero denominator");if(d<0n){n=-n;d=-d;}let g=gcd(n,d);return [n/g,d/g];}
const Z=F(0),O=F(1),T=F(2),add=(a,b)=>F(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>F(-a[0],a[1]),sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>F(a[0]*b[0],a[1]*b[1]),div=(a,b)=>F(a[0]*b[1],a[1]*b[0]),sq=a=>mul(a,a),eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];
const zeros=n=>Array.from({length:n},()=>Z),unit=(n,i)=>Array.from({length:n},(_,j)=>j===i?O:Z),dot=(a,b)=>a.reduce((s,x,i)=>add(s,mul(x,b[i])),Z),norm=a=>dot(a,a),plus=(a,b)=>a.map((x,i)=>add(x,b[i])),minus=(a,b)=>a.map((x,i)=>sub(x,b[i])),scale=(a,t)=>a.map(x=>mul(x,t)),cat=(a,b)=>a.concat(b),pow=(a,n)=>F(a[0]**BigInt(n),a[1]**BigInt(n));




let maxerrs=[Z,Z,Z,Z];function errRatio(i,e,t){let q=div(abs(e),sq(t)); if(lt(maxerrs[i],q))maxerrs[i]=q;}

let counter={assertions:0,branchBanks:0,constantBranches:0,lineCollapseBranches:0,embeddedRP2Branches:0,maxRankKernelNonsingular:0,projectiveRayControls:0,kernelFiberControls:0,sourceShearEquivalence:0,boundaryPSDIdentities:0,outerBoundaryFullRank:0,constantOrLineRankControls:0,independentRankLociChecks:0};
function ck(ok,m){counter.assertions++;if(!ok)throw Error(m);}
function qck(a,b,m){ck(eq(a,b),m);}
const abs=a=>a[0]<0n?neg(a):a,le=(a,b)=>a[0]*b[1]<=b[0]*a[1],lt=(a,b)=>a[0]*b[1]<b[0]*a[1];
const tr=A=>A[0].map((_,i)=>A.map(r=>r[i])),mv=(A,x)=>A.map(r=>dot(r,x));
function rank(A,n){let R=A.map(r=>r.slice()),r=0;for(let j=0;j<n&&r<R.length;j++){let k=r;while(k<R.length&&!R[k][j][0])k++;if(k===R.length)continue;[R[r],R[k]]=[R[k],R[r]];let v=R[r][j];R[r]=R[r].map(x=>div(x,v));for(let i=r+1;i<R.length;i++)if(R[i][j][0])R[i]=minus(R[i],scale(R[r],R[i][j]));r++;}return r;}
const cmul=(a,b)=>[sub(mul(a[0],b[0]),mul(a[1],b[1])),add(mul(a[0],b[1]),mul(a[1],b[0]))];
const qmul=(a,b)=>{let [w,x,y,z]=a,[W,X,Y,Z]=b;return[
 sub(sub(sub(mul(w,W),mul(x,X)),mul(y,Y)),mul(z,Z)),
 add(add(mul(w,X),mul(x,W)),sub(mul(y,Z),mul(z,Y))),
 add(add(mul(w,Y),mul(y,W)),sub(mul(z,X),mul(x,Z))),
 add(add(mul(w,Z),mul(z,W)),sub(mul(x,Y),mul(y,X)))
];};
let seed=9817;function rn(){seed=(1664525*seed+1013904223)>>>0;return Number(seed%31)-15;}

function J(u){let v=[];for(let i=0;i<u.length;i+=2)v.push(neg(u[i+1]),u[i]);return v;}
const sgn=a=>a[0]===0n?0:(a[0]>0n?1:-1);
function assertV(a,b,m){ck(a.length===b.length,m+" length");for(let i=0;i<a.length;i++)qck(a[i],b[i],m);}
function key(a){return a.map(x=>x.join("/")).join(",");}
function quadratic(q,U,E,M,u,v){return add(add(add(mul(q.a,U),mul(q.c,E)),dot(q.b,M)),add(add(dot(q.D,u),mul(q.G,v)),q.H));}
const l=F(3,4);
function genericQ(s,j){return {a:F(j+3),c:F(j+4),b:Array.from({length:s},(_,i)=>F((i*3+j*7)%11-5,7)),D:Array.from({length:s},(_,i)=>F((i*7+j*3)%13-6,11)),G:F(j-3,9),H:F(-j-1)};}
function nullVec(A,n){let R=A.map(r=>r.slice()),pivot=[],row=0;for(let j=0;j<n&&row<R.length;j++){let k=row;while(k<R.length&&!R[k][j][0])k++;if(k===R.length)continue;[R[row],R[k]]=[R[k],R[row]];R[row]=scale(R[row],div(O,R[row][j]));for(let i=0;i<R.length;i++)if(i!==row&&R[i][j][0])R[i]=minus(R[i],scale(R[row],R[i][j]));pivot.push(j);row++;}let f=Array.from({length:n},(_,i)=>i).find(i=>!pivot.includes(i));ck(f!==undefined,"nonzero exact common kernel");let v=unit(n,f);for(let i=0;i<pivot.length;i++)v[pivot[i]]=neg(R[i][f]);for(let a of A)qck(dot(a,v),Z,"true kernel");return v;}

const A=F(3,4),Ji=(j,u)=>qmul(unit(4,j+1),u),JT=(j,u)=>scale(Ji(j,u),neg(O));
function Jalpha(alpha,u){let z=zeros(4);for(let j=0;j<3;j++)z=plus(z,scale(Ji(j,u),alpha[j]));return z;}
function residual(L,y){return L.map((v,j)=>plus(v,JT(j,y)));}
function Y(L,alpha){let v=zeros(4);for(let j=0;j<3;j++)v=plus(v,scale(L[j],alpha[j]));return scale(Jalpha(alpha,v),neg(div(O,norm(alpha))));}
function Ymat(L,H){let z=zeros(4);for(let i=0;i<3;i++)for(let j=0;j<3;j++)z=minus(z,scale(Ji(i,L[j]),H[i][j]));return z;}
function EE(L,u,v){return add(sq(v),norm(L.map(l=>dot(l,u))));}
function FF(L,u,v){let z=scale(u,v);for(let j=0;j<3;j++)z=plus(z,scale(Ji(j,u),dot(L[j],u)));return z;}
function det3(R){return add(sub(mul(R[0][0],sub(mul(R[1][1],R[2][2]),mul(R[1][2],R[2][1]))),mul(R[0][1],sub(mul(R[1][0],R[2][2]),mul(R[1][2],R[2][0])))),mul(R[0][2],sub(mul(R[1][0],R[2][1]),mul(R[1][1],R[2][0]))));}
let Hs=[];
for(let i=0;i<2;i++){let B=Array.from({length:3},()=>zeros(3));B[i][i]=O;B[2][2]=neg(O);Hs.push(B);}
for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){let B=Array.from({length:3},()=>zeros(3));B[i][j]=B[j][i]=O;Hs.push(B);}
for(let [name,Lbase,expect] of [
 ["constant",[zeros(4),zeros(4),zeros(4)],0],
 ["one-line",[scale(unit(4,0),A),zeros(4),zeros(4)],3],
 ["embedded RP2",[zeros(4),scale(unit(4,0),A),scale(unit(4,3),A)],4],
 ["rotated embedded RP2",[zeros(4),scale(unit(4,1),A),scale(unit(4,2),A)],4]
]){
 for(let y0 of [zeros(4),[F(2,3),F(-1,2),F(4,7),F(3,5)]]){
  let L=Lbase.map((b,j)=>plus(b,Ji(j,y0))),cols=Hs.map(H=>Ymat(L,H)),Mat=tr(cols);
  ck(rank(Mat,5)===expect,"exact finite Veronese trace-free rank for "+name);
  if(expect===4){
   let h=nullVec(Mat,5),K=Array.from({length:3},(_,i)=>Array.from({length:3},(_,j)=>dot(h,Hs.map(H=>H[i][j]))));
   ck(det3(K)[0]!==0n,"maximal-rank branch kernel generator nonsingular");
   counter.maxRankKernelNonsingular++;counter.embeddedRP2Branches++;
  }
  if(expect===0)counter.constantBranches++;
  if(expect===3)counter.lineCollapseBranches++;
  let yfar=plus(y0,[F(100),Z,Z,Z]);
  ck(rank(residual(L,yfar),4)===3,"outside compact lower-rank locus boundary full rank four");counter.outerBoundaryFullRank++;
  let alphas=[];for(let i=0;i<3;i++)alphas.push(unit(3,i));for(let j=-6;j<=6;j++)alphas.push([Z,O,F(j,3)]);
  for(let n=0;n<43;n++){let a=Array.from({length:3},()=>F(rn(),17));if(norm(a)[0])alphas.push(a);}
  let found=[];
  for(let alpha of alphas){
   let y=Y(L,alpha), ybase=Y(Lbase,alpha),T0=residual(L,y),rr=rank(T0,4);
   assertV(y,plus(y0,ybase),"exact residual shift translates projective locus");
   assertV(y,Y(L,scale(alpha,F(-3,7))),"projective scaling invariance");
   assertV(mv(tr(T0),alpha),zeros(4),"actual projective kernel incidence");
   let r=expect===0?0:(expect===3&&!alpha[0][0]?1:2);
   ck(rr===r,"exact boundary residual rank for "+name);counter.projectiveRayControls++;
   if(expect===0||(expect===3&&!alpha[0][0])){assertV(y,y0,"unique collapsed projective fiber");counter.constantOrLineRankControls++;}
   for(let p of found){let same=key(p.y)===key(y),sameDirection=rank([alpha,p.alpha],3)===1,
      expected=expect===0||(expect===3&&!alpha[0][0]&&!p.alpha[0][0])||sameDirection;
    ck(same===expected,"actual rank-locus distinct/linear fiber incidence");counter.independentRankLociChecks++;
   }
   found.push({y,alpha});counter.kernelFiberControls++;
   let u=Array.from({length:4},()=>F(rn(),13)),v=F(rn(),11),Q=add(add(mul(norm(y),norm(u)),EE(L,u,v)),mul(T,dot(y,FF(L,u,v)))),
    squares=add(sq(add(v,dot(y,u))),norm(T0.map(l=>dot(l,u)))),v2=add(v,dot(y,u)),R=residual(L,y);
   qck(Q,squares,"exact PSD boundary quadratic equals true linear squares");counter.boundaryPSDIdentities++;
   qck(Q,EE(R,u,v2),"exact source E shear congruence");assertV(FF(R,u,v2),plus(FF(L,u,v),scale(y,norm(u))),"exact full quaternion frame F shear identity");
   counter.sourceShearEquivalence++;
  }
  counter.branchBanks++;
 }
}
console.log(JSON.stringify(counter,null,2));
