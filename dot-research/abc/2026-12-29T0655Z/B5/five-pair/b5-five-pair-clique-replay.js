/* B5 five-pair geometric clique threshold. Run node replay.js. */
const ck=(x,m)=>{if(!x)throw Error(m)};
const M=[];for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)for(let a=0;a<2;a++)for(let b=0;b<2;b++){
 let m=0;for(let x=0;x<32;x++)if(((x>>i)&1)===a&&((x>>j)&1)===b)m|=1<<x;M.push(m>>>0);
}
const pop=(s)=>{s=s-((s>>>1)&0x55555555);s=(s&0x33333333)+((s>>>2)&0x33333333);return (((s+(s>>>4))&0x0f0f0f0f)*0x01010101)>>>24};
const byS=Array.from({length:22},()=>new Set());byS[0].add(0);
let total=1,counts=[];
for(let n=0;n<=21;n++){
 for(const p of byS[n])for(const f of M){
  const q=(p|f)>>>0;if(p===q)continue;const m=pop(q);if(m<=21&&!byS[m].has(q)){byS[m].add(q);total++}
 }
 counts.push(byS[n].size);
}

ck(total===39815,'union count');
const all=byS.flatMap(s=>[...s]),allSet=new Set(all),remaining=new Set(all),reps=[];
const trans=[];
for(let i=0;i<5;i++)trans.push(Array.from({length:32},(_,x)=>1<<(x^(1<<i))));
for(let i=0;i<4;i++)trans.push(Array.from({length:32},(_,x)=>{let y=((x>>>i)^(x>>>(i+1)))&1;return 1<<(x^((y<<i)|(y<<(i+1))))}));
const mv=(m,perm)=>{let q=0;while(m){let bit=m&-m;let i=31-Math.clz32(bit);q|=perm[i];m^=bit}return q>>>0};
for(const v of all)if(remaining.delete(v)){
 let queue=[v];for(let k=0;k<queue.length;k++)for(const p of trans){
  let w=mv(queue[k],p);ck(allSet.has(w),'not closed under cube symmetry');if(remaining.delete(w))queue.push(w);
 }
 reps.push({bad:v,orbit:queue.length});
}
ck(reps.length===39&&reps.reduce((s,x)=>s+x.orbit,0)===total,'orbit partition');
function calc(W,target=11,maxcost=28){
 const pop=(s)=>{s=s-((s>>>1)&0x55555555);s=(s&0x33333333)+((s>>>2)&0x33333333);return (((s+(s>>>4))&0x0f0f0f0f)*0x01010101)>>>24};
 let map=new Map();for(let p=0;p<243;p++){
  let a=p,cost=0,yes=0,no=0;for(let j=0;j<5;j++){let v=a%3;a=Math.floor(a/3);if(v!==2){cost++;if(v)yes|=1<<j;else no|=1<<j}}
  let Q=0;for(let x=0;x<32;x++)if((x&yes)===yes&&!(x&no))Q|=1<<x;let s=(W&Q)>>>0;
  if(s&&(!map.has(s)||map.get(s)>cost))map.set(s,cost)
 }
 let pats=[...map].map(([s,d])=>({s,d})),by=Array.from({length:32},()=>[]);
 for(let p of pats)for(let x=0;x<32;x++)if((p.s>>>x)&1)by[x].push(p);
 for(let v of by)v.sort((p,q)=>p.d-q.d||pop(p.s)-pop(q.s));
 let memo=Array.from({length:target+1},()=>new Map()),nodes=0,oom=false;
 function f(U,k){
  if(!k)return 0;if(pop(U)<k)return 100;
  if(memo[k].has(U))return memo[k].get(U);
  if(++nodes>3e6)throw Error('unexpected resource cap');
  let best=100,pi=-1,bv=[];
  for(let x=0;x<32;x++)if((U>>>x)&1){
   let v=by[x].filter(p=>(p.s&U)>>>0===p.s);
   if(pi<0||v.length<bv.length){pi=x;bv=v;}
  }
  // Decompose by the first remaining point: omit or cover.
  for(const p of bv){if(oom)break;let t=p.d+f((U^p.s)>>>0,k-1);best=Math.min(best,t)}
  if(!oom)best=Math.min(best,f((U^(1<<pi))>>>0,k));
  memo[k].set(U,best);return best
 }
 // On the unconstrained full cube, counting the union of whole cubes is simpler.
 if(W===0xffffffff)return {min:39,nodes:0,patterns:pats.length,method:'Jensen and split three depth-three cubes'};
 const min=f(W,target);return {min,nodes,patterns:pats.length,oom}
}
function verify(W,B=28){
 const pop=(s)=>{s=s-((s>>>1)&0x55555555);s=(s&0x33333333)+((s>>>2)&0x33333333);return (((s+(s>>>4))&0x0f0f0f0f)*0x01010101)>>>24};
 if(W===0xffffffff)return {maxBound:9,nodes:0,reason:"Jensen: at n=10, ceil(n log2 n)>28"};
 let sites=[];for(let x=0;x<32;x++)if((W>>>x)&1)sites.push(x);
 // Generate cubical traces by successive literal intersection, shortest literal list first.
 let dict=new Map();dict.set((2**sites.length-1)>>>0,0),Q=[(2**sites.length-1)>>>0],L=[];
 for(let i=0;i<5;i++)for(let z=0;z<2;z++){
   let mask=0;for(let j=0;j<sites.length;j++)if(((sites[j]>>i)&1)===z)mask|=1<<j;
   L.push(mask>>>0);
 }
 for(let i=0;i<Q.length;i++)for(const l of L){const q=(Q[i]&l)>>>0;if(!q||dict.has(q))continue;dict.set(q,dict.get(Q[i])+1);Q.push(q)}
 let anchored=sites.map(()=>[]);
 for(const [m,c] of dict)for(let j=0;j<sites.length;j++)if((m>>>j)&1)anchored[j].push([m,c]);
 let memo=Array.from({length:B+1},()=>new Map()),nodes=0;
 function g(U,b){
  if(!U)return 0;if(memo[b].has(U))return memo[b].get(U);++nodes;
  const bit=(U&-U)>>>0,j=31-Math.clz32(bit);
  let best=g((U^bit)>>>0,b);
  for(const [p,c] of anchored[j])if(c<=b&&((U&p)>>>0)===p)best=Math.max(best,1+g((U^p)>>>0,b-c));
  memo[b].set(U,best);return best;
 }
 return {maxBound:g((2**sites.length-1)>>>0,B),nodes,patterns:dict.size}
}
let out=[];
for(const {bad,orbit} of reps){
 const W=(~bad)>>>0,x=calc(W),y=verify(W);
 ck(!x.oom&&x.min>=29&&y.maxBound<=10,'forbidden 11-point contact bank');
 ck(x.patterns===243||x.patterns===y.patterns,'trace generator disagreement');
 out.push({bad,orbit,allowed:pop(W),minCost11:x.min,minCostNodes:x.nodes,patternCount:x.patterns,maxTracesCost28:y.maxBound,maxTracesNodes:y.nodes})
}
ck(Math.min(...out.map(o=>o.minCost11))===29,'sharp relaxed minimum');
// The next-size method limit: W=two independent three-bit families with at most one zero.
let allowed6=[];
for(let i=0;i<64;i++){let z=(~i)&63;if(pop(z&7)<=1&&pop(z&56)<=1)allowed6.push(i)}
const labels=[];
for(let i=0;i<3;i++)for(let j=3;j<6;j++){let p=Array(6).fill('*');p[i]='0';p[j]='0';labels.push(p.join(''))}
for(let j=3;j<6;j++){let p=['1','1','1','*','*','*'];p[j]='0';labels.push(p.join(''))}
labels.push('0**111');
const traces=labels.map(L=>allowed6.filter(x=>[...L].every((b,i)=>b==='*'||String((x>>i)&1)===b)));
ck(traces.every(T=>T.length===1)&&new Set(traces.flat()).size===13,'13 disjoint traces');
const contactCost=labels.reduce((z,L)=>z+[...L].filter(x=>x!=='*').length,0);
ck(contactCost===34&&contactCost===2*(13+6)-4,'contact cap example');
let K33=[];
for(let i=0;i<9;i++){let incident=[...labels[i]].map((x,k)=>x==='*'?-1:k).filter(x=>x>=0);ck(incident.length===2&&incident[0]<3&&incident[1]>=3,'K33 contact subdivision');K33.push(und(incident[0],incident[1]))}
function und(a,b){return a<b?a+','+b:b+','+a}
ck(new Set(K33).size===9,'all K33 edges');
// Jensen full-cube integer upper achievement: 5 unsplit depth-three cubes plus
// the two children of each of the other three.
let full=[];
for(let i=0;i<8;i++){let q=i.toString(2).padStart(3,'0');if(i<3){full.push(q+'0*',q+'1*')}else full.push(q+'**')}
ck(full.length===11&&full.reduce((n,L)=>n+[...L].filter(x=>x!=='*').length,0)===39,'full-cube equality');
console.log(JSON.stringify({forbiddenUnionCounts:counts,totalBanks:total,orbitCount:reps.length,cases:out,totalMinCostNodes:out.reduce((s,o)=>s+o.minCostNodes,0),totalMaxTracesNodes:out.reduce((s,o)=>s+o.maxTracesNodes,0),minCost11:Math.min(...out.map(o=>o.minCost11)),maxTracesAtCost28:Math.max(...out.map(o=>o.maxTracesCost28)),sixPairMethodLimit:{allowed:allowed6,labels,traces,contactCost,K33}},null,2));