'use strict';
const ok=x=>{if(!x)throw Error('assertion');};
function run(){
 const R=1105;const xy=[];for(let x=-R;x<=R;x++){let y=Math.floor(Math.sqrt(R*R-x*x));if(x*x+y*y!==R*R)continue;
  for(let v of y?[y,-y]:[0])xy.push([x,v]);}
 const half=p=>(p[1]<0||p[1]===0&&p[0]<0)?1:0;
 xy.sort((a,b)=>half(a)-half(b)||Math.sign(b[0]*a[1]-a[0]*b[1]));
 let points=[],index=new Map(),keys=[],blockBy=[],seed=123457;
 let rng=m=>{seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed%m;};
 let add=p=>{let n=p.join(',');if(!index.has(n)){index.set(n,points.length);points.push(p);}return index.get(n);};
 for(let q=0;q<5;q++){let T=[];for(let [x,y] of xy)T.push(add(q===0?[x,y,0]:q===1?[x,0,y]:q===2?[0,x,y]:q===3?[x,y,613]:[x,y,-613]));keys.push(T);}
 const small=points.length;while(points.length<small+1900){let p=[rng(3201)-1600,rng(3201)-1600,rng(2201)-1100];
  // Do not insert any additional points on a catalog circle.
  const [x,y,z]=p;if(([0,613,-613].includes(z)&&x*x+y*y===R*R)||(y===0&&x*x+z*z===R*R)||(x===0&&y*y+z*z===R*R))continue;add(p);}
 for(let T of keys)for(let U of keys)if(T!==U)ok(T.filter(b=>U.includes(b)).length<=2);
 const k=100,b=6,alpha=.18,blocks=[];
 for(let z=0;z<keys.length;z++)for(let j=0;j+b<=keys[z].length;j+=b)blocks.push({z,labels:keys[z].slice(j,j+b)});
 let rows=[],reps=new Map,unique=new Set,maxOut=0,maxRemaining=0,power=0,miss=0,ties=0,heavy=0;
 for(let ct=0;ct<600;ct++){let c=[rng(3401)-1700,rng(3401)-1700,rng(2301)-1150];let d=points.map(p=>(p[0]-c[0])**2+(p[1]-c[1])**2+(p[2]-c[2])**2),v=d.slice().sort((a,b)=>a-b);
  let K=ct%3===0?k: k + (ct%4)*17;if(v[K-1]===v[K]){ties++;continue;}let r=v[K-1]+v[K],I=new Set;d.forEach((q,i)=>{power++;if(2*q<r)I.add(i);});ok(I.size===K);
  let tag=[...I].join(',');if(unique.has(tag))continue;unique.add(tag);let sizes=keys.map(T=>T.filter(x=>I.has(x)).length),max=Math.max(...sizes),z=sizes.indexOf(max);if(max<Math.ceil(alpha*k)){miss++;continue;}
  let outside=[...I].filter(i=>i>=small).length;
  let cand=blocks.flatMap((B,i)=>B.z===z&&B.labels.every(x=>I.has(x))?[i]:[]);ok(cand.length);
  let id=cand[0],row={I,id,K};rows.push(row);if(!reps.has(id))reps.set(id,row);if(K>k)heavy++;maxOut=Math.max(maxOut,outside);maxRemaining=Math.max(maxRemaining,K-max);
 }
 let vs=[...reps.keys()], adj=new Map(vs.map(i=>[i,new Set])), arcs=0,maxDeg=0;
 // Finite positive threshold for graph isolation; directed theorem supplies its
 // own asymptotic tolerance and the finite graph does not model that constant.
 let threshold=2;
 for(let i of vs){let count=0,I=reps.get(i).I;
  for(let j of vs)if(i!==j&&blocks[j].labels.filter(x=>I.has(x)).length>threshold){count++;arcs++;adj.get(i).add(j);adj.get(j).add(i);}
  maxDeg=Math.max(maxDeg,count);}
 let order=[],alive=new Set(vs),degeneracy=0;
 while(alive.size){let id=-1,d=1e9;for(let i of alive){let n=[...adj.get(i)].filter(j=>alive.has(j)).length;if(n<d){d=n;id=i;}}
  degeneracy=Math.max(degeneracy,d);order.push(id);alive.delete(id);}
 ok(degeneracy<=2*maxDeg);let color=new Map;for(let i of order.reverse()){
  let bad=new Set([...adj.get(i)].flatMap(j=>color.has(j)?[color.get(j)]:[]));let n=0;while(bad.has(n))n++;color.set(i,n);}
 let actual=0,full=0,maxd=0;
 for(let i of vs)for(let j of vs)if(i!==j&&color.get(i)===color.get(j)){let J=reps.get(j).I;
  let marked=blocks[i].labels.filter(x=>J.has(x)).length;
  ok(marked<=threshold);maxd=Math.max(maxd,marked);full=Math.max(full,[...reps.get(i).I].filter(x=>J.has(x)).length);actual++;}
 let verified=0;for(let row of rows){ok(blocks[row.id].labels.every(x=>row.I.has(x)));verified++;}
 return {sites:points.length,catalogSites:small,unconstrainedClutter:points.length-small,actualCircles:keys.length,distinctPhysicalCirclePairOverlap:2,k,blockSize:b,nQueryCenters:600,physicalPowerTests:power,ties,rowsWithout18OnAnyCircle:miss,admittedRows:rows.length,admittedHeavyBeyondK:heavy,maxOffAllCatalogInOneRow:maxOut,maxOutsideItsRichestCarrier:maxRemaining,selectedBlocks:vs.length,conflictDirectedArcs:arcs,maxOutdegree:maxDeg,degeneracy,colors:Math.max(...color.values())+1,sameColorDirectedChecks:actual,maxDirectedSameColor:maxd,maxFullSameColor:full,allAssignmentsHit:verified};
}
console.log(JSON.stringify(run(),null,2));