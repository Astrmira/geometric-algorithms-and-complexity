function physicalSphereAudit(Praw){
const P=Praw.map(p=>p.slice(0,3).map(BigInt)),n=P.length,N=n, V=Array.from({length:n},(_,i)=>i),Q=V.concat([N]),all=(1<<(n+1))-1,old=(1<<n)-1,C=(n,k)=>{if(k<0||n<k)return 0;let r=1;for(let i=1;i<=k;i++)r=r*(n+1-i)/i;return r},ch=(V,k)=>{let r=[];function f(i,S){if(S.length===k){r.push(S.slice());return}for(let j=i;j<=V.length-(k-S.length);j++){S.push(V[j]);f(j+1,S);S.pop()}}f(0,[]);return r},bit=q=>q.reduce((s,i)=>s|1<<i,0),ids=m=>Q.filter(i=>m&1<<i),pc=m=>{let c=0;for(;m;m&=m-1)c++;return c};
const stats={rawFourDet:0,rawFiveDet:0,rawSpherePower:0,rawPlaneSides:0,augFiveDet:0,augSixCircuit:0,circuitResidual:0,blockerSupports:0,dualFacetSubsets:0,dualFaceVisits:0,hLinkChecks:0,physicalPlaneCoeffChecks:0,augPlaneChecks:0,physicalTraceChecks:0};
function det(A){A=A.map(r=>r.slice());let s=1n,b=1n;for(let k=0;k<A.length-1;k++){let j=k;while(j<A.length&&!A[j][k])j++;if(j===A.length)return 0n;if(j!==k){[A[j],A[k]]=[A[k],A[j]];s=-s}let p=A[k][k];for(let i=k+1;i<A.length;i++)for(let j=k+1;j<A.length;j++){let q=p*A[i][j]-A[i][k]*A[k][j];if(q%b)throw Error("nonexact");A[i][j]=q/b}for(let i=k+1;i<A.length;i++)A[i][k]=0n;b=p}return s*A[A.length-1][A.length-1]}
let Y=P.map(p=>p.concat([1n])), L=P.map(p=>p.concat([p.reduce((s,x)=>s+x*x,0n),1n])), X=P.map((p,i)=>p.map(x=>2n*x).concat([L[i][3]-1n,L[i][3]+1n])).concat([[0n,0n,0n,1n,1n]]),O4=new Map(),L5=new Map(),A5=new Map();
function signedLast(map,A,j){let m=bit(A)|1<<j,sg=A.filter(i=>i>j).length%2?-1n:1n;return sg*map.get(m)}
for(let a of ch(V,4)){let d=det(a.map(i=>Y[i]));stats.rawFourDet++;if(!d)return{skipped:"raw coplanar",labels:a};O4.set(bit(a),d)}
for(let a of ch(V,5)){let d=det(a.map(i=>L[i]));stats.rawFiveDet++;if(!d)return{skipped:"raw cospherical",labels:a};L5.set(bit(a),d)}
for(let a of ch(Q,5)){let d=det(a.map(i=>X[i]));stats.augFiveDet++;if(!d)throw Error("aug gp");A5.set(bit(a),d)}
let F=new Array(n-3).fill(0),G=new Array(n-2).fill(0),FX=new Array(n-2).fill(0),edge=new Set(),hull=new Set(),rawCaps=Array.from({length:Math.floor(n/2)+1},()=>new Set()),augCaps=Array.from({length:rawCaps.length},()=>new Set());
function add(Caps,a,q){for(let s=q;;s=(s-1)&q){let m=a|s,k=pc(m);if(k<Caps.length&&!(m&1<<N))Caps[k].add(m);if(!s)break}}
for(let a of ch(V,4)){let tet=bit(a),ori=O4.get(tet),inside=0;for(let j of V)if(!(tet&1<<j)){let z=signedLast(L5,a,j);stats.rawSpherePower++;if((z>0n)===(ori>0n))inside|=1<<j}F[pc(inside)]++;add(rawCaps,inside,tet);if(!inside)for(let p of ch(a,2))edge.add(bit(p))}
for(let a of ch(V,3)){let tri=bit(a),p=0,m=0;for(let j of V)if(!(tri&1<<j)){let z=signedLast(O4,a,j);stats.rawPlaneSides++;if(z>0n)p|=1<<j;else m|=1<<j}G[pc(p)]++;G[pc(m)]++;add(rawCaps,p,tri);add(rawCaps,m,tri);if(!p||!m)for(let j of a)hull.add(j)}
for(let a of ch(Q,4)){let tet=bit(a),p=0,m=0;for(let j of Q)if(!(tet&1<<j)){let z=signedLast(A5,a,j);if(z>0n)p|=1<<j;else m|=1<<j}FX[pc(p)]++;FX[pc(m)]++;add(augCaps,p,tet);add(augCaps,m,tet)}
for(let i=0;i<FX.length;i++){stats.augPlaneChecks++;let x=(F[i]||0)+(F[n-3-i]||0)+G[i];if(FX[i]!==x)throw Error("aug sphere/plane split")}
for(let k=0;k<rawCaps.length;k++){stats.physicalTraceChecks+=rawCaps[k].size;if(rawCaps[k].size!==augCaps[k].size||[...rawCaps[k]].some(x=>!augCaps[k].has(x)))throw Error("physical trace catalogue "+k)}
if(rawCaps[2].size!==edge.size||[...rawCaps[2]].some(x=>!edge.has(x))||rawCaps[1].size!==n||F[0]!==edge.size-n-hull.size+3)throw Error("Delaunay face counts");
let holes=ch(V,5).map(bit).filter(W=>!ch(ids(W),3).some(t=>rawCaps[3].has(bit(t))));return {n,F,G,FX,physicalPairs:edge.size,hullVertices:hull.size,triples:[...rawCaps[3]].sort((a,b)=>a-b),holes,stats};
}
// node baseline-replay.js input.json
const input=JSON.parse(require('fs').readFileSync(process.argv[2],'utf8')),r=physicalSphereAudit(input.P);if(r.triples.length!==input.expectedTriples||r.holes.join()!==input.expectedHoles.join())throw Error("baseline");console.log(JSON.stringify(r,null,2));
