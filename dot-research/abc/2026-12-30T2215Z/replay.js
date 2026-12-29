'use strict';
const assert=(ok,msg)=>{if(!ok)throw Error(msg)};
const pc=x=>{let n=0;while(x){n++;x&=x-1}return n},idx=x=>31-Math.clz32(x);
const key=(a,b)=>a<b?a+','+b:b+','+a;
const list=(x,n)=>Array.from({length:n},(_,i)=>i).filter(i=>x&(1<<i));
function project(n,t,w){
 const N=2*(n+t),g=Array.from({length:N},()=>[]),A=new Int32Array(N),pred=[],E=[];
 for(const[a,b]of w){g[a].push(b^1);g[b].push(a^1)}
 for(let i=0;i<n;i++){
  const P=new Int16Array(N).fill(-1),Q=[2*i];P[2*i]=2*i;
  for(let k=0;k<Q.length;k++){const u=Q[k];A[u]|=1<<i;for(const v of g[u])if(P[v]<0){P[v]=u;Q.push(v)}}
  if(P[2*i+1]>=0)return null;pred.push(P);
  for(let j=i+1;j<n;j++)if(P[2*j+1]>=0)E.push([i,j]);
 }
 for(const[a,b]of E)assert(pred[b][2*a+1]>=0,'asymmetric old reach');
 return{N,A,pred,E,g};
}
function edgeSet(E){return new Set(E.map(e=>key(...e)))}
function equalSet(a,b){return a.size===b.size&&[...a].every(x=>b.has(x))}
function path(P,a,target){
 const p=[];for(let u=target;;u=P.pred[a][u]){assert(u>=0,'route absent');p.push(u);if(u===2*a)break}return p.reverse()
}
function phys(n,l){return l<2*n?l>>1:n+l-2*n}
function cover(n,E){let b=Infinity,B=0;for(let M=0;M<1<<n;M++)if(pc(M)<b&&E.every(([a,b])=>(M&(1<<a))||(M&(1<<b)))){b=pc(M);B=M}return{b,B}}
function blocks(n,E){
 const H=Array.from({length:n},()=>new Set),K=edgeSet(E),d=new Map([...K].map(e=>[e,e]));
 for(const[a,b]of E){H[a].add(b);H[b].add(a)}
 const find=k=>{let q=k;while(d.get(q)!==q)q=d.get(q);while(d.get(k)!==k){const p=d.get(k);d.set(k,q);k=p}return q};
 const squares=new Set;
 for(let a=0;a<n;a++)for(let b=a+1;b<n;b++){
  const N=[...H[a]].filter(c=>H[b].has(c));
  for(let i=0;i<N.length;i++)for(let j=i+1;j<N.length;j++){
   const c=N[i],f=N[j],e=[key(a,c),key(a,f),key(b,c),key(b,f)].sort(),k=e.join(';');squares.add(k);
   for(const x of e){assert(K.has(x),'nonedge square');d.set(find(x),find(e[0]))}
  }
 }
 const B=new Map;for(const k of K){const q=find(k);if(!B.has(q))B.set(q,new Set);B.get(q).add(k)}
 return{find,B,squares};
}
function stats(){return{inventories:0,self:0,valid:0,corePairs:0,starPairs:0,neutralPairs:0,emptyPairs:0,coreBlocks:0,multiCoreBlockStocks:0,oldSharedBlockLabels:0,squares:0,componentBlocks:0,coreCoreWires:0,sharedRectangleEdges:0,coreOldPrefixes:0,prefixPhysicalEdges:0,residualRoutes:0,residualPhysicalEdges:0,shortcutWires:0,corePredecessorChecks:0,localBlockPredecessorChecks:0,restoredCover:0,removedPairs:0,normalFormPaid:0,normalFormWires:0}}
function test(n,t,w,S,expected=null){
 S.inventories++;const P=project(n,t,w);if(!P){S.self++;assert(!expected,'explicit stock self reach');return null}
 S.valid++;const E=edgeSet(P.E);if(expected)assert(equalSet(E,edgeSet(expected)),'wrong explicit H');
 const A=P.A,Q=blocks(n,P.E);S.squares+=Q.squares.size;S.componentBlocks+=Q.B.size;
 const role=Array(t).fill(null),core=[],Ecore=new Set,allCoreBlocks=new Map;
 for(let k=0;k<t;k++){
  const l=2*n+2*k,U=A[l],V=A[l^1];assert(!(U&V),'same old in opposites');
  if(!U||!V){S.emptyPairs++;continue}
  if(pc(U)>=2&&pc(V)>=2){
   const bank=list(U,n).flatMap(a=>list(V,n).map(b=>key(a,b))),q=Q.find(bank[0]);
   assert(bank.every(e=>E.has(e)&&Q.find(e)===q),'nonstar bank crosses square blocks');
   assert(Q.B.get(q).size>=4,'core bank class singleton');
   role[k]={kind:'core',c:core.length,q,bank:new Set(bank)};core.push(k);for(const e of bank)Ecore.add(e);
   if(!allCoreBlocks.has(q))allCoreBlocks.set(q,[]);allCoreBlocks.get(q).push(k);S.corePairs++;
  }else if(pc(U)===1&&pc(V)===1){role[k]={kind:'neutral',edge:key(idx(U),idx(V))};S.neutralPairs++}
  else{role[k]={kind:'star',center:idx(pc(U)===1?U:V)};S.starPairs++}
 }
 S.coreBlocks+=allCoreBlocks.size;if(allCoreBlocks.size>1)S.multiCoreBlockStocks++;
 const memberships=Array.from({length:n},()=>new Set);
 for(const[q,K]of allCoreBlocks)for(const k of K)for(const a of list(A[2*n+2*k]|A[2*n+2*k+1],n))memberships[a].add(q);
 S.oldSharedBlockLabels+=memberships.filter(B=>B.size>1).length;
 const residual=P.E.filter(e=>!Ecore.has(key(...e))),direct=new Set(w.filter(([a,b])=>a<2*n&&b<2*n).map(([a,b])=>key(a>>1,b>>1))),F=residual.filter(e=>!direct.has(key(...e)));
 const {b,B}=cover(n,F);assert(core.length+b<=t,'budget split lower fails');S.restoredCover+=b;S.removedPairs+=t-(core.length+b);
 // Contract every matching edge except those of core pairs. The role label of
 // a star or neutral is attached only to a used old branch, not interpreted as equality of values.
 const C=new Int16Array(n+2*t).fill(-1),root=new Int16Array(n+2*t);
 for(let v=0;v<n+2*t;v++)root[v]=v;
 for(let i=0;i<n;i++)C[i]=i;
 for(let k=0;k<t;k++)if(role[k]?.kind!=='core'){
  root[n+2*k+1]=n+2*k;if(role[k]?.kind==='star')C[n+2*k]=role[k].center;
 }
 const used=new Set(Array.from({length:n},(_,i)=>i)),same=Array.from({length:n+2*t},()=>new Set),physical=new Set,coreW=new Map;
 const add=(a,b)=>{coreW.set(key(a,b),a<b?[a,b]:[b,a])};
 const newlit=l=>{if(l<2*n)return l;const r=role[(l-2*n)>>1];assert(r.kind==='core','noncore literal in skeleton wire');return 2*n+2*r.c+(l&1)};
 for(const[a,b]of w){
  physical.add(key(root[phys(n,a)],root[phys(n,b)]));
  if(a>=2*n&&b>=2*n&&role[(a-2*n)>>1]?.kind==='core'&&role[(b-2*n)>>1]?.kind==='core'){
   const r=role[(a-2*n)>>1],s=role[(b-2*n)>>1];
   assert(r.q===s.q,'cross-block physical comparison');
   assert((A[a]&~A[b^1])===0&&(A[b]&~A[a^1])===0&&!(A[a]&A[b]),'comparison inclusion');
   for(const x of list(A[a],n))for(const y of list(A[b],n)){const e=key(x,y);assert(r.bank.has(e)&&s.bank.has(e),'comparison missing joint rectangle');S.sharedRectangleEdges++}
   add(newlit(a),newlit(b));S.coreCoreWires++;
  }
 }
 for(let k=0;k<t;k++)if(role[k]?.kind==='core')physical.add(key(n+2*k,n+2*k+1));
 function oldSegment(vs,a){
  assert(vs[0]===a||vs[vs.length-1]===a,'old branch segment has wrong endpoint');
  for(const u of vs){assert(C[u]===a,'wrong old branch label');used.add(u)}
  for(let j=1;j<vs.length;j++){const u=vs[j-1],v=vs[j];assert(physical.has(key(u,v)),'missing actual old branch wire');same[u].add(v);same[v].add(u)}
 }
 for(const q of core)for(let s=0;s<2;s++){
  const target=2*n+2*q+s;
  for(const a of list(A[target],n)){
   const p=path(P,a,target);assert(new Set(p.map(l=>l<2*n?l>>1:n+((l-2*n)>>1))).size===p.length,'repeat coordinate on prefix');
   let cut=-1;
   for(let k=1;k<p.length;k++){const r=role[(p[k]-2*n)>>1];assert(r,'unproductive prefix');if(r.kind==='core'){if(cut<0)cut=k}else assert(cut<0&&r.kind==='star'&&r.center===a,'nonstar prefix returned to star/foreign');}
   assert(cut>=1,'first core absent');const prev=p.slice(0,cut).map(l=>root[phys(n,l)]);oldSegment(prev,a);
   const first=p[cut],actualEnd=phys(n,first^1);
   assert(physical.has(key(prev[prev.length-1],actualEnd)),'shortcut not actual boundary wire');
   assert(P.pred[a][first]>=0,'shortcut not original reach');add(2*a,newlit(first^1));S.coreOldPrefixes++;S.prefixPhysicalEdges+=cut;
   for(let k=cut+1;k<p.length;k++)assert(physical.has(key(phys(n,p[k-1]),phys(n,p[k]^1))),'lost actual core suffix wire');
  }
 }
 for(const[a,b]of residual){
  const p=path(P,a,2*b+1),pv=p.map(l=>root[phys(n,l)]);
  assert(new Set(pv).size===pv.length,'repeated residual coordinate');
  for(let k=1;k+1<p.length;k++){const r=role[(p[k]-2*n)>>1],v=pv[k];
   assert(r&&r.kind!=='core','nonstar/empty on residual route');
   if(r.kind==='neutral'){assert(r.edge===key(a,b),'neutral wrong residual edge');if(C[v]<0)C[v]=a;else assert(C[v]===a,'neutral assigned twice')}
   assert(C[v]===a||C[v]===b,'foreign star center');
  }
  let split=-1;for(let k=1;k<pv.length;k++)if(C[pv[k]]!==C[pv[k-1]]){
   assert(split<0&&C[pv[k-1]]===a&&C[pv[k]]===b,'residual center reversal');split=k
  }
  assert(split>=1,'no residual crossing');oldSegment(pv.slice(0,split),a);oldSegment(pv.slice(split),b);
  assert(physical.has(key(pv[split-1],pv[split])),'residual crossing not physical');
  add(2*a,2*b);S.residualRoutes++;S.residualPhysicalEdges+=pv.length-1;
 }
 for(let a=0;a<n;a++){
  const seen=new Set([a]),Q=[a];for(let k=0;k<Q.length;k++)for(const v of same[Q[k]])if(!seen.has(v)){assert(C[v]===a,'old branch intersects other');seen.add(v);Q.push(v)}
  for(const v of used)if(C[v]===a)assert(seen.has(v),'old branch disconnected');
 }
 const W=[...coreW.values()];
 const oldW=W.filter(([a,b])=>a<2*n&&b<2*n).map(([a,b])=>[a>>1,b>>1]);
 assert(equalSet(edgeSet(oldW),edgeSet(residual)),'residual direct wires not exact');
 S.shortcutWires+=W.filter(([a,b])=>(a<2*n)!==(b<2*n)).length;
 const P2=project(n,core.length,W);assert(P2&&equalSet(edgeSet(P2.E),E),'normal form changed old H');
 for(const k of core)for(let s=0;s<2;s++){
  assert(P2.A[2*n+2*role[k].c+s]===A[2*n+2*k+s],'normal form changed original core predecessors');S.corePredecessorChecks++;
 }
 // Independently separate each block, recomputing source closure without any
 // other block's wires or any residual direct old edges.
 for(const[q,K]of allCoreBlocks){
  const map=new Map(K.map((k,j)=>[role[k].c,j]));
  const Wq=[];for(const[a,b]of W){
   if(a<2*n&&b<2*n)continue;
   const isGood=l=>l<2*n||map.has((l-2*n)>>1);
   if(!isGood(a)||!isGood(b))continue;
   const rename=l=>l<2*n?l:2*n+2*map.get((l-2*n)>>1)+(l&1);Wq.push([rename(a),rename(b)]);
  }
  const T=project(n,K.length,Wq);assert(T,'standalone block self reach');
  const B=new Set;
  for(let j=0;j<K.length;j++){
   const k=K[j];for(const e of role[k].bank)B.add(e);
   for(let s=0;s<2;s++){assert(T.A[2*n+2*j+s]===A[2*n+2*k+s],'block separation changed predecessor bank');S.localBlockPredecessorChecks++}
  }
  assert(equalSet(edgeSet(T.E),B),'standalone block edge union mismatch');
 }
 // Restore all actual permissions, treating exactly original direct-wire set as
 // D (the strongest such permission set). Cover copies use only z_i=y_i witness semantics.
 let count=core.length;const L=Array.from({length:n},(_,i)=>2*i),out=[];
 for(const a of list(B,n)){L[a]=2*n+2*count++;out.push([2*a,L[a]^1])}
 for(const e of W)out.push(e.map(l=>l<2*n?L[l>>1]:l));
 assert(count===core.length+b&&count<=t,'wrong reconstructed count');
 for(const[a,b]of out)if(a<2*n&&b<2*n)assert(direct.has(key(a>>1,b>>1)),'direct permission violation');
 const P3=project(n,count,out);assert(P3&&equalSet(edgeSet(P3.E),E),'copy reconstruction changed H');
 S.normalFormPaid+=count;S.normalFormWires+=out.length;
 return {core:core.length,blocks:allCoreBlocks.size,Ecore:Ecore.size,residual:residual.length,count,cover:b};
}
function inventory(n,t,d){
 const W=[];if(d)for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)W.push([2*a,2*b]);
 for(let a=0;a<n;a++)for(let k=0;k<2*t;k++)W.push([2*a,2*n+k]);
 for(let a=0;a<t;a++)for(let b=a+1;b<t;b++)for(let p=0;p<2;p++)for(let q=0;q<2;q++)W.push([2*n+2*a+p,2*n+2*b+q]);return W
}
function exhaustive(n,t,d){
 const R=stats(),W=inventory(n,t,d);for(let m=0;m<2**W.length;m++){
  const w=[];for(let k=0;k<W.length;k++)if(m&(1<<k))w.push(W[k]);test(n,t,w,R)
 }return{n,t,d,width:W.length,...R};
}
function random(){
 let seed=0x31415926;const u=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/2**32};const out=[];
 for(let t=3;t<=8;t++){const n=t+2,R=stats();for(let i=0;i<2500;i++){
  const W=inventory(n,t,i%2===0),w=W.filter(([a,b])=>u()<(a<2*n&&b<2*n?.07:.12));test(n,t,w,R)
 }out.push({n,t,...R})}return out
}
function controls(){
 const cases=[];
 // One unrestricted K3,3 core bank (overlapping square-edge blocks are one class).
 {
 const n=6,t=1,E=[],w=[];for(let a=0;a<3;a++)for(let b=3;b<6;b++)E.push([a,b]);for(let a=0;a<6;a++)w.push([2*a,2*n+(a<3?1:0)]);
 const R=stats(),res=test(n,t,w,R,E);assert(res.core===1&&res.blocks===1&&res.residual===0,'K33 control');cases.push({name:'K33',n,t,res,R})
 }
 // K2,3 block with a true comparison between two distinct nonstar coordinates,
 // plus a K2,2 block meeting it at old 0 only; old copies feed both blocks.
 {
 const n=11,t=5,E=[],L=Array.from({length:n},(_,i)=>2*i),w=[],h=2*n;
 // copies 0 and 2 at coordinates 3 and 4.
 L[0]=h+6;L[2]=h+8;w.push([0,L[0]^1],[4,L[2]^1]);
 for(const a of [0,1])for(const b of [2,3,4])E.push([a,b]);
 for(const a of [0,5])for(const b of [6,7])E.push([a,b]);
 E.push([0,8],[0,9],[2,10]);
 for(const a of [0,1])w.push([L[a],h+1]);
 for(const b of [2,3])w.push([L[b],h]);for(const b of [3,4])w.push([L[b],h+2]);
 w.push([h,h+3]); // x<=y, both banks have the same U and >=two V.
 for(const a of [0,5])w.push([L[a],h+5]);for(const b of [6,7])w.push([L[b],h+4]);
 for(const[a,b]of [[0,8],[0,9],[2,10]])w.push([L[a],L[b]]);
 const R=stats(),res=test(n,t,w,R,E);
 assert(res.core===3&&res.blocks===2&&res.Ecore===10&&res.residual===3&&res.cover===2&&R.coreCoreWires===1&&R.oldSharedBlockLabels===1,'shared block control');
 cases.push({name:'K23+K22 with shared old and residual leaves',n,t,res,R});
 }
 // Two unrelated nonstar banks with original direct residual edge.
 {
 const n=8,t=3,w=[],E=[],h=2*n;
 for(const a of[0,1])for(const b of[2,3])E.push([a,b]);for(const a of[4,5])for(const b of[6,7])E.push([a,b]);
 for(const a of[0,1])w.push([2*a,h+1]);for(const b of[2,3])w.push([2*b,h]);
 for(const a of[4,5])w.push([2*a,h+3]);for(const b of[6,7])w.push([2*b,h+2]);
 E.push([0,4]);w.push([0,8]); // third coordinate unproductive.
 const R=stats(),res=test(n,t,w,R,E);
 assert(res.core===2&&res.blocks===2&&res.count===2&&R.emptyPairs===1,'unused pair deletion control');cases.push({name:'two blocks with unused pair and direct bridge',n,t,res,R});
 }
 return cases;
}
function run(){return {exhaustive:[exhaustive(4,1,true),exhaustive(4,2,false)],random:random(),controls:controls()}}
if(typeof module!=='undefined'&&require.main===module)console.log(JSON.stringify(run(),null,2));
