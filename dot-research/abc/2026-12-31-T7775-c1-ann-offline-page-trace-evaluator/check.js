'use strict';
const {evaluate}=require('./trace_evaluator.js'),A=(x,m)=>{if(!x)throw Error(m);};
function config(vectors,masks,cap=2,max=2,seed=[]){return {type:'config',pageSize:4096,capacityPages:cap,maxRunPages:max,vectors:vectors.map(([id,pages,bytes])=>({id,pages:pages.map(x=>Array.isArray(x)?x:['f',x]),bytes})),masks:masks.map(([id,vectors])=>({id,vectors})),initialCachePages:seed};}
const exact='exact_best_first_same_leaf_bound',other='other_or_unknown';
function q(id,windows,maskId,oracle=['a'],observed=oracle,model=exact){return {type:'query',id,k:oracle?.length||observed?.length||1,windows,maskId,model,exactTopK:oracle,observedResult:observed};}
let vectors=[['a',[0],100],['a2',[0],20],['b',[1],200],['c',[2,3],300],['d',[4],400],['e',[8],500],['z',[9],600]];
let masks=[['ma',['a']],['mb',['b']],['mac',['a','c']],['mab',['a','b']],['mc',['c']],['mbe',['b','e']],['mAll',vectors.map(x=>x[0])]];
let cfg=config(vectors,masks,4,2);
let rows=[q('one',[['a','a2','b','c']],'mab'),q('same-page',[['a','a2']],'ma'),q('invalid',[['a','b']],'mb'),q('unknown-oracle',[['a','c']],'ma',null,['a']),q('graph-only',[['a','e','z','a']],'ma',['a'],['e'],other),q('multi-page',[['c','d']],'mc',['c'])];
let full=evaluate(cfg,rows);
A(full.audit.queries===6&&full.audit.oracleSupplied===5&&full.audit.exactModelTraceCompatible===3&&full.audit.otherModelOpportunityOnly===1&&full.audit.fallbackQueries===2,'audit categories');
A(full.audit.maskMissingOracle===1&&full.audit.oracleUnavailable===1,'bad/absent oracle falls back');
let same=evaluate(cfg,[q('dup',[['a','a2']],'ma')]);
A(same.baselineMinusDiagnostic.coldPerQuery.logicalVectorRequests===1&&same.baselineMinusDiagnostic.coldPerQuery.simulatedPageMissReads===0&&same.baselineMinusDiagnostic.coldPerQuery.simulatedContiguousReadRuns===0,'logical saving no page saving');
let multi=evaluate(cfg,[q('multi',[['c','d']],'mc',['c'])]);
A(multi.baseline.coldPerQuery.logicalPageReferences===3&&multi.baseline.coldPerQuery.simulatedContiguousReadRuns===2&&multi.filteredDiagnostic.coldPerQuery.simulatedContiguousReadRuns===1,'coalescing and multi-page');
let bad=evaluate(cfg,[q('unsafe',[['a','b','c']],'mb'),q('unknown',[['a','c']],'ma',null,['a'])]);
A(bad.audit.fallbackQueries===2&&Object.values(bad.baselineMinusDiagnostic.coldPerQuery).every(x=>x===0),'no filtering unsafe/missing');
let cacheFixture=config([['a',[0],10],['a2',[0],10],['b',[1],10]],[['mb',['b']],['ma',['a2']]],4,8);
let warm=evaluate(cacheFixture,[q('p',[['b','a']],'mb',['b']),q('q',[['a2']],'ma',['a2'])]);
A(warm.baselineMinusDiagnostic.sharedLRU.logicalVectorRequests===1&&warm.baselineMinusDiagnostic.sharedLRU.simulatedPageMissReads===0&&warm.audit.queriesIncreasingSharedPages===1,'lost warming changes later physical reads');
let preload=evaluate(config(vectors,masks,2,2,[['f',0]]),[q('preload',[['a']],'ma')]);
A(preload.baseline.coldPerQuery.simulatedPageMissReads===1&&preload.baseline.sharedLRU.simulatedPageMissReads===0,'cold vs explicit warm');
let seq=evaluate(config(vectors,masks,1,2),[q('window-reuse',[['a'],['a','a2'],['b'],['a']],'mAll',['a'],['a'],other)]);
A(seq.baseline.coldPerQuery.logicalVectorRequests===5&&seq.baseline.coldPerQuery.windowDistinctPageRequests===4&&seq.baseline.coldPerQuery.simulatedPageMissReads===3,'one-page eviction and window coalescing');
function brute(header,qs,cold,filtered){
 let V=new Map(header.vectors.map(x=>[x.id,x])),M=new Map(header.masks.map(m=>[m.id,new Set(m.vectors)])),L=header.initialCachePages.map(JSON.stringify).slice(-header.capacityPages);
 if(!header.capacityPages)L=[];let total={r:0,p:0,m:0,c:0};for(let q of qs){if(cold)L=[];let mask=M.get(q.maskId),use=filtered&&mask&&q.exactTopK&&q.exactTopK.every(id=>mask.has(id));
 for(let w of q.windows){let U=[];for(let id of w){if(use&&!mask.has(id))continue;total.r++;
 for(let p of V.get(id).pages){let k=JSON.stringify(p);if(!U.includes(k))U.push(k);}}
 total.p+=U.length;let mm=U.filter(k=>!L.includes(k)).map(k=>JSON.parse(k));total.m+=mm.length;
 let files={};for(let [f,p] of mm)(files[f]??=[]).push(p);for(let x of Object.values(files)){x.sort((a,b)=>a-b);let last=-2,n=0;for(let p of x){if(p!==last+1||n===header.maxRunPages){total.c++;n=0;}n++;last=p;}}
 for(let k of U){L=L.filter(x=>x!==k);L.push(k);while(L.length>header.capacityPages)L.shift();}}}return total;}
let state=31242507,random=n=>{state=(Math.imul(state,1664525)+1013904223)>>>0;return state%n;},checks=0,randomQueries=0;
for(let it=0;it<18;it++){let V=Array.from({length:22},(_,j)=>['v'+j,Array.from({length:1+j%3},(_,h)=>['F'+(j%2),(3*j+h)%17]),500+j]),M=Array.from({length:6},(_,j)=>['m'+j,V.filter((_,i)=>(i+j)%3!==0).map(x=>x[0])]),C=config(V,M,it%6,1+it%4,[['F0',4],['F1',6]]),Q=[];
 for(let z=0;z<63;z++){let mask=random(6),W=Array.from({length:1+random(6)},()=>Array.from({length:random(12)},()=>V[random(V.length)][0])),oracle=[V[random(V.length)][0]];
 Q.push(q('random'+z,W,M[mask][0],z%5?oracle:null,oracle,other));}
 let T=evaluate(C,Q);for(let cold of [true,false])for(let filter of [true,false]){let x=brute(C,Q,cold,filter),y=T[filter?'filteredDiagnostic':'baseline'][cold?'coldPerQuery':'sharedLRU'];A(x.r===y.logicalVectorRequests&&x.p===y.windowDistinctPageRequests&&x.m===y.simulatedPageMissReads&&x.c===y.simulatedContiguousReadRuns,'independent list/cache/run oracle');checks+=4;}randomQueries+=Q.length;}
console.log(JSON.stringify({complete:true,fixture:full,samePage:same.baselineMinusDiagnostic,warmTransfer:{savings:warm.baselineMinusDiagnostic,addedLater:warm.audit.queriesIncreasingSharedPages},preloadCold:preload.baseline.coldPerQuery.simulatedPageMissReads,preloadWarm:preload.baseline.sharedLRU.simulatedPageMissReads,randomQueries,independentAggregateChecks:checks},null,2));
