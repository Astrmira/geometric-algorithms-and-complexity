// Fixed exact arithmetic control: actual proper logical rows (x,y,u),(u,z,v).
// A rational feasible metric is the mean of three integral node partitions; no LP optimum claim.
const names=['x','y','z','u','v'],n=names.length,k=2;
const partitions=[[0,0,1,0,0],[0,1,0,1,0],[1,0,0,0,0]];
const den=partitions.length,rho=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>partitions.reduce((s,p)=>s+Number(p[i]!==p[j]),0)));
const coeff=[[1,0,0],[0,1,0],[0,0,1],[-1,-1,0],[1,1,-1]],offset=[0,0,0,1,0],rows=[[0,1,3],[3,2,4]];
function assert(x,m){if(!x)throw Error(m)}
const E=[];
for(const row of rows)for(let j=0;j<3;j++){
 assert(row.reduce((s,i)=>s+coeff[i][j],0)===0,'row identity');
 for(let a=0;a<3;a++)for(let b=a+1;b<3;b++){
  const i=row[a],l=row[b];if(coeff[i][j]*coeff[l][j]<0)E.push({vertices:[...new Set([i,l,j])],w:3*Math.min(Math.abs(coeff[i][j]),Math.abs(coeff[l][j]))});
 }
}
assert(E.some(e=>e.vertices.length===3),'nondegenerate triple');
for(let i=0;i<n;i++){assert(rho[i].slice(0,3).reduce((s,r)=>s+den-r,0)<=k*den,'axis spread');
 for(let j=0;j<n;j++)for(let l=0;l<n;l++)assert(rho[i][j]<=rho[i][l]+rho[l][j],'metric');}
const lpNum=E.reduce((sum,e)=>sum+e.w*Math.max(...e.vertices.flatMap(i=>e.vertices.map(j=>rho[i][j]))),0);
function perms(a){if(a.length===0)return [[]];return a.flatMap((x,i)=>perms(a.filter((_,j)=>i!==j)).map(p=>[x,...p]))}
function finish(pref,R2){const b=Array(n).fill(-1);let q=0;for(const c of pref){let hit=false;for(let i=0;i<n;i++)if(b[i]<0&&2*rho[c][i]<=R2){b[i]=q;hit=true}if(hit)q++}return b}
function cost(b){return E.reduce((s,e)=>s+e.w*Number(new Set(e.vertices.map(i=>b[i])).size>1),0)}
// distances measured in units1/3; radius [0,.5] means scaled two-den radius units [0,3].
const bounds=[...new Set([0,3,...rho.flat().map(r=>2*r).filter(t=>t>0&&t<3)])].sort((a,b)=>a-b),orders=perms([...Array(n).keys()]);
let integratedNum=0,intervals=[];
for(let a=0;a<bounds.length-1;a++){
 const lo=bounds[a],hi=bounds[a+1],R2=(lo+hi)/2;
 const total=orders.reduce((s,p)=>s+cost(finish(p,R2)),0);
 let predNum=0; // common denominator120
 for(const e of E){
  const mins=rho.map(r=>Math.min(...e.vertices.map(i=>r[i]))),maxs=rho.map(r=>Math.max(...e.vertices.map(i=>r[i]))),eligible=mins.map((r,c)=>({r,c})).filter(x=>2*x.r<=R2);
  const cut=eligible.filter(x=>2*maxs[x.c]>R2).length;
  assert(120%eligible.length===0,'den');
  predNum+=e.w*cut*(120/eligible.length);
 }
 assert(predNum===total,'first-cover formula');integratedNum+=(hi-lo)*total;intervals.push({radius:R2/(2*den),R2,expectedNumerator:total,expectedDenominator:120});
}
let best=intervals.reduce((a,b)=>a.expectedNumerator<=b.expectedNumerator?a:b),prefix=[],ce=[{num:best.expectedNumerator,den:120}];
while(prefix.length<n){
 let rem=[...Array(n).keys()].filter(i=>!prefix.includes(i)),vals=rem.map(c=>{let p=[...prefix,c],tail=rem.filter(i=>i!==c),ps=perms(tail);return {c,sum:ps.reduce((s,t)=>s+cost(finish([...p,...t],best.R2)),0),den:ps.length}});
 vals.sort((a,b)=>a.sum-b.sum||a.c-b.c);let ch=vals[0];assert(ch.sum*ce.at(-1).den<=ce.at(-1).num*ch.den,'CE');prefix.push(ch.c);ce.push({num:ch.sum,den:ch.den});
}
let axislessChecks=0;for(const I of intervals)for(const p of orders){const b=finish(p,I.R2),A=new Set(b.slice(0,3)),m=b.slice();for(let i=3;i<n;i++)if(!A.has(b[i])){m[i]=b[0];axislessChecks++}assert(cost(m)<=cost(b),'all axisless moves');}const final=finish(prefix,best.R2),moved=final.slice();const axisBlocks=new Set(final.slice(0,3));for(let i=3;i<n;i++)if(!axisBlocks.has(final[i]))moved[i]=final[0];assert(cost(moved)<=cost(final),'move');
let beta3=0,possible=0;
for(const row of rows){
 let b2=0;
 for(const i of row)for(let j=0;j<3;j++)if(moved[i]!==moved[j])b2+=Math.abs(coeff[i][j]);
 for(let j=0;j<3;j++)b2+=Math.abs(row.filter(i=>moved[i]!==moved[j]).reduce((s,i)=>s+coeff[i][j],0));
 assert(b2%2===0,'integral beta');beta3+=3*b2/2;if(b2>=2)possible+=3;
}
assert(beta3===cost(moved),'actual beta hyperedge identity');
let state=offset.slice(); // exact all0 free bits
let near=offset.map((a,i)=>Number(2*a+coeff[i].reduce((s,v,j)=>s+(moved[i]!==moved[j]?v:0),0)>=1));
// local intervals contain actual state because exact source does;
for(let i=0;i<n;i++){let f2=2*offset[i]+coeff[i].reduce((s,v,j)=>s+(moved[i]!==moved[j]?v:0),0),eps2=coeff[i].reduce((s,v,j)=>s+(moved[i]!==moved[j]?Math.abs(v):0),0);assert(Math.abs(f2-2*near[i])<=eps2,'local tolerance');}
function physical(logical){const lr=[],labels=[];for(let c=0;c<3;c++)for(const row of rows){let p=[];for(const i of row){let id=labels.length;labels.push({logical:i,value:logical[i]});p.push(id)}lr.push(p)}
 for(let i=0;i<n;i++){let ids=labels.map((x,j)=>({x,j})).filter(o=>o.x.logical===i).map(o=>o.j);
  for(const sh of [0,1])for(let o=0;o<ids.length;o+=3){let a=labels.length,b=a+1;labels.push({logical:-1,value:1-logical[i]},{logical:-1,value:0});for(let t=0;t<3;t++)lr.push([ids[(o+t+sh)%ids.length],a,b]);}
 }
 assert(labels.length===lr.length&&lr.every(r=>new Set(r).size===3),'square proper');
 let degree=Array(labels.length).fill(0);for(const r of lr)for(const i of r)degree[i]++;assert(degree.every(x=>x===3),'cubic');
 let xs=labels.map(x=>x.value),W=xs.reduce((a,b)=>a+b,0);let before=W;while(W>labels.length/3){xs[xs.indexOf(1)]=0;W--}
 let hist=[0,0,0,0];for(const r of lr)hist[r.reduce((s,i)=>s+xs[i],0)]++;return {N:labels.length,Wbefore:before,W, hist,D:hist[0]+hist[2],legal:W<=labels.length/3};
}
const result={axislessChecks,names,rho,den, hyperedges:E,lp:lpNum+'/'+den,integratedExpected:integratedNum+'/'+(3*120),intervals,order:prefix,ce,final,moved,cost:cost(moved),beta3,possible,logicalNear:near,physicalExact:physical(state),physicalNear:physical(near)};
return result;