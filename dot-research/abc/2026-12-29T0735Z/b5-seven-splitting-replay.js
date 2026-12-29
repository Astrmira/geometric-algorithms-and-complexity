/* B5: planar contracted K15 sign inventory that becomes nonplane on pole splitting. */
const WIT={"W":"ecc0a000a00000008880800080000000","words":["***1*00","****0*0","***0**0","**0***0","**11110","*0***0*","*1***01","*0**0**","*1**0*1","0**0***","1**0**1","0*0****","1*0***1","*0**11*","0*11***"],"E":[[0,18],[0,20],[0,21],[1,19],[1,21],[2,18],[2,21],[3,17],[3,21],[4,17],[4,18],[4,19],[4,20],[4,21],[5,16],[5,20],[6,16],[6,20],[6,21],[7,16],[7,19],[8,16],[8,19],[8,21],[9,15],[9,18],[10,15],[10,18],[10,21],[11,15],[11,17],[12,15],[12,17],[12,21],[13,16],[13,19],[13,20],[14,15],[14,17],[14,18]],"faces":[[18,4,20,0],[21,0,20,6],[21,1,19,4],[18,0,21,2],[21,10,18,2],[21,4,17,3],[20,4,19,13],[20,5,16,6],[13,16,5,20],[16,13,19,7],[16,7,19,8],[8,19,1,21],[8,21,6,16],[18,14,17,4],[18,10,15,9],[14,18,9,15],[15,11,17,14],[15,12,17,11],[12,15,10,21],[12,21,3,17]]};
const forbidden=[[4,5],[3,5],[2,5],[1,6],[3,4],[2,4],[2,3],[0,6],[0,5],[0,4],[1,3],[1,2],[0,1]];
const branches=[138412033,67108880,268698880,33554496,1677832,25305250];
const ck=(x,m)=>{if(!x)throw Error(m)},und=(a,b)=>a<b?a+','+b:b+','+a;
let mask=0n,points=[];
for(let x=0;x<128;x++)if(forbidden.every(([a,b])=>((x>>a)&1)||((x>>b)&1))){mask|=1n<<BigInt(x);points.push(x)}
ck(mask===BigInt('0x'+WIT.W)&&points.length===16,'sign bank');
const traces=WIT.words.map(L=>points.filter(x=>[...L].every((b,i)=>b==='*'||Number(b)===((x>>i)&1))));
ck(traces.every(T=>T.length>0)&&new Set(traces.flat()).size===traces.flat().length,'old traces pairwise disjoint');
let core=new Set(WIT.E.map(([a,b])=>und(a,b))),orient=new Set();
const derived=[];
for(let i=0;i<15;i++)for(let j=0;j<7;j++)if(WIT.words[i][j]!=='*')derived.push([i,15+j]);
ck(core.size===40&&derived.length===40&&derived.every(([a,b])=>core.has(und(a,b))),'contact graph');
for(const f of WIT.faces)for(let i=0;i<f.length;i++){let a=f[i],b=f[(i+1)%f.length],key=a+','+b;ck(f.length===4&&core.has(und(a,b))&&!orient.has(key),'face incidence');orient.add(key)}
ck(orient.size===2*core.size&&22-core.size+WIT.faces.length===2,'Euler sphere');
for(let v=0;v<22;v++){
 let R=new Map();for(const f of WIT.faces)for(let i=0;i<f.length;i++)if(f[i]===v){let a=f[(i+3)%4],b=f[(i+1)%4];ck(!R.has(a),'repeated vertex corner');R.set(a,b)}
 ck(R.size===WIT.E.filter(e=>e.includes(v)).length,'full vertex link');let start=R.keys().next().value,x=start,n=0;do{ck(R.has(x)&&n<R.size,'broken vertex link');x=R.get(x);n++}while(x!==start);ck(n===R.size,'vertex link connected')
}
const N=29,E=Array(N).fill(0),edges=[],matching=[];
function add(a,b,match=false){E[a]|=1<<b;E[b]|=1<<a;(match?matching:edges).push([a,b])}
for(let j=0;j<7;j++)add(15+2*j,16+2*j,true);
for(let i=0;i<15;i++)for(let j=0;j<7;j++)if(WIT.words[i][j]!=='*')add(i,15+2*j+Number(WIT.words[i][j]));
let used=0;for(let b of branches){ck(b>0&&!(used&b)&&b<(1<<29),'branch disjoint');used|=b;let R=b&-b,old;
 do{old=R;for(let i=0;i<N;i++)if(R&(1<<i))R|=E[i]&b}while(R!==old);ck(R===b,'branch connected')}
for(let i=0;i<3;i++)for(let j=3;j<6;j++){let yes=false;for(let k=0;k<N;k++)if((branches[i]&(1<<k))&&(E[k]&branches[j]))yes=true;ck(yes,'K33 cross edge')}
const cmp=p=>p<15?p+29:p<29?15+((p-15)^1):p-29;
// All zeros-zeros forbidden face comparisons, with pole label a indicating negative when bit=a.
let hidden=forbidden.map(([a,b])=>[15+2*a+1,15+2*b+1]);
let G=Array.from({length:44},()=>[]);for(let [a,b] of edges.concat(hidden)){G[a].push(cmp(b));G[b].push(cmp(a))}
let projected=0,self=0;
for(let i=0;i<15;i++){let seen=new Set([i]),Q=[i];for(let k=0;k<Q.length;k++)for(let v of G[Q[k]])if(!seen.has(v)){seen.add(v);Q.push(v)}
 for(let j=0;j<15;j++)if(seen.has(29+j)){if(i===j)self++;else projected++}}
ck(projected===210&&self===0,'exact signed projection');
console.log(JSON.stringify({allowed:points,traces,old:15,pairs:7,contracted:{vertices:22,edges:40,faces:WIT.faces.length},split:{vertices:29,edges:edges.length+matching.length,branches,kind:'K33'},hiddenWires:hidden,projectedOrdered:projected,self},null,2));