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
let missing=ch(V,2).map(bit).filter(a=>!edge.has(a)),MH=V.filter(v=>!hull.has(v)).map(v=>bit([v,N])),R=new Map(missing.concat(MH).map(a=>[a,[]]));
for(let a of ch(Q,6)){let M=bit(a),lam=a.map((i,j)=>(j%2?-1n:1n)*A5.get(M^(1<<i))),s=bit(a.filter((_,i)=>lam[i]>0n));stats.augSixCircuit++;for(let t=0;t<5;t++){stats.circuitResidual++;if(lam.reduce((z,c,i)=>z+c*X[a[i]][t],0n))throw Error("aug circuit residual")}for(let A of [s,M^s])if(pc(A)===2){if(!R.has(A))throw Error("pair edge circuit");R.get(A).push(M^A);stats.blockerSupports++}}
let dim=n-5,sumA=new Array(n-3).fill(0),sumN=new Array(n-3).fill(0),inv=[];
function hp(f,dim){return Array.from({length:dim+1},(_,j)=>f.slice(0,j+1).reduce((a,v,i)=>a+v*((j-i)%2?-1:1)*C(dim-i,j-i),0))}
for(let [A,B] of R){if(!B.length)throw Error("no support");let U=B.reduce((s,x)=>s&x,all^A),u=pc(U),W=ids(all^A^U),q=W.length,faces=new Uint8Array(1<<q),f=new Array(dim+1).fill(0),fa=new Array(dim+1).fill(0),fl=new Array(dim).fill(0),idx=W.indexOf(N),Nbit=idx<0?0:1<<idx;
 for(let b of B){let Z=W.reduce((mask,v,j)=>mask|(b&1<<v?0:1<<j),0);if(pc(Z)!==dim)throw Error("dual facet rank");for(let s=Z;;s=(s-1)&Z){faces[s]=1;stats.dualFacetSubsets++;if(!s)break}}
 for(let s=0;s<faces.length;s++)if(faces[s]){stats.dualFaceVisits++;f[pc(s)]++;if(!(s&Nbit)){fa[pc(s)]++;if(Nbit&&faces[s|Nbit])fl[pc(s)]++}}
 let h=hp(f,dim),ha=hp(fa,dim),hl=Nbit?hp(fl,dim-1):[];
 if(f[dim]!==B.length||h[0]!==1||h[1]!==4-u||h.some((x,j)=>x!==h[dim-j]))throw Error("dual h");
 if(Nbit){for(let j=0;j<=dim;j++){stats.hLinkChecks++;if(h[j]!==ha[j]+(j?hl[j-1]:0))throw Error("h deletion identity")}}
 else if(h.join()!=ha.join())throw Error("essential or outside N");
 if(A&1<<N){for(let j=0;j<h.length;j++)sumN[j]+=h[j]}else for(let j=0;j<ha.length;j++)sumA[j]+=ha[j];
 inv.push({A,u,dim,dualVertices:q,northFacetVertex:!!Nbit,supports:B.length,f,fa,fl,h,ha,hl})
}
let g=(h,i)=>(h[i]||0)-(h[i-1]||0),pred=F.map((_,i)=>(i+1)*C(n,2)-2*n*C(i+2,2)+3*C(i+3,3)-g(sumA,i)+g(sumN,i));
for(let i=0;i<F.length;i++){stats.physicalPlaneCoeffChecks++;if(F[i]!==pred[i])throw Error("physical F identity "+i+" "+F[i]+" "+pred[i])}
return {n,F,G,FX,pred,physicalPairs:edge.size,hullVertices:hull.size,missingPairs:missing.length,missingNorthPairs:MH.length,sumA,sumN,ballCounts:rawCaps.map(s=>s.size),stats,inv};
}
// node sphere.js input.json > sphere-results.json
const Q=JSON.parse(require("fs").readFileSync(process.argv[2],"utf8"));console.log(JSON.stringify(Q.map(x=>({label:x.label,...physicalSphereAudit(x.P)})),null,2));
