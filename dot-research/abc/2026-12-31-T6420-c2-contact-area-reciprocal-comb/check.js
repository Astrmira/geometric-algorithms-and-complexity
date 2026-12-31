// Finite-field reciprocal comb, actual real parameter signed areas.
// Exact abstract incidence control; not a physical ball realization.
"use strict";
function ck(x,s){if(!x)throw Error(s)}
const abs=x=>x<0n?-x:x,min=(a,b)=>a<b?a:b,max=(a,b)=>a>b?a:b;
const R={fieldBanks:0,fieldMultiplicationChecks:0,subspaceVectorChecks:0,
 subspaceIntersectionChecks:0,actualAbstractRows:0,actualAbstractLabels:0,
 abstractMarkedIncidences:0,abstractPairCodegreeChecks:0,
 reciprocalSpanChecks:0,robustHalfSpanChecks:0,abstractAlternatingCycles:0,
 contactAreaViolations:0,actualCycleIncidenceEdges:0,
 rectangleSlopChecks:0,flagAlgebraChecks:0,banks:[]};
function mulGF(a,b,s,poly){let p=0;const high=1<<s;while(b){if(b&1)p^=a;b>>=1;a<<=1;if(a&high)a^=poly}return p}
const base=257n;
for(const [s,poly]of [[2,7],[3,11],[4,19]]){
 const q=1<<s,d=4*s,M=1<<d,k=2*s,N=k*(M/q),D=base**BigInt(d),
  powers=Array.from({length:d+1},(_,j)=>base**BigInt(j));
 ck(k<=q,"distinct field slopes available");
 for(let a=1;a<q;a++)for(let b=1;b<q;b++){ck(mulGF(a,b,s,poly)!==0,"verified no zero divisisors");R.fieldMultiplicationChecks++}
 const U=[];
 for(let level=0;level<k;level++){
  const j=2*s+level,a=level,sub=Array.from({length:q},(_,x)=>x|(mulGF(a,x,s,poly)<<s)|((x&1)<<j));
  ck(new Set(sub).size===q&&sub[0]===0,"dimension s actual subspace");
  for(const x of sub)for(const y of sub){ck(sub.includes(x^y),"binary subspace closure");R.subspaceVectorChecks++}
  U.push(sub);
 }
 for(let i=0;i<k;i++)for(let j=i+1;j<k;j++){
  ck(U[i].filter(v=>U[j].includes(v)).length===1,"trivial pairwise subspace intersections");R.subspaceIntersectionChecks++;
 }
 function param(v){
  let m=0n,b=0n;
  for(let j=0;j<d;j++)if(v&(1<<j)){m+=powers[j];if(j>=2*s)b+=powers[d-j]}
  return [m,b];
 }
 const pars=Array.from({length:M},(_,i)=>param(i)),rowMarks=Array.from({length:M},()=>[]),markOf=[];
 let id=0;
 for(let level=0;level<k;level++){
  const j=2*s+level,seen=new Uint8Array(M),ids=new Int32Array(M);
  for(let v=0;v<M;v++)if(!seen[v]){
   const cos=U[level].map(x=>x^v),low=cos.filter(x=>!(x&(1<<j))),high=cos.filter(x=>x&(1<<j));
   ck(low.length===q/2&&high.length===q/2,"entire robust half spans");
   let mlo=pars[cos[0]][0],mhi=mlo,blo=pars[cos[0]][1],bhi=blo,
       lowhi=pars[low[0]][0],highlo=pars[high[0]][0];
   for(const x of cos){
    ck(!seen[x],"disjoint affine cosets");seen[x]=1;ids[x]=id;rowMarks[x].push(id);
    mlo=min(mlo,pars[x][0]);mhi=max(mhi,pars[x][0]);blo=min(blo,pars[x][1]);bhi=max(bhi,pars[x][1]);
   }
   for(const x of low)lowhi=max(lowhi,pars[x][0]);
   for(const x of high)highlo=min(highlo,pars[x][0]);
   const L=mhi-mlo,BS=bhi-blo;
   ck((base-1n)*L>=(base-2n)*powers[j]&&(base-1n)*L<=base*powers[j]&&BS===powers[d-j],"actual abstract reciprocal spans");
   ck((base-1n)*(highlo-lowhi)>=(base-2n)*powers[j],"every opposite half pair robustly separated");
   ck((base-1n)*L*BS>=(base-2n)*D&&(base-1n)*L*BS<=base*D,"true reciprocal parameter product");
   R.reciprocalSpanChecks++;R.robustHalfSpanChecks++;
   id++;
  }
  markOf.push(ids);
 }
 ck(id===N,"exact abstract label count");
 const pairSeen=new Set();
 for(let i=0;i<M;i++){
  const A=rowMarks[i];ck(A.length===k,"one label per level per row");R.abstractMarkedIncidences+=A.length;
  for(let a=0;a<k;a++)for(let b=a+1;b<k;b++){
   const key=A[a]*N+A[b];ck(!pairSeen.has(key),"literal pair codegree one over all rows");pairSeen.add(key);R.abstractPairCodegreeChecks++;
  }
 }
 // Each cycle's actual co-label sides are verified by the full coset maps.
 for(let j=0;j<k;j++)for(let l=j+1;l<k;l++){
  const uj=U[j][1],ul=U[l][1];
  for(let t=0;t<16;t++){
   const v=(t*157+7)%M,cycle=[v,v^uj,v^uj^ul,v^ul,v],levels=[j,l,j,l];
   let area2=0n;
   for(let i=0;i<4;i++){
    ck(markOf[levels[i]][cycle[i]]===markOf[levels[i]][cycle[i+1]],"coincident true abstract mark along cycle");R.actualCycleIncidenceEdges++;
    const [x,y]=pars[cycle[i]],[v,w]=pars[cycle[i+1]];
    area2+=x*w-v*y;
   }
   // |area| = |area2|/(2D²), whereas kappa=1/D.
   ck(abs(area2)>2n*4n*10n*D,"contact area law with C=10 genuinely impossible");
   const gap=l-j,main2=2n*D*(powers[gap]-(1n)); // conservative bound (B^gap-B^-gap) > B^gap-1
   ck(abs(area2)*(base-1n)>main2*(base-1n)-8n*D,"exact leading-area lower bound including error");
   R.abstractAlternatingCycles++;R.contactAreaViolations++;
  }
 }
 R.fieldBanks++;R.actualAbstractRows+=M;R.actualAbstractLabels+=N;
 R.banks.push({s,M,N,k,averageDegree:q,curvatureDenominatorBits:D.toString(2).length,actualPairKeys:pairSeen.size});
}
// Independent exact rectangle slop identity controls in actual real parameter
// coordinates (synthetic polygons, not actual ball incidence).
function gcd(a,b){a=abs(a);b=abs(b);while(b){[a,b]=[b,a%b]}return a}
function f(a,b=1n){if(b<0n){a=-a;b=-b}let d=gcd(a,b);return [a/d,b/d]}
const add=(a,b)=>f(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),sub=(a,b)=>f(a[0]*b[1]-b[0]*a[1],a[1]*b[1]),
 mul=(a,b)=>f(a[0]*b[0],a[1]*b[1]),neg=a=>[-a[0],a[1]],abf=a=>[abs(a[0]),a[1]],
 le=(a,b)=>a[0]*b[1]<=b[0]*a[1],lt=(a,b)=>a[0]*b[1]<b[0]*a[1];
const addv=(a,b)=>[add(a[0],b[0]),add(a[1],b[1])],negv=a=>[neg(a[0]),neg(a[1])],det=(a,b)=>sub(mul(a[0],b[1]),mul(a[1],b[0]));
for(const j of [8,128,512,1024]){
 const L=f(1n<<BigInt(j)),H=f(1n<<BigInt(j+3)),u=f(1n,1n<<BigInt(j+2)),v=f(1n,1n<<BigInt(j+5)),
 e1=[L,u],e2=[v,H],e3=[neg(add(L,mul(f(1n,2n),v))),neg(mul(f(1n,2n),u))],
 e4=negv(addv(addv(e1,e2),e3)),p=[[f(0n),f(0n)],e1,addv(e1,e2),addv(addv(e1,e2),e3)];
 for(const e of [e1,e2,e3,e4])ck(le(abf(mul(e[0],e[1])),f(1n)),"robust cross slop actual edge product");
 const area=mul(f(1n,2n),p.reduce((a,P,i)=>add(a,det(P,p[(i+1)%4])),f(0n)));
 ck(le(abf(sub(area,mul(L,H))),f(4n)),"exact near-rectangle area estimate");
 ck(lt(f(4n),abf(area)),"contact 4-cycle impossible with C=1");R.rectangleSlopChecks++;
}
for(const gap of [10n,1n<<50n,1n<<500n]){
 // Two early anchor lines alpha=0 and alpha+gap*beta=0. Two late actual
 // parameter points with beta ±1/gap and alpha=0 both lie within residual 1.
 const slope0=f(0n),slope1=f(gap),beta1=f(1n,gap),beta2=f(-1n,gap);
 for(const m of [slope0,slope1])for(const b of [beta1,beta2])ck(le(abf(mul(m,b)),f(1n)),"exact two-line residual");
 ck(le(mul(abf(sub(slope1,slope0)),abf(sub(beta1,beta2))),f(4n)),"actual flag chain algebra");R.flagAlgebraChecks++;
}
console.log(JSON.stringify(R,null,2));
