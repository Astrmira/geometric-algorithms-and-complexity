const x=(function replay(){
const L=13;let names=[],rows=[],branches=[];
function v(name){let id=names.length;names.push(name);return id}
function add(row){rows.push(row)}
for(let i=0;i<3;i++){
let r=Array.from({length:L+1},(_,j)=>v(`r${i}_${j}`)),guards=[];
for(let j=0;j<L;j++){let z=v(`z${i}_${j}`),u=v(`u${i}_${j}`),w=v(`v${i}_${j}`);guards.push([z,u,w]);add([[r[j],0],[r[j+1],1],[z,1]]);for(let p=0;p<2;p++)for(let q=0;q<2;q++)add([[z,0],[u,p],[w,q]])}
add([[r[L-1],0],[r[L],0],[r[1],1]]);branches.push({r,guards})}
const badId=rows.length;add(branches.map(b=>[b.r[0],1]));
const n0=names.length, m0=rows.length;let pos=Array(n0).fill(0),neg=Array(n0).fill(0);
for(const row of rows)for(const [x,b]of row)(b?pos:neg)[x]++;
function assert(c,s){if(!c)throw Error(s)}
for(let x=0;x<n0;x++){if(pos[x]+neg[x]===5)continue;assert(pos[x]<=2&&neg[x]<=3,"balance feasible");
for(let b of [1,0])for(let k=(b?pos:neg)[x];k<(b?2:3);k++){let u=v(`f${names.length}`),w=v(`f${names.length}`);add([[x,b],[u,0],[w,0]])}}
let filler=names.length-n0;assert(filler%3===0,"padding divisibility");
for(let f=n0;f<names.length;f+=3)for(const p of [[0,1],[1,2],[0],[2]])add([0,1,2].map(j=>[f+j,Number(p.includes(j))]));
const N=names.length,M=rows.length;pos=Array(N).fill(0);neg=Array(N).fill(0);let inc=Array.from({length:N},()=>[]),rowSet=new Set();const rawAdj=Array.from({length:N},()=>new Set());
for(let i=0;i<M;i++){const row=rows[i];assert(new Set(row.map(x=>x[0])).size===3,"proper");rowSet.add(JSON.stringify([...row].sort((a,b)=>a[0]-b[0])));for(const[x,b]of row){(b?pos:neg)[x]++;inc[x].push(i);for(const[y]of row)if(y!==x)rawAdj[x].add(y)}}
let connected=new Set([0]),todo=[0];for(let i=0;i<todo.length;i++)for(const w of rawAdj[todo[i]])if(!connected.has(w)){connected.add(w);todo.push(w)}
assert(N===42*L+9&&M===70*L+15&&rowSet.size===M&&connected.size===N&&pos.every((p,i)=>p+neg[i]===5&&p<=2),"physical source");
function evalrow(r,x){return rows[r].filter(([v,b])=>x[v]===b)}
const x0=Array(N).fill(0);
const old=rows.map((_,r)=>evalrow(r,x0));
assert(old.filter(x=>x.length===0).length===1&&old[badId].length===0,"h1");
const blockers=new Map();
for(let ri=0;ri<M;ri++){const row=rows[ri];for(const[v,b]of row)if(b===0){const peers=row.filter(([w])=>w!==v).sort((a,z)=>a[0]-z[0]);const key=`${v},${peers[0][0]},${peers[1][0]}`;if(!blockers.has(key))blockers.set(key,{v,patterns:0,rows:[]});let g=blockers.get(key);g.patterns|=1<<(2*peers[0][1]+peers[1][1]);g.rows.push(ri)}}
const pinProof=[...blockers.values()].filter(g=>g.patterns===15),forced=new Set(pinProof.map(g=>g.v));
assert(forced.size===3*L&&branches.every(b=>b.guards.every(([z])=>forced.has(z))),"raw zero pins");
function maxmatch(active,word,avoid=new Set(),fixed=new Map()){
let owner=Array(N).fill(-1),mr=new Map(fixed);for(const [r,v]of fixed){if(owner[v]>=0)throw Error("fixed match conflict");owner[v]=r}
let frozen=new Set(fixed.keys());let candidates=new Map();for(const ri of active)candidates.set(ri,rows[ri].filter(([v,b])=>word[v]!==b&&!avoid.has(v)).map(x=>x[0]).sort((a,b)=>a-b));
function aug(ri,seen){for(const v of candidates.get(ri)||[]){if(seen.has(v))continue;seen.add(v);let rt=owner[v];if(rt<0||(!frozen.has(rt)&&aug(rt,seen))){mr.set(ri,v);owner[v]=ri;return true}}return false}
let matched=0;for(const ri of active)if(aug(ri,new Set()))matched++;
return{map:mr,matched}
}
const active0=old.flatMap((z,i)=>z.length<=1?[i]:[]),mInit=maxmatch(active0,x0,forced);
assert(mInit.matched===active0.length,"restricted SDR")
const G=Array.from({length:N},()=>[]);let arcs=[];
for(let r=0;r<M;r++)if(old[r].length===1){let u=old[r][0][0],w=mInit.map.get(r);let e=arcs.length;arcs.push([u,w,r]);G[u].push([w,e]);G[w].push([u,e])}
let comp=[],vis=new Set(),maxDegree=0;for(let v=0;v<N;v++){maxDegree=Math.max(maxDegree,G[v].length);if(!vis.has(v)){let vs=[v];vis.add(v);for(let i=0;i<vs.length;i++)for(const[w]of G[vs[i]])if(!vis.has(w)){vis.add(w);vs.push(w)}comp.push(vs)}}
assert(maxDegree<=2,"graph all paths/cycles")
const paths=new Map();
let walkCount=0;
for(let start=0;start<N;start++){
let visited=new Set([start]),lst=[start];
function dfs(u){walkCount++;let k=[...lst].sort((a,b)=>a-b).join(",");if(!paths.has(k))paths.set(k,[...lst]);for(const[w,e]of G[u])if(!visited.has(w)){visited.add(w);lst.push(w);dfs(w);lst.pop();visited.delete(w)}}
dfs(start)}
let capBest=0,maxGain=-Infinity,positive=[],physicalChecks=0,best=null;
for(const C of paths.values()){
let S=new Set(C),x=x0.map((_,i)=>Number(S.has(i)));let bad=[];for(let ri=0;ri<M;ri++){if(evalrow(ri,x).length===0)bad.push(ri);physicalChecks++}
let g=1-bad.length;maxGain=Math.max(maxGain,g);if(C.length<=12)capBest=Math.max(capBest,g);
if(g>0){let R=new Set(C.flatMap(v=>inc[v]));let fixed=new Map([...mInit.map].filter(([ri])=>!R.has(ri)));let newActive=[...R].filter(ri=>evalrow(ri,x).length<=1);const rec=maxmatch(newActive,x,new Set(),fixed);let full=rec.map;let nowActive=rows.flatMap((_,ri)=>evalrow(ri,x).length<=1?[ri]:[]);
assert(rec.matched===newActive.length&&full.size===nowActive.length&&new Set([...full.values()]).size===nowActive.length&&nowActive.every(ri=>rows[ri].some(([v,b])=>full.get(ri)===v&&x[v]!==b)),"full local SDR");
positive.push({support:[...C].sort((a,b)=>a-b),length:C.length,g,bad,touched:R.size,localNewActive:newActive.length,full:new Map(full).size,fixedOutside:fixed.size,newLocal:[...full].filter(([ri])=>R.has(ri))});
}
}
assert(positive.length===3&&positive.every(z=>z.length===L+1&&z.g===1&&z.bad.length===0)&&capBest===0,"long strict gain");
return {summary:{L,N,M,core:{n0,m0,badId},physical:{proper:true,distinctRows:rowSet.size,degree5:true,connected:true,positiveDegreeHistogram:[0,1,2].map(i=>pos.filter(z=>z===i).length)},forcedZeroCount:forced.size,pins:pinProof,initialActive:active0.length,initialSDR:mInit.matched,graph:{arcs:arcs.length,components:comp.length,maxDegree,compSizeHistogram:Object.fromEntries([...new Set(comp.map(c=>c.length))].map(k=>[k,comp.filter(c=>c.length===k).length]))},pathWalkCount:walkCount,distinctSupports:paths.size,physicalChecks,cap12BestGain:capBest,maxGain,positive},raw:{variables:names,rows,forcedZeroProof:pinProof,initialMatching:[...mInit.map],ownerHeadArcs:arcs}};
})(); console.log(JSON.stringify(x,null,2));