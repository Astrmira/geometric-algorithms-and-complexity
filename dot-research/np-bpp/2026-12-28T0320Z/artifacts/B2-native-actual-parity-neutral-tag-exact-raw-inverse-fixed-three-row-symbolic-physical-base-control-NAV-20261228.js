
function main(){
const assert=(c,m)=>{if(!c)throw Error(m)};
const orig=[[0,1,2],[0,1,3],[2,3,4]], origN=5, T=5;
let old=orig.map(a=>a.slice()), P=origN, padMeta=[];
for(let x=0;x<origN;x++)for(let j=0;j<T;j++){let a=P++,b=P++;old.push([x,a,b]);padMeta.push([x,a,b]);}
let free=0,N=[],nr=[],meta=[];
const bit=()=>1n<<BigInt(free++);
const add=n=>{let i=N.length;N.push(n);return i};
const row=(...r)=>nr.push(r);
for(let i=0;i<P;i++)add(bit());
function force(f){
  let aa=[],bb=[];
  for(let i=0;i<3;i++){let a=add(bit()),b=add(N[f]^N[a]);aa.push(a);bb.push(b);row(f,a,b);}
  let e=add(N[aa[0]]^N[aa[1]]),g=add(N[bb[1]]^N[aa[2]]),h=add(N[e]^N[g]);
  row(aa[0],aa[1],e);row(bb[1],aa[2],g);row(e,g,h);
  return {f,aa,bb,e,g,h};
}
for(let r of old){
  let ts=[add(bit()),add(bit())];ts.push(add(N[ts[0]]^N[ts[1]]));
  row(...ts);
  let copies=[];
  for(let j=0;j<3;j++){
    let x=r[j],t=ts[j],f=add(bit()),a=add(N[x]^N[f]),g=add(N[x]^N[t]^N[f]);
    row(x,a,f);row(t,a,g);
    copies.push({x,t,f,a,g,F:force(f),G:force(g)});
  }
  meta.push({r,ts,copies});
}
let L0=N.length, R0=nr.length, logicalFree=free;
const key=r=>r.slice().sort((a,b)=>a-b).join(",");
assert(R0===43*old.length,"neutral rows");
assert(L0===P+66*old.length,"neutral labels");
assert(new Set(N).size===N.length&&N.every(n=>n!==0n),"unique logical normals");
assert(new Set(nr.map(key)).size===nr.length,"neutral distinct rows");
let deg=Array(L0).fill(0);
for(let r of nr){assert(new Set(r).size===3,"proper logical");assert((N[r[0]]^N[r[1]]^N[r[2]])===0n,"logical homogeneous row");for(let v of r)deg[v]++;}
assert(deg.slice(0,origN).every(d=>d>=6),"orig high marker");
assert(deg.slice(origN,P).every(d=>d===1),"padding dummy degree");
assert(deg.slice(P).every(d=>d<=4),"aux degree bound");
let PN=[],clones=[],cloneAt=[],pay=[],eq=[],clouds=[];
const mat=(n)=>{let j=PN.length;PN.push(n);return j};
for(let v=0;v<L0;v++){let C=[];for(let i=0;i<3*deg[v];i++)C.push(mat(N[v]));clones.push(C);cloneAt.push(0);}
for(let r of nr)for(let k=0;k<3;k++)pay.push(r.map(v=>clones[v][cloneAt[v]++]));
for(let v=0;v<L0;v++){
  let C=clones[v],len=C.length;
  for(let shift of [0,1])for(let j=0;j<len/3;j++){
    let a=mat(bit()),b=mat(PN[a]^N[v]);
    let xs=[0,1,2].map(k=>C[(3*j+shift+k)%len]);clouds.push({v,a,b,xs});
    for(let x of xs)eq.push([x,a,b]);
  }
}
let rows=[...eq,...pay], M=PN.length;
assert(M===21*R0&&rows.length===M,"physical square count");
assert(new Set(rows.map(key)).size===M,"actual physical distinct");
let pd=Array(M).fill(0), adj=Array.from({length:M},()=>[]);
for(let r of rows){assert(new Set(r).size===3,"physical proper");assert((PN[r[0]]^PN[r[1]]^PN[r[2]])===0n,"all symbolic physical rows");for(let v of r)pd[v]++;adj[r[0]].push(r[1],r[2]);adj[r[1]].push(r[0],r[2]);adj[r[2]].push(r[0],r[1]);}
assert(pd.every(x=>x===3),"degree3");
let seen=new Uint8Array(M),queue=[0];seen[0]=1;for(let j=0;j<queue.length;j++)for(let v of adj[queue[j]])if(!seen[v]){seen[v]=1;queue.push(v);}assert(queue.length===M,"connected");
// Independent actual GF2 rank, sparse equality-row-first elimination by maximal numeric actual column ID.
const piv=new Map();
function xor(a,b){let c=[],i=0,j=0;while(i<a.length||j<b.length){if(j===b.length||(i<a.length&&a[i]>b[j]))c.push(a[i++]);else if(i===a.length||b[j]>a[i])c.push(b[j++]);else{i++;j++;}}return c;}
let maxPivot=0;
for(let r0 of rows){let r=r0.slice().sort((a,b)=>b-a);while(r.length&&piv.has(r[0]))r=xor(r,piv.get(r[0]));if(r.length){piv.set(r[0],r);maxPivot=Math.max(maxPivot,r.length);}}
assert(M-piv.size===free,"independent exact physical GF2 rank");
// Normal dictionary blind payload decode from symbolic basis (unit basis verified independent by rank).
let ids=new Map(),classNorm=[],classCount=[],materialClass=[];
for(let n of PN){if(!ids.has(n)){ids.set(n,ids.size);classNorm.push(n);classCount.push(0);}let id=ids.get(n);classCount[id]++;materialClass.push(id);}
let Lmin=Math.min(...classCount);assert(Lmin===1,"base freq");
assert(classCount.every(f=>f===1||f>=3),"cloud/logical frequency separation");
let decoded=new Map(),rawPayCount=0;
for(let r of rows){let c=r.map(i=>materialClass[i]);if(c.every(i=>classCount[i]>=3*Lmin)){assert(new Set(c).size===3,"decoded proper");let k=key(c);decoded.set(k,(decoded.get(k)||0)+1);rawPayCount++;}}
assert(decoded.size===R0&&rawPayCount===3*R0&&[...decoded.values()].every(x=>x===3),"payload recovery frequency");
let decodeRows=[...decoded.keys()].map(k=>k.split(",").map(Number)),inc=Array.from({length:ids.size},()=>[]);
decodeRows.forEach((r,i)=>r.forEach(v=>inc[v].push(i)));
let high=[];for(let v=0;v<inc.length;v++)if(inc[v].length>=6)high.push(v);
assert(high.length===origN,"semantic degree markers");
let got=new Map(),traces=0;
for(let x of high)for(let j of inc[x]){
  const r=decodeRows[j],a=r.find(v=>v!==x&&inc[v].length===2),f=r.find(v=>v!==x&&inc[v].length===4);
  assert(a!==undefined&&f!==undefined,"semantic first copy");
  let j2=inc[a].find(k=>k!==j),r2=decodeRows[j2],t=r2.find(v=>v!==a&&inc[v].length===2);
  assert(t!==undefined&&r2.some(v=>v!==a&&v!==t&&inc[v].length===4),"semantic second copy");
  let central=inc[t].find(k=>k!==j2);assert(decodeRows[central].every(v=>inc[v].length===2),"central marker");
  if(!got.has(central))got.set(central,[]);got.get(central).push(x);traces++;
}
let oldRecovered=[...got.values()].filter(v=>v.length===3).map(key).sort();
let expected=orig.map(r=>key(r.map(v=>ids.get(N[v])))).sort();
assert(JSON.stringify(oldRecovered)===JSON.stringify(expected),"exact old reconstruction");
assert([...got.values()].every(v=>v.length===1||v.length===3),"central multiplicity");
assert(got.size===old.length,"padding-central trace coverage");
// Forcedzero 10-bit table exact check.
let fr=[[0,1,2],[0,3,4],[0,5,6],[1,3,7],[4,5,8],[7,8,9]], fcnt=[0,0];
for(let z=0;z<1024;z++){if(fr.every(r=>r.reduce((s,i)=>s+((z>>i)&1),0)===1))fcnt[z&1]++;}
assert(fcnt[0]>0&&fcnt[1]===0,"forcedzero table");
let nTrue=0, rowChecks=0,weights=[];
function fillForce(A,s){s[A.f]=0;for(let j=0;j<3;j++){s[A.aa[j]]=0;s[A.bb[j]]=1;}s[A.e]=1;s[A.g]=0;s[A.h]=0;}
for(let z=0;z<1<<origN;z++){
  if(!orig.every(r=>r.reduce((s,i)=>s+((z>>i)&1),0)===1))continue;
  nTrue++;let s=Array(L0).fill(-1);
  for(let v=0;v<origN;v++)s[v]=(z>>v)&1;
  for(let [x,a,b] of padMeta){s[a]=1-s[x];s[b]=0;}
  for(let m of meta)for(let c of m.copies){s[c.t]=s[c.x];s[c.a]=1-s[c.x];s[c.f]=s[c.g]=0;fillForce(c.F,s);fillForce(c.G,s);}
  assert(s.every(b=>b===0||b===1),"complete logical backfill");
  let y=new Uint8Array(M);
  for(let v=0;v<L0;v++)for(let c of clones[v])y[c]=s[v];
  for(let c of clouds){y[c.a]=1-s[c.v];y[c.b]=0;}
  for(let r of rows){assert(y[r[0]]+y[r[1]]+y[r[2]]===1,"actual exact physical backfill");rowChecks++;}
  let W=y.reduce((a,b)=>a+b,0);assert(W===M/3,"legal weight");weights.push(W);
}
assert(nTrue===2,"original exact count");
return {originalRows:orig.length,originalVariables:origN,padRows:padMeta.length,paddedRows:old.length,paddedLabels:P,neutralRows:R0,neutralLabels:L0,logicalFree,distinctLogicalNormals:new Set(N).size,forceZeroExactByF:fcnt,physicalN:M,physicalRank:piv.size,physicalNullity:M-piv.size,symbolicFree:free,maxPivot,physicalRowChecks:rows.length,clouds:clouds.length,rawPayloadRows:rawPayCount,rawPayloadScopes:decoded.size,normalClasses:ids.size,lowNormalClasses:classCount.filter(x=>x===1).length,highNormalClasses:classCount.filter(x=>x>=3).length,semanticHighRoles:high.length,semanticTraces:traces,centralRecovered:got.size,oldRowsRecovered:oldRecovered.length,exactOriginalWords:nTrue,exactPhysicalBackfillChecks:rowChecks,weights};
}
text(main());
