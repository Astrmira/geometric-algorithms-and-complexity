// Standalone strict incompatible shared-rank-one scopes, old analytic N840 only.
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
 let checked=0,direct=0,conflict=0,first=null,firstData=null,consistent=0;
 for(const L of classes.values())for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++){
  checked++;const {u:U,P:X}=L[i],{u:V,P:Y}=L[j],B=basis([...U,...V]);if(B.length!==5)continue;direct++;
  const diff=sub(X,Y),c=coords(diff,sigs);if(!c)throw Error("same residual mismatch");const qv=lin(QB,c);
  if(!inSpan(qv,B)){conflict++;if(!first){firstData={a:L[i],b:L[j],B,qv};first={pairs:[[L[i].a,L[i].b],[L[j].a,L[j].b]],frequencies:[L[i].h,L[j].h],combinedRank:B.length,diffWithRank:basis([...B,qv]).length,rankLocal:3};}}
  else consistent++;
 }

 if(!firstData)throw Error("no strict obstruction in predeclared scan");
 const U=[firstData.a.u,firstData.b.u],X=[firstData.a.P,firstData.b.P],DB=[unit],idx=[];
 for(const V of U){let e=[];for(const v of V)if(!inSpan(v,basis([...DB,...e])))e.push(v);if(e.length!==2)throw Error("strict direct");idx.push([DB.length,DB.length+1]);DB.push(...e);}
 for(const v of labels)if(!inSpan(v,basis(DB)))DB.push(v);
 if(DB.length!==q||basis(DB).length!==q)throw Error("actual full basis");
 const dif=coords(firstData.qv,DB);if(!dif)throw Error("actual diff coordinates");
 const outside=dif.findIndex((a,i)=>i>=5&&a);if(outside<0)throw Error("scalar conflict not outside both");
 const co=labels.map(v=>coords(v,DB)),rowWeights=idx.map(I=>phys.filter(row=>row.some(id=>I.some(j=>co[ml[id][0]][j]))).length);
 const own=idx.map(I=>new Set(phys.flatMap((row,k)=>row.some(id=>I.some(j=>co[ml[id][0]][j]))?[k]:[])));
 const union=new Set([...own[0],...own[1]]).size;
 // Independently verify section each alone on every basis product.
 const solo=U.map((V,j)=>V.every(a=>V.every(b=>{const m=ps(a,b),r=reduce(m,SB),h=reduce(X[j],SB);let t=-1;for(let k=0;k<3;k++)if(key(r)===key(scale(h,k)))t=k;if(t<0)return false;const c=coords(sub(m,scale(X[j],t)),sigs);return !!c&&inSpan(lin(QB,c),V);})));
 if(solo.some(x=>!x))throw Error("individual common sections");
 // Explicit all four retained-subset feasibility/cost table, H unchanged rank1.
 const subsets=[];for(let mask=0;mask<4;mask++){const retained=[0,1].filter(i=>mask>>i&1),paid=[0,1].filter(i=>!(mask>>i&1)),feasible=retained.length<2,weight=paid.reduce((s,i)=>s+rowWeights[i],0),paidActual=new Set(paid.flatMap(i=>[...own[i]])).size;subsets.push({retained,paid,feasible,weight,paidActual});}
 const optimum=Math.min(...subsets.filter(x=>x.feasible).map(x=>x.weight));
 return {n,N,labels:labels.length,pairFreq:F.length,quotientDim:free.length,Qdim:q,candidatePairs,virtualClasses:classes.size,checked,direct,conflict,consistent,first,scopeBasis:U,actualDifferenceInBasis:dif,scalarConflictCoordinate:outside,scalarRHS:[0,mod(-dif[outside])],individualSections:solo,rowWeights,union,subsets,optimum};
}
return run(4);
}
console.log(JSON.stringify(run(),null,2));
