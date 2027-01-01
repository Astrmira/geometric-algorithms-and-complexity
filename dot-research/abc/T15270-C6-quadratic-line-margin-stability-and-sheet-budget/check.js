// Two exact rational examples of the stable-margin certificate, rank 3 and rank 2.
const A=(x,m)=>{if(!x)throw Error(m)};
const X=[-3,-1,1,3],outside=[[0,2],[1,3],[2,-2]];
// Original coefficient order 1,x,y,x²,xy,y².
const z=(x,y)=>[1,x,y,x*x,x*y,y*y];
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0);
const D=10000; // scale score by D before normalizing
let checks=0;const rows=[];
const norm2=a=>dot(a,a), abs=Math.abs;
for(const rank of [3,2]){
  const q=rank===3?[0,0,0,1,0,D]:[1,0,0,0,0,D]; // U excludes xy or x²
  const qp=[0,0,0,0,0,D];
  const featureNormBound=11;for(const x of X)A(norm2(z(x,0))<121,"feature bound");for(const [x,y] of outside)A(norm2(z(x,y))<121,"feature bound");
  let etaNum=0;
  for(const x of X){
    // Store perturbed augmented feature multiplied by D; change y² to -x²/D or -1/D.
    const old=z(x,0),p=old.map(v=>v*D),delta=rank===3?x*x:1;p[5]=-delta;
    etaNum=Math.max(etaNum,delta);
    A(dot(q,p)===0,"perturbed marked support");A(dot(qp,old)===0,"corrected support");checks+=2;
  }
  const marginNum=Math.min(...outside.map(([x,y])=>dot(q,z(x,y))));
  for(const [x,y] of outside){A(dot(qp,z(x,y))>0,"strict corrected outsiders");checks++;}
  // sigma lower bound 16/97 for rank3 Vandermonde V (det=16,
  // trace of V^T V=97). Rank2 uses det Gram=24, trace=14, hence sigma>1.
  const sigN=rank===3?16:1,sigD=rank===3?97:1;
  const evals=[-3,-1,1];
  if(rank===3){
    const det=(evals[1]-evals[0])*(evals[2]-evals[0])*(evals[2]-evals[1]),trace=evals.reduce((s,x)=>s+1+x*x+x**4,0);
    A(det===16&&trace===97,"exact Vandermonde bound");
  }else{
    const sum=evals.reduce((s,x)=>s+x,0),sum2=evals.reduce((s,x)=>s+x*x,0),det=3*sum2-sum*sum;
    A(det===24&&3+sum2===14&&det>14,"exact rank two Gram bound");
  }
  // ||q||<2D, sqrt3<2. Rational inequality certifies m/||q||
  // > eta (1+sqrt3*M/sigma). No actual floating SVD or norm used.
  A(norm2(q)<4*D*D,"score norm bound");
  A(marginNum*sigN>2*etaNum*(sigN+2*featureNormBound*sigD),"exact normalized margin criterion");
  checks+=2;
  rows.push({rank,etaNumerator:etaNum,etaDenominator:D,unnormalizedMargin:marginNum,sigmaLower:[sigN,sigD]});
}
console.log(JSON.stringify({checks,rows},null,2));
