/* Exact radial-arc controls for planar exact missed-pair graphs in R3. */
const assert=x=>{if(!x)throw Error("assert")};
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],det=(a,b,c)=>dot(a,cross(b,c)),neg=a=>a.map(x=>-x),zero=a=>a.every(x=>x===0n),pop=x=>{let k=0;while(x){x&=x-1;k++}return k};
let seed=43811;function rnd(t){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%t}
const totals={banks:0,abstractBanks:0,actualBanks:0,points:0,strictTraceSigns:0,rows:0,exactPairEdges:0,disjointEdgePairs:0,arcIntersectionTests:0,independentPlanarityBounds:0,degenerateStockRejects:0,mixedOmissionPairs:0,radialCrossingsInCandidatePairs:0,forbiddenCrossChecks:0};
const records=[];
function generic(P){for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++){if(zero(cross(P[i],P[j])))return false;for(let k=j+1;k<P.length;k++)if(det(P[i],P[j],P[k])===0n)return false}return true}
function inside(a,b,z){const n=cross(a,b);return dot(cross(a,z),n)>0n&&dot(cross(z,b),n)>0n}
function crosses(a,b,c,d){const z=cross(cross(a,b),cross(c,d));if(zero(z))return false;return [z,neg(z)].some(v=>inside(a,b,v)&&inside(c,d,v))}
function test(P,rows,label,actual){
 const n=P.length,all=(1<<n)-1;assert(generic(P));totals.banks++;if(actual)totals.actualBanks++;else totals.abstractBanks++;totals.points+=n;totals.rows+=rows.length;
 let edges=[],seen=new Set;
 for(const r of rows){const miss=all^r;if(pop(miss)===2&&!seen.has(miss)){seen.add(miss);edges.push(P.map((_,i)=>i).filter(i=>miss&(1<<i)))}}
 for(let i=0;i<edges.length;i++)for(let j=i+1;j<edges.length;j++){const [a,b]=edges[i],[c,d]=edges[j];if(a===c||a===d||b===c||b===d)continue;totals.disjointEdgePairs++;totals.arcIntersectionTests+=2;assert(!crosses(P[a],P[b],P[c],P[d]))}
 assert(n<3||edges.length<=3*n-6);totals.independentPlanarityBounds++;totals.exactPairEdges+=edges.length;
 // Stronger mixed omission check: any two *mutually clean* pair arcs associated
 // with two arbitrary rows cannot radially cross.
 let mixed=0;
 for(let i=0;i<rows.length;i++)for(let j=i+1;j<rows.length;j++){
  const r=rows[i],s=rows[j],A=P.map((_,k)=>k).filter(k=>!(r&(1<<k))&&(s&(1<<k))),B=P.map((_,k)=>k).filter(k=>!(s&(1<<k))&&(r&(1<<k)));
  for(let a=0;a<A.length;a++)for(let b=a+1;b<A.length;b++)for(let c=0;c<B.length;c++)for(let d=c+1;d<B.length;d++){assert(!crosses(P[A[a]],P[A[b]],P[B[c]],P[B[d]]));totals.mixedOmissionPairs++;mixed++}
 }
 // Count actual generic crossing pairs in the *complete* projected graph
 // as an independent non-vacuity control.
 let nc=0;for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)for(let c=b+1;c<n;c++)for(let d=c+1;d<n;d++)for(const [[i,j],[k,l]] of [[[a,b],[c,d]],[[a,c],[b,d]],[[a,d],[b,c]]]){
  if(crosses(P[i],P[j],P[k],P[l])){nc++;totals.radialCrossingsInCandidatePairs++}
  let e=(1<<i)|(1<<j),f=(1<<k)|(1<<l);if(seen.has(e)&&seen.has(f)){assert(!crosses(P[i],P[j],P[k],P[l]));totals.forbiddenCrossChecks++}
 }
 records.push({label,actual,P:P.map(p=>p.map(String)),rows,edges,mixed,completeGraphCrossings:nc});
}
function getP(n){for(;;){let P=[];while(P.length<n){let p=Array.from({length:3},()=>BigInt(rnd(401)-200));if(!zero(p)&&!P.some(q=>q.join(",")===p.join(",")))P.push(p)}if(generic(P))return P;totals.degenerateStockRejects++}}
for(let k=0;k<100;k++){
 let P=getP(5+rnd(7)),R=P.map(t=>P.reduce((m,u,i)=>{totals.strictTraceSigns++;return 2n*dot(u,t)>dot(u,u)?m|(1<<i):m},0));
 test(P,[...new Set(R)],"actual integer "+k,true);
}
for(let k=0;k<120;k++){
 let P=getP(5+rnd(8)),R=new Set;
 for(let i=0;i<40;i++){let w=Array.from({length:3},()=>BigInt(rnd(41)-20));if(zero(w))continue;
  let b=BigInt(1+rnd(800)),m=0;P.forEach((p,j)=>{totals.strictTraceSigns++;if(dot(w,p)>b)m|=1<<j});R.add(m)}
 test(P,[...R],"abstract "+k,false);
}
const result={totals,records,scope:"Exact controls for generic radial directions; proof handles degeneracies by preserving finite strict traces under perturbation. Both exact-pair graph and arbitrary two mutually clean omission pair arcs are checked."};
if(typeof module!=="undefined"&&module.exports)console.log(JSON.stringify(result,null,2));else{store("radialPairResult",result);text(totals)}
