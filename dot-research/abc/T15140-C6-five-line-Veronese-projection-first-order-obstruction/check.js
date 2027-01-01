// Exact bounded integer controls for the five-line Veronese projection theorem.
// Node.js, no dependencies. The finite audit supplements the analytic proof.
const assert=(x,msg)=>{if(!x)throw Error(msg)};
const X=[-3,-1,1,3],z=[-1,1];
let tests=0,weak=0,strict=0,derivativeRelaxed=0,zeros=0,weakWithDerivativeRejected=0,forcedCountDistribution={};
let weakCounterExample=null,strictCounterExample=null;
function feasible(a,b,c,d,e,mode){
  for(const j of z){
    let L=3*Math.abs(c-2*e*j),R=2*Math.max(Math.abs(b-d*j),3*Math.abs(e));
    if(mode==="strict"?!(L<R||L===0&&R===0):L>R)return false;
    // If equality can only use L'=y+j, a nonzero third difference excludes it.
    if(mode==="derivative"&&c===0&&e!==0&&Math.abs(b-d*j)<3*Math.abs(e))return false;
    L=3*Math.abs(a-2*d*j);R=2*Math.max(Math.abs(b-e*j),3*Math.abs(d));
    if(mode==="strict"?!(L<R||L===0&&R===0):L>R)return false;
    if(mode==="derivative"&&a===0&&d!==0&&Math.abs(b-e*j)<3*Math.abs(d))return false;
  }
  const L=2*Math.abs(a-2*b+c),R=Math.max(Math.abs(c-a),4*Math.abs(e-d));
  return mode==="strict"?(L<R||L===0&&R===0):L<=R;
}
for(let a=-8;a<=8;a++)for(let b=-8;b<=8;b++)for(let c=-8;c<=8;c++)for(let d=-8;d<=8;d++)for(let e=-8;e<=8;e++){
  tests++;
  const f=feasible(a,b,c,d,e,"weak"),fs=feasible(a,b,c,d,e,"strict"),fd=feasible(a,b,c,d,e,"derivative");
  const zero=a===0&&b===0&&c===0&&d===0&&e===0;
  if(zero)zeros++;
  assert(fs===zero,"strict pattern excludes every nonzero functional");
  assert(fd===zero,"derivative-augmented weak pattern excludes every nonzero functional");
  if(f)weak++;if(fs)strict++;if(fd)derivativeRelaxed++;
  if(f&&!fd)weakWithDerivativeRejected++; if(f&&!zero){let k=0;for(const j of z){if(c===0&&e!==0&&Math.abs(b-d*j)<3*Math.abs(e))k++;if(a===0&&d!==0&&Math.abs(b-e*j)<3*Math.abs(d))k++;}assert(k>=2,"at least two forced lines");forcedCountDistribution[k]=(forcedCountDistribution[k]||0)+1;}
  if(f&&!zero&&!(a===0&&c===0&&e===-d&&2*Math.abs(d)===Math.abs(b))&&!weakCounterExample)
     weakCounterExample=[a,b,c,d,e];
}
// Explicit weak controls: normalized beta=2, alpha=gamma=0,
// delta=+/-1 and epsilon=-delta; these satisfy weak exposure but not strict.
let weakSigns=0,annihilatorTests=0,thirdDifferenceControls=0;
for(const d of z){
  const a=0,b=2,c=0,e=-d,t=2*b/(e-d),polys=[];
  assert(t===2||t===-2,"diagonal translation");
  for(const j of z){
    polys.push({on:(x,y)=>y===j,val:(x,y)=>y*y-1,coeff:[0,0,1,0,0]});
    polys.push({on:(x,y)=>x===j,val:(x,y)=>x*x-1,coeff:[1,0,0,0,0]});
  }
  polys.push({on:(x,y)=>x===y,val:(x,y)=>(y-x)*(y-x+t),coeff:[1,-2,1,-t,t]});
  for(const P of polys){
    const [A,B,C,D,E]=P.coeff;
    assert(a*A+b*B+c*C+d*D+e*E===0,"weak annihilation");annihilatorTests++;
    for(const x of X)for(const y of X){assert(P.on(x,y)?P.val(x,y)===0:P.val(x,y)>=0,"weak signs");weakSigns++;}
  }
}
const lam=[-1,3,-3,1];
for(let a0=1;a0<=7;a0++)for(let b0=1;b0<=7;b0++)for(const j of z)for(let row=0;row<2;row++){
  const c0=5*(a0+b0),slope=row?a0:b0,fix=row?b0:a0,
    wnormal=row?-a0:b0,D=X.reduce((s,x,i)=>s+lam[i]*(c0+slope*x+fix*j)**3,0);
  assert(D===6*(2*slope)**3,"third finite difference");
  assert(2*j*wnormal*D!==0,"forced-row/column derivative obstruction");
  thirdDifferenceControls++;
}
console.log(JSON.stringify({tests,weak,strict,derivativeRelaxed,zeros,weakWithDerivativeRejected,weakCounterExample,forcedCountDistribution,annihilatorTests,weakSigns,thirdDifferenceControls},null,2));
