// Independent actual paid-vs-exact graft carrier t=4,K=1, X=12.
function run(){const t=4,X=12;function body(types,copies,order){let rows=[],slots=new Map(),modeFirst={};for(const ty of types)for(let j=0;j<copies;j++){let r=[];for(const nm of ty){let a=rows.length*3+r.length;r.push(a);if(!slots.has(nm))slots.set(nm,[]);slots.get(nm).push(a);if(modeFirst[nm]===undefined)modeFirst[nm]=a}rows.push(r)}
let N=rows.length*3,hubs=[],attach={};for(const mode of order){const ss=slots.get(mode),s=ss.length/3,inc=Array.from({length:2*s},()=>[]);for(let i=0;i<s;i++)for(let j=0;j<3;j++){let a=ss[3*i+j];inc[i].push(a);inc[s+(i+(j===2?1:0))%s].push(a)}
for(let h=0;h<inc.length;h++){let p=N++,q=N++,edges=inc[h].slice().sort((a,b)=>a-b);hubs.push({mode,p,q});if(h===0)attach[mode]={row:rows.length,slot:edges[0],p};for(const a of edges)rows.push([a,p,q])}}
return {rows,N,slots,hubs,attach,modeFirst}}
const T=[["Z","B","B"],["A","C","G"],["A","D","H"],["B","C","D"]],types=[],order=["Z"];for(let i=0;i<t;i++){for(const ty of T)types.push(ty.map(n=>n==="Z"?n:n+i));for(const n of ["A","B","C","D","G","H"])order.push(n+i)}
const M=body([["A","B","C"]],X,["A","B","C"]),Q=body(types,3,order);
let N=M.N+Q.N,rows=M.rows.map(r=>r.slice()).concat(Q.rows.map(r=>r.map(a=>a+M.N)));
let a=M.attach.A,b=Q.attach.Z,rb=M.rows.length+b.row;rows[a.row][rows[a.row].indexOf(a.p)]=M.N+b.slot;rows[rb][rows[rb].indexOf(M.N+b.slot)]=a.p;
const deg=Array(N).fill(0);for(const r of rows)for(const v of r)deg[v]++;if(rows.length!==N||deg.some(d=>d!==3)||rows.some(r=>new Set(r).size!==3)||new Set(rows.map(r=>r.slice().sort((a,b)=>a-b).join(","))).size!==N)throw Error("cubic");
let mat=rows.map(r=>r.reduce((s,i)=>s^(1n<<BigInt(i)),0n)),piv=[],rank=0;for(let j=0;j<N;j++){let b=1n<<BigInt(j),k=rank;while(k<N&&!(mat[k]&b))k++;if(k===N)continue;[mat[k],mat[rank]]=[mat[rank],mat[k]];for(let i=0;i<N;i++)if(i!==rank&&(mat[i]&b))mat[i]^=mat[rank];piv.push(j);rank++}
let free=Array.from({length:N},(_,i)=>i).filter(i=>!piv.includes(i)),normal=Array(N).fill(0n);free.forEach((v,i)=>normal[v]=1n<<BigInt(i));piv.forEach((v,i)=>{for(const f of free)if(mat[i]&(1n<<BigInt(f)))normal[v]^=normal[f]});
let P=new Set([0n,normal[M.modeFirst.A],normal[M.modeFirst.B],normal[M.modeFirst.A]^normal[M.modeFirst.B]]);let hit=r=>r.some(v=>normal[v]!==0n&&P.has(normal[v]))||new Set(r.map(v=>normal[v]).filter(v=>v!==0n)).size<=1;
const mainHit=rows.slice(0,M.rows.length).every(hit),unhit=rows.filter(r=>!hit(r)).length/3,zeros=normal.filter(v=>v===0n).length;
let word=Array(N).fill(0);function assign(body,off,choose){for(const [mode,ss] of body.slots)for(const j of ss)word[off+j]=choose(mode);for(const h of body.hubs){word[off+h.p]=1-choose(h.mode);word[off+h.q]=0}}
assign(M,0,c=>+(c==="B"));assign(Q,M.N,c=>+(c==="Z"||c[0]==="D"||c[0]==="G"));
const D=rows.reduce((s,r)=>s+(r.reduce((a,v)=>a+word[v],0)!==1?1:0),0),W=word.reduce((s,v)=>s+v,0);
if(N!==420||rank!==287||zeros!==13||!mainHit||unhit>112||D||W!==140||normal[a.p]!==0n||normal[M.N+b.slot]!==0n)throw Error("graft control");
return {t,X,N,rank,nullity:N-rank,zeroNormals:zeros,mainHit,originalRetileUnhitMass:unhit,W,D,swappedNormalZero:true,physicalChecks:N,scope:"actual finite base only, no numeric highgirth lift or enumeration of 2^84 targets"}
}
run()
