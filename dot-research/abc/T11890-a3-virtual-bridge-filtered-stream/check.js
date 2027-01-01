function orient(P,a,b,c){return (P[b][0]-P[a][0])*(P[c][1]-P[a][1])-(P[b][1]-P[a][1])*(P[c][0]-P[a][0]);}
function crossing(P,a,b,c,d){return a!==c&&a!==d&&b!==c&&b!==d&&orient(P,a,b,c)*orient(P,a,b,d)<0&&orient(P,c,d,a)*orient(P,c,d,b)<0;}
function d2(P,a,b){return(P[a][0]-P[b][0])**2+(P[a][1]-P[b][1])**2;}
function seedRand(seed0){let seed=seed0;return n=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)%n;};}
function stock(n,rand){let P=[];while(P.length<n){let q=[rand(41)-20,rand(41)-20],k=P.length;if(P.some(p=>p[0]===q[0]&&p[1]===q[1]))continue;P.push(q);let ok=true;for(let a=0;a<k;a++)for(let b=0;b<a;b++)if(!orient(P,a,b,k))ok=false;if(!ok)P.pop();}return P;}

const rand=seedRand(900175);
function comp(n,es){let p=Array.from({length:n},(_,i)=>i);function root(i){while(p[i]!==i)i=p[i];return i;}for(let [a,b]of es){a=root(a);b=root(b);p[a]=b;}return p.map(root);}
function prepare(P){const n=P.length,E=[],rows=[];let all=0n;
for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)E.push([a,b]);for(let s=0;s<n;s++)for(let t=0;t<n;t++)if(s!==t){all|=1n<<BigInt(rows.length);rows.push([s,t]);}
const cover=E.map(e=>rows.reduce((m,[s,t],k)=>e.includes(s)&&d2(P,e[0]===s?e[1]:e[0],t)<d2(P,s,t)?m|1n<<BigInt(k):m,0n));return {E,rows,all,cover};}
function sample(P,B,mode){let order=B.E.map((_,i)=>i);for(let i=order.length-1;i>0;i--){let j=rand(i+1);[order[i],order[j]]=[order[j],order[i]];}
if(mode===0)order.sort((i,j)=>d2(P,...B.E[j])-d2(P,...B.E[i]));
if(mode===1)order.sort((i,j)=>d2(P,...B.E[i])-d2(P,...B.E[j]));
let F=order.slice();for(let e of order){let m=F.filter(f=>f!==e).reduce((q,f)=>q|B.cover[f],0n);if(m===B.all)F=F.filter(f=>f!==e);}
return F.map(i=>B.E[i]);}


const A=(q,m)=>{if(!q)throw Error(m||"assert")},key=(a,b)=>a<b?a+","+b:b+","+a;
let out={stocks:0,graphs:0,blocks:0,bridges:0,maxRank:0,maxChain:0,pureCycles:0,coreMarks:0,chains:0,chainVertices:0,gateRows:0,noMinChecks:0,tripleChecks:0,filterPools:0,stationQueries:0,stationTopK:0,stationDistanceEvals:0,stationTieOrders:0,externalQueries:0,externalTopK:0,externalDistanceEvals:0,externalAnchorEvals:0,externalStops:0,externalGapCertificates:0,externalAdditiveChecks:0,externalBandChecks:0,longCycle:[]};
function core(C,adj,beta){let K=C.filter(v=>adj[v].length>=3);if(!K.length){A(beta===1,"pure cycle rank");K=[C[0]];out.pureCycles++;}let mark=new Set(K),seen=new Set(),paths=[],all=[];
for(let a of K)for(let b of adj[a])if(!seen.has(key(a,b))){let q=[a,b];seen.add(key(a,b));while(!mark.has(q.at(-1))){let v=q.at(-1),u=q.at(-2);A(adj[v].length===2,"degree 2");let w=adj[v].find(x=>x!==u);A(!seen.has(key(v,w)),"unused path edge");seen.add(key(v,w));q.push(w);}all.push(q);if(q.length>2)paths.push(q);}
A(seen.size===C.reduce((m,v)=>m+adj[v].length,0)/2&&all.length===beta+K.length-1,"kernel edge identity");let L=paths.flatMap(q=>q.slice(1,-1));A(L.length===C.length-K.length&&new Set(L).size===L.length,"interior partition");A(beta===1?K.length===1&&paths.length===1:K.length<=2*beta-2&&paths.length<=3*beta-3,"rank paths");
out.coreMarks+=K.length;out.chains+=paths.length;out.chainVertices+=L.length;out.maxChain=Math.max(out.maxChain,...paths.map(q=>q.length-2));return{K,paths};}
function cmp(a,b){return a.d-b.d||a.v-b.v}
function stream(P,t,g,H,co){
 let segs=co.K.filter(v=>H.has(v)).map(v=>[v]);for(let q0 of co.paths){let q=q0.slice(1,-1),j=q.indexOf(g);if(j<0)segs.push(q.filter(v=>H.has(v)));else{segs.push(q.slice(0,j).filter(v=>H.has(v)));if(H.has(g))segs.push([g]);segs.push(q.slice(j+1).filter(v=>H.has(v)));}}segs=segs.filter(s=>s.length).map(v=>({v,l:0,r:v.length-1}));
 A(segs.reduce((m,s)=>m+s.v.length,0)===H.size,"filtered partition");
 let heap=[],ev=0,pushed=new Set();
 function push(i,j){let v=segs[i].v[j];A(!pushed.has(v),"once distance exposure");pushed.add(v);let e={i,j,v,d:d2(P,v,t)};ev++;heap.push(e);for(let k=heap.length-1;k;){let p=(k-1)>>1;if(cmp(heap[p],heap[k])<=0)break;[heap[p],heap[k]]=[heap[k],heap[p]];k=p;}}
 function pop(){A(heap.length,"pop empty");let e=heap[0],v=heap.pop();if(heap.length){heap[0]=v;for(let k=0;;){let l=2*k+1,r=l+1,b=k;if(l<heap.length&&cmp(heap[l],heap[b])<0)b=l;if(r<heap.length&&cmp(heap[r],heap[b])<0)b=r;if(b===k)break;[heap[k],heap[b]]=[heap[b],heap[k]];k=b;}}
 let S=segs[e.i];A(e.j===S.l||e.j===S.r,"extreme pop");if(e.j===S.l){S.l++;if(S.l<S.r)push(e.i,S.l);}else{S.r--;if(S.l<S.r)push(e.i,S.r);}return e;}
 for(let i=0;i<segs.length;i++){push(i,segs[i].l);if(segs[i].r>0)push(i,segs[i].r);}
 return{peek:()=>heap[0],pop,evals:()=>ev,initial:ev};
}
function gtSum(a,b,c){a=BigInt(a);b=BigInt(b);c=BigInt(c);return a>b+c&&(a-b-c)*(a-b-c)>4n*b*c;}

let gdat={graphs:0,blocks:0,bridges:0,bridgeAngleChecks:0,maxBridgeDegree:0,filters:0,stationQueries:0,stationRanks:0,gateEvents:0,expanded:0,anchorEvaluations:0,activePhysical:0,virtualNodes:0,skipped:0,externalQueries:0,externalRanks:0,externalRechecks:0,externalStops:0,externalAnchorEvals:0,cycles:[]};
function build(P,G){let n=P.length,bridges=G.filter((e,i)=>new Set(comp(n,G.filter((_,j)=>i!==j))).size>1),internal=G.filter(e=>!bridges.includes(e)),part0=comp(n,internal),ids=[...new Set(part0)],part=part0.map(v=>ids.indexOf(v)),CS=ids.map((_,i)=>part.map((v,j)=>v===i?j:-1).filter(i=>i>=0)),adj=Object.fromEntries(P.map((_,v)=>[v,internal.filter(e=>e.includes(v)).map(e=>e.find(w=>w!==v))])),blocks=CS.map(C=>{let beta=C.reduce((m,v)=>m+adj[v].length,0)/2-C.length+1;return {C,beta,co:C.length===1?{K:C,paths:[]}:core(C,adj,beta),nbr:[]};});
 for(let [a,b] of bridges){let i=part[a],j=part[b];blocks[i].nbr.push({to:j,a,b});blocks[j].nbr.push({to:i,a:b,b:a});}
 for(let v=0;v<n;v++){let N=bridges.filter(e=>e.includes(v)).map(e=>e.find(w=>w!==v));gdat.maxBridgeDegree=Math.max(gdat.maxBridgeDegree,N.length);A(N.length<=5,"bridge degree 5");for(let i=0;i<N.length;i++)for(let j=0;j<i;j++){A(d2(P,N[i],N[j])>Math.max(d2(P,v,N[i]),d2(P,v,N[j])),"bridge angle");gdat.bridgeAngleChecks++;}}
 return{part,blocks,beta:blocks.reduce((m,b)=>m+b.beta,0),bridges:bridges.length};}
function virtual(B,H,t){
 let root=B.part[t],active=new Set([...H].map(v=>B.part[v]));active.add(root);let alive=new Set(B.blocks.map((_,i)=>i)),dg=B.blocks.map(b=>b.nbr.length),queue=[...alive].filter(i=>dg[i]<=1&&!active.has(i));
 for(let i=0;i<queue.length;i++){let v=queue[i];if(!alive.has(v)||active.has(v))continue;alive.delete(v);for(let e of B.blocks[v].nbr)if(alive.has(e.to)){dg[e.to]--;if(dg[e.to]<=1&&!active.has(e.to))queue.push(e.to);}}
 let marks=new Set([...alive].filter(i=>active.has(i)||dg[i]!==2)),parent=new Map([[root,null]]),children=new Map([...marks].map(v=>[v,[]])),order=[root];
 for(let i=0;i<order.length;i++){let v=order[i],p=parent.get(v);for(let e of B.blocks[v].nbr)if(alive.has(e.to)){
  let a=e.a,u=v,w=e.to,last=e;while(!marks.has(w)){let q=B.blocks[w].nbr.find(f=>f.to!==u&&alive.has(f.to));A(q,"virtual path");u=w;w=q.to;last=q;}
  if(w===p)continue;A(!parent.has(w),"virtual tree");parent.set(w,v);order.push(w);children.get(v).push({to:w,a,b:last.b});}}
 A(order.length===marks.size&&marks.size<=2*active.size-1,"virtual bound");return{root,order,children,activePhysical:alive.size,virtualNodes:marks.size};}
function globalStream(P,B,t,H){let V=virtual(B,H,t),items=[],ev=0,gates=0,expanded=0,pushed=new Set();
 let push=o=>items.push(o),cmpG=(a,b)=>a.d-b.d||(a.type==="expand"?0:1)-(b.type==="expand"?0:1)||(a.v||0)-(b.v||0);
 function nextFor(b,S){let x=S.peek();if(x)push({type:"item",block:b,S,v:x.v,d:x.d});}
 function activate(i,g){A(!pushed.has(i),"expand once");pushed.add(i);expanded++;let block=B.blocks[i],HH=new Set(block.C.filter(v=>H.has(v)));for(let e of V.children.get(i))HH.add(e.a);let S=stream(P,t,g,HH,block.co);ev+=S.evals();nextFor(i,S);}
 activate(V.root,t);
 function peekNext(){for(;;){if(!items.length)return null;items.sort(cmpG);let x=items[0];if(x.type==="expand"){items.shift();activate(x.block,x.v);continue;}
 if(H.has(x.v))return x;
 items.shift();advance(x);
 }}
 function advance(x){let before=x.S.evals(),v=x.S.pop();A(v.v===x.v&&v.d===x.d,"global stream next");ev+=x.S.evals()-before;nextFor(x.block,x.S);let ch=V.children.get(x.block).filter(e=>e.a===x.v);if(ch.length){gates++;for(let e of ch){let d=d2(P,e.b,t);A(d>x.d,"strict outward gate bound");ev++;push({type:"expand",block:e.to,v:e.b,d});}}}
 function pop(){let x=peekNext();A(x,"global pop empty");items.shift();advance(x);return x;}
 return{vee:V,peek:peekNext,pop,evals:()=>ev,gates:()=>gates,expanded:()=>expanded};
}
function checkGlobal(P,G,long=false){let n=P.length,win=(s,t)=>G.some(e=>e.includes(s)&&d2(P,e.find(v=>v!==s),t)<d2(P,s,t));A(P.every((_,s)=>P.every((_,t)=>s===t||win(s,t))),"actual navigation");let B=build(P,G);gdat.graphs++;gdat.blocks+=B.blocks.length;gdat.bridges+=B.bridges;
for(let z=0;z<(long?25:7);z++){let H=new Set(P.map((_,i)=>i).filter(v=>rand(long?20:3)===0));if(!H.size)H.add(rand(n));gdat.filters++;
 for(let w=0;w<(long?14:7);w++){let t=rand(n),k=1+rand(H.size),ref=[...H].map(v=>({v,d:d2(P,v,t)})).sort(cmp),S=globalStream(P,B,t,H);for(let i=0;i<k;i++){let x=S.pop();A(x.v===ref[i].v&&x.d===ref[i].d,"global exact station top-k");}
 A(S.expanded()<=1+5*S.gates()&&S.evals()<=8*B.beta+6*S.expanded()+k+6*S.gates()+S.expanded(),"global output count");
 gdat.stationQueries++;gdat.stationRanks+=k;gdat.gateEvents+=S.gates();gdat.expanded+=S.expanded();gdat.anchorEvaluations+=S.evals();gdat.activePhysical+=S.vee.activePhysical;gdat.virtualNodes+=S.vee.virtualNodes;gdat.skipped+=S.vee.activePhysical-S.vee.virtualNodes;
 }
 for(let w=0;w<(long?8:3);w++){let t=rand(n),q=[P[t][0]+rand(31)-15,P[t][1]+rand(31)-15],J=P.concat([q]),delta=d2(J,t,n),k=1+rand(H.size),ref=[...H].map(v=>({v,d:d2(J,v,n)})).sort(cmp),S=globalStream(P,B,t,H),best=[],m=0;
 for(let i=0;i<k;i++){let x=S.pop();best.push({v:x.v,d:d2(J,x.v,n)});m++;}best.sort(cmp);
 for(;;){let x=S.peek();if(!x)break;if(gtSum(x.d,delta,best[k-1].d)){gdat.externalStops++;break;}x=S.pop();best.push({v:x.v,d:d2(J,x.v,n)});best.sort(cmp);best.pop();m++;}
 A(best.every((e,i)=>e.v===ref[i].v&&e.d===ref[i].d),"global exact external");A(m<=[...H].filter(v=>!gtSum(d2(P,v,t),delta,ref[k-1].d)).length,"global external band");gdat.externalQueries++;gdat.externalRanks+=k;gdat.externalRechecks+=m;gdat.externalAnchorEvals+=S.evals();
 }
}
if(long)gdat.cycles.push({n,beta:B.beta,blocks:B.blocks.length});}
for(let z=0;z<220;z++){let P=stock(5+z%8,rand),B=prepare(P);for(let mode=0;mode<3;mode++)checkGlobal(P,sample(P,B,mode));}
for(let n of [32,64,128,256]){let P=Array.from({length:n},(_,i)=>[1000*i,(i*i%17)-8]),G=Array.from({length:n-1},(_,i)=>[i,i+1]);checkGlobal(P,G,true);}
for(let n of [32,64]){let P=Array.from({length:n},(_,i)=>[Math.round(1e6*Math.cos(2*Math.PI*i/n)),Math.round(1e6*Math.sin(2*Math.PI*i/n))]),G=P.map((_,i)=>[i,(i+1)%n]);checkGlobal(P,G,true);}
console.log(JSON.stringify(gdat,null,2));
