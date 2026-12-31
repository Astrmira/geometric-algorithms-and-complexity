// Independent local arithmetic controls: degree-3 rational jets on true inverted torus,
// and synthetic clipped quadratic profiles with many actual clipping transitions.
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
const stats={physicalSites:0,physicalFocalChecks:0,bothRidgeNonzero:0,positiveOtherFocal:0,dupinZeroDerivativeControls:0,genericGraphSites:0,genericGraphFocalChecks:0,genericGraphPositiveOther:0,clippingProfiles:0,clippingTransitions:0,clippingSamples:0,mixedIdentityChecks:0};
for(let ctr of [[1n,-2n,3n],[4n,1n,-1n],[-3n,2n,4n]])for(let [u,v] of [[R(1,3),R(2,5)],[R(-2,3),R(1,4)],[R(3,5),R(-1,3)],[R(1,7),R(4,5)],[R(-3,4),R(-2,5)]]){
 let U=xvar(u,1,0),V=xvar(v,0,1),[cu,su]=half(U),[cv,sv]=half(V),rad=add(C(5),mul(C(2),cv));
 let X0=[mul(rad,cu),mul(rad,su),mul(C(2),sv)],Y=X0.map((x,i)=>sub(x,C(ctr[i]))),norm=Jdot(Y,Y),X=Y.map(x=>div(x,norm));
 let n0=[mul(cu,cv),mul(su,cv),sv],fac=div(mul(C(2),Jdot(Y,n0)),norm),nj=n0.map((x,i)=>sub(x,mul(Y[i],fac)));
 let vv=(i,j)=>X.map(t=>jet(t,i,j)),p=vv(0,0),nx=vv(1,0),ny=vv(0,1),n=nj.map(t=>jet(t,0,0)),xx=vv(2,0),xy=vv(1,1),yy=vv(0,2);
 let Gx=dot(nx,nx),Gy=dot(ny,ny),kx=D(dot(n,xx),Gx),ky=D(dot(n,yy),Gy);
 ck(eq(dot(n,n),O),'unit inversion normal');ck(eq(dot(n,nx),Z)&&eq(dot(n,ny),Z),'normal');ck(eq(dot(nx,ny),Z)&&eq(dot(n,xy),Z),'curvature lines');ck(!eq(kx,ky),'nonumbilic inversion');
 let kds=[];
 for(let dir=0;dir<2;dir++){
  let [i,j]=dir===0?[1,0]:[0,1],t=vv(i,j),tt=vv(2*i,2*j),ttt=vv(3*i,3*j),nd=nj.map(q=>jet(q,i,j)),G=dot(t,t),k=D(dot(n,tt),G),Gp=M(R(2),dot(t,tt));
  ck(nd.every((x,z)=>eq(x,M(N(k),t[z]))),'Weingarten direction');
  let kd=D(S(A(dot(nd,tt),dot(n,ttt)),M(k,Gp)),G);kds.push(kd);
  if(sg(k)===0)continue;
  let c=vadd(p,vscale(n,D(O,k))),delta=vsub(p,c),r2=dot(delta,delta);
  let FF=sub(Jdot(X.map((x,z)=>sub(x,J(c[z]))),X.map((x,z)=>sub(x,J(c[z])))),J(r2));
  ck(eq(jet(FF,0,0),Z)&&eq(jet(FF,1,0),Z)&&eq(jet(FF,0,1),Z),'true focal sphere boundary stationary');
  ck(eq(jet(FF,2*i,2*j),Z)&&eq(jet(FF,1,1),Z),'true focal diagonal & cross vanish');
  ck(eq(jet(FF,3*i,3*j),M(R(-2),M(D(O,k),M(G,kd)))),'third saddle/focal identity');
  ck((sg(jet(FF,3*i,3*j))!==0)===(sg(kd)!==0),'true focal third nonzero iff ridge-free');
  if(sg(jet(FF,2*j,2*i))>0)stats.positiveOtherFocal++;
  stats.physicalFocalChecks++;
 }
 if(kds.every(k=>sg(k)!==0))stats.bothRidgeNonzero++;
 // The inverted torus is a Dupin cyclide: both self-principal derivatives vanish.
 ck(kds.every(k=>sg(k)===0),'Dupin negative control');stats.dupinZeroDerivativeControls++;
 stats.physicalSites++;
}

// Genuine polynomial graph at the origin. At the origin the metric is identity
// with zero first derivatives and the diagonal Hessian has distinct entries,
// so principal-curvature directional derivatives are the two pure third jets.
// A reparametrization to curvature-line coordinates with same initial tangent
// leaves the third power derivative invariant at a focal point: grad=0 and
// Hessian row in that tangent direction is zero.
for(let [a,b] of [[1n,2n],[2n,1n],[-1n,-2n],[-2n,-1n],[1n,-2n],[-1n,2n]])for(let [cc,dd] of [[3n,5n],[-2n,7n],[4n,-3n]]){
 let xx=xvar(Z,1,0),yy=xvar(Z,0,1),x2=mul(xx,xx),y2=mul(yy,yy),x3=mul(x2,xx),y3=mul(y2,yy);
 // Mixed cubic terms are deliberately nonzero.
 let z=add(add(mul(J(R(a,2)),x2),mul(J(R(b,2)),y2)),add(add(mul(J(R(cc,6)),x3),mul(J(R(dd,6)),y3)),add(mul(J(R(7,2)),mul(x2,yy)),mul(J(R(-5,2)),mul(xx,y2)))));
 let X=[xx,yy,z];
 for(let dir=0;dir<2;dir++){
  let [i,j]=dir===0?[1,0]:[0,1],k=dir===0?a:b,kd=dir===0?cc:dd,c=[Z,Z,R(1,k)];
  let Y=X.map((x,t)=>sub(x,J(c[t]))),F=sub(Jdot(Y,Y),J(R(1,k*k)));
  ck(eq(jet(F,0,0),Z)&&eq(jet(F,1,0),Z)&&eq(jet(F,0,1),Z),'graph true sphere stationarity');
  ck(eq(jet(F,2*i,2*j),Z)&&eq(jet(F,1,1),Z),'graph zero focal row');
  ck(eq(jet(F,3*i,3*j),R(-2n*kd,k)),'graph third finite-type identity');
  ck(sg(jet(F,3*i,3*j))!==0,'genuine nonridge');
  if(sg(jet(F,2*j,2*i))>0) stats.genericGraphPositiveOther++;
  // Chain-rule correction of arbitrary acceleration and jerk is exactly zero.
  for(let acc of [[3n,4n],[-8n,1n],[7n,-9n]]){
   let row=[jet(F,i+1,j),jet(F,i,j+1)];
   ck(eq(A(M(row[0],R(acc[0])),M(row[1],R(acc[1]))),Z),'coordinate third correction zero');
  }
  stats.genericGraphFocalChecks++;
 }
 stats.genericGraphSites++;
}

// Non-spherical synthetic vertical profiles: p73 transfer requires true strips,
// this is only an independent arithmetic test of the exact clipped ODE algebra.
for(let n of [4,7,10,15,20,26]){
 const roots=Array.from({length:n},(_,i)=>R(i+1,n+1)),eps=R(1,10n**BigInt(n+1));
 let last=0;
 for(let i=0;i<=2*n+1;i++){
  let x=R(2*i+1,4*(n+1)),X=xvar(x,1,0),m0=J(eps);for(let r of roots)m0=mul(m0,sub(X,J(r)));
  let g0=add(add(C(-5),X),mul(X,X)),m=jet(m0,0,0),mp=jet(m0,1,0),mpp=jet(m0,2,0),g=jet(g0,0,0),gp=jet(g0,1,0),gpp=jet(g0,2,0),inside=sg(m)>0;
  let mi=inside?m:Z,mpi=inside?mp:Z,diff=S(mi,m);
  let Gy=diff,Fx=S(gp,M(diff,mp)),Fxx=S(A(gpp,M(mp,mp)),M(diff,mpp));
  let gmin=A(g,M(R(1,2),M(diff,diff))),gminp=Fx,gminpp=inside?gpp:Fxx;
  let gammaX=N(D(mp,gp)),gammaY=N(M(gammaX,N(mp))); // = -mp²/gp
  ck(eq(N(mp),A(M(gammaX,Fx),M(gammaY,Gy))),'mixed identity at min');stats.mixedIdentityChecks++;
  for(let yp of [R(-1,3),Z,R(1,4),O]){
   let dy=S(yp,m),fx=S(gp,M(dy,mp));
   ck(eq(N(mp),A(M(gammaX,fx),M(gammaY,dy))),'mixed identity arbitrary y');stats.mixedIdentityChecks++;
  }
  let B=inside?M(gammaX,gammaX):Z;
  ck(eq(gminpp,S(Fxx,M(B,M(gminp,gminp)))),'clipped Riccati');
  ck(sg(gmin)<0&&sg(Fxx)>0&&sg(gminp)>0,'convex profile and fixed depth');
  ck(eq(mpi,inside?M(N(gammaX),gminp):Z),'minimizer derivative');
  let p=inside?Z:N(m),pp=inside?Z:N(mp);
  ck(eq(pp,inside?Z:A(M(gammaX,gminp),M(gammaY,p))),'boundary inward derivative');
  if(i&&last!==sg(m))stats.clippingTransitions++;last=sg(m);stats.clippingSamples++;
 }
 stats.clippingProfiles++;
}
console.log(JSON.stringify({assertions:ncheck,...stats}));
