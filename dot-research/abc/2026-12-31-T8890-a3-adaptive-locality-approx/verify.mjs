let assertions=0;const A=(x,m='assert')=>{assertions++;if(!x)throw Error(m)};
let seed=0x0e351b6f;function rand(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
function floorDiv(a,b){let q=a/b,r=a%b;if(r<0n)q--;return q}
const d2=(a,b)=>{let x=a[0]-b[0],y=a[1]-b[1];return x*x+y*y},pair=(i,j)=>i<j?i+','+j:j+','+i;
function setup(P,K,M){const n=P.length,D=P.map(p=>P.map(q=>d2(p,q))),all=[];
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)all.push([i,j]);const rK=P.map((_,i)=>D[i].filter((_,j)=>j!==i).sort((a,b)=>a<b?-1:a>b?1:0)[K-1]);
 const max=(x,y)=>x>y?x:y;let span=0n,min=null;for(let [i,j]of all){span=max(span,max(P[i][0]>P[j][0]?P[i][0]-P[j][0]:P[j][0]-P[i][0],P[i][1]>P[j][1]?P[i][1]-P[j][1]:P[j][1]-P[i][1]));if(min===null||D[i][j]<min)min=D[i][j]}
 let S=1n;while(S<=4n*span)S*=2n;let L=0,pow=1n;while(2n*S*S>=min*pow*pow){L++;pow*=2n}
 function cell(i,l,j,k){let a=BigInt(M),t=2n**BigInt(l);return floorDiv((P[i][0]*a-BigInt(j)*S)*t,a*S)+','+floorDiv((P[i][1]*a-BigInt(k)*S)*t,a*S)}
 function leaves(j,k){let classes=new Map();for(let i=0;i<n;i++){let c=cell(i,0,j,k);if(!classes.has(c))classes.set(c,[]);classes.get(c).push(i)}let ans=[];
  function rep(v,l){if(v.length<=K){ans.push(v);return}A(l<L,'finite minsep leaf');let C=new Map();for(let i of v){let c=cell(i,l+1,j,k);if(!C.has(c))C.set(c,[]);C.get(c).push(i)}for(let s of C.values())rep(s,l+1)}
  for(let v of classes.values())rep(v,0);let id=Array(n).fill(-1);ans.forEach((s,l)=>s.forEach(i=>id[i]=l));A(id.every(i=>i>=0));A(ans.every(s=>s.length<=K));return{ans,id}}
 return{D,all,rK,S,L,cell,leaves}
}
let geometric={banks:0,shifts:0,pairProbability:0,eligibleChecks:0,residuePermutations:0,KMax:0};
for(let bank=0;bank<90;bank++){
 let n=6+rand(20),K=2+rand(Math.min(8,n-2)),M=[5,7,9,11][rand(4)],P=[],seen=new Set();
 while(P.length<n){let i=P.length,scale=2n**BigInt(bank%3===0?rand(10):0),p=[BigInt(rand(40)-20)*scale,BigInt(rand(40)-20)*scale],key=p.join(',');if(!seen.has(key)){seen.add(key);P.push(p)}}
 let G=setup(P,K,M),counts=Array(G.all.length).fill(0);geometric.KMax=Math.max(geometric.KMax,K);
 for(let l=0;l<=G.L;l++){let residues=new Set();for(let j=0;j<M;j++)residues.add((BigInt(j)*2n**BigInt(l))%BigInt(M));A(residues.size===M);geometric.residuePermutations++}
 let fine=G.all.map(([i,j])=>{let r=G.rK[i]>G.rK[j]?G.rK[i]:G.rK[j],l=0;while(l<G.L&&8n*G.S*G.S>=r*(2n**BigInt(l+1))**2n)l++;A(8n*G.S*G.S>=r*(2n**BigInt(l))**2n);return l});
 for(let j=0;j<M;j++)for(let k=0;k<M;k++){let {id}=G.leaves(j,k);geometric.shifts++;G.all.forEach(([u,v],i)=>{if(id[u]!==id[v]){counts[i]++;A(G.cell(u,fine[i],j,k)!==G.cell(v,fine[i],j,k),'eligible fine level separation');geometric.eligibleChecks++}})}
 G.all.forEach(([u,v],i)=>{let r=G.rK[u]>G.rK[v]?G.rK[u]:G.rK[v],ex=BigInt(counts[i]-2*M);if(ex>0n)A(ex*ex*r<=16n*BigInt(M)**4n*G.D[u][v],'exact risk probability');geometric.pairProbability++});
 geometric.banks++;
}
function localModel(P,D,all){
 const n=P.length,mandatory=new Set(),adj=Array.from({length:n},()=>[]);
 for(let i=0;i<n;i++){let min=D[i].filter((_,j)=>i!==j).reduce((a,b)=>a<b?a:b);for(let j=0;j<n;j++)if(j!==i&&D[i][j]===min)mandatory.add(pair(i,j))}
 for(let [i,j]of all)if(mandatory.has(pair(i,j))){adj[i].push(j);adj[j].push(i)}
 const residual=all.filter(([i,j])=>!mandatory.has(pair(i,j))),dem=P.map((_,i)=>P.map((_,j)=>j).filter(t=>i!==t&&!adj[i].some(w=>D[w][t]<D[i][t]))),greedy=P.map((_,i)=>{
  let T=dem[i].slice(),out=[];while(T.length){let k=T.reduce((a,b)=>D[i][a]<=D[i][b]?a:b);out.push(k);T=T.filter(t=>D[k][t]>=D[i][t])}
  A(out.length<=4,'planar greedy residual ≤4');return out
 });
 function covered(i,F){return dem[i].every(t=>F.some(([a,b])=>a===i?D[b][t]<D[i][t]:b===i?D[a][t]<D[i][t]:false))}
 function valid(F){return P.every((_,i)=>covered(i,F))}
 return{mandatory,residual,dem,greedy,covered,valid}
}
let alg={banks:0,shifts:0,exactOptMasks:0,localMasks:0,pointFeasible:0,strictTies:0,residualBound:0,optimumCrossComparisons:0};
for(let bank=0;bank<36;bank++){
 let n=5+rand(3),K=2+rand(n-2),M=5,P=[],seen=new Set();
 while(P.length<n){let v=[BigInt(rand(9)-4),BigInt(rand(9)-4)],key=v.join(',');if(!seen.has(key)){P.push(v);seen.add(key)}}
 const G=setup(P,K,M),L=localModel(P,G.D,G.all);if(P.some((_,i)=>{let di=G.D[i].filter((_,j)=>i!==j),m=di.reduce((a,b)=>a<b?a:b);return di.filter(x=>x===m).length>1}))alg.strictTies++;
 let O=null;
 for(let m=0;m<2**L.residual.length;m++){
  let F=L.residual.filter((_,i)=>(m>>>i)&1);if(O&&F.length>=O.length)continue;alg.exactOptMasks++;
  if(L.valid(F))O=F;
 }
 A(O!==null);const Opt=L.mandatory.size+O.length;let cross=0,best=Infinity;
 for(let j=0;j<M;j++)for(let k=0;k<M;k++){
  const {ans,id}=G.leaves(j,k);let objective=0,edges=new Map();
  for(const V of ans){
   const F=L.residual.filter(([i,j])=>V.includes(i)&&V.includes(j));let bestF=null,bad=[],cost=Infinity;
   for(let mask=0;mask<2**F.length;mask++){
    const S=F.filter((_,i)=>(mask>>>i)&1),B=V.filter(i=>!L.covered(i,S)),c=S.length+B.reduce((sum,i)=>sum+L.greedy[i].length,0);alg.localMasks++;
    if(c<cost){cost=c;bestF=S;bad=B}
   }
   objective+=cost;
   for(const [u,v] of bestF)edges.set(pair(u,v),[u,v]);
   for(const i of bad)for(const t of L.greedy[i])edges.set(pair(i,t),[i,t])
  }
  const output=[...edges.values()];A(L.valid(output),'actual graph all residual strict rows');A(output.length<=objective);alg.pointFeasible++;
  const X=O.filter(([u,v])=>id[u]!==id[v]).length;cross+=X;
  A(L.mandatory.size+objective<=Opt+7*X,'comparator cost');alg.optimumCrossComparisons++;alg.shifts++;best=Math.min(best,L.mandatory.size+objective)
 }
 A(BigInt(best-Opt)*BigInt(M*M)<=BigInt(7*cross));alg.residualBound++;alg.banks++;
}
let lines={banks:0,crossRequires:0,feasibleRows:0};
for(let m of [5,8,12,20]){const D=1000n,P=[];for(let x of [0n,D])for(let y=0;y<m;y++)P.push([x,BigInt(y)]);
 let G=setup(P,3,5),L=localModel(P,G.D,G.all);
 A(L.mandatory.size===2*(m-1));const matching=Array.from({length:m},(_,i)=>[i,m+i]);A(L.valid(matching));lines.feasibleRows+=P.length;
 for(let i=0;i<2*m;i++){const t=i<m?i+m:i-m;A(L.dem[i].includes(t));A(P.every((_,j)=>j===i||Math.floor(i/m)!==Math.floor(j/m)||G.D[j][t]>=G.D[i][t]));lines.crossRequires++}
 for(const [u,v] of matching)A(16n*G.D[u][v]>G.rK[u]&&16n*G.D[u][v]>G.rK[v]);
 lines.banks++;
}
console.log(JSON.stringify({assertions,geometric,alg,lines},null,2));
