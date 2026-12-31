// Exact integer-geometry controls for fixed adjacent-strip parallel-line DP.
let seed=781123, assertions=0;
function rand(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
function ck(v,msg){assertions++;if(!v)throw Error(msg)}
const stats={banks:0,forced:0,forbidden:0,signed:0,fullMasks:0,planeMasks:0,navigableMasks:0,states:0,summaryChecks:0,scheduleChecks:0,deadlock:0,ties:0,multiStripHorizon:0};
function makeStock(k, lens, big){
 let P=[], lines=[], x=0;
 for(let i=0;i<k;i++){if(i)x+=1+rand(big?9:3);let heights=[];while(heights.length<lens[i]){let y=rand(15)-7;if(!heights.includes(y))heights.push(y)}
 heights.sort((a,b)=>a-b);lines.push(heights.map((y,j)=>{let p={x,y,i,j,id:P.length};P.push(p);return p.id}))}
 return {P,lines,k,lens}
}
function dist(a,b){return (a.x-b.x)**2+(a.y-b.y)**2}
function summary(stock,u,v){
 let a=stock.P[u],b=stock.P[v], out=Array(2*stock.k).fill(0), tie=false;
 for(let l=0;l<stock.k;l++){
  let T=stock.lines[l], gain=T.map(t=>dist(b,stock.P[t])<dist(a,stock.P[t]));
  if(T.some(t=>t!==u&&dist(b,stock.P[t])===dist(a,stock.P[t])))tie=true;
  let offset=l===a.i?0:2+2*(l-(l>a.i?1:0));
  if(l===a.i){out[0]=a.j>0&&gain[a.j-1]?1:0;out[1]=a.j<T.length-1&&gain[a.j+1]?1:0}
  else {
    let p=0,s=0;while(p<T.length&&gain[p])p++;while(s<T.length&&gain[T.length-1-s])s++;
    ck(gain.every((g,j)=>g===(j<p||j>=T.length-s)),"affine-half-ray");
    out[offset]=p;out[offset+1]=s;
  }
 }
 return {out,tie}
}
function merge(A,B){return A.map((x,i)=>Math.max(x,B[i]))}
function valid(st,u,E){
 let a=st.P[u];
 if((a.j>0&&!E[0])||(a.j+1<st.lens[a.i]&&!E[1]))return false;
 for(let l=0;l<st.k;l++)if(l!==a.i){let idx=2+2*(l-(l>a.i?1:0));if(E[idx]+E[idx+1]<st.lens[l])return false}
 return true
}
function makeEdges(st,signed){
 let edges=[], lookup=new Map(), tie=false, cross=[];
 function add(u,v){let a=st.P[u],b=st.P[v],su=summary(st,u,v),sv=summary(st,v,u);
  tie ||= su.tie||sv.tie;
  let e={u,v,bit:1<<edges.length,weight:signed?rand(9)-4:1+rand(8),su:su.out,sv:sv.out,strip:a.i===b.i?-1:a.i};
  if(e.strip>=0)cross.push(e);
  edges.push(e);lookup.set(u+","+v,e);lookup.set(v+","+u,e);
 }
 for(let i=0;i<st.k;i++){let L=st.lines[i];for(let j=1;j<L.length;j++)add(L[j-1],L[j]);
 if(i+1<st.k)for(let u of L)for(let v of st.lines[i+1])add(u,v)}
 let conflicts=[];for(let i=0;i<cross.length;i++)for(let j=0;j<i;j++){
 let e=cross[i],f=cross[j];if(e.strip!==f.strip)continue;
 if((st.P[e.u].j-st.P[f.u].j)*(st.P[e.v].j-st.P[f.v].j)<0)conflicts.push(e.bit|f.bit)
 }
 let direct=st.P.map(a=>st.P.map(b=>edges.reduce((m,e)=>{let other=e.u===a.id?e.v:(e.v===a.id?e.u:-1);return other>=0&&dist(st.P[other],b)<dist(a,b)?m|e.bit:m},0)));
 return {edges,lookup,conflicts,tie,cross,direct}
}
function plane(E,M){return !E.conflicts.some(c=>(M&c)===c)}
function directNav(st,E,M){return E.direct.every((R,u)=>R.every((m,v)=>u===v||(m&M)!==0))}
function sumNav(st,E,M){let s=st.P.map(()=>Array(2*st.k).fill(0));for(let e of E.edges)if(M&e.bit){s[e.u]=merge(s[e.u],e.su);s[e.v]=merge(s[e.v],e.sv)}return s.every((v,u)=>valid(st,u,v))}
function cost(E,M){return E.edges.reduce((a,e)=>a+((M&e.bit)?e.weight:0),0)}
function schedule(st,E,M){let I=Array(st.k).fill(0), done=0,seen=0;
 while(done<st.P.length){
  for(let e of E.cross)if(M&e.bit&&st.P[e.u].j===I[st.P[e.u].i]&&st.P[e.v].j===I[st.P[e.v].i])seen|=e.bit;
  let possible=[];
  for(let i=0;i<st.k;i++)if(I[i]<st.lens[i]){
   let id=st.lines[i][I[i]],future=E.cross.filter(e=>(M&e.bit)&&((e.u===id&&st.P[e.v].j>I[st.P[e.v].i])||(e.v===id&&st.P[e.u].j>I[st.P[e.u].i])));
   if(!future.length)possible.push(i)
  }
  if(!possible.length){stats.deadlock++;throw Error("plane deadlock")}
  if(possible.length<st.k&&done<st.P.length-st.k)stats.multiStripHorizon++;
  let i=possible[0],id=st.lines[i][I[i]];
  ck(E.cross.every(e=>!(M&e.bit)||(e.u!==id&&e.v!==id)||!!(seen&e.bit)),"finalized all cross");
  I[i]++;done++;
 }
 ck(E.cross.every(e=>!(M&e.bit)||(seen&e.bit)),"scheduled selected edges");stats.scheduleChecks++;
}
function brute(st,E,F,B){
 let best=Infinity,mask=0;
 for(let m=0;m<1<<E.edges.length;m++){
 stats.fullMasks++;
 if((m&F)!==F||(m&B)||!plane(E,m))continue;
 stats.planeMasks++;
 let nav=directNav(st,E,m);ck(nav===sumNav(st,E,m),"summary mismatch");stats.summaryChecks++;
 if(stats.planeMasks%29===0)schedule(st,E,m);
 if(!nav)continue;
 stats.navigableMasks++;
 let c=cost(E,m);if(c<best){best=c;mask=m}
 }
 return {cost:best,mask}
}
function solve(st,E,F,B){
 const K=st.k,N=st.P.length,z=()=>Array(2*K).fill(0);
 const key=(I,S,P)=>I.join(",")+";"+P+";"+S.map(x=>x.join(",")).join(";");
 let I=Array(K).fill(0),S=Array.from({length:K},z), P=0, layers=new Map([[key(I,S,P),{I,S,P,c:0,M:0}]]);
 for(let step=0;step<N;step++){
 let next=new Map();stats.states+=layers.size;
 for(let T of layers.values()){
  // All fresh strip-current edges are decided before advancing a frontier.
  let fresh=[],must=0,cannot=0,processed=T.P;
  for(let i=0;i<K-1;i++)if(T.I[i]<st.lens[i]&&T.I[i+1]<st.lens[i+1]&&!(T.P&(1<<i))){
   let e=E.lookup.get(st.lines[i][T.I[i]]+","+st.lines[i+1][T.I[i+1]]);
   fresh.push(e);if(F&e.bit)must|=1<<(fresh.length-1);if(B&e.bit)cannot|=1<<(fresh.length-1);
   processed|=1<<i;
  }
  for(let a=0;a<(1<<fresh.length);a++)if((a&must)===must&&!(a&cannot)){
   let S0=T.S.map(s=>s.slice()),M0=T.M,c0=T.c;
   for(let j=0;j<fresh.length;j++)if(a&(1<<j)){
    let e=fresh[j], l=e.strip;ck(!(M0&e.bit),"duplicate cross cost");
    S0[l]=merge(S0[l],e.su);S0[l+1]=merge(S0[l+1],e.sv);M0|=e.bit;c0+=e.weight
   }
   for(let i=0;i<K;i++)if(T.I[i]<st.lens[i]){
    let id=st.lines[i][T.I[i]];
    if(E.cross.some(e=>(F&e.bit)&&((e.u===id&&st.P[e.v].j>T.I[st.P[e.v].i])||(e.v===id&&st.P[e.u].j>T.I[st.P[e.u].i]))))continue;
    let e=T.I[i]+1<st.lens[i]?E.lookup.get(id+","+st.lines[i][T.I[i]+1]):null;
    for(let take=0;take<=(e?1:0);take++){
     if(e&&((take&&B&e.bit)||(!take&&F&e.bit)))continue;
     let old=S0[i], newRow=z(), c=c0,M=M0;
     if(take){ck(!(M0&e.bit),"duplicate own cost");old=merge(old,e.su);newRow=e.sv;c+=e.weight;M|=e.bit}
     if(!valid(st,id,old))continue;
     let I1=T.I.slice(),S1=S0.map(s=>s.slice()),P1=processed;
     I1[i]++;S1[i]=newRow.slice();
     if(i>0)P1&=~(1<<(i-1));if(i<K-1)P1&=~(1<<i);
     let tag=key(I1,S1,P1),prior=next.get(tag);if(!prior||c<prior.c)next.set(tag,{I:I1,S:S1,P:P1,c,M});
    }
   }
  }
 }
 layers=next;
 }
 let best={cost:Infinity,mask:0};
 for(let T of layers.values())if(T.c<best.cost){best={cost:T.c,mask:T.M};ck((T.M&F)===F&&!(T.M&B),"forced or forbidden");ck(plane(E,T.M),"chosen planarity");ck(directNav(st,E,T.M),"chosen navigation");ck(cost(E,T.M)===T.c,"paid once")}
 return best
}
for(let b=0;b<160;b++){
 let k=3+b%2,lens=Array.from({length:k},()=>1+rand(k===3?3:2));if(lens.reduce((a,b)=>a+b)>8){b--;continue}
 let st=makeStock(k,lens,b%4===0),signed=b%3===0,E=makeEdges(st,signed);
 if(E.edges.length>18){b--;continue}
 let F=0,B=0;if(b%5>=2){let e=E.edges[rand(E.edges.length)];F=e.bit;stats.forced++}if(b%4>=2){let e=E.edges[rand(E.edges.length)];if(!(F&e.bit)){B=e.bit;stats.forbidden++}}
 let want=brute(st,E,F,B),got=solve(st,E,F,B);
 ck(want.cost===got.cost,"optimum mismatch");stats.banks++;if(signed)stats.signed++;if(E.tie)stats.ties++;
}
console.log(JSON.stringify({...stats,assertions},null,2));