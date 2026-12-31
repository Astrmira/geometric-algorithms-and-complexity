function replay(){
 let seed=598231,rd=n=>{seed=(Math.imul(1664525,seed)+1013904223)>>>0;return Math.floor(seed*n/4294967296)},ck=(x,m)=>{if(!x)throw Error(m)},s={banks:0,trials:0,markedRows:0,initialHubCrossDegree:0,maxDegree:0,complete:0,leafTransfers:0,postTransfers:0,noCross:0,oneCross:0,multiCross:0,firstLastMarks:0,onePairWitness:0,onePairPerimeter:0,finalAllRows:0,ratioChecks:0,maxObservedRatio:0};
 const d=(a,b)=>(a[0]-b[0])**2+(a[1]-b[1])**2,ori=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);
 function hull(P){P.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);function half(Q){let L=[];for(let p of Q){while(L.length>1&&ori(L.at(-2),L.at(-1),p)<=0)L.pop();L.push(p)}return L.slice(0,-1)}return half(P).concat(half(P.slice().reverse()))}
 function study(P,id){let n=P.length;if(n<4)return;s.banks++;
 let E=[],idx=Array.from({length:n},()=>Array(n)),D=P.map(x=>P.map(y=>d(x,y)));for(let a=0;a<n;a++)for(let b=a+1;b<n;b++){idx[a][b]=idx[b][a]=E.length;E.push([a,b])}
 const cross=(e,f)=>{let [a,b]=E[e],[c,d]=E[f];return a<c&&c<b&&b<d||c<a&&a<d&&d<b};
 let F=new Set;for(let a=0;a<n;a++){let z=Math.min(...D[a].filter((_,i)=>i!==a));for(let b=0;b<n;b++)if(a!==b&&D[a][b]===z)F.add(idx[a][b])}
 const serve=(e,u,v)=>E[e].includes(u)&&D[E[e][0]===u?E[e][1]:E[e][0]][v]<D[u][v],
 wit=E.map(([a,b],e)=>{let z=[];for(let v=0;v<n;v++)for(let t=0;t<n;t++)if(v!==t&&cross(e,idx[v][t])&&D[v][t]<=Math.min(D[a][t],D[b][t]))z.push([v,t]);return z});
 let pair=[];for(let a=0;a<E.length;a++)for(let b=a+1;b<E.length;b++)if(!F.has(a)&&!F.has(b)&&cross(a,b))pair.push([a,b]);if(!pair.length)return;
 for(let rep=0;rep<6;rep++){
 let [hub,first]=id===0&&rep===0?[idx[0][3],idx[1][4]]:pair[rd(pair.length)],L=[first],ord=E.map((_,i)=>i);for(let j=ord.length-1;j>0;j--){let k=rd(j+1);[ord[j],ord[k]]=[ord[k],ord[j]]}
 if(id!==0||rep!==0)for(let e of ord)if(e!==hub&&!F.has(e)&&!L.includes(e)&&L.every(f=>!cross(e,f)))L.push(e);
 let T=[hub,...L],rows=[],live=new Map,Hmarks=[],complete=true;
 const put=(e,k)=>{let z=rows[k];ck(serve(e,z.u,z.v),'mark transfer');if(!live.has(e))live.set(e,[]);live.get(e).push(k)};
 for(let u=0;u<n;u++)for(let v=0;v<n;v++)if(u!==v&&![...F].some(e=>serve(e,u,v))){let e=T.find(e=>serve(e,u,v));if(e===undefined){complete=false;continue}let k=rows.length;rows.push({u,v,origin:e});if(e===hub)Hmarks.push(k);else put(e,k)}
 s.trials++;s.markedRows+=rows.length;if(complete)s.complete++;let deg=L.filter(e=>cross(e,hub)).length;s.initialHubCrossDegree+=deg;s.maxDegree=Math.max(s.maxDegree,deg);
 function shorten(counter){while([...live.keys()].some(e=>wit[e].length)){let pick;for(let e of live.keys()){for(let [v] of wit[e]){let [a,b]=E[e];if([idx[a][v],idx[b][v]].every(l=>[...live.keys()].every(f=>f===e||!cross(l,f)))){pick=[e,v];break}}if(pick)break}ck(pick,'visible');let [e,v]=pick,H=live.get(e),[a,b]=E[e];ck(D[a][v]+D[b][v]<D[a][b],'squared split');live.delete(e);s[counter]++;for(let k of H){let z=rows[k];put(idx[z.u][v],k)}}}
 shorten('leafTransfers');let fixed=[...live.keys()];ck(fixed.every(e=>fixed.every(f=>!cross(e,f))&&!wit[e].length),'fixed plane admissible');
 // independently confirm leaf origin squared bound after initial shortening
 for(let e of L){let Z=new Map;for(let [f,H] of live)for(let k of H)if(rows[k].origin===e){let u=rows[k].u;ck(!Z.has(u)||Z.get(u)===f,'leaf bundle');Z.set(u,f)}let sum=0;for(let f of new Set(Z.values()))sum+=D[E[f][0]][E[f][1]];ck(sum<=D[E[e][0]][E[e][1]],'leaf charge')}
 let crossed=fixed.filter(e=>cross(e,hub));if(!crossed.length){s.noCross++;for(let k of Hmarks)put(hub,k)}
 else if(crossed.length===1){s.oneCross++;let e=crossed[0],M=live.get(e);live.delete(e);let G=new Map([[e,M],[hub,Hmarks]]),a=e,b=hub,test=wit[a].find(([v])=>E[b].includes(v));if(!test){test=wit[b].find(([v])=>E[a].includes(v));if(test)[a,b]=[b,a]}
 if(test){s.onePairWitness++;let [v]=test;for(let k of G.get(a))put(idx[rows[k].u][v],k);for(let k of G.get(b))put(b,k)}
 else{s.onePairPerimeter++;for(let [a,b] of [[hub,e],[e,hub]])for(let k of G.get(a)){let z=rows[k],v=E[b].find(v=>D[v][z.v]<D[z.u][z.v]);ck(v!==undefined,'pair row');put(idx[z.u][v],k)}}}
 else {s.multiCross++;let [u,v]=E[hub];function frac(e){let [a,b]=E[e],x=ori(P[a],P[b],P[u]),y=ori(P[a],P[b],P[v]);let n=BigInt(Math.abs(x)),den=BigInt(Math.abs(x-y));return [n,den]}
 crossed.sort((a,b)=>{let [p,q]=frac(a),[r,t]=frac(b);return p*t<r*q?-1:p*t>r*q?1:0});let a=crossed[0],b=crossed.at(-1);ck(a!==b,'distinct first/last');
 for(let k of Hmarks){let z=rows[k],e=z.u===u?a:b,p=E[e].find(h=>D[h][z.v]<D[z.u][z.v]);ck(p!==undefined,'first side admissible');put(idx[z.u][p],k);s.firstLastMarks++}}
 ck([...live.keys()].every(e=>[...live.keys()].every(f=>!cross(e,f))),'initial merged plane');shorten('postTransfers');
 ck([...live.keys()].every(e=>[...F,...live.keys()].every(f=>!cross(e,f))),'final plane');for(let [e,H] of live)for(let k of H)ck(serve(e,rows[k].u,rows[k].v),'final marks');
 if(complete){for(let a=0;a<n;a++)for(let b=0;b<n;b++)if(a!==b)ck([...F,...live.keys()].some(e=>serve(e,a,b)),'all rows');s.finalAllRows++}
 let before=T.reduce((t,e)=>t+Math.sqrt(D[E[e][0]][E[e][1]]),0),after=[...live.keys()].reduce((t,e)=>t+Math.sqrt(D[E[e][0]][E[e][1]]),0);
 ck(after<=3*before+1e-7,'uniform cap');if(crossed.length>1)ck(after<=2*Math.SQRT2*before+1e-7,'multi cap');s.ratioChecks++;s.maxObservedRatio=Math.max(s.maxObservedRatio,after/before);
 }
 }
 study([[-74,-22],[21,-36],[62,-28],[78,4],[-10,41],[-68,26]],0);
 for(let j=1;j<=1500;j++){let sx=1+rd(8),sy=1+rd(8),P=hull(Array.from({length:13+rd(70)},()=>[rd(129)*sx,rd(129)*sy]));study(P,j)}
 return s
}
console.log(JSON.stringify(replay(),null,2))