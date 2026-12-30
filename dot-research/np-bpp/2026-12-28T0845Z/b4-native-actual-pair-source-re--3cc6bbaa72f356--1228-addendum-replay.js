// Fixed K4/K33 same projected pair cores: exhaustive quotient classes vs coordinate covers.
function assert(x,s){if(!x)throw Error(s)}
function parts(a){if(!a.length)return [[]];const [v,...u]=a;return parts(u).flatMap(P=>[[[v],...P],...P.map((_,i)=>P.map((B,j)=>j===i?[v,...B]:B))]);}
function run(name,d,E){let stats=[];for(let k=0;k<=d;k++){let bestCoordinate=0,bestClass=0,checks=0;
 for(let mask=0;mask<1<<d;mask++){let Z=[...Array(d).keys()].filter(i=>(mask>>i)&1),other=[...Array(d).keys()].filter(i=>!Z.includes(i));if(Z.length<=k)bestCoordinate=Math.max(bestCoordinate,E.filter(([u,v])=>Z.includes(u)||Z.includes(v)).length);
 for(let P of parts(other)){let cost=Z.length+P.reduce((s,a)=>s+a.length-1,0);if(cost>k)continue;checks++;let F=[...Z,...P.flatMap(B=>B.slice(1))],hit=E.filter(([u,v])=>Z.includes(u)||Z.includes(v)||P.some(B=>B.includes(u)&&B.includes(v))),cov=E.filter(([u,v])=>F.includes(u)||F.includes(v));assert(F.length===cost&&hit.every(e=>cov.includes(e)),'coordinate dominance');bestClass=Math.max(bestClass,hit.length);}}
 assert(bestClass===bestCoordinate,'max exact');stats.push({k,bestCoordinate,bestClass,unhit:E.length-bestClass,checks,completeLower:name==='K4'?(d-k)*(d-k-1)/2:null});}
 return {name,d,M:E.length,stats};
}
return [run('K4',4,Array.from({length:4},(_,i)=>Array.from({length:3-i},(_,j)=>[i,i+j+1])).flat()),run('K33',6,Array.from({length:3},(_,i)=>Array.from({length:3},(_,j)=>[i,3+j])).flat())];