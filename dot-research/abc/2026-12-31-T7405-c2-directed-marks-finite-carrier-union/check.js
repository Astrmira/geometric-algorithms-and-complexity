'use strict';
const assert = (c,m='assertion') => {if(!c)throw Error(m);};
function execute(){
  const r=1105, circ=[];
  for(let x=-r;x<=r;x++){let y=Math.floor(Math.sqrt(r*r-x*x));
    if(x*x+y*y===r*r){circ.push([x,y]);if(y)circ.push([x,-y]);}}
  // Exact CCW angle order by half-plane and determinant.
  const half=(p)=>(p[1]<0||p[1]===0&&p[0]<0)?1:0;
  circ.sort((a,b)=>half(a)-half(b)||Math.sign(b[0]*a[1]-a[0]*b[1]));
  const n=circ.length,L=7,k=80,s=3,h=Math.floor(k/s),d=Math.floor(h/2);
  assert(n===108);
  const pts=[],cars=[];
  for(let l=0;l<L;l++){cars.push([]);for(let v of circ){cars[l].push(pts.length);pts.push([v[0],v[1],(l-3)*1700]);}}
  const rows=new Map(),mode={}, ds=(p,q)=>p.reduce((t,x,i)=>t+(x-q[i])**2,0);
  let centers=0,ties=0, tests=0, rejected=0;
  const compare=(a,b)=>a-b;
  function makeRow(c){
    centers++;let v=pts.map((p,i)=>[ds(p,c),i]).sort((a,b)=>a[0]-b[0]||a[1]-b[1]);
    if(v[k-1][0]===v[k][0]){ties++;return;}
    let power2=v[k-1][0]+v[k][0], hit=[];
    for(let i=0;i<pts.length;i++){++tests;if(2*ds(pts[i],c)<power2)hit.push(i);}
    assert(hit.length===k);let id=hit.join(',');
    if(rows.has(id))return;
    let H=new Set(hit),list=[];
    for(let l=0;l<L;l++)if(cars[l].some(i=>H.has(i)))list.push(l);
    if(list.length>s){rejected++;return;}
    let weight=list.map(l=>cars[l].filter(i=>H.has(i)).length), 
        C=list[weight.indexOf(Math.max(...weight))], arc=cars[C],start=-1;
    for(let l of list){let ar=cars[l];let steps=ar.filter((x,j)=>H.has(x)&&!H.has(ar[(j+n-1)%n])).length;assert(steps<=1);}
    for(let j=0;j<n;j++)if(H.has(arc[j])&&!H.has(arc[(j+n-1)%n])){start=j;break;}
    if(start<0){start=0;assert(arc.every(x=>H.has(x)));}
    let size=weight[list.indexOf(C)],marked=Array.from({length:h},(_,j)=>arc[(start+j)%n]);
    assert(size>=h&&marked.every(x=>H.has(x)));
    rows.set(id,{hit,H,list,C,size,start,marked});
    mode[list.length]=(mode[list.length]||0)+1;
  }
  for(let gap=0;gap<L-1;gap++)for(let offset of [0,127,389,650,850,1031,1395])
    for(let rad of [51,720,1483,3171,5903])
      for(let j=0;j<n;j+=7){let [x,y]=circ[j];
       makeRow([Math.trunc(rad*x/r)+2,Math.trunc(rad*y/r)+3,(gap-3)*1700+offset]);}
  const reps=[],assignments=[];
  for(let l=0;l<L;l++){let Q=[...rows.values()].filter(a=>a.C===l).sort((a,b)=>a.start-b.start);let a=null;
    for(let I of Q){if(!a||I.start>=a.start+d){a=I;a.assigned=[];reps.push(a);}a.assigned.push(I);assignments.push([a,I]);}
    let colors=[];for(let u of reps.filter(a=>a.C===l)){let A=new Set(cars[l].filter(x=>u.H.has(x))), color=0;
      for(;color<colors.length;color++)if([...A].every(x=>!colors[color].has(x)))break;
      if(!colors[color])colors[color]=new Set();for(let x of A)colors[color].add(x);u.color=color;}
  }
  let repairs=0,wraps=0;
  for (const [a,I] of assignments){let hit=a.marked.filter(x=>I.H.has(x)).length;
    assert(2*hit>=h); let lengths=[];
    for(let j=0;j<8;j++){const b=a.marked.slice(Math.floor(j*h/8),Math.floor((j+1)*h/8));assert(b.length>=h/16);if(b.every(x=>I.H.has(x)))lengths.push(b.length);}
    assert(lengths.length);repairs++;if(I.start+I.size>n)wraps++;}
  let palette=Math.max(...reps.map(a=>a.color))+1,checks=0,largestDirected=0,largestFull=0,bestColorSubsets=[];
  for(let co=0;co<palette;co++){let pack=reps.filter(a=>a.color===co);
    let total=0,best=0;
    for(let mask=0;mask<(1<<L);mask++){let red=l=>Boolean(mask&(1<<l)), keep=pack.filter(a=>red(a.C)&&a.list.every(l=>l===a.C||!red(l)));
      total+=keep.length;best=Math.max(best,keep.length);
      for(let a of keep)for(let b of keep)if(a!==b){let dir=a.marked.filter(x=>b.H.has(x)).length, full=a.hit.filter(x=>b.H.has(x)).length;checks++;
        assert(dir<=2*s);largestDirected=Math.max(largestDirected,dir);largestFull=Math.max(largestFull,full);}}
    assert(total>=(1<<L)*pack.length/(1<<s));assert(best>=pack.length/(1<<s));bestColorSubsets.push([pack.length,best]);
  }
  // Distinct red carriers on either side of identical common blue full circle.
  const rr=65, redA=[],redB=[],blue=[], Q=[];for(let x=-rr;x<=rr;x++){let y=Math.floor(Math.sqrt(rr*rr-x*x));if(x*x+y*y!==rr*rr)continue;
   for(let z of y?[y,-y]:[0]){for(let [X,group] of [[-120,redA],[120,redB],[0,blue]]){group.push(Q.length);Q.push([X,x,z]);}}}
  const colorRows=[-100,100].map(t=>new Set(Q.flatMap((p,i)=>ds(p,[t,0,0])<14500?[i]:[])));
  assert(colorRows[0].size===redA.length+blue.length&&colorRows[1].size===redB.length+blue.length);
  const fullCross=[...colorRows[0]].filter(i=>colorRows[1].has(i)).length;
  assert(fullCross===blue.length&&redA.every(i=>colorRows[0].has(i)&&!colorRows[1].has(i))&&redB.every(i=>colorRows[1].has(i)&&!colorRows[0].has(i)));
  // Two red carrier semicircles meet at both poles; the blue circle is shared.
  const Q2=[],ids=new Map,add=p=>{let a=p.join(',');if(!ids.has(a)){ids.set(a,Q2.length);Q2.push(p);}return ids.get(a);};
  let A2=new Set,B2=new Set,C2=new Set;
  for(let x=-65;x<=65;x++){let y=Math.floor(Math.sqrt(65*65-x*x));if(x*x+y*y!==65*65)continue;A2.add(add([x,y,0]));B2.add(add([x,0,y]));}
  for(let y=-5;y<=5;y++){let z=Math.floor(Math.sqrt(25-y*y));if(y*y+z*z!==25)continue;for(let zz of z?[z,-z]:[0])C2.add(add([0,-40+y,-40+zz]));}
  const U2=[[0,0,-100],[0,-100,0]].map(t=>new Set(Q2.flatMap((p,i)=>ds(p,t)<14226?[i]:[])));
  const both=(A,B)=>[...A].filter(x=>B.has(x)).length;
  assert(both(A2,B2)===2&&both(A2,U2[1])===2&&both(B2,U2[0])===2);
  assert(both(A2,U2[0])===A2.size&&both(B2,U2[1])===B2.size&&both(C2,U2[0])===C2.size&&both(C2,U2[1])===C2.size);
  assert(both(U2[0],U2[1])===C2.size+2);
  return {crossingRedSharedBlue:{sites:Q2.length,marked:A2.size,full:U2[0].size,directedBothWays:2,fullOverlap:C2.size+2},sites:pts.length,carriers:L,perCircle:n,k,s,h,queryCenters:centers,kthTieSkipped:ties,powerTests:tests,oversizeListSkips:rejected,uniqueRows:rows.size,byListSize:mode,keptRepresentatives:reps.length,arcPalette:palette,actualAssignmentsAndBlockRepairs:repairs,wrappingAssignments:wraps,allMasks:1<<L,orderedSurvivorChecks:checks,maxDirected:largestDirected,maxFull:largestFull,keptAndBestSurvivalByColor:bestColorSubsets,sharedBlueIndependent:{stock:Q.length,full:colorRows[0].size,marked:redA.length,fullOverlap:fullCross,directedBothWays:0}};
}
const results=execute(); console.log(JSON.stringify(results,null,2));
