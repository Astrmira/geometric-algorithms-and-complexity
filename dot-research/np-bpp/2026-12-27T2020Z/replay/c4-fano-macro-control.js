// Independent rank3 Fano macro retile control on actual 147-row cubic base, no random lift.
function run(){
const x=3;const lines=[];for(let a=1;a<8;a++)for(let b=a+1;b<8;b++){const c=a^b;if(c>b)lines.push([a,b,c]);}
const rows=[],slots=Array.from({length:8},()=>[]);for(const line of lines)for(let k=0;k<x;k++){let r=[];for(const c of line){const a=rows.length*3+r.length;r.push(a);slots[c].push(a)}rows.push(r)}
let N=rows.length*3;const hubs=[];for(let c=1;c<=7;c++){const ss=slots[c],s=ss.length/3,inc=Array.from({length:2*s},()=>[]);for(let i=0;i<s;i++)for(let j=0;j<3;j++){const a=ss[3*i+j];inc[i].push(a);inc[s+(i+(j===2?1:0))%s].push(a)}for(const edges of inc){const p=N++,q=N++;hubs.push({c,p,q,edges});for(const a of edges)rows.push([a,p,q])}}
const deg=Array(N).fill(0);for(const r of rows)for(const a of r)deg[a]++;if(N!==147||rows.length!==N||deg.some(d=>d!==3)||rows.some(r=>new Set(r).size!==3))throw Error("not cubic");
let m=rows.map(r=>r.reduce((s,i)=>s^(1n<<BigInt(i)),0n)),piv=[],rank=0;for(let j=0;j<N;j++){let b=1n<<BigInt(j),k=rank;while(k<N&&!(m[k]&b))k++;if(k===N)continue;[m[k],m[rank]]=[m[rank],m[k]];for(let i=0;i<N;i++)if(i!==rank&&(m[i]&b))m[i]^=m[rank];piv.push(j);rank++}
const free=Array.from({length:N},(_,i)=>i).filter(i=>!piv.includes(i)),normal=Array(N).fill(0n);free.forEach((v,i)=>normal[v]=1n<<BigInt(i));piv.forEach((v,i)=>{for(const f of free)if(m[i]&(1n<<BigInt(f)))normal[v]^=normal[f]});
const core=slots.slice(1).map(ss=>normal[ss[0]]);if(new Set(core).size!==7||core.includes(0n))throw Error("core");
let spans=new Set([0n]);for(const a of core)for(const b of [...spans])spans.add(a^b);if(spans.size!==8)throw Error("rank");
let mass=new Map(),retile=new Map();const add=(map,a,k)=>map.set(a,(map.get(a)||0)+k);normal.forEach(a=>add(mass,a,1));hubs.forEach(h=>[normal[h.edges[0]],normal[h.p],normal[h.q]].forEach(a=>add(retile,a,1)));core.forEach(a=>add(retile,a,x));if([...mass].some(([a,k])=>retile.get(a)!==k)||mass.size!==retile.size)throw Error("mass");
const parity=(a)=>{let z=0;while(a){z^=1;a&=a-1n}return z};let values=[];for(let k=0;k<8;k++){const bits=Array(N).fill(0);for(let c=1;c<=7;c++){const val=1^parity(BigInt(c&k));slots[c].forEach(a=>bits[a]=val)}hubs.forEach(h=>{bits[h.p]=1-bits[h.edges[0]];bits[h.q]=0});const D=rows.filter(r=>r.reduce((s,a)=>s+bits[a],0)===3).length; if(rows.some(r=>r.reduce((s,a)=>s+bits[a],0)%2!==1))throw Error("odd");values.push({k,W:bits.reduce((s,b)=>s+b,0),D})}
return {N,rank,nullity:N-rank,coreRank:3,normalTypes:mass.size,macroBound:(N-hubs.length-x)/2,tripleOnlyBound:N/3,values,physicalChecks:N*8,scope:"base shared-pair cubic; exact odd lower, not arbitrary legal gap, no highgirth replay"};
}
run()
