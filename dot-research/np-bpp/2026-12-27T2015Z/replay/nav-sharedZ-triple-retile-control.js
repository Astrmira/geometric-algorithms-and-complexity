// Independent raw GF2 and fractional retile replay, three connected x=3 blocks sharing Z.
function run(){
const x=3,t=3,types=[["Z","B","B"],["A","C","G"],["A","D","H"],["B","C","D"]];
const rows=[],slots=new Map(),module=[];
for(let i=0;i<t;i++){const mp={};for(const type of types){for(let j=0;j<x;j++){let r=[];for(const nm of type){let k=nm==="Z"?nm:nm+i;let a=rows.length*3+r.length;r.push(a);if(!slots.has(k))slots.set(k,[]);slots.get(k).push(a);if(mp[nm]===undefined)mp[nm]=a;}rows.push(r)}}module.push(mp)}
let N=rows.length*3;const hubs=[];for(const [mode,ss] of slots){let s=ss.length/3,inc=Array.from({length:2*s},()=>[]);for(let i=0;i<s;i++)for(let j=0;j<3;j++){let a=ss[3*i+j];inc[i].push(a);inc[s+(i+(j===2?1:0))%s].push(a)}
for(const edges of inc){let p=N++,q=N++;hubs.push({mode,p,q});for(const a of edges)rows.push([a,p,q])}
}
if(rows.length!==N)throw Error("n");const degree=Array(N).fill(0);for(const r of rows){if(new Set(r).size!==3)throw Error("proper");for(const a of r)degree[a]++}if(degree.some(z=>z!==3)||new Set(rows.map(r=>r.slice().sort((a,b)=>a-b).join(","))).size!==N)throw Error("cubic distinct");
let mat=rows.map(r=>r.reduce((s,i)=>s^(1n<<BigInt(i)),0n)),piv=[],rank=0;for(let j=0;j<N;j++){let b=1n<<BigInt(j),k=rank;while(k<N&&!(mat[k]&b))k++;if(k===N)continue;[mat[k],mat[rank]]=[mat[rank],mat[k]];for(let i=0;i<N;i++)if(i!==rank&&(mat[i]&b))mat[i]^=mat[rank];piv.push(j);rank++}
let free=Array.from({length:N},(_,i)=>i).filter(i=>!piv.includes(i));let normal=Array(N).fill(0n);free.forEach((v,i)=>normal[v]=1n<<BigInt(i));piv.forEach((v,i)=>{for(const f of free)if(mat[i]&(1n<<BigInt(f)))normal[v]^=normal[f]});
for(const r of rows)if(r.reduce((s,i)=>s^normal[i],0n)!==0n)throw Error("chart");
const count=arr=>{let m=new Map();for(const a of arr)m.set(a,(m.get(a)||0)+1);return m};
let retile=rows.map(r=>r.map(a=>normal[a].toString())); // integer scaled weights 1 = original 1/3
const pins=[];for(let i=0;i<t;i++){let mp=module[i],z=normal[mp.Z],a=normal[mp.A],b=normal[mp.B],c=normal[mp.C],d=normal[mp.D],g=normal[mp.G],h=normal[mp.H];
if(z!==0n||a===0n)throw Error("nonvacuity");pins.push(a);
for(let j=0;j<x;j++){retile[12*i+j]=[z,a,a].map(String);retile[12*i+3+j]=[b,c,d].map(String);retile[12*i+6+j]=[b,g,h].map(String)}
}
const before=count(rows.flatMap(r=>r.map(a=>normal[a].toString()))),after=count(retile.flat());if(before.size!==after.size||[...before].some(([k,v])=>after.get(k)!==v))throw Error("retile multiplicity");if(retile.some(r=>r.reduce((s,v)=>s^BigInt(v),0n)!==0n))throw Error("nonodd");
const span=new Set([0n]);for(const a of pins)for(const b of [...span])span.add(a^b);
let maxD=0,words=0;for(let k=0;k<(1<<t);k++){const bits=Array(N).fill(0);for(const [mode,ss] of slots){let nm=mode[0],i=+mode.slice(1),C=(k>>i)&1;let val=nm==="Z"?1:nm==="A"||nm==="B"?0:nm==="C"||nm==="H"?C:1-C;for(const a of ss)bits[a]=val}for(const {mode,p,q} of hubs){bits[p]=1-bits[slots.get(mode)[0]];bits[q]=0}const D=rows.filter(r=>r.reduce((s,i)=>s+bits[i],0)!==1).length;maxD=Math.max(maxD,D);if(D||bits.reduce((a,b)=>a+b,0)!==N/3)throw Error("word");words++}
return {N,rank,d:N-rank,normalTypes:before.size,retileRows:retile.length,independentPinRank:Math.log2(span.size),modeBackfills:words,physicalChecks:words*N,maxD,scope:"actual connected finite raw cubic carrier, not logarithmic-girth replay or arbitrary solver"};
}
run()
