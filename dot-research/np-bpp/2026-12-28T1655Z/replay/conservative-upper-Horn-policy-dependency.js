function dep(u){let {n,rows}=u,c=Array.from({length:n},()=>[0,0]);for(const r of rows)for(const[v,s]of r)c[v][s]++;let g=c.map(x=>x[0]<x[1]?0:1),R=[],C=[],H=[],F=[];for(const r of rows){let p=[],m=[];for(let[v,s]of r)(s===g[v]?p:m).push(v);if(p.length===3)R.push(p);else if(p.length===2)C.push([...m,...p]);else if(p.length===1)H.push([...m,...p]);else F.push(m)}
let upper=new Uint8Array(n),dep=Array(n).fill(0n),changed=true;for(let i=0;i<R.length;i++)for(let v of R[i]){upper[v]=1;dep[v]|=1n<<BigInt(i)}
while(changed){changed=false;for(let i=0;i<C.length;i++){let[a,b,c]=C[i];if(upper[a])for(let v of [b,c]){let d=dep[v]|dep[a]|1n<<BigInt(R.length+i);if(!upper[v]||d!==dep[v]){upper[v]=1;dep[v]=d;changed=true}}}for(let[a,b,v]of H)if(upper[a]&&upper[b]){let d=dep[v]|dep[a]|dep[b];if(!upper[v]||d!==dep[v]){upper[v]=1;dep[v]=d;changed=true}}}
function pop(z){let c=0;while(z){z&=z-1n;c++}return c}
let active=F.map((r,i)=>({r,i,dep:r.reduce((s,v)=>s|dep[v],0n),possible:r.every(v=>upper[v])})).filter(x=>x.possible);
let sizes=active.map(z=>pop(z.dep)).sort((a,b)=>a-b);
let privacy=active.map((x,i)=>{let oth=active.reduce((s,y,j)=>i===j?s:s|y.dep,0n);return pop(x.dep&~oth)});
return {seed:u.seed,R:R.length,C:C.length,H:H.length,F:F.length,active:active.length,sizes,privacy,union:pop(active.reduce((s,x)=>s|x.dep,0n)),masks:active.map(x=>({r:x.r,i:x.i,dep:x.dep.toString(16)}))}
}
if(typeof require!=="undefined"){const fs=require("fs"),s=JSON.parse(fs.readFileSync(process.argv[2],"utf8")).sources;console.log(JSON.stringify(s.map(dep),null,2));}
