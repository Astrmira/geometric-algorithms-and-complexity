const A=(q,m)=>{if(!q)throw Error(m||"assert")};let sd=165731;function rnd(n){sd^=sd<<13;sd^=sd>>>17;sd^=sd<<5;return(sd>>>0)%n;}const key=(a,b)=>a<b?a+","+b:b+","+a;
function trace(n,E){let cs=Array.from({length:n},(_,i)=>[i]),tr=[];
 while(cs.length>1){let hit=null;for(let a=0;a<cs.length&&!hit;a++)for(let b=0;b<a;b++){let ed=E.map((e,i)=>cs[a].includes(e[0])&&cs[b].includes(e[1])||cs[a].includes(e[1])&&cs[b].includes(e[0])?i:-1).filter(i=>i>=0);if(ed.length>=2){hit={a,b,ed};break;}}if(!hit)return{ok:false,tr,cs};
 let {a,b,ed}=hit,X=cs[a],Y=cs[b];tr.push({X:X.slice(),Y:Y.slice(),ed:ed.slice()});cs[b]=[...Y,...X];cs.splice(a,1);}
 return{ok:true,tr};}
let out={cases:0,qvertices:0,qedges:0,actualStations:0,virtualTreeEdges:0,metricRows:0,distances:0,defects:0,rank:0,mergeSteps:0,treeMetricPairs:0,gabrielBoundaryWitnesses:0,exactGoodGabriel:0,equalityCases:0,extraCrossEdges:0,negativeControls:0,maxStations:0};
function construct(k,M){
 let z=trace(k,M);A(z.ok,"mergeable cert");let incident=Array.from({length:k},()=>[]);for(let e=0;e<M.length;e++)for(let v of M[e])incident[v].push(e);
 let N=0,groups=[],ends=Array.from({length:M.length},()=>[]),H=[],Q=[],tree=[],w=1n;
 function addTree(a,b){tree.push([a,b,w]);w*=2n;}
 for(let v=0;v<k;v++){let g=[N++];for(let id of incident[v]){let s=N++;g.push(s);ends[id][M[id][0]===v?0:1]=s;H.push([g[0],s]);addTree(g[0],s);}groups.push(g);}
 // single isolated quotient vertex allowed, give it singleton stationary graph
 for(let e=0;e<M.length;e++)Q.push(ends[e].slice());
 let used=new Set(),gates=[];
 for(let {X,Y,ed}of z.tr){let e0=ed[0],e1=ed[1];let ai=ends[e0][X.includes(M[e0][0])?0:1],bi=ends[e1][Y.includes(M[e1][0])?0:1];
  A(e0!==e1&&!Q.some(e=>key(...e)===key(ai,bi)),"virtual pair absent");for(let e of ed){A(!used.has(e),"cross charged once");used.add(e);gates[e]={ai,bi};}addTree(ai,bi);}
 A(used.size===M.length&&tree.length===N-1,"virtual metric tree");let td=Array.from({length:N},()=>Array(N).fill(null)),adj=Array.from({length:N},()=>[]);for(let[a,b,w]of tree){adj[a].push([b,w]);adj[b].push([a,w]);}
 for(let s=0;s<N;s++){let stack=[[s,-1,0n]],seen=new Set();while(stack.length){let[v,p,d]=stack.pop();A(!seen.has(v),"tree acyclic");seen.add(v);td[s][v]=d;for(let[u,w]of adj[v])if(u!==p)stack.push([u,v,d+w]);}A(seen.size===N,"tree connected");}
 let ds=[];for(let i=0;i<N;i++)for(let j=0;j<i;j++){A(td[i][j]===td[j][i]&&td[i][j]>0n,"tree metric");ds.push(td[i][j]);}A(new Set(ds).size===ds.length,"distinct pair lengths");
 let G=[...H,...Q],got=[],good=[];
 for(let[a,b]of G){let bad=td.some((_,x)=>x!==a&&x!==b&&td[x][a]<td[a][b]&&td[x][b]<td[a][b]),gab=td.some((_,x)=>x!==a&&x!==b&&td[x][a]+td[x][b]<=td[a][b]);
 A(bad===gab,"sqrt metric Gabriel vs RNG");(bad?got:good).push([a,b]);}
 A(got.length===Q.length&&good.length===H.length&&got.every(e=>Q.some(f=>key(...e)===key(...f))),"exact defect quotient");
 for(let e=0;e<Q.length;e++){let[a,b]=Q[e],r=gates[e],ws=[r.ai,r.bi].filter(v=>v!==a&&v!==b&&td[a][v]+td[b][v]===td[a][b]);A(ws.length>0&&ws.every(v=>td[a][v]<td[a][b]&&td[b][v]<td[a][b]),"virtual gateway on geodesic");out.gabrielBoundaryWitnesses+=ws.length;}
 for(let[a,b]of H)A(!td.some((_,v)=>v!==a&&v!==b&&td[a][v]+td[b][v]<=td[a][b]),"true tree edge strong Gabriel");
 for(let s=0;s<N;s++)for(let t=0;t<N;t++)if(s!==t)A(G.some(e=>e.includes(s)&&td[e.find(v=>v!==s)][t]<td[s][t]),"strict station navigation");
 let q=Q.length,beta=G.length-N+1;A(beta===M.length-k+1&&q<=2*beta,"rank");
 out.cases++;out.qvertices+=k;out.qedges+=M.length;out.actualStations+=N;out.virtualTreeEdges+=tree.length;out.metricRows+=N*(N-1);out.distances+=ds.length;out.defects+=q;out.rank+=beta;out.mergeSteps+=z.tr.length;out.treeMetricPairs+=ds.length;out.exactGoodGabriel+=H.length;out.maxStations=Math.max(out.maxStations,N);if(q===2*beta)out.equalityCases++;out.extraCrossEdges+=q-2*(k-1);
 return{k,q,beta,N,certificate:z.tr,actualEdgeCount:G.length};
}
function gen(k,extra){let cs=Array.from({length:k},(_,i)=>[i]),E=[];while(cs.length>1){let a=rnd(cs.length),b=rnd(cs.length-1);if(b>=a)b++;let X=cs[a],Y=cs[b],m=2+(extra?rnd(4):0);
 for(let j=0;j<m;j++)E.push([X[rnd(X.length)],Y[rnd(Y.length)]]);cs[Math.min(a,b)]=[...X,...Y];cs.splice(Math.max(a,b),1);}for(let r=0;r<extra;r++){let a=rnd(k),b=rnd(k-1);if(b>=a)b++;E.push([a,b]);}return E;}
let special=[];special.push(construct(1,[]));special.push(construct(2,[[0,1],[0,1]]));special.push(construct(4,[[0,1],[0,1],[2,3],[2,3],[0,2],[1,3]]));special.push(construct(5,[[0,1],[0,1],[0,1],[2,3],[2,3],[2,4],[3,4],[0,2],[1,4]]));

for(let z=0;z<240;z++){let k=2+rnd(8),ex=z%3===0?0:1+rnd(6);construct(k,gen(k,ex));}
let neg=[{n:4,E:[[0,1],[0,2],[0,3],[1,2],[1,3],[2,3]]},{n:5,E:[[0,1],[1,2],[2,3],[3,4],[4,0]]},{n:4,E:[[0,1],[0,1],[1,2],[2,3],[3,0]]}];for(let{n,E}of neg){A(!trace(n,E).ok,"nonmergeable");out.negativeControls++;}
console.log(JSON.stringify({totals:out,special},null,2));
