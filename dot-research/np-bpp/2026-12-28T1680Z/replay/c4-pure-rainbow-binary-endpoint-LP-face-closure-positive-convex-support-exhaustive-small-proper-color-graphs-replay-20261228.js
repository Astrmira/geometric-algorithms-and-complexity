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
function supportWeights(profiles,I){
let m=I.length,n=profiles[0].length,R=[Array(m+1).fill(1n)];
for(let j=0;j<n;j++)R.push([...I.map(i=>BigInt(profiles[i][j])),1n]);
let p=0,where=[];
for(let j=0;j<m;j++){let i=p;while(i<R.length&&!R[i][j])i++;if(i===R.length)return null;[R[i],R[p]]=[R[p],R[i]];where[j]=p;
for(let q=0;q<R.length;q++)if(q!==p&&R[q][j]){let a=R[q][j],b=R[p][j],g=0n;for(let k=0;k<=m;k++){R[q][k]=b*R[q][k]-a*R[p][k];g=gcd(g,R[q][k])}if(g>1n)for(let k=0;k<=m;k++)R[q][k]/=g}p++}
if(R.some(a=>a.slice(0,m).every(x=>x===0n)&&a[m]!==0n))return null;
let L=where.map((i,j)=>{let a=R[i][m],b=R[i][j];if(b<0n){a=-a;b=-b}let g=gcd(a,b);return[a/g,b/g]});
if(L.some(([a,b])=>a<=0n||b<=0n))return null;let D=L.reduce((s,x)=>s*x[1],1n);
if(L.reduce((s,x)=>s+x[0]*(D/x[1]),0n)!==D)throw Error('weights sum');for(let j=0;j<n;j++)if(L.reduce((s,x,k)=>s+x[0]*(D/x[1])*BigInt(profiles[I[k]][j]),0n)!==D)throw Error('color mix');
return L}
let totals={controls:0,basicSupports:0,supportChecks:0,profileRankChecks:0,pinTests:0,deletions:0,forces:0,rounds:0,contradictions:0,uniqueRainbow:0,yes:0,no:0},examples=[];
function close(n,E,C,name){verify(n,E,C);let M=matchings(n,E),P=M.map(B=>cnt(n,C,B)),rays=P.filter(a=>a.every(x=>x===1)).length,Fs=[];
function dfs(I,start){if(I.length){totals.supportChecks++;let w=supportWeights(P,I);if(w)Fs.push({ids:I.slice(),w})}if(I.length>=n)return;for(let j=start;j<M.length;j++)dfs([...I,j],j+1)}
dfs([],0);if(!Fs.length)throw Error('uniform not feasible');totals.basicSupports+=Fs.length;
let allowed=new Set(M.map((_,i)=>i)),keep=Fs.slice(),rounds=0,deleted=[],forced=[],done=false,contradiction=false,emptyBoth=null;
while(!done&&!contradiction){rounds++;done=true;if(!keep.length){if(rays)throw Error('removed true target');contradiction=true;break}for(let e=0;e<E.length;e++){
let hit1=keep.some(S=>S.ids.every(i=>M[i].includes(e))),hit0=keep.some(S=>S.ids.every(i=>!M[i].includes(e)));totals.pinTests+=2;
if(!hit1&&!hit0){if(rays)throw Error('false contradiction');contradiction=true;emptyBoth=e;break}
if(!hit1){let changed=false;for(let i of [...allowed])if(M[i].includes(e)){allowed.delete(i);changed=true}if(changed){deleted.push(e);done=false}}
if(!hit0){let changed=false;for(let i of [...allowed])if(!M[i].includes(e)){allowed.delete(i);changed=true}if(changed){forced.push(e);done=false}}
if(!done)keep=keep.filter(S=>S.ids.every(i=>allowed.has(i)));if(!keep.length){if(rays)throw Error('target lost');contradiction=true;break}
}}
if(M.some((_,i)=>P[i].every(x=>x===1)&&!allowed.has(i)))throw Error('true rainbow lost');
totals.controls++;totals.deletions+=deleted.length;totals.forces+=forced.length;totals.rounds+=rounds;if(contradiction)totals.contradictions++;if(allowed.size===1&&rays)totals.uniqueRainbow++;if(rays)totals.yes++;else totals.no++;
let R={name,n,matchings:M.length,rainbow:rays,basicSupports:Fs.length,retainedMatchings:allowed.size,remainingSupports:keep.length,deleted,forced,rounds,contradiction,emptyBoth};
return R}
let E4=[];for(let s=0;s<3;s++)for(let i=0;i<4;i++)E4.push([i,(i+s)%4]);let C=Array(12).fill(-1),j0=0;
function dfs(S,j){if(j===4){let R=close(4,E4,C,'K44-'+j0++);if(R.contradiction||R.retainedMatchings<R.matchings)examples.push({...R,C:C.slice()});return}let a=0;while(S>>a&1)a++;let [u,v]=E4[a];for(let b=a+1;b<12;b++)if(!(S>>b&1)&&E4[b][0]!==u&&E4[b][1]!==v)for(let c=b+1;c<12;c++)if(!(S>>c&1)&&E4[c][0]!==u&&E4[c][1]!==v&&E4[c][0]!==E4[b][0]&&E4[c][1]!==E4[b][1]){C[a]=C[b]=C[c]=j;dfs(S|1<<a|1<<b|1<<c,j+1);C[a]=C[b]=C[c]=-1}}
dfs(0,0);let yesTrap=close(4,E4,[0,0,0,1,1,2,2,2,3,3,1,3],'YES-trap'),no4=close(4,E4,[0,0,0,1,1,2,2,3,3,3,1,2],'NO4');
let E6=[[0,3],[1,2],[2,5],[3,4],[4,0],[5,1],[0,0],[1,4],[2,3],[3,1],[4,2],[5,5],[0,4],[1,1],[2,0],[3,3],[4,5],[5,2]],C6=[5,4,1,0,4,4,1,2,0,2,2,0,3,5,3,3,5,1];let no6=close(6,E6,C6,'NO6');
return{totals,yesTrap,no4,no6,examples:examples.slice(0,6),changeExamples:examples.length};
}
if(typeof console!=='undefined') console.log(JSON.stringify(run()));
