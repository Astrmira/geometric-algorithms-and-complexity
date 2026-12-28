// Standalone fixed prior analytic N840 common-section weighted seed controls; no raw.
function run(){
// Predeclared analytic many-block path carrier, k=3, b=3,4,8.
// Actual row-span-count acquisition and exact measured pair product tables.
// No supplied recovered block nodes/order; no raw input.
"use strict";
const mod=x=>((x%3)+3)%3,z=d=>Array(d).fill(0),add=(a,b)=>a.map((x,i)=>mod(x+b[i])),sub=(a,b)=>a.map((x,i)=>mod(x-b[i])),scale=(a,c)=>a.map(x=>mod(x*c)),key=a=>a.join(""),dot=(a,b)=>mod(a.reduce((s,x,i)=>s+x*b[i],0));
function pivot(v){return v.findIndex(x=>x!==0);}
function reduce(v,B){let u=v.slice();for(const w of B){let x=u[pivot(w)];if(x)u=sub(u,scale(w,x));}return u;}
function basis(vs){const B=[];for(const v of vs){let u=reduce(v,B),p=pivot(u);if(p<0)continue;if(u[p]===2)u=scale(u,2);for(let i=0;i<B.length;i++)if(B[i][p])B[i]=sub(B[i],scale(u,B[i][p]));B.push(u);B.sort((a,b)=>pivot(a)-pivot(b));}return B;}
const inSpan=(v,B)=>pivot(reduce(v,B))<0,bkey=B=>B.map(key).join("|");
function nullspace(A,n){const B=basis(A),ps=B.map(pivot),out=[];for(let j=0;j<n;j++)if(!ps.includes(j)){let v=z(n);v[j]=1;for(let i=B.length-1;i>=0;i--)v[ps[i]]=mod(-dot(B[i],v));out.push(v);}return out;}
function lin(B,a){return B.reduce((v,w,i)=>add(v,scale(w,a[i])),z(B[0].length));}
function coords(v,B){
 const P=[];for(let i=0;i<B.length;i++){let u=B[i].slice(),a=z(B.length);a[i]=1;
  for(const [w,c]of P){let x=u[pivot(w)];if(x){u=sub(u,scale(w,x));a=sub(a,scale(c,x));}}
  if(pivot(u)<0)throw Error("dependent coords");if(u[pivot(u)]===2){u=scale(u,2);a=scale(a,2);}
  P.push([u,a]);P.sort((a,b)=>pivot(a[0])-pivot(b[0]));
 }
 let u=v.slice(),a=z(B.length);for(const [w,c]of P){let x=u[pivot(w)];if(x){u=sub(u,scale(w,x));a=add(a,scale(c,x));}}
 return pivot(u)<0?a:null;
}
function all(d,p=3){let a=[[]];for(let i=0;i<d;i++)a=a.flatMap(v=>Array.from({length:p},(_,x)=>[...v,x]));return a;}

// Actual analytic K4 parity gadget in separate canonical GF2/GF3 charts.
// Exact sparse translated-relation quotient, independent modulo unit scopes.
function affine(rows,pins,vars,p){
 const mp=x=>((x%p)+p)%p,N=vars.length,V=new Map(vars.map((t,i)=>[t,i])),B=rows.map(r=>{const a=Array(N+1).fill(0);for(const t of r)a[V.get(t)]=mp(a[V.get(t)]+1);a[N]=1;return a;});
 for(const [t,x]of pins){const a=Array(N+1).fill(0);a[V.get(t)]=1;a[N]=x;B.push(a);}
 let r=0,cs=[];for(let i=0;i<N;i++){const j=B.findIndex((a,k)=>k>=r&&a[i]);if(j<0)continue;[B[r],B[j]]=[B[j],B[r]];if(B[r][i]===2)B[r]=B[r].map(x=>mp(2*x));for(let k=0;k<B.length;k++)if(k!==r&&B[k][i]){const a=B[k][i];B[k]=B[k].map((x,l)=>mp(x-a*B[r][l]));}cs.push(i);r++;}
 if(B.some(a=>a.slice(0,N).every(x=>!x)&&a[N]))throw Error("affine inconsistent");
 const free=Array.from({length:N},(_,j)=>j).filter(j=>!cs.includes(j)),d=free.length,out=Array.from({length:N},()=>z(d+1));
 for(let j=0;j<d;j++)out[free[j]][j+1]=1;for(let i=0;i<r;i++){out[cs[i]][0]=B[i][N];for(let j=0;j<d;j++)out[cs[i]][j+1]=mp(-B[i][free[j]]);}
 return {d,L:new Map(vars.map((t,i)=>[t,out[i]]))};
}
function run(n){
 const vars=[],rows=[],pins=[],names=new Set(),put=t=>{if(names.has(t))throw Error("dup");vars.push(t);names.add(t);return t;};
 const A=[],B=[];for(let i=0;i<n;i++){A.push(put("A"+i));B.push(put("B"+i));}
 for(const [t,c]of [["F",1],["a",0],["b",0],["c",0],["Z",0],["z",0]]){put(t);pins.push([t,c]);}
 rows.push(["F","a","b"],["F","a","c"],["F","b","c"],["F","Z","z"]);
 for(let i=0;i<n-1;i++){
  const ports=[A[i],B[i],A[i+1],B[i+1]],E=new Map(),ek=(a,b)=>[a,b].sort((a,b)=>a-b).join(",");
  for(let a=0;a<4;a++)for(let b=a+1;b<4;b++)E.set(ek(a,b),put("edge"+i+":"+a+","+b));
  for(let a=0;a<4;a++){const x=E.get(ek(a,(a+1)%4)),other=Array.from({length:4},(_,b)=>b).filter(b=>b!==a&&b!==(a+1)%4).map(b=>E.get(ek(a,b))),c=put("C"+i+":"+a),d=put("D"+i+":"+a);
   rows.push([ports[a],x,c],[d,...other],[c,d,"Z"]);
  }
 }
 const M=rows.length,charts=[affine(rows,pins,vars,2),affine(rows,pins,vars,3)],d=4*n-2,q=d+1;
 if(M!==12*(n-1)+4||charts.some(x=>x.d!==d))throw Error("declared chart rank");
 const Z=[z(q),z(q)],unit=[1,...z(d)],mp=(x,p)=>((x%p)+p)%p,comp=v=>v.map((a,p)=>a.map((x,j)=>mp((j===0?1:0)-x,p+2)));
 const phys=[],materials=[],clone=new Map(vars.map(t=>[t,[]])),mat=v=>{materials.push(v);return materials.length-1;};
 for(const row of rows)for(let i=0;i<3;i++)phys.push(row.map(t=>{const v=mat(charts.map(C=>C.L.get(t)));clone.get(t).push(v);return v;}));
 for(const [t,C]of clone){const v=charts.map(C=>C.L.get(t)),e=C.length/3;for(let j=0;j<e;j++)for(let k=0;k<2;k++){
  const T=k?[C[3*j],C[3*((j+1)%e)+1],C[3*((j+1)%e)+2]]:C.slice(3*j,3*j+3),p=mat(Z),u=mat(comp(v));for(const w of T)phys.push([w,p,u]);}}
 const N=phys.length;if(N!==21*M||materials.length!==N||phys.some(r=>new Set(r).size!==3)||new Set(phys.map(r=>r.slice().sort((a,b)=>a-b).join(","))).size!==N)throw Error("proper");
 const degree=z(N),owners=Array.from({length:N},()=>[]);for(let r=0;r<N;r++)for(const v of phys[r]){degree[v]++;owners[v].push(r);}if(degree.some(v=>v!==3))throw Error("cubic");const seen=new Set([0]),stack=[0];while(stack.length){const r=stack.pop();for(const v of phys[r])for(const s of owners[v])if(!seen.has(s)){seen.add(s);stack.push(s);}}if(seen.size!==N)throw Error("connected");
 for(let p=0;p<2;p++)for(const row of phys)for(let j=0;j<q;j++)if(mp(row.reduce((s,v)=>s+materials[v][p][j],0),p+2)!==(j===0?1:0))throw Error("actual row identity");
 const labels=[],freq=[],lookup=new Map(),ml=[];
 for(const [a,b]of materials){const f=a[0],mask=a.slice(1).reduce((s,x,j)=>s+x*2**j,0),chi=b.map((x,j)=>mod((f?-1:1)*((j===0?1:0)-2*x)));
  if(!lookup.has(mask)){lookup.set(mask,labels.length);labels.push(chi);freq.push(mask);}const i=lookup.get(mask);if(key(labels[i])!==key(chi))throw Error("GF2/GF3 alias inconsistency");ml.push([i,f]);}
 const Q=basis(labels);if(Q.length!==q)throw Error("actual Q rank");
 const F=[...new Set(freq.flatMap(a=>freq.map(b=>a^b)))].sort((a,b)=>a-b),fi=new Map(F.map((a,i)=>[a,i])),zeroid=lookup.get(0);
 // Sparse original row relations in actual normalized dictionary, verified
 // full degree-one relation rank; translate each sparse independent basis row.
 const rRows=[],RB=new Map();
 function insertSparse(v,B){
  v=new Map(v);while(v.size){let p=Infinity;for(const i of v.keys())if(i<p)p=i;const a=v.get(p);if(B.has(p)){for(const [j,x]of B.get(p)){const c=mod((v.get(j)??0)-a*x);if(c)v.set(j,c);else v.delete(j);}}else{if(a===2)for(const [i,x]of v)v.set(i,mod(2*x));B.set(p,v);return true;}}
  return false;
 }
 function comb(v,j,a){const c=mod((v.get(j)??0)+a);if(c)v.set(j,c);else v.delete(j);}
 const rowKeys=new Set();
 for(const row of phys){const v=new Map([[zeroid,2]]);for(const id of row){const [t,f]=ml[id];comb(v,t,f?2:1);}if(!v.size)continue;
  const k=[...v].sort((a,b)=>a[0]-b[0]).map(a=>a.join(":")).join("|");if(rowKeys.has(k))continue;rowKeys.add(k);
  if([...v].reduce((a,[i,x])=>add(a,scale(labels[i],x)),z(q)).some(Boolean))throw Error("row relation semantics");
  if(insertSparse(v,RB))rRows.push(v);
 }
 if(RB.size!==labels.length-q)throw Error("row relation completion "+RB.size+" vs "+(labels.length-q));
 const R=new Map();let translate=0;for(const v of rRows)for(const t of freq){const r=new Map();for(const [i,a]of v)comb(r,fi.get(freq[i]^t),a);insertSparse(r,R);translate++;}
 const piv=[...R.keys()].sort((a,b)=>a-b),free=Array.from({length:F.length},(_,i)=>i).filter(i=>!R.has(i)),freeIndex=new Map(free.map((x,i)=>[x,i])),fsCache=new Map();
 function fs(a){if(!fsCache.has(a)){const v=new Map([[fi.get(a),1]]);for(const p of piv)if(v.has(p)){const x=v.get(p);for(const [j,y]of R.get(p))comb(v,j,-x*y);}const out=z(free.length);for(const [j,x]of v){const k=freeIndex.get(j);if(k===undefined)throw Error("quotient reduction");out[k]=x;}fsCache.set(a,out);}return fsCache.get(a);}
 const QB=[],Qi=[];for(let i=0;i<labels.length;i++)if(!inSpan(labels[i],basis(QB))){QB.push(labels[i]);Qi.push(i);}
 const sigs=Qi.map(i=>fs(freq[i])),SB=basis(sigs);if(SB.length!==q)throw Error("actual injection");
 // Cache coordinate conversion via precomputed basis inverse for repeated dense
 // product checks. Coordinate routine is exact and independent of raw source.
 const PP=Qi.map(i=>Qi.map(j=>fs(freq[i]^freq[j]))),cc=new Map(),mv=new Map();
 function C(v){const k=key(v);if(!cc.has(k)){const a=coords(v,QB);if(!a)throw Error("Q coord");cc.set(k,a);}return cc.get(k);}
 function ps(v,w){const k=[key(v),key(w)].sort().join("|");if(!mv.has(k)){const a=C(v),b=C(w),t=z(free.length);for(let i=0;i<q;i++)for(let j=0;j<q;j++)if(a[i]&&b[j])for(let k=0;k<t.length;k++)if(PP[i][j][k])t[k]=mod(t[k]+a[i]*b[j]*PP[i][j][k]);mv.set(k,t);}return mv.get(k);}

 const classes=new Map();let candidatePairs=0;
 for(let a=0;a<labels.length;a++)for(let b=a+1;b<labels.length;b++){
  if(basis([unit,labels[a],labels[b]]).length!==3)continue;const h=freq[a]^freq[b],p=fs(h),r=reduce(p,SB),j=pivot(r);if(j<0)continue;
  const alpha=r[j],key0=key(scale(r,alpha)),u=basis([unit,labels[a],labels[b]]),P=scale(p,alpha);
  if(!classes.has(key0))classes.set(key0,[]);classes.get(key0).push({a,b,h,u,P});candidatePairs++;
 }

 const scopes=[...classes.values()].flat().map((a,id)=>({...a,id,hres:reduce(a.P,SB)}));
 function familyGreedy(bank){const out=[],B=[unit];for(const a of bank){const add=[];for(const v of a.u)if(!inSpan(v,basis([...B,...add])))add.push(v);if(add.length!==2)continue;B.push(...add);out.push(a);}return out;}
 function scalarSolve(E,r){let B=E.map(a=>a.slice()),k=0,p=[];for(let i=0;i<r;i++){let j=B.findIndex((a,t)=>t>=k&&a[i]);if(j<0)continue;[B[k],B[j]]=[B[j],B[k]];if(B[k][i]===2)B[k]=scale(B[k],2);for(let j=0;j<B.length;j++)if(j!==k&&B[j][i])B[j]=sub(B[j],scale(B[k],B[j][i]));p.push(i);k++;}if(B.some(a=>a.slice(0,r).every(x=>!x)&&a[r]))return null;const v=z(r);p.forEach((a,j)=>v[a]=B[j][r]);return v;}
 function runFamily(T,r){
  const k=T.length,DB=[unit],idx=[];for(const {u:U}of T){const L=[];for(const v of U)if(!inSpan(v,basis([...DB,...L])))L.push(v);if(L.length!==2)throw Error("family not direct");idx.push([DB.length,DB.length+1]);DB.push(...L);}
  for(const v of labels)if(!inSpan(v,basis(DB)))DB.push(v);
  if(DB.length!==q||basis(DB).length!==q)throw Error("basis");const coord=labels.map(v=>coords(v,DB));
  const weights=idx.map(I=>phys.filter(row=>row.some(v=>I.some(i=>coord[ml[v][0]][i]))).length),modelCache=new Map(),masks=Array.from({length:1<<k},(_,m)=>Array.from({length:k},(_,i)=>i).filter(i=>m>>i&1));
  function model(S){
   const H=basis(S.map(j=>T[j].hres));if(H.length>r)return null;const key0=bkey(H);if(modelCache.has(key0))return modelCache.get(key0);
   const HB=[],PB=[];for(const {hres,P}of T)if(inSpan(hres,H)&&!inSpan(hres,basis(HB))){HB.push(hres);PB.push(P);}if(HB.length!==H.length)throw Error("lift basis");
   const cons=T.map(({hres,P},j)=>{
    if(!inSpan(hres,H))return null;
    const a=HB.length?coords(hres,HB):[],s0=HB.length?lin(PB,a):z(free.length),diff=coords(sub(P,s0),sigs);if(!diff)throw Error("residual preimage");
    const rhs=coords(lin(QB,diff),DB);if(!rhs)throw Error("actual coordinate");
    return {a,rhs,j};
   });
   const M={HB,PB,cons,H};modelCache.set(key0,M);return M;
  }
  function solve(S){
   const M=model(S);if(!M||S.some(j=>!M.cons[j]))return null;
   const tau=[];for(let a=0;a<q;a++){const rows=a===0?[]:S.filter(j=>!idx[j].includes(a)).map(j=>[...M.cons[j].a,M.cons[j].rhs[a]]),v=scalarSolve(rows,M.HB.length);if(!v)return null;tau.push(v);}
   const compatible=T.flatMap((v,j)=>{const C=M.cons[j];return C&&tau.every((t,a)=>a===0||idx[j].includes(a)||dot(t,C.a)===C.rhs[a])?[j]:[];});
   if(S.some(j=>!compatible.includes(j)))throw Error("selected not retained");
   return {M,tau,compatible,weight:compatible.reduce((s,j)=>s+weights[j],0)};
  }
  let brute=-1,bruteMask=null,seedBest=null,oneBest=-1,feasible=0,seedTests=0;
  for(const S of masks){const a=solve(S);if(a){feasible++;const w=S.reduce((s,j)=>s+weights[j],0);if(w>brute){brute=w;bruteMask=S.slice();}}
   if(S.length<=2*r){seedTests++;if(a&&(!seedBest||a.weight>seedBest.weight))seedBest={...a,seed:S.slice()};}
   if(S.length<=1&&a)oneBest=Math.max(oneBest,a.weight);
  }
  if(!seedBest||seedBest.weight!==brute)throw Error("seed exact optimum fails");
  // Verify selected full section on EVERY final compatible scope basis product.
  let productChecks=0;const {M,tau,compatible}=seedBest;
  for(const j of compatible)for(const v of T[j].u)for(const w of T[j].u){
   const p=ps(v,w),h=reduce(p,SB);if(!inSpan(h,M.H))throw Error("chosen product residual");const a=M.HB.length?coords(h,M.HB):[],base=M.HB.length?lin(M.PB,a):z(free.length),tauQ=lin(DB,tau.map(t=>dot(t,a))),ss=add(base,lin(sigs,coords(tauQ,QB))),diff=coords(sub(p,ss),sigs);
   if(!diff||!inSpan(lin(QB,diff),T[j].u))throw Error("verified common section");productChecks++;
  }
  return {r,k,weights,ids:T.map(t=>t.id),brute,bruteMask,seed:seedBest.seed,retained:seedBest.compatible,pay:weights.reduce((a,b)=>a+b,0)-brute,oneBest,feasible,masks:masks.length,seedTests,modelCount:modelCache.size,productChecks};
 }
 const singletonFamilies=[],allResults=[];
 for(const L of classes.values()){const T=familyGreedy(L.map(a=>scopes.find(x=>x.a===a.a&&x.b===a.b)));if(T.length<2){singletonFamilies.push(T.length);continue;}allResults.push(runFamily(T,1));}
 const cross=[];for(let k=0;k<8;k++){const T=familyGreedy([...scopes.slice(k),...scopes.slice(0,k)]);for(const r of [1,2])cross.push(runFamily(T,r));}
 const rank1str=allResults.filter(x=>x.pay>0),twoNeeded=allResults.filter(x=>x.brute>x.oneBest),crossNeeded=cross.filter(x=>x.brute>x.oneBest);
 return {n,N,scopes:scopes.length,virtualClasses:classes.size,singletonFamilies:singletonFamilies.length,rank1Families:allResults.length,maxRank1:Math.max(...allResults.map(x=>x.k)),rank1Paid:rank1str.length,rank1TwoSeedNeeded:twoNeeded.length,firstRank1Paid:rank1str[0]??null,firstRank1TwoSeed:twoNeeded[0]??null,
 totalBruteSubsets:allResults.reduce((a,x)=>a+x.masks,0)+cross.reduce((a,x)=>a+x.masks,0),totalSeedTests:allResults.reduce((a,x)=>a+x.seedTests,0)+cross.reduce((a,x)=>a+x.seedTests,0),verifiedProductChecks:allResults.reduce((a,x)=>a+x.productChecks,0)+cross.reduce((a,x)=>a+x.productChecks,0),crossFamilies:cross,crossNeedMoreThanOne:crossNeeded.length};
}
return run(4);
}
console.log(JSON.stringify(run(),null,2));
