function verify(src,cert){let out=[];for(let i=0;i<src.length;i++){const {n,rows,seed}=src[i],q=cert[i],count=Array.from({length:n},()=>[0,0]);for(const r of rows)for(const [v,s] of r)count[v][s]++;const gauge=count.map(x=>Number(x[1]<x[0])),R=[],C=[],H=[],F=[];for(let ri=0;ri<rows.length;ri++){let p=[],m=[];for(const[v,s]of rows[ri])(s===gauge[v]?p:m).push(v);if(p.length===3)R.push(p);else if(p.length===2)C.push([...m,...p]);else if(p.length===1)H.push([...m,...p]);else F.push(ri)}
const sizes=[...R.map(()=>3),...C.map(()=>2)],ids=[];let M=1;for(let s of sizes)ids.push(Array.from({length:s},(_,j)=>j?M++:-1));if(M!==q.M)throw Error("dimension");
for(const r of q.fullRows){if(!F.includes(r.row))throw Error("not an actual allnegative row");let basis=new Map;for(const word of r.witnesses){let p=Array.from(word,Number);if(p.length!==sizes.length||p.some((x,i)=>x<0||x>=sizes[i]))throw Error("illegal");
let x=0n;for(let i=0;i<R.length;i++)x|=1n<<BigInt(R[i][p[i]]);
while(true){let y=x;for(let i=0;i<C.length;i++){let[a,b,c]=C[i];if(x>>BigInt(a)&1n)y|=1n<<BigInt(p[R.length+i]?c:b)}for(let[a,b,c]of H)if((x>>BigInt(a)&1n)&&(x>>BigInt(b)&1n))y|=1n<<BigInt(c);if(y===x)break;x=y}
if(!rows[r.row].every(([v,s])=>Number(x>>BigInt(v)&1n)!==Number(s===gauge[v])))throw Error("not actual source violation");
let w=1n;for(let i=0;i<p.length;i++)if(p[i])w|=1n<<BigInt(ids[i][p[i]]);
while(w){let l=w&(-w),j=l.toString(2).length-1;if(basis.has(j))w^=basis.get(j);else{basis.set(j,w);break}}}
if(basis.size!==M||r.witnesses.length!==M)throw Error("not full rank");out.push({seed,row:r.row,M,rank:basis.size,actualRowViolations:r.witnesses.length})}}return out}

if(typeof require!=="undefined"){const fs=require("fs");const s=JSON.parse(fs.readFileSync(process.argv[2],"utf8")).sources;const c=JSON.parse(fs.readFileSync(process.argv[3],"utf8"));console.log(JSON.stringify(verify(s,c),null,2));}
