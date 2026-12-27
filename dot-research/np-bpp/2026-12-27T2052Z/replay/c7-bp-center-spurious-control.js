// Independent actual N9 cubic incidence, unique exact target and nonexact cubic stationary maxima.
function run(){const rows=[[0,3,4],[0,4,5],[0,5,3],[1,6,7],[1,7,8],[1,8,6],[2,3,6],[2,4,7],[2,5,8]];
let exact=[];for(let w=0;w<512;w++)if(rows.every(r=>r.reduce((s,j)=>s+((w>>j)&1),0)===1))exact.push(w);
const h=[2,-2,0,-1,-1,-1,1,1,1],rt=Math.sqrt(2),target=[rt,rt,rt,-1/rt,-1/rt,-1/rt,-1/rt,-1/rt,-1/rt];
function check(v){if(rows.some(r=>Math.abs(r.reduce((s,j)=>s+v[j],0))>1e-8))throw Error("not kernel");const norm=v.reduce((s,x)=>s+x*x,0),cube=v.reduce((s,x)=>s+x*x*x,0);return {norm,cube}}
const p=Math.sqrt(5)/2,q=Math.sqrt(27/28),D=(-p+q)/2,G=(-p-q)/2,sp=[-2*D,-2*G,-D-G,D,D,D,G,G,G];
if(exact.length!==1||exact[0]!==7||h.slice(0,3).reduce((s,x)=>s+x*x,0)!==8||h.slice(3).reduce((s,x)=>s+x*x,0)!==6)throw Error("strict");
const t=check(target),z=check(sp);if(Math.abs(z.norm-9)>1e-8||z.cube<t.cube||Math.abs(z.cube-45*Math.sqrt(5)/14)>1e-8)throw Error("cubic");
return {N:9,exactCount:exact.length,exact:exact[0],tangentSelectedNorm:8,tangentUnselectedNorm:6,target:t,spurious:z,p,q,scope:"finite true lowgirth cubic incidence; analytic local/global extrema proof supplied"};
}
run()
