function bridgeReplay(){
 let state=2747636419;const r=n=>{state=(Math.imul(1664525,state)+1013904223)>>>0;return Math.floor(state*n/4294967296)};
 function ck(b,s){if(!b)throw Error(s)}
 let out={euclidean:0,metric:0,graphs:0,navigable:0,bridgeCuts:0,strictCrossComparisons:0,treeCompletions:0,treeRejected:0,nonUniqueContracted:0,nonTreeFeasible:0};
 function test(D,P){let n=D.length,eds=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)eds.push([i,j]);let w=eds.map(([i,j])=>D[i][j]),m=w.length,F=0;
 let rows=[];for(let t=0;t<n;t++){let d=Math.min(...D[t].filter(x=>x>0));for(let s=0;s<n;s++)if(s!==t){let mask=0;for(let e=0;e<m;e++){let [a,b]=eds[e];if(a!==s&&b!==s)continue;let h=a===s?b:a;if(D[h][t]<D[s][t])mask|=1<<e;if(h===t&&D[s][t]===d)F|=1<<e}rows.push(mask)}}
 function span(mask,start=0){let C=1<<start,old;do{old=C;for(let e=0;e<m;e++)if(mask&(1<<e)){let [a,b]=eds[e];if(C&((1<<a)|(1<<b)))C|=(1<<a)|(1<<b)}}while(C!==old);return C}
 function kruskal(rev){let T=F;for(let e of [...w.keys()].sort((i,j)=>w[i]-w[j]||(rev?j-i:i-j))){let [a,b]=eds[e];if(!(span(T,a)&(1<<b)))T|=1<<e}return T}
 let T=kruskal(false),Tr=kruskal(true),greedy=mask=>rows.every(mask2=>mask&mask2);
 if(T!==Tr)out.nonUniqueContracted++;let tc=0,full=(1<<n)-1;
 let optional=((1<<m)-1)^F; for(let u=optional;;u=(u-1)&optional){let G=F|u;out.graphs++;if(greedy(G)){out.navigable++;let bridges=0;for(let e=0;e<m;e++)if(G&(1<<e)){let [s,t]=eds[e],S=span(G^(1<<e),s);if(S===full)continue;bridges|=1<<e;out.bridgeCuts++;for(let f=0;f<m;f++)if(f!==e){let [a,b]=eds[f];if(!!(S&(1<<a))!==!!(S&(1<<b))){ck(w[f]>w[e],'cut');out.strictCrossComparisons++}}}
 if(!(u&~bridges)){tc++;out.treeCompletions++;ck(T===G&&Tr===G,'unique optimizer');
 if(P){let orient=(a,b,c)=>(P[b][0]-P[a][0])*(P[c][1]-P[a][1])-(P[b][1]-P[a][1])*(P[c][0]-P[a][0]);for(let e=0;e<m;e++)if(G&(1<<e)){let [a,b]=eds[e];for(let c=0;c<n;c++)if(a!==c&&b!==c)ck(orient(a,b,c)!==0||((P[c][0]-P[a][0])*(P[c][0]-P[b][0])+(P[c][1]-P[a][1])*(P[c][1]-P[b][1])>=0),'vertex inside');
 for(let f=0;f<e;f++)if(G&(1<<f)){let [c,d]=eds[f];ck(orient(a,b,c)*orient(a,b,d)>=0||orient(c,d,a)*orient(c,d,b)>=0,'cross')}}}}
 else out.nonTreeFeasible++}
 if(u===0)break}
 ck(tc===Number(greedy(T)),'recognizer');if(!tc)out.treeRejected++;if(P)out.euclidean++;else out.metric++}
 for(let i=0;i<70;i++){let n=4+i%3,P=[];while(P.length<n){let p=[r(21),r(21)];if(!P.some(q=>q[0]===p[0]&&q[1]===p[1]))P.push(p)}let D=P.map(p=>P.map(q=>(p[0]-q[0])**2+(p[1]-q[1])**2));test(D,P)}
 for(let n=4;n<=6;n++){let P=Array.from({length:n},(_,i)=>[i,0]);test(P.map(p=>P.map(q=>(p[0]-q[0])**2)),P)}
 for(let i=0;i<70;i++){let n=4+i%3,D=Array.from({length:n},()=>Array(n).fill(0));for(let s=0;s<n;s++)for(let t=0;t<s;t++)D[s][t]=D[t][s]=1+r(15);for(let k=0;k<n;k++)for(let s=0;s<n;s++)for(let t=0;t<n;t++)D[s][t]=Math.min(D[s][t],D[s][k]+D[k][t]);test(D,null)}
 return out
}
function replay() {
 let seed=0x9e3779b9; const rnd=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return Math.floor(seed*n/4294967296)};
 function ck(x,m){if(!x)throw Error(m)}
 function hull(P){P.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);const tr=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);function half(T){let s=[];for(let v of T){while(s.length>1&&tr(s.at(-2),s.at(-1),v)<=0)s.pop();s.push(v)}return s.slice(0,-1)}return half(P).concat(half(P.slice().reverse()))}
 let stats={banks:0,trials:0,full:0,full_with_repair:0,cross_forced:0,transfers:0,double_splits:0,repeat_source_transfers:0,marked_rows:0,final_edges:0,bridge_controls:0};
 function study(P,id){let n=P.length;if(n<4)return; stats.banks++;
 let E=[],idx=[...Array(n)].map(()=>Array(n)),D=P.map(p=>P.map(q=>(p[0]-q[0])**2+(p[1]-q[1])**2));for(let a=0;a<n;a++)for(let b=a+1;b<n;b++){idx[a][b]=idx[b][a]=E.length;E.push([a,b])}
 const cross=(e,f)=>{let [a,b]=E[e],[c,d]=E[f];return (a<c&&c<b&&b<d)||(c<a&&a<d&&d<b)};
 let F=new Set();for(let t=0;t<n;t++){let m=Math.min(...D[t].filter(x=>x>0));for(let s=0;s<n;s++)if(D[t][s]===m)F.add(idx[t][s])}
 const wit=E.map(([a,b],e)=>{let opts=[];for(let s=0;s<n;s++)for(let t=0;t<n;t++)if(s!==t&&cross(e,idx[s][t])&&Math.min(D[a][t],D[b][t])>=D[s][t])opts.push([s,t]);return opts});
 const incident=(e,s)=>E[e][0]===s?E[e][1]:E[e][1]===s?E[e][0]:-1;
 const serves=(e,s,t)=>{let h=incident(e,s);return h>=0&&D[h][t]<D[s][t]};
 for(let rep=0;rep<7;rep++){let T=[],ord=E.map((_,i)=>i);for(let j=ord.length-1;j>0;j--){let k=rnd(j+1);[ord[j],ord[k]]=[ord[k],ord[j]]}for(let e of ord)if(!F.has(e)&&T.every(f=>!cross(e,f)))T.push(e);
 if(id===0&&rep===0)T=[idx[0][1],idx[2][5]];
 let live=new Map(),row=[],complete=true,repair0=stats.transfers;for(let s=0;s<n;s++)for(let t=0;t<n;t++)if(s!==t&&!Array.from(F).some(e=>serves(e,s,t))){let e=T.find(e=>serves(e,s,t));if(e===undefined){complete=false;continue}let k=row.length;row.push({s,t,origin:e,depth:0});if(!live.has(e))live.set(e,[]);live.get(e).push(k)}
 stats.trials++;stats.marked_rows+=row.length;if(complete)stats.full++;if([...live.keys()].some(e=>[...F].some(f=>cross(e,f))))stats.cross_forced++;
 if(complete&&live.size===1){let [e]=live.keys(),cc=new Set([E[e][0]]);for(let j=0;j<n;j++)for(let f of F){let [u,v]=E[f];if(cc.has(u)||cc.has(v)){cc.add(u);cc.add(v)}}if(!cc.has(E[e][1])){ck(![...F].some(f=>cross(e,f)),'bridge');stats.bridge_controls++}}
 while([...live.keys()].some(e=>wit[e].length)){let chosen; for(let e of live.keys()){for(let [v,t] of wit[e]){let [a,b]=E[e],L=[idx[a][v],idx[b][v]];if(L.every(l=>[...live.keys()].every(f=>f===e||!cross(l,f)))){chosen=[e,v];break}}if(chosen)break}ck(chosen,'no visible witness');let [e,v]=chosen,[a,b]=E[e],marks=live.get(e);live.delete(e);stats.transfers++;
 ck(D[a][v]+D[b][v]<D[a][b],'diameter disk');let starts=new Map();for(let k of marks){let z=row[k];if(z.depth)stats.repeat_source_transfers++;else {if(!starts.has(z.origin))starts.set(z.origin,new Set());starts.get(z.origin).add(z.s)}let l=idx[z.s][v];ck(serves(l,z.s,z.t),'row');ck(D[z.s][v]<D[a][b],'short');if(!live.has(l))live.set(l,[]);live.get(l).push(k);z.depth++}stats.double_splits+=[...starts.values()].filter(s=>s.size===2).length}
 if(complete&&stats.transfers>repair0)stats.full_with_repair++;
 for(let e of live.keys()){ck([...F,...live.keys()].every(f=>!cross(e,f)),'nonplane');ck(!wit[e].length,'inadmissible');for(let k of live.get(e)){let z=row[k];ck(serves(e,z.s,z.t),'final row')}}
 for(let e of T){let ends=new Map();for(let [f,L] of live)for(let k of L){let z=row[k];if(z.origin!==e)continue;ck(!ends.has(z.s)||ends.get(z.s)===f,'branch');ends.set(z.s,f)}
 let sumsq=0;for(let f of new Set(ends.values())){let [a,b]=E[f];sumsq+=D[a][b]}let [a,b]=E[e];ck(sumsq<=D[a][b],'squared per-owner charge')}
 stats.final_edges+=live.size;
 }}
 study([[-1,12],[-23,0],[-20,-6],[8,-11],[23,-2],[23,0]],0);
 for(let i=1;i<=500;i++){let sx=1+rnd(15),sy=1+rnd(15),P=Array.from({length:14+rnd(55)},()=>[rnd(129)*sx,rnd(129)*sy]);study(hull(P),i)}
 return stats
}
console.log(JSON.stringify({bridge:bridgeReplay(),repair:replay()},null,2));
