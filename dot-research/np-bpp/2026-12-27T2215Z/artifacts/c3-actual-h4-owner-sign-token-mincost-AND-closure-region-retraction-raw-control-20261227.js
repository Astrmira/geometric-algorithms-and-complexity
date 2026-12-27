// Same fixed h4 actual physical source from the earlier majorizer replay.
// Embedded full actual signed row IDs; new mincost majority-token AND-closure retraction.
const rows=[[1,-2,5],[-1,2,9],[2,-3,6],[-2,3,10],[3,-4,7],[-3,4,11],[4,-1,8],[-4,1,12],[1,2,3],[4,-13,-14],[5,-15,-16],[5,-17,-18],[-5,-19,-20],[-5,-21,-22],[6,-23,-24],[6,-25,-26],[-6,-27,-28],[-6,-29,-30],[7,-31,-32],[7,-33,-34],[-7,-35,-36],[-7,-37,-38],[8,-39,-40],[8,-41,-42],[-8,-43,-44],[-8,-45,-46],[9,-47,-48],[9,-49,-50],[-9,-51,-52],[-9,-53,-54],[10,-55,-56],[10,-57,-58],[-10,-59,-60],[-10,-61,-62],[11,-63,-64],[11,-65,-66],[-11,-67,-68],[-11,-69,-70],[12,-71,-72],[12,-73,-74],[-12,-75,-76],[-12,-77,-78],[13,15,-17],[-13,15,17],[13,-15,-17],[-13,-15,17],[14,16,-18],[-14,16,18],[14,-16,-18],[-14,-16,18],[19,21,-23],[-19,21,23],[19,-21,-23],[-19,-21,23],[20,22,-24],[-20,22,24],[20,-22,-24],[-20,-22,24],[25,27,-29],[-25,27,29],[25,-27,-29],[-25,-27,29],[26,28,-30],[-26,28,30],[26,-28,-30],[-26,-28,30],[31,33,-35],[-31,33,35],[31,-33,-35],[-31,-33,35],[32,34,-36],[-32,34,36],[32,-34,-36],[-32,-34,36],[37,39,-41],[-37,39,41],[37,-39,-41],[-37,-39,41],[38,40,-42],[-38,40,42],[38,-40,-42],[-38,-40,42],[43,45,-47],[-43,45,47],[43,-45,-47],[-43,-45,47],[44,46,-48],[-44,46,48],[44,-46,-48],[-44,-46,48],[49,51,-53],[-49,51,53],[49,-51,-53],[-49,-51,53],[50,52,-54],[-50,52,54],[50,-52,-54],[-50,-52,54],[55,57,-59],[-55,57,59],[55,-57,-59],[-55,-57,59],[56,58,-60],[-56,58,60],[56,-58,-60],[-56,-58,60],[61,63,-65],[-61,63,65],[61,-63,-65],[-61,-63,65],[62,64,-66],[-62,64,66],[62,-64,-66],[-62,-64,66],[67,69,-71],[-67,69,71],[67,-69,-71],[-67,-69,71],[68,70,-72],[-68,70,72],[68,-70,-72],[-68,-70,72],[73,75,-77],[-73,75,77],[73,-75,-77],[-73,-75,77],[74,76,-78],[-74,76,78],[74,-76,-78],[-74,-76,78]],n=78,m=rows.length,n0=12,w=Array(n).fill(0);
const maj=Array.from({length:n},(_,i)=>i<n0?i+1:-(i+1));
const truth=(l)=>l<0,tr=rows.map(r=>r.filter(truth)),bad=tr.map(t=>t.length===0),crit=tr.map(t=>t.length===1),h=bad.filter(Boolean).length;
const degree=Array.from({length:n},()=>[0,0]),keys=new Set();
for(const r of rows){const key=r.slice().sort((a,b)=>a-b).join(',');if(new Set(r.map(Math.abs)).size!==3||keys.has(key))throw Error('proper');keys.add(key);
 for(const l of r)degree[Math.abs(l)-1][l>0?0:1]++;}
for(let i=0;i<n;i++){const want=i<n0?[3,2]:[2,3];if(degree[i][0]!==want[0]||degree[i][1]!==want[1])throw Error('balanced');}
function token(l){return 2*(Math.abs(l)-1)+(l>0?0:1);}
function solve(R){
 const N=2+m+2*n,src=N-2,sink=N-1,G=Array.from({length:N},()=>[]);
 function edge(a,b,cost){const x={to:b,rev:G[b].length,cap:1,cost},y={to:a,rev:G[a].length,cap:0,cost:-cost};G[a].push(x);G[b].push(y);return x;}
 const refs=Array.from({length:m},()=>[]);
 for(let r=0;r<m;r++){
  edge(src,r,0);
  for(const l of rows[r]){
   const i=Math.abs(l)-1;
   if(bad[r]&&!R.has(i))continue;
   if(!bad[r]&&!truth(l)&&!R.has(i)&&tr[r].every(x=>R.has(Math.abs(x)-1)))continue;
   const c=Number(crit[r]&&truth(l)&&R.has(i))-((maj[i]===l)?m+1:0);
   refs[r].push([l,edge(r,m+token(l),c)]);
  }
 }
 for(let i=0;i<2*n;i++)edge(m+i,sink,0);
 let cost=0;
 for(let f=0;f<m;f++){
  const d=Array(N).fill(Infinity),pv=Array(N).fill(-1),pe=Array(N).fill(-1),inQ=Array(N).fill(false),q=[src];d[src]=0;inQ[src]=true;
  for(let k=0;k<q.length;k++){
   const u=q[k];inQ[u]=false;
   for(let i=0;i<G[u].length;i++){
    const e=G[u][i];
    if(e.cap&&d[u]+e.cost<d[e.to]){
     d[e.to]=d[u]+e.cost;pv[e.to]=u;pe[e.to]=i;
     if(!inQ[e.to]){q.push(e.to);inQ[e.to]=true;}
    }
   }
  }
  if(!Number.isFinite(d[sink]))throw Error('no full flow');
  cost+=d[sink];
  for(let v=sink;v!==src;v=pv[v]){const e=G[pv[v]][pe[v]];e.cap--;G[v][e.rev].cap++;}
 }
 const own=refs.map(rr=>rr.find(([l,e])=>e.cap===0)[0]),used=new Set(own);
 if(used.size!==m||maj.some(l=>!used.has(l)))throw Error('majority');
 return {own,cost};
}
function closure(own){
 const R=new Set(),chosen=Array(n).fill(-1),rules=[],roots=[];
 for(let r=0;r<m;r++){
  const i=Math.abs(own[r])-1;
  if(bad[r]){R.add(i);roots.push(i);}
  else if(!truth(own[r]))rules.push({i,P:tr[r].map(l=>Math.abs(l)-1)});
 }
 let change=true;
 while(change){change=false;for(const a of rules)if(!R.has(a.i)&&a.P.every(v=>R.has(v))){R.add(a.i);chosen[a.i]=a.P[0];change=true;}}
 for(const a of rules)if(!R.has(a.i))chosen[a.i]=a.P.find(v=>!R.has(v));
 const K=own.reduce((s,l,r)=>s+Number(crit[r]&&truth(l)&&R.has(Math.abs(l)-1)),0);
 const forest=Array.from({length:n},()=>[]);for(let i=0;i<n;i++)if(chosen[i]>=0)forest[chosen[i]].push(i);
 const seen=new Set(),trees=[];
 for(const u of roots){
  const T=[u];for(let p=0;p<T.length;p++)for(const v of forest[T[p]])T.push(v);
  for(const v of T){if(seen.has(v)||!R.has(v))throw Error('forest');seen.add(v);}
  trees.push(T);
 }
 if(seen.size!==R.size)throw Error('closure exact');
 return {R,K,trees};
}
function D(T){return rows.reduce((s,r)=>s+Number(!r.some(a=>a>0?T.has(a-1):!T.has(-a-1))),0);}
let R=new Set(Array.from({length:n},(_,i)=>i));const hist=[];
for(let it=0;it<=n;it++){
 const s=solve(R),c=closure(s.own);if([...c.R].some(v=>!R.has(v)))throw Error('shrink');
 hist.push({it,R:R.size,next:c.R.size,K:c.K,roots:c.trees.length,sizes:c.trees.map(t=>t.length),
  DflipAll:D(c.R),Dtrees:c.trees.map(t=>D(new Set(t))),flips:[...c.R].sort((a,b)=>a-b)});
 if(c.R.size===R.size)break;R=c.R;
}
console.log(JSON.stringify({h,originalD:D(new Set()),hist},null,2));
