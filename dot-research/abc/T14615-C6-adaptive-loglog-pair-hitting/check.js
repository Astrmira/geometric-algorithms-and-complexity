function pers(G){let n=G.length;for(let a=1;a<n-1;a++)for(let b=a+2;b<n-1;b++)if(G[a][b]){let ok=false;for(let x=a+1;x<b;x++)if(G[a][x]&&G[x][b]){ok=true;break}if(!ok)return false}
for(let a=1;a<n-1;a++)for(let b=a+1;b<n-1;b++)for(let c=b+1;c<n-1;c++)if(G[a][c])for(let d=c+1;d<n-1;d++)if(G[b][d]&&!G[a][d])return false;return true}
function xi(G){let n=G.length,F=[];for(let v=1;v<n-1;v++)for(let w=v+1;w<n-1;w++)if(G[v][w]){let a=v-1;while(!G[a][w])a--;let d=w+1;while(!G[v][d])d++;F.push([a,v,w,d])}return F}

function ck(x,m){if(!x)throw Error(m)}
function rec(r){if(r===1)return [[false]];let A=rec(r-1),m=A.length,k=2*m+1,b=m,G=Array.from({length:k},()=>Array(k).fill(false));function edge(i,j){if(i!==j)G[i][j]=G[j][i]=true}
for(let i=0;i<m;i++)for(let j=i+1;j<m;j++)if(A[i][j]){edge(i,j);edge(b+1+i,b+1+j)}
for(let i=0;i<m;i++){edge(i,b);edge(b,b+1+i);for(let j=i;j<m;j++)edge(i,b+1+j)}
return G}
function aug(G){let k=G.length;return Array.from({length:k+2},(_,i)=>Array.from({length:k+2},(_,j)=>i!==j&&(i===0||j===0||i===k+1||j===k+1||G[i-1][j-1])))}
function audit(G){let k=G.length,bar=0,X=0,edges=0;for(let a=0;a<k;a++){if(a<k-1)ck(G[a][a+1],"path");for(let b=a+1;b<k;b++)if(G[a][b]){edges++;if(b>a+1){bar++;let ok=false;for(let x=a+1;x<b;x++)if(G[a][x]&&G[x][b]){ok=true;break}ck(ok,"bar")}}}
for(let a=0;a<k;a++)for(let b=a+1;b<k;b++)for(let c=b+1;c<k;c++)if(G[a][c])for(let d=c+1;d<k;d++)if(G[b][d]){X++;ck(G[a][d],"X")}
return {edges,bar,X}}
function test(r){let G=rec(r),k=G.length,A=aug(G),a=audit(G),F=xi(A),L=new Set(F.map(t=>t.slice(0,2).join(','))),R=new Set(F.map(t=>t.slice(2).join(','))),f=(r-1)*2**(r-1);ck(L.size===f&&R.size===f,"count");ck(F.every(t=>t.some((v,i)=>i&&v===t[i-1]+1)),"parity");ck(G.every((row,i)=>row.every((v,j)=>v===G[k-1-i][k-1-j])),"reflection");ck(!L.has((k-1)+','+k)&&Array.from({length:k-1},(_,i)=>i).every(i=>L.has(i+','+(i+1))),"adjacency");return {r,k,N:k+2,...a,tetra:F.length,left:L.size,right:R.size,union:new Set([...L,...R]).size,parity:true}}

function inter(a,b){return a[0]<b[0]&&b[0]<a[1]&&a[1]<b[1]||b[0]<a[0]&&a[0]<b[1]&&b[1]<a[1]}
function compat(A,B){let all=[...new Set(A.concat(B))].sort((a,b)=>a-b);for(let p of [0,1]){let j=0;for(let x of all){let C=(j+p)%2?B:A;if(C.includes(x))j++;if(j>=5)return false}}return true}

function adapt(N,F){let E=new Set,stats={nodes:0,maxDepth:0,base:0,coarse:0,coarsePairTests:0,shadowPairTests:0,localClassTests:0,addedOccurrences:0,maxNodeRatio:0};
function pair(a,b){return a+','+b}
function add(a,b){E.add(pair(a,b))}
function comb2(F){let out=[];for(let i=0;i<F.length;i++)for(let j=i+1;j<F.length;j++)out.push([F[i],F[j]]);return out}
function dfs(l,r,H,d){if(!H.length)return;let n=r-l;stats.nodes++;stats.maxDepth=Math.max(stats.maxDepth,d);
if(n<=4){stats.base++;for(let i=l;i<r;i++)for(let j=i+1;j<r;j++){add(i,j);stats.addedOccurrences++}return}
let B=Math.ceil(Math.sqrt(n)),cuts=Array.from({length:B+1},(_,i)=>l+Math.floor(i*n/B)),where=Array(n),local=Array.from({length:B},()=>[]),P=Array.from({length:B},()=>[new Set,new Set]),C=new Map,addCount=0;
for(let j=0;j<B;j++)for(let x=cuts[j];x<cuts[j+1];x++)where[x-l]=j;
for(let t of H){let g=t.map(x=>where[x-l]),U=[...new Set(g)];stats.localClassTests++;if(U.length===1){local[U[0]].push(t);continue}if(U.length===4){let key=g.join(',');ck(!C.has(key),"coarse duplicate");C.set(key,g);add(t[0],t[1]);addCount++;continue}
for(let j of U){let S=t.filter(x=>where[x-l]===j);if(S.length<2)continue;let lside=g[0]<j,rside=g[g.length-1]>j;for(let [a,b] of comb2(S)){if(lside)P[j][0].add(pair(a,b));if(rside)P[j][1].add(pair(a,b))}}}
let A=[...C.values()];stats.coarse+=A.length;ck(A.length<=B*(B-1)/2,"coarse bound");for(let i=0;i<A.length;i++)for(let j=i+1;j<A.length;j++){stats.coarsePairTests++;ck(compat(A[i],A[j]),"coarse not proper")}
for(let j=0;j<B;j++)for(let p=0;p<2;p++){let V=[...P[j][p]].map(s=>s.split(',').map(Number));ck(V.length<=2*(cuts[j+1]-cuts[j]),"outerplanar size");for(let i=0;i<V.length;i++)for(let k=i+1;k<V.length;k++){stats.shadowPairTests++;ck(!inter(V[i],V[k]),"shadow crossing")}for(let [a,b] of V){add(a,b);addCount++}}
ck(addCount<=6*n,"node bound");stats.maxNodeRatio=Math.max(stats.maxNodeRatio,addCount/n);stats.addedOccurrences+=addCount;
for(let j=0;j<B;j++)dfs(cuts[j],cuts[j+1],local[j],d+1)}
dfs(0,N,F,0);for(let T of F)ck(comb2(T).some(([a,b])=>E.has(pair(a,b))),"miss");
let G=Array.from({length:N},()=>new Set());for(let s of E){let [a,b]=s.split(',').map(Number);G[a].add(b);G[b].add(a)}
let rem=new Set(Array.from({length:N},(_,i)=>i)),I=[];while(rem.size){let a=-1,deg=Infinity;for(let b of rem){let d=[...G[b]].filter(v=>rem.has(v)).length;if(d<deg){a=b;deg=d}}I.push(a);rem.delete(a);for(let b of G[a])rem.delete(b)}let S=new Set(I);ck(F.every(T=>!T.every(x=>S.has(x))),"independent");
return {N,tetra:F.length,pairs:E.size,greedyIndependent:I.length,...stats}}
let out=[];for(let r=2;r<=7;r++){let G=rec(r),F=xi(aug(G));out.push({r,...adapt(G.length+2,F)})}
let rows=["2305843009213693950","2301321267644394405","2292277784505797419","2274193016706615861","2238023481125029929","2165965884922842079","2021850692518462113","1733620307709690723","1733338815553077927","1732775831239970287","1732775762519427585","1732775625078404671","1732775625078384641","1732775625078396931","1732775624939973247","1732775625082502911","1732775625081126913","1732775625079226371","1732775350201122823","1732775350204071951","1732775350064677887","1732773151044634623","1732773151301943295","1732773151261065223","1732773151152013343","1732773151126847551","1732768753189388415","1732768753072979967","1732775899280965631","1732775853646938119","1732775838077681679","1732775767747592223","1732775860626260031","1732775783853719679","1732775878879871231","1731647611909177855","1731647720893973503","1731643230505666559","1731651373763919871","1731646426229768193","1731637080380932099","1731649209102237695","1729393664142082047","1733875960932990975","1732311355886665729","1731730813747200003","1732399316816887815","1732557646491287567","1732346540258754815","1733278926119109119","1155745084826714111","2303586811353497599","2209015617225228289","2078411228031483907","1776670052997660679","2267562412381044751","1911778041818775583","979532918953082943","772367336094040191","1728256357003427839","720575940379279359"].map(BigInt),k=rows.length-1,G=Array.from({length:k},(_,i)=>Array.from({length:k},(_,j)=>!!(rows[i+1]&(1n<<BigInt(j+1)))));audit(G);out.push({r:"greedy persistent bank",...adapt(k+2,xi(aug(G)))});
console.log(JSON.stringify(out,null,2));
