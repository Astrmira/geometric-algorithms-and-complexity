
"use strict";
const A=(x,m)=>{if(!x)throw Error(m)},range=n=>Array.from({length:n},(_,i)=>i);
let result={banks:[],physicalBalls:0,physicalPowerChecks:0,nodePartialChecks:0,actualRepresentativeDeletionChecks:0,localRetainedGroups:0,localTraceNetChecks:0,localBandChecks:0,pieceEasyQueryChecks:0,integralSubstitutionChecks:0,combNegativeControls:0,balancedPositiveControls:0};
function run(kind,N,h){
 let nodes=[],roots=[];
 function divide(n){if(kind==="binary")return [n>>1,n-(n>>1)];if(kind==="comb")return [1,n-1];if(n<=4)return Array(n).fill(1);let a=Math.ceil(n*.7),b=n-a,q=Math.min(3,b);return [a,...range(q).map(i=>Math.floor(b/q)+(i<b%q?1:0))]}
 function mk(lo,hi){let v={id:nodes.length,lo,hi,size:hi-lo,C:[],heavy:null,light:[],root:null};nodes.push(v);if(hi-lo===1)return v;let at=lo;for(let n of divide(hi-lo)){let c=mk(at,at+n);v.C.push(c);at+=n}A(at===hi,"exact partition");v.heavy=v.C.reduce((a,b)=>a.size>=b.size?a:b);v.light=v.C.filter(c=>c!==v.heavy);v.h=Math.min(h,v.C.length);return v}
 let root=mk(0,N);
 function chains(v,R){if(!R){R=v;roots.push(R)}v.root=R;if(v.C.length===0){R.rep=v.lo;return}for(let c of v.C)chains(c,c===v.heavy?R:null)}
 chains(root,null);for(let v of nodes)if(v.heavy)A(v.root.rep>=v.heavy.lo&&v.root.rep<v.heavy.hi,"actual shared heavy leaf");
 let B=[],local=new Map();
 function ins(G){let k=G.v.id+":"+G.lo+":"+G.hi;if(!local.has(k))local.set(k,G);return local.get(k)}
 for(let l=0;l<N;l++)for(let hi=l+1;hi<=N;hi++){
  let r=hi-1,rr=4*(r-l)**2+1;for(let x=0;x<N;x++){let f=rr-4*(2*x-l-r)**2;A((f>0)===(l<=x&&x<hi)&&f!==0,"literal strict ball interval");result.physicalPowerChecks++}result.physicalBalls++;
  let G=[];
  for(let v of nodes)if(v.C.length){
   let full=v.C.filter(c=>l<=c.lo&&c.hi<=hi),part=v.C.filter(c=>Math.max(l,c.lo)<Math.min(hi,c.hi)&&!(l<=c.lo&&c.hi<=hi)),R=v.C.filter(c=>l<=c.lo&&c.lo<hi);
   A(part.length<=2,"actual interval cuts at most two child blocks");result.nodePartialChecks++;
   A(full.every(c=>R.includes(c))&&R.filter(c=>!full.includes(c)).every(c=>part.includes(c))&&R.length-full.length<=2,"actual representative trace deletes at most actual partial children");result.actualRepresentativeDeletionChecks++;
   if(full.length>0&&full.length<=v.h&&part.length<=2){
    let lo=full[0].lo,end=full[full.length-1].hi;A(full.reduce((a,c)=>a+c.size,0)===end-lo,"actual local full child group consecutive");
    G.push(ins({v,C:full,lo,hi:end,mass:end-lo}));result.localRetainedGroups++;
   }
  }
  let single=0,pair=0;
  for(let a of G){single=Math.max(single,a.mass);pair=Math.max(pair,a.mass);for(let b of G){let inter=Math.max(0,Math.min(a.hi,b.hi)-Math.max(a.lo,b.lo));pair=Math.max(pair,a.mass+b.mass-inter)}}
  A(pair<=hi-l&&single<=pair,"retained pieces genuinely within original trace");
  B.push({l,hi,mass:hi-l,G,single,pair,easy1:single*4>=hi-l,easy2:pair*2>=hi-l})
 }
 let L=[...local.values()],nets=[],J=0,localCost=0,localHitCount=0;
 for(let k=1;k<=N;k++){
  let net=new Set();for(let R of roots)if(R.size>=k)net.add(R.rep);
  let D=new Map();
  for(let v of nodes)if(v.C.length&&v.light.reduce((s,c)=>s+c.size,0)>=k){
   let large=new Set(),band=[],mark=new Set();for(let c of v.light)if(c.size>=k){large.add(c);net.add(c.root.rep)}else if(c.size*2*v.h>=k)band.push(c);
   let a=0;for(let c of band){a+=c.size;if(2*a>=k){mark.add(c);net.add(c.root.rep);a=0}}
   D.set(v.id,{large,band,mark})
  }
  for(let G of L)if(G.mass>=k){let actual=[...net].some(i=>G.lo<=i&&i<G.hi);A(actual,"actual local full-child net hit");result.localTraceNetChecks++;if(G.C.includes(G.v.heavy)){A(net.has(G.v.root.rep),"actual heavy local group hit by shared rep");continue}
   let d=D.get(G.v.id);A(d,"local residual node weight >=k");if(G.C.some(c=>d.large.has(c)))continue;
   let bm=G.C.filter(c=>d.band.includes(c)).reduce((a,c)=>a+c.size,0);A(bm*2>=k&&G.C.some(c=>d.mark.has(c)),"actual bounded-noise local band proof");result.localBandChecks++;
  }
  nets[k]=net;J+=net.size;
 }
 let stats={kind,N,h,queries:B.length,uniqueLocal:L.length,localJ:J,easy1:B.filter(x=>x.easy1).length,easy2:B.filter(x=>x.easy2).length};
 let cost=0;
 for(let k=1;k<=N;k++){
  let t=Math.ceil(k/4),net=nets[t];cost+=net.size;
  for(let Q of B)if(Q.mass>=k&&(Q.easy1||Q.easy2)){
   A((Q.easy1&&4*Q.single>=Q.mass||Q.easy2&&2*Q.pair>=Q.mass)&&[...net].some(i=>Q.l<=i&&i<Q.hi),"actual piece easy original ball hit");result.pieceEasyQueryChecks++;
  }
 }
 A(cost<=4*J,"discrete exact threshold substitution bound");result.integralSubstitutionChecks++;
 if(kind==="binary"){A(B.every(x=>x.easy1),"aligned balanced stock all intervals contain one complete dyadic >=quarter");result.balancedPositiveControls+=B.length}
 if(kind==="comb"){
  let p=B.find(Q=>Q.l===0&&Q.hi===N/2);A(p.single===1&&p.pair===2&&!p.easy1&&!p.easy2,"actual long prefix comb no bounded retained mass");result.combNegativeControls++;
  stats.prefixNegative={mass:p.mass,single:p.single,pair:p.pair,groups:p.G.length}
 }
 stats.easyCostBound=cost;result.banks.push(stats);
}
for(let cfg of [["binary",32,2],["binary",64,2],["comb",32,2],["comb",64,2],["multi",32,3],["multi",64,3]])run(...cfg);
text(JSON.stringify(result,null,2));
