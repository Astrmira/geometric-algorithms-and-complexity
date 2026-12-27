// Predeclared fixed source-only n120 control; no random retry. NodeJS standalone.
const result=(()=>{"use strict";
const n=120,m=200,seed=20261227;let state=seed|0;
const random=()=>{state^=state<<13;state^=state>>>17;state^=state<<5;return state>>>0};
const tokens=[];for(let v=0;v<n;v++){for(let i=0;i<3;i++)tokens.push(2*v+1);for(let i=0;i<2;i++)tokens.push(2*v)}
for(let i=tokens.length-1;i>0;i--){const j=random()%(i+1);[tokens[i],tokens[j]]=[tokens[j],tokens[i]]}
const rows=Array.from({length:m},(_,i)=>tokens.slice(3*i,3*i+3));
const assert=(p,s)=>{if(!p)throw Error(s)};
const vOf=l=>l>>1,sOf=l=>l&1,def=r=>3-new Set(r.map(vOf)).size;
const repairs=[];
for(let ri=0;ri<m;ri++)while(def(rows[ri])){
 const old=def(rows[ri]);let pair=null;
 for(let si=0;si<3&&!pair;si++)for(let rj=0;rj<m&&!pair;rj++)if(rj!==ri)for(let sj=0;sj<3&&!pair;sj++){
  const a=rows[ri].slice(),b=rows[rj].slice();[a[si],b[sj]]=[b[sj],a[si]];
  if(def(a)<old&&def(b)<=def(rows[rj]))pair=[si,rj,sj]
 }
 assert(pair,"no proper repair");const[si,rj,sj]=pair;repairs.push([ri,si,rj,sj,rows[ri][si],rows[rj][sj]]);[rows[ri][si],rows[rj][sj]]=[rows[rj][sj],rows[ri][si]];
}
const key=r=>r.slice().sort((a,b)=>a-b).join(","),dup=rr=>rr.length-new Set(rr.map(key)).size;
while(dup(rows)>0){const old=dup(rows),first=new Map;let ri=-1;for(let k=0;k<m;k++){const q=key(rows[k]);if(first.has(q)){ri=k;break}first.set(q,k)}let pair=null;
 for(let si=0;si<3&&!pair;si++)for(let rj=0;rj<m&&!pair;rj++)if(rj!==ri)for(let sj=0;sj<3&&!pair;sj++){
  const a=rows[ri].slice(),b=rows[rj].slice();[a[si],b[sj]]=[b[sj],a[si]];if(def(a)||def(b))continue;const rr=rows.slice();rr[ri]=a;rr[rj]=b;if(dup(rr)<old)pair=[si,rj,sj]
 }
 assert(pair,"no duplicate repair");const[si,rj,sj]=pair;repairs.push([ri,si,rj,sj,rows[ri][si],rows[rj][sj]]);[rows[ri][si],rows[rj][sj]]=[rows[rj][sj],rows[ri][si]];
}
const occ=Array.from({length:2*n},()=>[]);
for(let r=0;r<m;r++){assert(def(rows[r])===0,"proper");for(const l of rows[r])occ[l].push(r)}
assert(dup(rows)===0&&Array.from({length:n},(_,v)=>occ[2*v].length===2&&occ[2*v+1].length===3).every(Boolean),"balanced proper distinct");
const adjacency=Array.from({length:m},()=>new Set);
for(const rr of occ)for(const r of rr)for(const q of rr)if(r!==q)adjacency[r].add(q);
const colors=[];for(let r=0;r<m;r++){const used=new Set([...adjacency[r]].filter(j=>j<r).map(j=>colors[j]));let c=0;while(used.has(c))c++;colors.push(c)}
const k=1+Math.max(...colors),G=Array.from({length:k},(_,j)=>Array.from({length:m},(_,r)=>r).filter(r=>colors[r]===j));
assert(k<=7&&adjacency.every((s,r)=>[...s].every(q=>colors[q]!==colors[r])),"color");
const vars=G.map(rr=>[...new Set(rr.flatMap(r=>rows[r].map(vOf)))].sort((a,b)=>a-b));
let matchingCalls=0,localQueries=0,globalQueries=0;
function feasible(gr,pins){
 matchingCalls++;
 const match=new Int16Array(n);match.fill(-1);const seen=new Int16Array(n);let tick=0;
 function dfs(r){for(const l of rows[r]){const v=vOf(l),s=sOf(l);if(pins[v]!==-1&&pins[v]!==s||seen[v]===tick)continue;seen[v]=tick;if(match[v]===-1||dfs(match[v])){match[v]=r;return true}}return false}
 for(const r of gr){tick++;if(!dfs(r))return false}return true
}
const empty=()=>{const p=new Int8Array(n);p.fill(-1);return p};
const forbidden=new Set(),encode=(a,b)=>a<b?a*(2*n)+b:b*(2*n)+a,decode=x=>[Math.floor(x/(2*n)),x%(2*n)];
const add=(a,b)=>forbidden.add(encode(a,b));
const local=[];
for(let g=0;g<k;g++){
 const R=G[g],V=vars[g],properSat=feasible(R,empty());let soleMissing=0,nonBijRows=0,unary=0,binary=0,sole=[];
 assert(properSat,"actual group unsat - diagnostic should return NO instead of continue");
 for(const r of R){const ptn=[];for(let i=0;i<3;i++){const p=empty();rows[r].forEach((l,j)=>p[vOf(l)]=j===i?sOf(l):1-sOf(l));localQueries++;ptn.push(feasible(R,p))}
  if(ptn.some(x=>!x))soleMissing++;else nonBijRows++;sole.push([r,ptn])
 }
 for(const v of V)for(let a=0;a<2;a++){const p=empty();p[v]=a;localQueries++;if(!feasible(R,p)){unary++;add(2*v+a,2*v+a)}}
 for(let i=0;i<V.length;i++)for(let j=i+1;j<V.length;j++)for(let a=0;a<2;a++)for(let b=0;b<2;b++){
   const p=empty();p[V[i]]=a;p[V[j]]=b;localQueries++;if(!feasible(R,p)){binary++;add(2*V[i]+a,2*V[j]+b)}
 }
 local.push({g,rows:R.length,variables:V.length,properSat,soleMissing,nonBijRows,bijunctive:nonBijRows===0,unary,binary,sole})
}
const build=()=>{const adj=Array.from({length:2*n},()=>[]);for(const x of forbidden){const[a,b]=decode(x);adj[a].push(b^1);adj[b].push(a^1)}return adj};
function analyze(){
 const adj=build(),N=2*n,index=new Int32Array(N);index.fill(-1);const low=new Int32Array(N),on=new Uint8Array(N),comp=new Int32Array(N);let time=0,cc=0;const st=[];
 function dfs(v){index[v]=low[v]=time++;st.push(v);on[v]=1;for(const w of adj[v]){if(index[w]<0){dfs(w);low[v]=Math.min(low[v],low[w])}else if(on[w])low[v]=Math.min(low[v],index[w])}
  if(low[v]===index[v]){while(true){const w=st.pop();on[w]=0;comp[w]=cc;if(w===v)break}cc++}
 }
 for(let v=0;v<N;v++)if(index[v]<0)dfs(v);
 const ok=Array.from({length:n},(_,v)=>comp[2*v]!==comp[2*v+1]).every(Boolean);
 const reach=Array.from({length:N},(_,s)=>{const seen=new Uint8Array(N),q=[s];seen[s]=1;for(let i=0;i<q.length;i++)for(const w of adj[q[i]])if(!seen[w]){seen[w]=1;q.push(w)}return seen});
 const forced=[];if(ok)for(let v=0;v<n;v++){if(reach[2*v][2*v+1])forced.push(2*v+1);else if(reach[2*v+1][2*v])forced.push(2*v)}
 return {ok,comp,reach,forced}
}
function close(A,ls){
 const p=empty();for(const f of A.forced)p[vOf(f)]=sOf(f);
 for(const x of ls){const R=A.reach[x];for(let l=0;l<2*n;l++)if(R[l]){const v=vOf(l),s=sOf(l);if(p[v]!==-1&&p[v]!==s)return null;p[v]=s}}
 return p
}
const init=analyze(),initialClauses=forbidden.size;
let extra=0,initialEntailed=0,globalTested=0,globalExisting=0;
if(init.ok){
 for(const R of rows)if(!close(init,R.map(l=>l^1)))initialEntailed++;
 for(let a=0;a<2*n;a++)for(let b=a;b<2*n;b++){
  if(a!==b&&vOf(a)===vOf(b))continue;
  const p=close(init,a===b?[a]:[a,b]);if(!p){globalExisting++;continue}
  globalTested++;
  let bad=false;for(const gr of G){globalQueries++;if(!feasible(gr,p)){bad=true;break}}
  if(bad){const before=forbidden.size;add(a,b);extra+=Number(forbidden.size>before)}
 }
}
const fin=analyze(),count=w=>rows.filter(r=>r.some(l=>w[vOf(l)]===sOf(l))).length;
let finalEntailed=0,Qword=null,Qsat=null;
if(fin.ok){for(const R of rows)if(!close(fin,R.map(l=>l^1)))finalEntailed++;
 Qword=Array.from({length:n},(_,v)=>Number(fin.comp[2*v+1]<fin.comp[2*v]));
 assert([...forbidden].every(c=>{const[a,b]=decode(c);return Qword[vOf(a)]!==sOf(a)||Qword[vOf(b)]!==sOf(b)}),"2SAT word");
 Qsat=count(Qword);
}
const allMaj=Array(n).fill(1),allMin=Array(n).fill(0);
return {n,m,seed,repairs,rows,colors,groupCount:k,maxConflictDegree:Math.max(...adjacency.map(x=>x.size)),local,matchingCalls,localQueries,globalQueries,globalTested,globalExisting,initialClauses,initialForced:init.forced.length,initialEntailed,extra,finalClauses:forbidden.size,finalForced:fin.forced.length,finalEntailed,initialQSat:init.ok,finalQSat:fin.ok,Qword,Qsat,Qunsat:Qsat===null?null:m-Qsat,majorityUnsat:m-count(allMaj),minorityUnsat:m-count(allMin)}
})();
result.rawRowsSha256=require('node:crypto').createHash('sha256').update(JSON.stringify(result.rows)).digest('hex');
console.log(JSON.stringify(result,null,2));
