// Independent actual K3,3 edge XOR-quartet + one soft clause, blind parity parser and simultaneous planes.
function run(){const n=6,edges=[];for(let u=0;u<3;u++)for(let v=3;v<6;v++)edges.push([u,v]);const N=n+edges.length,rows=[];
for(let j=0;j<edges.length;j++){const [u,v]=edges[j],p=n+j,scope=[u,v,p];for(let w=0;w<8;w++){let x=w&1,y=(w>>1)&1,z=(w>>2)&1;if((x^y^z)!==0)rows.push({scope,forbid:w})}let x=j%2,y=(j>>1)&1;rows.push({scope,forbid:x+2*y+4*(x^y)})}
const groups=new Map();for(const r of rows){let k=r.scope.join(",");if(!groups.has(k))groups.set(k,[]);groups.get(k).push(r)}
let eq=[],soft=[];for(const [k,g] of groups){let parity=[0,0];for(const r of g){let p=(r.forbid^(r.forbid>>1)^(r.forbid>>2))&1;parity[p]++}const bad=parity.indexOf(4);if(bad<0||g.length!==5)throw Error("parser");eq.push(g[0].scope);soft.push(g.find(r=>((r.forbid^(r.forbid>>1)^(r.forbid>>2))&1)!==bad))}
let m=eq.map(r=>r.reduce((s,i)=>s^(1<<i),0)),piv=[],rank=0;for(let j=0;j<N;j++){let b=1<<j,k=rank;while(k<m.length&&!(m[k]&b))k++;if(k===m.length)continue;[m[k],m[rank]]=[m[rank],m[k]];for(let i=0;i<m.length;i++)if(i!==rank&&(m[i]&b))m[i]^=m[rank];piv.push(j);rank++}
let free=Array.from({length:N},(_,i)=>i).filter(i=>!piv.includes(i)),norm=Array(N).fill(0);free.forEach((v,i)=>norm[v]=1<<i);piv.forEach((v,i)=>{for(const f of free)if(m[i]&(1<<f))norm[v]^=norm[f]});let planes=soft.map(r=>new Set(r.scope.map(v=>norm[v]))),lines=new Set();for(let i=0;i<planes.length;i++)for(let j=i+1;j<planes.length;j++){let a=[...planes[i]].filter(v=>planes[j].has(v));if(a.length===1)lines.add(a[0])}
if(lines.size!==n||planes.some(p=>[...p].filter(v=>lines.has(v)).length!==2))throw Error("simultaneous planes");
let exact=0,small=0;for(let w=0;w<1<<N;w++){let bad=rows.some(r=>r.scope.reduce((s,v,j)=>s|(((w>>v)&1)<<j),0)===r.forbid);if(!bad)exact++}for(let w=0;w<1<<n;w++){let bad=edges.some(([u,v],j)=>((w>>u)&1)===(j%2)&&((w>>v)&1)===((j>>1)&1));if(!bad)small++}
if(exact!==small)throw Error("2SAT count");return {n,N,physicalRows:rows.length,blindGroups:groups.size,parityRank:rank,chartDim:free.length,recoveredLines:lines.size,planes:planes.length,exact,truth2CNFCount:small,fullPhysicalWordChecks:1<<N,scope:"actual finite raw XOR quartet chart, exact count, not generic rank2"};
}
run()
