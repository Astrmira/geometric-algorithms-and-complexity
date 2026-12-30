"use strict";
const data=INPUT;let V=[...new Set(data.types.map(x=>x[0]).filter(x=>BigInt(x)!==0n))].map(BigInt).sort((a,b)=>a<b?-1:a>b?1:0),U=V.filter(x=>!(x&(x-1n))),d=U.length;if(d!==data.rank)throw Error("rank");
let idx=V.map(x=>U.map((y,i)=>x&y?i:-1).filter(i=>i>=0));for(let j=0;j<V.length;j++)if(idx[j].reduce((x,i)=>x^U[i],0n)!==V[j])throw Error("basis");
let p=Array.from({length:d},(_,i)=>i),find=i=>p[i]===i?i:(p[i]=find(p[i]));for(let a of idx)for(let i of a.slice(1))p[find(i)]=find(a[0]);let groups=new Map();for(let i=0;i<d;i++){let k=find(i);if(!groups.has(k))groups.set(k,{axes:[],labels:[]});groups.get(k).axes.push(i)}for(let j=0;j<V.length;j++)groups.get(find(idx[j][0])).labels.push(j);
let weights=new Map();for(let [hx,b,m] of data.types){let x=String(BigInt(hx));if(!weights.has(x))weights.set(x,[0,0]);let w=weights.get(x);w[0]+=b*m;w[1]+=(1-b)*m}
const add=(x,y)=>{let z=new Map(x);for(let [a,b] of y)z.set(a,(z.get(a)||0n)+b);return z},mul=(x,y)=>{let z=new Map();for(let [a,b] of x)for(let [c,e] of y)z.set(a+c,(z.get(a+c)||0n)+b*e);return z};
const mono=a=>new Map([[a,1n]]),equal=(x,y)=>x.size===y.size&&[...x].every(([k,v])=>y.get(k)===v),mm=x=>{let a=Math.min(...x.keys());return[a,String(x.get(a))]},hist=x=>[...x.entries()].sort((a,b)=>a[0]-b[0]).map(([k,v])=>[k,String(v)]),hex=x=>"0x"+V[x].toString(16);
function rank(A,r){let b=Array(r).fill(0),n=0;for(let x of A){while(x){let j=31-Math.clz32(x);if(b[j])x^=b[j];else{b[j]=x;n++;break}}}return n}
let records=[],roundHist=[],firstRoundWeightPatterns={},global=new Map([[weights.get("0")[0],1n]]),stats={ears:0,initialAllCandidates:0,initialOverlapComponents:0,firstRoundEars:0,secondRoundEars:0,allRemoved:0,balancedInitialLabels:0,balancedResponses:0,costNeutralResponses:0,biasedResponses:0,minBiasMagnitudeHistogram:{},rootsBalanced:0};
for(let G of [...groups.values()].sort((a,b)=>a.axes[0]-b.axes[0])){
 let r=G.axes.length,labels=G.labels.slice(),A=new Map(labels.map(j=>[j,idx[j].reduce((x,i)=>x^(1<<G.axes.indexOf(i)),0)]));
 function candidates(S){let R=rank(S.map(j=>A.get(j)),r),B=new Map(S.map(j=>[A.get(j),j])),out=[];for(let i=0;i<S.length;i++)for(let j=i+1;j<S.length;j++){let p=S[i],q=S[j],h=B.get(A.get(p)^A.get(q));if(h===undefined)continue;let rest=S.filter(k=>k!==p&&k!==q);if(rank(rest.map(k=>A.get(k)),r)===R-1)out.push([p,q,h])}return out}
 let c0=candidates(labels),primMembers=new Set(),primOverlap=false,primAnchors=new Set(c0.map(x=>x[2]));for(let [p,q,h] of c0){if(primMembers.has(p)||primMembers.has(q)||primAnchors.has(p)||primAnchors.has(q))primOverlap=true;primMembers.add(p);primMembers.add(q)}
 if(primOverlap)stats.initialOverlapComponents++;stats.initialAllCandidates+=c0.length;
 let F=new Map(labels.map(j=>[j,weights.get(String(V[j])).map(mono)]));
 stats.balancedInitialLabels+=labels.filter(j=>equal(...F.get(j))).length;
 let ears=[],round=0,S=labels.slice(),localRounds=[],firstRoundCore=null;
 while(S.length>1){
  round++;let C=candidates(S);if(!C.length)break;let removed=new Set(),anchors=new Set(),selected=[];
  for(let [p,q,h] of C)if(!removed.has(p)&&!removed.has(q)&&!removed.has(h)&&!anchors.has(p)&&!anchors.has(q)){removed.add(p);removed.add(q);anchors.add(h);selected.push([p,q,h])}
  // if several ears same anchor, independent p's proved by per-ear series pair rank and disjoint supports; verify jointly rank
  let rest=S.filter(j=>!removed.has(j)),R=rank(S.map(j=>A.get(j)),r),RR=rank(rest.map(j=>A.get(j)),r);if(R-RR!==selected.length)throw Error("joint private rank");
  for(let [p,q,h] of selected){let P=F.get(p),Q=F.get(q),old=F.get(h),response=[add(mul(P[0],Q[0]),mul(P[1],Q[1])),add(mul(P[0],Q[1]),mul(P[1],Q[0]))],b=equal(response[0],response[1]),mins=response.map(mm),bias=mins[1][0]-mins[0][0];if(b)stats.balancedResponses++;if(!bias)stats.costNeutralResponses++;else stats.biasedResponses++;stats.minBiasMagnitudeHistogram[Math.abs(bias)]=(stats.minBiasMagnitudeHistogram[Math.abs(bias)]||0)+1;
   if(b!==(equal(P[0],P[1])||equal(Q[0],Q[1])))throw Error("difference product");if(round===1){let key=JSON.stringify([weights.get(String(V[p])),weights.get(String(V[q])),weights.get(String(V[h])),bias]);firstRoundWeightPatterns[key]=(firstRoundWeightPatterns[key]||0)+1}
   F.set(h,[mul(old[0],response[0]),mul(old[1],response[1])]);ears.push({round,p:hex(p),q:hex(q),h:hex(h),responseMin:mins,balanced:b,costBias:bias});F.delete(p);F.delete(q)}
  S=rest;localRounds[round]=selected.length;if(round===1){let core=S.map(h=>({h:hex(h),originalWeights:weights.get(String(V[h])),votes:[ears.filter(e=>e.h===hex(h)&&e.costBias>0).length,ears.filter(e=>e.h===hex(h)&&e.costBias<0).length],phaseMin:F.get(h).map(mm)}));let menus=[];if(S.length===3&&((A.get(S[0])^A.get(S[1])^A.get(S[2]))!==0||rank(S.map(h=>A.get(h)),r)!==2))throw Error("core triangle");for(let t=0;t<1<<S.length;t++){if(S.length===3&&((t&1)^((t>>1)&1)^((t>>2)&1)))continue;let cost=0,cnt=1n;for(let j=0;j<S.length;j++){let a=core[j].phaseMin[t>>j&1];cost+=a[0];cnt*=BigInt(a[1])}menus.push([t,cost,String(cnt)])}firstRoundCore={core,menus}}stats.ears+=selected.length;if(round===1)stats.firstRoundEars+=selected.length;if(round===2)stats.secondRoundEars+=selected.length;
  roundHist[round]=(roundHist[round]||0)+selected.length
 }
 let P=new Map,rr=rank(S.map(j=>A.get(j)),r);if(S.length!==1||rr!==1)throw Error("actual core non-singleton");let root=S[0];P=add(...F.get(root));if(equal(...F.get(root)))stats.rootsBalanced++;stats.allRemoved+=labels.length-1;
 let direct=new Map();for(let t=0;t<(1<<r);t++){let w=0;for(let j of labels){let x=A.get(j)&t,v=0;for(;x;x&=x-1)v^=1;w+=weights.get(String(V[j]))[v]}direct.set(w,(direct.get(w)||0n)+1n)}if(!equal(P,direct))throw Error("ear vs phase histogram");
 global=mul(global,P);let child=new Map();for(let e of ears){if(!child.has(e.h))child.set(e.h,[]);child.get(e.h).push([e.p,e.q])}
 function dep(h){let x=child.get(h)||[];return x.length?1+Math.max(...x.flat().map(dep)):0}let maxDepth=dep(hex(root));
 records.push({root:hex(root),r,n:labels.length,initialCandidates:c0.length,initialOverlap:primOverlap,earCount:ears.length,rounds:localRounds,maxDepth,rootChildren:(child.get(hex(root))||[]).length,rootPhaseMin:F.get(root).map(mm),rootBalanced:equal(...F.get(root)),min:mm(P),firstRoundCore,ears,hist:hist(P)})
}
let G=hist(global),target=global.get(13440)||0n,pattern={};for(let c of records){let key=c.r+"/"+c.n+"/"+c.initialCandidates+"/"+c.maxDepth+"/"+c.rootChildren;pattern[key]=(pattern[key]||0)+1}
let result={scope:"same fixed derived rank296 YES type dictionary, exact actual series-pair triangle ear acquisition, no raw",stats,pattern,firstRoundWeightPatterns,roundTotals:roundHist,targetCount:String(target),globalWeightSpectrum:G,components:records};
JSON.stringify(result)