"use strict";
const gcd=(a,b)=>{if(a<0n)a=-a;if(b<0n)b=-b;while(b){let t=a%b;a=b;b=t;}return a||1n;};
function F(n,d=1n){n=BigInt(n);d=BigInt(d);if(!d)throw Error("zero denominator");if(d<0n){n=-n;d=-d;}let g=gcd(n,d);return [n/g,d/g];}
const Z=F(0),O=F(1),T=F(2),add=(a,b)=>F(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>F(-a[0],a[1]),sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>F(a[0]*b[0],a[1]*b[1]),div=(a,b)=>F(a[0]*b[1],a[1]*b[0]),sq=a=>mul(a,a),eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];
const zeros=n=>Array.from({length:n},()=>Z),unit=(n,i)=>Array.from({length:n},(_,j)=>j===i?O:Z),dot=(a,b)=>a.reduce((s,x,i)=>add(s,mul(x,b[i])),Z),norm=a=>dot(a,a),plus=(a,b)=>a.map((x,i)=>add(x,b[i])),minus=(a,b)=>a.map((x,i)=>sub(x,b[i])),scale=(a,t)=>a.map(x=>mul(x,t)),cat=(a,b)=>a.concat(b),pow=(a,n)=>F(a[0]**BigInt(n),a[1]**BigInt(n));

let counter={assertions:0,veroneseBanks:0,analyticJetRanks:0,exactStereographicPoints:0,quadraticCoefficientRanks:0,genuineEllipsoidBalls:0,ellipsoidPowerChecks:0,insideEllipsoidChecks:0,outsideEllipsoidChecks:0,arbitraryActualBalls:0,arbitraryBallPowerChecks:0,nonconvexActualQuadraticBanks:0,negativeDirectionHits:0,actualFaceEndpointPowers:0,dyadicShellChecks:0};
function ck(ok,m){counter.assertions++;if(!ok)throw Error(m);}
function qck(a,b,m){ck(eq(a,b),m);}
function vck(a,b,m){for(let i=0;i<a.length;i++)qck(a[i],b[i],m+"["+i+"]");}
const abs=a=>a[0]<0n?neg(a):a,le=(a,b)=>a[0]*b[1]<=b[0]*a[1],lt=(a,b)=>a[0]*b[1]<b[0]*a[1],mx=(a,b)=>le(a,b)?b:a,mn=(a,b)=>le(a,b)?a:b;
function rank(rows,n){let A=rows.map(r=>r.slice()),r=0;for(let j=0;j<n&&r<A.length;j++){let k=r;while(k<A.length&&!A[k][j][0])k++;if(k===A.length)continue;[A[r],A[k]]=[A[k],A[r]];let t=A[r][j];for(let i=j;i<n;i++)A[r][i]=div(A[r][i],t);for(let i=r+1;i<A.length;i++)if(A[i][j][0]){let t0=A[i][j];for(let l=j;l<n;l++)A[i][l]=sub(A[i][l],mul(t0,A[r][l]));}r++;}return r;}
const outer=(a,b)=>a.flatMap(x=>b.map(y=>mul(x,y))),eye=n=>Array.from({length:n*n},(_,j)=>j%n===Math.floor(j/n)?O:Z);
const tr=(M,n)=>{let a=Z;for(let i=0;i<n;i++)a=add(a,M[i*n+i]);return a;};
const matv=(M,x)=>{let n=x.length;return Array.from({length:n},(_,i)=>dot(M.slice(n*i,n*(i+1)),x));};
const quad=(M,x)=>dot(x,matv(M,x));
function setup(m){let n=m+1,I=eye(n),E=outer(unit(n,0),unit(n,0)),N=minus(E,scale(I,F(1,n))),rho=F(n-1,n),proj=M=>minus(M,scale(N,div(dot(M,N),rho)));return {m,n,I,N,rho,proj};}
function ver(B,x){let {n,I,N,rho,proj}=B,u=cat(x,[O]),uu=norm(u),P=scale(outer(u,u),div(O,uu)),V=minus(P,scale(I,F(1,n))),t=div(dot(V,N),rho),Y=scale(minus(V,scale(N,t)),div(O,sub(O,t)));
 qck(tr(V,n),Z,"tracefree unit-sphere embedded projector");qck(norm(V),rho,"constant Frobenius sphere");ck(lt(t,O),"pole avoided");qck(dot(Y,N),Z,"physical Euclidean stereographic tangent hyperplane");
 let yy=norm(Y),inv=scale(plus(scale(Y,mul(T,rho)),scale(N,sub(yy,rho))),div(O,add(yy,rho)));vck(inv,V,"exact stereographic inverse");qck(yy,mul(rho,div(add(O,t),sub(O,t))),"exact stereographic norm");
 let den=O;for(let i=1;i<x.length;i++)den=add(den,sq(x[i]));let fac=div(add(yy,rho),uu);qck(fac,div(mul(T,sq(rho)),den),"explicit positive multiplier");counter.exactStereographicPoints++;return {u,uu,Y,fac};}
function mapQ(B,Q){let {n,I,N,rho,proj}=B,d=div(tr(Q,n),F(n)),Q0=minus(Q,scale(I,d)),w=dot(Q0,N),A=add(w,d),b=scale(proj(Q0),rho),E=mul(rho,sub(d,w));
 qck(A,Q[0],"coefficient A equals Q11");qck(dot(b,N),Z,"linear sphere coefficient in tangent space");return {A,b,E};}
function invQ(B,A,b,E){let {n,I,N,rho}=B,d=div(add(A,div(E,rho)),T),w=div(sub(A,div(E,rho)),T),Q0=plus(scale(b,div(O,rho)),scale(N,div(w,rho)));
 return plus(Q0,scale(I,d));}
function fq(P,Y){return add(add(mul(P.A,norm(Y)),mul(T,dot(P.b,Y))),P.E);}
function trueBalls(B,Q,points){
 let P=mapQ(B,Q);ck(P.A[0]>0n,"positive true ball coefficient");let C=scale(P.b,neg(div(O,P.A))),r2=sub(norm(C),div(P.E,P.A));ck(r2[0]>0n,"positive genuine Euclidean ball radius squared");
 vck(invQ(B,P.A,P.b,P.E),Q,"exact linear coefficient inverse");
 for(let v of points){let q=quad(Q,v.u),f=fq(P,v.Y),actual=mul(P.A,sub(norm(minus(v.Y,C)),r2));
 qck(f,mul(v.fac,q),"exact homogeneous ellipsoid or quadric trace");qck(f,actual,"exact ordinary Euclidean sphere power");ck((f[0]<0n)===(q[0]<0n)&&(f[0]<=0n)===(q[0]<=0n),"true open and closed membership");}
 return P;
}
let seed=217;function rn(){seed=(1664525*seed+1013904223)>>>0;return (seed%13)-6;}
for(let m=2;m<=6;m++){
 let B=setup(m),n=B.n,basis=[];for(let i=0;i<n;i++)for(let j=i;j<n;j++){let Q=zeros(n*n);Q[i*n+j]=O;Q[j*n+i]=O;basis.push(Q);}
 let mapped=basis.map(Q=>{let p=mapQ(B,Q);return cat([p.A],cat(p.b,[p.E]));});
 ck(rank(mapped,n*n+2)===basis.length,"linear power coefficient feature isomorphism");counter.quadraticCoefficientRanks++;
 let xs=Array.from({length:24},(_,k)=>Array.from({length:m},(_,i)=>F((i*5+k*3)%11-5,i+k+3))),pts=xs.map(x=>ver(B,x));counter.veroneseBanks++;
 for(let x of xs.slice(0,9)){
  let v=ver(B,x),den=O;for(let i=1;i<m;i++)den=add(den,sq(x[i]));let g=mul(T,sq(B.rho)),h=v.fac,Di=x.map((a,i)=>i?mul(T,a):Z),hd=Di.map(a=>neg(div(mul(g,a),sq(den)))),
    hdd=Array.from({length:m},(_,i)=>Array.from({length:m},(_,j)=>sub(div(mul(T,mul(g,mul(Di[i],Di[j]))),mul(sq(den),den)),i===j&&i?div(mul(T,g),sq(den)):Z)));
  let rows=basis.map(Q=>{
    let q=quad(Q,v.u),qd=scale(matv(Q,v.u).slice(0,m),T),out=[mul(h,q)];
    for(let i=0;i<m;i++)out.push(add(mul(h,qd[i]),mul(hd[i],q)));
    for(let i=0;i<m;i++)for(let j=i;j<m;j++)out.push(add(add(mul(h,mul(T,Q[i*n+j])),mul(hdd[i][j],q)),add(mul(hd[i],qd[j]),mul(hd[j],qd[i]))));
    qck(out[0],fq(mapQ(B,Q),v.Y),"actual multiplied quadratic value");return out;
  });
  ck(rank(rows,basis.length)===basis.length,"full value/second jet rank, I^(2)=0");counter.analyticJetRanks++;
 }
 for(let bank=0;bank<12;bank++){
  let U=Array.from({length:m},(_,i)=>Array.from({length:m},(_,j)=>j<i?Z:(i===j?F(2+i):F(rn(),3+j)))),A=[];
  for(let i=0;i<m;i++)for(let j=0;j<m;j++)A.push(U.reduce((s,row)=>add(s,mul(row[i],row[j])),Z));
  let c=Array.from({length:m},(_,i)=>F(rn(),i+4)),Ac=matv(A,c),r2=F(bank+1,2);
  let Q=[];for(let i=0;i<n;i++)for(let j=0;j<n;j++)Q.push(i<m&&j<m?A[i*m+j]:i===m&&j===m?sub(dot(c,Ac),r2):neg(Ac[i===m?j:i]));
  let vcenter=ver(B,c),on=quad(Q,vcenter.u);qck(on,neg(r2),"ellipse center strictly in true parameter ellipsoid");
  let all=pts.concat([vcenter]);trueBalls(B,Q,all);counter.genuineEllipsoidBalls++;counter.ellipsoidPowerChecks+=all.length;
  for(let v of all){if(quad(Q,v.u)[0]<0n)counter.insideEllipsoidChecks++;else counter.outsideEllipsoidChecks++;}
 }
 for(let bank=0;bank<12;bank++){
  let C0=[];for(let i=0;i<n;i++)for(let j=0;j<n;j++)C0.push(Z);for(let i=0;i<n;i++)for(let j=i;j<n;j++){let v=F(rn(),1+i+j);C0[i*n+j]=v;C0[j*n+i]=v;}
  let d=div(tr(C0,n),F(n)),C=B.proj(minus(C0,scale(B.I,d))),r2=F(bank+1,3),A=O,b=scale(C,F(-1)),E=sub(norm(C),r2),Q=invQ(B,A,b,E),px=mapQ(B,Q);
  qck(px.A,O,"arbitrary actual ball inverse A");vck(px.b,b,"arbitrary actual center inverse B");qck(px.E,E,"arbitrary actual ball radius inverse");
  for(let v of pts){let p=sub(norm(minus(v.Y,C)),r2);qck(p,mul(v.fac,quad(Q,v.u)),"arbitrary actual ambient ball exact quadratic inverse");counter.arbitraryBallPowerChecks++;}
  counter.arbitraryActualBalls++;
 }
 // Nonconvex negative coordinate and oblique direction certificates on actual u cube.
 for(let typ=0;typ<2;typ++)for(let bank=0;bank<5;bank++){
  let Q=zeros(n*n);Q[0]=O;Q[n+1]=F(-2);Q[n*n-1]=F(-1,3);if(typ){Q[1]=Q[n]=F(2);}
  let w=typ?cat([O,F(-1)],zeros(m-2)):unit(m,1),w0=cat(w,[Z]);ck(quad(Q,w0)[0]<0n,"true negative obstruction direction");
  let all=[];for(let j=0;j<25;j++){let x=Array.from({length:m},(_,i)=>F((j*3+i*5+bank)%11,10));all.push(ver(B,x));}
  trueBalls(B,Q,all);counter.nonconvexActualQuadraticBanks++;
  for(let v of all){
   let x=v.u.slice(0,m),q=quad(Q,v.u);if(q[0]>=0n)continue;let lo=null,hi=null;
   for(let i=0;i<m;i++)if(w[i][0]){let a=div(neg(x[i]),w[i]),b=div(sub(O,x[i]),w[i]),a0=mn(a,b),b0=mx(a,b);lo=lo===null?a0:mx(lo,a0);hi=hi===null?b0:mn(hi,b0);}
   ck(le(lo,Z)&&le(Z,hi),"actual line segment inside unit cube");
   let e0=plus(x,scale(w,lo)),e1=plus(x,scale(w,hi));
   ck(e0.some(a=>eq(a,Z)||eq(a,O))&&e1.some(a=>eq(a,Z)||eq(a,O)),"actual line endpoints on cube faces");
   let q0=quad(Q,cat(e0,[O])),q1=quad(Q,cat(e1,[O]));ck(le(mn(q0,q1),q)&&mn(q0,q1)[0]<0n,"strict concave quadratic hit has actual face endpoint");
   for(let e of [e0,e1]){let vv=ver(B,e);qck(fq(mapQ(B,Q),vv.Y),mul(vv.fac,quad(Q,vv.u)),"face actual ordinary sphere power");counter.actualFaceEndpointPowers++;}
   counter.negativeDirectionHits++;
  }
 }
 // Dyadic-shell homothety pointwise bounds and exact volume scale.
 for(let j=1;j<=12;j++)for(let axis=0;axis<m;axis++)for(let sign of [-1,1]){
  let M=F((2n**BigInt(j))*3n,4n),v=zeros(m);v[axis]=mul(F(sign),M);
  for(let z=0;z<15;z++){let x=scale(Array.from({length:m},(_,i)=>F((z*3+i*7)%17-8,8)),M),y=plus(scale(v,F(3,4)),scale(x,F(1,4)));
   let inf=y.reduce((s,a)=>mx(s,abs(a)),Z);ck(le(div(M,T),inf)&&le(inf,M),"actual shell homothety point has radial bounds");
   ck(le(F(2n**BigInt(j-1)),M)&&le(M,F(2n**BigInt(j))),"outer radius dyadic interval");
   counter.dyadicShellChecks++;
  }
 }
}
console.log(JSON.stringify(counter,null,2));
