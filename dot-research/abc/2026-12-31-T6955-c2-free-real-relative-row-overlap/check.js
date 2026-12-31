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

const result={physicalPowers:0,diskMarkChecks:0,diskAffineTests:0,diskSignTransfers:0,robustDirectionChecks:0,heightChecks:0,tripleChecks:0,minimumWindows:0,heavyPoolChecks:0,heavyMarkChecks:0,heavyRangeChecks:0,rankTripleChecks:0,rankColorMassChecks:0,samplingFirstMasks:0,samplingViolations:0,samplingComparatorChecks:0,samplingSwapMasks:0,samplingPatternChecks:0,banks:[]};
const power=(r,p)=>sub(r.R2,norm(minus(p,r.c))),cross2=(a,b)=>sub(mul(a[0],b[1]),mul(a[1],b[0])),orient=(a,b,c)=>cross2(minus(b,a),minus(c,a)),
 affine=(A,p)=>add(add(mul(A[0],p[0]),mul(A[1],p[1])),A[2]),line=(p,q)=>[sub(p[1],q[1]),sub(q[0],p[0]),cross2(p,q)],
 abs=x=>cmp(x,zero)<0?neg(x):x,inf=p=>p.map(abs).reduce(max),pow=(a,n)=>n>=0?q(BigInt(a)**BigInt(n)):q(1,BigInt(a)**BigInt(-n));
// True ordinary-ball exclusive separators in common small projection disks.
{
 const K=24,M=6,Q=[];
 for(let rot=0;rot<4;rot++)for(const a of [-5,-3,-1,1,3,5]){
  const t=q(a,128),dn=add(one,sq(t));let v=scale([div(sub(one,sq(t)),dn),div(mul(two,t),dn)],q(1,4));
  for(let j=0;j<rot;j++)v=[neg(v[1]),v[0]];Q.push(v)
 }
 let det=one;for(let a=0;a<K;a++)for(let b=a+1;b<K;b++)for(let c=b+1;c<K;c++){
  const z=abs(orient(Q[a],Q[b],Q[c]));assert(cmp(z,zero)>0,"strict reference circle");det=min(det,z)
 }
 const r0=div(det,q(1024)),stock=[],rows=[];
 assert(cmp(det,mul(q(8),r0))>0,"certified reference strip width");
 for(let i=0;i<M;i++){
  const H=q(3*i),c=[q(i,128),q(-i,256),H];rows.push({c,R2:q(1,4)});
  for(let g=0;g<K;g++){
   const u=plus(Q[g],[mul(q((i+g)%5-2,16),r0),mul(q((i*3+g)%5-2,16),r0)]),p=[...u,H];
   assert(cmp(norm(minus(u,Q[g])),sq(r0))<0,"small common projection disk");
   stock.push(p);result.diskMarkChecks++;
  }
 }
 for(let i=0;i<M;i++)for(let p=0;p<stock.length;p++){const g=power(rows[i],stock[p]);assert(cmp(g,zero)===(Math.floor(p/K)===i?1:-1),"true actual exclusive row");result.physicalPowers++}
 const Aij=(i,j)=>{const a=rows[i],b=rows[j],den=mul(two,sub(b.c[2],a.c[2]));return [div(mul(two,sub(a.c[0],b.c[0])),den),div(mul(two,sub(a.c[1],b.c[1])),den),div(sub(sub(a.R2,norm(a.c)),sub(b.R2,norm(b.c))),den)]};
 const xy=p=>p.slice(0,2);
 function test(A){
  if(A.every(x=>cmp(x,zero)===0))return;
  const normA=add(sq(A[0]),sq(A[1]));
  let close=0;
  for(let g=0;g<K;g++){
   const dist=cmp(sq(affine(A,Q[g])),mul(sq(r0),normA))<=0;
   if(dist)close++;
   const signs=Array.from({length:M},(_,i)=>cmp(affine(A,xy(stock[i*K+g])),zero));
   if(signs.includes(0)||(signs.includes(-1)&&signs.includes(1)))assert(dist,"exceptional color implies true disk crossing");
   if(!dist){assert(signs.every(x=>x===signs[0])&&signs[0]!==0,"strict small-disk sign transfer");result.diskSignTransfers+=signs.length}
  } assert(close<=2,"fixed circle rep strip bound");result.diskAffineTests++
 }
 for(let i=0;i<M;i++){
  for(let g=0;g<K;g++)for(let j=1;j<=5;j++){
   assert(cmp(cross2(xy(stock[i*K+g]),xy(stock[i*K+(g+j)%K])),zero)>0,"common projected origin after <=4 deletions");result.robustDirectionChecks++
  }
  for(let j=i+1;j<M;j++){
   const A=Aij(i,j);test(A);const a0=affine(A,[zero,zero]);
   assert(cmp(a0,rows[i].c[2])>0&&cmp(a0,rows[j].c[2])<0,"robust heights ordered");result.heightChecks++;
   for(let l=j+1;l<M;l++){
    const B=minus(Aij(j,l),Aij(i,j));test(B);
    for(let g=0;g<K;g++)assert(cmp(affine(B,xy(stock[j*K+g])),zero)>0,"actual middle exclusive difference"),result.tripleChecks++
   }
  }
 }
 for(let i=0;i<stock.length;i+=7)for(let j=i+1;j<stock.length;j+=17)test(line(xy(stock[i]),xy(stock[j])));
 result.banks.push({type:"local-disks",M,K,N:stock.length,r0:repr(r0)});
}
// True hierarchical row marks on an exactly power-controlled curved sphere; min-size windows are exact
// minimum-diameter subsets because both x and y increase with label order.
for(const d of [8,10,12]){
 const G=2n**20n,n=1<<d,C=one,cY=pow(G,d+2),target=div(pow(G,-2*d),q(1024)),r={c:[zero,cY,zero],R2:sub(sq(cY),C)},P=[];
 for(let i=0;i<n;i++){
  let x=zero;for(let j=0;j<d;j++)if(i>>(d-1-j)&1)x=add(x,pow(G,-j));
  const y=div(sum([C,sq(x),mul(q(3,2),target)]),mul(two,cY)),p=[x,y,zero];
  assert(cmp(power(r,p),target)>0&&cmp(power(r,p),mul(two,target))<0,"true hierarchical shallow marks");result.physicalPowers++;
  if(i){assert(cmp(P[i-1][0],x)<0&&cmp(P[i-1][1],y)<0,"monotone coordinates imply endpoint diameter")}
  P.push(p)
 }
 const sets=[Array.from({length:n},(_,i)=>i)],diam=a=>norm(minus(P[a[0]],P[a[a.length-1]]));
 while(sets.at(-1).length>=16){
  const S=sets.at(-1),m=Math.ceil(S.length/4);let best=0,dd;
  for(let i=0;i+m<=S.length;i++){const z=norm(minus(P[S[i]],P[S[i+m-1]]));if(dd===undefined||cmp(z,dd)<0){dd=z;best=i}result.minimumWindows++}
  const T=S.slice(best,best+m);
  assert(cmp(dd,mul(q(1,2n**30n),diam(S)))<0,"minimum subset actual far scale shrink");sets.push(T)
 }
 const tip=P[sets.at(-1)[0]],outer=[];
 for(let i=0;i+1<sets.length;i++){
  const S=sets[i],T=sets[i+1],seen=new Set(T),dnext=diam(T),pool=S.filter(p=>!seen.has(p)&&cmp(norm(minus(P[p],tip)),div(dnext,q(9)))>=0);
  assert(pool.length>=S.length-2*T.length+1,"strict min-diameter outer mass");
  for(const p of pool){assert(cmp(norm(minus(P[p],tip)),div(dnext,q(9)))>=0&&cmp(norm(minus(P[p],tip)),diam(S))<=0,"true outer geometric range");result.heavyMarkChecks++}
  outer.push(pool);result.heavyPoolChecks++
 }
 const last=sets.length-2,a=P[sets[last].at(-1)];let prev=null,groups=[];
 for(let i=0;i<=last-2;i+=2){
  const pool=outer[i],v=pool.map(p=>inf(minus(P[p],a))),lo=v.reduce(min),hi=v.reduce(max);
  for(const p of pool){const d2=norm(minus(P[p],a));assert(cmp(d2,div(diam(sets[i+1]),q(16)))>=0&&cmp(d2,mul(q(4),diam(sets[i])))<=0,"actual near-tip apex ranges");result.heavyRangeChecks++}
  if(prev)assert(cmp(div(prev,hi),q(256))>0,"heavy radial windows separated from same apex");prev=lo;
  const keys=new Map();
  for(const p of pool){
   const v=minus(P[p],a),x=inf(v),axis=v.findIndex(z=>cmp(abs(z),x)===0),sign=cmp(v[axis],zero);
   let j=Math.floor((x[0].toString(2).length-x[1].toString(2).length)/4);
   while(cmp(pow(16,j),x)>0)j--;while(cmp(pow(16,j+1),x)<=0)j++;
   const key=axis+":"+sign+":"+((j%2+2)%2);keys.set(key,(keys.get(key)||0)+1)
  }
  const maxpool=Math.max(...keys.values());assert(maxpool*12>=pool.length,"actual chart/parity heavy mass");
  groups.push({marks:pool.length,largestChartParityPool:maxpool,radialMin:repr(lo),radialMax:repr(hi)})
 }
 result.banks.push({type:"min-diameter-comb",n,steps:sets.length-1,outerPoolSizes:outer.map(x=>x.length),selectedGroups:groups})
}
// Actual ball heavy radial intervals and exact three-child rank capture.
for(const [Kc,b,num] of [[2,16,32],[3,32,70]]){
 const N=num*3,stock=[],H={c:[q(1,2),zero,zero],R2:q(1,4)},reps=[],heavy=[];
 for(let b0=0;b0<N;b0++){
  const x=pow(16,-2*b0-2);
  for(const Y0 of [q(1,8),q(-1,8)]){const p=scale([one,Y0,zero],x);assert(cmp(power(H,p),zero)>0,"real radial hit");stock.push(p);result.physicalPowers++}
 }
 for(let i=0;i<num;i++){heavy.push({lo:3*i,hi:3*i+2});reps.push({r:3*i+1,i})}
 let cap=b,dep=1;while(cap<N){cap*=b;dep++}
 assert(num>(3*Kc-1)**dep,"rank heavy abundance");
 function descend(lo,w,R){
  if(w===1)return null;
  const cw=w/b,children=Array.from({length:b},(_,j)=>({j,R:R.filter(x=>x.r>=lo+j*cw&&x.r<lo+(j+1)*cw)})),occ=children.filter(c=>c.R.length);
  if(occ.length>=3*Kc)return {lo,w,cw,occ};
  for(const c of occ){const f=descend(lo+c.j*cw,cw,c.R);if(f)return f}
  return null
 }
 const A=descend(0,cap,reps);assert(A,"true rank subtree");
 let lastEnd=-1;
 for(let g=0;g<Kc;g++){
  const first=A.occ[3*g],mid=A.occ[3*g+1],third=A.occ[3*g+2],
        lo=A.lo+first.j*A.cw,hi=A.lo+(third.j+1)*A.cw-1,M=heavy[mid.R[0].i];
  assert(lo>lastEnd&&lo<=M.lo&&hi>=M.hi,"three-child color contains full original heavy interval");
  assert(first.R[0].r<M.lo&&third.R[0].r>M.hi,"middle representative bracket");lastEnd=hi;result.rankTripleChecks++;
  assert((M.hi-M.lo+1)*2===6,"actual color pool mass");result.rankColorMassChecks++
 }
 result.banks.push({type:"three-child",Kc,base:b,actualLabels:stock.length,heavyIntervals:num,rankDepth:dep})
}
// Stratified sampling on actual physical true-ball range bank.
{
 const m=3,P=[],pool=[];
 for(let g=0;g<m;g++){const ids=[];for(let l=0;l<16;l++){ids.push(P.length);P.push([q(g-1,2),q(10*l),zero])}pool.push(ids)}
 const R=[];for(let l=0;l<16;l++){
  R.push({c:[zero,q(10*l),zero],R2:q(4)});
  for(let g=0;g<m;g++)R.push({c:P[pool[g][l]],R2:q(1,64)})
 }
 const hit=R.map(r=>P.map(p=>cmp(power(r,p),zero)>0));result.physicalPowers+=R.length*P.length;
 for(const h of hit)for(const p of pool)assert(p.filter(i=>h[i]).length<=1,"actual per-stratum overlap <=1/16");
 let good=0,bad=0;
 for(let a=0;a<16;a++)for(let b=0;b<16;b++)for(let c=0;c<16;c++){
  const S=[pool[0][a],pool[1][b],pool[2][c]],j=hit.findIndex(h=>S.filter(p=>h[p]).length>=2);
  result.samplingFirstMasks++;
  if(j<0){good++;continue}
  bad++;result.samplingViolations++;
  // eta=1/2, m=3: comparator threshold eta*m/2<1, so actual good event is zero hits.
  const prob=pool.reduce((x,ids)=>mul(x,q(16-ids.filter(p=>hit[j][p]).length,16)),one);
  assert(cmp(prob,q(3,4))>=0,"exact stratified comparator bound");result.samplingComparatorChecks++;
 }
 for(let t=0;t<80;t++){
  const pair=pool.map((pp,g)=>[pp[(t*5+g*3)%16],pp[(t*7+g*11+1)%16]]),positions=pair.flat();
  const patterns=new Set(hit.map(h=>positions.map(p=>h[p]?1:0).join("")));
  assert(patterns.size<=57,"actual trace patterns on combined 6 positions");result.samplingPatternChecks++;
  for(const h of hit){let total=0;for(let mask=0;mask<1<<m;mask++){
   let diff=0;for(let g=0;g<m;g++){const j=mask>>g&1;diff+=(h[pair[g][j]]?1:0)-(h[pair[g][1-j]]?1:0)}total+=diff;result.samplingSwapMasks++
  }assert(total===0,"independent paired swaps have exact centered difference")}
 }
 assert(good>0&&bad>0,"genuine stratified sample success and violation");
 result.banks.push({type:"stratified",physicalLabels:P.length,ranges:R.length,firstGood:good,firstBad:bad,perColorMaxProbability:"1/16",comparatorThreshold:"3/4"})
}
console.log(JSON.stringify(result,null,2));