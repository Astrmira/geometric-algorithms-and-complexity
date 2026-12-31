// Exact rational true channel controls, including the zero-curvature sphere-pencil limit.
'use strict';
const abs=x=>x<0n?-x:x;
function gcd(a,b){a=abs(a);b=abs(b);while(b){let t=a%b;a=b;b=t}return a||1n}
function R(a,b=1n){a=BigInt(a);b=BigInt(b);if(b===0n)throw Error('zero');if(b<0n){a=-a;b=-b}let g=gcd(a,b);return [a/g,b/g]}
const Z=R(0),O=R(1),A=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),N=a=>[-a[0],a[1]],S=(a,b)=>A(a,N(b)),M=(a,b)=>R(a[0]*b[0],a[1]*b[1]),D=(a,b)=>R(a[0]*b[1],a[1]*b[0]),sg=a=>a[0]<0n?-1:a[0]>0n?1:0,eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];
let ncheck=0;function ck(x,msg){ncheck++;if(!x)throw Error(msg+':'+ncheck)}
const ij=[];for(let s=0;s<=3;s++)for(let i=0;i<=s;i++)ij.push([i,s-i]);const ix=(i,j)=>ij.findIndex(a=>a[0]===i&&a[1]===j);
function J(a){return ij.map(([i,j])=>i+j===0?a:Z)}
function add(a,b){return a.map((x,i)=>A(x,b[i]))}
function neg(a){return a.map(N)}
function sub(a,b){return add(a,neg(b))}
function mul(a,b){let t=J(Z);for(let u=0;u<ij.length;u++)for(let v=0;v<ij.length;v++){let i=ij[u][0]+ij[v][0],j=ij[u][1]+ij[v][1];if(i+j<=3)t[ix(i,j)]=A(t[ix(i,j)],M(a[u],b[v]))}return t}
function inv(a){let c=D(O,a[0]),k=mul(sub(a,J(a[0])),J(c)),u=J(O),w=J(O);for(let i=1;i<=3;i++){w=mul(w,neg(k));u=add(u,w)}return mul(u,J(c))}
const div=(a,b)=>mul(a,inv(b)),C=x=>J(R(x)),xvar=(a,i,j)=>{let t=J(a);t[ix(i,j)]=O;return t};
const fact=[1n,1n,2n,6n],jet=(a,i,j)=>M(a[ix(i,j)],R(fact[i]*fact[j]));
const vadd=(a,b)=>a.map((x,i)=>A(x,b[i])),vsub=(a,b)=>a.map((x,i)=>S(x,b[i])),vscale=(a,c)=>a.map(x=>M(x,c)),dot=(a,b)=>a.reduce((s,x,i)=>A(s,M(x,b[i])),Z);
const Jdot=(a,b)=>a.reduce((z,x,i)=>add(z,mul(x,b[i])),J(Z));
function half(a){let aa=mul(a,a),d=add(C(1),aa);return [div(sub(C(1),aa),d),div(mul(C(2),a),d)]}

function isqrt(n){if(n<0n)throw Error('negative sqrt');if(n<2n)return n;let r=1n<<BigInt(Math.ceil(n.toString(2).length/2));while(true){let s=(r+n/r)/2n;if(s>=r)return r;r=s}}
function sqrtR(q){let a=isqrt(q[0]),b=isqrt(q[1]);ck(a*a===q[0]&&b*b===q[1],'rational exact speed');return R(a,b)}
const stats={banks:0,sites:0,pencilIdentities:0,zeroCurvatureCircleSites:0,straightLineSites:0,nonzeroCurvatureSites:0,arclengthPowerChecks:0,interiorValleyChecks:0,positiveHessianValleys:0};
function torus(X,Y){let [cu,su]=half(X),[cv,sv]=half(Y),rad=add(C(5),mul(C(2),cv));return [[mul(rad,cu),mul(rad,su),mul(C(2),sv)],[mul(cu,cv),mul(su,cv),sv]]}
function chart(kind,u,v){let U=xvar(u,1,0),V=xvar(v,0,1);if(kind===2){let [cv,sv]=half(V);return [[mul(C(3),cv),mul(C(3),sv),U],[cv,sv,C(0)]]}
 let [X,n]=torus(U,V);if(kind===0)return [X,n];
 let Y=X.map((q,i)=>sub(q,C([1n,-2n,3n][i]))),norm=Jdot(Y,Y),fac=div(mul(C(2),Jdot(Y,n)),norm);return [Y.map(q=>div(q,norm)),n.map((q,i)=>sub(q,mul(Y[i],fac)))];
}
const eqv=(a,b)=>a.every((q,i)=>eq(q,b[i]));
for(let kind=0;kind<3;kind++)for(let v of [R(0),R(1),R(-1),R(1,3),R(2,3),R(-3,4)]){
 let prior=null;
 for(let u of [R(-2,3),R(-1,4),R(0),R(1,5),R(3,4)]){
  let [X,nj]=chart(kind,u,v),vv=(i,j)=>X.map(q=>jet(q,i,j)),nn=(i,j)=>nj.map(q=>jet(q,i,j));
  let p=vv(0,0),ex=vv(1,0),ey=vv(0,1),xx=vv(2,0),xy=vv(1,1),yy=vv(0,2),xxx=vv(3,0),xxy=vv(2,1),n=nn(0,0),ndx=nn(1,0),ndy=nn(0,1);
  let G=dot(ex,ex),H=dot(ey,ey),speed=sqrtR(G),speedY=sqrtR(H),E=vscale(ex,D(O,speed)),Hy=vscale(ey,D(O,speedY));
  let K=D(dot(n,xx),G),L=D(dot(n,yy),H),Gx=M(R(2),dot(ex,xx)),Gy=M(R(2),dot(ex,xy));
  let Kx=D(S(A(dot(ndx,xx),dot(n,xxx)),M(K,Gx)),G),Ky=D(S(A(dot(ndy,xx),dot(n,xxy)),M(K,Gy)),G),kdiff=S(K,L);
  ck(eq(Kx,Z)&&!eq(kdiff,Z),'channel self derivative & nonumbilic');
  let U=vadd(vscale(p,K),n),Uy=vadd(vscale(p,Ky),vscale(ey,kdiff)),V=A(M(K,dot(p,p)),M(R(2),dot(n,p)));
  let Vy=A(A(M(Ky,dot(p,p)),M(R(2),M(K,dot(p,ey)))),M(R(2),A(dot(ndy,p),dot(n,ey))));
  ck(eq(A(S(M(K,dot(p,p)),M(R(2),dot(U,p))),V),Z),'true curvature sphere/plane');
  ck(eq(A(S(M(Ky,dot(p,p)),M(R(2),dot(Uy,p))),Vy),Z),'true derivative sphere/plane');
  let gradS=vscale(vsub(vscale(p,K),U),R(2)),gradT=vscale(vsub(vscale(p,Ky),Uy),R(2));
  ck(eqv(gradS,vscale(n,R(-2)))&&eqv(gradT,vscale(ey,M(R(-2),kdiff))),'exact independent gradients');
  ck(eq(dot(gradS,gradT),Z)&&sg(dot(gradT,gradT))>0,'transverse intersection');
  stats.pencilIdentities++;
  let Es=vsub(vscale(xx,D(O,G)),vscale(ex,D(dot(ex,xx),M(G,G)))),kg=dot(Es,Hy);
  if(prior){for(let k of ['K','Ky','V','Vy','kg'])ck(eq(({K,Ky,V,Vy,kg})[k],prior[k]),'fixed leaf scalar '+k);ck(eqv(U,prior.U)&&eqv(Uy,prior.Uy),'fixed leaf pencil centers');}
  else prior={K,Ky,V,Vy,kg,U,Uy};
  if(sg(K)===0){if(sg(Ky)===0){stats.straightLineSites++;ck(eq(kg,Z),'line total curvature zero')}else {stats.zeroCurvatureCircleSites++;ck(sg(kg)!==0,'zero normal-curvature circular leaf')}} else stats.nonzeroCurvatureSites++;
  let Hs=vsub(vscale(xy,D(O,M(speed,speedY))),vscale(ey,D(dot(ey,xy),M(speed,M(speedY,H))))),ns=vscale(ndx,D(O,speed));
  ck(eqv(Es,vadd(vscale(Hy,kg),vscale(n,K)))&&eqv(Hs,vscale(E,N(kg)))&&eqv(ns,vscale(E,N(K))),'Darboux frame');
  let vx1=D(dot(ex,xx),speed),vx2=S(D(A(dot(xx,xx),dot(ex,xxx)),speed),D(M(dot(ex,xx),dot(ex,xx)),M(G,speed)));
  for(let b of [[R(1),R(2),R(-3)],[R(-2),R(5),R(1)]]){
   let Y=X.map((q,i)=>sub(q,J(b[i]))),F=sub(Jdot(Y,Y),C(7)),fx=jet(F,1,0),fxx=jet(F,2,0),fxxx=jet(F,3,0),fs=D(fx,speed);
   let fsss=A(S(S(D(fxxx,M(G,speed)),D(M(R(3),M(fxx,vx1)),M(G,G))),D(M(fx,vx2),M(G,G))),D(M(R(3),M(fx,M(vx1,vx1))),M(M(G,G),speed)));
   ck(eq(fsss,N(M(A(M(K,K),M(kg,kg)),fs))),'actual ball power arclength third ODE');stats.arclengthPowerChecks++;
  }
  for(let rho of [R(1,100),R(-1,100)]){
   let b=vadd(p,vadd(vscale(n,R(1,100)),vscale(E,rho))),Yj=X.map((q,i)=>sub(q,J(b[i]))),F=Jdot(Yj,Yj),fy=jet(F,0,1),fx=jet(F,1,0),fyy=jet(F,0,2),fxy=jet(F,1,1),fxx=jet(F,2,0);
   ck(eq(fy,Z),'actual interior stationary direction');if(sg(fyy)<=0)continue;stats.positiveHessianValleys++;
   let mp=N(D(fxy,fyy)),t=dot(vsub(b,p),n),tprime=A(dot(vsub(b,p),ndx),M(mp,dot(vsub(b,p),ndy))),zprime=N(A(M(tprime,K),M(t,M(Ky,mp)))),gamx=D(dot(xy,ex),G),alph=D(dot(xx,ex),G);
   let wantD=A(N(D(M(K,K),R(2))),D(M(t,M(Ky,gamx)),fyy));
   ck(eq(zprime,M(wantD,fx)),'exact interior channel Z prime');
   let Zc=S(O,M(t,K)),Ccoef=S(alph,D(M(M(gamx,gamx),fx),fyy)),actual=A(fxx,M(fxy,mp));
   ck(eq(actual,A(M(R(2),M(G,Zc)),M(Ccoef,fx))),'exact interior Y prime');
   stats.interiorValleyChecks++;
  }
  stats.sites++;
 }
 stats.banks++;
}
console.log(JSON.stringify({assertions:ncheck,...stats}));
