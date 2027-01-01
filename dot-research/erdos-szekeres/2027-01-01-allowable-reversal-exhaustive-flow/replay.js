function costFlow(n,build,cap){
 let N=n,S=N-2,T=N-1,A=Array.from({length:N},()=>[]);function add(u,v,c,w){let a={to:v,c,w,rev:A[v].length},b={to:u,c:0,w:-w,rev:A[u].length};A[u].push(a);A[v].push(b)}build(add,S,T);
 let totals=[0],ans=0;for(let k=0;k<cap;k++){let d=Array(N).fill(1e9),q=[S],inQ=Array(N).fill(false),prev=[],edge=[];d[S]=0;inQ[S]=true;for(let h=0;h<q.length;h++){let u=q[h];inQ[u]=false;for(let e of A[u])if(e.c&&d[u]+e.w<d[e.to]){d[e.to]=d[u]+e.w;prev[e.to]=u;edge[e.to]=e;if(!inQ[e.to]){q.push(e.to);inQ[e.to]=true}}}
 if(d[T]===1e9)break;for(let v=T;v!==S;v=prev[v]){let e=edge[v];e.c--;A[v][e.rev].c++}ans+=d[T];totals.push(ans)}
 return totals
}
function pathF(G){let n=G.u.length;return costFlow(2*n+2,(add,S,T)=>{add(S,T,n,0);for(let i=0;i<n;i++){add(S,2*i,1,-G.u[i]);add(2*i,2*i+1,1,0);add(2*i+1,T,1,-G.v[i]);for(let j=i+1;j<n;j++)add(2*i+1,2*j,1,1-G.H[i][j])}},n).map(x=>-x)}
function coverF(G){let n=G.u.length,b=G.u.reduce((s,x,i)=>s+x+G.v[i],0);let T=costFlow(2*n+2,(add,S,T)=>{for(let i=0;i<n;i++){add(S,i,1,0);add(n+i,T,1,0);for(let j=i+1;j<n;j++)add(i,n+j,1,G.v[i]+G.u[j]-G.H[i][j]+1)}},n-1);return [0,...Array.from({length:n},(_,i)=>b-T[n-1-i])]}

function fromEvents(n,E){let run=E=>{let A=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j?0:-1e6));for(let [i,j] of E)for(let k=0;k<=i;k++)if(A[k][i]>=0)A[k][j]=Math.max(A[k][j],A[k][i]+1);return A};let U=run(E),C=run(E.slice().reverse());return{U,C,H:U.map((r,i)=>r.map((x,j)=>x+C[i][j])),u:U.map((r,j)=>Math.max(...U.map(r=>r[j]))),v:C.map(r=>Math.max(...r))}}
function tripleSystem(n){let E=[],id=Array.from({length:n},()=>Array(n).fill(-1)),T=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){id[i][j]=E.length;E.push([i,j])}for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++)T.push([id[i][j],id[i][k],id[j][k]]);return{E,T}}
function topo(S,mask){
 let n=S.E.length,d=new Uint8Array(n),A=Array.from({length:n},()=>[]);
 for(let i=0;i<S.T.length;i++){let [a,b,c]=S.T[i];if(mask&(1n<<BigInt(i)))[a,c]=[c,a];A[a].push(b);A[b].push(c);d[b]++;d[c]++}
 let q=[];for(let i=0;i<n;i++)if(!d[i])q.push(i);for(let h=0;h<q.length;h++)for(let j of A[q[h]])if(--d[j]===0)q.push(j);return q.length===n?q.map(i=>S.E[i]):null
}
function classify(n,limit=1e9){let S=tripleSystem(n),Q=[0n],valid=new Set(Q),invalid=new Set(),tested=0,qtests=0,incs=0,adj=0,coverFail=null,incrementFail=null;for(let h=0;h<Q.length&&h<limit;h++){let mask=Q[h],E=topo(S,mask),G=fromEvents(n,E),F=pathF(G),C=coverF(G),W=Array.from({length:n},(_,i)=>i),where=W.slice();for(let [a,b] of E){let j=where[a],k=where[b];if(k!==j+1)throw Error("not adjacent");W[j]=b;W[k]=a;where[a]=k;where[b]=j;adj++}
 if(W.some((x,i)=>x!==n-1-i))throw Error("not reverse");
 for(let q=1;q<=n;q++){qtests++;if(F[q]!==C[q]&&!coverFail)coverFail={n,q,E,F,C,mask:String(mask)};if(q*2<=n){incs++;if(F[q*2]-F[q]<n-q&&!incrementFail)incrementFail={n,q,E,F,C,mask:String(mask)};}}
 for(let j=0;j<S.T.length;j++){let z=mask^(1n<<BigInt(j));if(valid.has(z)||invalid.has(z))continue;tested++;if(topo(S,z)){valid.add(z);Q.push(z)}else invalid.add(z)}
 if(coverFail&&incrementFail)break;}
 return{n,valid:Q.length,processed:Math.min(Q.length,limit),invalid:invalid.size,tests:tested,qtests,incs,adj,coverFail,incrementFail}
}

function run(mode="default"){
 let nmax=mode==="small"?5:7,results=[];for(let n=3;n<=nmax;n++)results.push(classify(n));let E=[[1,3],[0,3],[0,2],[2,3],[1,2],[0,1]],G=fromEvents(4,E),F=pathF(G),C=coverF(G);
 if(F[1]!==4||C[1]!==3)throw Error("arbitrary edge order counterexample");
 if(results.some(x=>x.coverFail||x.incrementFail))throw Error("allowable conjecture fails at census");
 return{mode,results,invalidOrderCounterexample:{n:4,E,F,C}}
}
if(typeof module!=="undefined")module.exports={run};
if(typeof require!=="undefined"&&require.main===module)console.log(JSON.stringify(run(process.argv[2]||"default"),null,2));
