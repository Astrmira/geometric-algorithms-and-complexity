'use strict';
const ok=(x,m='check')=>{if(!x)throw Error(m);},d2=(p,q)=>p.reduce((z,t,i)=>z+(t-q[i])**2,0);
function run(){
 const dim=3,eta=.25,H=2,k=18,base=[8192,8192,8192],P=[],known=new Set;let s=12091,rng=m=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return s%m;};
 function add(v){let a=v.map((x,j)=>x+base[j]);if(!known.has(a.join(','))){known.add(a.join(','));P.push(a);}}
 for(let i=0;i<9;i++){let a=[-3200+800*(i%5),-1700+400*(i%7),500*(i%3)];for(let x=-1;x<=1;x++)for(let y=-1;y<=1;y++)for(let z=-1;z<=1;z++)add([a[0]+x,a[1]+y,a[2]+z]);}
 for(let i=0;i<350;i++)add([rng(7001)-3500,rng(5001)-2500,rng(5001)-2500]);
 const extraStarts=[];for(let j=0;j<7;j++){extraStarts.push(P.length);for(let x=-1;x<=1;x++)for(let y=-1;y<=1;y++)for(let z=-1;z<=1;z++)add([50000+32768*j+x,200+y,-400+z]);}
 const n=P.length,dist=P.map(p=>P.map(q=>d2(p,q))),sort=dist.map(a=>a.slice().sort((x,y)=>x-y));
 function cnt(a,t){let lo=0,hi=a.length;while(lo<hi){let mi=(lo+hi)>>1;if(a[mi]<=t)lo=mi+1;else hi=mi;}return lo;}
 function sim(p,g,l,t){let side=2**l,u=t*(l%2===0?1:-1);return Math.floor((3*p-u*side)/(3*side));}
 function axesIndices(p,l,ts){return p.map((x,j)=>sim(x,0,l,ts[j]));}
 function same(a,b){return a.every((v,j)=>v===b[j]);}
 function padded(p,g){let l=Math.floor(Math.log2(6*g))+1,side=2**l,ts=[];
  for(let x of p){let f=[-1,0,1].find(t=>sim(x-g,g,l,t)===sim(x+g,g,l,t));ok(f!==undefined);ts.push(f);}
  ok(side>6*g&&side<=12*g);return{l,ts,idx:axesIndices(p,l,ts)};}
 let grouped={},accTests=0,selectedRows=0,clusterRows=0,resid=0,failH=0,low=0,totalRows=0,power=0,nSnaps=0,nOutside=0,witnesses=0,netQ=0,coverage=0,localTail=0,extra=0,macroBlocks=new Map,sblocks=new Map,maxObservedAccessible=0,perLevelMax=0,largestBand=0,numG=0;
 let maxScaleMultiplicity=0;const levels=Array.from({length:45},(_,i)=>i-10);
 function accessibleAt(K){if(grouped[K])return grouped[K];let acc=P.map((p,i)=>{let A=new Set;for(let l of levels){let T=2**l,g=eta*T/512;accTests++;let sm=cnt(sort[i],g*g),big=cnt(sort[i],9*T*T);if(sm<=2*H*K&&big-sm>=K/2)A.add(l);}
   let S=1+Math.ceil(Math.log2(1536/eta)),hist=new Map;for(let l of A){let r=(l%S+S)%S;hist.set(r,(hist.get(r)||0)+1);ok(hist.get(r)<=1+4*H);}
   maxObservedAccessible=Math.max(maxObservedAccessible,A.size);return A;});grouped[K]=acc;return acc;}
 function footprint(p,l,ts){let idx=axesIndices(p,l,ts);return P.flatMap((r,i)=>same(axesIndices(r,l,ts),idx)?[i]:[]);}
 const qs=[];for(let i=0;i<165;i++){let c=[rng(8001)-4000,rng(6201)-3100,rng(6201)-3100].map((x,j)=>x+base[j]);let dd=P.map(p=>d2(p,c)).sort((a,b)=>a-b);for(let rank of [20,43,80,150])qs.push([c,Math.ceil(Math.sqrt(dd[rank-1]))+1]);}
 for(let i=0;i<9;i++){let cc=P[i*27].map((v,d)=>v+(d===0?3000:0));qs.push([cc,3005]);}
 for(let st of extraStarts){let cc=P[st].map((x,i)=>x+(i===1?8190:0));qs.push([cc,8195]);}
 for(let [cc,r] of qs){totalRows++;let mask=P.map(p=>d2(p,cc)<r*r),I=P.flatMap((_,i)=>mask[i]?[i]:[]),wide= P.filter(p=>d2(p,cc)<((1+eta)*r)**2).length;power+=2*n;
  if(I.length<k){low++;continue;}if(wide>H*I.length){failH++;continue;}selectedRows++;
  let K=k*2**Math.floor(Math.log2(I.length/k)),l=Math.ceil(Math.log2(r)),T=2**l,g=eta*T/512;largestBand=Math.max(largestBand,K);ok(K<=I.length&&I.length<2*K);
  let z=cc.map(x=>Math.round(x/(g/2))*(g/2)),rho=Math.ceil((r+g)/g)*g,U=P.flatMap((p,i)=>d2(p,z)<=rho*rho?[i]:[]);
  ok(d2(z,cc)<=g*g/4&&r+g<=rho&&rho<r+2*g&&U.length<=2*H*K);let SU=new Set(U);ok(I.every(i=>SU.has(i)));
  let agent=null;for(let i of U){if(cnt(sort[i],g*g)<K/2)continue;let neighbors=I.filter(j=>dist[i][j]<=g*g);if(neighbors.length>=K/2){agent=i;break;}}
  if(agent!==null){clusterRows++;let W=padded(P[agent],g);let A=footprint(P[agent],W.l,W.ts);ok(A.length<=2*H*K&&A.every(i=>d2(P[i],cc)<((1+eta)*r)**2));ok(A.filter(i=>mask[i]).length>=K/2);
   let full=A;for(let s=W.l+1;s<=33;s++){let tmp=footprint(P[agent],s,W.ts);ok(full.every(a=>tmp.includes(a)));if(tmp.length>2*H*K)break;full=tmp;if(full.length===n)break;}
   let key=K+'|'+W.ts+'|'+full.join(',');if(!macroBlocks.has(key))macroBlocks.set(key,{B:full,rows:[]});macroBlocks.get(key).rows.push(I);coverage+=A.length;continue;}
  resid++;let AA=accessibleAt(K),A=U.filter(i=>AA[i].has(l));ok(A.length===U.length);for(let i of U){witnesses++;if(!mask[i])nOutside++;let sm=cnt(sort[i],g*g),big=cnt(sort[i],9*T*T);ok(sm<=2*H*K&&big-sm>=K/2);}
  let key=K+'|'+l+'|'+z+'|'+rho;if(!sblocks.has(key))sblocks.set(key,{B:A,rows:[]});sblocks.get(key).rows.push(I);extra+=A.length-I.length;
 }
 // Deterministic guard replay for the actual finite assigned rows in both banks
 // (not a uniform empirical bound on the VC guard size).
 let maxGuard=0;
 for(let pack of [macroBlocks,sblocks])for(let {B,rows} of pack.values()){let S=rows.map(x=>new Set(x)),guard=[];
   while(S.length){let [count,who]=[0,-1];for(let b of B){let q=S.filter(A=>A.has(b)).length;if(q>count){count=q;who=b;}}
    ok(count);guard.push(who);S=S.filter(A=>!A.has(who));}
   ok(rows.every(row=>guard.some(i=>row.includes(i))));netQ+=rows.length;maxGuard=Math.max(maxGuard,guard.length);}
 return {dimension:dim,sites:n,eta,H,k,queries:totalRows,actualPowerTests:power,tooLight:low,highGrowthFiltered:failH,lowGrowthRows:selectedRows,clusteredRows:clusterRows,dispersedRows:resid,largestWeightBand:largestBand,distinctMaximalClusterFootprintKeys:macroBlocks.size,distinctSnappedBlockKeys:sblocks.size,paddedStockMemberChecks:coverage,accessibilityLevelTests:accTests,maxObservedAccessibleScales:maxObservedAccessible,allResidualBlockLabelsChecked:witnesses,nonhitMembersAlsoAccessible:nOutside,allAssignedRowsCovered:netQ,largestFiniteGreedyGuard:maxGuard};
}
console.log(JSON.stringify(run(),null,2));