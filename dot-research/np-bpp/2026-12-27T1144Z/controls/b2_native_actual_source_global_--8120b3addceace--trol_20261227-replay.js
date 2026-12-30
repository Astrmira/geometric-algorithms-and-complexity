const x=(function replay(){
const names=['a','p','q','b','s1','d','s2','dummy0','dummy1'];const [a,p,q,b,s1,d,s2]=[0,1,2,3,4,5,6];let rows=[[[a,1],[p,1],[q,1]],[[a,0],[b,1],[s1,1]],[[b,0],[d,1],[s2,1]],[[a,0],[b,0],[d,1]]];
let occ=Array(9).fill(0),positive=Array(9).fill(0);for(const row of rows)for(const[v,t]of row){occ[v]++;positive[v]+=t}
const firstfill=[];let padPrices={}, padOf={};
for(let v=0;v<9;v++)for(let j=occ[v];j<5;j++){let u=names.length;names.push(`f${u}`,`f${u+1}`);if(firstfill[v]===undefined)firstfill[v]=u;const id=rows.length;rows.push([[v,0],[u,0],[u+1,0]]);padOf[id]=v;padPrices[id]=((v===s1||v===s2)&&j===occ[v])?v:u}
const first=[firstfill[a],firstfill[7],firstfill[8]];
const ff=first.concat(Array.from({length:names.length-9},(_,i)=>i+9).filter(v=>!first.includes(v)));
for(let j=0;j<ff.length;j+=3)for(let mode=-1;mode<3;mode++)rows.push(ff.slice(j,j+3).map((v,i)=>[v,Number(i===mode)]));
const N=names.length,M=rows.length;
function assert(c,msg){if(!c)throw Error(msg)}
const adj=Array.from({length:N},()=>[]),degree=Array(N).fill(0),pdeg=Array(N).fill(0),rowSet=new Set(),weights=Array(M).fill(1);
for(let ri=0;ri<M;ri++){let row=rows[ri];assert(new Set(row.map(v=>v[0])).size===3,"proper");rowSet.add(JSON.stringify([...row].sort((x,y)=>x[0]-y[0])));
for(let i=0;i<3;i++){let[v,t]=row[i];degree[v]++;pdeg[v]+=t;for(let j=0;j<3;j++)if(i!==j)adj[v].push(row[j][0])}}
let seen=new Set([0]),queue=[0];for(let i=0;i<queue.length;i++)for(const w of adj[queue[i]])if(!seen.has(w)){seen.add(w);queue.push(w)}
assert(N===75&&M===125&&degree.every(x=>x===5)&&pdeg.every(x=>x<=2)&&rowSet.size===M&&seen.size===N,"raw check")
let c=Array(N).fill(0),charges=[]; c[a]--;charges.push({row:0,var:a,weight:-1});
for(let ri=3;ri<M;ri++){const v=ri===3?a:(padPrices[ri]??rows[ri].find(z=>z[1]===0)[0]);assert(rows[ri].some(z=>z[0]===v&&z[1]===0),"actual charge");c[v]++;charges.push({row:ri,var:v,weight:1})}
assert(c.every(x=>x>=0)&&c[a]===0&&c[b]===0&&c[d]===0&&c[s1]===1&&c[s2]===1,"unary")
const nodes=[],edges=[],offs={},serv=[],req=[];
function node(name,required){let i=nodes.length;nodes.push({name,required});if(required)req.push(i);return i}
function edge(u,v,name,kind,vv=null,row=null){let i=edges.length;edges.push({id:i,u,v,name,kind,vv,row});return i}
const V=[a,b,d,s1,s2],L={},R={};
for(const v of V){R[v]=node(`R_${names[v]}`,true);if(v===a||v===b){L[v]=node(`L_${names[v]}`,true);offs[v]=edge(L[v],R[v],`OFF_${names[v]}`,'off',v);edge(R[v],node(`idle_${names[v]}`,false),`idle_${names[v]}`,'idle',v)}else{offs[v]=edge(R[v],node(`offleaf_${names[v]}`,false),`OFF_${names[v]}`,'off',v);edge(R[v],node(`start_${names[v]}`,false),`active_${names[v]}`,'active',v)}}
for(const [v,w,r]of [[a,b,1],[a,s1,1],[b,d,2],[b,s2,2]])serv.push(edge(L[v],R[w],`${names[v]}->${names[w]}`,'service',v,r))
const E=edges.length;assert(E===14,"edge count")
function bits(mask){let x=Array(N).fill(0);for(const v of V)x[v]=1-((mask>>offs[v])&1);return x}
function bads(x){return rows.flatMap((r,i)=>r.some(([v,t])=>x[v]===t)?[]:[i])}
function ids(mask){return edges.filter(e=>mask>>e.id&1).map(e=>e.id)}
function nameset(x){return V.filter(v=>x[v]).map(v=>names[v])}
const matchings=[];let matchingLeaves=0;
for(let mask=0;mask<1<<E;mask++){let used=0,ok=true;for(const e of edges)if(mask>>e.id&1){let z=(1<<e.u)|(1<<e.v);if(used&z){ok=false;break}used|=z}if(!ok)continue;matchingLeaves++;if(!req.every(v=>used>>v&1))continue;let x=bits(mask),bad=bads(x),Q=x.reduce((t,y,i)=>t+y*c[i],0);matchings.push({mask,x,bad,Q})}
assert(matchings.some(m=>m.Q===0),"old min");
const M0=matchings.find(m=>V.every(v=>m.x[v]===0));assert(M0,"M0")
const M1=matchings.filter(m=>m.x[a]).sort((m,t)=>m.Q-t.Q||m.mask-t.mask)[0];assert(M1.Q===0&&JSON.stringify(nameset(M1.x))===JSON.stringify(['a','b','d'])&&M1.bad.length===0,"M1")
function component(m){const D=M0.mask^m.mask;let parent=nodes.map((_,i)=>i);const find=i=>parent[i]===i?i:(parent[i]=find(parent[i]));for(const e of edges)if(D>>e.id&1)parent[find(e.u)]=find(e.v);let cc=new Map();for(const e of edges)if(D>>e.id&1){let i=find(e.u);if(!cc.has(i))cc.set(i,0);cc.set(i,cc.get(i)|(1<<e.id))}let cs=[...cc.values()].sort((x,y)=>x-y),lm={};for(const v of V)if(D>>offs[v]&1)lm[v]=cs.findIndex(h=>h>>offs[v]&1);
return{D,cs,lm}}
function robust(m,verify=true){const{D,cs,lm}=component(m);let all=matchings.filter(t=>((t.mask^M0.mask)&~D)===0);let recomb=[M0.mask];for(const h of cs)recomb=recomb.concat(recomb.map(z=>z^h));assert(JSON.stringify([...recomb].sort((a,b)=>a-b))===JSON.stringify(all.map(z=>z.mask).sort((a,b)=>a-b)),"recomb");let lost=new Set();for(const t of all)for(const ri of t.bad)if(!M0.bad.includes(ri))lost.add(ri);
let byRule=[];for(let ri=0;ri<M;ri++){if(M0.bad.includes(ri))continue;const r=rows[ri],P=[],Q=[];let unchanged=false;for(const[v,t]of r){if(M0.x[v]===t){if(m.x[v]===t)unchanged=true;else P.push(lm[v])}else if(m.x[v]===t)Q.push(lm[v])}if(!unchanged&&!P.some(i=>Q.includes(i)))byRule.push(ri)}
assert(JSON.stringify([...lost].sort((x,y)=>x-y))===JSON.stringify(byRule),"component row rule");let repairs=M0.bad.filter(ri=>!m.bad.includes(ri));return{D,cs:cs.map(ids),lm,combs:all.length,lost:byRule,repairs,score:byRule.length-repairs.length}}
const rob=robust(M1), badEvents=Array.from({length:M},(_,ri)=>matchings.filter(m=>m.bad.includes(ri)));
assert(rob.score===-1&&rob.cs.length===1&&rob.combs===2,"robust positive");
let oldGoodBad=badEvents.flatMap((z,i)=>i!==0&&z.length?[i]:[]);assert(JSON.stringify(oldGoodBad)==='[3]',"only row3");
const w=serv.find(i=>edges[i].name==='b->s2'),reward=offs[a];
assert(badEvents[3].every(m=>m.mask>>w&1),"event forced");
const forced=edges.filter(e=>!(rob.D>>e.id&1)&&badEvents[3].every(m=>(m.mask^M0.mask)>>e.id&1)).map(e=>e.id);
const dist=Math.min(...badEvents[3].map(m=>ids((m.mask^M0.mask)&~rob.D).length));
let inequalities=0, strictGaps=0;
for(const m of matchings){const price=((m.mask^M0.mask)>>w&1),credit=((m.mask^M0.mask)>>reward&1);for(let i=0;i<M;i++){if(i===0){assert(credit<=1&&(!m.bad.includes(i)||credit===0),"credit");inequalities++}else{assert((i===3?price:0)>=Number(m.bad.includes(i)),"good price");inequalities++}}
m.U=price-credit;assert(m.bad.length-1<=m.U,"global bound");strictGaps+=m.bad.length-1<m.U}
const opt=Math.min(...matchings.map(m=>m.U)),Uopts=matchings.filter(m=>m.U===opt);assert(opt===-1&&Uopts.every(m=>m.bad.length===0),"upper solve");
const enlarged=matchings.filter(m=>V.every(v=>m.x[v]));assert(enlarged.length===4&&enlarged.every(m=>m.bad.length===0),"fixed enlarged target");
let K=M0.mask;for(const m of enlarged)K|=m.mask;let parent=nodes.map((_,i)=>i);const find=i=>parent[i]===i?i:(parent[i]=find(parent[i]));for(const e of edges)if(K>>e.id&1)parent[find(e.u)]=find(e.v);let blocks=new Map();for(const e of edges)if(K>>e.id&1){let j=find(e.u);if(!blocks.has(j))blocks.set(j,[]);blocks.get(j).push(e.id)}let rowsTarget=enlarged.map(m=>({selectedServices:serv.filter(i=>m.mask>>i&1).map(i=>edges[i].name),...robust(m)}));
assert(rowsTarget.filter(x=>x.score===-1).length===2&&rowsTarget.filter(x=>x.score===0).length===2,"fixed target scores");
let globalCheck=0,globalRecombinations=0;for(const m of matchings){globalRecombinations+=robust(m).combs;globalCheck++}
return{summary:{N,M,proper:true,connected:true,distinctRows:rowSet.size,degree:5,positiveDegreeHistogram:Array.from({length:3},(_,i)=>pdeg.filter(v=>v===i).length),oldBad:M0.bad,graph:{nodes:nodes.length,edges:E,required:req.length,matchingLeaves,requiredMatchings:matchings.length},priorUnary:V.map(v=>[names[v],c[v]]),priorOpt:Math.min(...matchings.map(m=>m.Q)),M0:{mask:M0.mask,edges:ids(M0.mask)},M1:{mask:M1.mask,edges:ids(M1.mask),support:nameset(M1.x),Q:M1.Q,bad:M1.bad,rob},actualRefgoodBadEvents:oldGoodBad.map(i=>({row:i,count:badEvents[i].length})),forcedOutsideEvents:forced.map(i=>[i,edges[i].name,Number(M0.mask>>i&1)]),outsideDistance:dist,priceEdge:w,rewardEdge:reward,allActualRowPriceInequalities:inequalities,strictUpperGaps:strictGaps,opt,Uopts:Uopts.map(m=>({support:nameset(m.x),selectedServices:serv.filter(i=>m.mask>>i&1).map(i=>edges[i].name),bad:m.bad})),allTargetsRobustChecks:globalCheck,totalRecombinationChecks:globalRecombinations,enlargedTarget:{support:V.map(v=>names[v]),blocks:[...blocks.values()],realizations:rowsTarget}},raw:{variables:names,rows,charges,graph:{nodes,edges,off:offs,required:req},fixedOff:names.map((_,i)=>i).filter(v=>!V.includes(v)),referenceMask:M0.mask,candidateMask:M1.mask,enlargedTarget:V}};
})(); console.log(JSON.stringify(x,null,2));