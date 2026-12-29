"use strict";
function replay(){
const assert=(x,m="assertion")=>{if(!x)throw Error(m)};
let seed=1241771;const rand=m=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%m};
const totals={banks:0,triangulations:0,triangulationRedSubsets:0,distinctPlaneGraphs:0,navigableDistinct:0,navigableCompletions:0,canonicalNavigable:0,localPatternCSP:0,localCounterStarts:0,localTransitions:0,allBlueInteriorRejected:0,annotationAgreement:0,canonicalAll:0,cocircularQuads:0,perturbedBanks:0,incircleChecks:0,onionDistanceChecks:0,outerAnnulusChecks:0,requiredMaximalityChecks:0,constrainedOptChecks:0,feasibleConstraints:0};
const banks=[];
function control(points,label,mode){
 const P=points.map(p=>p.map(BigInt)),n=P.length,d=n-1,edges=[],idx=Array.from({length:n},()=>Array(n).fill(-1));
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){idx[i][j]=idx[j][i]=edges.length;edges.push([i,j])}
 const E=edges.length,bit=e=>1<<e,edge=(a,b)=>idx[a][b],pop=x=>{let c=0;while(x){x&=x-1;c++}return c};
 function orient(P,a,b,c){return(P[b][0]-P[a][0])*(P[c][1]-P[a][1])-(P[b][1]-P[a][1])*(P[c][0]-P[a][0])}
 const o=(a,b,c)=>orient(P,a,b,c);
 function crossing(P,a,b,c,d){if(a===c||a===d||b===c||b===d)return false;return orient(P,a,b,c)*orient(P,a,b,d)<0n&&orient(P,c,d,a)*orient(P,c,d,b)<0n}
 const cross=(a,b,c,d)=>crossing(P,a,b,c,d),sq=(a,b)=>{let x=P[a][0]-P[b][0],y=P[a][1]-P[b][1];return x*x+y*y};
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++)assert(o(i,j,k)!==0n,"GP");
 function hull(P,I){if(I.length<=2)return I.slice();let order=I.slice().sort((a,b)=>P[a][0]<P[b][0]?-1:P[a][0]>P[b][0]?1:P[a][1]<P[b][1]?-1:1);
   function half(seq){let s=[];for(let a of seq){while(s.length>1&&orient(P,s[s.length-2],s[s.length-1],a)<=0n)s.pop();s.push(a)}return s}
   return half(order).slice(0,-1).concat(half(order.slice().reverse()).slice(0,-1))
 }
 const ids=Array.from({length:n},(_,i)=>i),H=hull(P,ids),h=H.length,HS=new Set(H),hm=H.reduce((m,a,i)=>m|bit(edge(a,H[(i+1)%h])),0);
 const layers=Array(n).fill(0);let rem=ids.slice(),ell=0;while(rem.length){ell++;let c=hull(P,rem);for(let v of c)layers[v]=ell;rem=rem.filter(v=>!c.includes(v))}
 // Direct strict all-target rows.
 let rows=[];for(let s=0;s<n;s++)for(let t=0;t<n;t++)if(s!==t){let m=0;for(let u=0;u<n;u++)if(u!==s&&sq(u,t)<sq(s,t))m|=bit(edge(s,u));rows.push(m)}
 const nav=m=>rows.every(r=>r&m);
 // Original angular-interval ranks; no perturbation of this geometry.
 let rank=[],orderR=[],ivals=[],legalC=[],legalL=[];
 for(let s=0;s<n;s++){
  const half=u=>{let dx=P[u][0]-P[s][0],dy=P[u][1]-P[s][1];return dy>0n||dy===0n&&dx>=0n?0:1};
  let R=ids.filter(u=>u!==s).sort((u,v)=>half(u)-half(v)||(o(s,u,v)>0n?-1:1));
  if(HS.has(s)){let t=H[(H.indexOf(s)+1)%h],k=R.indexOf(t);R=R.slice(k).concat(R.slice(0,k));assert(R.at(-1)===H[(H.indexOf(s)+h-1)%h])}
  orderR[s]=R;rank[s]=Array(n).fill(-1);R.forEach((u,i)=>rank[s][u]=i);ivals[s]=[];
  for(let t=0;t<n;t++)if(t!==s){let resp=R.filter(u=>sq(u,t)<sq(s,t)).sort((u,v)=>o(s,u,v)>0n?-1:1);let l=rank[s][resp[0]],r=rank[s][resp.at(-1)],span=(r-l+d)%d;
     if(HS.has(s))assert(r>=l);ivals[s].push([l,span])}
  legalC[s]=Array.from({length:d},(_,l)=>Array.from({length:d+1},(_,g)=>g>0&&ivals[s].every(([a,z])=>{while(a<=l)a+=d;return !(a+z<l+g)})));
  legalL[s]=Array.from({length:d+2},(_,l0)=>Array.from({length:d+2},(_,r0)=>{let l=l0-1,r=r0-1;return l<r&&ivals[s].every(([a,z])=>!(a>l&&a+z<r))}));
 }
 // Actual constrained-Delaunay predicates evaluated on a perturbation only if
 // genuine original cocircular quadruples exist.
 function incircle(P,a,b,c,d){let v=[a,b,c].map(i=>{let x=P[i][0]-P[d][0],y=P[i][1]-P[d][1];return[x,y,x*x+y*y]});return v[0][0]*(v[1][1]*v[2][2]-v[1][2]*v[2][1])-v[0][1]*(v[1][0]*v[2][2]-v[1][2]*v[2][0])+v[0][2]*(v[1][0]*v[2][1]-v[1][1]*v[2][0])}
 let oldCoco=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++)for(let l=k+1;l<n;l++)if(incircle(P,i,j,k,l)===0n)oldCoco++;
 totals.cocircularQuads+=oldCoco;let QP=P;
 if(oldCoco){
    totals.perturbedBanks++;for(let tries=0;tries<100;tries++){
      const q=P.map(p=>p.map(x=>x*1000000n+BigInt(rand(101)-50)));let good=true;
      for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++){if(orient(q,i,j,k)*o(i,j,k)<=0n)good=false;for(let l=k+1;l<n;l++)if(incircle(q,i,j,k,l)===0n)good=false}
      if(good){QP=q;break}
    }
    assert(QP!==P,"perturbation failed");
 }
 const conflict=edges.map(([a,b])=>edges.reduce((m,[c,d],i)=>cross(a,b,c,d)?m|bit(i):m,0));
 let tris=[];const hblocked=edges.reduce((m,_,e)=>hm&bit(e)?m|conflict[e]:m,0),target=3*n-h-3;
 const optional=edges.map((_,e)=>e).filter(e=>!(hm&bit(e)));
 function triangRec(i,m,blocked,c){
    if(c===target){tris.push(m);return}if(i===optional.length||c+optional.length-i<target)return;
    const e=optional[i],b=bit(e);if(!(blocked&b))triangRec(i+1,m|b,blocked|conflict[e],c+1);triangRec(i+1,m,blocked,c)
 }
 triangRec(0,hm,hblocked,h);
 assert(tris.length>0);totals.triangulations+=tris.length;
 // Fixed annulus on three external dummy points. Build by adding every
 // visible noncrossing external edge until maximal.
 let ext=null;for(let z=0;z<100;z++){let q=[...P,[-100n-BigInt(rand(23)),-100n-BigInt(rand(23))],[300n+BigInt(rand(23)),-100n-BigInt(rand(23))],[-100n-BigInt(rand(23)),300n+BigInt(rand(23))]],good=true;
    for(let i=0;i<q.length;i++)for(let j=i+1;j<q.length;j++)for(let k=j+1;k<q.length;k++)if(orient(q,i,j,k)===0n)good=false;
    for(let i=0;i<n;i++)for(let j=0;j<3;j++)if(orient(q,n+j,n+(j+1)%3,i)<=0n)good=false;
    if(good){ext=q;break}
 }
 assert(ext);let ann=H.map((a,i)=>[a,H[(i+1)%h]]).concat([[n,n+1],[n+1,n+2],[n+2,n]]);
 for(let i=0;i<n+3;i++)for(let j=i+1;j<n+3;j++)if(j>=n&&(i>=n||HS.has(i))){
    if(ann.some(([a,b])=>a===i&&b===j||a===j&&b===i))continue;
    if(!ann.some(([a,b])=>crossing(ext,i,j,a,b)))ann.push([i,j])
 }
 // constraints and prices for an independent optimum comparison
 let costs=edges.map(()=>mode===0?1+rand(10):mode===1?rand(21)-10:mode===2?-(1+rand(10)):rand(17)-5),req=0,forb=0;
 if(mode===3)for(let i=0;i<E;i++){let r=rand(11);if(r===0)req|=bit(i);else if(r===1||r===2)forb|=bit(i)}
 let anyReqCross=false,reqBlock=0;for(let e=0;e<E;e++)if(req&bit(e)){reqBlock|=conflict[e];if(conflict[e]&req)anyReqCross=true}
 let graphMap=new Map(),subsets0=totals.triangulationRedSubsets,nav0=totals.navigableCompletions,csp0=totals.localPatternCSP,canOpt=Infinity,canCount=0,validOpt=Infinity;
 function price(m){let z=0;for(let e=0;e<E;e++)if(m&bit(e))z+=costs[e];return z}
 for(let ti=0;ti<tris.length;ti++){
   const T=tris[ti],faces=[],around=Array.from({length:E},()=>[]);
   for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)for(let c=b+1;c<n;c++)if((T&bit(edge(a,b)))&&(T&bit(edge(b,c)))&&(T&bit(edge(c,a)))){
      const p=o(a,b,c)>0n?[a,b,c]:[a,c,b];if(ids.some(u=>!p.includes(u)&&o(p[0],p[1],u)>0n&&o(p[1],p[2],u)>0n&&o(p[2],p[0],u)>0n))continue;
      faces.push(p);for(let i=0;i<3;i++)around[edge(p[i],p[(i+1)%3])].push(p[(i+2)%3])
   }
   assert(faces.length===2*n-h-2,"face count");
   let bad=0;for(let e=0;e<E;e++)if(T&bit(e)){
       if(hm&bit(e)){assert(around[e].length===1);continue}
       assert(around[e].length===2);const [a,b]=edges[e],[c,d0]=around[e];
       if(!cross(a,b,c,d0))continue;
       const s=incircle(QP,a,b,c,d0)*orient(QP,a,b,c),s2=incircle(QP,a,b,d0,c)*orient(QP,a,b,d0);assert(s!==0n&&s2!==0n&&(s>0n)===(s2>0n),"incircle consistency");totals.incircleChecks++;
       if(s>0n)bad|=bit(e)
   }
   // Exact onion radius vs graph distance, independent BFS.
   let distances=Array(n).fill(Infinity),qq=H.slice();for(let u of H)distances[u]=0;
   for(let qi=0;qi<qq.length;qi++){let a=qq[qi];for(let b=0;b<n;b++)if(a!==b&&(T&bit(edge(a,b)))&&distances[b]===Infinity){distances[b]=distances[a]+1;qq.push(b)}}
   for(let i=0;i<n;i++){assert(distances[i]+1<=layers[i],"onion bound");totals.onionDistanceChecks++}
   if(ti===0){
      const augmented=ann.slice();for(let e=0;e<E;e++)if((T&bit(e))&&!(hm&bit(e)))augmented.push(edges[e]);
      assert(augmented.length===3*(n+3)-6,"annulus extension triangulation size");
      for(let i=0;i<augmented.length;i++)for(let j=i+1;j<augmented.length;j++)assert(!crossing(ext,...augmented[i],...augmented[j]),"annulus crossing");
      totals.outerAnnulusChecks++;
   }
   // Independently solve each actual local star's counter-annotation CSP
   // for every possible red subset of its incident edges. Cache these local
   // tables solely for the subsequent whole-red-graph enumeration.
   let localSets=[],starMasks=[];
   for(let s=0;s<n;s++){
      const R=orderR[s].filter(u=>T&bit(edge(s,u))),ranks=R.map(u=>rank[s][u]),star=R.reduce((m,u)=>m|bit(edge(s,u)),0),valid=new Set();localSets[s]=valid;starMasks[s]=star;
      assert(R.length>=2);if(HS.has(s))assert(ranks[0]===0&&ranks.at(-1)===d-1);
      for(let mask=star;;mask=(mask-1)&star){
        totals.localPatternCSP++;const red=u=>!!(mask&bit(edge(s,u)));let count=0;
        if(HS.has(s)){
          // Unique starting annotation (real first side or left sentinel),
          // deterministic local transitions, final optional-right sentinel.
          let last=red(R[0])?0:-1,ok=true;
          for(let v=1;v<R.length;v++){totals.localTransitions++;const r=ranks[v];if(red(R[v])){if(!legalL[s][last+1][r+1])ok=false;last=r}
             else if(v===R.length-1){if(!legalL[s][last+1][d+1])ok=false}}
          count=ok?1:0;
        }else{
          for(let st=0;st<d;st++)if((st===0)===red(R[0])){
            totals.localCounterStarts++;let cur=st,ok=true;
            for(let j=0;j<R.length;j++){
              totals.localTransitions++;const jj=(j+1)%R.length,delta=(ranks[jj]-ranks[j]+d)%d;assert(delta>0);
              if(red(R[jj])){const g=cur+delta,l=(ranks[j]-cur+d)%d;if(g>d||!legalC[s][l][g]){ok=false;break}cur=0}
              else {cur+=delta;if(cur>=d){ok=false;break}}
            }
            if(ok&&cur===st)count++;
          }
          if(mask===0){assert(count===0,"all-blue interior accepted");totals.allBlueInteriorRejected++}
        }
        assert(count<=1,"counter annotation nonunique");if(count)valid.add(mask);
        if(!mask)break
      }
   }
   if(!anyReqCross&&!(T&reqBlock)){assert((T&req)===req,"required segment maximality");totals.requiredMaximalityChecks++}
   for(let m=T;;m=(m-1)&T){
      totals.triangulationRedSubsets++;
      const direct=nav(m),annotation=ids.every(s=>localSets[s].has(m&starMasks[s]));assert(direct===annotation,"annotation differs from direct strict navigation");
      totals.annotationAgreement++;
      const canonical=(m&bad)===bad;
      if(!graphMap.has(m))graphMap.set(m,{canon:0,nav:direct});
      const g=graphMap.get(m);if(canonical)g.canon++;
      if(direct){totals.navigableCompletions++;
         if((m&req)===req&&!(m&forb)){validOpt=Math.min(validOpt,price(m));if(canonical){canOpt=Math.min(canOpt,price(m));canCount++}}
      }
      if(!m)break
   }
 }
 let bruteOpt=Infinity,bruteCount=0,navCount=0;
 for(let [m,g] of graphMap){assert(g.canon===1,"canonical completion multiplicity "+g.canon+" in "+label+" mask"+m);totals.canonicalAll++;if(g.nav){navCount++;totals.canonicalNavigable++;
      if((m&req)===req&&!(m&forb)){bruteCount++;bruteOpt=Math.min(bruteOpt,price(m))}
   }}
 assert(bruteOpt===canOpt&&bruteOpt===validOpt&&bruteCount===canCount,"optimization/count mismatch");
 totals.constrainedOptChecks++;if(bruteCount)totals.feasibleConstraints++;
 totals.distinctPlaneGraphs+=graphMap.size;totals.navigableDistinct+=navCount;totals.banks++;
 return {label,points,n,h,ell,layers,costs,req,forb,triangulations:tris.length,redSubsets:totals.triangulationRedSubsets-subsets0,distinctGraphs:graphMap.size,navigable:navCount,navigableCompletions:totals.navigableCompletions-nav0,localPatterns:totals.localPatternCSP-csp0,oldCoco,canonicalConstrainedCount:canCount,optimum:Number.isFinite(bruteOpt)?bruteOpt:null,perturbed:QP===P?null:QP.map(p=>p.map(String)),annulus:ann,external:ext.slice(n).map(p=>p.map(String))}
}
const hulls=[[[0,0],[41,0],[50,36],[19,61],[-11,27]],[[0,0],[40,0],[42,41],[1,39]],[[0,0],[30,0],[52,19],[43,49],[14,59],[-12,31]],[[0,0],[40,0],[5,43]],[[0,0],[40,0],[40,40],[0,40]]];
const orient=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);
for(let hi=0;hi<hulls.length;hi++)for(let k=0;k<=Math.min(3,7-hulls[hi].length);k++){
 let H=hulls[hi],P=H.map(p=>p.slice());while(P.length<H.length+k){let p=[rand(55)-5,rand(55)];if(!H.every((a,i)=>orient(a,H[(i+1)%H.length],p)>0))continue;let good=true;for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++)if(!orient(P[i],P[j],p))good=false;if(good)P.push(p)}
 for(let mode of [0,3])banks.push(control(P,"h"+hi+"k"+k+"m"+mode,mode))
}
// Extra genuinely cocircular convex banks, and a three-layer stock.
for(let P of [
 [[5,0],[4,3],[0,5],[-4,3],[-5,0],[-3,-4],[3,-4]],
 [[0,0],[40,0],[45,42],[-2,40],[12,13],[28,15],[21,28],[21,19]]
]){banks.push(control(P,"extra"+P.length,1))}
return {totals,banks}
}
if(typeof module!=="undefined")module.exports=replay;
if(typeof require!=="undefined"&&require.main===module)console.log(JSON.stringify(replay(),null,2));