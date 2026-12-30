// Standalone fixed prior analytic N840 coupled packet residual risk controls.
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


 const fixed=[{"which":"cross3","r":2,"ids":[1,2,3,4,5,6,7,8,9,10],"seed":[1,9],"retained":[1,2,3,9]},{"which":"special1","r":2,"ids":[7,8,9,10,11,12,13,14,15,16],"seed":[2,7],"retained":[0,2,6,7,8,9]},{"which":"special2","r":1,"ids":[273,274,275,276,277,278,279,280,281,282],"seed":[0,2],"retained":[0,2,3,6,7,8,9]},{"which":"special0","r":1,"ids":[10,11,12,13,14,15,16,17,18,19],"seed":[0,5],"retained":[0,2,5,6,7,8,9]}];
 function solveLinear(E,n){let B=E.map(a=>a.slice()),k=0,P=[];for(let i=0;i<n;i++){let j=B.findIndex((a,t)=>t>=k&&a[i]);if(j<0)continue;[B[k],B[j]]=[B[j],B[k]];if(B[k][i]===2)B[k]=scale(B[k],2);for(let t=0;t<B.length;t++)if(t!==k&&B[t][i])B[t]=sub(B[t],scale(B[k],B[t][i]));P.push(i);k++;}if(B.some(a=>a.slice(0,n).every(x=>!x)&&a[n]))return null;let v=z(n);P.forEach((a,j)=>v[a]=B[j][n]);return v;}
 const omega=[[1n,0n],[0n,1n],[-1n,-1n]],ca=(a,b)=>[a[0]+b[0],a[1]+b[1]],cm=(a,b)=>[a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]-a[1]*b[1]],cs=(a,n)=>[a[0]*n,a[1]*n];
 const bad=(a,b)=>+(a===2||b===2||mod(1-a-b)===2);
 const FT=all(2).map(a=>{let v=[0n,0n];for(const b of all(2))if(bad(...b))v=ca(v,omega[mod(-dot(a,b))]);return {a,v};}).filter(x=>x.v.some(v=>v!==0n));
 function runCase(F){
  const bank=F.ids.map(i=>scopes[i]),H=basis(F.seed.map(i=>bank[i].hres)),HB=[],PB=[];
  for(const a of bank)if(inSpan(a.hres,H)&&!inSpan(a.hres,basis(HB))){HB.push(a.hres);PB.push(a.P);}
  const U=F.retained.map(i=>bank[i].u),J=F.retained.map(i=>bank[i]),r=HB.length;
  const eq=bank.map(a=>{if(!inSpan(a.hres,H))return null;const x=r?coords(a.hres,HB):[],s0=r?lin(PB,x):z(free.length),v=coords(sub(a.P,s0),sigs);if(!v)throw Error("lift");const y=lin(QB,v);return nullspace(a.u,q).map(l=>[...x.flatMap(c=>scale(l,c)),dot(l,y)]);});
  const tau=solveLinear(F.seed.flatMap(i=>eq[i]),q*r);if(!tau)throw Error("same section");
  function section(h){const a=r?coords(h,HB):[],s=r?lin(PB,a):z(free.length),t=z(q);for(let i=0;i<r;i++)for(let j=0;j<q;j++)t[j]=mod(t[j]+a[i]*tau[i*q+j]);return add(s,lin(sigs,coords(t,QB)));}
  const products=U.map(V=>V.flatMap(a=>V.map(b=>{const p=ps(a,b),h=reduce(p,SB);if(!inSpan(h,H))throw Error("residue");const x=coords(sub(p,section(h)),sigs),co=coords(lin(QB,x),V);if(!co)throw Error("section");return {a:r?coords(h,HB):[],co};})));
  const Krows=phys.map(row=>row.every(v=>inSpan(labels[ml[v][0]],[unit]))),retained=new Set(phys.flatMap((_,i)=>Krows[i]?[i]:[])),owned=U.map(V=>{const ok=labels.map(a=>inSpan(a,V)),W=[];for(let t=0;t<N;t++)if(!retained.has(t)&&phys[t].every(v=>ok[ml[v][0]])){retained.add(t);W.push(t);}return W;});
  const LJ=U.map(V=>{const E=[],B=[unit];for(const a of V)if(!inSpan(a,basis(B))){E.push(a);B.push(a);}return E;}),cols=LJ.flat(),ker=nullspace(Array.from({length:q-1},(_,i)=>cols.map(v=>v[i+1])),cols.length),rhs=ker.map(a=>{const t=lin(cols,a);if(t.slice(1).some(Boolean))throw Error("K offset");return t[0];});
  const BB=basis([unit,...cols]),proj=labels.map(v=>reduce(v,BB)),RB=[],RI=[];for(let i=0;i<labels.length;i++)if(!inSpan(proj[i],basis(RB))){RB.push(proj[i]);RI.push(i);}
  const parent=RB.map((_,i)=>i),find=i=>parent[i]===i?i:parent[i]=find(parent[i]);for(const v of proj){const a=coords(v,RB),S=a.flatMap((x,i)=>x?[i]:[]);for(let j=1;j<S.length;j++)parent[find(S[j])]=find(S[0]);}
  const clsMap=new Map();for(let i=0;i<RB.length;i++){const p=find(i);if(!clsMap.has(p))clsMap.set(p,[]);clsMap.get(p).push(i);}const cls=[...clsMap.values()];
  const labClass=proj.map(v=>{const a=coords(v,RB),C=cls.flatMap((I,j)=>I.some(i=>a[i])?[j]:[]);if(C.length>1)throw Error("projected label component");return C[0]??-1;});
  const DB=[unit],ownBasis=[-1];for(let j=0;j<U.length;j++)for(const a of LJ[j])if(!inSpan(a,basis(DB))){DB.push(a);ownBasis.push(j);}
  if(DB.length!==BB.length)throw Error("B basis");const BD=DB.length,Bcoeff=BD-1,ridx=[];
  for(let j=0;j<cls.length;j++){const I=cls[j],a=[];for(const i of I){a.push(DB.length);DB.push(labels[RI[i]]);ownBasis.push(-2);}ridx.push(a);}if(DB.length!==q||basis(DB).length!==q)throw Error("full extended basis");
  const ac=labels.map(v=>coords(v,DB)),ycoef=ml.map(([i,f])=>ac[i].map((x,j)=>mod(2*(j===0?1:0)-2*(f?2:1)*x)));
  const groups=cls.map((I,j)=>({r:I.length,idx:ridx[j],mass:0,rows:new Map()})),zeroRows=new Map();
  for(const row of phys){const A=row.map(i=>ycoef[i]);if(key(A.reduce((a,b)=>add(a,b),z(q)))!==key(unit))throw Error("canonical actual ternary row relation");const ids=[...new Set(row.map(v=>labClass[ml[v][0]]).filter(i=>i>=0))];if(ids.length>1)throw Error("row crosses residual comps");
   const T=ids.length?groups[ids[0]].rows:zeroRows,k=A.map(key).sort().join("|");if(!T.has(k))T.set(k,{A:A.slice().sort((a,b)=>key(a).localeCompare(key(b))),w:0});T.get(k).w++;if(ids.length)groups[ids[0]].mass++;
  }
  const fixed=Array.from(zeroRows.values(),g=>({r:0,idx:[],mass:g.w,rows:new Map([[key(g.A[0]),g]])})),blocks=[...groups,...fixed],cap=5;
  for(const C of blocks){C.list=[...C.rows.values()];C.support=[...new Set(C.list.flatMap(g=>g.A.flatMap(a=>a.flatMap((x,i)=>x&&ownBasis[i]>=0?[ownBasis[i]]:[]))))].sort((a,b)=>a-b);C.orient=C.r<=cap?all(C.r):[z(C.r)];if(C.support.length>6)throw Error("local support cap");}
  const stats={counts:0,weightedMoments:0,tupleChecks:0,tableEntries:0,rowEvaluations:0,localGaussFourier:0,coupledJointChecks:0,coupledNonzero:0,coupledWeightedQueries:0};
  function getY(v,vals){return dot(ycoef[v],vals);}
  const data=[];
  for(const eta of all(r)){
   const menus=U.map((V,j)=>all(V.length).filter(l=>dot(l,coords(unit,V))===1&&products[j].every(({a,co},t)=>mod(dot(l,co)+dot(eta,a))===mod(l[Math.floor(t/V.length)]*l[t%V.length]))&&owned[j].every(t=>{const x=phys[t].map(v=>{const [i,f]=ml[v],a=dot(l,coords(labels[i],V));return a===0?-1:(a===2?1:0)^f;});return x.every(a=>a>=0)&&x.reduce((a,b)=>a+b,0)===1;})));
   if(menus.some(a=>!a.length)){data.push({eta,status:"empty menu"});continue;}
   const contributions=menus.map((M,j)=>M.map(l=>{const v=LJ[j].map(a=>dot(l,coords(a,U[j])));return ker.map(r=>mod(r[2*j]*v[0]+r[2*j+1]*v[1]));})),bases=contributions.map(a=>a[0]),target=bases.reduce((a,b)=>sub(a,b),rhs.slice()),dif=contributions.map((M,j)=>M.map(a=>sub(a,bases[j]))),D=basis(dif.flat());if(!inSpan(target,D)){data.push({eta,status:"affine no"});continue;}const de=D.length,goal=key(de?coords(target,D):[]),shifts=dif.map(M=>M.map(a=>de?coords(a,D):[]));
   if(de>10)throw Error("syndrome cap");
   const countCache=new Map(),tupleValue=menus.map((M,j)=>M.map(l=>{const out=z(BD);for(let i=1;i<BD;i++)if(ownBasis[i]===j)out[i]=dot(l,coords(DB[i],U[j]));return out;}));
   function dp(pin,exponent=null){
    const pkey=pin.join(",");if(exponent===null&&countCache.has(pkey))return countCache.get(pkey);
    let S=new Map([[key(z(de)),{v:z(de),w:[1n,0n]}]]);for(let j=0;j<U.length;j++){const A=new Map(),modes=pin[j]>=0?[pin[j]]:menus[j].map((_,i)=>i);for(const {v,w}of S.values())for(const a of modes){const x=add(v,shifts[j][a]),k=key(x),u=exponent?cm(w,omega[dot(exponent,tupleValue[j][a].slice(1))]):w;
      if(!A.has(k))A.set(k,{v:x,w:[0n,0n]});A.get(k).w=ca(A.get(k).w,u);}S=A;}
    const w=S.get(goal)?.w??[0n,0n];if(exponent===null){if(w[1]||w[0]<0n)throw Error("count");countCache.set(pkey,w[0]);stats.counts++;return w[0];}stats.weightedMoments++;return w;
   }
   const tuples=[];function allTuple(j,a,v){if(j===U.length){if(key(v)===goal)tuples.push(a.slice());return;}for(let i=0;i<menus[j].length;i++)allTuple(j+1,[...a,i],add(v,shifts[j][i]));}allTuple(0,[],z(de));
   const rootCount=dp(z(U.length).map(()=>-1));if(rootCount!==BigInt(tuples.length))throw Error("independent tuple count");if(!rootCount){data.push({eta,status:"syndrome no"});continue;}
   const tables=[];
   for(const C of blocks){
    const table=new Map(),J=C.support,L=C.orient.length,den=BigInt(C.mass)**BigInt(L-1);
    function walk(i,tuple){if(i<J.length){for(let m=0;m<menus[J[i]].length;m++)walk(i+1,[...tuple,m]);return;}
     const b=z(q);b[0]=1;for(let k=0;k<J.length;k++){const j=J[k],a=tupleValue[j][tuple[k]];for(let s=1;s<BD;s++)b[s]=mod(b[s]+a[s]);}
     let zero=null,min=Infinity,orient=null,prod=1n;
     for(const t of C.orient){const v=b.slice();C.idx.forEach((i,j)=>v[i]=t[j]);let risk=0;for(const g of C.list){const a=dot(g.A[0],v),b=dot(g.A[1],v);risk+=g.w*bad(a,b);stats.rowEvaluations++;}if(zero===null)zero=risk;if(risk<min){min=risk;orient=t;}prod*=BigInt(risk);}
     table.set(tuple.join(","),{a:tuple,zero,min,prod,orient});stats.tableEntries++;
    }walk(0,[]);tables.push({J,C,table,den});
   }
   const common=tables.reduce((a,b)=>a*b.den,1n);
   function tableSum(pin,kind){let numerator=0n,C=dp(pin);for(const T of tables)for(const E of T.table.values()){
    const f=pin.slice();let good=true;for(let j=0;j<T.J.length;j++){const k=T.J[j],v=E.a[j];if(f[k]>=0&&f[k]!==v){good=false;break;}f[k]=v;}if(!good)continue;const n=dp(f),w=kind==="zero"?BigInt(E.zero):kind==="min"?BigInt(E.min):E.prod*(common/T.den);numerator+=n*w;
   }
   let exact=0n,count=0n;for(const a of tuples)if(pin.every((x,j)=>x<0||x===a[j])){count++;for(const T of tables){const v=T.table.get(T.J.map(j=>a[j]).join(","));exact+=kind==="zero"?BigInt(v.zero):kind==="min"?BigInt(v.min):v.prod*(common/T.den);}}
   if(exact!==numerator||count!==C)throw Error("coupled local table expectation");stats.tupleChecks++;
   return {N:numerator,C};}
   // Fixed cross3: entire H has only one adapted rank1 class and one
   // high-rank fixed class. Aggregate exact Fourier polynomials over B axes,
   // multiply at most three orientation factors, evaluate via weighted DP.
   let fourier=null;
   if(F.which==="cross3"){
    function addTerm(A,a,c){const k=key(a),v=A.get(k);if(v){v.c=ca(v.c,c);if(!v.c[0]&&!v.c[1])A.delete(k);}else if(c[0]||c[1])A.set(k,{a,c});}
    function orient(C,z0){const D=new Map();for(const g of C.list)for(const {a,v}of FT){
     const co=add(scale(g.A[0],a[0]),scale(g.A[1],a[1])),k=mod(co[0]+C.idx.reduce((s,i,j)=>s+co[i]*z0[j],0)),c=cs(cm(v,omega[k]),BigInt(g.w));addTerm(D,co.slice(1,BD),c);
    }return D;}
    function product(A,B){const C=new Map();for(const x of A.values())for(const y of B.values())addTerm(C,add(x.a,y.a),cm(x.c,y.c));return C;}
    const terms=tables.map(T=>{let p=new Map([[key(z(Bcoeff)),{a:z(Bcoeff),c:[1n,0n]}]]);for(const z0 of T.C.orient)p=product(p,orient(T.C,z0));return {p,den:9n**BigInt(T.C.orient.length)*T.den};});
    const den=terms.reduce((a,b)=>a*b.den,1n),P=new Map();for(const T of terms)for(const {a,c}of T.p.values())addTerm(P,a,cs(c,den/T.den));
    fourier={P,den};stats.localGaussFourier+=P.size;
   }

   // Additional fixed triple Fourier moments on genuinely coupled branches.
   // This is separate from full H of cross3 (whose filtered syndrome is 0).
   const coupledChecks=[];
   if(de>0){
    const C=groups[0],factors=C.list.slice(0,3).map((g,i)=>({g,z0:C.orient[i%C.orient.length]}));
    function addT(P,a,c){const k=key(a),v=P.get(k);if(v){v.c=ca(v.c,c);if(!v.c[0]&&!v.c[1])P.delete(k);}else if(c.some(v=>v!==0n))P.set(k,{a,c});}
    let P=new Map([[key(z(Bcoeff)),{a:z(Bcoeff),c:[1n,0n]}]]);
    for(const {g,z0}of factors){const Q=new Map();for(const {a,v}of FT){const co=add(scale(g.A[0],a[0]),scale(g.A[1],a[1])),c=mod(co[0]+C.idx.reduce((s,i,j)=>s+co[i]*z0[j],0));addT(Q,co.slice(1,BD),cm(v,omega[c]));}
     const X=new Map();for(const a of P.values())for(const b of Q.values())addT(X,add(a.a,b.a),cm(a.c,b.c));P=X;}
    const den=9n**BigInt(factors.length);
    for(const a of [-1,...menus[0].map((_,i)=>i)]){const pin=z(U.length).map(()=>-1);if(a>=0)pin[0]=a;let Z=[0n,0n];for(const {a,c}of P.values()){Z=ca(Z,cm(c,dp(pin,a)));stats.coupledWeightedQueries++;}
     let direct=0n;for(const t of tuples)if(a<0||t[0]===a){const v=z(q);v[0]=1;for(let j=0;j<U.length;j++)for(let k=1;k<BD;k++)v[k]=mod(v[k]+tupleValue[j][t[j]][k]);let b=1;for(const {g,z0}of factors){C.idx.forEach((j,k)=>v[j]=z0[k]);b*=bad(dot(g.A[0],v),dot(g.A[1],v));}direct+=BigInt(b);}
     if(Z[1]||Z[0]!==direct*den)throw Error("coupled joint Fourier moment");stats.coupledJointChecks++;if(direct)stats.coupledNonzero++;
     coupledChecks.push({pin0:a,syndromeRank:de,count:String(dp(pin)),jointMass:String(direct),FourierTerms:P.size});
    }
   }
   function query(pin,kind){const A=tableSum(pin,kind);if(kind==="H"&&fourier){let z0=[0n,0n];for(const {a,c}of fourier.P.values())z0=ca(z0,cm(c,dp(pin,a)));if(z0[1]||z0[0]*common!==A.N*fourier.den)throw Error("coupled Fourier exact H");}return A;}
   function finish(kind){
    let pin=z(U.length).map(()=>-1),start=query(pin,kind),cur=start;
    for(let j=0;j<U.length;j++){let best=null;for(let a=0;a<menus[j].length;a++){const f=pin.slice();f[j]=a;const v=query(f,kind);if(v.C>0n&&(!best||v.N*best.C<best.N*v.C))best={...v,a};}if(!best||best.N*cur.C>cur.N*best.C)throw Error("conditional expectation");pin[j]=best.a;cur=best;}
    const vals=z(q);vals[0]=1;for(let j=0;j<U.length;j++)for(let i=1;i<BD;i++)if(ownBasis[i]===j)vals[i]=tupleValue[j][pin[j]][i];let predicted=0;
    for(const T of tables){const E=T.table.get(T.J.map(j=>pin[j]).join(",")),adapt=kind!=="zero",v=adapt?E.orient:z(T.C.r);T.C.idx.forEach((i,j)=>vals[i]=v[j]);predicted+=adapt?E.min:E.zero;}
    for(let j=0;j<U.length;j++)for(let i=0;i<U[j].length;i++)if(dot(vals,coords(U[j][i],DB))!==menus[j][pin[j]][i])throw Error("physical global mode consistency");
    const y=materials.map((_,i)=>getY(i,vals)),R=phys.filter(row=>row.some(i=>y[i]===2)||row.reduce((s,i)=>s+y[i],0)!==1).length;if(R!==predicted)throw Error("actual adaptive row risk");let clamped=0;const x=y.map((v,i)=>{if(v===2){if(owners[i].some(t=>retained.has(t)))throw Error("retained nonbinary");clamped++;return 0;}return v;});
    if([...retained].some(t=>phys[t].reduce((s,i)=>s+x[i],0)!==1))throw Error("retained row exact");
    let W=x.reduce((a,b)=>a+b,0),drop=0;for(let i=0;i<N&&W>N/3;i++)if(x[i]){x[i]=0;W--;drop++;}const defect=phys.filter(row=>row.reduce((s,i)=>s+x[i],0)%2===0).length;if(defect>2*R||W>N/3)throw Error("actual risk legal");
    const den=kind==="H"?common:1n;return {kind,initial:[String(start.N),String(start.C*den)],mean:Number(start.N)/Number(start.C*den),finalScaled:[String(cur.N),String(cur.C*den)],R,W,D:defect,clamped,drop,mode:pin};
   }
   const q0=tableSum(z(U.length).map(()=>-1),"zero"),qm=tableSum(z(U.length).map(()=>-1),"min"),qh=query(z(U.length).map(()=>-1),"H");
   data.push({eta,status:"feasible",modes:menus.map(M=>M.length),count:String(rootCount),de,uniformZero:Number(q0.N)/Number(q0.C),uniformMin:Number(qm.N)/Number(qm.C),uniformH:[String(qh.N),String(qh.C*common)],coupledChecks,policies:[finish("zero"),finish("min"),...(F.which==="cross3"?[finish("H")]:[])]});
  }
  if(!data.some(a=>a.status==="feasible"))throw Error("known YES lost");
  return {which:F.which,r:F.r,selected:U.length,covered:retained.size,delta:ker.length,Bdim:BD,remaining:q-BD,components:groups.map(C=>({rank:C.r,mass:C.mass,uniqueRows:C.list.length,support:C.support.length,orientations:C.orient.length})),zeroResidualRows:fixed.reduce((s,C)=>s+C.mass,0),zeroResidualGroups:fixed.length,data,stats};
 }
 return fixed.map(runCase);
}
return run(4);
}
console.log(JSON.stringify(run(),null,2));
