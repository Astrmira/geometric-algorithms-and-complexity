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


function L(G,J){if(!J.length)return 0;let z=G.u[J[0]]+G.v[J.at(-1)];for(let k=1;k<J.length;k++)z+=G.H[J[k-1]][J[k]]-1;return z}
function partitions(n){let A=[],J=[];function rec(i){if(i===n){A.push(J.slice());return}for(let h=0;h<J.length;h++){J[h]|=1<<i;rec(i+1);J[h]^=1<<i}J.push(1<<i);rec(i+1);J.pop()}rec(0);return A}
function checkInsert(E,PP){
 let n=Math.max(...E.flat())+1,G=fromEvents(n,E),tests=0,baseTests=0;
 for(let i=0;i<n;i++){
 let I=Array.from({length:n},(_,j)=>j).filter(j=>j!==i),Q=fromEvents(n-1,E.filter(([a,b])=>a!==i&&b!==i).map(([a,b])=>[a-(a>i),b-(b>i)])),best=coverF(Q),LQ=[],LG=[],aug=[];
 for(let M=1;M<(1<<(n-1));M++){let J=Array.from({length:n-1},(_,j)=>j).filter(j=>M&(1<<j)),P=J.map(j=>I[j]);LQ[M]=L(Q,J);LG[M]=L(G,P);aug[M]=L(G,[...P,i].sort((a,b)=>a-b))-LG[M]}
 for(let J of PP){let z=0,w=0,d=-1e9;for(let M of J){z+=LQ[M];w+=LG[M];d=Math.max(d,aug[M])}baseTests++;if(z!==best[J.length])continue;tests++;if(w+d<z)throw Error("finite insertion fails")}
 }
 return{tests,baseTests}
}
function enumInsert(n){let S=tripleSystem(n),Q=[0n],valid=new Set(Q),invalid=new Set(),P=partitions(n-1),tests=0,baseTests=0;
 for(let h=0;h<Q.length;h++){let m=Q[h],E=topo(S,m),r=checkInsert(E,P);tests+=r.tests;baseTests+=r.baseTests;
 for(let t=0;t<S.T.length;t++){let z=m^(1n<<BigInt(t));if(valid.has(z)||invalid.has(z))continue;if(topo(S,z)){valid.add(z);Q.push(z)}else invalid.add(z)}}
 return{n,classes:Q.length,allPartitionsChecked:baseTests,optimalPartitionInsertions:tests}
}
function area(P,i,j,k){return(P[j][0]-P[i][0])*(P[k][1]-P[i][1])-(P[k][0]-P[i][0])*(P[j][1]-P[i][1])}
function physical(P){
 let n=P.length,E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)E.push([i,j]);E.sort(([a,b],[c,d])=>{let z=(P[b][1]-P[a][1])*(P[d][0]-P[c][0])-(P[d][1]-P[c][1])*(P[b][0]-P[a][0]);return z<0n?-1:z>0n?1:a-c||b-d});return E
}
function actualCounter(){
 let yy=[911706,834104,812285,957965,472491,812475,363300,234590,152133],zz=yy.slice();zz[4]=481962;let P=yy.map((y,x)=>[BigInt(x),BigInt(y)]),R=zz.map((y,x)=>[BigInt(x),BigInt(y)]),n=P.length,i=4,flip=[],tri=0;
 for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)for(let c=b+1;c<n;c++){let x=area(P,a,b,c),y=area(R,a,b,c);if(!x||!y)throw Error("GP");tri+=2;if((x>0n)!==(y>0n))flip.push({triple:[a,b,c],before:String(x),after:String(y)})}
 if(flip.length!==1||flip[0].triple.join(",")!=="4,7,8")throw Error("not isolated braid");
 let I=Array.from({length:n},(_,j)=>j).filter(j=>j!==i),Q=fromEvents(n-1,physical(P.filter((_,j)=>j!==i))),A=fromEvents(n,physical(P)),B=fromEvents(n,physical(R)),J=[[1,2,3,8],[0,5,6,7]],score=X=>({old:J.map(j=>L(X,j)),augmented:J.map(j=>L(X,[...j,i].sort((a,b)=>a-b)))});
 let opt=-1,optima=[],hist={};
 for(let M=1;M<(1<<(n-2));M++){let X=[],Y=[];for(let h=0;h<I.length;h++)(M&(1<<h)?X:Y).push(h);if(!X.length||!Y.length)continue;let v=L(Q,X)+L(Q,Y);if(v<opt)continue;let paths=[X.map(j=>I[j]),Y.map(j=>I[j])],a=paths.map(x=>L(A,x)),b=paths.map(x=>L(A,[...x,i].sort((a,b)=>a-b))),z=Math.max(a[0]+b[1],a[1]+b[0]);if(v>opt){opt=v;optima=[]}optima.push({paths,z})}
 for(let x of optima)hist[x.z]=(hist[x.z]||0)+1;
 if(opt!==14||optima.length!==36||hist[13]!==1||score(A).augmented.join(",")!=="6,6"||score(B).augmented.join(",")!=="7,6")throw Error("counter");
 return{points:P.map(x=>x.map(String)),modified:R.map(x=>x.map(String)),triChecks:tri,flip,omitted:i,paths:J,deletedOptimum:opt,old:score(A),modifiedScores:score(B),optimalTwoPartitions:optima.length,extensionHistogram:hist,badPartition:optima.find(x=>x.z<opt),oneGood:optima.find(x=>x.z>=opt),fullFlowA:pathF(A),fullCoverA:coverF(A),fullFlowB:pathF(B),fullCoverB:coverF(B)}
}
function run(mode="default"){let nmax=mode==="small"?5:7;return{mode,classes:Array.from({length:nmax-2},(_,i)=>enumInsert(i+3)),counterexample:actualCounter()}}
if(typeof module!=="undefined")module.exports={run};
if(typeof require!=="undefined"&&require.main===module)console.log(JSON.stringify(run(process.argv[2]||"default"),null,2));
