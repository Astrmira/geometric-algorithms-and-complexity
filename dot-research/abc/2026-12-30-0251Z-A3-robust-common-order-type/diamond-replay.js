/* Minimal same-order-type robust infeasibility with individually feasible scenes. */
const P=[[[0,-10],[60,0],[0,12],[-50,2]],[[0,-50],[12,0],[0,60],[-10,10]]],E=[];for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)E.push([i,j]);
const assert=x=>{if(!x)throw Error("assert")},o=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]),d=(a,b)=>(a[0]-b[0])**2+(a[1]-b[1])**2,bit=(a,b)=>1<<E.findIndex(([i,j])=>i===Math.min(a,b)&&j===Math.max(a,b));
let scenes=P.map(Q=>{for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)for(let k=j+1;k<4;k++)assert(o(Q[i],Q[j],Q[k])>0);let D=Q.map(a=>Q.map(b=>d(a,b))),ds=E.map(([i,j])=>D[i][j]);assert(new Set(ds).size===6);
let near=Q.map((_,i)=>Q.map((_,j)=>j).filter(j=>j!==i).sort((j,k)=>D[i][j]-D[i][k])[0]),F=near.reduce((z,j,i)=>z|bit(i,j),0),feasible=[];
for(let M=0;M<64;M++){if((M&bit(0,2))&&(M&bit(1,3)))continue;let ok=true;for(let s=0;s<4;s++)for(let t=0;t<4;t++)if(s!==t&&!Q.some((_,u)=>u!==s&&(M&bit(s,u))&&D[u][t]<D[s][t]))ok=false;if(ok){assert((M&F)===F);feasible.push(M)}}
assert(feasible.length);return {ds,near,F,feasible}});
assert((scenes[0].F&bit(0,2))&&(scenes[1].F&bit(1,3)));
assert(!scenes[0].feasible.some(M=>scenes[1].feasible.includes(M)));
let R={P,E,scenes,robustFeasible:0};
if(typeof module!=="undefined"&&module.exports)console.log(JSON.stringify(R,null,2));else{store("A3RobustDiamondResult",R);text(R)}
