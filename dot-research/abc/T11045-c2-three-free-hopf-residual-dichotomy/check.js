"use strict";
const gcd=(a,b)=>{if(a<0n)a=-a;if(b<0n)b=-b;while(b){let t=a%b;a=b;b=t;}return a||1n;};
function F(n,d=1n){n=BigInt(n);d=BigInt(d);if(!d)throw Error("zero denominator");if(d<0n){n=-n;d=-d;}let g=gcd(n,d);return [n/g,d/g];}
const Z=F(0),O=F(1),T=F(2),add=(a,b)=>F(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>F(-a[0],a[1]),sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>F(a[0]*b[0],a[1]*b[1]),div=(a,b)=>F(a[0]*b[1],a[1]*b[0]),sq=a=>mul(a,a),eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];
const zeros=n=>Array.from({length:n},()=>Z),unit=(n,i)=>Array.from({length:n},(_,j)=>j===i?O:Z),dot=(a,b)=>a.reduce((s,x,i)=>add(s,mul(x,b[i])),Z),norm=a=>dot(a,a),plus=(a,b)=>a.map((x,i)=>add(x,b[i])),minus=(a,b)=>a.map((x,i)=>sub(x,b[i])),scale=(a,t)=>a.map(x=>mul(x,t)),cat=(a,b)=>a.concat(b),pow=(a,n)=>F(a[0]**BigInt(n),a[1]**BigInt(n));




let maxerrs=[Z,Z,Z,Z];function errRatio(i,e,t){let q=div(abs(e),sq(t)); if(lt(maxerrs[i],q))maxerrs[i]=q;}

let counter={assertions:0,tangencyModPrimeRank:0,independentFieldRank:0,hopfQuadraticIdentities:0,hopfSyzygyModPrimeRank:0,hopfExplicitLinearSyzygies:0,normDivisibleResidualControls:0,actualModuleShearControls:0,actualPhysicalSphereBanks:0,actualPhysicalPowers:0};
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

let seed=5217;function rn(){seed=(1664525*seed+1013904223)>>>0;return Number(seed%29)-14;}
function assertV(a,b,m){ck(a.length===b.length,m);for(let i=0;i<a.length;i++)qck(a[i],b[i],m);}
function Ji(j,x){let a=x.slice(0,4),b=x.slice(4);if(j<3){let e=unit(4,j+1),v=qmul(e,a),w=qmul(e,b);if(j===2){v=scale(v,neg(O));w=scale(w,neg(O));}return cat(v,scale(w,neg(O)));}if(j===3)return cat(scale(b,neg(O)),a);let e=unit(4,j-3);return cat(qmul(b,e),qmul(a,e));}
const Jm=Array.from({length:7},(_,j)=>tr(Array.from({length:8},(_,i)=>Ji(j,unit(8,i))))),
 G=(a,z)=>{let y=scale(a,z[0]);for(let j=1;j<8;j++)y=plus(y,scale(Ji(j-1,a),z[j]));return y;},
 adjG=(a,y)=>Array.from({length:8},(_,j)=>dot(G(a,unit(8,j)),y));
const K=u=>Ji(0,Ji(1,u)),q=(j,u)=>dot(Ji(j+2,u),K(u)),P=1009,mod=n=>((n%P)+P)%P;
function inv(n){let i=n,j=P,x=1,y=0;while(j){let q=Math.floor(i/j),t=i-q*j;i=j;j=t;t=x-q*y;x=y;y=t;}return mod(x);}
function tuples(n,k,min=0,pre=[]){if(!k)return [pre];let out=[];for(let i=min;i<n;i++)out.push(...tuples(n,k-1,i,[...pre,i]));return out;}
let m2=tuples(8,2),m3=tuples(8,3),idx3=new Map(m3.map((e,i)=>[e.join(","),i])),N=8*m2.length;
function mrank(S){let r=0,N=S[0].length;for(let j=0;j<N&&r<S.length;j++){let h=r;while(h<S.length&&!S[h][j])h++;if(h===S.length)continue;[S[r],S[h]]=[S[h],S[r]];let f=inv(S[r][j]);for(let k=j;k<N;k++)S[r][k]=mod(S[r][k]*f);for(let i=r+1;i<S.length;i++)if(S[i][j]){let f=S[i][j];for(let k=j;k<N;k++)S[i][k]=mod(S[i][k]-f*S[r][k]);}r++;}return r;}
let S=Array.from({length:360},()=>new Int32Array(N));for(let h=0;h<8;h++)for(let mo=0;mo<m2.length;mo++)for(let l=0;l<8;l++)for(let j=0;j<3;j++){
 let a=j===0?unit(8,l):Ji(j-1,unit(8,l));if(!a[h][0])continue;let k=idx3.get([...m2[mo],l].sort((a,b)=>a-b).join(","));S[k*3+j][h*m2.length+mo]=mod(S[k*3+j][h*m2.length+mo]+Number(a[h][0]));}
ck(mrank(S)===240&&N===288,"actual quadratic tangent syzygy rank240");counter.tangencyModPrimeRank=240;
let fields=[];for(let j=0;j<6;j++)for(let h=0;h<8;h++){
 let f=u=>scale(j===5?K(u):Ji(j+2,u),u[h]),co=[];
 for(let [i,k] of m2){let v=i===k?f(unit(8,i)):minus(minus(f(plus(unit(8,i),unit(8,k))),f(unit(8,i))),f(unit(8,k)));co.push(...v);}
 fields.push(co.map(x=>Number(x[0])));
}
ck(mrank(fields.map(r=>Int32Array.from(r,mod)))===48,"actual forty-eight independent quadratic tangent fields");counter.independentFieldRank=48;
let Sy=Array.from({length:120},()=>new Int32Array(48));for(let j=0;j<5;j++)for(let h=0;h<8;h++)for(let [i,k] of m2){
 let cf=i===k?q(j,unit(8,i)):sub(sub(q(j,plus(unit(8,i),unit(8,k))),q(j,unit(8,i))),q(j,unit(8,k))),r=idx3.get([h,i,k].sort((a,b)=>a-b).join(","));Sy[r][j*8+h]=mod(Sy[r][j*8+h]+Number(cf[0]));}
for(let h=0;h<8;h++)for(let i=0;i<8;i++){let r=idx3.get([h,i,i].sort((a,b)=>a-b).join(","));Sy[r][40+h]=mod(Sy[r][40+h]-1);}
ck(mrank(Sy)===40,"actual Hopf linear syzygy matrix rank40 of48");counter.hopfSyzygyModPrimeRank=40;
function missing(u,L){let z=zeros(8);for(let j=0;j<5;j++)z=plus(z,scale(Ji(j+2,u),L[j]));return z;}
function free(u,v){return plus(scale(u,v[0]),plus(scale(Ji(0,u),v[1]),scale(Ji(1,u),v[2])));}
for(let n=0;n<75;n++){
 let u=Array.from({length:8},()=>F(rn(),11)),x=u.slice(0,4),y=u.slice(4),p=qmul(conj(x),qmul(unit(4,3),y)),
  expect=[sub(norm(y),norm(x)),...scale(p,T)],actual=Array.from({length:5},(_,j)=>q(j,u)),c=Array.from({length:8},()=>F(rn(),7)),ls=Array.from({length:5},(_,j)=>dot(Ji(j+2,u),c)),lambda=F(rn(),13),w=plus(missing(u,ls),scale(K(u),lambda)),U=norm(u),h=dot(K(u),c),H=add(add(norm(ls),sq(lambda)),mul(T,mul(lambda,h)));
 assertV(actual,expect,"actual quaternion Hopf five-vector identity");qck(norm(actual),sq(U),"actual Hopf norm squared");counter.hopfQuadraticIdentities++;
 qck(dot(ls,actual),mul(U,h),"exact explicit Hopf linear-syzygy solution");counter.hopfExplicitLinearSyzygies++;
 qck(norm(w),mul(U,H),"actual norm divisible mixed tangency");for(let v of [u,Ji(0,u),Ji(1,u)])qck(dot(v,w),Z,"actual tangent perpendicular field");counter.normDivisibleResidualControls++;
 let v=Array.from({length:3},()=>F(rn(),17)),b=plus(free(u,v),w),vp=minus(v,[dot(u,c),dot(Ji(0,u),c),dot(Ji(1,u),c)]),F1=plus(free(u,vp),scale(K(u),lambda)),E=add(norm(v),H),E1=add(norm(vp),sq(lambda));
 assertV(F1,minus(b,scale(c,U)),"Hopf case actual residual source shear");qck(E1,add(sub(E,mul(T,dot(c,b))),mul(U,norm(c))),"Hopf case actual norm feature replacement");counter.actualModuleShearControls++;
}
// Exact actual physical charts for both kinds; choose simple one-normal real linear residual after graph reduction.
for(let mode of ["full","module"]){
 let A=F(3,4),Udim=8,t=3,R=Array.from({length:8},(_,i)=>i===0?F(5,4):O),recs=[];
 for(let n=0;n<32;n++){let u=n===0?zeros(8):Array.from({length:8},()=>F(rn(),11)),v=n===0?zeros(3):Array.from({length:3},()=>F(rn(),13)),la=mul(A,u[0]),U=norm(u),E=add(norm(v),sq(la)),Ff=plus(free(u,v),scale(mode==="module"?K(u):Ji(2,u),la)),d=add(O,U),l=[...Ff,...v,O,...u.map((x,i)=>mul(x,R[i]))],X=scale(l,div(O,d));qck(norm(l),mul(d,add(E,O)),"actual true full numerator in both residual alternatives");recs.push({u,v,U,E,Ff,d,X});}
 for(let j=0;j<4;j++){let a=F(j+2),c=F(j+3),b=Array.from({length:8},(_,i)=>F((i*3+j)%11-5,11)),Du=Array.from({length:8},(_,i)=>F((i*5+j)%13-6,13)),Gv=Array.from({length:3},(_,i)=>F((i*7+j)%9-4,9)),H=F(-j-1),lin=[...b,...Gv,sub(sub(H,a),c),...Du.map((x,i)=>div(x,R[i]))],center=scale(lin,neg(div(O,mul(T,c)))),r2=sub(norm(center),div(a,c));
  ck(sub(a,div(norm(b),mul(F(4),c)))[0]>0n&&r2[0]>0n,"actual ordinary-ball positive sphere");counter.actualPhysicalSphereBanks++;
  for(let p of recs){let src=add(add(mul(a,p.U),mul(c,p.E)),add(dot(b,p.Ff),add(dot(Du,p.u),add(dot(Gv,p.v),H)))),power=sub(norm(minus(p.X,center)),r2);qck(power,div(src,mul(c,p.d)),"actual true sphere power for each residual type");counter.actualPhysicalPowers++;}
 }
}
console.log(JSON.stringify(counter,null,2));