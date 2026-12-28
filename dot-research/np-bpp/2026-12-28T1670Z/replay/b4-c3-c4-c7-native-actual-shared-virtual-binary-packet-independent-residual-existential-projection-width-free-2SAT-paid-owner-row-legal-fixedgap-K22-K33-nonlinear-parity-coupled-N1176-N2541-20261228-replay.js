// Standalone predeclared analytic wide K4 parity + binary constraints N1176/N2541; no raw.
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

 const G=[];for(let a=0;a<n/2;a++)for(let b=n/2;b<n;b++)G.push([a,b]);
 for(let h=0;h<G.length;h++){
  const [i,j]=G[h],ports=[A[i],B[i],A[j],B[j]],E=new Map(),ek=(a,b)=>[a,b].sort((a,b)=>a-b).join(",");
  for(let a=0;a<4;a++)for(let b=a+1;b<4;b++)E.set(ek(a,b),put("edge"+h+":"+a+","+b));
  for(let a=0;a<4;a++){const x=E.get(ek(a,(a+1)%4)),other=Array.from({length:4},(_,b)=>b).filter(b=>b!==a&&b!==(a+1)%4).map(b=>E.get(ek(a,b))),c=put("C"+h+":"+a),d=put("D"+h+":"+a);
   rows.push([ports[a],x,c],[d,...other],[c,d,"Z"]);
  }
  rows.push([A[i],A[j],put("T"+h)]);
 }
 const m=G.length,M=rows.length,charts=[affine(rows,pins,vars,2),affine(rows,pins,vars,3)],d2=n+1+3*m,d3=2*n+2*m,q=d3+1;
 if(M!==13*m+4||charts[0].d!==d2||charts[1].d!==d3)throw Error("different measured ranks");
 const Z=[z(d2+1),z(d3+1)],unit=[1,...z(d3)],mp=(x,p)=>((x%p)+p)%p,comp=v=>v.map((a,p)=>a.map((x,j)=>mp((j===0?1:0)-x,p+2)));
 const phys=[],materials=[],clone=new Map(vars.map(t=>[t,[]])),mat=v=>{materials.push(v);return materials.length-1;};
 for(const row of rows)for(let i=0;i<3;i++)phys.push(row.map(t=>{const v=mat(charts.map(C=>C.L.get(t)));clone.get(t).push(v);return v;}));
 for(const [t,C]of clone){const v=charts.map(C=>C.L.get(t)),e=C.length/3;for(let j=0;j<e;j++)for(let k=0;k<2;k++){
  const T=k?[C[3*j],C[3*((j+1)%e)+1],C[3*((j+1)%e)+2]]:C.slice(3*j,3*j+3),p=mat(Z),u=mat(comp(v));for(const w of T)phys.push([w,p,u]);}}
 const N=phys.length;if(N!==21*M||materials.length!==N||phys.some(r=>new Set(r).size!==3)||new Set(phys.map(r=>r.slice().sort((a,b)=>a-b).join(","))).size!==N)throw Error("proper");
 const degree=z(N),owners=Array.from({length:N},()=>[]);for(let r=0;r<N;r++)for(const v of phys[r]){degree[v]++;owners[v].push(r);}if(degree.some(v=>v!==3))throw Error("cubic");const seen=new Set([0]),stack=[0];while(stack.length){const r=stack.pop();for(const v of phys[r])for(const s of owners[v])if(!seen.has(s)){seen.add(s);stack.push(s);}}if(seen.size!==N)throw Error("connected");
 for(let p=0;p<2;p++)for(const row of phys)for(let j=0;j<charts[p].d+1;j++)if(mp(row.reduce((s,v)=>s+materials[v][p][j],0),p+2)!==(j===0?1:0))throw Error("actual row identity");
 const labels=[],freq=[],lookup=new Map(),ml=[];
 for(const [a,b]of materials){const f=a[0],mask=a.slice(1).reduce((s,x,j)=>s+BigInt(x)*(1n<<BigInt(j)),0n),chi=b.map((x,j)=>mod((f?-1:1)*((j===0?1:0)-2*x)));
  if(!lookup.has(mask)){lookup.set(mask,labels.length);labels.push(chi);freq.push(mask);}const i=lookup.get(mask);if(key(labels[i])!==key(chi))throw Error("GF2/GF3 alias inconsistency");ml.push([i,f]);}
 const Q=basis(labels);if(Q.length!==q)throw Error("actual Q rank");
 const F=[...new Set(freq.flatMap(a=>freq.map(b=>a^b)))].sort((a,b)=>a<b?-1:a>b?1:0),fi=new Map(F.map((a,i)=>[a,i])),zeroid=lookup.get(0n);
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
 const groups=new Map();for(let i=0;i<freq.length;i++)for(let j=i+1;j<freq.length;j++){const h=freq[i]^freq[j];if(lookup.has(h))continue;if(!groups.has(h))groups.set(h,[]);groups.get(h).push([i,j]);}
 const candidates=[...groups].sort((a,b)=>b[1].length-a[1].length||(a[0]<b[0]?-1:a[0]>b[0]?1:0)),fails={};let tested=0,chosen=null;
 for(const [h,pairs]of candidates){if(pairs.length<3)break;tested++;function no(k){fails[k]=(fails[k]??0)+1;}
  const U=pairs.map(([i,j])=>basis([unit,labels[i],labels[j]]));if(U.some(V=>V.length!==3)){no("scope-rank");continue;}
  const DB=[unit],idx=[];let good=true;
  for(const V of U){const e=[];for(const v of V)if(!inSpan(v,basis([...DB,...e])))e.push(v);if(e.length!==2){good=false;break;}idx.push([DB.length,DB.length+1]);DB.push(...e);}
  if(!good){no("not-direct");continue;}
  const r=fs(h);if(inSpan(r,SB)){no("not-virtual");continue;}
  const P=[];for(const V of U){const prod=[];for(const a of V)for(const b of V){const v=ps(a,b);let cc=null,tau=-1;const VS=V.map(a=>lin(sigs,C(a)));for(let t=0;t<3;t++){const w=coords(sub(v,scale(r,t)),VS);if(w){cc=w;tau=t;break;}}if(!cc){good=false;break;}prod.push({cc,tau});}if(!good)break;P.push(prod);}
  if(!good){no("common-section");continue;}
  // Actual projected normal components in Q/B (no supplied edge gadget labels).
  const BB=basis(DB),proj=labels.map(v=>reduce(v,BB)),RB=[],rl=[];for(let i=0;i<labels.length;i++)if(!inSpan(proj[i],basis(RB))){RB.push(proj[i]);rl.push(i);}
  if(!RB.length){no("no-residual");continue;}
  const parent=Array.from({length:RB.length},(_,i)=>i),find=i=>parent[i]===i?i:parent[i]=find(parent[i]);
  for(const v of proj){let a=coords(v,RB);if(!a){good=false;break;}const J=a.flatMap((c,i)=>c?[i]:[]);for(let i=1;i<J.length;i++)parent[find(J[i])]=find(J[0]);}
  if(!good){no("residual-coords");continue;}
  const components=new Map();for(let i=0;i<RB.length;i++){const a=find(i);if(!components.has(a))components.set(a,[]);components.get(a).push(i);}
  const ridx=[];for(const I of components.values()){if(I.length!==2){good=false;break;}ridx.push([DB.length,DB.length+1]);DB.push(...I.map(i=>labels[rl[i]]));}
  if(!good||DB.length!==q||basis(DB).length!==q){no("residual-rank");continue;}
  const nb=U.length,nr=ridx.length,co=labels.map(v=>coords(v,DB)),bs=co.map(a=>idx.flatMap((I,j)=>I.some(i=>a[i])?[j]:[])),rs=co.map(a=>ridx.flatMap((I,j)=>I.some(i=>a[i])?[j]:[]));
  if(rs.some(a=>a.length>1)){no("multi-res-label");continue;}
  const rRows=Array.from({length:nr},()=>[]),direct=[],rB=Array.from({length:nr},()=>new Set()),rowS=[];
  for(let t=0;t<phys.length;t++){const row=phys[t],B=[...new Set(row.flatMap(v=>bs[ml[v][0]]))].sort((a,b)=>a-b),R=[...new Set(row.flatMap(v=>rs[ml[v][0]]))];if(B.length>2||R.length>1){good=false;break;}
   rowS.push({B,R});if(R.length){rRows[R[0]].push(t);for(const b of B)rB[R[0]].add(b);}else direct.push(t);
  }
  if(!good||rB.some(B=>B.size!==2)||!nr){no("row support");continue;}
  const ends=rB.map(B=>[...B].sort((a,b)=>a-b)),adj=U.map(()=>[]),edgeMap=new Map(),pk=(i,j)=>[i,j].sort((a,b)=>a-b).join(",");
  for(let k=0;k<nr;k++){const [i,j]=ends[k],a=pk(i,j);if(edgeMap.has(a)){good=false;break;}edgeMap.set(a,k);adj[i].push(j);adj[j].push(i);}
  if(!good||direct.some(t=>rowS[t].B.length===2&&!edgeMap.has(pk(...rowS[t].B)))){no("edge graph");continue;}
  const order=[],seen=new Set([0]),stack=[0];while(stack.length){const z=stack.pop();order.push(z);for(const i of adj[z])if(!seen.has(i)){seen.add(i);stack.push(i);}}
  if(order.length!==nb){no("not connected");continue;}
  chosen={h,pairs,U,P,DB,idx,ridx,co,bs,rs,rRows,direct,rowS,ends,edgeMap,order,adj};break;
 }
 if(!chosen)throw Error("no common virtual/residual carrier: "+JSON.stringify(fails));
 const {h,pairs,U,P,DB,idx,ridx,co,bs,rs,rRows:rOwner,direct,rowS,ends,edgeMap,order,adj}=chosen,nb=U.length,nr=ridx.length;
 // Independent analytic check only after blind candidate.
 const a=charts[0].L.get(A[0]),b=charts[0].L.get(B[0]),offset=a[0]^b[0],cm=a.slice(1).reduce((s,x,j)=>s+BigInt(x^b[j+1])*(1n<<BigInt(j)),0n);
 if(h!==cm||nb!==n||nr!==m||adj.some(a=>a.length!==n/2))throw Error("unexpected candidate vs independent analytic");
 for(let j=0;j<n;j++){const a=charts[0].L.get(A[j]),b=charts[0].L.get(B[j]),m=a.slice(1).reduce((s,x,k)=>s+BigInt(x^b[k+1])*(1n<<BigInt(k)),0n);if((a[0]^b[0])!==offset||m!==h)throw Error("common normalized offset/frequency");}

 const pk=(i,j)=>[i,j].sort((a,b)=>a-b).join(","),data=[],backs=[],paidControls=[];let rowChecks=0;
 const color=z(nb).map(()=>-1),stk=[0];color[0]=0;while(stk.length){const i=stk.pop();for(const j of adj[i]){if(color[j]<0){color[j]=1-color[i];stk.push(j);}else if(color[j]===color[i])throw Error("not intended bipartite");}}if(color.filter(a=>a===0).length!==n/2||color.filter(a=>a===1).length!==n/2)throw Error("actual complete bipartite");
 function sat(clauses,unit=[]){
  const E=Array.from({length:2*nb},()=>[]),R=E.map(()=>[]),literal=(i,a)=>2*i+a;
  for(const [i,a,j,b]of clauses){const u=literal(i,a),v=literal(j,b);E[u].push(v^1);R[v^1].push(u);E[v].push(u^1);R[u^1].push(v);}
  for(const [i,a]of unit){const u=literal(i,a^1);E[u].push(u^1);R[u^1].push(u);}
  const seen=new Set(),ord=[];function dfs(i){if(seen.has(i))return;seen.add(i);for(const j of E[i])dfs(j);ord.push(i);}for(let i=0;i<E.length;i++)dfs(i);
  const C=Array(E.length).fill(-1);function rev(i,k){if(C[i]>=0)return;C[i]=k;for(const j of R[i])rev(j,k);}let k=0;for(let i=ord.length-1;i>=0;i--)if(C[ord[i]]<0)rev(ord[i],k++);
  return Array.from({length:nb},(_,i)=>i).every(i=>C[2*i]!==C[2*i+1]);
 }
 function getAssignment(clauses){if(!sat(clauses))return null;const P=[];for(let i=0;i<nb;i++){const a=sat(clauses,[...P,[i,0]])?0:1;P.push([i,a]);}const x=P.map(v=>v[1]);if(clauses.some(([i,a,j,b])=>x[i]===a&&x[j]===b))throw Error("2SAT backfill");return x;}
 for(let eta=0;eta<3;eta++){
  const modes=U.map((V,j)=>all(V.length).filter(l=>dot(l,coords(unit,V))===1&&P[j].every(({cc,tau},t)=>mod(dot(l,cc)+tau*eta)===mod(l[Math.floor(t/V.length)]*l[t%V.length]))).map(l=>idx[j].map(i=>dot(l,coords(DB[i],V)))));
  if(modes.some(a=>!a.length)){data.push({eta,modes:modes.map(a=>a.length),feasible:false});continue;}
  if(modes.some(a=>a.length!==2))throw Error("not binary local states");
  for(const paid of [false,true]){
   const s=z(nb),r=ridx.map(()=>[0,0]);function bit(v){const [i,f]=ml[v],a=co[i];let x=a[0];for(const j of bs[i])for(let k=0;k<2;k++)x=mod(x+a[idx[j][k]]*modes[j][s[j]][k]);for(const j of rs[i])for(let k=0;k<2;k++)x=mod(x+a[ridx[j][k]]*r[j][k]);return x===0?-1:(x===2?1:0)^f;}
   function ok(t){rowChecks++;const x=phys[t].map(bit);return x.every(a=>a>=0)&&x.reduce((a,b)=>a+b,0)===1;}
   const clauses=[],table=ends.map(([i,j])=>Array.from({length:2},()=>[false,false])),back=table.map(T=>T.map(R=>R.map(()=>null)));
   const paidRows=new Set(paid?rOwner[0]:[]);
   let good=true;
   for(const t of direct){const B=rowS[t].B;if(!B.length){const pass=ok(t);good&&=pass;}
    else if(B.length===1){const i=B[0];for(let a=0;a<2;a++){s[i]=a;if(!ok(t))clauses.push([i,a,i,a]);}}}
   if(!good){if(!paid)data.push({eta,feasible:false});continue;}
   for(let j=0;j<nr;j++){const [u,v]=ends[j],extra=direct.filter(t=>rowS[t].B.length===2&&pk(...rowS[t].B)===pk(u,v)),owns=[...rOwner[j].filter(t=>!paidRows.has(t)),...extra];
    for(let a=0;a<2;a++)for(let b=0;b<2;b++){s[u]=a;s[v]=b;for(const z0 of paid&&j===0?[[0,0]]:all(2)){r[j]=z0;let pass=true;for(const t of owns){const b=ok(t);pass&&=b;}if(pass){table[j][a][b]=true;if(!back[j][a][b])back[j][a][b]=z0;}}if(!table[j][a][b])clauses.push([u,a,v,b]);}
   }
   const assignment=getAssignment(clauses);
   if(!assignment)throw Error("unexpected strict carrier NO");
   for(let i=0;i<nb;i++)s[i]=assignment[i];
   for(let j=0;j<nr;j++){const [i,k]=ends[j];r[j]=back[j][s[i]][s[k]];if(!r[j])throw Error("witness");}
   const word=materials.map((_,i)=>bit(i));const clamped=word.filter(x=>x<0).length;
   for(let i=0;i<word.length;i++)if(word[i]<0){if(owners[i].some(t=>!paidRows.has(t)))throw Error("nonbinary label retained");word[i]=0;}
   if(phys.some((row,t)=>!paidRows.has(t)&&row.reduce((a,i)=>a+word[i],0)!==1))throw Error("retained original rows");
   const failed=phys.filter(row=>row.reduce((a,i)=>a+word[i],0)!==1).length;if(failed>paidRows.size)throw Error("paid actual row bound");
   let W=word.reduce((a,b)=>a+b,0),drop=0;for(let i=0;i<N&&W>N/3;i++)if(word[i]){word[i]=0;W--;drop++;}
   const D=phys.filter(row=>row.reduce((a,i)=>a+word[i],0)%2===0).length;if(W>N/3||D>2*paidRows.size)throw Error("legal paid trim");
   const final={eta,W,D,rows:N,paid:paidRows.size,clamped,failedBeforeTrim:failed,drop,clauses:clauses.length};
   if(paid){paidControls.push(final);continue;}
   backs.push(final);let projected=0;for(const x of all(nb,2))if(clauses.every(([i,a,j,b])=>!(x[i]===a&&x[j]===b)))projected++;
   const intended=2*2**(n/2)-1;if(projected!==intended||table.some(T=>T.flat().filter(Boolean).length!==3))throw Error("strict active pair clauses");
   data.push({eta,modes:modes.map(v=>v.length),feasible:true,projectedBoundaryCount:projected,clauses:clauses.length,activePairTables:table.length});
  }
 }
 const globalExcess=free.length-q;if(globalExcess<n*(n-2)/4)throw Error("global excess lower");
 return {n,N,logical:M,dGF2:d2,dGF3:d3,Qdim:q,actualLabels:labels.length,pairFreq:F.length,degreeOneRank:RB.size,translatedRows:translate,translatedRank:R.size,productExcess:globalExcess,missingGroups:groups.size,tested,fails,sharedFrequency:String(h),sharedOffset:offset,scopeCount:nb,commonLinearRank:1,sharedVirtualRank:1,residualComponents:nr,componentRanks:ridx.map(x=>x.length),actualRowSupport:rowS.reduce((a,x)=>{const k=x.B.length+","+x.R.length;a[k]=(a[k]??0)+1;return a;},{}),acquiredDegrees:adj.map(v=>v.length),eta:data,backfills:backs,paidControls,rowChecks};
}
return [run(4),run(6)];
}
console.log(JSON.stringify(run(),null,2));
