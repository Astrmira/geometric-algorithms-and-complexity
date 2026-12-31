"use strict";
const gcd=(a,b)=>{if(a<0n)a=-a;if(b<0n)b=-b;while(b){let t=a%b;a=b;b=t;}return a||1n;};
function F(n,d=1n){n=BigInt(n);d=BigInt(d);if(!d)throw Error("zero denominator");if(d<0n){n=-n;d=-d;}let g=gcd(n,d);return [n/g,d/g];}
const Z=F(0),O=F(1),T=F(2),add=(a,b)=>F(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>F(-a[0],a[1]),sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>F(a[0]*b[0],a[1]*b[1]),div=(a,b)=>F(a[0]*b[1],a[1]*b[0]),sq=a=>mul(a,a),eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];
const zeros=n=>Array.from({length:n},()=>Z),unit=(n,i)=>Array.from({length:n},(_,j)=>j===i?O:Z),dot=(a,b)=>a.reduce((s,x,i)=>add(s,mul(x,b[i])),Z),norm=a=>dot(a,a),plus=(a,b)=>a.map((x,i)=>add(x,b[i])),minus=(a,b)=>a.map((x,i)=>sub(x,b[i])),scale=(a,t)=>a.map(x=>mul(x,t)),cat=(a,b)=>a.concat(b),pow=(a,n)=>F(a[0]**BigInt(n),a[1]**BigInt(n));

let counter={assertions:0,sourceBoundaryBanks:0,boundaryR1:0,boundaryR2:0,boundaryR3:0,boundaryR4:0,realPerturbedEllipsePatterns:0,actualOrthantSpherePowers:0,orthantWeights:0,reconstructedTrueSpherePowers:0,reconstructedBoundaryEqualities:0,strictOffBoundaryChecks:0,determinantIdentities:0,determinantSignChecks:0};
function ck(ok,m){counter.assertions++;if(!ok)throw Error(m);}
function qck(a,b,m){ck(eq(a,b),m);}
function vck(a,b,m){for(let i=0;i<a.length;i++)qck(a[i],b[i],m+"["+i+"]");}
const abs=a=>a[0]<0n?neg(a):a,le=(a,b)=>a[0]*b[1]<=b[0]*a[1],lt=(a,b)=>a[0]*b[1]<b[0]*a[1],mn=(a,b)=>le(a,b)?a:b;
function rref(A,n){A=A.map(r=>r.slice());let piv=[],r=0;for(let j=0;j<n&&r<A.length;j++){let k=r;while(k<A.length&&!A[k][j][0])k++;if(k===A.length)continue;[A[r],A[k]]=[A[k],A[r]];let t=A[r][j];A[r]=A[r].map(x=>div(x,t));for(let i=0;i<A.length;i++)if(i!==r&&A[i][j][0])A[i]=minus(A[i],scale(A[r],A[i][j]));piv.push(j);r++;}return {A,piv};}
function rank(A,n){return rref(A,n).piv.length;}
function solveUnder(A,b,n){let rr=rref(A.map((r,i)=>cat(r,[b[i]])),n);ck(rr.piv.length===A.length,"independent boundary evaluations");let x=zeros(n);for(let i=0;i<rr.piv.length;i++)x[rr.piv[i]]=rr.A[i][n];return x;}
function det(A){A=A.map(r=>r.slice());let d=O,n=A.length;for(let j=0;j<n;j++){let k=j;while(k<n&&!A[k][j][0])k++;if(k===n)return Z;if(k!==j){[A[j],A[k]]=[A[k],A[j]];d=neg(d);}let t=A[j][j];d=mul(d,t);for(let i=j+1;i<n;i++)if(A[i][j][0]){let s=div(A[i][j],t);for(let l=j;l<n;l++)A[i][l]=sub(A[i][l],mul(s,A[j][l]));}}return d;}
const phi=(p)=>[O,p[0],p[1],sq(p[1]),sq(p[0])],qval=(q,p)=>dot(q,phi(p)),G=x=>cat([O],cat(x,[norm(x)])),powval=(w,x)=>add(dot(w,cat([O],x)),norm(x));
function powerFromQ(q,eps){return [q[0],q[1],q[2],div(sub(q[3],O),eps)];}
function sphere(w){let c=scale(w.slice(1),F(-1,2)),r2=sub(norm(c),w[0]);ck(r2[0]>0n,"genuine positive actual ball radius");return {c,r2};}
function xy(t){return [div(sub(O,sq(t)),add(O,sq(t))),div(mul(T,t),add(O,sq(t)))];}
for(let [h,k,a,b] of [[Z,Z,O,O],[F(1,3),F(-2,5),F(3,2),F(1,2)],[F(-2,3),F(1,5),F(2,3),F(7,4)],[F(5,4),F(3,2),F(7,5),F(8,9)]]){
 let trans=p=>[add(h,mul(a,p[0])),add(k,mul(b,p[1]))],C=div(sq(a),sq(b)),q=[sub(add(sq(h),mul(C,sq(k))),sq(a)),mul(F(-2),h),mul(F(-2),mul(C,k)),C,O];
 // Four real boundary vertices give rank4; second bank uses four generic rational circle sites.
 for(let bank=0;bank<2;bank++){
  let unitB=bank===0?[[O,Z],[F(-1),Z],[Z,O],[Z,F(-1)]]:[xy(F(-2)),xy(F(-1,3)),xy(F(1,4)),xy(F(3,2))];
  ck(rank(unitB.map(p=>phi(trans(p)).slice(0,4)),4)===4,"original four boundary tangent evaluation rank");
  let other=[[Z,Z],[F(1,3),F(1,2)],[F(-1,5),F(2,3)],[F(3,2),F(1,4)],[F(-2),F(1)],[F(2,3),F(-3,2)]].map(trans);
  for(let r=1;r<=4;r++){
   let boundary=unitB.slice(0,r).map(trans),P=boundary.concat(other),rrows=boundary.map(p=>phi(p).slice(0,4));ck(rank(rrows,4)===r,"source normalized eval rank r");
   for(let p of boundary)qck(qval(q,p),Z,"exact original ellipse boundary");
   for(let p of other)ck(qval(q,p)[0]!==0n,"strict nonboundary original label");
   let hs=[],ss=[];for(let mask=0;mask<2**r;mask++){let signs=Array.from({length:r},(_,j)=>F(mask&(1<<j)?-1:1)),dv=solveUnder(rrows,signs,4);hs.push(cat(dv,[Z]));ss.push(signs);}
   let eta=F(1,4),perturbs;
   while(true){
    perturbs=hs.map(dv=>plus(q,scale(dv,eta)));
    if(perturbs.every(qp=>qp[3][0]>0n&&sub(add(sq(div(qp[1],T)),div(sq(qp[2]),mul(F(4),qp[3]))),qp[0])[0]>0n&&other.every(p=>(qval(qp,p)[0]<0n)===(qval(q,p)[0]<0n)&&qval(qp,p)[0]!==0n)))break;
    eta=div(eta,T);
   }
   let eps=F(1,4);
   while(!perturbs.every(qp=>P.every(p=>{let f=qval(qp,p),t=mul(sq(eps),sq(sq(p[1])));return lt(t,div(abs(f),T));})))eps=div(eps,T);
   let X=P.map(p=>[p[0],p[1],mul(eps,sq(p[1]))]);ck(rank(X.slice(0,r).map(x=>cat([O],x)),4)===r,"target actual affine rank");
   let weights=[],ws=[];
   for(let i=0;i<perturbs.length;i++){
    let qp=perturbs[i],w=powerFromQ(qp,eps),B=sphere(w);ws.push(w);counter.realPerturbedEllipsePatterns++;
    for(let j=0;j<P.length;j++){
     let q0=qval(qp,P[j]),f=powval(w,X[j]);qck(f,add(q0,mul(sq(eps),sq(sq(P[j][1])))),"exact true parabolic cylinder ellipse power");
     qck(f,sub(norm(minus(X[j],B.c)),B.r2),"actual true representative sphere");ck((f[0]<0n)===(q0[0]<0n)&&f[0]!==0n,"strict finite orthant sign");counter.actualOrthantSpherePowers++;
    }
    // Product convex weights cancel the explicit common small quartic boundary residual.
    let wgt=O;for(let j=0;j<r;j++){let z=div(mul(sq(eps),sq(sq(boundary[j][1]))),eta);ck(lt(z,O),"strict orthants contain cancellation");wgt=mul(wgt,div(sub(O,mul(ss[i][j],z)),T));}
    ck(wgt[0]>0n,"strictly positive convex weight");weights.push(wgt);counter.orthantWeights++;
   }
   qck(weights.reduce(add,Z),O,"convex weights sum one");let w0=ws.reduce((a,w,i)=>plus(a,scale(w,weights[i])),zeros(4));
   // All averaged off-boundary linear inequalities remain strict.
   if(r===1){let r2=sub(norm(scale(w0.slice(1),F(-1,2))),w0[0]);if(!r2[0]){let step=F(1,10),w1;while(true){w1=w0.slice();w1[1]=add(w1[1],step);w1[0]=sub(w1[0],mul(step,X[0][0]));if(other.every((p,j)=>(powval(w1,X[r+j])[0]<0n)===(qval(q,p)[0]<0n)&&powval(w1,X[r+j])[0]!==0n))break;step=div(step,T);}w0=w1;}}
   let B0=sphere(w0);
   for(let j=0;j<r;j++){qck(powval(w0,X[j]),Z,"true reconstructed exact boundary power");qck(norm(minus(X[j],B0.c)),B0.r2,"actual reconstructed sphere passes boundary label");counter.reconstructedBoundaryEqualities++;}
   for(let j=r;j<P.length;j++){let f=powval(w0,X[j]),v=qval(q,P[j]);ck((f[0]<0n)===(v[0]<0n)&&f[0]!==0n,"convexity preserves exact off-boundary sign");counter.strictOffBoundaryChecks++;}
   counter.reconstructedTrueSpherePowers++;
   if(r===4){let AR=X.slice(0,4).map(x=>cat([O],x)),sol=solveUnder(AR,X.slice(0,4).map(x=>neg(norm(x))),4);vck(sol,w0,"unique actual affine-independent sphere coefficients");
    let dp=det(rrows),dx=det(AR);ck(dp[0]!==0n&&dx[0]!==0n,"actual determinant scales nonzero");
    for(let j=4;j<P.length;j++){
     let d1=det(P.slice(0,4).concat([P[j]]).map(phi)),d2=det(X.slice(0,4).concat([X[j]]).map(G));
     qck(d1,mul(dp,qval(q,P[j])),"exact source determinant side identity");qck(d2,mul(dx,powval(w0,X[j])),"exact target determinant sphere identity");
     ck((d1[0]*dp[0]>0n)===(d2[0]*dx[0]>0n),"partial oriented incidence correspondence");counter.determinantIdentities+=2;counter.determinantSignChecks++;
    }
   }
   counter.sourceBoundaryBanks++;counter["boundaryR"+r]++;
  }
 }
}
console.log(JSON.stringify(counter,null,2));
