// Exact finite Cantor controls for orthant inner boxes and capped digital occupancy.
// All geometric coordinates and comparisons are integers or BigInt rationals.
const assert=(x,m)=>{if(!x)throw Error(m||"assert")};
const sq=x=>x*x,abs=x=>Math.abs(x),pow3=n=>3n**BigInt(n);
const mod=x=>((x%3)+3)%3;
let seed=142857;
const rng=n=>{seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed%n};
function cantor(J){
 let s=[0];for(let j=0;j<J;j++)s=s.flatMap(x=>[3*x,3*x+2]);return s;
}
const J=4,S=cantor(J).map(x=>12*x),n=S.length,D=12*3**J;
let maxDouble=1,maxDnum=1,maxDden=1,doubleChecks=0;
for(const p of S)for(let rq=1;rq<=4*D;rq++){
 const a=S.filter(x=>4*abs(x-p)<=rq).length,b=S.filter(x=>4*abs(x-p)<=2*rq).length;
 assert(a>0,'support centered nonempty');if(b*maxDden>maxDnum*a){maxDnum=b;maxDden=a;}doubleChecks++;
}
maxDouble=maxDnum/maxDden;const DD=Math.floor((maxDnum+maxDden-1)/maxDden);
function comps(m){const a=[];for(let i=0;i<=m;i++)for(let j=0;j<=m-i;j++)a.push([i,j,m-i-j]);return a}
function digits(z,len){let ds=Array(len).fill(0);for(let i=len-1;i>=0;i--){ds[i]=Number(z%3n);z/=3n}assert(z===0n,'prefix integer');return ds}
const number=ds=>ds.reduce((a,x)=>3n*a+BigInt(x),0n);
function binom(n,k){let v=1;for(let j=1;j<=k;j++)v=v*(n-j+1)/j;return v}
function coeff(alpha,j,r){return j<r?0:mod(binom(j,r)*(alpha**(j-r)))}
function taylor(f,a){return f.map((_,r)=>mod(f.reduce((s,x,j)=>s+x*coeff(a,j,r),0)))}
function solve(prefix){
 let m=prefix.reduce((s,a)=>s+a.length,0),M=[];
 for(let a=0;a<3;a++)for(let r=0;r<prefix[a].length;r++)M.push([...Array.from({length:m},(_,j)=>coeff(a,j,r)),prefix[a][r]]);
 for(let c=0;c<m;c++){
  let k=c;while(k<m&&!M[k][c])k++;assert(k<m,'CRT rank');[M[c],M[k]]=[M[k],M[c]];
  let inv=M[c][c];for(let j=c;j<=m;j++)M[c][j]=mod(inv*M[c][j]);
  for(let r=0;r<m;r++)if(r!==c){let v=M[r][c];for(let j=c;j<=m;j++)M[r][j]=mod(M[r][j]-v*M[c][j]);}
 }
 const f=M.map(a=>a[m]);for(let a=0;a<3;a++)assert(taylor(f,a).slice(0,prefix[a].length).join('')===prefix[a].join(''),'CRT prescribed word');
 return f;
}
function elementary(lo,hi,den){
 let e=0;while(pow3(e)*BigInt(hi-lo)<4n*BigInt(den))e++;
 const k=BigInt(lo)*pow3(e)/BigInt(den)+1n;
 assert(k*BigInt(den)>BigInt(lo)*pow3(e)&&(k+1n)*BigInt(den)<BigInt(hi)*pow3(e),'strict interior elementary interval');
 return digits(k,e);
}
function capRep(prefix,step){
 let m=prefix.reduce((s,p)=>s+p.length,0),f=solve(prefix),pows=pow3(m);
 const caps=prefix.map(p=>Math.ceil(p.length/step)*step),rep=[];
 for(let a=0;a<3;a++){
  const k=number(taylor(f,a)),L=caps[a],z=(4n*k+1n)*pow3(L)/(4n*pows); // ideal non-boundary tail 1/4
  const orig=number(prefix[a]);assert(z/pow3(L-prefix[a].length)===orig,'cap nested in target prefix');
  let uNum=2n*z+1n,uDen=2n*pow3(L);
  const i=Number(uNum*BigInt(n)/uDen);assert(i>=0&&i<n,'finite quantile index');rep.push(S[i]);
 }
 return {rep,m,capsum:caps.reduce((a,b)=>a+b,0)};
}
let ballTests=0,signs=0,boundaryTies=0,positive=0,far=0,cornerChecks=0,marginalMassChecks=0,crtBallHits=0,orthantChecks=0,maxM=0;
for(let j=0;j<420;j++){
 let c;
 if(j<70)c=[Math.floor(D/2)+rng(11)-5,Math.floor(D/2)+rng(11)-5,rng(2*D)-D]; // actual gap origins
 else c=Array.from({length:3},()=>rng(12*D)-5*D);
 const q=Array.from({length:3},()=>S[rng(n)]);
 let radius2=q.reduce((s,x,i)=>s+sq(x-c[i]),0)+1+rng(D*D/20|0);
 if(c.some(x=>x<0||x>D))far++;
 let counts=Array(8).fill(0),total=0;
 for(const x of S)for(const y of S)for(const z of S){const p=[x,y,z];
   const distance=p.reduce((s,x,i)=>s+sq(x-c[i]),0),hit=distance<radius2;signs++;if(distance===radius2)boundaryTies++;
   if(hit){let mask=0;for(let i=0;i<3;i++)if(p[i]>=c[i])mask|=1<<i;counts[mask]++;total++;positive++}
 }
 assert(total>0,'selected true heavy');let mask=counts.indexOf(Math.max(...counts));assert(counts[mask]*8>=total,'one orthant mass');orthantChecks++;
 const p0=c.map((x,i)=>{const A=S.filter(y=>mask&(1<<i)?y>=x:y<=x);assert(A.length,'support side');return mask&(1<<i)?A[0]:A.at(-1)});
 const ds=p0.map((p,i)=>abs(p-c[i])),delta=radius2-ds.reduce((s,x)=>s+sq(x),0);assert(delta>0,'positive orthant surplus');
 let inner=[],outer=[],pre=[];
 for(let i=0;i<3;i++){
  const d=ds[i],p=p0[i];
  let a=S.filter(x=>sq(abs(x-p))+2*d*abs(x-p)<=delta);
  let b=S.filter(x=>36*sq(abs(x-p))+12*d*abs(x-p)<=delta); // inner radius w/6
  assert(b.length>0&&a.length>0,'p in centered cells');
  assert(b.length*DD**3>=a.length,'doubling margin inner/outer');marginalMassChecks++;
  inner.push([b[0],b.at(-1)]);outer.push(a.length);
  pre.push(elementary(S.indexOf(b[0]),S.indexOf(b.at(-1))+1,n));
 }
 assert(outer.reduce((a,b)=>a*b,1)>=counts[mask],'outer product mass');
 for(let k=0;k<8;k++){
  const p=inner.map((a,i)=>a[(k>>i)&1]);
  assert(p.reduce((s,x,i)=>s+sq(x-c[i]),0)<radius2,'whole closed inner box actual strict ball');cornerChecks++;
 }
 const cap=capRep(pre,1+rng(3));
 assert(cap.rep.reduce((s,x,i)=>s+sq(x-c[i]),0)<radius2,'actual Cantor cap representative in strict ball');
 maxM=Math.max(maxM,cap.m);crtBallHits++;ballTests++;
}
// Gap failure in one-dimensional two-component doubling law: old nearest-side choice.
let gapControls=0;
for(let j=3;j<=80;j++){
 const Q=1n<<BigInt(j),W=6n*Q,c=-6n,r=W+12n;
 const min=(a,b)=>a<b?a:b,max=(a,b)=>a>b?a:b;
 function mass(a,b){let l0=max(a,-2n*W),l1=min(b,-W),r0=max(a,W),r1=min(b,2n*W),out=0n;
  if(l1>l0)out+=(-W-l0)**2n-(-W-l1)**2n;
  if(r1>r0)out+=(r1-r0)*W;return out; // denominator 2W²
 }
 const total=mass(c-r,c+r),nearest=mass(-W-3n,-W+3n),right=mass(W-1n,W+1n),rightOuter=mass(W,c+r);
 assert(total===324n+6n*W&&nearest===9n&&4n*Q*nearest<total,'nearest-side ratio ->0');
 assert(rightOuter===6n*W&&right===W&&6n*right===rightOuter,'orthant centered ratio 1/6');
 gapControls++;
}
let profileTests=0,profileCountChecks=0;
for(let m=1;m<=45;m++)for(let step=1;step<=13;step++){
 const set=new Set();
 for(const e of comps(m)){
  const c=e.map(x=>Math.ceil(x/step)*step);assert(c.reduce((a,b)=>a+b,0)<=m+3*(step-1),'cap rounding depth');set.add(c.join(','));profileTests++;
 }
 const B=Math.ceil(m/step)+4;assert(set.size<=5*B*(B-1)/2,'composition cap cardinality');profileCountChecks++;
}
// Enumerate genuine digital nets and verify every elementary box at every shape.
let digitalBoxChecks=0,digitalBanks=0;
function digitalBank(m){
 const M=3**m,words=Array.from({length:M},(_,i)=>digits(BigInt(i),m).reverse());
 const T=words.map(f=>[0,1,2].map(a=>number(taylor(f,a))));
 for(const e of comps(m)){
  let set=new Set();for(const t of T){let key=t.map((x,i)=>(x/pow3(m-e[i])).toString()).join(',');set.add(key);digitalBoxChecks++}
  assert(set.size===M,'every total-depth box once');
 }
 digitalBanks++;return T;
}
for(let m=1;m<=7;m++)digitalBank(m);
const m=4,step=2,Tbank=digitalBank(m),prof=[...new Set(comps(m).map(e=>e.map(x=>Math.ceil(x/step)*step).join(',')))].map(x=>x.split(',').map(Number));
const depth=9,B=3**depth,profiles=prof.map(e=>({e,need:new Map(),chosen:new Map()}));
for(const p of profiles)for(let j=0;j<Tbank.length;j++){
 let key=Tbank[j].map((x,i)=>( (4n*x+1n)*pow3(p.e[i])/(4n*pow3(m))).toString()).join(',');p.need.set(key,j);
}
let N=70000,latent=new Map(),sampleCellTests=0;
for(let t=0;t<N;t++){
 const x=Array.from({length:3},()=>rng(B)); // finite-grid deterministic pseudorandom bank
 for(const p of profiles){
  let key=x.map((q,i)=>Math.floor(q/(3**(depth-p.e[i])))).join(',');sampleCellTests++;
  if(p.need.has(key)&&!p.chosen.has(key)){p.chosen.set(key,t);latent.set(t,x)}
 }
}
let capCells=0;
for(const p of profiles){assert(p.need.size===p.chosen.size,'every target cap cell occupied');capCells+=p.chosen.size}
let empiricalBoxChecks=0,realChosen=new Set(),Bcantor=cantor(12);
for(const e of comps(m)){
 const caps=e.map(x=>Math.ceil(x/step)*step),p=profiles.find(x=>x.e.join(',')===caps.join(','));
 for(const t of Tbank){
  const key=t.map((x,i)=>((4n*x+1n)*pow3(caps[i])/(4n*pow3(m))).toString()).join(',');
  const label=p.chosen.get(key),u=latent.get(label),q=u.map(x=>Bcantor[Number((BigInt(2*x+1)*BigInt(Bcantor.length))/BigInt(2*B))]);
  for(let i=0;i<3;i++){
   const a=Number(t[i]/pow3(m-e[i])),r=Math.floor((u[i]+0.5)/(3**(depth-e[i])));
   assert(a===r,'actual sample rep hits intended latent box'); 
   const lo=Math.floor(a*Bcantor.length/(3**e[i])),hi=Math.min(Bcantor.length-1,Math.floor((a+1)*Bcantor.length/(3**e[i])));
   assert(q[i]>=Bcantor[lo]&&q[i]<=Bcantor[hi],'actual Cantor quantile coordinate');
  }
  realChosen.add(q.join(','));empiricalBoxChecks++;
 }
}
console.log(JSON.stringify({marginalSites:n,marginalDoublingChecks:doubleChecks,maxDouble,maxDnum,maxDden,actualBalls:ballTests,ballSignTests:signs,boundaryTies,actualHits:positive,exteriorCenters:far,orthantChecks,boxCornerChecks:cornerChecks,marginalMassChecks,actualCRTBallHits:crtBallHits,largestCRTDepth:maxM,gapControls,profileTests,profileCountChecks,digitalBanks,digitalBoxChecks,pseudorandomStock:N,capProfiles:profiles.length,capCells,actualSampleCellTests:sampleCellTests,actualSelectedLabels:latent.size,distinctPhysicalSelected:realChosen.size,empiricalBoxChecks},null,2));