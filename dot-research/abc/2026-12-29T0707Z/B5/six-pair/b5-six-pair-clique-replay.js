/* Exact B5 six-pair bound. Run node b5-six-pair-clique-replay.js alongside b5-six-pair-clique-minor-certificates-1.json through -4.json.
   The replay may also receive MINOR_CERTS as an injected array. All calculations are finite integer geometry. */
const ck=(x,msg)=>{if(!x)throw Error(msg)};
const CERTS=typeof MINOR_CERTS==='undefined'?[1,2,3,4].flatMap(i=>JSON.parse(require('node:fs').readFileSync(__dirname+'/b5-six-pair-clique-minor-certificates-'+i+'.json','utf8'))):MINOR_CERTS;
const geom=(()=>{const T=6,ALL=(1n<<64n)-1n,pc=(n)=>{n=n-((n>>>1)&0x55555555);n=(n&0x33333333)+((n>>>2)&0x33333333);return (((n+(n>>>4))&0x0f0f0f0f)*0x01010101)>>>24};
const pop=(n)=>pc(Number(n&0xffffffffn))+pc(Number(n>>32n));
const lit=Array.from({length:T},(_,i)=>Array.from({length:2},(_,s)=>{let m=0n;for(let x=0;x<64;x++)if(((x>>i)&1)===s)m|=1n<<BigInt(x);return m}));
const forbidden=[];for(let i=0;i<T;i++)for(let j=i+1;j<T;j++)for(let a=0;a<2;a++)for(let b=0;b<2;b++)forbidden.push(lit[i][a]&lit[j][b]);
const bits=Array.from({length:64},(_,i)=>1n<<BigInt(i));
const points=W=>{let L=[];for(let i=0;i<64;i++)if(W&bits[i])L.push(i);return L};
function canon(W){
 if(W===ALL)return {min:W,stabilizer:46080};
 let desc=[];
 for(let i=0;i<T;i++){
  let sig=[];
  for(let s=0;s<2;s++){
   let D=W&lit[i][s],a=pop(D),K=[];
   for(let j=0;j<T;j++)if(i!==j){let v=pop(D&lit[j][0]);K.push(Math.min(v,a-v)*65+Math.max(v,a-v))}
   K.sort((a,b)=>a-b);
   // fixed-width signature; count first, then sorted unordered pair counts.
   sig.push([a,...K].map(x=>x.toString(16).padStart(4,'0')).join(''))
  }
  let flip=sig[0]===sig[1]?[0,1]:sig[0]<sig[1]?[0]:[1];
  let key=sig[0]<sig[1]?sig[0]+sig[1]:sig[1]+sig[0];
  desc.push({i,flip,key})
 }
 desc.sort((a,b)=>a.key.localeCompare(b.key));
 const P=points(W);let best=ALL,stabilizer=0,used=0,ord=[],flips=[];
 function rec(k){
  if(k===T){
   let m=0n;for(const x of P){let y=0;for(let j=0;j<T;j++)y|=(((x>>ord[j])&1)^flips[j])<<j;m|=bits[y]}
   if(m<best){best=m;stabilizer=1}else if(m===best)stabilizer++;return
  }
  for(let j=0;j<T;j++)if(!(used&(1<<j))&&desc[j].key===desc[k].key){
   used|=1<<j;ord[k]=desc[j].i;
   for(const f of desc[j].flip){flips[k]=f;rec(k+1)}
   used^=1<<j
  }
 }
 rec(0);return {min:best,stabilizer};
}
;return {canon,pop,forbidden,ALL,points}})();
const by=Array.from({length:65},()=>new Set());by[64].add(geom.ALL);
let cache=new Map(),nCanons=0;
for(let n=64;n>=13;n--)for(const W of by[n])for(const f of geom.forbidden){
 let V=W&~f;if(V===W)continue;let m=geom.pop(V);if(m<13)continue;
 let C=cache.get(V);if(C===undefined){C=geom.canon(V).min;cache.set(V,C);nCanons++}
 by[m].add(C);
}
let representatives=[],rawTotal=0;
for(let n=13;n<=64;n++)for(const W of by[n]){
 const q=geom.canon(W);ck(q.min===W&&46080%q.stabilizer===0,'canonical representative/stabilizer');const orbit=46080/q.stabilizer;rawTotal+=orbit;
 representatives.push({W:W.toString(16),n,stabilizer:q.stabilizer,orbit});
}
ck(representatives.length===479&&rawTotal===9440631,'orbit count');
const p32=n=>{n=n-((n>>>1)&0x55555555);n=(n&0x33333333)+((n>>>2)&0x33333333);return (((n+(n>>>4))&0x0f0f0f0f)*0x01010101)>>>24};
const pop=n=>p32(Number(n&0xffffffffn))+p32(Number(n>>32n));
const points=W=>{let L=[];for(let i=0;i<64;i++)if(W&(1n<<BigInt(i)))L.push(i);return L};
function trace(W){const X=points(W),n=X.length,full=(1n<<BigInt(n))-1n,L=[];
 for(let i=0;i<6;i++)for(let s=0;s<2;s++){let m=0n;for(let j=0;j<n;j++)if(((X[j]>>i)&1)===s)m|=1n<<BigInt(j);L.push(m)}
 const map=new Map([[full,0]]),Q=[full];for(let k=0;k<Q.length;k++)for(const l of L){let m=Q[k]&l;if(m&&!map.has(m)){map.set(m,map.get(Q[k])+1);Q.push(m)}}
 return {X,n,full,map,L}}
function knap(A,B=34,t=13){let F=Array.from({length:t+1},()=>Array(B+1).fill(1000));F[0][0]=0;
 for(const [m,d] of A.map){let p=pop(m);for(let j=t;j>=1;j--)for(let b=d;b<=B;b++)F[j][b]=Math.min(F[j][b],F[j-1][b-d]+p)}
 return Math.min(...F[t])}
function cheapSearch(A,B=34,target=13){
 const {n,map,full}=A,cheap=[...map].filter(([s,d])=>d<=2),exp=[...map].filter(([s,d])=>d>=3),bs=Array.from({length:n},(_,i)=>1n<<BigInt(i));
 const by=bs.map(b=>exp.filter(([S,d])=>S&b));
 const memo=new Map();let nodes=0,families=0,tests=0,expNodes=0,witness=null;
 function find(U,k,b){
  if(!k)return [];if(pop(U)<k||b<3*k)return null;
  const key=U.toString(16)+','+k+','+b;
  if(memo.has(key))return memo.get(key);
  expNodes++;
  let i=-1,options=[];
  for(let j=0;j<n;j++)if(U&bs[j]){let v=by[j].filter(([S,d])=>d-3<=b-3*k&&(S&U)===S);if(i<0||v.length<options.length){i=j;options=v}}
  let ans=find(U^bs[i],k,b);
  if(ans===null)for(const [p,c] of options){let z=find(U^p,k-1,b-c);if(z!==null){ans=[[p.toString(16),c],...z];break}}
  memo.set(key,ans);return ans
 }
 function dfs(start,U,k,c,path){
  ++nodes;if(nodes>1e6||expNodes>2e6)throw Error('resource cap');
  if(k>target||pop(U)<target-k||c>B)return false;
  // if cheap subset already supplies necessary credit, search expensive completion.
  if(c+3*(target-k)<=B){
   tests++;const z=find(U,target-k,B-c);
   if(z!==null){witness=path.concat(z);return true}
  }
  for(let i=start;i<cheap.length;i++){const [S,d]=cheap[i];if((U&S)===S&&dfs(i+1,U^S,k+1,c+d,path.concat([[S.toString(16),d]])))return true}
  return false
 }
 let ok=dfs(0,full,0,0,[]);return {ok,nodes,tests,expNodes,witness}
}
const expected=new Map(),uses=new Map();
function verifyMinor(rec){
 const supports=rec.support.split(',').map(Number),N=19;ck(supports.length===13&&supports.every(s=>s>0&&s<64),'support table');
 ck(supports.every((p,i)=>i===0||supports[i-1]<=p),'sorted supports');
 const E=Array(N).fill(0);for(let i=0;i<13;i++)for(let j=0;j<6;j++)if(supports[i]&(1<<j)){E[j]|=1<<(6+i);E[6+i]|=1<<j}
 let seen=0;ck(rec.parts.length===6,'six minor branches');
 for(const b of rec.parts){ck(b>0&&b<(1<<19)&&!(seen&b),'branch disjointness');seen|=b;
  let R=b&-b,prev;
  do{prev=R;for(let i=0;i<N;i++)if(R&(1<<i))R|=E[i]&b}while(R!==prev);ck(R===b,'branch connectedness')
 }
 for(let i=0;i<3;i++)for(let j=3;j<6;j++){let found=false;for(let k=0;k<N;k++)if((rec.parts[i]&(1<<k))&&(E[k]&rec.parts[j]))found=true;ck(found,'minor cross edge')}
}
for(const c of CERTS){ck(!expected.has(c.support),'duplicate certificate');verifyMinor(c);expected.set(c.support,c)}
function verifyFamily(path){
 const k=path.map(p=>p.support).sort((a,b)=>a-b).join(',');ck(expected.has(k),'missing explicit K33 certificate');uses.set(k,(uses.get(k)||0)+1)
}
function planeSearch(A,B=34,t=13){
 const {n,map,full,X}=A,by=Array.from({length:n},()=>[]),bs=Array.from({length:n},(_,i)=>1n<<BigInt(i));
 // all 3^6 patterns; retain every distinct trace-and-unsigned-support option.
 const patterns=[],seen=new Set();
 for(let p=0;p<729;p++){
  let c=p,support=0,word='',mask=full;
  for(let i=0;i<6;i++){let d=c%3;c=Math.floor(c/3);word+=d===2?'*':d; if(d!==2){support|=1<<i;mask&=A.L[2*i+d]}}
  if(!mask)continue;let key=mask.toString(16)+','+support;if(seen.has(key))continue;seen.add(key);
  patterns.push({mask,support,word,cost:pop(BigInt(support))});
 }
 const traceBy=bs.map(b=>[...map].filter(([m,d])=>m&b));
 for(const p of patterns)for(let i=0;i<n;i++)if(p.mask&bs[i])by[i].push(p);
 let memo=Array.from({length:t+1},()=>new Map()),dpNodes=0;
 function f(U,k){
  if(!k)return 0;if(pop(U)<k)return 100;if(memo[k].has(U))return memo[k].get(U);
  dpNodes++;
  let i=31-Math.clz32(Number(U&-U));
  let best=f(U^bs[i],k);
  for(const [S,d] of traceBy[i])if((S&U)===S)best=Math.min(best,d+f(U^S,k-1));
  memo[k].set(U,best);return best
 }
 let visited=0,fullFamilies=0,planeFamilies=0,subK33=0,skipped=0,witness=null;
 function k33(path){
  const E=new Set();for(const p of path)if(p.cost===2){let idx=[];for(let k=0;k<6;k++)if(p.support&(1<<k))idx.push(k);E.add(idx.join(','))}
  if(E.size<9)return false;
  for(let A=0;A<64;A++)if((A&1)&&pop(BigInt(A))===3){let ok=true;for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)if(((A>>i)^(A>>j))&1)if(!E.has(i+','+j))ok=false;if(ok)return true}
  return false;
 }
 function plane(path){return false}
 function dfs(U,k,b,path){
  ++visited;
  if(!k){
   fullFamilies++;verifyFamily(path);if(k33(path))subK33++;return false;
  }
  if(f(U,k)>b)return false;
  let i=31-Math.clz32(Number(U&-U));
  if(dfs(U^bs[i],k,b,path))return true;
  for(let p of by[i])if(p.cost<=b&&(U&p.mask)===p.mask&&f(U^p.mask,k-1)+p.cost<=b){
   if(dfs(U^p.mask,k-1,b-p.cost,path.concat(p)))return true;
  }
  return false;
 }
 const ok=dfs(full,t,B,[]);return {ok,dpNodes,visited,fullFamilies,planeFamilies,subK33,witness,patterns:patterns.length}
}
let cases=[],survivors=[];
for(let rep of representatives){
 const a=trace(BigInt('0x'+rep.W)),b=knap(a);let r={...rep,patterns:a.map.size,knap:b};
 if(b<=rep.n){let q=cheapSearch(a);r.cheapNodes=q.nodes;r.expTests=q.tests;r.expNodes=q.expNodes;r.traceFeasible=q.ok;
  if(q.ok){let z=planeSearch(a);r.contactFamilies=z.fullFamilies;r.directK33=z.subK33;r.contactDPNodes=z.dpNodes;r.contactDFSNodes=z.visited;survivors.push(r)}}
 cases.push(r)
}
ck(cases.filter(r=>r.knap<=r.n).length===267&&survivors.length===10,'cost survivor counts');
ck(uses.size===1238&&CERTS.length===1238,'certificate use coverage');
let families=0;for(const c of CERTS){ck(uses.get(c.support)===c.multiplicity,'certificate multiplicity');families+=c.multiplicity}
ck(families===1363,'total families');
console.log(JSON.stringify({rawBanks:rawTotal,orbitCount:representatives.length,orbitSizesByAllowed:by.map(s=>s.size),nCanons,knapSurvivors:cases.filter(r=>r.knap<=r.n).length,costSurvivors:survivors.length,contactFamilies:families,uniqueContactBanks:uses.size,directK33:survivors.reduce((s,r)=>s+r.directK33,0),minorSearchStates:CERTS.reduce((s,r)=>s+r.searchStates,0),survivors,cases},null,2));