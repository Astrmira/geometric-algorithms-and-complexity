/* Exact c(7)=14 in planar polar networks with no direct old-to-old wires.
   Run node b5-seven-pair-clique-replay.js alongside b5-seven-pair-clique-dual-01.json through -13.json, -14a.json, -14b.json, -15.json.
   Or inject DUAL_CERTS as the concatenated decoded JSON array. All rejection
   decisions based on nonplanarity produce and verify a literal minor. */
const ck=(x,m)=>{if(!x)throw Error(m)},ek=(x,y)=>x<y?x+','+y:y+','+x;
const DUAL=typeof DUAL_CERTS==='undefined'?Array.from({length:13},(_,i)=>String(i+1).padStart(2,'0')).concat(['14a','14b','15']).flatMap(i=>JSON.parse(require('node:fs').readFileSync(__dirname+'/b5-seven-pair-clique-dual-'+i+'.json','utf8'))):DUAL_CERTS;
const orbit=(()=>{const T=7,NC=1<<T,ALL=(1n<<BigInt(NC))-1n,pc=(n)=>{n=n-((n>>>1)&0x55555555);n=(n&0x33333333)+((n>>>2)&0x33333333);return (((n+(n>>>4))&0x0f0f0f0f)*0x01010101)>>>24};
const pop=(n)=>pc(Number(n&0xffffffffn))+pc(Number((n>>32n)&0xffffffffn))+pc(Number((n>>64n)&0xffffffffn))+pc(Number(n>>96n));
const lit=Array.from({length:T},(_,i)=>Array.from({length:2},(_,s)=>{let m=0n;for(let x=0;x<NC;x++)if(((x>>i)&1)===s)m|=1n<<BigInt(x);return m}));
const forbidden=[];for(let i=0;i<T;i++)for(let j=i+1;j<T;j++)for(let a=0;a<2;a++)for(let b=0;b<2;b++)forbidden.push(lit[i][a]&lit[j][b]);
const bits=Array.from({length:NC},(_,i)=>1n<<BigInt(i));
const points=W=>{let L=[];for(let i=0;i<NC;i++)if(W&bits[i])L.push(i);return L};
const buckets=new Map();let transforms=0,canonCalls=0;
function canon(W){
 if(W===ALL)return W;let desc=[];
 for(let i=0;i<T;i++){
  let sig=[];
  for(let s=0;s<2;s++){
   let D=W&lit[i][s],a=pop(D),K=[];
   for(let j=0;j<T;j++)if(i!==j){let v=pop(D&lit[j][0]);K.push(Math.min(v,a-v)*129+Math.max(v,a-v))}
   K.sort((a,b)=>a-b);sig.push([a,...K].map(x=>x.toString(16).padStart(4,'0')).join(''))
  }
  let flip=sig[0]===sig[1]?[0,1]:sig[0]<sig[1]?[0]:[1],key=sig[0]<sig[1]?sig[0]+sig[1]:sig[1]+sig[0];desc.push({i,flip,key})
 }
 desc.sort((a,b)=>a.key.localeCompare(b.key));let hash=desc.map(x=>x.key).join('/'),known=buckets.get(hash);
 const P=points(W);let used=0,ord=[],flips=[],first,found;
 function rec(k){
  if(k===T){transforms++;let m=0n;for(const x of P){let y=0;for(let j=0;j<T;j++)y|=(((x>>ord[j])&1)^flips[j])<<j;m|=bits[y]}
   if(first===undefined)first=m;if(!known||known.has(m)){found=m;return true}return false}
  for(let j=0;j<T;j++)if(!(used&(1<<j))&&desc[j].key===desc[k].key){used|=1<<j;ord[k]=desc[j].i;for(let f of desc[j].flip){flips[k]=f;if(rec(k+1))return true}used^=1<<j}
  return false
 }
 rec(0);
 if(found!==undefined&&known)return found;
 if(!known)buckets.set(hash,new Set([first]));else known.add(first);return first
}
let by=Array.from({length:NC+1},()=>new Set());by[NC].add(ALL);let total=1,cache=new Map();
for(let n=NC;n>=15;n--){
 for(const W of by[n])for(const f of forbidden){let V=W&~f;if(V===W)continue;const m=pop(V);if(m<15)continue;let C=cache.get(V);if(C===undefined){C=canon(V);cache.set(V,C);canonCalls++}if(!by[m].has(C)){by[m].add(C);total++}}

}
return {by,total,canonCalls,transforms}})();
const orbitInfo=(()=>{const T=7,NC=1<<T,ALL=(1n<<BigInt(NC))-1n,pc=(n)=>{n=n-((n>>>1)&0x55555555);n=(n&0x33333333)+((n>>>2)&0x33333333);return (((n+(n>>>4))&0x0f0f0f0f)*0x01010101)>>>24};
const pop=(n)=>pc(Number(n&0xffffffffn))+pc(Number((n>>32n)&0xffffffffn))+pc(Number((n>>64n)&0xffffffffn))+pc(Number(n>>96n));
const lit=Array.from({length:T},(_,i)=>Array.from({length:2},(_,s)=>{let m=0n;for(let x=0;x<NC;x++)if(((x>>i)&1)===s)m|=1n<<BigInt(x);return m}));
const forbidden=[];for(let i=0;i<T;i++)for(let j=i+1;j<T;j++)for(let a=0;a<2;a++)for(let b=0;b<2;b++)forbidden.push(lit[i][a]&lit[j][b]);
const bits=Array.from({length:NC},(_,i)=>1n<<BigInt(i));
const points=W=>{let L=[];for(let i=0;i<NC;i++)if(W&bits[i])L.push(i);return L};
const buckets=new Map();let transforms=0,canonCalls=0;
function canon(W){
 if(W===ALL)return {min:W,stabilizer:645120};let desc=[];
 for(let i=0;i<T;i++){
  let sig=[];
  for(let s=0;s<2;s++){
   let D=W&lit[i][s],a=pop(D),K=[];
   for(let j=0;j<T;j++)if(i!==j){let v=pop(D&lit[j][0]);K.push(Math.min(v,a-v)*129+Math.max(v,a-v))}
   K.sort((a,b)=>a-b);sig.push([a,...K].map(x=>x.toString(16).padStart(4,'0')).join(''))
  }
  let flip=sig[0]===sig[1]?[0,1]:sig[0]<sig[1]?[0]:[1],key=sig[0]<sig[1]?sig[0]+sig[1]:sig[1]+sig[0];desc.push({i,flip,key})
 }
 desc.sort((a,b)=>a.key.localeCompare(b.key));let hash=desc.map(x=>x.key).join('/'),known=buckets.get(hash);
 const P=points(W);let used=0,ord=[],flips=[],best=ALL,stabilizer=0;
 function rec(k){
  if(k===T){transforms++;let m=0n;for(const x of P){let y=0;for(let j=0;j<T;j++)y|=(((x>>ord[j])&1)^flips[j])<<j;m|=bits[y]}
   if(m<best){best=m;stabilizer=1}else if(m===best)stabilizer++;return false}
  for(let j=0;j<T;j++)if(!(used&(1<<j))&&desc[j].key===desc[k].key){used|=1<<j;ord[k]=desc[j].i;for(let f of desc[j].flip){flips[k]=f;rec(k+1)}used^=1<<j}
  return false
 }
 rec(0);return {min:best,stabilizer}
}
;return {canon,pop}})();
let reps=[],canonical=new Set(),totalRaw=0n,counts=Array(129).fill(0n);
for(let n=15;n<=128;n++)for(let W of orbit.by[n]){
 let q=orbitInfo.canon(W),k=q.min.toString(16);ck(!canonical.has(k)&&645120%q.stabilizer===0,'orbit uniqueness/stabilizer');canonical.add(k);
 let size=645120/q.stabilizer;totalRaw+=BigInt(size);counts[n]+=BigInt(size);reps.push({W:W.toString(16),n,size,stabilizer:q.stabilizer});
}
ck(reps.length===8868&&totalRaw===3303562205n,'sign bank count');
const p32=n=>{n=n-((n>>>1)&0x55555555);n=(n&0x33333333)+((n>>>2)&0x33333333);return (((n+(n>>>4))&0x0f0f0f0f)*0x01010101)>>>24};
const pop=n=>p32(Number(n&0xffffffffn))+p32(Number((n>>32n)&0xffffffffn))+p32(Number((n>>64n)&0xffffffffn))+p32(Number(n>>96n));
const points=W=>{let L=[];for(let i=0;i<128;i++)if(W&(1n<<BigInt(i)))L.push(i);return L};
function trace(W){const X=points(W),n=X.length,full=(1n<<BigInt(n))-1n,L=[];
 for(let i=0;i<7;i++)for(let s=0;s<2;s++){let m=0n;for(let j=0;j<n;j++)if(((X[j]>>i)&1)===s)m|=1n<<BigInt(j);L.push(m)}
 const map=new Map([[full,0]]),Q=[full];for(let k=0;k<Q.length;k++)for(const l of L){let m=Q[k]&l;if(m&&!map.has(m)){map.set(m,map.get(Q[k])+1);Q.push(m)}}
 return {X,n,full,map,L}}
function knap(A,B=40,t=15){
 const G=Array.from({length:8},()=>[]);for(const [m,d] of A.map)G[d].push(pop(m));
 let F=Array.from({length:t+1},()=>Array(B+1).fill(10000));F[0][0]=0;
 for(let d=0;d<8;d++){G[d].sort((a,b)=>a-b);let C=[0];for(let i=0;i<G[d].length&&i<t;i++)C.push(C.at(-1)+G[d][i]);
 let H=F.map(a=>a.slice());for(let k=0;k<t;k++)for(let b=0;b<=B;b++)if(F[k][b]<10000)for(let a=1;a<C.length&&k+a<=t&&b+d*a<=B;a++)H[k+a][b+d*a]=Math.min(H[k+a][b+d*a],F[k][b]+C[a]);F=H}
 return Math.min(...F[t]);
}
function planar(n,EDGE){
 const G=Array.from({length:n},()=>new Set());for(let [a,b] of EDGE){if(a!==b){G[a].add(b);G[b].add(a)}}
 function components(V){let left=new Set(V),cs=[];while(left.size){let q=[left.values().next().value];left.delete(q[0]);for(let i=0;i<q.length;i++)for(let b of G[q[i]])if(left.delete(b))q.push(b);cs.push(q)}return cs}
 function block(V){if(V.length<5)return true;let VV=new Set(V),E=[];for(let u of V)for(let v of G[u])if(u<v&&VV.has(v))E.push([u,v]);if(E.length>3*V.length-6)return false;
   for(let x of V){let cs=components(V.filter(y=>y!==x));if(cs.length>1)return cs.every(c=>block(c.concat(x)))}
   let [s,t]=E[0],pre=new Map([[s,-1]]),q=[s];for(let i=0;i<q.length&&!pre.has(t);i++)for(let b of G[q[i]])if(VV.has(b)&&!pre.has(b)&&!(q[i]===s&&b===t)){q.push(b);pre.set(b,q[i])}let C=[];for(let x=t;x!==-1;x=pre.get(x))C.push(x);C.reverse();let done=new Set(C.map((v,i)=>ek(v,C[(i+1)%C.length])));
   function fill(F,U,done){if(done.size===E.length)return true;let left=V.filter(w=>!U.has(w)),segs=[];
    for(let [x,y] of E)if(U.has(x)&&U.has(y)&&!done.has(ek(x,y)))segs.push({att:[x,y],ids:[]});
    for(let c of components(left)){let a=new Set();for(let x of c)for(let y of G[x])if(U.has(y))a.add(y);ck(a.size>=2,"articulation in biconnected block");segs.push({att:[...a],ids:c})}
    let best=null,faces;for(let g of segs){let ok=[];F.forEach((f,i)=>{if(g.att.every(v=>f.includes(v)))ok.push(i)});if(!ok.length)return false;if(!best||ok.length<faces.length){best=g;faces=ok}}
    let path;if(!best.ids.length)path=best.att;else{let s=best.att[0],target=new Set(best.att.slice(1)),inn=new Set(best.ids),par=new Map([[s,-1]]),q=[s],dest;
      for(let i=0;i<q.length&&dest===undefined;i++){let u=q[i];for(let v of G[u]){if(par.has(v))continue;if(inn.has(v)){par.set(v,u);q.push(v)}else if(u!==s&&target.has(v)){par.set(v,u);dest=v;break}}}
      ck(dest!==undefined,"no ear");path=[];for(let v=dest;v!==-1;v=par.get(v))path.push(v);path.reverse()}
    let UU=new Set([...U,...path]),DD=new Set(done);for(let i=1;i<path.length;i++)DD.add(ek(path[i-1],path[i]));
    for(let i of faces){let f=F[i],start=f.indexOf(path[0]),fr=f.slice(start).concat(f.slice(0,start)),j=fr.indexOf(path[path.length-1]),mid=path.slice(1,-1),f1=fr.slice(0,j+1).concat(mid.slice().reverse()),f2=[fr[0]].concat(mid,fr.slice(j));if(fill(F.filter((_,j)=>i!==j).concat([f1,f2]),UU,DD))return true}return false
   }
   return fill([C,C.slice().reverse()],new Set(C),done)
 }
 return components([...Array(n).keys()]).every(block)
}

const ALL=(1n<<128n)-1n,faces=[];
for(let i=0;i<7;i++)for(let j=i+1;j<7;j++)for(let a=0;a<2;a++)for(let b=0;b<2;b++){
 let F=0n;for(let x=0;x<128;x++)if(((x>>i)&1)===a&&((x>>j)&1)===b)F|=1n<<BigInt(x);
 faces.push({F,e:[2*i+1-a,2*j+1-b],id:faces.length})
}
const match=Array.from({length:7},(_,i)=>[2*i,2*i+1]);
function hidden(W,exact=false){
 let P=faces.filter(p=>!(W&p.F)),bad=ALL^W,pref=[0n],suff=Array(P.length+1).fill(0n);
 for(let p of P)pref.push(pref.at(-1)|p.F);for(let i=P.length-1;i>=0;i--)suff[i]=suff[i+1]|P[i].F;
 ck(pref.at(-1)===bad,'not a valid W');
 let mand=P.filter((p,i)=>p.F&~(pref[i]|suff[i+1])),E=match.concat(mand.map(p=>p.e)),plane=planar(14,E),U=bad;
 for(let p of mand)U&=~p.F;
 if(!plane||!exact)return {possible:P.length,mandatory:mand.length,plane,missing:U.toString(16),mand:mand.map(p=>p.id)}
 if(!U)return {possible:P.length,mandatory:mand.length,plane,exact:true,searchNodes:0,mand:mand.map(p=>p.id),bank:mand.map(p=>p.id)};
 let nodes=0,bank=null,seen=new Set();
 function dfs(U,E,selected){
  if(!U){bank=selected;return true}
  if(++nodes>10000)throw Error('hidden search cap');
  let K=selected.map(p=>p.id).sort((a,b)=>a-b).join(',');if(seen.has(K))return false;seen.add(K);
  let options=null;
  for(let x=0;x<128;x++)if(U&(1n<<BigInt(x))){let Q=P.filter(p=>p.F&(1n<<BigInt(x)));if(!options||Q.length<options.length)options=Q}
  for(const p of options){let EE=E.concat([p.e]);if(planar(14,EE)&&dfs(U&~p.F,EE,selected.concat(p)))return true}
  return false
 }
 let yes=dfs(U,E,mand);return {possible:P.length,mandatory:mand.length,plane,exact:yes,searchNodes:nodes,mand:mand.map(p=>p.id),bank:bank?.map(p=>p.id)}
}
let certified=new Map(),certStats={K33:0,K5:0,edgeDeletionChecks:0,requests:0};
function minorCert(n,EDGE){
 const es=[...new Set(EDGE.filter(([a,b])=>a!==b).map(([a,b])=>ek(a,b)))].map(s=>s.split(',').map(Number)).sort((a,b)=>a[0]-b[0]||a[1]-b[1]);
 const K=n+':'+es.map(e=>e.join(',')).join(';');certStats.requests++;
 if(certified.has(K))return certified.get(K);
 let cur=es.slice();
 // Greedily obtain an edge-minimal nonplanar subgraph. Verification below
 // does not trust the planarity decisions used for certificate discovery.
 for(let i=0;i<cur.length;){let q=cur.slice(0,i).concat(cur.slice(i+1));certStats.edgeDeletionChecks++;if(!planar(n,q))cur=q;else i++}
 let g=Array.from({length:n},()=>[]);for(let [a,b] of cur){g[a].push(b);g[b].push(a)}
 const V=[];for(let i=0;i<n;i++){if(g[i].length>=3)V.push(i);else ck(g[i].length===0||g[i].length===2,'minor extraction: degree-one core')}
 ck(V.length===5||V.length===6,'minor extraction: unexpected branch count');
 let pos=new Map(V.map((x,i)=>[x,i])),parts=V.map(v=>1<<v),F=Array(V.length).fill(0),usedMid=0;
 for(let u of V)for(let next of g[u]){
  let p=u,v=next,path=[];
  while(g[v].length===2){path.push(v);let w=g[v][0]===p?g[v][1]:g[v][0];p=v;v=w;ck(path.length<n,'cycle in core')}
  ck(pos.has(v)&&v!==u,'non-branch endpoint');
  let i=pos.get(u),j=pos.get(v);if(u<v){
   ck(!(F[i]&(1<<j)),'parallel core path');F[i]|=1<<j;F[j]|=1<<i;
   for(let y of path){ck(!(usedMid&(1<<y)),'overlap of path interiors');usedMid|=1<<y;parts[i]|=1<<y}
  }
 }
 let kind;
 if(V.length===5){kind='K5';for(let i=0;i<5;i++)ck(F[i]===(31^(1<<i)),'not K5 core')}
 else{
  kind='K33';let R=[];for(let i=0;i<6;i++)if(F[0]&(1<<i))R.push(i);ck(R.length===3,'not cubic core');let L=[];for(let i=0;i<6;i++)if(!R.includes(i))L.push(i);
  for(let i of L)for(let j of R)ck(F[i]&(1<<j),'not K33 core');parts=L.concat(R).map(i=>parts[i])
 }
 // Verify branch certificate directly in the original graph, not the pruned subgraph.
 let orig=Array(n).fill(0);for(let [a,b] of es){orig[a]|=1<<b;orig[b]|=1<<a}
 let used=0;
 for(const b of parts){ck(b>0&&!(used&b),'minor branch overlap');used|=b;let R=b&-b,prev;
  do{prev=R;for(let i=0;i<n;i++)if(R&(1<<i))R|=orig[i]&b}while(R!==prev);ck(R===b,'minor branch disconnected');
 }
 for(let i=0;i<parts.length;i++)for(let j=i+1;j<parts.length;j++)if(kind==='K5'||i<3&&j>=3){let yes=false;for(let v=0;v<n;v++)if((parts[i]&(1<<v))&&(orig[v]&parts[j]))yes=true;ck(yes,'minor missing edge')}
 certStats[kind]++;let cert={kind,parts};certified.set(K,cert);return cert
}
function physicalPrune(A,MAND, target=15,B=40){
 const n=A.n,full=Number(A.full)>>>0,by=Array.from({length:n},()=>[]),seen=new Set(),sb=Array(n).fill(100);
 let tm=Array.from({length:n},()=>[]);
 for(const [m,d] of A.map){let z=Number(m)>>>0,c=p32(z),o={m:z,d,c};for(let x=z;x;){let b=x&-x,j=31-Math.clz32(b);x^=b;tm[j].push(o);if(c===1)sb[j]=d}}
 for(let p=0;p<2187;p++){let c=p,mask=A.full,poles=0,word='';for(let j=0;j<7;j++){let d=c%3;c=Math.floor(c/3);word+=d===2?'*':d;if(d!==2){mask&=A.L[2*j+d];poles|=1<<(2*j+d)}}
  if(!mask)continue;let m=Number(mask)>>>0,key=m+','+poles;if(seen.has(key))continue;seen.add(key);
  let obj={m,poles,word,cost:p32(poles),size:p32(m)};for(let x=m;x;){let b=x&-x;by[31-Math.clz32(b)].push(obj);x^=b}
 }
 const memo=Array.from({length:target+1},()=>new Map());let fNodes=0;
 function f(U,k){
  if(!k)return 0;let size=p32(U);if(size<k)return 100;
  if(size===k){let s=0;for(let x=U;x;){let b=x&-x;s+=sb[31-Math.clz32(b)];x^=b}return s}
  if(memo[k].has(U))return memo[k].get(U);fNodes++;
  const i=31-Math.clz32(U&-U);let best=f((U^(1<<i))>>>0,k);
  for(const p of tm[i])if(p.c<=size-k+1&&((U&p.m)>>>0)===p.m)best=Math.min(best,p.d+f((U^p.m)>>>0,k-1));
  memo[k].set(U,best);return best
 }
 let mandatory=MAND.map(id=>faces[id]),M=match.concat(mandatory.map(p=>p.e)),initialBad=ALL^A.X.reduce((s,x)=>s|(1n<<BigInt(x)),0n);
 let P=faces.filter(p=>!(p.F&~initialBad)),U0=initialBad;
 for(const p of mandatory)U0&=~p.F;
 const cache=new Map();let visits=0,planeChecks=0,pruned=0,leaves=0,optionalNodes=0,witness=null,bankWitness=null;
 function graph(path){
  let E=M.slice(),n=14;
  for(const p of path){
   let d=p.cost;if(d<=1)continue;
   let X=[];for(let x=p.poles;x;){let b=x&-x;X.push(31-Math.clz32(b));x^=b}
   if(d===2)E.push(X);else{for(let j of X)E.push([j,n]);n++}
  }
  return {E,n}
 }
 function plane(path){
  const key=path.filter(p=>p.cost>=2).map(p=>p.poles).sort((a,b)=>a-b).join(',');
  if(cache.has(key))return cache.get(key);
  const {n,E}=graph(path),res=planar(n,E);planeChecks++;if(!res)minorCert(n,E);cache.set(key,res);return res
 }
 function complete(path){
  let {E,n}=graph(path);
  function dfs(U,E,C){
   if(!U){bankWitness=mandatory.map(p=>p.id).concat(C);return true}
   if(++optionalNodes>100000)throw Error('optional cap');
   let options=null;for(let x=0;x<128;x++)if(U&(1n<<BigInt(x))){let Q=P.filter(p=>p.F&(1n<<BigInt(x)));if(!options||Q.length<options.length)options=Q}
   for(let p of options){let EE=E.concat([p.e]);if(planar(n,EE)&&dfs(U&~p.F,EE,C.concat(p.id)))return true}
   return false
  }
  return dfs(U0,E,[])
 }
 function dfs(U,k,b,path){
  if(++visits>1e6)throw Error('search cap');
  if(!k){leaves++;throw Error('unexpected full physical contact family')}
  if(f(U,k)>b)return false;
  let i=31-Math.clz32(U&-U),size=p32(U);
  if(dfs((U^(1<<i))>>>0,k,b,path))return true;
  for(const p of by[i])if(p.size<=size-k+1&&p.cost<=b&&((U&p.m)>>>0)===p.m&&p.cost+f((U^p.m)>>>0,k-1)<=b){
   let Q=path.concat(p);if(p.cost>=2&&!plane(Q)){pruned++;continue}
   if(dfs((U^p.m)>>>0,k-1,b-p.cost,Q))return true
  }
  return false
 }
 let ok=dfs(full,target,B,[]);return {ok,visits,planeChecks,pruned,leaves,optionalNodes,witness,bankWitness,fNodes}
}
let dualMap=new Map(),usedDual=new Set();for(let [W,beta,h] of DUAL){
 ck(!dualMap.has(W)&&Number.isInteger(beta)&&beta>=0&&h.length%2===0&&/^[0-9a-f]+$/.test(h),'dual row');
 dualMap.set(W,{beta,w:h.match(/../g).map(s=>parseInt(s,16))})
}
function verifyDual(A,D){
 const alpha=120;ck(D.w.length===A.n&&D.w.every(x=>Number.isInteger(x)&&x>=0),'dual weights');
 const total=D.w.reduce((s,x)=>s+x,0);ck(total+40*D.beta<15*alpha,'dual strict inequality');
 for(const [S,d] of A.map){let z=D.beta*d;for(let i=0;i<A.n;i++)if(S&(1n<<BigInt(i)))z+=D.w[i];ck(z>=alpha,'dual trace inequality')}
}
let knapReject=0,hiddenReject=0,dualReject=0,remaining=[],classified=[];
for(let rep of reps){
 let A=trace(BigInt('0x'+rep.W)),q=knap(A);
 if(q>rep.n){knapReject++;classified.push([rep.W,rep.n,'cardinality']);continue}
 let H=hidden(BigInt('0x'+rep.W),false);
 if(!H.plane){hiddenReject++;minorCert(14,match.concat(H.mand.map(id=>faces[id].e)));classified.push([rep.W,rep.n,'hidden-minor']);continue}
 if(dualMap.has(rep.W)){verifyDual(A,dualMap.get(rep.W));usedDual.add(rep.W);dualReject++;classified.push([rep.W,rep.n,'weighted-dual']);continue}
 remaining.push({...rep,mand:H.mand});classified.push([rep.W,rep.n,'signed-search'])
}
ck(knapReject===2397&&hiddenReject===372&&dualReject===5793&&remaining.length===306&&usedDual.size===dualMap.size&&dualMap.size===5793,'partition of cases');
let physical=[];
for(let r of remaining){
 ck(r.n<=30,'residual bitmask bound');
 let q=physicalPrune(trace(BigInt('0x'+r.W)),r.mand);ck(!q.ok&&!q.leaves,'unexpected complete physical family');
 physical.push({W:r.W,n:r.n,visits:q.visits,planeChecks:q.planeChecks,pruned:q.pruned,leaves:q.leaves,optionalNodes:q.optionalNodes,fNodes:q.fNodes})
}
let digest=1469598103934665603n;
for(const [K,v] of certified)for(const c of K+JSON.stringify(v)){digest^=BigInt(c.charCodeAt(0));digest=(digest*1099511628211n)&((1n<<64n)-1n)}
ck(certStats.K33+certStats.K5===certified.size,'minor count');
const sum=k=>physical.reduce((s,r)=>s+r[k],0);
console.log(JSON.stringify({orbits:reps.length,rawBanks:totalRaw.toString(),orbitsByAllowed:orbit.by.map(s=>s.size),rawBanksByAllowed:counts.map(x=>x.toString()),orbitCanonCalls:orbit.canonCalls,orbitTransforms:orbit.transforms,knapReject,hiddenReject,dualReject,remaining:remaining.length,physicalSearchNodes:sum('visits'),physicalPlaneChecks:sum('planeChecks'),physicalPrunes:sum('pruned'),physicalLeaves:sum('leaves'),minorCertificates:certified.size,certStats,minorDigest:digest.toString(16),physical,classified},null,2));