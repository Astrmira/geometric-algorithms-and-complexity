"use strict";
const stats={assertions:0,weightedBanks:0,normalizationIdentityChecks:0,pruneCases:0,
  exactSchurVectorChecks:0,exceptionFrobeniusChecks:0,projectiveSpectrumBanks:0,
  spectrumEntries:0,numericActualBallBanks:0,actualBallSigns:0,minObservedSpectralBudget:10};
function ok(v,m){if(!v)throw Error(m);stats.assertions++}
const abs=x=>x<0n?-x:x;function gcd(a,b){a=abs(a);b=abs(b);while(b){let c=a%b;a=b;b=c}return a||1n}
function R(a,b=1n){a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}let g=gcd(a,b);return[a/g,b/g]}
const add=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),sub=(a,b)=>add(a,R(-b[0],b[1])),mul=(a,b)=>R(a[0]*b[0],a[1]*b[1]),div=(a,b)=>R(a[0]*b[1],a[1]*b[0]),sq=a=>mul(a,a),cmp=(a,b)=>{let v=a[0]*b[1]-b[0]*a[1];return v<0n?-1:v>0n?1:0};
const z=R(0),one=R(1),sum=a=>a.reduce(add,z),max=a=>a.reduce((x,y)=>cmp(x,y)>=0?x:y,z),num=a=>Number(a[0])/Number(a[1]),T=M=>M[0].map((_,j)=>M.map(r=>r[j]));
let seed=325987;function rng(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
function normalized(M,a,b){
 const r=M.map(row=>sum(row.map((x,j)=>mul(R(x),b[j])))),c=T(M).map(col=>sum(col.map((x,i)=>mul(R(x),a[i]))));
 ok(r.every(x=>cmp(x,z)>0)&&c.every(x=>cmp(x,z)>0),"positive weighted degrees");
 const rho=sum(r.map((x,i)=>mul(x,a[i]))),alpha=r.map((x,i)=>div(mul(x,a[i]),rho)),beta=c.map((x,j)=>div(mul(x,b[j]),rho));
 ok(cmp(sum(alpha),one)===0&&cmp(sum(beta),one)===0,"stationary probabilities");
 return {r,c,rho,alpha,beta}
}
function weightedBank(M,changed,a,b){
 const n=M.length,m=M[0].length,{r,c,rho,alpha,beta}=normalized(M,a,b),D=M.map((row,i)=>row.map((x,j)=>changed[i][j]-x)),
  rowErr=D.map(row=>sum(row.map((x,j)=>mul(R(Math.abs(x)),b[j])))),colErr=T(D).map(col=>sum(col.map((x,i)=>mul(R(Math.abs(x)),a[i])))),
  eta=div(sum(rowErr.map((x,i)=>mul(x,a[i]))),rho);
 let theta=z,frob=z;
 const A=M.map((row,i)=>row.map((x,j)=>sub(div(mul(rho,R(changed[i][j])),mul(r[i],c[j])),one)));
 for(let i=0;i<n;i++)for(let j=0;j<m;j++){
   const mass=mul(alpha[i],beta[j]),prod=mul(r[i],c[j]);
   if(cmp(prod,mul(R(1,2),rho))>0)theta=add(theta,mass);
   const correction=changed[i][j]&&cmp(A[i][j],one)<0?sub(one,A[i][j]):z;
   frob=add(frob,mul(mass,sq(correction)));
   const amended=add(A[i][j],correction);ok(changed[i][j]?cmp(amended,one)>=0:cmp(amended,R(-1))<=0,"strict corrected margin");
   // Stationary-weighted certificate bilinear entries equal raw degree-normalized expression.
   const lhs=mul(mass,A[i][j]),rhs=sub(div(mul(mul(a[i],b[j]),R(changed[i][j])),rho),mass);
   ok(cmp(lhs,rhs)===0,"exact weighted certificate identity");stats.normalizationIdentityChecks++;
 }
 ok(cmp(frob,mul(R(4),theta))<=0,"exception correction Frobenius bound");stats.exceptionFrobeniusChecks++;
 const Rmax=max(rowErr.map((x,i)=>div(x,r[i]))),Cmax=max(colErr.map((x,j)=>div(x,c[j])));
 for(const t of [R(1,20),R(1,10),R(1,4),R(1,2),R(1),max([Rmax,Cmax])]){
  if(!cmp(t,z))continue;const U=alpha.map((_,i)=>cmp(rowErr[i],mul(t,r[i]))<=0?i:-1).filter(i=>i>=0),V=beta.map((_,j)=>cmp(colErr[j],mul(t,c[j]))<=0?j:-1).filter(j=>j>=0);
  const ua=sum(U.map(i=>alpha[i])),vb=sum(V.map(j=>beta[j]));
  ok(cmp(sub(one,ua),div(eta,t))<=0&&cmp(sub(one,vb),div(eta,t))<=0,"degree-biased prune mass");stats.pruneCases++;
  for(let k=0;k<20;k++){
    const f=Array.from({length:n},()=>R(rng(17)-8,1+rng(5))),g=Array.from({length:m},()=>R(rng(17)-8,1+rng(5)));
    let bil=z;for(const i of U)for(const j of V)bil=add(bil,mul(mul(a[i],b[j]),mul(R(D[i][j]),mul(f[i],g[j]))));
    const nf=sum(U.map(i=>mul(mul(a[i],r[i]),sq(f[i])))),ng=sum(V.map(j=>mul(mul(b[j],c[j]),sq(g[j]))));
    ok(cmp(sq(bil),mul(sq(t),mul(nf,ng)))<=0,"exact Schur relative error bound");
    stats.exactSchurVectorChecks++;
  }
 }
 stats.weightedBanks++;
}
for(let run=0;run<12;run++){
 let n=5+run%4,m=6+(run*7)%5,M=Array.from({length:n},(_,i)=>Array.from({length:m},(_,j)=>(i===j%n||j===i%m||rng(7)<2)?1:0)),
 changed=M.map((row,i)=>row.map((x,j)=>rng(11)<(run%4)?1-x:x));
 let a=Array.from({length:n},()=>R(1+rng(7))),b=Array.from({length:m},()=>R(1+rng(7))),A=sum(a),B=sum(b);a=a.map(x=>div(x,A));b=b.map(x=>div(x,B));
 weightedBank(M,changed,a,b)
}
function pg(q){
 const P=[];for(let a=0;a<q;a++)for(let b=0;b<q;b++)P.push([1,a,b]);for(let b=0;b<q;b++)P.push([0,1,b]);P.push([0,0,1]);
 const n=P.length,k=q+1,F=P.map(l=>P.map((p,i)=>l.reduce((z,x,j)=>z+x*p[j],0)%q===0?i:-1).filter(i=>i>=0)),co=Array.from({length:n},()=>new Uint8Array(n));
 for(const e of F){ok(e.length===k,"PG degree");for(const i of e)for(const j of e)co[i][j]++}
 for(let i=0;i<n;i++)for(let j=0;j<n;j++){
   ok(co[i][j]===(i===j?k:1),"MMt exact projective spectrum");
   // Centered Gram numerators N*(MMt)−k²J = q*(N I−J).
   ok(n*co[i][j]-k*k===q*(i===j?n-1:-1),"centered Gram exact");stats.spectrumEntries++;
 }
 stats.projectiveSpectrumBanks++;
}
for(const q of [2,3,5,7,11,17,23])pg(q);
function largestSymmetric(A){
 let n=A.length;for(let iter=0;iter<100*n*n;iter++){
   let p=0,q=1,best=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(Math.abs(A[i][j])>best){best=Math.abs(A[i][j]);p=i;q=j}
   if(best<1e-13)break;
   const phi=0.5*Math.atan2(2*A[p][q],A[q][q]-A[p][p]),c=Math.cos(phi),s=Math.sin(phi),a=A[p][p],b=A[p][q],d=A[q][q];
   for(let i=0;i<n;i++)if(i!==p&&i!==q){let u=A[i][p],v=A[i][q];A[i][p]=A[p][i]=c*u-s*v;A[i][q]=A[q][i]=s*u+c*v}
   A[p][p]=c*c*a-2*s*c*b+s*s*d;A[q][q]=s*s*a+2*s*c*b+c*c*d;A[p][q]=A[q][p]=0;
 }
 return Math.max(...A.map((row,i)=>row[i]))
}
for(let run=0;run<10;run++){
 const n=12,m=35,P=[];for(let i=0;i<n;i++)P.push([rng(21)-10,rng(21)-10,rng(21)-10]);
 const B=[];for(let j=0;j<m;j++){const c=[rng(13)-6,rng(13)-6,rng(13)-6],rr=2*(20+rng(130))+1;
   B.push({c,rr})}
 let M=P.map(p=>B.map(({c,rr})=>{let d=p.reduce((a,x,i)=>a+(x-c[i])**2,0);const membership=2*d<rr;ok(2*d!==rr,"strict real ball power");stats.actualBallSigns++;return Number(membership)}));
 let rows=M.map((r,i)=>r.some(x=>x)?i:-1).filter(i=>i>=0),cols=B.map((_,j)=>rows.some(i=>M[i][j])?j:-1).filter(i=>i>=0);M=rows.map(i=>cols.map(j=>M[i][j]));
 const di=M.map(r=>r.reduce((z,x)=>z+x,0)),kj=T(M).map(c=>c.reduce((z,x)=>z+x,0)),I=di.reduce((a,x)=>a+x,0);
 if(M.length<2||M[0].length<2)continue;
 const C=M.map((row,i)=>row.map((x,j)=>x/Math.sqrt(di[i]*kj[j])-Math.sqrt(di[i]*kj[j])/I)),G=C.map(a=>C.map(b=>a.reduce((z,x,j)=>z+x*b[j],0))),
 sigma=Math.sqrt(Math.max(0,largestSymmetric(G))),theta=M.reduce((z,row,i)=>z+row.reduce((w,x,j)=>w+(x&&di[i]*kj[j]>I/2?di[i]*kj[j]/(I*I):0),0),0),
 budget=sigma+2*Math.sqrt(theta);
 ok(budget>=.2-1e-8,"finite actual ball normalized spectral observation");stats.numericActualBallBanks++;
 stats.minObservedSpectralBudget=Math.min(stats.minObservedSpectralBudget,budget);
}
// Sparse physical exact-pair banks, using the same explicit cubic Hermite sphere
// formula as the independent 321 control, now with zero high-product mass.
for(let n of [7,12,20]){
 const E=[];for(let i=1;i<=n;i++)for(let j=i+1;j<=n;j++)E.push([i,j]);
 const M=Array.from({length:n},(_,a)=>E.map(([i,j])=>{
   const t=a+1,s=i+j,p=i*j,q=(t-i)**2*(t-j)**2*(t*t+2*s*t+1+3*s*s-2*p);
   const actual=2*q-1<0;ok(actual===(t===i||t===j),"sparse exact true ball bank");stats.actualBallSigns++;return Number(actual)
 }));
 const di=M.map(r=>r.reduce((z,x)=>z+x,0)),kj=T(M).map(c=>c.reduce((z,x)=>z+x,0)),I=di.reduce((a,x)=>a+x,0);
 ok(M.every((row,i)=>row.every((x,j)=>di[i]*kj[j]<=I/2)),"zero high-degree product mass");
 const C=M.map((row,i)=>row.map((x,j)=>x/Math.sqrt(di[i]*kj[j])-Math.sqrt(di[i]*kj[j])/I)),G=C.map(a=>C.map(b=>a.reduce((z,x,j)=>z+x*b[j],0)));
 const sigma=Math.sqrt(Math.max(0,largestSymmetric(G))),expected=Math.sqrt((n-2)/(2*(n-1)));
 ok(Math.abs(sigma-expected)<1e-9&&sigma>=.2,"exact-pair graph spectrum finite replay");
 stats.numericActualBallBanks++;stats.minObservedSpectralBudget=Math.min(stats.minObservedSpectralBudget,sigma);
}
stats.minObservedSpectralBudget=Number(stats.minObservedSpectralBudget.toFixed(9));
console.log(JSON.stringify(stats,null,2));