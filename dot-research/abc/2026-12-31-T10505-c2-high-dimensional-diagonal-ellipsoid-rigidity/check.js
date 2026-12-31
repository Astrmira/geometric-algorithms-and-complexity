"use strict";
const gcd=(a,b)=>{if(a<0n)a=-a;if(b<0n)b=-b;while(b){let t=a%b;a=b;b=t;}return a||1n;};
function F(n,d=1n){n=BigInt(n);d=BigInt(d);if(!d)throw Error("zero denominator");if(d<0n){n=-n;d=-d;}let g=gcd(n,d);return [n/g,d/g];}
const Z=F(0),O=F(1),T=F(2),add=(a,b)=>F(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>F(-a[0],a[1]),sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>F(a[0]*b[0],a[1]*b[1]),div=(a,b)=>F(a[0]*b[1],a[1]*b[0]),sq=a=>mul(a,a),eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];
const zeros=n=>Array.from({length:n},()=>Z),unit=(n,i)=>Array.from({length:n},(_,j)=>j===i?O:Z),dot=(a,b)=>a.reduce((s,x,i)=>add(s,mul(x,b[i])),Z),norm=a=>dot(a,a),plus=(a,b)=>a.map((x,i)=>add(x,b[i])),minus=(a,b)=>a.map((x,i)=>sub(x,b[i])),scale=(a,t)=>a.map(x=>mul(x,t)),cat=(a,b)=>a.concat(b),pow=(a,n)=>F(a[0]**BigInt(n),a[1]**BigInt(n));




let maxerrs=[Z,Z,Z,Z];function errRatio(i,e,t){let q=div(abs(e),sq(t)); if(lt(maxerrs[i],q))maxerrs[i]=q;}

function ck(ok,m){counter.assertions++;if(!ok)throw Error(m);}
function qck(a,b,m){ck(eq(a,b),m);}
const abs=a=>a[0]<0n?neg(a):a,le=(a,b)=>a[0]*b[1]<=b[0]*a[1],lt=(a,b)=>a[0]*b[1]<b[0]*a[1],sgn=a=>a[0]===0n?0:a[0]>0n?1:-1;
const tr=A=>A[0].map((_,i)=>A.map(r=>r[i])),mv=(A,x)=>A.map(r=>dot(r,x)),mm=(A,B)=>A.map(r=>tr(B).map(s=>dot(r,s)));
function rref(A,n){A=A.map(r=>r.slice());let piv=[],r=0;for(let j=0;j<n&&r<A.length;j++){let k=r;while(k<A.length&&!A[k][j][0])k++;if(k===A.length)continue;[A[r],A[k]]=[A[k],A[r]];let t=A[r][j];A[r]=A[r].map(x=>div(x,t));for(let i=0;i<A.length;i++)if(i!==r&&A[i][j][0])A[i]=minus(A[i],scale(A[r],A[i][j]));piv.push(j);r++;}return {A,piv};}
function solve(A,b){let n=A.length,R=rref(A.map((r,i)=>cat(r,[b[i]])),n);ck(R.piv.length===n,"invertible actual interpolation");return R.A.map(r=>r[n]);}
function inv(A){let n=A.length,R=rref(A.map((r,i)=>cat(r,unit(n,i))),n);ck(R.piv.length===n,"invertible homogeneous frame");return R.A.map(r=>r.slice(n));}
function rank(A,n){return rref(A,n).piv.length;}
function det(A){A=A.map(r=>r.slice());let d=O,n=A.length;for(let j=0;j<n;j++){let k=j;while(k<n&&!A[k][j][0])k++;if(k===n)return Z;if(k!==j){[A[j],A[k]]=[A[k],A[j]];d=neg(d);}let t=A[j][j];d=mul(d,t);for(let i=j+1;i<n;i++)if(A[i][j][0]){let s=div(A[i][j],t);for(let l=j;l<n;l++)A[i][l]=sub(A[i][l],mul(s,A[j][l]));}}return d;}
function combos(xs,k){let out=[];function rec(i,a){if(a.length===k){out.push(a.slice());return;}for(let j=i;j<=xs.length-(k-a.length);j++){a.push(xs[j]);rec(j+1,a);a.pop();}}rec(0,[]);return out;}

let counter={assertions:0,dimensionsTested:0,baselineRoleBanks:0,baselineIndependentCombinations:0,actualGenericLFeatureSets:0,actualMixedEllipsoidBoundarySets:0,actualStrictPhysicalOffSigns:0,positiveFrames:0,firstRatioOrders:0,secondRatioOrders:0,sourceIndependentPairChecks:0,actualHighDimThinPowerChecks:0,quadraticMonomialKernelChecks:0,physicalRankCarrierBanks:0,exactLorentzPullbackChecks:0,actualPlaneCarrierPoints:0,actualSphereCarrierPoints:0,shatteredBoundaryStocks:0,actualAllShatterPatterns:0,actualShatterSphereSigns:0,highDimSourceRatioTies:0,highDimTiedTargetSplits:0,highDimStrictLRestrictions:0};
const Bm=p=>[O,...p,...p.slice(1).map(sq)],Am=p=>cat(Bm(p),[sq(p[0])]),Ph=p=>[O,...p,...p.map(sq)],Gm=p=>cat([O],cat(p,[norm(p)]));
function stereo(t){let n=norm(t),D=add(O,n);return cat(scale(t,div(T,D)),[div(sub(O,n),D)]);}
function fitM(P){return cat(solve(P.map(Bm),P.map(p=>neg(sq(p[0])))),[O]);}
function okM(q,m){let C=[O,...q.slice(m+1,2*m)];if(C.some(c=>c[0]<=0n))return false;
 let h=C.map((c,i)=>neg(div(q[i+1],mul(T,c)))),r=sub(C.reduce((a,c,i)=>add(a,mul(c,sq(h[i]))),Z),q[0]);return r[0]>0n&&C.every((c,i)=>le(div(r,c),sq(sub(F(4),abs(h[i])))));}
function sphereM(P){let q=solve(P.map(x=>cat([O],x)),P.map(x=>neg(norm(x)))),c=scale(q.slice(1),neg(F(1,2))),r2=sub(norm(c),q[0]);ck(r2[0]>0n,"actual high-dimensional sphere has positive radius");return {c,r2};}
function liftM(p,t){return cat(p,p.slice(1).map(x=>mul(t,sq(x))));}
let seed=508;function rn(){seed=(1664525*seed+1013904223)>>>0;return Number(seed%199)-99;}
function grid(m,vals){let out=[];function rec(a){if(a.length===m){out.push(a);return;}for(let x of vals)rec(a.concat([x]));}rec([]);return out;}
for(let m of [3,4]){
 let L=2*m+1,d=2*m-1,roles=L+2,base=[];
 for(let i=0;i<m;i++){base.push(unit(m,i));base.push(scale(unit(m,i),neg(O)));}
 ck(rank(base.map(Bm),L-1)===L-1,"all ± axis boundary B rows independent");
 let pool=grid(m-1,[F(-3),F(-2),F(-1),F(-2,3),F(1,4),F(2,5),O,F(3,2),F(2)]).map(stereo);
 for(let p of pool){let test=base.concat([p]);if(combos(test,L-1).every(Q=>rank(Q.map(Bm),L-1)===L-1))base=test;if(base.length===roles)break;}
 ck(base.length===roles,"true sphere baseline all-role genericity");
 for(let Q of combos(base,L-1)){ck(det(Q.map(Bm))[0]!==0n,"every high-dimensional mixed-role boundary independent");counter.baselineIndependentCombinations++;}
 counter.baselineRoleBanks++;

 // Full 2m-label shattering on actual genuine ellipsoid boundary, all traces true spheres in d_min.
 let boundary=Array.from({length:m},(_,i)=>[unit(m,i),scale(unit(m,i),neg(O))]).flat(),
     bt=boundary.map(Bm),thin=F(1,256);
 for(let mask=0;mask<(1<<(2*m));mask++){
  let signs=boundary.map((_,i)=>(mask>>i)&1?-1:1),delta=F(1,64),q=cat(solve(bt,boundary.map((p,i)=>sub(mul(F(signs[i]),delta),sq(p[0])))),[O]);
  ck(okM(q,m),"actual genuine diagonal ellipsoid all boundary shatter patterns");
  let co=[O,...q.slice(m+1,2*m)],lin=q.slice(1,m+1),center=scale(cat(lin,co.slice(1).map(a=>div(sub(a,O),thin))),neg(F(1,2))),r2=sub(norm(center),q[0]);
  ck(r2[0]>0n,"actual physical ordinary sphere shattering");
  for(let i=0;i<boundary.length;i++){
   let src=dot(q,Am(boundary[i])),actual=sub(norm(minus(liftM(boundary[i],thin),center)),r2);
   qck(src,mul(F(signs[i]),delta),"all source boundary assignments strict exact");
   ck(sgn(actual)===signs[i],"actual minimal dimension ball all shatter signs");counter.actualShatterSphereSigns++;
  }
  counter.actualAllShatterPatterns++;
 }
 counter.shatteredBoundaryStocks++;

 // m=3 full mixed-role bank; m=4 selected genuine actual ellipsoid/sphere controls.
 let anchors=base.slice(0,L+1),P,p0;
 for(let retry=0;retry<40;retry++){
  let a=anchors.map(p=>plus(p,p.map(()=>F(rn(),10000000)))),u=plus(base[L+1],base[L+1].map(()=>F(rn(),10000000))),pr=[u];
  if(m===3){for(let z=0;z<2;z++)pr.push(plus(u,u.map(()=>F(rn(),1000000000000))));}
  let tmp=a.concat(pr);
  if(combos(tmp,L).every(S=>det(S.map(Am))[0]!==0n)){P=tmp;break;}
 }
 ck(!!P,"actual generic high-dimensional anchor and probe stock");
 let ids=P.map((_,i)=>i),an=ids.slice(0,L+1),pr=ids.slice(L+1),basis=an.slice(0,L),X=P.map(p=>liftM(p,F(1,10n**38n)));
 for(let I of combos(ids,L)){ck(det(I.map(i=>Am(P[i])))[0]!==0n,"actual all L rows generic");counter.actualGenericLFeatureSets++;}
 let quads=combos(an,L-1);
 for(let I of combos(an,L-2))for(let p of pr)quads.push(I.concat([p]));
 if(m===4)quads=quads.filter((_,i)=>i%17===0);
 let e0;
 for(let I of quads){
  let q=fitM(I.map(i=>P[i]));ck(okM(q,m),"actual genuine compact diagonal ellipsoid through L-1 roles");
  let sp=sphereM(I.map(i=>X[i])),e=sgn(div(det(I.map(i=>cat([O],X[i]))),det(I.map(i=>Bm(P[i])))));
  if(e0===undefined)e0=e;else ck(e===e0,"actual common mixed-role orientation");
  for(let i of ids){
   let src=dot(q,Am(P[i])),phys=sub(norm(minus(X[i],sp.c)),sp.r2);
   if(I.includes(i)){qck(src,Z,"true source boundary");qck(phys,Z,"actual physical sphere boundary");}
   else{ck(src[0]!==0n&&sgn(src)===sgn(phys),"strict actual high-dimensional physical off-sign matches");counter.actualStrictPhysicalOffSigns++;}
  }
  counter.actualMixedEllipsoidBoundarySets++;
 }
 if(m===3){
  let A=tr(basis.map(i=>Am(P[i]))),G=tr(basis.map(i=>Gm(X[i]))),Ai=inv(A),Gi=inv(G),alpha=mv(Ai,Am(P[L])),beta=mv(Gi,Gm(X[L])),
     D=alpha.map((a,i)=>unit(L,i).map(z=>mul(z,div(beta[i],a)))),Mi=inv(mm(G,mm(D,Ai))),
     U=P.map(p=>mv(Ai,Am(p))),V=X.map(x=>mv(Ai,mv(Mi,Gm(x))));
  for(let i=0;i<L;i++){ck(sgn(alpha[i])===sgn(beta[i])&&alpha[i][0]!==0n,"actual positive frame ratio");qck(V[L][i],alpha[i],"extra anchor exact normalized row");}counter.positiveFrames++;
  function rr(v,i,j){return div(div(v[i],v[j]),div(alpha[i],alpha[j]));}
  for(let p of pr){
   for(let i=0;i<L;i++)ck(sgn(U[p][i])===sgn(V[p][i])&&sgn(U[p][i])===sgn(U[pr[0]][i]),"source target chamber signs fixed");
   let ders=[];for(let k=0;k<m;k++){let a=zeros(L);a[k+1]=O;if(k===0)a[L-1]=mul(T,P[p][0]);else a[m+k]=mul(T,P[p][k]);ders.push(mv(Ai,a));}
   let gr=[];for(let i=0;i<L-1;i++)gr.push(ders.map(z=>sub(div(z[i],U[p][i]),div(z[L-1],U[p][L-1]))));
   let cover=new Set();for(let [i,j] of combos(Array.from({length:L-1},(_,k)=>k),2))if(rank([gr[i],gr[j]],m)===2){cover.add(i);cover.add(j);counter.sourceIndependentPairChecks++;}
   ck(cover.size===L-1,"independent source ratio pairs cover high-dimensional coordinates");
  }
  for(let [p,q] of combos(pr,2)){
   for(let [i,j] of combos(Array.from({length:L},(_,k)=>k),2)){
    let a=abs(div(U[p][i],U[p][j])),b=abs(div(U[q][i],U[q][j])),c=abs(div(V[p][i],V[p][j])),d=abs(div(V[q][i],V[q][j]));
    ck(sgn(sub(a,b))!==0&&sgn(sub(a,b))===sgn(sub(c,d)),"actual first ratio order in d=5");counter.firstRatioOrders++;
   }
   for(let [i,j] of combos(Array.from({length:L-1},(_,k)=>k),2)){
    let a=abs(div(sub(rr(U[p],i,L-1),O),sub(rr(U[p],j,L-1),O))),b=abs(div(sub(rr(U[q],i,L-1),O),sub(rr(U[q],j,L-1),O))),c=abs(div(sub(rr(V[p],i,L-1),O),sub(rr(V[p],j,L-1),O))),d=abs(div(sub(rr(V[q],i,L-1),O),sub(rr(V[q],j,L-1),O)));
    ck(sgn(sub(a,b))!==0&&sgn(sub(a,b))===sgn(sub(c,d)),"actual second extra-anchor ratio order d=5");counter.secondRatioOrders++;
   }
  }

  // Construct actual nongeneric probe pairs on the same fitted genuine ellipsoid near p0.
  let p0=P[pr[0]];
  function nearOn(q,p){
   let aa=[O,...q.slice(m+1,2*m)],grad=p.map((x,i)=>add(mul(T,mul(aa[i],x)),q[i+1])),ii=grad.findIndex(x=>x[0]!==0n),jj=(ii+1)%m,v=zeros(m);
   v[ii]=add(neg(grad[jj]),F(1,1000000000));v[jj]=grad[ii];
   let tau=neg(div(dot(grad,v),dot(aa,v.map(sq))));
   return plus(p,scale(v,tau));
  }
  for(let kind of [0,1]){
   let comp=kind===0?basis.filter(k=>k!==0&&k!==1):[...basis.filter(k=>k!==0&&k!==1&&k!==L-1),L],
       fitted=fitM(comp.map(i=>P[i]).concat([p0])),pTie=nearOn(fitted,p0),xTie=liftM(pTie,F(1,10n**38n));
   qck(dot(fitted,Am(pTie)),Z,"actual high-dimensional tied probe boundary");
   ck(pTie.some((z,i)=>!eq(z,p0[i])),"distinct actual high-dimensional tied probe");
   let u=mv(Ai,Am(pTie)),v=mv(Ai,mv(Mi,Gm(xTie)));
   for(let k=0;k<L;k++)ck(sgn(u[k])===sgn(v[k])&&sgn(u[k])===sgn(U[pr[0]][k]),"nongeneric probe chamber signs");
   let src,old,tar,oldTar;
   if(kind===0){src=abs(div(u[0],u[1]));old=abs(div(U[pr[0]][0],U[pr[0]][1]));tar=abs(div(v[0],v[1]));oldTar=abs(div(V[pr[0]][0],V[pr[0]][1]));}
   else{src=abs(div(sub(rr(u,0,L-1),O),sub(rr(u,1,L-1),O)));old=abs(div(sub(rr(U[pr[0]],0,L-1),O),sub(rr(U[pr[0]],1,L-1),O)));tar=abs(div(sub(rr(v,0,L-1),O),sub(rr(v,1,L-1),O)));oldTar=abs(div(sub(rr(V[pr[0]],0,L-1),O),sub(rr(V[pr[0]],1,L-1),O)));}
   qck(src,old,"exact tied source ratio in high-dimensional web");counter.highDimSourceRatioTies++;if(!eq(tar,oldTar))counter.highDimTiedTargetSplits++;
   // Intrinsic e via one strict extra anchor in this probe's actual fitted L-1 boundary set.
   let extra=an.find(i=>!comp.includes(i)),sp=sphereM(comp.map(i=>X[i]).concat([xTie])),srcSign=dot(fitted,Am(P[extra])),phys=sub(norm(minus(X[extra],sp.c)),sp.r2);
   ck(srcSign[0]!==0n&&sgn(srcSign)===sgn(phys),"actual strict high-dimensional restriction despite extra tied label");
   counter.highDimStrictLRestrictions++;
  }

 }
 // Actual thin normalized physical sphere power on generic diagonal representative banks.
 for(let bank=1;bank<=5;bank++){
  let t=F(1,10000),a=[O,...Array.from({length:m-1},(_,i)=>F(bank+i+1,bank+1))],b=Array.from({length:m},(_,i)=>F(i-bank,7)),f=F(-bank,3),ell=cat(b,a.slice(1).map(x=>div(sub(x,O),t))),c=scale(ell,neg(F(1,2))),r2=sub(norm(c),f);
  ck(r2[0]>0n,"actual true higher-dimensional sphere");
  for(let p of P){let q=add(add(dot(a,p.map(sq)),dot(b,p)),f),Z0=liftM(p,t),real=sub(norm(minus(Z0,c)),r2),err=mul(sq(t),p.slice(1).map(x=>pow(x,4)).reduce(add,Z));qck(real,add(q,err),"actual high-dimensional diagonal thin sphere identity");counter.actualHighDimThinPowerChecks++;}
 }
 // Monomial kernel count: exactly m duplicated square monomials.
 let exp=[zeros(m).map(()=>0)];for(let i=0;i<m;i++)exp.push(Array.from({length:m},(_,j)=>i===j?1:0));for(let i=0;i<m;i++)exp.push(Array.from({length:m},(_,j)=>i===j?2:0));
 let groups={};for(let i=0;i<L;i++)for(let j=i;j<L;j++){let k=exp[i].map((x,l)=>x+exp[j][l]).join(",");(groups[k]??=[]).push([i,j]);}
 ck(Object.keys(groups).length===L*(L+1)/2-m&&Object.values(groups).filter(x=>x.length>1).length===m,"exact m-dimensional diagonal quadratic relation kernel");counter.quadraticMonomialKernelChecks++;
 // Exact active-coordinate plane and inactive-offset ordinary sphere projective matrices.
 const Q=z=>sub(mul(z[0],z[L-1]),norm(z.slice(1,L-1)));
 for(let r=1;r<=m;r++){
  let scales=Array.from({length:r},(_,i)=>F(i+1,2)),M=Array.from({length:L},()=>zeros(L));M[0][0]=O;
  for(let i=0;i<r;i++){M[i+1][i+1]=scales[i];M[L-1][m+1+i]=sq(scales[i]);}
  ck(rank(M,L)===r+2,"physical active-coordinate Lorentz rank r+2");
  let Ms;
  if(r<m){
   let N=M.map(row=>row.slice()),offset=F(3,2);N[r+1][0]=offset;N[L-1][0]=sq(offset);
   // Physical ordinary inversion at origin swaps leading and last homogeneous coords.
   [N[0],N[L-1]]=[N[L-1],N[0]];Ms=N;
   ck(rank(Ms,L)===r+2,"physical inverted active r-sphere rank r+2");
  }
  for(let j=0;j<12;j++){
   let z=Array.from({length:L},(_,i)=>F(i-j,7)),rhs=scales.reduce((a,s,i)=>add(a,mul(sq(s),sub(mul(z[0],z[m+1+i]),sq(z[i+1])))),Z);
   qck(Q(mv(M,z)),rhs,"exact positive active-axis Lorentz pencil");counter.exactLorentzPullbackChecks++;
   if(Ms){qck(Q(mv(Ms,z)),rhs,"actual ordinary inversion preserves active pencil");counter.exactLorentzPullbackChecks++;}
  }
  for(let p of P){
   let w=mv(M,Ph(p)),Y=w.slice(1,L-1);qck(w[L-1],norm(Y),"actual active plane lifted norm");counter.actualPlaneCarrierPoints++;
   if(Ms){let v=mv(Ms,Ph(p)),X0=scale(v.slice(1,L-1),div(O,v[0])),center=zeros(d);center[r]=F(1,3);qck(norm(minus(X0,center)),F(1,9),"actual active r-sphere radius1/3");counter.actualSphereCarrierPoints++;}
  }
  counter.physicalRankCarrierBanks++;
 }
 counter.dimensionsTested++;
}
console.log(JSON.stringify(counter,null,2));
