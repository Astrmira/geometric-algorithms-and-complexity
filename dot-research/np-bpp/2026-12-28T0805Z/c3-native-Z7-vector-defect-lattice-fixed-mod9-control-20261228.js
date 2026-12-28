// Fixed predeclared Z7 directed triangle diagnostic, no raw inventory generation.
// Excluded unordered triples are translates of 013 and 023, from prior graph-audit chart.
const omitted=new Set();
for(const a of [[0,1,3],[0,2,3]]) for(let s=0;s<7;s++)
  omitted.add(a.map(i=>(i+s)%7).sort((x,y)=>x-y).join(","));
const triples=[];
for(let i=0;i<7;i++)for(let j=i+1;j<7;j++)for(let k=j+1;k<7;k++)
  if(!omitted.has([i,j,k].join(","))) triples.push([i,j,k]);
const rows=triples.flatMap(t=>[t,t]); // the two actual directed row types have equal odd Q3
const ct=[]; // column order first six degree-one terms, then fifteen degree-two
for(let i=1;i<=6;i++)ct.push([i]);for(let i=1;i<=6;i++)for(let j=i+1;j<=6;j++)ct.push([i,j]);
const C=triples.map(t=>ct.map(js=>js.every(v=>t.includes(v))?(js.length===1?-1:1):0));
function det(A0){
  let A=A0.map(x=>x.map(BigInt)),prior=1n,sg=1n;
  for(let k=0;k<A.length-1;k++){
    let p=k;while(p<A.length&&A[p][k]===0n)p++;
    if(p===A.length)return 0n;
    if(p!==k){[A[k],A[p]]=[A[p],A[k]];sg=-sg;}
    const piv=A[k][k];
    for(let i=k+1;i<A.length;i++){
      for(let j=k+1;j<A.length;j++){
        const v=A[i][j]*piv-A[i][k]*A[k][j];
        if(v%prior!==0n)throw Error("Bareiss division");
        A[i][j]=v/prior;
      }
      A[i][k]=0n;
    }
    prior=piv;
  }
  return sg*A[A.length-1][A.length-1];
}
const d=det(C);
const cn=ct.map((_,j)=>det(C.map(row=>row.map((x,k)=>k===j?-1:x))));
const edges=ct.map(v=>v.length===1?[0,v[0]]:v); // same ordered columns as normal points
const f=Array.from({length:6},(_,j)=>edges.map(e=>e.includes(j+1)?1:0));
const seed=f.slice();
for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)seed.push(f[i].map((x,k)=>-2*x*f[j][k]));
const seedDet=det(seed); // seed rows by normal coordinate columns
function inSeed(y){
  const a=y.slice(0,6);
  for(let j=6;j<ct.length;j++){
    const [i,k]=ct[j];
    if((a[i-1]+a[k-1]-y[j])%2!==0)return false;
  }
  return true;
}
let closureChecks=0,qImageChecks=0,truthChecks=0;
for(let j=0;j<6;j++)for(const v of seed){
  if(!inSeed(v.map((x,k)=>-2*f[j][k]*x)))throw Error("closure");
  closureChecks++;
}
for(let i=0;i<triples.length;i++){
  const t=triples[i];
  for(let j=0;j<seed.length;j++){
    const dy=edges.reduce((sum,e,k)=>sum+(e.every(v=>t.includes(v))?seed[j][k]:0),0);
    if(dy%2!==0||-dy/2!==C[i][j])throw Error("q image");
    qImageChecks++;
  }
}
for(let mask=0;mask<64;mask++){
  for(let i=0;i<rows.length;i++){
    const t=rows[i],b=t.map(v=>v===0?0:(mask>>(v-1))&1);
    const actual=b[0]===b[1]&&b[1]===b[2]?1:0;
    const evalQ=1+ct.reduce((s,js,j)=>s+(js.every(v=>(mask>>(v-1))&1)?C[i>>1][j]:0),0);
    if(evalQ!==actual)throw Error("q polynomial");
    truthChecks++;
  }
}
const mod=(x,m)=>((x%m)+m)%m;
function modMembership(p,a,track=false){
  const M=p**a,A=C.map(row=>row.map(x=>mod(x,M))),b=triples.map(()=>M-1);
  const m=A.length,n=A[0].length, L=triples.map((_,i)=>triples.map((__,j)=>i===j?1:0));
  let k=0,vals=[],bad=[];
  function val(x){if(!x)return a;let j=0;while(x%p===0){x/=p;j++}return j}
  while(k<m&&k<n){
    let i0=-1,j0=-1,v=a;
    for(let i=k;i<m;i++)for(let j=k;j<n;j++)if(val(A[i][j])<v){v=val(A[i][j]);i0=i;j0=j;}
    if(i0<0)break;
    [A[k],A[i0]]=[A[i0],A[k]];[b[k],b[i0]]=[b[i0],b[k]];[L[k],L[i0]]=[L[i0],L[k]];
    for(let i=0;i<m;i++)[A[i][k],A[i][j0]]=[A[i][j0],A[i][k]];
    const pp=p**v,odd=A[k][k]/pp;let inv=1;while(mod(inv*odd,M)!==1)inv++;
    for(let j=k;j<n;j++)A[k][j]=mod(A[k][j]*inv,M);
    b[k]=mod(b[k]*inv,M);L[k]=L[k].map(x=>mod(x*inv,M));
    if(A[k][k]!==pp)throw Error("normalize");
    if(b[k]%pp)bad.push(["pivot",k,v,b[k]]);
    for(let i=k+1;i<m;i++){
      if(A[i][k]%pp)throw Error("row divisibility");
      const x=A[i][k]/pp;
      for(let j=k;j<n;j++)A[i][j]=mod(A[i][j]-x*A[k][j],M);
      b[i]=mod(b[i]-x*b[k],M);
      for(let j=0;j<m;j++)L[i][j]=mod(L[i][j]-x*L[k][j],M);
    }
    for(let j=k+1;j<n;j++){
      if(A[k][j]%pp)throw Error("col divisibility");
      const x=A[k][j]/pp;
      for(let i=k;i<m;i++)A[i][j]=mod(A[i][j]-x*A[i][k],M);
    }
    vals.push(v);k++;
  }
  for(let i=k;i<m;i++){if(A[i].some(x=>x!==0))throw Error("leftover");if(b[i])bad.push(["zero",i,b[i]]);}
  const result={p,a,pivots:vals,feasible:bad.length===0,bad};
  if(track&&!result.feasible){
    const e=bad.find(x=>x[0]==="zero");
    if(!e)throw Error("expected zero witness");
    const l=L[e[1]], rhs=mod(l.reduce((x,y)=>x+y,0),M);
    if(rhs===0||ct.some((_,j)=>mod(l.reduce((x,y,i)=>x+y*C[i][j],0),M)!==0))throw Error("annihilator");
    let dp=Array(M).fill(rows.length+1);dp[0]=0;
    for(const w of l){const old=dp.slice();for(let h=0;h<M;h++)dp[mod(h+w,M)]=Math.min(dp[mod(h+w,M)],old[h]+1);}
    result.witness={l,rhs,minNumberOfUnorderedQ3:dp[rhs]};
  }
  return result;
}
const out={triples,physicalRowCount:rows.length,rank4PointControl:false,anchor:0,monomialColumnOrder:ct,
 coefficientDeterminant:d.toString(),cramerNumerators:cn.map(x=>x.toString()),
 integerTargetMembership:cn.every(x=>x%d===0n),evaluationSeedDeterminant:seedDet.toString(),
 evaluationSeedClosureChecks:closureChecks,qImageChecks,truthChecks,
 twoPrimary:Array.from({length:6},(_,i)=>modMembership(2,i+1)),
 threePrimary:[modMembership(3,1),modMembership(3,2,true),modMembership(3,3)]};
const asJSON=JSON.stringify(out,null,2);
// Node standalone: console.log(asJSON); functions.exec replay uses returned JSON.

console.log(asJSON);
