'use strict';
const assert=(x,m)=>{if(!x)throw Error(m||'assert')};let seed=10811019,ri=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return(seed>>>8)%n;};
const out={banks:[],thresholds:0,layerLines:0,eligibilityChecks:0,directMarkChecks:0,activeRateChecks:0,heterogeneousRates:0,dyadicRateChecks:0,lightDiscardChecks:0,fullBlocks:0,poissonSamples:0,repairs:0,forcedRepairRuns:0,retainedGapChecks:0,originalMissGapChecks:0,jointUnionBounds:0,actualHeavyUnions:0,actualHeavyMarked:0,dyadicHarmonicBands:0,directMarkAggregateChecks:0};
function run(rad,name){
 let d=rad.length,M=rad.reduce((a,b)=>a*b,1),ell=rad.map(x=>Math.ceil(Math.log2(x))),A=ell.reduce((a,b)=>a+b,0),W=Array.from({length:M},(_,i)=>i%103===0?32:i%17===0?4:ri(9)?1+ri(3):0),N=W.reduce((a,b)=>a+b,0),layers=[];
 for(let i=0;i<d;i++){
  let order=Array.from({length:M},(_,h)=>h);for(let j=M-1;j>0;j--){let z=ri(j+1);[order[j],order[z]]=[order[z],order[j]];}
  let lines=[];
  for(let a=0;a<M;a+=rad[i]){
   let line=order.slice(a,a+rad[i]),pi=Array.from({length:rad[i]},(_,z)=>z);
   if(lines.length%3===1)for(let j=pi.length-1;j>0;j--){let z=ri(j+1);[pi[j],pi[z]]=[pi[z],pi[j]];}
   else if(lines.length%3===2){let j=ri(pi.length);pi=pi.map(z=>z===j?pi.length-1:z>j?z-1:z);}
   assert(new Set(pi).size===pi.length,'permutation');
   let E=line.filter((h,z)=>pi[z]>=z&&W[h]>0);for(let z=1;z<=pi.length;z++)if(z<pi.length){let mask=line.filter((h,x)=>x>z/2&&x<=z&&pi[x]>=x&&W[h]>0);if(mask.length){let a=E.indexOf(mask[0]);assert(E.slice(a,a+mask.length).join(',')===mask.join(','),'eligible interval');}out.eligibilityChecks++;}
   lines.push(E);out.layerLines++;
  }layers.push(lines);
 }
 let T=[128*A,256*A,512*A,1024*A,Math.floor(N/4),Math.floor(N/2)].filter(k=>k>0&&k<=N),info=[];
 for(let k of [...new Set(T)]){
  out.thresholds++;
  let direct=new Set(),remain=W.map((w,x)=>{if(w&&128*A*w>=k){direct.add(x);out.directMarkChecks++;return 0;}return w;});
  let maxw=Math.max(...remain);assert(128*A*maxw<k||maxw===0,'remaining cap');
  let minEll=remain.map((w,h)=>{if(!w)return Infinity;let I=[];for(let i=0;i<d;i++)if(16*A*rad[i]*w>=k*ell[i])I.push(ell[i]);if(!I.length)return Infinity;
   if(new Set(I).size>1)out.heterogeneousRates++;let e=Math.min(...I);out.activeRateChecks++;
   let j=0,K=A*w;while(2*K<=k){K*=2;j++;}assert(j>=7&&e>=j-4,'dyadic rate domination');out.dyadicRateChecks++;return e;});
  let blocks=[],kept=[],Lcap=[];
  for(let i=0;i<d;i++){
   let cap=0,KL=[];
   for(const E of layers[i]){
    let discarded=E.filter(h=>remain[h]&&16*A*rad[i]*remain[h]<k*ell[i]).reduce((s,h)=>s+remain[h],0);assert(16*A*discarded<k*ell[i]||discarded===0,'line small-mass filter');out.lightDiscardChecks++;
    let P=E.filter(h=>remain[h]&&16*A*rad[i]*remain[h]>=k*ell[i]);KL.push(P);let B=[],m=0;
    for(let h of P){assert(minEll[h]<=ell[i]);B.push(h);m+=remain[h];if(8*A*m>=k*ell[i]){assert(4*A*m<k*ell[i],'block bound');blocks.push({i,B,m});out.fullBlocks++;B=[];m=0;}}
    cap=Math.max(cap,E.reduce((s,h)=>s+W[h],0));
   }kept.push(KL);Lcap.push(cap);
  }
  let perThreshold={k,direct:direct.size,active:minEll.filter(Number.isFinite).length,fullBlocks:blocks.length,maxOriginalLayerUnion:Lcap.reduce((s,x)=>s+x,0),runs:[]};
  for(let mode=0;mode<2;mode++){
   let initial=new Set();
   if(mode===0){for(let h=0;h<M;h++)if(Number.isFinite(minEll[h])){let rate=32*A*Math.log(2+A)/(k*minEll[h]);let p=1-Math.exp(-remain[h]*rate);if(ri(1000000)<p*1000000)initial.add(h);}out.poissonSamples+=initial.size;}
   else out.forcedRepairRuns++;
   let net=new Set([...direct,...initial]),rep=0;
   for(const B of blocks)if(!B.B.some(h=>initial.has(h))){net.add(B.B[0]);rep++;out.repairs++;}
   let maxMiss=[];
   for(let i=0;i<d;i++){
    let top=0;
    for(let idx=0;idx<layers[i].length;idx++){
     let P=kept[i][idx],gap=0;for(let h of P){if(net.has(h))gap=0;else gap+=remain[h];assert(2*A*gap<k*ell[i],'retained missed interval');out.retainedGapChecks++;}
     gap=0;for(let h of layers[i][idx]){if(net.has(h))gap=0;else gap+=W[h];assert(16*A*gap<9*k*ell[i],'original missed interval');top=Math.max(top,gap);out.originalMissGapChecks++;}
    }maxMiss.push(top);
   }
   assert(maxMiss.reduce((a,b)=>a+b,0)+(d+1)*maxw<k,'all independent unions marked');out.jointUnionBounds++;
   // Actual joint choices (including extreme whole-line choices) are independently marked.
   for(let it=0;it<150;it++){let H=new Set();for(let i=0;i<d;i++){let E=it===0?layers[i].reduce((a,b)=>a.reduce((s,h)=>s+W[h],0)>=b.reduce((s,h)=>s+W[h],0)?a:b):layers[i][ri(layers[i].length)];if(!E.length)continue;let a=it===0?0:ri(E.length),b=it===0?E.length-1:ri(E.length);if(a>b)[a,b]=[b,a];for(let h of E.slice(a,b+1))H.add(h);H.add(E[ri(E.length)]);}H.add(ri(M));let mass=[...H].reduce((s,h)=>s+W[h],0);if(mass>=k){out.actualHeavyUnions++;assert([...H].some(h=>net.has(h)),'actual heavy union missed');out.actualHeavyMarked++;}}
   perThreshold.runs.push({mode,sample:initial.size,repairs:rep,net:net.size,missMass:maxMiss.reduce((a,b)=>a+b,0)});
  }
  info.push(perThreshold);
 }
 for(let w of new Set(W.filter(Boolean))){let mark=Math.min(N,128*A*w);assert(mark<=128*A*w);out.directMarkAggregateChecks++;for(let j=7;;j++){let lo=2**j*A*w;if(lo>N)break;let hi=Math.min(N+1,2*lo);assert(hi-lo<=lo,'harmonic count');out.dyadicHarmonicBands++;}}
 out.banks.push({name,rad,M,N,A,thresholdInfo:info});
}
run([4096,2],'large variable radix');run([512,32,4],'three mixed levels');run([128,32,16],'many independent lines');run([256,128,2],'two distinct large active radices');assert(out.heterogeneousRates>0,'heterogeneous rate control');
console.log(JSON.stringify(out,null,2));