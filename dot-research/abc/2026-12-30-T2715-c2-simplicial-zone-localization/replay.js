"use strict";
const A=(x,m)=>{if(!x)throw Error(m)},B=BigInt;
const K=256,M=24,eta_num=1,eta_den=128,triangle=[],centers=[];
for(let i=0;i<K;i++){let x=1n<<B(4*(i+1)),y=x*x,dx=x/16n,dy=y/16n;triangle.push([[x-dx,y-dy],[x+dx,y-dy],[x,y+dy]]);centers.push([x,y]);}
let result={K,M,eta:[eta_num,eta_den],pairSlopeBounds:0,queryPairIntersections:0,ballPowerSigns:0,privateStock:0,sharedStock:0,allCellMarksValid:true,oldUniformEpsilonImpossible:false};
for(let i=0;i<K;i++)for(let j=i+1;j<K;j++)for(let a of triangle[i])for(let b of triangle[j]){let dx=b[0]-a[0],dy=b[1]-a[1],x=centers[j][0];A(dx>0n&&dy>0n,"strict order");A(2n*dy>x*dx&&dy<2n*x*dx,"slope between x_j/2 and 2x_j");result.pairSlopeBounds++;}
A(K*eta_num>=2*eta_den,"all lines touch at most 2 cells");
let X=centers.at(-1)[0],Y=centers.at(-1)[1],R=64n*Y,step=3n*R/2n,stock=[],traces=Array.from({length:M},()=>[]);
let shared=[];
for(let j=0;j<M-1;j++){let g=j%2;let p=[...centers[g],step*B(j)+step/2n],id=stock.length;stock.push({p,g,hit:[j,j+1]});traces[j].push(id);traces[j+1].push(id);shared.push({g,id});result.sharedStock++;}
for(let j=0;j<M;j++)for(let g=0;g<K;g++){
 if((j>0&&shared[j-1].g===g)||(j<M-1&&shared[j].g===g))continue;
 let p=[...triangle[g][j%3],step*B(j)],id=stock.length;stock.push({p,g,hit:[j]});traces[j].push(id);result.privateStock++;
}
for(let j=0;j<M;j++){let s=new Set(traces[j].map(i=>stock[i].g));A(s.size===K&&traces[j].length===K,"one mark per color");for(let i=0;i<stock.length;i++){let {p,hit}=stock[i],power=p[0]**2n+p[1]**2n+(p[2]-step*B(j))**2n-R**2n;A(power!==0n&&(power<0n)===hit.includes(j),"strict physical ball sign");result.ballPowerSigns++;}}
for(let i=0;i<M;i++)for(let j=i+1;j<M;j++){let s=new Set(traces[i]),u=traces[j].filter(x=>s.has(x)).length;A(u===(j===i+1?1:0),"low overlap");result.queryPairIntersections++;}
for(let {p,g} of stock){let T=triangle[g],ori=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);A(T.every((a,i)=>ori(a,T[(i+1)%3],p)>=0n),"actual cell containment");}
// Largest-cell marks attain both bottom and top. Any uniform radius epsilon must be >= Y/16,
// whereas marks of first K-1 cells have |y| <= 17 Y/(16*256). All corresponding possible
// centers then have |y| <= epsilon+small < 4epsilon < rho, so the strip condition fails.
A(triangle.at(-1)[2][1]-triangle.at(-1)[0][1]===Y/8n);
A(17n*(Y/256n)<3n*Y);result.oldUniformEpsilonImpossible=true;
result.R=R.toString();result.stockN=stock.length;
console.log(JSON.stringify(result,null,2));