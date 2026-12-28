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
function run(b){
 const d=2*b,q=d+1,unit=[1,...z(d)],zero=z(q),logical=new Map(),rows=[];
 const plus=(a,b)=>a.map((x,i)=>x+b[i]),minus=(a,b)=>a.map((x,i)=>x-b[i]),comp=a=>minus(unit,a);
 function put(k,a){if(logical.has(k))throw Error("var dup");logical.set(k,a);return k;}
 put("F",unit);put("Z",zero);for(const t of ["a","b","c","z"])put(t,zero);rows.push(["F","a","b"],["F","a","c"],["F","b","c"],["F","Z","z"]);
 const xs=[];
 for(let h=0;h<b;h++){
  const x=[],dep=unit.slice();dep[1+2*h]=dep[2+2*h]=-1;
  x.push(put(h+"x0",dep));for(let i=1;i<3;i++){const v=z(q);v[2*h+i]=1;x.push(put(h+"x"+i,v));}xs.push(x);
  const s=["Z"];for(let i=1;i<3;i++)s.push(put(h+"s"+i,x.slice(0,i).reduce((v,t)=>plus(v,logical.get(t)),zero)));s.push("F");
  for(let i=1;i<=3;i++){const c=put(h+"sc"+i,comp(logical.get(s[i])));rows.push([s[i-1],x[i-1],c],[s[i],c,"Z"]);}
  for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){const p=put(h+"p"+i+","+j,plus(logical.get(x[i]),logical.get(x[j]))),c=put(h+"pc"+i+","+j,comp(logical.get(p)));rows.push([x[i],x[j],c],[p,c,"Z"]);}
 }
 for(let h=0;h<b-1;h++)for(let i=0;i<3;i++){
  const j=(i+2)%3,a=xs[h][i],b0=xs[h+1][j],c=put("cross"+h+","+i+","+j,comp(plus(logical.get(a),logical.get(b0))));rows.push([a,b0,c]);
 }
 const M=rows.length;if(M!==15*b+1)throw Error("logical count");
 const phys=[],materials=[],clones=new Map([...logical.keys()].map(t=>[t,[]]));
 const mat=v=>{materials.push(v);return materials.length-1;};
 for(const r of rows)for(let i=0;i<3;i++)phys.push(r.map(t=>{const v=mat(logical.get(t));clones.get(t).push(v);return v;}));
 for(const [t,C]of clones){const v=logical.get(t),n=C.length/3;if(!n||n%1)throw Error("occ");
  for(let j=0;j<n;j++)for(let a=0;a<2;a++){const J=a?[C[3*j],C[3*((j+1)%n)+1],C[3*((j+1)%n)+2]]:C.slice(3*j,3*j+3),p=mat(zero),w=mat(comp(v));for(const c of J)phys.push([c,p,w]);}}
 const N=phys.length;if(N!==21*M||materials.length!==N||new Set(phys.map(r=>r.slice().sort((a,b)=>a-b).join(","))).size!==N||phys.some(r=>new Set(r).size!==3))throw Error("proper");
 const degree=z(N),owners=Array.from({length:N},()=>[]);for(let r=0;r<N;r++)for(const v of phys[r]){degree[v]++;owners[v].push(r);}if(degree.some(x=>x!==3))throw Error("cubic");
 const seen=new Set([0]),stack=[0];while(stack.length){const r=stack.pop();for(const v of phys[r])for(const t of owners[v])if(!seen.has(t)){seen.add(t);stack.push(t);}}if(seen.size!==N)throw Error("connected");
 for(const p of [2,3])for(const r of phys)for(let j=0;j<q;j++)if(((r.reduce((s,v)=>s+materials[v][j],0)%p)+p)%p!==(j===0?1:0))throw Error("field row identity");
 const labels=[],freq=[],lookup=new Map(),ml=[];
 for(const v of materials){const f=((v[0]%2)+2)%2,mask=v.slice(1).reduce((s,x,i)=>s+(((x%2)+2)%2)*2**i,0),chi=v.map((x,i)=>mod((f?-1:1)*((i===0?1:0)-2*x)));
  if(!lookup.has(mask)){lookup.set(mask,labels.length);freq.push(mask);labels.push(chi);}const t=lookup.get(mask);if(key(labels[t])!==key(chi))throw Error("alias");ml.push([t,f]);}
 const Q=basis(labels);if(Q.length!==q||labels.length!==6*b-2)throw Error("Q/labels");
 const F=[...new Set(freq.flatMap(a=>freq.map(c=>a^c)))].sort((a,b)=>a-b),fpos=new Map(F.map((x,i)=>[x,i]));
 const R0=nullspace(Array.from({length:q},(_,j)=>labels.map(v=>v[j])),labels.length);
 const R=basis(R0.flatMap(r=>freq.map(t=>{const v=z(F.length);for(let i=0;i<r.length;i++)v[fpos.get(freq[i]^t)]=mod(v[fpos.get(freq[i]^t)]+r[i]);return v;})));
 const QB=[],Qi=[];for(let i=0;i<labels.length;i++)if(!inSpan(labels[i],basis(QB))){QB.push(labels[i]);Qi.push(i);}
 const fsCache=new Map();function fs(a){if(!fsCache.has(a)){const v=z(F.length);v[fpos.get(a)]=1;fsCache.set(a,reduce(v,R));}return fsCache.get(a);}
 const sigs=Qi.map(i=>fs(freq[i])),SB=basis(sigs);if(SB.length!==q)throw Error("injection");
 const sn=F.map(a=>{const v=fs(a),p=pivot(v);if(p<0)throw Error("zero virtual");return key(scale(v,v[p]));});
 if(new Set(sn).size!==F.length)throw Error("proportional virtual");
 const PP=Qi.map(i=>Qi.map(j=>fs(freq[i]^freq[j]))),cc=new Map(),sc=new Map(),ms=new Map(),mp=new Map();
 function C(v){let k=key(v);if(!cc.has(k)){let a=coords(v,QB);if(!a)throw Error("Q coord");cc.set(k,a);}return cc.get(k);}
 function sig(v){let k=key(v);if(!sc.has(k))sc.set(k,lin(sigs,C(v)));return sc.get(k);}
 function ps(v,w){const k=[key(v),key(w)].sort().join("|");if(!ms.has(k)){const a=C(v),b=C(w);let t=z(F.length);for(let i=0;i<q;i++)for(let j=0;j<q;j++)if(a[i]&&b[j])t=add(t,scale(PP[i][j],mod(a[i]*b[j])));ms.set(k,t);}return ms.get(k);}
 function measured(v,w){const k=[key(v),key(w)].sort().join("|");if(!mp.has(k)){const a=coords(ps(v,w),sigs);mp.set(k,a?lin(QB,a):null);}return mp.get(k);}
 function closed(U){return U.every(a=>U.every(b=>{const t=measured(a,b);return t&&inSpan(t,U);}));}
 const base=new Map();for(const row of phys){const U=basis([unit,...row.map(v=>labels[ml[v][0]])]),ky=bkey(U);if(U.length>3)throw Error("row rank");if(!base.has(ky)){if(!closed(U))throw Error("row closure");base.set(ky,{U,count:0});}base.get(ky).count++;}
 // Automatic block acquisition ONLY by actual row-packet rank/multiplicity.
 const blocks=[...base.values()].filter(a=>a.U.length===3&&a.count>=6);
 if(blocks.length!==b)throw Error("block count");
 const DB=[unit],idx=[];
 for(const {U} of blocks){const A=[];for(const v of U)if(!inSpan(v,basis([...DB,...A])))A.push(v);if(A.length!==2)throw Error("direct sum");idx.push([DB.length,DB.length+1]);DB.push(...A);}
 if(DB.length!==q||basis(DB).length!==q)throw Error("span");
 function menu(U){const one=coords(unit,U),P=U.map(a=>U.map(b=>coords(measured(a,b),U))),out=[];
  for(const l of all(U.length))if(dot(l,one)===1&&P.every((r,i)=>r.every((c,j)=>dot(l,c)===mod(l[i]*l[j]))))out.push(l);return out;}
 const menus=blocks.map(a=>menu(a.U));
 if(menus.some(a=>a.length!==3))throw Error("three eigenmodes");
 const adjacency=blocks.map(()=>[]),pairMap=new Map();
 let fullPairs=0,restrictPairs=0,kernelChecks=0;
 const pk=(i,j)=>i<j?i+","+j:j+","+i;
 for(let i=0;i<b;i++)for(let j=i+1;j<b;j++){
  const U=blocks[i].U,V=blocks[j].U,cols=[...U.map(sig),...V.map(sig),...U.flatMap(a=>V.map(c=>ps(a,c)))],
    rel=nullspace(Array.from({length:F.length},(_,k)=>cols.map(v=>v[k])),cols.length),table=[];
  for(const a of menus[i]){const row=[];for(const c of menus[j]){const v=[...a,...c,...a.flatMap(x=>c.map(y=>mod(x*y)))];row.push(rel.every(r=>dot(r,v)===0));kernelChecks++;}table.push(row);}
  const count=table.flat().filter(Boolean).length;
  if(count===9)fullPairs++;else if(count===6){restrictPairs++;pairMap.set(pk(i,j),table);adjacency[i].push(j);adjacency[j].push(i);}else throw Error("unexpected pair menu");
 }
 if(restrictPairs!==b-1)throw Error("path edges");
 const end=adjacency.findIndex(a=>a.length===1),order=[],seenB=new Set();let cur=end,prev=-1;
 while(cur!==undefined&&cur>=0){order.push(cur);seenB.add(cur);const a=adjacency[cur].filter(j=>j!==prev);if(a.length>1)throw Error("not path");prev=cur;cur=a[0];}
 if(order.length!==b||seenB.size!==b)throw Error("path connectivity");
 // Unique coordinate decomposition of EVERY actual material, plus exact physical
 // row predicates on its actual block support.
 const coord=labels.map(v=>coords(v,DB)),labelSupport=coord.map(a=>idx.flatMap((I,j)=>I.some(t=>a[t])?[j]:[]));
 const blockBasisValues=blocks.map((a,i)=>menus[i].map(l=>idx[i].map(j=>dot(l,coords(DB[j],a.U)))));
 function chi(t,states){const a=coord[t];let s=a[0];for(const i of labelSupport[t]){const v=blockBasisValues[i][states[i]];s+=a[idx[i][0]]*v[0]+a[idx[i][1]]*v[1];}return mod(s);}
 function bit(v,states){const [t,f]=ml[v],x=chi(t,states);return x===0?-1:(x===2?1:0)^f;}
 const unary=blocks.map(()=>[true,true,true]);const rowPair=new Map(),scopeHist=[0,0,0];let rowChecks=0;
 for(const row of phys){const J=[...new Set(row.flatMap(v=>labelSupport[ml[v][0]]))].sort((a,b)=>a-b);if(J.length>2)throw Error("row support");scopeHist[J.length]++;
  let states=z(b);
  function ok(){const a=row.map(v=>bit(v,states));rowChecks++;return a.every(x=>x>=0)&&a.reduce((s,x)=>s+x,0)===1;}
  if(J.length===0){if(!ok())throw Error("constant bad");}
  if(J.length===1){for(let s=0;s<3;s++){states[J[0]]=s;unary[J[0]][s]&&=ok();}}
  if(J.length===2){const [i,j]=J,key0=pk(i,j);if(!rowPair.has(key0))rowPair.set(key0,Array.from({length:3},()=>[true,true,true]));
   const A=rowPair.get(key0);for(let s=0;s<3;s++)for(let t=0;t<3;t++){states[i]=s;states[j]=t;const good=ok();A[s][t]&&=good;}
  }
 }
 if(unary.some(a=>a.some(x=>!x))||rowPair.size!==pairMap.size)throw Error("actual graph");
 for(const [k,A]of rowPair){const B=pairMap.get(k);if(!B||A.some((r,i)=>r.some((x,j)=>x!==B[i][j])))throw Error("actual predicate vs kernel table");}
 // Exact counted path DP on ACQUIRED graph/order.
 function allowed(i,a,j,c){const A=pairMap.get(pk(i,j));return i<j?A[a][c]:A[c][a];}
 const D=[],back=[];
 for(let t=0;t<b;t++){const i=order[t];D[t]=z(3).map(BigInt);back[t]=[];
  for(let s=0;s<3;s++)if(unary[i][s]){
   if(!t){D[t][s]=1n;continue;}
   for(let a=0;a<3;a++)if(D[t-1][a]&&allowed(order[t-1],a,i,s)){D[t][s]+=D[t-1][a];back[t][s]=a;}
  }
 }
 const count=D[b-1].reduce((a,x)=>a+x,0n);if(count!==3n*(1n<<BigInt(b-1)))throw Error("exact count");
 const S=z(b);let s=D[b-1].findIndex(x=>x>0n);for(let t=b-1;t>=0;t--){S[order[t]]=s;s=back[t][s];}
 const word=ml.map((_,v)=>bit(v,S));if(word.some(v=>v<0)||word.reduce((a,v)=>a+v,0)!==N/3||phys.some(row=>row.reduce((s,v)=>s+word[v],0)!==1))throw Error("actual backfill");
 // Confirm recovered pure blocks vs original analytic coordinates ONLY afterwards.
 const known=xs.map(a=>bkey(basis([unit,...a.map(t=>logical.get(t).map(mod))]))),recovered=blocks.map(a=>bkey(a.U));
 if(known.some(k=>!recovered.includes(k)))throw Error("independent block identity");
 // Independent nonclosure witness: some measured Q basis pair leaves Q.
 let outside=0;for(let i=0;i<q;i++)for(let j=i;j<q;j++)if(!measured(QB[i],QB[j]))outside++;
 if(!outside)throw Error("strict nonclosure");
 let brute2=null,brute3=null;
 if(b<=4){
  brute2=0;brute3=0;
  for(const a of all(d,2)){const u=[1,...a],x=materials.map(v=>((v.reduce((s,c,i)=>s+c*u[i],0)%2)+2)%2);if(phys.every(r=>r.reduce((s,i)=>s+x[i],0)===1))brute2++;}
  for(const a of all(d)){const u=[1,...a],x=materials.map(v=>dot(v,u));if(x.every(v=>v!==2)&&phys.every(r=>r.reduce((s,i)=>s+x[i],0)===1))brute3++;}
  if(BigInt(brute2)!==count||brute3!==brute2)throw Error("independent brute count");
 }
 return {b,N,logicalRows:M,Qdim:q,labels:labels.length,frequencyCount:F.length,translatedRank:R.length,productQuotientDim:F.length-R.length,virtualExcess:F.length-R.length-q,
 basePackets:base.size,recoveredBlockPackets:blocks.length,recoveredRowCounts:blocks.map(a=>a.count),fullModePairs:fullPairs,restrictModePairs:restrictPairs,
 pairKernelStateChecks:kernelChecks,pathOrder:order,labelSupportHistogram:[0,1,2].map(h=>labelSupport.filter(a=>a.length===h).length),
 actualRowSupportHistogram:scopeHist,actualRowPredicateChecks:rowChecks,nonclosedQBasisPairs:outside,exactCount:String(count),W:N/3,D:0,allBackfillRows:N,bruteGF2:brute2,bruteGF3:brute3};
}
console.log(JSON.stringify([run(3),run(4),run(8)],null,2));