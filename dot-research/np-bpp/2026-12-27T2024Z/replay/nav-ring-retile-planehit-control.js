// Raw 27-vertex grid block and cyclic two-incidence rerouting; exact GF2 rank.
function run(){
let base=[];for(let j=0;j<3;j++){for(let r=0;r<3;r++)base.push([0,1,2].map(c=>9*j+3*r+c));for(let c=0;c<3;c++)base.push([0,1,2].map(r=>9*j+3*r+c))}
base.push(...[[18,10,11],[3,13,5],[15,7,8],[0,12,24],[9,21,6],[1,22,25],[19,4,16],[2,23,17],[20,14,26]]);
function chart(rows,N){let m=rows.map(r=>r.reduce((s,i)=>s^(1n<<BigInt(i)),0n)),piv=[],rank=0;for(let j=0;j<N;j++){let b=1n<<BigInt(j),k=rank;while(k<N&&!(m[k]&b))k++;if(k===N)continue;[m[k],m[rank]]=[m[rank],m[k]];for(let i=0;i<N;i++)if(i!==rank&&(m[i]&b))m[i]^=m[rank];piv.push(j);rank++}
const free=Array.from({length:N},(_,i)=>i).filter(i=>!piv.includes(i)),normal=Array(N).fill(0n);free.forEach((v,i)=>normal[v]=1n<<BigInt(i));piv.forEach((v,i)=>{for(const f of free)if(m[i]&(1n<<BigInt(f)))normal[v]^=normal[f]});return {rank,normal}}
let results=[];for(let t of [1,2,3,5]){let rows=[];for(let i=0;i<t;i++)rows.push(...base.map(r=>r.map(a=>a+27*i)));for(let i=0;i<t;i++){let next=(i+1)%t;for(let ri of [0,4]){let a=ri===0?0:1;let idx=rows[27*i+ri].indexOf(27*i+a);if(idx<0)throw Error("edge absent");rows[27*i+ri][idx]=27*next+a}}
const N=27*t,deg=Array(N).fill(0);rows.forEach(r=>r.forEach(a=>deg[a]++));if(deg.some(d=>d!==3)||rows.some(r=>new Set(r).size!==3))throw Error("not cubic");
const {rank,normal}=chart(rows,N);if(rank!==N-2-2*t)throw Error("rank");
let P=new Set([0n,normal[0],normal[1],normal[0]^normal[1]]);
let columnsHit=true,privatePlanes=[];let privateSpan=new Set([0n]);
for(let i=0;i<t;i++){for(let c=0;c<3;c++){let rr=[0,1,2].map(r=>normal[27*i+3*r+c]);if(rr.every(a=>!P.has(a))||rr.reduce((s,a)=>s^a,0n)!==0n)columnsHit=false;}
let a=normal[27*i+3],b=normal[27*i+4];privatePlanes.push([a,b]);for(const v of [a,b])for(const z of [...privateSpan])privateSpan.add(z^v)}
let sameCopies=true;for(let i=0;i<t;i++)for(let c=0;c<9;c++)if(normal[27*i+c]!==normal[27*i+c+9]||normal[27*i+c]!==normal[27*i+c+18])sameCopies=false;
if(!columnsHit||!sameCopies||privateSpan.size!==2**(2*t))throw Error("separation");
let exact=0,oddChecks=0;for(let z=0;z<(1<<(N-rank));z++){let word=normal.map(a=>{let v=a&BigInt(z),b=1;while(v){b^=1;v&=v-1n}return b});let sum=word.reduce((s,b)=>s+b,0);let good=rows.reduce((n,r)=>n+(r.reduce((s,a)=>s+word[a],0)!==1?1:0),0)===0;if(good)exact++;if((sum===N/3)!==good)throw Error("exact weight");oddChecks+=N}if(exact!==3*2**t)throw Error("exact count");results.push({t,N,rank,d:N-rank,privateRank:Math.log2(privateSpan.size),retileHitRank:Math.log2(P.size),sameCopies,columnsHit,exact,oddChecks});
}
return results}
run()
