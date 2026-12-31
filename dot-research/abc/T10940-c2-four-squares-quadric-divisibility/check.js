"use strict";
const gcd=(a,b)=>{if(a<0n)a=-a;if(b<0n)b=-b;while(b){let t=a%b;a=b;b=t;}return a||1n;};
function F(n,d=1n){n=BigInt(n);d=BigInt(d);if(!d)throw Error("zero denominator");if(d<0n){n=-n;d=-d;}let g=gcd(n,d);return [n/g,d/g];}
const Z=F(0),O=F(1),T=F(2),add=(a,b)=>F(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>F(-a[0],a[1]),sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>F(a[0]*b[0],a[1]*b[1]),div=(a,b)=>F(a[0]*b[1],a[1]*b[0]),sq=a=>mul(a,a),eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];
const zeros=n=>Array.from({length:n},()=>Z),unit=(n,i)=>Array.from({length:n},(_,j)=>j===i?O:Z),dot=(a,b)=>a.reduce((s,x,i)=>add(s,mul(x,b[i])),Z),norm=a=>dot(a,a),plus=(a,b)=>a.map((x,i)=>add(x,b[i])),minus=(a,b)=>a.map((x,i)=>sub(x,b[i])),scale=(a,t)=>a.map(x=>mul(x,t)),cat=(a,b)=>a.concat(b),pow=(a,n)=>F(a[0]**BigInt(n),a[1]**BigInt(n));




let maxerrs=[Z,Z,Z,Z];function errRatio(i,e,t){let q=div(abs(e),sq(t)); if(lt(maxerrs[i],q))maxerrs[i]=q;}

let counter={assertions:0,hopfDimensionFourCounterexample:0,divisibleSumControls:0,nondivisibleRealSumControls:0,polynomialQuaternionRealityControls:0,polynomialQuaternionDeterminantControls:0,realMissingFrameControls:0,realCubicQuotientIdentities:0};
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

let seed=2849;function rn(){seed=(1664525*seed+1013904223)>>>0;return Number(seed%23)-11;}
let n;
const zeroExp=()=>Array(n).fill(0),keyp=e=>e.join(","),exps=k=>k.split(",").map(Number),
  zp=()=>new Map(),constant=v=>v?new Map([[keyp(zeroExp()),BigInt(v)]]):zp();
function monom(v,e){return v?new Map([[keyp(e),BigInt(v)]]):zp();}
function vari(i){let e=zeroExp();e[i]=1;return monom(1,e);}
function addP(a,b){let r=new Map(a);for(let [k,z] of b){let t=(r.get(k)||0n)+z;if(t)r.set(k,t);else r.delete(k);}return r;}
const scaleP=(a,c)=>{let r=zp();c=BigInt(c);if(c)for(let [k,v] of a)r.set(k,c*v);return r;},negP=a=>scaleP(a,-1),subP=(a,b)=>addP(a,negP(b));
function mulP(a,b){let r=zp();for(let [k,v] of a)for(let [l,w] of b)r=addP(r,monom(v*w,exps(k).map((e,i)=>e+exps(l)[i])));return r;}
const sqP=a=>mulP(a,a),eqP=(a,b)=>subP(a,b).size===0,
 sumP=ps=>ps.reduce(addP,zp()), Dp=()=>sumP(Array.from({length:n},(_,i)=>sqP(vari(i))));
function modD(P){let r=new Map(P);while(true){let found;for(let [k,v] of r)if(exps(k)[n-1]>=2){found=[k,v];break;}if(!found)return r;let [k,v]=found,e=exps(k);r.delete(k);e[n-1]-=2;for(let i=0;i<n-1;i++){let z=e.slice();z[i]+=2;r=addP(r,monom(-v,z));}}}
function randomPoly(degree,terms){let r=zp();for(let t=0;t<terms;t++){let e=zeroExp();for(let h=0;h<degree;h++)e[Math.abs(rn())%n]++;r=addP(r,monom(BigInt(rn()),e));}return r;}
const cp=(a,b)=>[a,b],cpAdd=(a,b)=>[addP(a[0],b[0]),addP(a[1],b[1])],cpNeg=a=>[negP(a[0]),negP(a[1])],cpSub=(a,b)=>cpAdd(a,cpNeg(b)),
 cpMul=(a,b)=>[subP(mulP(a[0],b[0]),mulP(a[1],b[1])),addP(mulP(a[0],b[1]),mulP(a[1],b[0]))],cpConj=a=>[a[0],negP(a[1])],
 cpEq=(a,b)=>eqP(a[0],b[0])&&eqP(a[1],b[1]);
n=4;let x=Array.from({length:4},(_,i)=>vari(i)),hopf=[scaleP(addP(mulP(x[0],x[2]),mulP(x[1],x[3])),2),scaleP(subP(mulP(x[1],x[2]),mulP(x[0],x[3])),2),subP(addP(sqP(x[0]),sqP(x[1])),addP(sqP(x[2]),sqP(x[3])))];
ck(eqP(sumP(hopf.map(sqP)),sqP(Dp())),"exact real four-dimensional Hopf squared-norm triple");ck(hopf.every(p=>modD(p).size>0),"all actual Hopf components nonzero modD");counter.hopfDimensionFourCounterexample++;
for(n of [5,6,7,8,9]){
 let d=Dp();
 for(let h of [3,4])for(let k=0;k<14;k++){
  let p=Array.from({length:h},()=>mulP(d,randomPoly(1,n))),sum=sumP(p.map(sqP));
  ck(modD(sum).size===0&&p.every(x=>modD(x).size===0),"exact divisible triple/quadruple in higher quadric ring");counter.divisibleSumControls++;
  let q=Array.from({length:h},()=>randomPoly(3,8)),rem=q.map(modD),remSum=modD(sumP(rem.map(sqP)));
  if(rem.some(x=>x.size>0))ck(remSum.size>0,"actual nonzero real polynomial residual triple/quadruple not isotropic");
  counter.nondivisibleRealSumControls++;
 }
 for(let k=0;k<22;k++){
  let p=Array.from({length:4},()=>modD(randomPoly(2,8))),M=[[cp(p[0],p[1]),cp(p[2],p[3])],[cp(negP(p[2]),p[3]),cp(p[0],negP(p[1]))]],
   JbarJ=[[cpConj(M[1][1]),cpNeg(cpConj(M[1][0]))],[cpNeg(cpConj(M[0][1])),cpConj(M[0][0])]];
  for(let i=0;i<2;i++)for(let j=0;j<2;j++)ck(cpEq(M[i][j],JbarJ[i][j]),"exact quaternionic reality matrix identity");counter.polynomialQuaternionRealityControls++;
  let det=cpSub(cpMul(M[0][0],M[1][1]),cpMul(M[0][1],M[1][0]));
  ck(cpEq(det,cp(sumP(p.map(sqP)),zp())),"actual quaternion determinant equals four squares as polynomials");counter.polynomialQuaternionDeterminantControls++;
 }
}
// Exact real square-octonion frame residual recovery with 3/4 missing directions in dimensions s>=5.
for(let s of [5,6,7,8])for(let t of [4,5]){
 let r=8-t,C=Array.from({length:r},(_,j)=>Array.from({length:s},(_,i)=>F((i*3+j*5)%11-5,7)));
 for(let n=0;n<35;n++){
  let u=Array.from({length:s},()=>F(rn(),11)),a=pad(u,8),ls=mv(C,u),z=cat(zeros(t),ls),w=omul(a,z),U=norm(u);
  if(!U[0])continue;
  qck(norm(w),mul(U,norm(ls)),"actual real residual norm");for(let j=0;j<r;j++){let N=omul(a,unit(8,t+j)),p=dot(w,N);qck(p,mul(U,ls[j]),"actual real cubic polynomial normal quotient");qck(div(p,U),ls[j],"actual linear missing normal coefficient");counter.realCubicQuotientIdentities++;}
  for(let j=0;j<t;j++)qck(dot(w,omul(a,unit(8,j))),Z,"actual normal fiber perpendicularity");
  counter.realMissingFrameControls++;
 }
}
console.log(JSON.stringify(counter,null,2));