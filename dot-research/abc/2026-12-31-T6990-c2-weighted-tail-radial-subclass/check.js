"use strict";
const gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b){const r=a%b;a=b;b=r}return a};
const q=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);if(!b)throw Error("zero denom");if(b<0n){a=-a;b=-b}const d=gcd(a,b);return [a/d,b/d]};
const add=(a,b)=>q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]), neg=a=>[-a[0],a[1]], sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>q(a[0]*b[0],a[1]*b[1]),div=(a,b)=>q(a[0]*b[1],a[1]*b[0]),cmp=(a,b)=>{const c=a[0]*b[1]-b[0]*a[1];return c<0n?-1:c>0n?1:0},sq=a=>mul(a,a);
const min=(a,b)=>cmp(a,b)<=0?a:b,max=(a,b)=>cmp(a,b)>=0?a:b;
const zero=q(0),one=q(1),two=q(2),four=q(4);
const sum=xs=>xs.reduce(add,zero), dot=(a,b)=>sum(a.map((x,j)=>mul(x,b[j]))), norm=a=>dot(a,a), scale=(a,b)=>a.map(x=>mul(x,b)), plus=(a,b)=>a.map((x,j)=>add(x,b[j])), minus=(a,b)=>plus(a,scale(b,q(-1)));
const assert=(s,msg)=>{if(!s)throw Error(msg)};
const score=(r,p)=>sub(sub(sub(sub(p[2],mul(r.alpha,p[0])),mul(r.beta,p[1])),mul(r.kappa,norm(p))),r.tau);
const ke=(r,t)=>add(r.kappa,mul(r.beta,t));
const repr=a=>a[0].toString()+"/"+a[1].toString(), label=p=>p.map(repr).join(",");
function center(r){return [div(neg(r.alpha),mul(two,r.kappa)),div(neg(r.beta),mul(two,r.kappa)),div(one,mul(two,r.kappa))]}
function checkPhysical(r,p){const c=center(r),R2=sub(norm(c),div(r.tau,r.kappa)),v=sub(R2,norm(minus(p,c)));assert(cmp(R2,zero)>0,"physical radius");assert(cmp(mul(v,r.kappa),score(r,p))===0,"actual ball power")}
const point=(t,s,L)=>{const Q=div(one,sum([sq(L),sq(t),sq(s)]));return {Q,plus:[mul(L,Q),mul(t,Q),mul(s,Q)],minus:[neg(mul(L,Q)),mul(t,Q),mul(s,Q)]}};

const result={physicalPowers:0,poolChecks:0,aggregateDensityChecks:0,aggregateOverlapChecks:0,swapMasks:0,stratifiedMeanChecks:0,posteriorInequalityChecks:0,informationTailChecks:0,weightedTreeChecks:0,entropyDiagnostics:[],banks:[]};
const abs=x=>cmp(x,zero)<0?neg(x):x,power=(r,p)=>sub(r.R2,norm(minus(p,r.c))),pow=(a,n)=>n>=0?q(BigInt(a)**BigInt(n)):q(1,BigInt(a)**BigInt(-n));
function intervalBall(l,u){return {c:[div(add(l,u),two),zero,zero],R2:sq(div(sub(u,l),two))}}
const P=[],blocks=[],Kc=6,Nb=42,target={c:[q(1,2),zero,zero],R2:q(1,4)};
for(let b=0;b<Nb;b++){
 const x=pow(16,-2*(Nb-b)-2),ids=[],cnt=1+(b*7)%6;
 for(let j=0;j<cnt;j++){const Y=q(2*j-(cnt-1),512),Z=q((j*3+b)%5-2,1024),p=scale([one,Y,Z],x);ids.push(P.length);P.push(p);
  assert(cmp(power(target,p),zero)>0,"true radial target hit");result.physicalPowers++}
 blocks.push(ids)
}
const k=P.length,pools=[],ranges=[];let cursor=0;
for(let g=0;g<Kc;g++){
 let ids=[],lo=cursor;while(ids.length<k/(2*Kc)){assert(cursor<Nb,"enough actual hits");ids.push(...blocks[cursor++])}
 pools.push(ids);ranges.push([lo,cursor-1]);assert(ids.length>=k/(2*Kc),"balanced contiguous color pool");result.poolChecks++;
 for(const id of ids){assert(cmp(q(1,Kc*ids.length),q(4,k))<=0,"constant aggregate atom cap");result.aggregateDensityChecks++}
}
const R=[];
for(let g=0;g<Kc;g++){
 const [lo,hi]=ranges[g],L=div(P[blocks[lo][0]][0],two),U=mul(two,P[blocks[hi][0]][0]);R.push(intervalBall(L,U))
}
for(let j=0;j<5;j++){
 const [lo,hi]=ranges[j],p=P[blocks[lo][0]],x=p[0];R.push({c:p,R2:sq(div(x,q(32)))})
}
const hit=R.map(r=>P.map(p=>{const g=power(r,p);assert(cmp(g,zero)!==0,"strict actual competitor");result.physicalPowers++;return cmp(g,zero)>0}));
const probs=hit.map(h=>pools.map(ids=>q(ids.filter(i=>h[i]).length,ids.length)));
for(let i=0;i<R.length;i++){
 const mean=div(sum(probs[i]),q(Kc)),ov=hit[i].filter(Boolean).length;
 assert(cmp(mean,q(4*ov,k))<=0,"actual aggregate overlap cap");
 if(i<Kc){assert(probs[i].every((p,g)=>cmp(p,g===i?one:zero)===0),"entire one color pool overlap, zero others")}
 result.aggregateOverlapChecks++;
 // exact count-distribution mean from independent strata
 let dist=[one];for(const p of probs[i]){const n=Array(dist.length+1).fill(zero);for(let j=0;j<dist.length;j++){n[j]=add(n[j],mul(dist[j],sub(one,p)));n[j+1]=add(n[j+1],mul(dist[j],p))}dist=n}
 const avg=sum(dist.map((v,j)=>mul(v,q(j))));assert(cmp(sum(dist),one)===0&&cmp(avg,sum(probs[i]))===0,"actual stratified count mean");result.stratifiedMeanChecks++;
}
for(let tr=0;tr<40;tr++){
 const pair=pools.map((p,g)=>[p[(tr*7+g*3)%p.length],p[(tr*11+g*5+1)%p.length]]);
 for(const h of hit){let sumdiff=0;for(let mask=0;mask<1<<Kc;mask++){
  let dif=0;for(let g=0;g<Kc;g++){let j=mask>>g&1;dif+=Number(h[pair[g][j]])-Number(h[pair[g][1-j]])}sumdiff+=dif;result.swapMasks++
 }
 assert(sumdiff===0,"exact paired-swap centered difference even concentrated pool")}
}
const sample=pools.map(p=>p[0]);
for(let i=0;i<hit.length;i++)assert(cmp(q(sample.filter(p=>hit[i][p]).length,Kc),add(div(sum(probs[i]),q(Kc)),q(1,3)))<=0,"actual sample aggregate additive control");
result.banks.push({actualLabels:P.length,radialBlocks:Nb,colors:Kc,poolSizes:pools.map(p=>p.length),actualCompetitors:R.length,wholeColorOverlaps:Kc});
// Weighted actual row/label law with shared physical labels in adjacent row pairs.
// Distinct center-line interval rows of size k0, variable radii; weights nonuniform.
{
 const M=24,k0=4,N=M*(k0-1)+1,P=Array.from({length:N},(_,i)=>[q(i),zero,zero]),rows=[];
 for(let i=0;i<M;i++){const c=[q(2*i*(k0-1)+k0-1,2),zero,zero],rad=add(q(k0-1,2),q(i%3+1,8)),r={c,R2:sq(rad)},H=[];
  for(let j=0;j<N;j++){const g=power(r,P[j]);assert(cmp(g,zero)!==0,"strict physical weighted-row trace");if(cmp(g,zero)>0)H.push(j);result.physicalPowers++}
  assert(H.length===k0,"weighted row size");rows.push(i%2?H.slice().reverse():H)
 }
 const base=rows.map((_,i)=>q((i*13)%17+1)),sumB=sum(base),weights=base.map(x=>div(x,sumB));
 const probs=Array(N).fill(zero);
 for(let i=0;i<M;i++)for(const p of rows[i])probs[p]=add(probs[p],div(weights[i],q(k0)));
 assert(cmp(sum(probs),one)===0,"true mark distribution");
 for(let j=0;j<=20;j++){
  const cap=q(1,BigInt(N)*(1n<<BigInt(j))),mass=sum(probs.filter(p=>cmp(p,cap)<0));
  assert(cmp(mass,q(1,1n<<BigInt(j)))<=0,"exact information-tail label atom");result.informationTailChecks++
 }
 let level=[Array.from({length:M},(_,i)=>i)];
 for(let depth=0;depth<8;depth++){
  const pV=level.map(L=>sum(L.map(i=>weights[i]))),joint=new Map(),jointPG=new Map(),probsPG=new Map();
  for(let j=0;j<level.length;j++)for(let i of level[j])for(let g=0;g<k0;g++){
   const p=rows[i][g],v=div(weights[i],q(k0)),key=j+":"+p,key2=j+":"+p+":"+g,key3=p+":"+g;
   joint.set(key,add(joint.get(key)||zero,v));jointPG.set(key2,add(jointPG.get(key2)||zero,v));probsPG.set(key3,add(probsPG.get(key3)||zero,v))
  }
  for(const [key,z] of joint){const [j,p]=key.split(":").map(Number),posterior=div(z,probs[p]);assert(cmp(pV[j],mul(probs[p],posterior))>=0,"exact joint<=node mass");result.posteriorInequalityChecks++}
  const num=q=>Number(q[0])/Number(q[1]),
   HVP=[...joint].reduce((z,[key,v])=>{const p=Number(key.split(":")[1]);return z-num(v)*Math.log(num(v)/num(probs[p]))},0),
   HVPG=[...jointPG].reduce((z,[key,v])=>{const keyPG=key.split(":").slice(1).join(":");return z-num(v)*Math.log(num(v)/num(probsPG.get(keyPG)))},0);
  assert(HVP<=HVPG+Math.log(k0)+1e-10,"entropy bound numerical diagnostic");
  result.entropyDiagnostics.push({depth,nodes:level.length,HVP,HVPG});
  let next=[];
  for(let j=0;j<level.length;j++){
   const L=level[j],p=pV[j];if(L.length<2||cmp(p,q(1,8))<=0){next.push(L);continue}
   let best=1,bestdiff=one;
   for(let ql=1;ql<L.length;ql++){
    const w=sum(L.slice(0,ql).map(i=>weights[i])),dif=abs(sub(w,div(p,two)));
    if(cmp(dif,bestdiff)<0){bestdiff=dif;best=ql}
   }
   const left=L.slice(0,best),right=L.slice(best),mass=sum(left.map(i=>weights[i]));
   assert(left.length&&right.length&&cmp(add(mass,sum(right.map(i=>weights[i]))),p)===0,"exact weighted child partition");result.weightedTreeChecks++;next.push(left,right)
  }
  if(next.length===level.length)break;level=next
 }
 result.banks.push({actualWeightedRows:M,N,k:k0,terminalNodes:level.length})
}
console.log(JSON.stringify(result,null,2));