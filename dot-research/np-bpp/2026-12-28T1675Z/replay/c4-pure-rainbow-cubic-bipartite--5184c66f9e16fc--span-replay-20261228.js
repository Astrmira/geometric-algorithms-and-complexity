function run(){
function rankp(A,p){let R=A.map(x=>x.map(v=>(v%p+p)%p)),n=R.length,m=R[0]?.length||0,r=0;for(let j=0;j<m&&r<n;j++){let i=r;while(i<n&&!R[i][j])i++;if(i===n)continue;[R[i],R[r]]=[R[r],R[i]];let a=1;while(a*R[r][j]%p!==1)a++;for(let k=j;k<m;k++)R[r][k]=R[r][k]*a%p;for(let i=r+1;i<n;i++)if(R[i][j]){let a=R[i][j];for(let k=j;k<m;k++)R[i][k]=(R[i][k]-a*R[r][k]%p+p)%p}r++}return r}
function gcd(a,b){if(a<0n)a=-a;if(b<0n)b=-b;while(b){let r=a%b;a=b;b=r}return a}
function rankQ(A){let R=A.map(x=>x.map(BigInt)),n=R.length,m=R[0]?.length||0,r=0;for(let j=0;j<m&&r<n;j++){let i=r;while(i<n&&!R[i][j])i++;if(i===n)continue;[R[i],R[r]]=[R[r],R[i]];for(let i=r+1;i<n;i++)if(R[i][j]){let a=R[i][j],b=R[r][j],g=0n;for(let k=j;k<m;k++){R[i][k]=b*R[i][k]-a*R[r][k];g=gcd(g,R[i][k])}if(g>1n)for(let k=j;k<m;k++)R[i][k]/=g}r++}return r}
function matrices(n,E,C){let A=Array.from({length:2*n},()=>Array(E.length).fill(0)),Z=Array.from({length:n},()=>Array(E.length).fill(0));E.forEach(([u,v],i)=>{A[u][i]=A[n+v][i]=Z[C[i]][i]=1});return{A,Z}}
function connected(n,E){let a=Array.from({length:2*n},()=>[]);for(let [u,v] of E){a[u].push(n+v);a[n+v].push(u)}let S=new Set([0]),Q=[0];for(let j=0;j<Q.length;j++)for(let v of a[Q[j]])if(!S.has(v)){S.add(v);Q.push(v)}return S.size===2*n}
function verify(n,E,C){let {A,Z}=matrices(n,E,C);if(new Set(E.map(e=>e.join(','))).size!==3*n||A.some(a=>a.reduce((s,x)=>s+x,0)!==3)||Z.some(a=>a.reduce((s,x)=>s+x,0)!==3))throw Error('cubic');for(let i=0;i<n;i++){let J=E.map((_,j)=>j).filter(j=>C[j]===i);if(new Set(J.map(j=>E[j][0])).size!==3||new Set(J.map(j=>E[j][1])).size!==3)throw Error('color matching')}return{A,Z}}
function matchings(n,E){let adj=Array.from({length:n},()=>[]);E.forEach(([u],i)=>adj[u].push(i));let M=[];function dfs(i,S,A){if(i===n){M.push(A.slice());return}for(let a of adj[i])if(!S.has(E[a][1])){S.add(E[a][1]);A.push(a);dfs(i+1,S,A);S.delete(E[a][1]);A.pop()}}dfs(0,new Set,[]);return M}
function cnt(n,C,M){let a=Array(n).fill(0);for(let i of M)a[C[i]]++;return a}
function pm(n,E,force,forbid){let L=Array(n).fill(-1),R=Array(n).fill(-1),fix=new Set;for(let i of force){let [u,v]=E[i];if(forbid.has(i)||L[u]>=0||R[v]>=0)return null;L[u]=i;R[v]=i;fix.add(v)}
let adj=Array.from({length:n},()=>[]);E.forEach(([u,v],i)=>{if(!forbid.has(i)&&!fix.has(v))adj[u].push(i)});
function aug(u,seen){for(let i of adj[u]){let v=E[i][1];if(seen.has(v))continue;seen.add(v);if(R[v]<0||aug(E[R[v]][0],seen)){R[v]=i;return true}}return false}
for(let u=0;u<n;u++)if(L[u]<0&&!aug(u,new Set))return null;let M=R.slice().sort((i,j)=>E[i][0]-E[j][0]);if(M.some(i=>i<0||forbid.has(i))||[...force].some(i=>!M.includes(i))||new Set(M.map(i=>E[i][0])).size!==n)throw Error('matching');return M}
function colorBasis(A,Z,p){let B=A.slice(),r=rankp(B,p),J=[];for(let i=0;i<Z.length;i++){let R=rankp([...B,Z[i]],p);if(R>r){B.push(Z[i]);J.push(i);r=R}}return J}
let counts={controls:0,pmBranches:0,pmFeasible:0,parityProfiles:0,countProfiles:0,rank2Smaller:0,rank3Unsat:0,rainbow:0,noRainbow:0};
function control(n,E,C,name,full=true){let {A,Z}=verify(n,E,C),M=matchings(n,E),profiles=M.map(B=>cnt(n,C,B)),opt=Math.min(...profiles.map(x=>x.filter(c=>!c).length)),rQ=rankQ([...A,...Z])-rankQ(A),rs=[2,3,5].map(p=>colorBasis(A,Z,p).length),consistent3=rankp([...A,...Z],3)===rankp([...A,...Z].map(v=>[...v,1]),3);counts.controls++;if(rs[0]<rQ)counts.rank2Smaller++;if(!consistent3)counts.rank3Unsat++;if(opt===0)counts.rainbow++;else counts.noRainbow++;
let ids=[0,1,2].map(p=>colorBasis(A,Z,[2,3,5][p]));
for(let z of [0,2]){let p=[2,3,5][z],J=ids[z],seen=new Map;for(let a of profiles){let b=a.map(x=>x%p),k=J.map(j=>b[j]).join(','),v=b.join(',');if(seen.has(k)&&seen.get(k)!==v)throw Error('profile quotient');seen.set(k,v)}if(p===2)counts.parityProfiles+=seen.size;else counts.countProfiles+=seen.size;}
if(full){function solve(J,masks,mode){let best=n+1,branches=0,feasible=0;let G=J.map(c=>E.map((_,i)=>i).filter(i=>C[i]===c));
function dfs(j,F,X){if(j===J.length){branches++;let Q=pm(n,E,F,X);if(!Q)return;feasible++;let a=cnt(n,C,Q),d=mode==='rainbow'?a.filter(x=>x!==1).length:mode==='parity'?a.filter(x=>!(x%2)).length:a.filter(x=>!x).length;if(mode==='rainbow'&&d)throw Error('parity basis result not rainbow');best=Math.min(best,d);return}for(let m of masks){let f=new Set(F),x=new Set(X);for(let b=0;b<3;b++)if(m>>b&1)f.add(G[j][b]);else x.add(G[j][b]);dfs(j+1,f,x)}}
dfs(0,new Set,new Set);counts.pmBranches+=branches;counts.pmFeasible+=feasible;return best}
let q=solve(ids[0],[1,2,4],'rainbow');if((q===0)!==(opt===0))throw Error('rainbow solver');let d=solve(ids[2],[0,1,2,3,4,5,6,7],'deficit');if(d!==opt)throw Error('exact deficit solver');let e=solve(ids[0],[0,1,2,3,4,5,6,7],'parity'),eo=Math.min(...profiles.map(a=>a.filter(x=>!(x%2)).length));if(e!==eo||eo<opt||eo>2*opt)throw Error('parity deficit')}
return{name,n,matchings:M.length,opt,rankQ:rQ,rank2:rs[0],rank3:rs[1],rank5:rs[2],consistent3,connected:connected(n,E)}
}
let stat={graphs:0,cycles:0,multigraphDecompositions:0,extractedMatchings:0,integerCoordinateChecks:0,fieldRankChecks:0,randomLargeCirculations:0};
function decomp(n,E,cap){let d=Array(2*n).fill(0);E.forEach(([u,v],i)=>{if(cap[i]<0)throw Error('negative multiplicity');d[u]+=cap[i];d[n+v]+=cap[i]});if(!d.every(x=>x===d[0]))throw Error('not regular');let q=d[0],M=[];while(q--){let X=new Set(cap.map((v,i)=>v===0?i:-1).filter(i=>i>=0)),A=pm(n,E,new Set,X);if(!A)throw Error('integral Hall decomposition');for(let e of A)cap[e]--;M.push(A);stat.extractedMatchings++}if(cap.some(Boolean))throw Error('unused multiedges');stat.multigraphDecompositions++;return M}
function circulations(n,E){let p=Array.from({length:2*n},(_,i)=>i),tree=Array.from({length:2*n},()=>[]),chords=[];function f(i){while(p[i]!==i){p[i]=p[p[i]];i=p[i]}return i}
E.forEach(([u,w],i)=>{let v=n+w,a=f(u),b=f(v);if(a===b)chords.push(i);else{p[a]=b;tree[u].push([v,i]);tree[v].push([u,i])}});
let Z=[];for(let e of chords){let [u,w]=E[e],v=n+w,Q=[u],prev=new Map([[u,null]]);for(let i=0;i<Q.length;i++)for(let [z,j] of tree[Q[i]])if(!prev.has(z)){prev.set(z,[Q[i],j]);Q.push(z)}
let path=[],a=v;while(a!==u){let [b,j]=prev.get(a);path.push(j);a=b}path.reverse();let z=E.map(()=>0);z[e]=1;path.forEach((j,i)=>z[j]=i%2?1:-1);Z.push(z)}
return Z}
function all(n,E,C){let{A,Z}=verify(n,E,C),K=circulations(n,E);if(K.length!==E.length-rankQ(A)||rankQ(K)!==K.length)throw Error('cycle rank');let I=E.map(()=>1),ref=decomp(n,E,I.slice());
let F=K.map(h=>Z.map(z=>z.reduce((s,x,i)=>s+x*h[i],0)));
for(let h of K){if(A.some(a=>a.reduce((s,x,i)=>s+x*h[i],0)))throw Error('noncirculation');let plus=decomp(n,E,h.map(x=>1+x)),v=E.map(()=>0);for(let A of plus)for(let i of A)v[i]++;for(let A of ref)for(let i of A)v[i]--;if(v.some((x,i)=>x!==h[i]))throw Error('cycle decomposition');stat.cycles++;stat.integerCoordinateChecks+=h.length}
for(let t=0;t<3;t++){let h=E.map((_,i)=>K.reduce((s,h,j)=>s+((3*j+t*5)%9-4)*h[i],0)),q=Math.max(1,...h.map(x=>Math.abs(x))),P=decomp(n,E,h.map(x=>q+x)),N=decomp(n,E,h.map(()=>q)),v=E.map(()=>0);for(let A of P)for(let i of A)v[i]++;for(let A of N)for(let i of A)v[i]--;if(v.some((x,i)=>x!==h[i]))throw Error('integer decomposition');stat.randomLargeCirculations++;stat.integerCoordinateChecks+=v.length}
if(rankQ(F)!==rankQ([...A,...Z])-rankQ(A))throw Error('rational image');stat.fieldRankChecks++;for(let p of [2,3,5,7,11]){if(rankp(F,p)!==rankp([...A,...Z],p)-rankp(A,p))throw Error('field image');stat.fieldRankChecks++}stat.graphs++;
}
let E4=[];for(let s=0;s<3;s++)for(let i=0;i<4;i++)E4.push([i,(i+s)%4]);all(4,E4,[0,0,0,1,1,2,2,2,3,3,1,3]);all(4,E4,[0,0,0,1,1,2,2,3,3,3,1,2]);all(4,E4,[0,0,1,1,1,2,0,3,3,3,2,2]);
let E6=[[0,3],[1,2],[2,5],[3,4],[4,0],[5,1],[0,0],[1,4],[2,3],[3,1],[4,2],[5,5],[0,4],[1,1],[2,0],[3,3],[4,5],[5,2]],C6=[5,4,1,0,4,4,1,2,0,2,2,0,3,5,3,3,5,1];
for(let m=1;m<=3;m++){let E=[],C=[];for(let j=0;j<m;j++)for(let i=0;i<E6.length;i++){let[u,v]=E6[i];E.push([j*6+u,(i===0?(j+1)%m:j)*6+v]);C.push(j*6+C6[i])}all(6*m,E,C)}
for(let n of [5,7,9,11]){let E=[],C=[];for(let s of [-1,0,1])for(let i=0;i<n;i++){E.push([i,(i+s+n)%n]);C.push((i+2*s+n)%n)}all(n,E,C)}
for(let L of [2,3,4,5]){let E=[],C=[],s=[0,1,0];for(let t=0;t<3;t++)for(let j=0;j<3;j++)for(let u=0;u<L;u++){let v=t===1?(u+s[j])%L:u,c=(6-j-(t===2?1:0))%3,w=t===1?(v+1)%L:u;E.push([t*L+u,j*L+v]);C.push(c*L+w)}all(3*L,E,C)}
return stat;}
if(typeof console!=='undefined') console.log(JSON.stringify(run()));
