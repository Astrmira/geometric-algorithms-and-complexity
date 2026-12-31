import assert from "node:assert/strict";
let checks=0,uniformBanks=0,realPerturbedBanks=0,monotoneBanks=0;
const eq=(a,b)=>{assert(a===b);checks++},ge=(a,b)=>{assert(a>=b);checks++};
const sum=a=>a.reduce((x,y)=>x+y,0n),min=(a,b)=>a<b?a:b,max=(a,b)=>a>b?a:b;
function euclid(M,T){if(M<T)return euclid(T,M)[0].map((_,i)=>euclid(T,M).map(r=>r[i]));const q=Math.floor(M/T),r=M%T;let V=[];for(let j=0;j<T;j++)for(let t=0;t<q;t++)V.push(Array.from({length:T},(_,i)=>i===j?BigInt(T):0n));if(r){const U=euclid(T,r);for(let j=0;j<r;j++)V.push(U.map(row=>row[j]))}return V}
function validate(V,D){for(const row of V){eq(sum(row),D);for(const x of row)ge(x,0n)}}
function analyze(V,D,n){
 const M=V.length,T=V[0].length,N=BigInt(n),cols=Array.from({length:T},(_,i)=>sum(V.map(r=>r[i])));
 const L=Array(T).fill(0),Dtot=Array(T).fill(0n),small=Array(T).fill(0n),smallSq=Array(T).fill(0n),imp=Array(T).fill(0n);
 let large=Array(M).fill(-1),ds=Array(M).fill(0n),dp=Array(M).fill(0n);
 for(let j=0;j<M;j++)for(let i=0;i<T;i++){const x=V[j][i];imp[i]+=x*(D-x);if(2n*x>D){eq(BigInt(large[j]),-1n);large[j]=i;ds[j]=D-x;L[i]++;Dtot[i]+=D-x}else{small[i]+=x;smallSq[i]+=x*x}}
 const below=[],delta=Array(T).fill(0n),bad=Array(T).fill(false);let dl=0n,d2=0n,lost=0n,Sbad=0n;
 for(let i=0;i<T;i++){
  eq(cols[i],BigInt(L[i])*D-Dtot[i]+small[i]);let v=N*D-cols[i];
  if(v<=0n||2n*v>D)continue;below.push(i);delta[i]=v;dl+=v;d2+=v*v;
  if(L[i]>=n){ge(Dtot[i],v);let rem=v;for(let j=0;j<M;j++)if(large[j]===i){const x=min(rem,ds[j]);dp[j]=x;rem-=x}eq(rem,0n)}
  else {bad[i]=true;lost+=v;Sbad+=smallSq[i];ge(small[i],D-v);ge(2n*imp[i],D*(D-v))}
 }
 let I=0n,B0=0n,R=0n,N0=0n,S2=0n,dpMass=0n,dpSq=0n,mixed=0n;
 for(let j=0;j<M;j++){
  const ir=D*D-sum(V[j].map(x=>x*x));I+=ir;
  if(large[j]>=0){const d=ds[j],p=dp[j];ge(d,p);ge(ir,2n*d*(D-d));ge(ir-2n*p*(D-p),2n*(d-p)*(D-d-p));B0+=2n*p*(D-p);R+=d-p;dpMass+=p;dpSq+=p*p;mixed+=(d-p)*(d+p)}
  else {N0++;ge(2n*ir,D*D)}
 }
 S2=sum(smallSq);ge(dpSq+mixed+N0*D*D,S2);
 let baseLower=0n;
 const typed=new Map;
 for(const i of below){const d=delta[i],key=d.toString();if(!typed.has(key))typed.set(key,{d,count:0n,bad:0n,imp:0n,s2:0n});const a=typed.get(key);a.count++;a.imp+=imp[i];if(bad[i]){a.bad++;a.s2+=smallSq[i]}else baseLower+=2n*d*(D-d)}
 ge(B0,baseLower);eq(dpMass,dl-lost);
 for(const a of typed.values()){
  ge(2n*a.imp,a.bad*D*(D-a.d));
  ge(a.imp-a.count*a.d*(D-a.d)+a.s2,a.bad*(D-a.d)**2n);
 }
 return{I,B0,R,N0,S2,dpMass,dl,d2,lost,Sbad,cols,below,typed};
}
for(let n=2;n<=6;n++)for(let T of [32,33,36,40,48,63,64,72,96]){
 for(let h=1;h<=Math.floor(T/32);h++){
  const M=n*T-h,D=BigInt(T),V=euclid(M,T);validate(V,D);const A=analyze(V,D,n);
  for(const m of A.cols)eq(m,BigInt(M));eq(BigInt(A.below.length),D);
  // e=total square/D^3; eps=h/D. exact lim fair under column permutation.
  const hB=BigInt(h),den=D**3n,E=BigInt(M)*D*D-A.I,u=BigInt(n)*den-E;
  // n-3 eps+4 eps²-3 eps³ <= E <= n-3 eps+4 eps²-2 eps³
  ge(E,BigInt(n)*den-3n*hB*D*D+4n*hB*hB*D-3n*hB**3n);
  ge(BigInt(n)*den-3n*hB*D*D+4n*hB*hB*D-2n*hB**3n,E);
  ge(3n*hB*D*D,u);ge(u,hB*D*D);
  // B0/(T D²)≥2 eps−18 eps² and all actual surplus controls.
  ge(A.B0,2n*hB*D*D-18n*hB*hB*D);
  ge(23n*hB*hB,A.R);ge(36n*hB*hB,A.N0*D);ge(64n*hB*hB*D,A.S2);
  // normalized lost <= u*delta -2delta² +600 eps³, clear D^4
  ge(u*hB-2n*hB*hB*D*D+600n*hB**3n*D,A.lost*D*D);
  ge(BigInt(n)*den-3n*hB*D*D+4n*hB*hB*D+1200n*hB**3n,E);
  uniformBanks++;
 }
 for(let h=1;h<=Math.floor(T/32);h++){const M=n*T+h,D=BigInt(T),V=euclid(M,T),E=sum(V.flatMap(r=>r.map(x=>x*x))),a=BigInt(h);ge(E,BigInt(n)*D**3n+a*a*D-a**3n);ge(BigInt(n)*D**3n+a*a*D,E);uniformBanks++}
}
let seed=728191;function rand(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
for(let n=2;n<=5;n++)for(let rep=0;rep<30;rep++){
 const T=5+rand(12),M=n*T-1,D=BigInt(T)*10n,V=euclid(M,T).map(r=>r.map(x=>10n*x));
 // Move real row mass between columns to create unequal margins, retaining every row.
 for(let t=0;t<4*T;t++){const j=rand(M),i=rand(T),k=rand(T);if(i===k)continue;const x=min(V[j][i],1n+BigInt(rand(Math.max(1,Math.floor(Number(D)/8)))));V[j][i]-=x;V[j][k]+=x}
 validate(V,D);analyze(V,D,n);realPerturbedBanks++;
 // Exact zero-centered row append: scale to denominator D*M and add mean rows.
 const marg=Array.from({length:T},(_,i)=>sum(V.map(r=>r[i]))),R=1+rand(4),mb=BigInt(M),rb=BigInt(R),Vnew=V.map(r=>r.map(x=>x*mb));
 for(let i=0;i<R;i++)Vnew.push([...marg]);validate(Vnew,D*mb);
 for(let i=0;i<T;i++)for(let j=0;j<T;j++){
  const G=sum(V.map(r=>r[i]*r[j])),Gnew=sum(Vnew.map(r=>r[i]*r[j])),p=marg[i]*marg[j];
  eq(Gnew-(mb+rb)*p,mb*mb*G-mb*p);
 }
 monotoneBanks++;
}
console.log(JSON.stringify({uniformBanks,realPerturbedBanks,monotoneBanks,checks},null,2));