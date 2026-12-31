'use strict';
// Offline workload diagnostic; no production connection or dynamic index rewrite.
// Header config plus one query per JSONL row. Integer counts, caller-supplied oracle.
function need(x,m){if(!x)throw Error(m);}
function integer(v,positive=false){return Number.isSafeInteger(v)&&(positive?v>0:v>=0);}
function keys(xs,m){need(Array.isArray(xs),m);need(new Set(xs).size===xs.length,m+' duplicates');return new Set(xs);}
function page(p){need(Array.isArray(p)&&p.length===2&&typeof p[0]==='string'&&integer(p[1]),'invalid page tuple');return JSON.stringify(p);}
function zeros(){return {logicalVectorRequests:0,uniqueVectorsWithinQueries:0,knownVectorPayloadBytes:0,unknownPayloadRequests:0,logicalPageReferences:0,windowDistinctPageRequests:0,cachePageHits:0,simulatedPageMissReads:0,simulatedFullPageBytes:0,simulatedContiguousReadRuns:0,nonemptyWindows:0};}
function plus(a,b){for(let k in a){a[k]+=b[k];need(Number.isSafeInteger(a[k]),'counter exceeds safe integer');}}
function dif(a,b){let o={};for(let k in a)o[k]=a[k]-b[k];return o;}
function freshCache(cap,seed=[]){let L=new Map;for(let p of seed){L.delete(p);L.set(p,1);}while(L.size>cap)L.delete(L.keys().next().value);return L;}
function consume(P,windows,cap,L,pageSize,maxRun){
 let cnt=zeros(),uv=new Set;for(let w of windows){if(!w.length)continue;cnt.nonemptyWindows++;let req=new Set;
 for(let id of w){let x=P.get(id);need(x,'unknown vector '+id);uv.add(id);cnt.logicalVectorRequests++;
 if(x.bytes===null)cnt.unknownPayloadRequests++;else cnt.knownVectorPayloadBytes+=x.bytes;
 for(let k of x.pages){cnt.logicalPageReferences++;req.add(k);}}
 cnt.windowDistinctPageRequests+=req.size;let miss=[];
 for(let p of req){if(L.has(p))cnt.cachePageHits++;else miss.push(p);}
 cnt.simulatedPageMissReads+=miss.length;cnt.simulatedFullPageBytes+=pageSize*miss.length;
 let sort=miss.map(p=>JSON.parse(p)).sort((a,b)=>a[0]<b[0]?-1:a[0]>b[0]?1:a[1]-b[1]),last=null,n=0;
 for(let p of sort){if(last===null||p[0]!==last[0]||p[1]!==last[1]+1||n>=maxRun){cnt.simulatedContiguousReadRuns++;n=1;}else n++;last=p;}
 // Pinned batch model: test initial residence, use whole window's distinct set,
 // then update deterministic first-touch LRU state for the next supplied window.
 for(let p of req){L.delete(p);L.set(p,1);while(L.size>cap)L.delete(L.keys().next().value);}}
 cnt.uniqueVectorsWithinQueries=uv.size;return cnt;
}
function modelOK(m){return m==='exact_best_first_same_leaf_bound'||m==='other_or_unknown';}
class Evaluator{
 constructor(config){
  need(config&&config.type==='config','missing config header');this.c=config;this.P=new Map;this.M=new Map;this.qids=new Set;this.usedMasks=new Set;this.allMaskIDs=new Set;this.baselineIDs=new Set;this.diagnosticIDs=new Set;
  need(integer(config.pageSize,true)&&integer(config.capacityPages)&&integer(config.maxRunPages,true),'invalid page settings');
  for(let row of config.vectors){need(typeof row.id==='string'&&!this.P.has(row.id),'duplicate or invalid vector');let p=row.pages.map(page);need(p.length>0,'vector no pages');keys(p,'vector pages');need(row.bytes==null||integer(row.bytes),'invalid payload bytes');this.P.set(row.id,{pages:p,bytes:row.bytes??null});}
  for(let row of config.masks){need(typeof row.id==='string'&&!this.M.has(row.id),'duplicate mask');let S=keys(row.vectors,'mask');for(let x of S){need(this.P.has(x),'unknown mask vector');this.allMaskIDs.add(x);}this.M.set(row.id,S);}
  let seed=(config.initialCachePages||[]).map(page);keys(seed,'initial pages');this.baseWarm=freshCache(config.capacityPages,seed);this.diagWarm=freshCache(config.capacityPages,seed);
  this.base={coldPerQuery:zeros(),sharedLRU:zeros()};this.diag={coldPerQuery:zeros(),sharedLRU:zeros()};
  this.status={queries:0,oracleSupplied:0,baselineEqualsOracle:0,maskContainsOracle:0,maskMissingOracle:0,maskUnavailable:0,oracleUnavailable:0,exactModelTraceCompatible:0,otherModelOpportunityOnly:0,filteredDiagnosticQueries:0,fallbackQueries:0,queriesSavingLogicalRequests:0,queriesSavingSharedPages:0,queriesSavingNoSharedPagesDespiteLogical:0,queriesIncreasingSharedPages:0};
  this.max={logicalVectorRequestsRemoved:0,sharedPageReadsRemoved:0,sharedPageReadsAdded:0};
 }
 add(q){
  let C=this.c,P=this.P,st=this.status;
  need(q&&q.type==='query'&&typeof q.id==='string'&&!this.qids.has(q.id),'invalid/duplicate query');this.qids.add(q.id);need(integer(q.k,true)&&q.k<=P.size&&modelOK(q.model),'invalid rank or model');
  need(Array.isArray(q.windows),'missing logical access windows');
  for(let w of q.windows){need(Array.isArray(w),'bad logical window');for(let i of w)need(P.has(i),'unknown read ID '+i);}
  let reads=q.windows.flat(),oracle=q.exactTopK??null,result=q.observedResult??null,mask=q.maskId==null?null:this.M.get(q.maskId);
  if(q.maskId!=null)need(mask,'unknown mask id');
  for(let [v,label] of [[oracle,'oracle'],[result,'result']])if(v!==null){need(Array.isArray(v)&&v.length===q.k,label+' length mismatch');keys(v,label);for(let i of v)need(P.has(i),'unknown '+label+' vector');}
  const exactAgreement=oracle!==null&&result!==null&&oracle.every((id,j)=>id===result[j]);
  const audit=oracle!==null&&mask&&oracle.every(i=>mask.has(i));
  if(oracle!==null)st.oracleSupplied++;else st.oracleUnavailable++;
  if(exactAgreement)st.baselineEqualsOracle++;
  if(!mask)st.maskUnavailable++;else if(oracle!==null){if(audit)st.maskContainsOracle++;else st.maskMissingOracle++;}
  if(mask)this.usedMasks.add(q.maskId);
  let seen=new Set(reads),model=q.model==='exact_best_first_same_leaf_bound'&&oracle!==null&&exactAgreement&&seen.size===reads.length&&oracle.every(i=>seen.has(i));
  // Compatibility of the supplied trace is NOT proof of the stated search model.
  // An approximate/other search can only contribute candidate-overlap opportunity.
  if(model&&audit)st.exactModelTraceCompatible++;else if(audit)st.otherModelOpportunityOnly++;
  let filtered=audit?q.windows.map(w=>w.filter(i=>mask.has(i))):q.windows;
  st.queries++;if(audit)st.filteredDiagnosticQueries++;else st.fallbackQueries++;
  for(let i of reads)this.baselineIDs.add(i);for(let w of filtered)for(let i of w)this.diagnosticIDs.add(i);
  let a=consume(P,q.windows,C.capacityPages,freshCache(C.capacityPages),C.pageSize,C.maxRunPages),
      b=consume(P,filtered,C.capacityPages,freshCache(C.capacityPages),C.pageSize,C.maxRunPages),
      aw=consume(P,q.windows,C.capacityPages,this.baseWarm,C.pageSize,C.maxRunPages),
      bw=consume(P,filtered,C.capacityPages,this.diagWarm,C.pageSize,C.maxRunPages);
  plus(this.base.coldPerQuery,a);plus(this.diag.coldPerQuery,b);plus(this.base.sharedLRU,aw);plus(this.diag.sharedLRU,bw);
  let d=a.logicalVectorRequests-b.logicalVectorRequests,g=aw.simulatedPageMissReads-bw.simulatedPageMissReads;
  if(d>0)st.queriesSavingLogicalRequests++;if(g>0)st.queriesSavingSharedPages++;if(d>0&&g===0)st.queriesSavingNoSharedPagesDespiteLogical++;if(g<0)st.queriesIncreasingSharedPages++;
  this.max.logicalVectorRequestsRemoved=Math.max(this.max.logicalVectorRequestsRemoved,d);this.max.sharedPageReadsRemoved=Math.max(this.max.sharedPageReadsRemoved,g);this.max.sharedPageReadsAdded=Math.max(this.max.sharedPageReadsAdded,-g);
 }
 result(){
  let entries=0,used=0;for(let S of this.M.values())entries+=S.size;for(let m of this.usedMasks)used+=this.M.get(m).size;
  return {scope:'counterfactual filtering of supplied logical trace; page layout/LRU simulation, not measured physical I/O',audit:{...this.status},storage:{physicalVectors:this.P.size,storedMasks:this.M.size,allStoredMaskIDEntries:entries,uniqueIDsAcrossStoredMasks:this.allMaskIDs.size,usedMasks:this.usedMasks.size,usedMaskIDEntries:used},distinctVectorIDsAcrossWorkload:{baseline:this.baselineIDs.size,filteredDiagnostic:this.diagnosticIDs.size},baseline:this.base,filteredDiagnostic:this.diag,baselineMinusDiagnostic:{coldPerQuery:dif(this.base.coldPerQuery,this.diag.coldPerQuery),sharedLRU:dif(this.base.sharedLRU,this.diag.sharedLRU)},maximumPerQuery:this.max};
 }
}
function evaluate(c,Q){let e=new Evaluator(c);for(let q of Q)e.add(q);return e.result();}
module.exports={Evaluator,evaluate};
if(typeof require!=='undefined'&&typeof module!=='undefined'&&require.main===module){(async()=>{let file=process.argv[2];need(file,'usage: node trace_evaluator.js workload.jsonl');let e=null,fs=require('fs'),r=require('readline').createInterface({input:fs.createReadStream(file,'utf8'),crlfDelay:Infinity});for await(let line of r){if(!line.trim())continue;let x=JSON.parse(line);if(e===null)e=new Evaluator(x);else e.add(x);}need(e,'empty file');console.log(JSON.stringify(e.result(),null,2));})().catch(e=>{console.error(e.message);process.exitCode=1;});}
