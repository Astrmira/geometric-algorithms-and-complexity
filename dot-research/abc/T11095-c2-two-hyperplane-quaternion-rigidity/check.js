"use strict";
const gcd=(a,b)=>{if(a<0n)a=-a;if(b<0n)b=-b;while(b){let t=a%b;a=b;b=t;}return a||1n;};
function F(n,d=1n){n=BigInt(n);d=BigInt(d);if(!d)throw Error("zero denominator");if(d<0n){n=-n;d=-d;}let g=gcd(n,d);return [n/g,d/g];}
const Z=F(0),O=F(1),T=F(2),add=(a,b)=>F(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>F(-a[0],a[1]),sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>F(a[0]*b[0],a[1]*b[1]),div=(a,b)=>F(a[0]*b[1],a[1]*b[0]),sq=a=>mul(a,a),eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];
const zeros=n=>Array.from({length:n},()=>Z),unit=(n,i)=>Array.from({length:n},(_,j)=>j===i?O:Z),dot=(a,b)=>a.reduce((s,x,i)=>add(s,mul(x,b[i])),Z),norm=a=>dot(a,a),plus=(a,b)=>a.map((x,i)=>add(x,b[i])),minus=(a,b)=>a.map((x,i)=>sub(x,b[i])),scale=(a,t)=>a.map(x=>mul(x,t)),cat=(a,b)=>a.concat(b),pow=(a,n)=>F(a[0]**BigInt(n),a[1]**BigInt(n));




let maxerrs=[Z,Z,Z,Z];function errRatio(i,e,t){let q=div(abs(e),sq(t)); if(lt(maxerrs[i],q))maxerrs[i]=q;}

let counter={assertions:0,twoHyperplaneBanks:0,specializedKernelRankChecks:0,restrictedProjectionRankChecks:0,restrictedActualProjectionFields:0,sourceShearChecks:0,actualPhysicalPoints:0,actualOrdinarySphereBanks:0,actualOrdinarySpherePowers:0};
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

let seed=781;function rn(){seed=(1664525*seed+1013904223)>>>0;return Number(seed%29)-14;}
function assertV(a,b,m){ck(a.length===b.length,m);for(let i=0;i<a.length;i++)qck(a[i],b[i],m);}
const prod=(u,v)=>cat(qmul(u.slice(0,4),v),qmul(u.slice(4),v)),
 qdot=(u,c)=>plus(qmul(conj(u.slice(0,4)),c.slice(0,4)),qmul(conj(u.slice(4)),c.slice(4))),
 wf=(u,c)=>minus(scale(c,norm(u)),prod(u,qdot(u,c)));
function tuples(n,k,min=0,pre=[]){if(k===0)return [pre];let out=[];for(let i=min;i<n;i++)out.push(...tuples(n,k-1,i,[...pre,i]));return out;}
let mon2=tuples(6,2),mon3=tuples(6,3),ids=new Map(mon3.map((e,i)=>[e.join(","),i])),N=mon2.length*8,prime=1009;
function mod(n){return ((n%prime)+prime)%prime;}
function inv(n){let i=n,j=prime,x=1,y=0;while(j){let q=Math.floor(i/j),t=i-q*j;i=j;j=t;t=x-q*y;x=y;y=t;}return mod(x);}
const qmod=a=>mod(Number(a[0]%BigInt(prime))*inv(mod(Number(a[1]%BigInt(prime)))));
function mrank(S){let r=0,N=S[0].length;for(let j=0;j<N&&r<S.length;j++){let h=r;while(h<S.length&&!S[h][j])h++;if(h===S.length)continue;[S[r],S[h]]=[S[h],S[r]];let f=inv(S[r][j]);for(let k=j;k<N;k++)S[r][k]=mod(S[r][k]*f);for(let i=r+1;i<S.length;i++)if(S[i][j]){let f=S[i][j];for(let k=j;k<N;k++)S[i][k]=mod(S[i][k]-f*S[r][k]);}r++;}return r;}
function basisOf(pairs){let excluded=new Set(pairs.flat()),Basis=Array.from({length:8},(_,h)=>h).filter(h=>!excluded.has(h)).map(h=>unit(8,h));for(let [i,j] of pairs)if(i!==j)Basis.push(plus(scale(unit(8,i),F(4,5)),scale(unit(8,j),F(-3,5))));return Basis;}
const banks=[basisOf([[6,6],[7,7]]),basisOf([[0,4],[1,5]]),basisOf([[2,7],[0,5]]),basisOf([[3,5],[1,1]])];
for(let B of banks){
 let embed=u=>{let z=zeros(8);for(let i=0;i<6;i++)z=plus(z,scale(B[i],u[i]));return z;};
 for(let i=0;i<6;i++)for(let j=0;j<6;j++)qck(dot(B[i],B[j]),i===j?O:Z,"true rational real codimension-two plane orthonormal basis");
 let S=Array.from({length:4*mon3.length},()=>new Int32Array(N));
 for(let h=0;h<8;h++)for(let mi=0;mi<mon2.length;mi++)for(let l=0;l<6;l++){
  let z=qmul(conj(B[l].slice(4*Math.floor(h/4),4*Math.floor(h/4)+4)),unit(4,h%4)),k=ids.get([...mon2[mi],l].sort((a,b)=>a-b).join(","));
  for(let j=0;j<4;j++)S[k*4+j][h*mon2.length+mi]=mod(S[k*4+j][h*mon2.length+mi]+qmod(z[j]));
 }
 ck(N===168&&mrank(S)===160,"actual specialized hyperplane syzygy coefficient rank160");counter.specializedKernelRankChecks++;
 let fields=[];for(let c=0;c<8;c++){
  let f=x=>wf(embed(x),unit(8,c)),coeff=[];
  for(let [i,j] of mon2){let p=i===j?f(unit(6,i)):minus(minus(f(plus(unit(6,i),unit(6,j))),f(unit(6,i))),f(unit(6,j)));coeff.push(...p.map(qmod));}
  fields.push(Int32Array.from(coeff));
 }
 ck(mrank(fields)===8,"eight independent real restricted projection fields");counter.restrictedProjectionRankChecks++;
 for(let j=0;j<30;j++){
  let u=embed(Array.from({length:6},()=>F(rn(),11))),v=Array.from({length:4},()=>F(rn(),13)),c=Array.from({length:8},()=>F(rn(),7)),U=norm(u),l=qdot(u,c),w=wf(u,c),H=sub(mul(U,norm(c)),norm(l)),E=add(norm(v),H),F0=plus(prod(u,v),w),vp=minus(v,l),F1=prod(u,vp),Ep=norm(vp);
  assertV(qdot(u,w),zeros(4),"actual restricted quaternion kernel");qck(norm(w),mul(U,H),"actual restricted projection norm");counter.restrictedActualProjectionFields++;
  assertV(F1,minus(F0,scale(c,U)),"actual restricted canonical mixed shear");qck(E,add(add(Ep,mul(T,dot(c,F1))),mul(U,norm(c))),"actual restricted pure block shear");counter.sourceShearChecks++;
 }
 counter.twoHyperplaneBanks++;
}
// Genuine exact ordinary sphere chart on first hyperplane using rational projection field.
let c0=scale(unit(8,0),F(3,4)),R=[O,O,O,O,F(5,4),F(5,4)],recs=[];
for(let n=0;n<31;n++){let u=n===0?zeros(6):Array.from({length:6},()=>F(rn(),11)),a=[...u,Z,Z],v=n===0?zeros(4):Array.from({length:4},()=>F(rn(),13)),U=norm(u),H=sub(mul(U,norm(c0)),norm(qdot(a,c0))),E=add(norm(v),H),F0=plus(prod(a,v),wf(a,c0)),d=add(O,U),l=[...F0,...v,O,...u.map((x,i)=>mul(x,R[i]))],X=scale(l,div(O,d));
 qck(norm(l),mul(d,add(E,O)),"actual real six-dimensional codimension-two plane full physical SOS");recs.push({u,v,U,E,F0,d,X});counter.actualPhysicalPoints++;}
for(let j=0;j<6;j++){let a=F(j+2),c=F(j+3),b=Array.from({length:8},(_,i)=>F((i*3+j)%11-5,11)),Du=Array.from({length:6},(_,i)=>F((i*5+j)%13-6,13)),Gv=Array.from({length:4},(_,i)=>F((i*7+j)%9-4,9)),H=F(-j-1),lin=[...b,...Gv,sub(sub(H,a),c),...Du.map((x,i)=>div(x,R[i]))],center=scale(lin,neg(div(O,mul(T,c)))),r2=sub(norm(center),div(a,c));ck(sub(a,div(norm(b),mul(F(4),c)))[0]>0n&&r2[0]>0n,"actual positive definite source/ordinary sphere radius");counter.actualOrdinarySphereBanks++;
 for(let p of recs){let q=add(add(mul(a,p.U),mul(c,p.E)),add(dot(b,p.F0),add(dot(Du,p.u),add(dot(Gv,p.v),H)))),power=sub(norm(minus(p.X,center)),r2);qck(power,div(q,mul(c,p.d)),"exact actual real sphere power on hyperplane chart");counter.actualOrdinarySpherePowers++;}
}
console.log(JSON.stringify(counter,null,2));