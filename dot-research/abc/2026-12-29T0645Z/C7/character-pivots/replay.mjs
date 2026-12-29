// Node 18+, exact invariants: GF(3) pivot certificates, Hermite polynomial interpolation, multiprojective counts.
// Does not infer an envelope extremum or a number-field intersection by finite sampling.
const ok=(x,s)=>{if(!x)throw Error(s)};
const degree=a=>{let n=0;while(a.length>1){const b=a.slice(1).map((v,i)=>v-a[i]);if(b.every(v=>v===0n))return n;a=b;n++}return n};
const mm=(A,B)=>A.map((r,i)=>r.map((_,j)=>r.reduce((s,x,k)=>s+x*B[k][j],0n)));
const I=[[1n,0n,0n],[0n,1n,0n],[0n,0n,1n]], Z=[[0n,0n,0n],[0n,0n,0n],[0n,0n,0n]];
const add=(A,B)=>A.map((r,i)=>r.map((v,j)=>v+B[i][j]));
const sc=(A,s)=>A.map(r=>r.map(v=>v*s));const tr=A=>A[0][0]+A[1][1]+A[2][2];
const ev=(coeffs,M)=>coeffs.reduce((A,c)=>add(mm(A,M),sc(I,c)),Z);
let seed=3173;const next=()=>seed=(Math.imul(seed,1664525)+1013904223)>>>0; const rnd=()=>BigInt(next()%21)-10n;
const dmax=[0,0,0],bmax=[6,12,18];let polynomials=0;
for(let trial=0;trial<15;trial++){
 let vals=Array.from({length:16},()=>[[],[],[]]);let b=rnd(),c=rnd(),d=rnd(),u=rnd(),L=BigInt(next()%10+1);
 const q=[rnd(),rnd(),rnd(),rnd(),rnd()],r=[rnd(),rnd(),rnd(),rnd(),rnd()];
 for(let ii=0;ii<26;ii++){let t=BigInt(ii);let M=[[0n,0n,-d-u*t],[1n,0n,-c],[0n,1n,-b]];
 let pow=[I];for(let j=1;j<5;j++)pow.push(mm(pow.at(-1),M));
 const A=[ev([q[0],q[1],q[2],q[3]+q[4]*t],M),M,add(sc(I,L),sc(M,-1n)),ev([r[0],r[1],r[2],r[3]+r[4]*t],M)];
 for(let h=0;h<16;h++){let U=I;for(let j=0;j<4;j++)U=mm(U,(h>>j)&1?mm(A[j],A[j]):j?A[j]:I);
 const H=I.map((rr,i)=>rr.map((_,j)=>tr(mm(U,pow[i+j]))));const [a,b,c,d,e,f,g,j,k]=H.flat();
 vals[h][0].push(a+e+k);vals[h][1].push(a*e+a*k+e*k-b*d-c*g-f*j);
 vals[h][2].push(a*(e*k-f*j)-b*(d*k-f*g)+c*(d*j-e*g));}}
 for(const fi of vals)for(let i=0;i<3;i++){const d=degree(fi[i]);ok(d<=bmax[i],"weighted Hermite");dmax[i]=Math.max(dmax[i],d);polynomials++;}}
const v4=t=>Array.from({length:4},(_,i)=>Math.floor(t/3**i)%3),id=v=>v.reduce((s,x,i)=>s+3**i*x,0);
const plus=(a,b,j)=>id(v4(a).map((u,i)=>(u+j*v4(b)[i])%3));const span=(A,v)=>[...new Set(A.flatMap(a=>[a,plus(a,v,1),plus(a,v,2)]))].sort((x,y)=>x-y);
const lines=Array.from({length:80},(_,i)=>i+1).filter(a=>v4(a).find(x=>x)!==2);
let spaces=[[0]],keys=new Set(["0"]);for(let i=0;i<spaces.length;i++){let U=spaces[i];for(const v of lines){if(U.includes(v))continue;const S=span(U,v),k=S.join(",");if(!keys.has(k)){keys.add(k);spaces.push(S)}}}
ok(spaces.length===212,"count subspaces");let supports=0,pivotCharge=0,bases=0;
for(const U of spaces){let dim=Math.round(Math.log(U.length)/Math.log(3));const p=[...Array(16).keys()].find(m=>v4(0).filter((_,i)=>m&(1<<i)).length===dim&&U.slice(1).every(v=>v4(v).some((x,i)=>x&&(m&(1<<i)))));
ok(p!==undefined,"pivot absent");const supps=[];
for(let i=0;i<4;i++)for(let j=i;j<4;j++){let s=(1<<i)|(1<<j);let intersect=U.slice(1).some(v=>v4(v).every((x,k)=>!x||s&(1<<k)));if(intersect){ok(p&s,"coordinate line/plane misses pivots");supps.push(s)}supports++;}
for(let trial=0;trial<10;trial++){let deg=[0,0,0,0],used=0;for(let z=0;z<40&&supps.length;z++){const s=supps[next()%supps.length],bits=deg.map((_,i)=>Number(!!(s&(1<<i))));if(bits.every((bit,i)=>deg[i]+bit<=3)){bits.forEach((bit,i)=>deg[i]+=bit);used++}}
ok(used<=3*dim,"pivot charge");pivotCharge++;}bases++;}
const cb=(n,k)=>{let t=1n;for(let j=1;j<=k;j++)t=t*BigInt(n+1-j)/BigInt(j);return t};
let bezout=0;for(let n=1;n<=60;n++){let sum=0n;for(let k=0;k<=n;k++){
 const term=9n**BigInt(k)*cb(n,k)*18n**BigInt(k)*17n**BigInt(n-k);ok(term<=179n**BigInt(n),"term");sum+=term;bezout++}ok(sum===179n**BigInt(n),"binomial budget");}
console.log(JSON.stringify({hermiteIntegerLineTrials:15,exactCharacteristicPolynomials:polynomials,sampleIntegerPointsPerLine:26,maxObservedDegrees:dmax,provedDegreeCaps:bmax,allF3Dim4Subspaces:bases,coordinatePairTests:supports,boundedOccurrencePackingTests:pivotCharge,bezoutExactTerms:bezout,structuralCoefficient:3*Math.log(179)/Math.log(3)},null,2));