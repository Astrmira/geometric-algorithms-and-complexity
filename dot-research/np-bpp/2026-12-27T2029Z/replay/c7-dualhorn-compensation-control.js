// Independent n48/m80 actual balanced source, postmatching greatest conditional compensation.
function run(){let rows=[[[0,1],[2,1],[3,1]],[[1,1],[2,1],[3,1]],[[0,0],[1,1],[4,1]]],n=6;let cnt=Array.from({length:6},()=>[0,0]);for(const r of rows)for(const [v,b] of r)cnt[v][b]++;
let pads=0;for(let v=0;v<6;v++)for(let b=0;b<2;b++)for(let z=cnt[v][b];z<(b?2:3);z++){rows.push([[v,b],[n++,0],[n++,0]]);pads++}
for(let a=6;a<n;a+=3)for(const s of [3,6,1,4])rows.push([0,1,2].map(j=>[a+j,(s>>j)&1]));
const deg=Array.from({length:n},()=>[0,0]);for(const r of rows)for(const [v,b] of r)deg[v][b]++;if(n!==48||rows.length!==80||deg.some(d=>d[0]!==3||d[1]!==2))throw Error("physical");
function defect(w){let d=0;for(const r of rows)if(!r.some(([v,b])=>(v<6?((w>>v)&1):0)===b))d++;return d}
const direct=[2,18].map(defect),all=defect(63);let feasible=[0,0];for(let w=0;w<64;w++){if((w&2)&&(!(w&1)||(w&18)))feasible[0]++;if((w&18)===18)feasible[1]++}
if(defect(0)!==2||direct.some(x=>x!==1)||all!==0)throw Error("strict");
return {n,m:rows.length,pads,initial:2,direct,closure:all,feasibleRoleCharts:feasible,scope:"balanced source actual physical replay, fixed role provider chart, not general gain"};
}
run()
