"use strict";
const gcd=(a,b)=>{if(a<0n)a=-a;if(b<0n)b=-b;while(b){let t=a%b;a=b;b=t;}return a||1n;};
function F(n,d=1n){n=BigInt(n);d=BigInt(d);if(!d)throw Error("zero denominator");if(d<0n){n=-n;d=-d;}let g=gcd(n,d);return [n/g,d/g];}
const Z=F(0),O=F(1),T=F(2),add=(a,b)=>F(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>F(-a[0],a[1]),sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>F(a[0]*b[0],a[1]*b[1]),div=(a,b)=>F(a[0]*b[1],a[1]*b[0]),sq=a=>mul(a,a),eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];
const zeros=n=>Array.from({length:n},()=>Z),unit=(n,i)=>Array.from({length:n},(_,j)=>j===i?O:Z),dot=(a,b)=>a.reduce((s,x,i)=>add(s,mul(x,b[i])),Z),norm=a=>dot(a,a),plus=(a,b)=>a.map((x,i)=>add(x,b[i])),minus=(a,b)=>a.map((x,i)=>sub(x,b[i])),scale=(a,t)=>a.map(x=>mul(x,t)),cat=(a,b)=>a.concat(b),pow=(a,n)=>F(a[0]**BigInt(n),a[1]**BigInt(n));




let maxerrs=[Z,Z,Z,Z];function errRatio(i,e,t){let q=div(abs(e),sq(t)); if(lt(maxerrs[i],q))maxerrs[i]=q;}

let counter={assertions:0,ordinalGridBanks:0,strictSeparateOrderGroups:0,strictDifferenceOrderGroups:0,sourceTiedOutputGroups:0,stepSandwichChecks:0,unequalLengthIncrementComparisons:0,smallIncrementChecks:0,equalLengthIncrementChecks:0,midpointDefectChecks:0,linearChordChecks:0,rationalLogIntervalBanks:0,exactShapeJacobianNonzeroCertificates:0,thinPhysicalFeatureBanks:0,actualPhysicalPowerChecks:0,exactProjectiveErrorChecks:0,lorentzNearPencilChecks:0,conditionScaleChecks:0,finitePolynomialCalibrationBanks:0,finiteCalibrationRanks:[]};
function ck(ok,m){counter.assertions++;if(!ok)throw Error(m);}
function qck(a,b,m){ck(eq(a,b),m);}
const abs=a=>a[0]<0n?neg(a):a,le=(a,b)=>a[0]*b[1]<=b[0]*a[1],lt=(a,b)=>a[0]*b[1]<b[0]*a[1],min=(a,b)=>le(a,b)?a:b,max=(a,b)=>lt(a,b)?b:a;
function combos(xs,k){let out=[];function rec(i,a){if(a.length===k){out.push(a.slice());return;}for(let j=i;j<=xs.length-(k-a.length);j++){a.push(xs[j]);rec(j+1,a);a.pop();}}rec(0,[]);return out;}
// Exact finite strict-order grids with heterogeneous tied labels and O(mesh) perturbations.
for(let n of [12,20,36]){
 let h=F(1,n),a=F(7,3),P=[];
 for(let i=-n;i<=n;i++)for(let j=-n;j<=n;j++){
  let s=F(i,n),t=F(j,n),f=add(add(mul(a,s),F(11,7)),mul(h,F((i+3*j)%5,100))),g=add(add(mul(a,t),F(-5,8)),mul(h,F((2*i-j)%7,100)));
  P.push({i,j,s,t,f,g});
 }
 function checkGroups(key,val,diff){
  let groups=new Map();for(let p of P){let k=key(p),v=val(p);if(!groups.has(k))groups.set(k,[v,v]);else{let a=groups.get(k);a[0]=min(a[0],v);a[1]=max(a[1],v);}}
  let ks=Array.from(groups.keys()).sort((a,b)=>a-b);
  for(let i=1;i<ks.length;i++){ck(lt(groups.get(ks[i-1])[1],groups.get(ks[i])[0]),"all strict source group orders preserved");if(diff)counter.strictDifferenceOrderGroups++;else counter.strictSeparateOrderGroups++;}
  for(let v of groups.values())if(!eq(v[0],v[1]))counter.sourceTiedOutputGroups++;
  return groups;
 }
 let fs=checkGroups(p=>p.i,p=>p.f,false),gs=checkGroups(p=>p.j,p=>p.g,false);checkGroups(p=>p.i-p.j,p=>sub(p.f,p.g),true);
 function step(groups,x){for(let i=n;i>=-n;i--)if(le(F(i,n),x))return groups.get(i)[1];throw Error("step below sample domain");}
 let R=F(1,2),H=sub(step(fs,R),step(fs,neg(R))),NF=x=>div(sub(step(fs,x),step(fs,Z)),H),NG=x=>div(sub(step(gs,x),step(gs,Z)),H);
 for(let p of P.filter(p=>abs(p.s)[0]*2n<=abs(p.s)[1]&&abs(p.t)[0]*2n<=abs(p.t)[1])){
  ck(le(step(fs,sub(p.s,h)),p.f)&&le(p.f,step(fs,add(p.s,h))),"tied actual f step sandwich");
  ck(le(step(gs,sub(p.t,h)),p.g)&&le(p.g,step(gs,add(p.t,h))),"tied actual g step sandwich");counter.stepSandwichChecks+=2;
 }
 let coords=Array.from({length:n+1},(_,i)=>F(i-(n/2),n));
 for(let i=0;i<coords.length-1;i++)for(let j=i+1;j<coords.length;j++){
  let l=sub(coords[j],coords[i]),f=sub(NF(coords[j]),NF(coords[i]));
  ck(le(abs(sub(NF(coords[i]),coords[i])),mul(F(3),h)),"linear chord error O(mesh)");
  ck(le(abs(sub(NG(coords[i]),coords[i])),mul(F(3),h)),"linear chord error O(mesh) other axis");counter.linearChordChecks+=2;
  let mid=div(add(coords[i],coords[j]),T);
  ck(le(abs(sub(NF(mid),div(add(NF(coords[i]),NF(coords[j])),T))),mul(F(3),h)),"finite midpoint defect O(mesh)");counter.midpointDefectChecks++;
  if(j-i<=2){ck(le(f,mul(F(4),h)),"short increment normalized O(mesh)");counter.smallIncrementChecks++;}
  for(let b=0;b+j-i<coords.length;b+=3){
   let v=sub(NG(coords[b+j-i]),NG(coords[b]));ck(le(abs(sub(f,v)),mul(F(4),h)),"same-length opposite coordinate increment O(mesh)");counter.equalLengthIncrementChecks++;
   if(b+j-i+2<coords.length){let w=sub(NG(coords[b+j-i+2]),NG(coords[b]));ck(le(f,w),"strict longer interval order with mesh margin");counter.unequalLengthIncrementComparisons++;}
  }
 }
 counter.ordinalGridBanks++;
}
// Certified rational interval log calculation and four-test shape Jacobian evaluation rank.
const iv=x=>[x,x],ia=(x,y)=>[add(x[0],y[0]),add(x[1],y[1])],ineg=x=>[neg(x[1]),neg(x[0])],im=(x,y)=>{let a=[mul(x[0],y[0]),mul(x[0],y[1]),mul(x[1],y[0]),mul(x[1],y[1])];return [a.reduce(min),a.reduce(max)];};
function loginterval(x){
 let r=div(sub(x,O),add(x,O)),s=Z,rr=sq(r),w=r,N=32;
 for(let k=0;k<N;k++){s=add(s,div(w,F(2*k+1)));w=mul(w,rr);}
 s=mul(T,s);let rem=div(mul(T,abs(w)),mul(F(2*N+1),sub(O,rr)));return[sub(s,rem),add(s,rem)];
}
function idet(A){let n=A.length;if(n===1)return A[0][0];let r=iv(Z);for(let j=0;j<n;j++){let m=im(A[0][j],idet(A.slice(1).map(row=>row.filter((_,k)=>k!==j))));r=ia(r,j%2?ineg(m):m);}return r;}
for(let [sigma,xs] of [[1,[F(6,5),F(4,3),F(3,2),F(2)]],[1,[F(1,3),F(1,2),F(2,3),F(3,4)]],[-1,[F(1,3),F(2,3),F(5,4),F(2)]],[-1,[F(5,4),F(3,2),F(2),F(3)]]]){
 let A=xs.map(x=>{let v=mul(F(sigma),x),gp=div(v,sub(v,O)),s=loginterval(x),g=loginterval(abs(sub(v,O)));return[iv(O),g,iv(gp),im(s,iv(gp))];});
 let det=idet(A);ck(lt(det[1],Z)||lt(Z,det[0]),"certified exact nonzero scalar shape evaluation determinant");counter.exactShapeJacobianNonzeroCertificates++;counter.rationalLogIntervalBanks++;
}
// Actual thin diagonal features and corresponding Lorentz pencil perturbations.
const Phi=p=>[O,...p,...p.map(sq)],G=p=>cat([O],cat(p,[norm(p)]));
function mv(A,x){return A.map(r=>dot(r,x));}
for(let m of [2,3,4])for(let t of [F(1,8),F(1,64),F(1,512)]){
 let L=2*m+1,Z0=Array.from({length:L},()=>zeros(L)),N=Array.from({length:L},()=>zeros(L)),M=Array.from({length:L},()=>zeros(L));
 N[0][0]=O;M[0][0]=O;for(let i=1;i<=m;i++){N[i][i]=O;M[i][i]=O;}
 N[m+1][L-1]=O;for(let i=2;i<=m;i++){N[m+1][m+i-1]=neg(div(O,t));N[m+i][m+i-1]=div(O,t);M[m+i-1][m+i]=t;}
 for(let i=1;i<=m;i++)M[L-1][m+i]=O;
 for(let i=0;i<L;i++)for(let j=0;j<L;j++)qck(dot(N[i],M.map(row=>row[j])),i===j?O:Z,"actual exact homogeneous normalizer inverse");
 const Q=z=>sub(mul(z[0],z[L-1]),norm(z.slice(1,L-1)));
 for(let k=0;k<20;k++){
  let z=Array.from({length:L},(_,i)=>F(i-k,11)),pencil=Array.from({length:m},(_,i)=>sub(mul(z[0],z[m+1+i]),sq(z[1+i]))).reduce(add,Z),corr=mul(sq(t),norm(z.slice(m+2)));
  qck(Q(mv(M,z)),sub(pencil,corr),"exact Lorentz congruence rank-deficient pencil plus O(t²) perturbation");counter.lorentzNearPencilChecks++;
  let p=Array.from({length:m},(_,i)=>F((k+3*i)%13-6,7)),X=cat(p,p.slice(1).map(x=>mul(t,sq(x)))),Fh=mv(N,G(X)),ph=Phi(p);
  for(let i=0;i<L;i++)qck(Fh[i],i===m+1?add(ph[i],mul(sq(t),p.slice(1).map(x=>pow(x,4)).reduce(add,Z))):ph[i],"actual dehom φ error exactly order t²");counter.exactProjectiveErrorChecks++;
  let a=[O,...Array.from({length:m-1},(_,i)=>F(i+2,3))],b=Array.from({length:m},(_,i)=>F(i-2,7)),f=F(-2,3),
      lin=cat(b,a.slice(1).map(v=>div(sub(v,O),t))),c=scale(lin,neg(F(1,2))),r2=sub(norm(c),f),q=add(add(dot(a,p.map(sq)),dot(b,p)),f);
  qck(sub(norm(minus(X,c)),r2),add(q,mul(sq(t),p.slice(1).map(x=>pow(x,4)).reduce(add,Z))),"actual true physical diagonal sphere power");counter.actualPhysicalPowerChecks++;
 }
 // Operator norm lower witness N e_normal≥1/t, inverse M e0 has norm one.
 let v=mv(N,unit(L,m+1)),w=mv(M,unit(L,0));ck(le(div(O,sq(t)),norm(v))&&le(O,norm(w)),"exact vector witnesses cond at least 1/t = (t²)^-1/2");counter.conditionScaleChecks++;
 counter.thinPhysicalFeatureBanks++;
}

function rankRows(A,n){let rows=A.map(r=>r.slice()),r=0;for(let j=0;j<n&&r<rows.length;j++){let k=r;while(k<rows.length&&!rows[k][j][0])k++;if(k===rows.length)continue;[rows[r],rows[k]]=[rows[k],rows[r]];let v=rows[r][j];rows[r]=rows[r].map(x=>div(x,v));for(let i=r+1;i<rows.length;i++)if(rows[i][j][0])rows[i]=minus(rows[i],scale(rows[r],rows[i][j]));r++;}return r;}
for(let m of [2,3,4]){
 let L=2*m+1,rows=[],goal=L*(L+1)/2-m;
 function rec(p){if(rows.length>=goal)return;if(p.length===m){let z=Phi(p),v=[];for(let i=0;i<L;i++)for(let j=i;j<L;j++)v.push(mul(z[i],z[j]));let trial=rows.concat([v]);if(rankRows(trial,v.length)>rows.length)rows=trial;return;}for(let x of [F(-2),F(-1),Z,O,T]){rec(p.concat([x]));if(rows.length>=goal)return;}}
 rec([]);ck(rows.length===goal,"finite polynomial calibration separates all nonpencil quadratic directions");counter.finitePolynomialCalibrationBanks++;counter.finiteCalibrationRanks.push(goal);
}
console.log(JSON.stringify(counter,null,2));
