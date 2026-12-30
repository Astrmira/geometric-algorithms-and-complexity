// Exact canonical butterfly switch probabilities and physical inscribed-ellipsoid controls.
const assert=(x,m)=>{if(!x)throw Error(m||"assert")};
const pow2=n=>1n<<BigInt(n);
function compositions(n,k,fn,a=[]){if(k===1){fn([...a,n]);return}for(let x=0;x<=n;x++)compositions(n-x,k-1,fn,[...a,x])}
function successNum(counts){let p=1n;for(let x of counts){if(x<2)return 0n;p*=pow2(x)-2n}return p}
let allocationChecks=0,strictSmoothChecks=0;
for(let blocks=1;blocks<=7;blocks++)for(let t=0;t<=18;t++){
 let lo=Math.floor(t/blocks),hi=t%blocks,bal=Array.from({length:blocks},(_,i)=>lo+(i<hi?1:0)),upper=successNum(bal);
 compositions(t,blocks,a=>{assert(successNum(a)<=upper,'balanced exact switch probability maximum');allocationChecks++;
  let i=a.findIndex(x=>x>=2),j=a.findIndex(x=>i>=0&&a[i]-x>=2);
  if(i>=0&&j>=0){let b=a.slice();b[i]--;b[j]++;assert(successNum(a)<=successNum(b),'balancing step monotonic');strictSmoothChecks++}
 });
}
function pathBits(m,x,y,level){return (x>>(m-level))*(1<<(m-level))+(y>>level)}
function coverWords(m,ps,lo,hi){const L=1<<m,full=(1<<L)-1;for(let l=lo;l<=hi;l++){let mask=0;for(const p of ps)mask|=1<<pathBits(m,p[0],p[1],l);if(mask!==full)return false}return true}
let exhaustive=[];
const factorial=n=>{let f=1n;for(let i=1;i<=n;i++)f*=BigInt(i);return f};
for(const [m,t,lo,hi] of [[1,2,0,1],[1,3,0,1],[1,5,0,1],[2,4,0,2],[2,5,0,2],[2,4,1,2]]){
 let L=1<<m,K=L*L,yes=0n,total=0n,ps=[];
 function rec(){if(ps.length===t){total++;if(coverWords(m,ps,lo,hi))yes++;return}for(let i=0;i<K;i++){ps.push([Math.floor(i/L),i%L]);rec();ps.pop()}}
 rec();
 let blocks=L/2,q=Math.floor(t/blocks),r=t%blocks,upper=successNum(Array.from({length:blocks},(_,i)=>q+(i<r?1:0))),levels=hi-lo;
 assert(yes*pow2(t*levels)<=total*upper**BigInt(levels),'exact conditional product bound');
 if(t===L&&lo===0&&hi===m)assert(yes===factorial(L)*pow2(m*L/2),'exact perfect digital butterfly permutation count');
 exhaustive.push({m,t,lo,hi,orderedSamples:total.toString(),covers:yes.toString(),balancedOneStepNumerator:upper.toString(),balancedOneStepDenom:pow2(t).toString()});
}
let seed=619837;
const rng=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%n}; // avoid low-bit cycles
function profiles(d,m,s0){assert(m%d===0,'balanced integer depth');let b=m/d;return Array.from({length:2*s0+1},(_,k)=>[b+k-s0,b-k+s0,...Array(d-2).fill(b)])}
function actualBank(d,m,s0,h,bits,small=false){
 const L=1<<m,N=h*L,D=1<<bits,es=profiles(d,m,s0),counts=es.map(()=>Array(L).fill(0)),boxCounts=es.map(()=>Array(L).fill(0)),stock=[];
 let ellipseSigns=0,strictHits=0,ties=0,actualFullSigns=0;
 for(let p=0;p<N;p++){
  let x=Array.from({length:d},()=>rng(D-2)+1);stock.push(x);
  for(let l=0;l<es.length;l++){
    const e=es[l],a=x.map((v,i)=>Math.floor(v/(1<<(bits-e[i]))));
    let code=0;for(let i=0;i<d;i++)code=code*(1<<e[i])+a[i];boxCounts[l][code]++;
    let z=x.map((v,i)=>(1<<(e[i]+1))*v-(2*a[i]+1)*D),g=z.reduce((s,u)=>s+u*u,0);
    if(g<D*D){counts[l][code]++;strictHits++}else if(g===D*D)ties++;
    ellipseSigns++;
    if(small){
      for(let c=0;c<L;c++){
        let c1=c,vv=Array(d);for(let i=d-1;i>=0;i--){vv[i]=c1%(1<<e[i]);c1=Math.floor(c1/(1<<e[i]));}
        let zz=x.map((v,i)=>(1<<(e[i]+1))*v-(2*vv[i]+1)*D),gg=zz.reduce((s,u)=>s+u*u,0);
        assert(c===code||(gg>=D*D),'actual ellipsoid contained in intended half-open box');
        actualFullSigns++;
      }
    }
  }
 }
 assert(new Set(stock.map(p=>p.toString())).size===N,'actual distinct physical labels');
 let lo=Math.min(...counts.flat()),hi=Math.max(...counts.flat()),boxlo=Math.min(...boxCounts.flat()),C=0;
 for(let e of es)C=Math.max(C,2*(Math.max(...e)-Math.min(...e)));
 let minBoxCover=null,minEllipseCover=null;
 if(small){
  const full=(1<<(L*es.length))-1;let dpB=Array(full+1).fill(1e6),dpE=Array(full+1).fill(1e6);dpB[0]=dpE[0]=0;
  for(const x of stock){
   let mb=0,me=0;
   for(let l=0;l<es.length;l++){
    let e=es[l],a=x.map((v,i)=>Math.floor(v/(1<<(bits-e[i])))),code=0;for(let i=0;i<d;i++)code=code*(1<<e[i])+a[i];
    const bit=1<<(l*L+code);mb|=bit;
    if(x.map((v,i)=>(1<<(e[i]+1))*v-(2*a[i]+1)*D).reduce((s,z)=>s+z*z,0)<D*D)me|=bit;
   }
   for(let mask=full;mask>=0;mask--){dpB[mask|mb]=Math.min(dpB[mask|mb],dpB[mask]+1);dpE[mask|me]=Math.min(dpE[mask|me],dpE[mask]+1);}
  }
  minBoxCover=dpB[full];minEllipseCover=dpE[full];assert(minEllipseCover>=minBoxCover,'true geometric cover dominates canonical box cover');
 }
 return{d,m,transitions:2*s0,N,L,actualQueries:L*es.length,conditionExponent:C,ellipseSigns,actualFullSigns,strictHits,ties,minEllipseHits:lo,maxEllipseHits:hi,minCanonicalBoxHits:boxlo,minBoxCover,minEllipseCover};
}
const banks=[actualBank(2,2,1,80,14,true),actualBank(2,8,4,200,23),actualBank(3,6,2,240,20),actualBank(3,9,1,160,22)];
// exact sufficient large-scale exponent certificates without evaluating gigantic L.
let scaleChecks=[];
for(let j of [20,40,60,100,200]){
 let m=1n<<BigInt(j),h=64n*m,s=m,cc=Math.max(1,Math.floor(j/2-2*Math.log2(j+1))),lhs=s,den=1n<<BigInt(2*cc),rhs=BigInt(cc)*(BigInt(j)+8n); // log(e h/c)<j+8
 assert(lhs>rhs*den,'certain negative first-moment exponent');scaleChecks.push({m:'2^'+j,h:'64 * 2^'+j,selectedPerL:cc});
}
console.log(JSON.stringify({allocationChecks,strictSmoothChecks,exhaustive,banks,scaleChecks},null,2));