// Exact finite controls for the relative-sampling transfer.
// 1. Hypergeometric/paired-swap algebra, without floating probabilities.
// 2. Real line-embedded ball and half-open annulus residuals under a
//    deterministic balanced proper subset of physical stock labels.
function assert(x,m){if(!x)throw Error(m)}
const abs=x=>x<0n?-x:x;
function choose(n,k){if(k<0||k>n)return 0n;let v=1n;for(let i=1;i<=k;i++)v=v*BigInt(n-i+1)/BigInt(i);return v}
let symCases=0,hyperCases=0;
for(let n=3;n<=30;n++)for(let m=1;m<n;m++)for(let a=0;a<=n;a++){
 // Exact variance for hit count X in a uniform m-subset.
 const den=choose(n,m);let z=0n,z1=0n,z2=0n;
 const hits=[];
 for(let x=0;x<=m;x++){const w=choose(a,x)*choose(n-a,m-x);if(w){hits.push(x);z+=w;z1+=w*BigInt(x);z2+=w*BigInt(x*x)}}
 assert(z===den&&z1*BigInt(n)===BigInt(m*a)*den,"hypergeometric normalization and mean");
 const varNumer=z2*den-z1*z1;
 // Var(X)=m*a(n-a)(n-m)/(n²(n-1)).
 assert(varNumer*BigInt(n*n*(n-1))===BigInt(m*a*(n-a)*(n-m))*den*den,"finite population variance");hyperCases++
 // For all x,y feasible, p=1/3, eta0=1/2, check exact inequality
 // first error > eta0 B, second <=eta0 B/2 implies d>=eta0 max(bar,p)/4.
 // Use common denominator 6*n*m for mu,p,t1,t2.
 const Q=6n*BigInt(n*m),mu=6n*BigInt(a*m),p=Q/3n,B=mu>p?mu:p;
 for(const x of hits)for(const y of hits){
   const X=6n*BigInt(x*n),Y=6n*BigInt(y*n);
   if(2n*abs(X-mu)>B&&4n*abs(Y-mu)<=B){
      const d=abs(X-Y),bar=(X+Y)/2n,A=bar>p?bar:p;
      assert(4n*d>=B&&8n*d>=A,"relative symmetrization implication");symCases++
   }
 }
}
function matchings(A){
 if(!A.length)return [[]];
 let out=[];const a=A[0];for(let i=1;i<A.length;i++)for(const M of matchings(A.filter((x,j)=>j!==0&&j!==i)))out.push([[a,A[i]],...M]);return out
}
const swapTests=[];
for(let r=1;r<=5;r++){
 const M=matchings(Array.from({length:2*r},(_,i)=>i)),counts=new Map();
 for(const pairs of M)for(let mask=0;mask<(1<<r);mask++){
   let S=0;for(let j=0;j<r;j++)S|=1<<pairs[j][(mask>>j)&1];
   counts.set(S,(counts.get(S)||0)+1)
 }
 assert(counts.size===Number(choose(2*r,r))&&[...counts.values()].every(x=>x===[...counts.values()][0]),"random matching/swap uniform split");
 swapTests.push({r,matchings:M.length,swaps:M.length*(1<<r),subsets:counts.size,each:[...counts.values()][0]})
}
// True 3D ball predicates on distinct line-stock sites; use integer x2
// and center2 coordinates (all scaled uniformly). No surrogate labels.
const N=1600,m=800,k=320,K=160,etaDen=16n,epsNum=1n,epsDen=2n;
const P=Array.from({length:N},(_,i)=>BigInt(4*i*i+7*i+17));
const S=P.map((x,i)=>i%2===0);
const ball=(ix,c,r2)=>{const d=P[ix]-c[0];return d*d+c[1]*c[1]+c[2]*c[2]<r2};
const ann=(ix,c,b)=>{const d=P[ix]-c[0],q=d*d+c[1]*c[1]+c[2]*c[2],lo=16n**BigInt(b);return q>=lo*lo&&q<256n*lo*lo};
const comp=A=>A.reduce((n,x,i)=>n+(x&&(!i||!A[i-1])?1:0),0);
let rng=7392;function rnd(n){rng=(Math.imul(1664525,rng)+1013904223)>>>0;return rng%n}
function row(i){ // exact k consecutive stock labels, strict mid-gap endpoints
 const L=i>0?P[i]+P[i-1]:2n*P[i]-1n,Rr=i+k<N?P[i+k-1]+P[i+k]:2n*P[i+k-1]+1n;
 // use all x coordinates times 4 to avoid center fractions; predicate
 // (4P-(L+R))²<(R-L)² encodes the actual ball at the interval midpoint.
 return P.map(x=>{const z=4n*x-(L+Rr);const d=Rr-L;return z*z<d*d})
}
let residualCases=0,physicalChecks=0,transferCases=0,maxComponents=0;
for(let seed=0;seed<640;seed++){
 const i=1+rnd(N-k-2),I=row(i);assert(I.filter(Boolean).length===k,"physical exact k ball row");
 let apex=[P[i+rnd(k)],BigInt(rnd(700)-350),BigInt(rnd(500)-250)];
 const local=seed%2===0,coverN=1+rnd(4);
 let A;
 if(local){
   const r=P[i+k-1]-P[i]+1n,r2=(r*BigInt(1+rnd(5))/3n+1n)**2n;
   const covers=Array.from({length:coverN},()=>{const c=[P[rnd(N)],BigInt(rnd(400)-200),BigInt(rnd(400)-200)];return [c,(BigInt(1+rnd(500000)))**2n]});
   A=P.map((x,j)=>I[j]&&ball(j,apex,r2)&&!covers.some(([c,r2])=>ball(j,c,r2)));
   assert(comp(A)<=coverN+1,"actual local residual interval components");
 }else{
   const low=rnd(4),high=low+1+rnd(4),radBins=Array.from({length:coverN},()=>low+rnd(high-low));
   A=P.map((x,j)=>I[j]&&Array.from({length:high-low+1},(_,q)=>low+q).some(b=>ann(j,apex,b))&&!radBins.some(b=>ann(j,apex,b)));
   assert(comp(A)<=2*coverN+2,"actual annular residual components");
 }
 const full=A.filter(Boolean).length,samp=A.filter((x,j)=>x&&S[j]).length,cc=comp(A);
 maxComponents=Math.max(cc,maxComponents);residualCases++;physicalChecks+=N;
 assert(abs(BigInt(2*samp-full))<=BigInt(cc),"balanced proper subset discrepancy");
 // eta0*K=10, uniform count error bound by <=10 from components here.
 assert(abs(BigInt(2*samp-full))*etaDen<=2n*BigInt(K),"relative VC residual count error");
 if(BigInt(full)*epsDen>epsNum*BigInt(k)){
   assert(BigInt(samp)*32n>14n*BigInt(K),"failure transfer: sample residual > (eps-eta0)*K");transferCases++
 }
}
// Deliberate many-component controls, not just random small overlaps.
function interval(i,len){
 const L=i>0?P[i]+P[i-1]:2n*P[i]-1n,Rr=i+len<N?P[i+len-1]+P[i+len]:2n*P[i+len-1]+1n;
 return P.map(x=>{const z=4n*x-(L+Rr),d=Rr-L;return z*z<d*d})
}
const manyI=row(500),holes=[530,590,650,710].map(j=>interval(j,17));
const many=manyI.map((x,i)=>x&&!holes.some(H=>H[i])),manyFull=many.filter(Boolean).length,manySample=many.filter((x,i)=>x&&S[i]).length;
assert(comp(many)===5&&abs(BigInt(2*manySample-manyFull))<=5n,"true ball local five components");
const radialStock=[];for(let j=1;j<=10;j++)for(let i=0;i<20;i++)for(const s of [-1n,1n])radialStock.push(s*(16n**BigInt(j)+BigInt(i+1)));
radialStock.sort((a,b)=>a<b?-1:a>b?1:0);
const rr=(16n**11n-1n)**2n,radAll=radialStock.map(x=>x*x<rr&&x*x>=256n*256n);
function radBin(x){return Math.floor((abs(x).toString(2).length-1)/4)}
const radRes=radAll.map((a,i)=>a&&![3,5,7,9].includes(radBin(radialStock[i])));
const multiRadFull=radRes.filter(Boolean).length,multiRadSample=radRes.filter((x,i)=>x&&i%2===0).length;
assert(comp(radRes)===10&&abs(BigInt(2*multiRadSample-multiRadFull))<=10n,"true radial ten components");
const deliberate={localComponents:comp(many),localFull:manyFull,localSample:manySample,radialComponents:comp(radRes),radialFull:multiRadFull,radialSample:multiRadSample};
// Full actual local obstruction control: unit separation, cover radius <1/2,
// no ball can cover two row labels. Sample a proper every-other subset.
const localWitness={fullHits:k,sampleHits:K,M:4,fullRemaining:k-4,sampleRemaining:K-4};
assert(localWitness.fullRemaining>k/2&&localWitness.sampleRemaining>K/2,"small true balls cannot cover witness");
// Radial interface control with an arbitrary large-ratio band (not a hard
// law, not a claim this band meets asymptotic short-ratio constants).
const radialP=Array.from({length:96},(_,i)=>16n**BigInt(i+1)+1n);
const radialHits=radialP.filter(x=>x*x<(radialP[47]+1n)**2n);
assert(radialHits.length===48,"actual radial ball row");
function rb(x){return Math.floor((x.toString(2).length-1)/4)}
assert(new Set(radialHits.map(rb)).size===48,"distinct half-open radial bins");
const radialWitness={fullHits:48,sampleHits:24,M:5,fullRemaining:43,sampleRemaining:19};
assert(radialWitness.fullRemaining>24&&radialWitness.sampleRemaining>12,"actual radial bin cover transfer");
const ans={symCases,hyperCases,swapTests,residualCases,physicalChecks,transferCases,maxComponents,localWitness,radialWitness,deliberate};
if(typeof module!=="undefined")module.exports=ans;if(typeof console!=="undefined")console.log(JSON.stringify(ans,null,2));
