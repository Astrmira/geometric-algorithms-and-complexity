// Same fixed actual old K7 inventory, no random sampling.
const rows=[[0,1,6],[6,7,11],[11,12,15],[15,16,18],[18,19,20],[20,4,5],[5,10,0],[0,3,8],[6,9,13],[11,14,17],[15,2,3],[18,8,9],[20,13,14],[5,17,2],[1,3,12],[7,9,16],[12,14,19],[16,2,4],[19,8,10],[4,13,1],[10,17,7]];
function gfNull(M,N){let rows=M.slice(),p=0,piv=[];for(let j=0;j<N;j++){let q=p;while(q<rows.length&&!((rows[q]>>BigInt(j))&1n))q++;if(q===rows.length)continue;[rows[q],rows[p]]=[rows[p],rows[q]];for(let i=0;i<rows.length;i++)if(i!==p&&((rows[i]>>BigInt(j))&1n))rows[i]^=rows[p];piv.push(j);p++}let G=[];let P=new Set(piv);for(let f=0;f<N;f++)if(!P.has(f)){let a=1n<<BigInt(f);for(let i=0;i<piv.length;i++)if((rows[i]>>BigInt(f))&1n)a^=1n<<BigInt(piv[i]);G.push(a)}return G}
function pop(x){let c=0;while(x){x&=x-1n;c++}return c}
function gfRank(R,N){return N-gfNull(R,N).length}
const N=rows.length,A=rows.map(R=>R.reduce((a,v)=>a^(1n<<BigInt(v)),0n)),T=Array(N).fill(0n);rows.forEach((R,i)=>R.forEach(v=>T[v]^=1n<<BigInt(i)));
if(rows.some(R=>R.length!==3||new Set(R).size!==3)||T.some(t=>pop(t)!==3)||new Set(A.map(String)).size!==N)throw Error('not proper cubic');
let G=gfNull(A,N),L=gfNull(T,N);
if(G.some(g=>A.some(r=>pop(g&r)%2))||L.some(l=>T.some(t=>pop(l&t)%2)))throw Error('null basis');
let C=L.map(l=>T.reduce((a,t,i)=>{let n=pop(l&t);if(n%2)throw Error('left');return a^(BigInt((n/2)%2)<<BigInt(i))},0n));
let H=C.map(c=>G.reduce((a,g,j)=>a^(BigInt(pop(c&g)%2)<<BigInt(j)),0n));
console.log(JSON.stringify({N,rankA:gfRank(A,N),d2:G.length,L:L.map(x=>x.toString(16)),G:G.map(x=>x.toString(16)),halfRows:C.map(x=>x.toString(16)),H:H.map(x=>x.toString(16)),rankH:gfRank(H,G.length),augmentedRank:gfRank(A.concat(C),N),mod4ChartDim:N-gfRank(A.concat(C),N)},null,2));
