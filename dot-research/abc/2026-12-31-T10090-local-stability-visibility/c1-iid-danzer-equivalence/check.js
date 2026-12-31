"use strict";
const gcd=(a,b)=>{if(a<0n)a=-a;if(b<0n)b=-b;while(b){let t=a%b;a=b;b=t;}return a||1n;};
function F(n,d=1n){n=BigInt(n);d=BigInt(d);if(!d)throw Error("zero denominator");if(d<0n){n=-n;d=-d;}let g=gcd(n,d);return [n/g,d/g];}
const Z=F(0),O=F(1),T=F(2),add=(a,b)=>F(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>F(-a[0],a[1]),sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>F(a[0]*b[0],a[1]*b[1]),div=(a,b)=>F(a[0]*b[1],a[1]*b[0]),sq=a=>mul(a,a),eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];
const zeros=n=>Array.from({length:n},()=>Z),unit=(n,i)=>Array.from({length:n},(_,j)=>j===i?O:Z),dot=(a,b)=>a.reduce((s,x,i)=>add(s,mul(x,b[i])),Z),norm=a=>dot(a,a),plus=(a,b)=>a.map((x,i)=>add(x,b[i])),minus=(a,b)=>a.map((x,i)=>sub(x,b[i])),scale=(a,t)=>a.map(x=>mul(x,t)),cat=(a,b)=>a.concat(b),pow=(a,n)=>F(a[0]**BigInt(n),a[1]**BigInt(n));


let counter={assertions:0,quadraticBanks:0,pureSecondAlternatives:0,diagonalSecondAlternatives:0,firstGradientAlternatives:0,constantAlternatives:0,lipschitzChecks:0,actualSphereBanks:0,strictMarginSnaps:0,actualSnappedSpherePowers:0,meshDistanceChecks:0};
function ck(ok,m){counter.assertions++;if(!ok)throw Error(m);}
function qck(a,b,m){ck(eq(a,b),m);}
const abs=a=>a[0]<0n?neg(a):a,le=(a,b)=>a[0]*b[1]<=b[0]*a[1],lt=(a,b)=>a[0]*b[1]<b[0]*a[1],mx=(a,b)=>le(a,b)?b:a,mn=(a,b)=>le(a,b)?a:b;
const outer=(a,b)=>a.flatMap(x=>b.map(y=>mul(x,y))),eye=n=>Array.from({length:n*n},(_,j)=>j%n===Math.floor(j/n)?O:Z);
const tr=(M,n)=>{let a=Z;for(let i=0;i<n;i++)a=add(a,M[i*n+i]);return a;};
const matv=(M,x)=>{let n=x.length;return Array.from({length:n},(_,i)=>dot(M.slice(n*i,n*(i+1)),x));};
const quad=(M,x)=>dot(x,matv(M,x));
let seed=213;function rn(){seed=(1664525*seed+1013904223)>>>0;return (seed%19)-9;}
function setup(m){let n=m+1,I=eye(n),N=minus(outer(unit(n,0),unit(n,0)),scale(I,F(1,n))),rho=F(n-1,n),proj=M=>minus(M,scale(N,div(dot(M,N),rho)));return{m,n,I,N,rho,proj};}
function ver(B,x){let u=cat(x,[O]),P=scale(outer(u,u),div(O,norm(u))),V=minus(P,scale(B.I,F(1,B.n))),t=div(dot(V,B.N),B.rho),Y=scale(minus(V,scale(B.N,t)),div(O,sub(O,t)));return {u,Y,fac:div(add(norm(Y),B.rho),norm(u))};}
function mapQ(B,Q){let d=div(tr(Q,B.n),F(B.n)),q0=minus(Q,scale(B.I,d)),w=dot(q0,B.N);return {a:add(w,d),b:scale(B.proj(q0),B.rho),e:mul(B.rho,sub(d,w))};}
function monoMax(Q,m){let n=m+1,A=Z,lin=Z;for(let i=0;i<m;i++){lin=mx(lin,abs(mul(T,Q[i*n+m])));for(let j=i;j<m;j++)A=mx(A,abs(mul(i===j?O:T,Q[i*n+j])));}return {A,lin,M:mx(mx(A,lin),abs(Q[n*n-1]))};}
for(let m=2;m<=7;m++){
 let n=m+1,beta=F(1,8*(m+1)),alpha=div(beta,F(4*(m+1)**2)),L=F((m+1)**2);
 for(let bank=0;bank<36;bank++){
  let Q=Array.from({length:n*n},()=>Z);
  for(let i=0;i<n;i++)for(let j=i;j<n;j++){let v=F(rn(),i+j+1);if(bank%4===0&&i<m&&j<m)v=mul(v,F(1,1000000));if(bank%4===1&&j<m&&i<m)v=mul(v,F(1,100000000));if(bank%4===1&&j===m&&i<m)v=mul(v,F(1,1000000));Q[i*n+j]=Q[j*n+i]=v;}
  if(bank%4===1)Q[n*n-1]=bank%8===1?O:neg(O); if(bank%4===2){for(let i=0;i<m;i++)Q[i*n+i]=Z;Q[1]=Q[n]=O;}
  let norms=monoMax(Q,m);if(!norms.M[0])continue;Q=scale(Q,div(O,norms.M));norms=monoMax(Q,m);qck(norms.M,O,"normalized maximum monomial coefficient");counter.quadraticBanks++;
  if(le(alpha,norms.A)){
   let dir=null;
   for(let i=0;i<m;i++)if(le(alpha,abs(Q[i*n+i])))dir=unit(m,i);
   if(dir){ck(le(mul(T,alpha),abs(mul(T,quad(Q,cat(dir,[Z]))))),"pure directional second derivative");counter.pureSecondAlternatives++;}
   else{for(let i=0;i<m;i++)for(let j=i+1;j<m;j++)if(le(alpha,abs(mul(T,Q[i*n+j])))){
    let u=plus(unit(m,i),unit(m,j)),v=minus(unit(m,i),unit(m,j));
    if(le(mul(T,alpha),abs(mul(T,quad(Q,cat(u,[Z]))))))dir=u;else if(le(mul(T,alpha),abs(mul(T,quad(Q,cat(v,[Z]))))))dir=v;
   }ck(dir!==null,"offdiagonal diagonal-direction second derivative");counter.diagonalSecondAlternatives++;}
  }else if(le(beta,norms.lin)){
   let i=0;while(!le(beta,abs(mul(T,Q[i*n+m]))))i++;let bi=mul(T,Q[i*n+m]);
   for(let bank2=0;bank2<32;bank2++){let x=Array.from({length:m},(_,j)=>F((bank2>>>(j%5))&1)),u=cat(x,[O]),g=mul(T,matv(Q,u)[i]);ck(le(div(beta,T),abs(g))&&g[0]*bi[0]>0n,"fixed first derivative sign on cube extreme points");}
   counter.firstGradientAlternatives++;
  }else{
   qck(abs(Q[n*n-1]),O,"normalized dominant constant");for(let bank2=0;bank2<32;bank2++){let x=Array.from({length:m},(_,j)=>F((bank2>>>(j%5))&1)),q=quad(Q,cat(x,[O]));ck(le(F(1,2),abs(q)),"constant-dominant polynomial at cube corners");}
   counter.constantAlternatives++;
  }
  for(let j=0;j<20;j++){
   let x=Array.from({length:m},(_,i)=>F((j*5+i*3)%17,16)),y=Array.from({length:m},(_,i)=>F((j*7+i*11)%17,16)),dif=abs(sub(quad(Q,cat(x,[O])),quad(Q,cat(y,[O]))));
   ck(le(sq(dif),mul(sq(L),norm(minus(x,y)))),"uniform normalized actual polynomial Lipschitz bound");counter.lipschitzChecks++;
  }
 }
 let B=setup(m);
 for(let bank=0;bank<20;bank++){
  // Include indefinite q with positive A=Q11 and nonempty actual ball.
  let Q=zeros(n*n);Q[0]=O;for(let i=1;i<m;i++){Q[i*n+i]=F(bank%2?-(i+1):i+1,2+i);Q[i]=Q[n*i]=F((bank+i)%3-1,5);}
  Q[n*n-1]=F(-1,3);for(let i=0;i<m;i++)Q[i*n+m]=Q[m*n+i]=F((bank+i)%5-2,7);
  Q=scale(Q,div(O,monoMax(Q,m).M));let C=mapQ(B,Q),center=scale(C.b,neg(div(O,C.a))),r2=sub(div(norm(C.b),sq(C.a)),div(C.e,C.a));ck(C.a[0]>0n&&r2[0]>0n,"actual ball from genuine quadric");
  counter.actualSphereBanks++;
  for(let p=0;p<32;p++){
   let x=Array.from({length:m},(_,i)=>F((p*3+i*7)%11,10)),q=quad(Q,cat(x,[O]));if(q[0]>=0n)continue;let delta=div(abs(q),F(2)),step=div(delta,mul(F(4*m),L)),y=x.map((u,i)=>mn(O,mx(Z,add(u,mul(step,F((p+i)%3-1))))));
   let diff=norm(minus(x,y));ck(le(mul(sq(L),diff),sq(div(delta,T))),"actual sample coordinate shift inside margin budget");
   let v=ver(B,y),snap=quad(Q,v.u),real=mul(C.a,sub(norm(minus(v.Y,center)),r2));
   ck(le(snap,neg(div(delta,T)))&&snap[0]<0n,"true strict normalized inner margin after snapping");
   qck(real,mul(v.fac,snap),"actual sphere power exact after snapping");ck(real[0]<0n,"actual snapped label strictly in genuine sphere");counter.strictMarginSnaps++;counter.actualSnappedSpherePowers++;
  }
 }
 for(let l of [4,9,17])for(let j=0;j<20;j++){
  let x=Array.from({length:m},(_,i)=>F((j*7+i*3)%31,30)),cell=x.map(v=>{let index=Number(v[0]*BigInt(l)/v[1]);return Math.min(l-1,index);}),label=cell.map((k,i)=>F(2*k+((i+j)%2),2*l));
  ck(le(norm(minus(x,label)),F(m,l*l)),"actual point to its occupied equal-grid cell label distance");counter.meshDistanceChecks++;
 }
}
console.log(JSON.stringify(counter,null,2));
