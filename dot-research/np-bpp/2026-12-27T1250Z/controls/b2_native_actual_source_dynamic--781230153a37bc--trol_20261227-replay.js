const x=(function replay(){
const seed=20261228,n=120;let rng=seed>>>0;function rand(){rng^=(rng<<13);rng^=rng>>>17;rng^=(rng<<5);return rng>>>0}
function shuffle(a){for(let i=a.length-1;i>0;i--){let j=rand()%(i+1);[a[i],a[j]]=[a[j],a[i]]}return a}
function assert(c,m){if(!c)throw Error(m)}
let layers=Array.from({length:5},()=>shuffle(Array.from({length:n},(_,i)=>i))),negative=Array.from({length:n},()=>new Set(shuffle([0,1,2,3,4]).slice(0,2)));
const rows=[];for(let l=0;l<5;l++)for(let j=0;j<n;j+=3)rows.push(layers[l].slice(j,j+3).map(v=>[v,negative[v].has(l)?0:1]));
const m=rows.length,w0=Array(n).fill(1),pos=Array(n).fill(0),neg=Array(n).fill(0),uniq=new Set(),graph=Array.from({length:n},()=>new Set());
for(const row of rows){assert(new Set(row.map(x=>x[0])).size===3,"proper");uniq.add(JSON.stringify([...row].sort((a,b)=>a[0]-b[0])));for(const[v,b]of row){(b?pos:neg)[v]++;for(const[w]of row)if(w!==v)graph[v].add(w)}}
const connected=new Set([0]),tq=[0];for(let i=0;i<tq.length;i++)for(const v of graph[tq[i]])if(!connected.has(v)){connected.add(v);tq.push(v)}
assert(m===200&&pos.every(v=>v===3)&&neg.every(v=>v===2)&&uniq.size===m,"raw degree&sign");
const old=rows.map(row=>row.filter(([v,b])=>b===w0[v])),d=Array(n).fill(0);for(const r of old)if(r.length===1)d[r[0][0]]++;
const h0=old.filter(r=>r.length===0).length,a0=d.reduce((s,z)=>s+Math.max(0,z-1),0),oe=rows.map((r,i)=>r.map(([v,b])=>b===w0[v]?-(v+1):v+1)),oldHeadRows=old.flatMap((r,i)=>r.length<=1?[i]:[]),baseHeads=rows.map((r,i)=>r.filter(([v,b])=>b!==w0[v]).map(x=>x[0])),eff=Array(n).fill(0);for(const ri of oldHeadRows)for(const v of baseHeads[ri])eff[v]++;
assert(eff.every(x=>x<=2),"effective");
function collectDynamic(){
let clauses=[],slots0=Array.from({length:n},()=>[]),slots1=Array.from({length:n},()=>[]);
for(let r=0;r<m;r++)if(old[r].length>=2){
clauses.push(oe[r]);for(const [v]of old[r])if(d[v]!==0)clauses.push(oe[r].filter(l=>Math.abs(l)!==v+1));else slots0[v].push(r);
if(old[r].length===2){let v=baseHeads[r][0];slots1[v].push(r)}
}
for(let v=0;v<n;v++){let R=slots0[v];for(let i=0;i<R.length;i++)for(let j=i+1;j<R.length;j++)clauses.push([...oe[R[i]].filter(l=>Math.abs(l)!==v+1),...oe[R[j]].filter(l=>Math.abs(l)!==v+1)]);
R=slots1[v];for(let i=0;i<R.length;i++)for(let j=i+1;j<R.length;j++)clauses.push([...rows[R[i]],...rows[R[j]]].map(([w])=>-(w+1)));
}
return{clauses,slots1}
}
function collectDirect(){
let clauses=[],I=Array.from({length:n},()=>[[],[]]);
for(let r=0;r<m;r++){if(old[r].length!==0)clauses.push(oe[r]);for(let j=0;j<3;j++){let[v,b]=rows[r][j],phase=Number(b!==w0[v]);let event=oe[r].map((l,k)=>k===j?l:-l);I[v][phase].push(event)}}
function comb(a,k,cb,i=0,stack=[]){if(stack.length===k){cb(stack);return}for(let j=i;j<=a.length-(k-stack.length);j++){stack.push(a[j]);comb(a,k,cb,j+1,stack);stack.pop()}}
for(let v=0;v<n;v++)for(let p=0;p<2;p++){let cap=p?1:Math.max(d[v],1);comb(I[v][p],cap+1,r=>clauses.push(r.flat().map(x=>-x)))}
return clauses
}
function norm(clauses){let uniq=new Map();for(let c of clauses){let set=new Set(c);if([...set].some(l=>set.has(-l)))continue;let a=[...set].sort((u,v)=>u-v);uniq.set(a.join(","),a)}return [...uniq.values()]}
function compile(clauses){
clauses=norm(clauses);let H=[],K=[];for(let c of clauses){let p=c.filter(x=>x>0);if(p.length<=1)H.push({head:p.length?p[0]-1:-1,body:c.filter(x=>x<0).map(x=>-x-1)});else K.push(c)}
let watch=Array.from({length:n},()=>[]),base=[];for(let i=0;i<H.length;i++){base.push(H[i].body.length);for(const v of H[i].body)watch[v].push(i)}
function close(seeds){let count=base.slice(),s=new Uint8Array(n),todo=[];let fail=false;function add(v){if(v<0){fail=true;return}if(!s[v]){s[v]=1;todo.push(v)}}for(let v of seeds)add(v);for(let i=0;i<H.length;i++)if(!count[i])add(H[i].head);for(let j=0;!fail&&j<todo.length;j++)for(let i of watch[todo[j]])if(--count[i]===0)add(H[i].head);return fail?null:s}
function violation(s){for(const c of K)if(!c.some(l=>l>0?s[l-1]:!s[-l-1]))return c.filter(x=>x>0).map(x=>x-1);return null}
return{H,K,clauses:clauses.length,close,violation}
}
const {clauses:dynClauses,slots1}=collectDynamic(),dyn=compile(dynClauses),dir=compile(collectDirect());
function physical(s){let h=0,a=0,dr=Array(n).fill(0),bad=[];for(let r=0;r<m;r++){let R=oe[r].filter(l=>l>0?s[l-1]:!s[-l-1]);if(!R.length){h++;bad.push(r)}else if(R.length===1)dr[Math.abs(R[0])-1]++}a=dr.reduce((t,z)=>t+Math.max(0,z-1),0);let drop=d.reduce((t,z,i)=>t+(s[i]?Math.max(0,z-1):0),0);
return{h,a,drop,dr,bad,length:s.reduce((t,z)=>t+z,0),support:[...s].flatMap((z,i)=>z?[i]:[]),strict:h<h0||a<a0}}
function verify(s){let p=physical(s);assert(p.h<=h0&&p.a<=a0-p.drop,"physical monotone");assert(old.every((o,i)=>!o.length||!p.bad.includes(i)),"oldgood retained");for(let v=0;v<n;v++)assert(p.dr[v]<=(s[v]?1:Math.max(1,d[v])),"owner cap");return p}
function hall(s,stats){
let reserved=new Map();for(let v=0;v<n;v++)for(const r of slots1[v])if(rows[r].every(([w])=>s[w])){assert(!reserved.has(v),"reserve capacity");reserved.set(v,r)}
let rowAdj=Array.from({length:m},()=>[]),headAdj=Array.from({length:n},()=>[]),act=Array(m).fill(-1);
for(let r of oldHeadRows){let a=old[r].length?(s[old[r][0][0]]?old[r][0][0]:-1):(rows[r].find(([v])=>s[v])?.[0]??-1);act[r]=a;for(let v of baseHeads[r])if(!reserved.has(v)&&(a<0||s[v])){rowAdj[r].push(v);headAdj[v].push(r)}}
let seenR=new Set(),seenH=new Set(),best=null,def=0;
for(let r of oldHeadRows)if(!seenR.has(r)){let R=[r],H=[];seenR.add(r);for(let i=0;i<R.length;i++)for(let v of rowAdj[R[i]])if(!seenH.has(v)){seenH.add(v);H.push(v);for(let rr of headAdj[v])if(!seenR.has(rr)){seenR.add(rr);R.push(rr)}}
if(H.length>=R.length)continue;
def++;assert(H.length===R.length-1&&H.every(v=>headAdj[v].length===2),"deficiency tree");
let G=new Set(H),B=new Set(),U=new Set(),miss=0,b=R.filter(r=>old[r].length===0).length;
for(let rr of R)for(let v of baseHeads[rr])if(!rowAdj[rr].includes(v)){miss++;assert(!G.has(v),"omitted within Γ");if(reserved.has(v)){for(const[u]of rows[reserved.get(v)]){assert(s[u],"reservation trigger");U.add(u)}}else{assert(!s[v]&&act[rr]>=0&&s[act[rr]],"omission trigger");B.add(v);U.add(act[rr])}}
assert(miss===b+2&&B.size<=b+2&&U.size<=3*(b+2)&&[...U].every(v=>s[v])&&[...B].every(v=>!s[v]),"tree boundary");
let z={B:[...B].sort((a,b)=>a-b),U:[...U],b,rows:R.length,root:Math.min(...R)};
stats.hallWitnesses++;stats.maxTree=Math.max(stats.maxTree,z.rows);stats.maxB=Math.max(stats.maxB,z.B.length);stats.maxBadInTree=Math.max(stats.maxBadInTree,b);
if(!best||z.B.length<best.B.length||(z.B.length===best.B.length&&z.root<best.root))best=z
}
stats.maxDef=Math.max(stats.maxDef,def);if(best)return best;
let mr=Array(n).fill(-1);function aug(r,seen){for(let v of rowAdj[r])if(!seen.has(v)){seen.add(v);if(mr[v]<0||aug(mr[v],seen)){mr[v]=r;return true}}return false}
for(let r of oldHeadRows)assert(aug(r,new Set()),"backfill full joint SDR");
return null
}
const CAP=512,DEP=16;
function solve(form,root,useHall){let stats={nodes:0,maxDepth:0,hornConflict:0,clausesBranch:0,hallBranch:0,hallWitnesses:0,maxTree:0,maxB:0,maxBadInTree:0,maxDef:0,depthCapped:0,nodeCapped:0};
function dfs(seeds,depth){if(stats.nodes>=CAP){stats.nodeCapped++;return{status:"UNKNOWN"}}stats.nodes++;stats.maxDepth=Math.max(stats.maxDepth,depth);
let s=form.close(seeds);if(!s){stats.hornConflict++;return{status:"NO"}}let B=form.violation(s);if(B)stats.clausesBranch++;else if(useHall){let h=hall(s,stats);if(h){B=h.B;stats.hallBranch++}}
if(B===null||B===undefined){let p=verify(s);return{status:"FOUND",h:p.h,a:p.a,length:p.length,drop:p.drop,strict:p.strict,support:p.support}}
if(B.length===0)return{status:"NO"};let ambiguity=B.length>1;let nd=depth+Number(ambiguity);if(nd>DEP){stats.depthCapped++;return{status:"UNKNOWN"}}
let unk=false;for(let v of [...B].sort((a,b)=>a-b)){assert(!s[v],"new branch seed");let r=dfs([...seeds,v],nd);if(r.status==="FOUND")return r;if(r.status==="UNKNOWN")unk=true;if(stats.nodes>=CAP){if(!unk)unk=true;break}}
return{status:unk?"UNKNOWN":"NO"}
}
let z=dfs([root],0);return{root,...z,stats}
}
let dynamic=[],direct=[];
for(let root=0;root<n;root++)dynamic.push(solve(dyn,root,true));
for(let root=0;root<n;root++)direct.push(solve(dir,root,false));
assert(dynamic.every((z,i)=>!(z.status==="FOUND"&&direct[i].status==="NO")),"subset violated");
function summarize(z){let counts={FOUND:0,NO:0,UNKNOWN:0},strict=0,neutral=0,totNodes=0,maxNodes=0,maxDepth=0,sumHall=0,maxTree=0,maxB=0,maxBadInTree=0,maxDef=0,best=null;for(const r of z){counts[r.status]++;totNodes+=r.stats.nodes;maxNodes=Math.max(maxNodes,r.stats.nodes);maxDepth=Math.max(maxDepth,r.stats.maxDepth);sumHall+=r.stats.hallWitnesses;maxTree=Math.max(maxTree,r.stats.maxTree);maxB=Math.max(maxB,r.stats.maxB);maxBadInTree=Math.max(maxBadInTree,r.stats.maxBadInTree);maxDef=Math.max(maxDef,r.stats.maxDef);if(r.status==="FOUND"){r.strict?strict++:neutral++;if(!best||r.h<best.h||(r.h===best.h&&(r.a<best.a||r.a===best.a&&r.length<best.length)))best=r}}
return{counts,strict,neutral,totNodes,maxNodes,maxDepth,sumHall,maxTree,maxB,maxBadInTree,maxDef,best:best?{root:best.root,h:best.h,a:best.a,length:best.length,drop:best.drop,support:best.support,strict:best.strict}:null}}
return{summary:{seed,n,m,proper:true,distinctRows:uniq.size,connected:connected.size===n,occurrence:5,positive:3,negative:2,majority:"all1",initial:{h:h0,a:a0,oldTypes:[0,1,2,3].map(t=>old.filter(z=>z.length===t).length),owners:Array.from({length:4},(_,i)=>d.filter(v=>v===i).length),effMax:Math.max(...eff)},caps:{nodes:CAP,ambiguityDepth:DEP,roots:n,rounds:1},formula:{dynamic:{H:dyn.H.length,K:dyn.K.length,total:dyn.clauses},direct:{H:dir.H.length,K:dir.K.length,total:dir.clauses}},dynamic:summarize(dynamic),direct:summarize(direct),comparison:{bothFound:dynamic.filter((z,i)=>z.status==="FOUND"&&direct[i].status==="FOUND").length,directFoundDynamicNO:direct.filter((z,i)=>z.status==="FOUND"&&dynamic[i].status==="NO").length,directFoundDynamicUnknown:direct.filter((z,i)=>z.status==="FOUND"&&dynamic[i].status==="UNKNOWN").length,dynamicFoundDirectUnknown:dynamic.filter((z,i)=>z.status==="FOUND"&&direct[i].status==="UNKNOWN").length}},details:{dynamic,direct},raw:{rows,incumbent:w0,seed,layers:[[...layers[0]],...layers.slice(1)],negative:negative.map(z=>[...z].sort((a,b)=>a-b))}};
})();console.log(JSON.stringify(x,null,2));