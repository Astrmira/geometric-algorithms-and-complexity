// Precision-free rank-box library and local affine ball witness replay.
// Run: node check.js. Coordinates and physical signs are exact integers.
"use strict";
function ck(x,s){if(!x)throw Error(s)}
const M={canonicalBanks:0,canonicalStockGroups:0,canonicalStockMass:0,
  canonicalPointMembershipChecks:0,exactBoxQueries:0,boxPieceCount:0,
  tieBoundaryQueries:0,physicalBalls:0,physicalStockLabels:0,actualBallSigns:0,
  actualDeepPoints:0,actualHalfspaceSigns:0,actualHalfspaceIncludedHits:0,
  actualHalfspaceExcludedMisses:0,deepRetentionChecks:0,
  canonicalHalfspaceTraces:0,canonicalHalfspaceTracePairs:0,
  pairCodegreeCheck:0,thinPhysicalControls:0,thinPairChecks:0,
  maximumCoordinateBits:0,physicalScales:[]};
const max=(a,b)=>a>b?a:b,min=(a,b)=>a<b?a:b,abs=x=>x<0n?-x:x;
const key=a=>a.slice().sort((x,y)=>x-y).join(",");
function axisOrder(S,P,ax){return S.slice().sort((a,b)=>P[a][ax]<P[b][ax]?-1:P[a][ax]>P[b][ax]?1:a-b)}
function depth(n,b){let d=0,z=1;while(z<n){z*=b;d++}return Math.max(1,d)}
function span(b,d){return b**d}
function oneLibrary(S,P,ax,b,d){
 const A=axisOrder(S,P,ax),lib=new Map();
 function put(a){if(a.length)lib.set(key(a),a)}
 function visit(l,r){
  if(l>=A.length)return;
  if(r-l===1){put(A.slice(l,r));return}
  const w=(r-l)/b;
  ck(Number.isInteger(w),"complete high-arity rank tree");
  for(let i=0;i<b;i++){
   if(l+i*w>=A.length)break;
   for(let j=i+1;j<=b;j++){
    put(A.slice(l+i*w,min(l+j*w,A.length)));
    if(l+j*w>=A.length)break;
   }
   visit(l+i*w,l+(i+1)*w);
  }
 }
 visit(0,span(b,d));
 const mass=Array.from(lib.values()).reduce((x,y)=>x+y.length,0),
  W=1+d*b*(b+1)/2;
 ck(mass<=S.length*W,"one-coordinate library mass");
 const freq=new Map();
 for(const C of lib.values())for(const i of C)freq.set(i,(freq.get(i)||0)+1);
 for(const i of S){ck((freq.get(i)||0)<=W,"one-axis point membership");M.canonicalPointMembershipChecks++}
 return lib;
}
function intervalMembership(A,P,ax,lo,hi,loClosed=true,hiClosed=true){
 const ok=i=>(loClosed?P[i][ax]>=lo:P[i][ax]>lo)&&(hiClosed?P[i][ax]<=hi:P[i][ax]<hi);
 let l=A.findIndex(ok);if(l<0)return [0,0];let r=l+1;while(r<A.length&&ok(A[r]))r++;
 ck(A.slice(r).every(i=>!ok(i)),"tie-preserving contiguous rank interval");
 return [l,r]
}
function decompose1(S,P,ax,range,b,d){
 const A=axisOrder(S,P,ax),[lo,hi]=intervalMembership(A,P,ax,...range),out=[];
 if(lo===hi)return out;
 function walk(l,r){
  if(r<=lo||l>=hi||l>=A.length)return;
  if(lo<=l&&r<=hi){out.push(A.slice(l,min(r,A.length)));return}
  if(r-l===1){ck(lo<=l&&l<hi,"leaf interval");out.push(A.slice(l,r));return}
  const w=(r-l)/b;let a=-1,z=-1,partial=[];
  for(let i=0;i<b;i++){
   const s=l+i*w,t=l+(i+1)*w;
   if(t<=lo||s>=hi||s>=A.length)continue;
   if(lo<=s&&t<=hi){if(a<0)a=s;z=t}else partial.push([s,t])
  }
  if(a>=0)out.push(A.slice(a,min(z,A.length)));
  for(const [s,t]of partial)walk(s,t);
 }
 walk(0,span(b,d));const all=out.flat();
 ck(key(all)===key(A.slice(lo,hi)),"rank interval exact union");
 ck(new Set(all).size===all.length&&out.length<=2*d+2,"disjoint bounded pieces");
 return out;
}
function decomposeBox(P,box,b,d){
 let lists=[P.map((_,i)=>i)];
 for(let ax=0;ax<3;ax++)lists=lists.flatMap(S=>decompose1(S,P,ax,box[ax],b,d));
 const actual=P.map((_,i)=>i).filter(i=>box.every(([lo,hi,lc,hc],ax)=>
  (lc?P[i][ax]>=lo:P[i][ax]>lo)&&(hc?P[i][ax]<=hi:P[i][ax]<hi)));
 ck(key(lists.flat())===key(actual),"exact full box disjoint union");
 ck(lists.length<=(2*d+2)**3,"constant-depth canonical box count");M.exactBoxQueries++;M.boxPieceCount+=lists.length;
 return lists;
}
let seed=0x12345678;
function rng(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
for(const [n,b]of [[12,2],[17,3],[24,4],[30,3],[48,5]]){
 const P=Array.from({length:n},(_,i)=>[BigInt(i%7)*(1n<<512n)+BigInt(rng(3)),
  BigInt(rng(9))*(1n<<125n),BigInt(rng(7)-3)]);
 // Ensure labels distinct even under coordinate ties and keep y/z tie controls.
 for(let i=0;i<n;i++)P[i][0]+=BigInt(4*i);
 const d=depth(n,b),W=1+d*b*(b+1)/2,all=P.map((_,i)=>i);
 let lib=new Map([[key(all),all]]);
 for(let ax=0;ax<3;ax++){
  const next=new Map();
  for(const S of lib.values())for(const [k,C]of oneLibrary(S,P,ax,b,d))next.set(k,C);
  lib=next;ck(Array.from(lib.values()).reduce((x,y)=>x+y.length,0)<=n*W**(ax+1),"iterated canonical mass");
 }
 M.canonicalBanks++;M.canonicalStockGroups+=lib.size;M.canonicalStockMass+=Array.from(lib.values()).reduce((x,y)=>x+y.length,0);
 for(let z=0;z<140;z++){
  const box=[];
  for(let ax=0;ax<3;ax++){
   let p=P[rng(n)][ax],q=P[rng(n)][ax],lo=min(p,q),hi=max(p,q),lc=!!rng(2),hc=!!rng(2);
   if(lo===hi)M.tieBoundaryQueries++;
   box.push([lo,hi,lc,hc]);
  }
  for(const S of decomposeBox(P,box,b,d))ck(lib.has(key(S)),"actual stock in complete library");
 }
}
// Genuine physical balls of extremely different radius scales, disjoint
// stock hit groups, with integer centers/radii and local tangent boxes.
const scales=[1n,1n<<128n,1n<<512n,1n<<2048n,1n<<8192n], P=[], balls=[];
let base=0n;
for(const S of scales){
 const R=100n*S;base+=4n*R;
 const start=P.length;
 for(const x of [-4,-1,0,1,2,4,6])for(const y of [-6,-2,2,6])for(const z of [-6,-2,2,6])
  P.push([base+BigInt(x)*S,BigInt(y)*S,BigInt(z)*S]);
 balls.push({c:[base+R,0n,0n],R2:R*R,Q:[[base-8n*S,base+8n*S],[-8n*S,8n*S],[-8n*S,8n*S]],S,start,end:P.length});
}
M.physicalStockLabels=P.length;
const power=(p,B)=>B.R2-p.reduce((s,x,j)=>s+(x-B.c[j])**2n,0n);
const membership=P.map(()=>[]);
for(let i=0;i<balls.length;i++){
 const B=balls[i];M.physicalBalls++;
 const stock=P.map((p,j)=>{const g=power(p,B);M.actualBallSigns++;
  if(g>0n){membership[j].push(i);ck(B.start<=j&&j<B.end,"true disjoint physical stock trace")}
  return g;});
 const Q=B.Q,Del2=Q.reduce((s,[a,b])=>s+(b-a)**2n,0n),u=4n;
 const deep=[];
 for(let j=0;j<P.length;j++)if(Q.every(([a,b],ax)=>a<=P[j][ax]&&P[j][ax]<=b)&&16n*stock[j]>=Del2){deep.push(j);M.actualDeepPoints++}
 ck(deep.length>24,"real many-deep-point local box");
 let deepSeen=0,pairWitnesses=0;
 for(let a=0;a<4;a++)for(let b=0;b<4;b++)for(let c=0;c<4;c++){
  const sub=[a,b,c].map((t,ax)=>{let lo=Q[ax][0]+BigInt(t)*(Q[ax][1]-Q[ax][0])/u;
   let hi=lo+(Q[ax][1]-Q[ax][0])/u;
   return [lo,hi,true,t===3]});
  const groups=decomposeBox(P,sub,5,depth(P.length,5));
  const ids=groups.flat(),Dset=new Set(deep);
  function test(j){
   const p=P[j],shift=p.reduce((s,x,ax)=>s+(2n*x-sub[ax][0]-sub[ax][1])**2n,0n);
   const strict=u*u*(4n*stock[j]+shift)>Del2;M.actualHalfspaceSigns++;
   if(strict){ck(stock[j]>0n,"actual affine subset of true ball");M.actualHalfspaceIncludedHits++}
   else if(stock[j]<=0n)M.actualHalfspaceExcludedMisses++;
   if(Dset.has(j)){ck(strict,"all deep retained");M.deepRetentionChecks++;deepSeen++}
   return strict;
  }
  for(const G of groups){const T=G.filter(test);
   if(T.length){M.canonicalHalfspaceTraces++;for(const j of T)ck(ids.includes(j),"contained canonical actual witness");}
   if(T.length>=2){M.canonicalHalfspaceTracePairs++;pairWitnesses++;}
  }
 }
 ck(deepSeen===deep.length,"all true deep labels seen exactly once");
 ck(pairWitnesses>0,"some actual two-label affine canonical witness");
 M.physicalScales.push({scaleBits:B.S.toString(2).length,actualDeepLabels:deep.length,actualPairWitnesses:pairWitnesses});
}
for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++){ck(membership[i].filter(x=>membership[j].includes(x)).length<=1,"physical pair codegree one");M.pairCodegreeCheck++}
M.maximumCoordinateBits=Math.max(...P.flat().map(x=>abs(x).toString(2).length));
// Physical no-deep example: many rational circle points on a sphere with
// unit positive power, every pair of distinct hits at distance >=100.
let QStock=[],D=1n;
const pars=Array.from({length:24},(_,j)=>BigInt(j+1)),den=pars.map(t=>100n*100n+t*t);
for(const z of den)D*=z;
D*=100n;
for(let j=0;j<pars.length;j++){
 const t=pars[j],d=den[j],x=(10000n-t*t)*(D/d),y=200n*t*(D/d);
 for(const [a,b]of [[x,y],[-y,x],[-x,-y],[y,-x]])QStock.push([a,b,0n])
}
const R2=D*D+1n;
for(const p of QStock)ck(R2-p.reduce((s,x)=>s+x*x,0n)===1n,"genuine uniform tiny positive ball power");
ck(new Set(QStock.map(p=>p.join(","))).size===QStock.length,"distinct actual thin labels");
for(let i=0;i<QStock.length;i++)for(let j=i+1;j<QStock.length;j++){
 const ds=QStock[i].reduce((s,x,k)=>s+(x-QStock[j][k])**2n,0n);
 ck(ds>16n,"any box with >=2 hits fails deep threshold 1/16");M.thinPairChecks++;
}
M.thinPhysicalControls++;
console.log(JSON.stringify(M,null,2));
