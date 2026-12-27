// Independent actual t=100 connected Latin modules plus three single-slot Fano grafts.
function run(){const t=100;let rows=[],N=9*t+21;for(let l=0;l<t;l++)for(let i=0;i<3;i++)for(let j=0;j<3;j++)rows.push([9*l+i,9*l+3+j,9*l+6+(i+j)%3]);for(let l=0;l<t-1;l++){let a=9*l+1,b=9*(l+1);[rows[a][2],rows[b][2]]=[rows[b][2],rows[a][2]]}
let lines=[];for(let a=1;a<8;a++)for(let b=a+1;b<8;b++){let c=a^b;if(c>b)lines.push([a,b,c])}
for(let k=0;k<3;k++){let off=9*t+7*k,start=rows.length;rows.push(...lines.map(r=>r.map(v=>off+v-1)));let a=9*k+2,b=start+lines.findIndex(r=>r.join()==="1,2,3"),j=rows[b].indexOf(off);[rows[a][2],rows[b][j]]=[rows[b][j],rows[a][2]]}
const deg=Array(N).fill(0),adj=Array.from({length:N},()=>[]);for(let j=0;j<rows.length;j++)for(const v of rows[j]){deg[v]++;adj[v].push(j)}if(rows.length!==N||deg.some(d=>d!==3)||rows.some(r=>new Set(r).size!==3)||new Set(rows.map(r=>r.slice().sort((a,b)=>a-b).join(","))).size!==N)throw Error("proper cubic");
let seen=new Set([0]),queue=[0];while(queue.length){const v=queue.pop();for(const j of adj[v])for(const w of rows[j])if(!seen.has(w)){seen.add(w);queue.push(w)}}if(seen.size!==N)throw Error("connected");
let amp=Math.sqrt(1.5*N/(9*t)),a=Array(N).fill(0);for(let l=0;l<t;l++)for(let i=0;i<3;i++){a[9*l+i]=amp;a[9*l+3+i]=-amp}if(rows.some(r=>Math.abs(r.reduce((s,v)=>s+a[v],0))>1e-10))throw Error("kernel");let e=rows.reduce((s,r)=>s+Math.abs(r.reduce((s,v)=>s+a[v]*a[v],0)-3),0),norm=a.reduce((s,v)=>s+v*v,0);let w=a.map(v=>+(v>Math.sqrt(2)*Math.cos(Math.PI/12)||v<Math.sqrt(2)*Math.cos(3*Math.PI/4))),W=w.reduce((s,v)=>s+v,0);const bad=w=>rows.reduce((s,r)=>s+(r.reduce((s,v)=>s+w[v],0)!==1?1:0),0),B=bad(w);
let min=8;for(let p=0;p<256;p++){let cost=lines.reduce((s,r)=>s+(r.reduce((s,v)=>s+((p>>((r.join()==="1,2,3"&&v===1)?7:v-1))&1),0)!==1?1:0),0);min=Math.min(min,cost)}
let add=N/3-W;for(let i=0;i<N&&add>0;i++)if(!w[i]){w[i]=1;add--}let legal=bad(w);
if(Math.abs(norm-N)>1e-7||Math.abs(e-126)>1e-7||B!==21||W!==300||min!==1||legal>42)throw Error("near");
return {t,N,degree3:true,connected:seen.size,energyL1:e,meanEnergy:e/N,normalizedNormSq:norm,rawW:W,rawBad:B,legalW:w.reduce((s,v)=>s+v,0),legalBad:legal,eachFanoMinBad:min,physicalChecks:N,scope:"actual low-girth connected near NO with vanishing relative gap; no hard fixed-gap claim"};
}
run()
