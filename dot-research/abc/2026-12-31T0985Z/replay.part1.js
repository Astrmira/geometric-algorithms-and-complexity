'use strict';
const assert=require('node:assert/strict');
let seed=0x918ad234;function rand(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n;}
function shuffle(a){for(let i=a.length-1;i>0;i--){const j=rand(i+1);[a[i],a[j]]=[a[j],a[i]];}return a;}
let stats={stocks:0,productiveStocks:0,physicalSegmentPairs:0,initialPairs:0,oldDemands:0,matchedContractions:0,sccContractions:0,equalContractions:0,starContractions:0,redundantDeletes:0,productivityDeletes:0,parallelDeletes:0,loopDeletes:0,oldReachChecks:0,survivingCoreComponents:0,coreVertices:0,coreEdges:0,triangleFaces:0,otherFaces:0,faceDartChecks:0,faceIdentityChecks:0,directedPaths:0,hiddenVisits:0,restoredPairs:0,restoredReachChecks:0,rotationChecks:0,boundaryChecks:0,fullCopyReachChecks:0,fullCopyRotationChecks:0,fullCopyBoundaryChecks:0,directResidualEdges:0,selectiveCopies:0,selectiveCoverChecks:0};
function ori(a,b,c){return (b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);}
function on(a,b,p){return ori(a,b,p)===0&&Math.min(a[0],b[0])<=p[0]&&p[0]<=Math.max(a[0],b[0])&&Math.min(a[1],b[1])<=p[1]&&p[1]<=Math.max(a[1],b[1]);}
function cross(P,e,f){const [a,b]=e,[c,d]=f;if(e.some(x=>f.includes(x))){const u=e.find(x=>f.includes(x)),v=e.find(x=>x!==u),w=f.find(x=>x!==u);return v===w||on(P[u],P[v],P[w])||on(P[u],P[w],P[v]);}
 const o=[ori(P[a],P[b],P[c]),ori(P[a],P[b],P[d]),ori(P[c],P[d],P[a]),ori(P[c],P[d],P[b])];
 return Math.sign(o[0])*Math.sign(o[1])<0&&Math.sign(o[2])*Math.sign(o[3])<0||on(P[a],P[b],P[c])||on(P[a],P[b],P[d])||on(P[c],P[d],P[a])||on(P[c],P[d],P[b]);
}
function vcmp(v,w,o=[1,0]){const C=(a,b)=>a[0]*b[1]-a[1]*b[0],D=(a,b)=>a[0]*b[0]+a[1]*b[1],half=x=>C(o,x)>0||C(o,x)===0&&D(o,x)>=0?0:1;const h=half(v)-half(w);return h||-Math.sign(C(v,w));}
function canAdd(P,E,e){for(let k=0;k<P.length;k++)if(!e.includes(k)&&on(P[e[0]],P[e[1]],P[k]))return false;return E.every(f=>!cross(P,e,f));}
function plane(P,E){for(let i=0;i<E.length;i++){for(let k=0;k<P.length;k++)if(!E[i].includes(k))assert(!on(P[E[i][0]],P[E[i][1]],P[k]));for(let j=0;j<i;j++){stats.physicalSegmentPairs++;assert(!cross(P,E[i],E[j]));}}}
function reach(A,s){let R=new Set([s]),Q=[s];for(let u of Q)for(let v of A[u])if(!R.has(v)){R.add(v);Q.push(v);}return R;}


const pairStats={boundaryStocks:0,covers:0,runMasks:0,runBoundaryOrders:0,actualCoreVisits:0,multiRunVariables:0,minimalityOptions:0,properAncestors:0,sideBanks:0,chosenMixedSlots:0,chosenPureSlots:0,weightedCoreChecks:0,doubledSameVariable:0,doubledDifferentVariables:0,mixedPureDoubles:0,uncrossableTests:0,doubleNoncrossings:0,independentCovers:0,independentLongGapTests:0,independentExactBoundChecks:0,fullMMCrossChecks:0,triangulations:0,interiorMMFlips:0,mixedBoundaryMM:0,refinedWeightedChecks:0,maxPaid:0};
function indices(mask,n){return Array.from({length:n},(_,i)=>i).filter(i=>!!(mask>>BigInt(i)&1n));}
function extremeChecks(N,I){
 if(!N.boundary)return;pairStats.boundaryStocks++;
 const n=N.n,O=N.boundary.order,rank=Array(n).fill(-1);O.forEach((v,i)=>rank[v]=i);
 const oldEdges=N.fullH,full=(1n<<BigInt(n))-1n,base=new Set([String(full)]),adj=Array.from({length:n},()=>new Set());
 for(let[a,b] of oldEdges){adj[a].add(b);adj[b].add(a);}
 if(n<=12)for(let z=0;z<1<<n;z++){const K=BigInt(z);if(oldEdges.every(([a,b])=>!!(K>>BigInt(a)&1n)||!!(K>>BigInt(b)&1n)))base.add(String(K));}
 else for(let st of [0,1,2,3,4,5]){let S=0n;for(let j=0;j<n;j++){let a=O[(j*(st%2? -1:1)+n+st)%n];if([...adj[a]].every(b=>!(S>>BigInt(b)&1n)))S|=1n<<BigInt(a);}base.add(String(full^S));}
 for(let K of N.testCoverMasks||[]){assert(oldEdges.every(([a,b])=>!!(K>>BigInt(a)&1n)||!!(K>>BigInt(b)&1n)));base.add(String(K));}
 const H=N.V.flatMap((v,i)=>v.active&&v.old===-1?[i]:[]),ancestors=new Map,groups=new Map;
 let actual=0;
 for(let v of H){for(let s of[0,1]){
  let q=2*v+s;ancestors.set(q,N.reach(I.L.R,q));let R=N.V[v].rot,idx=R.findIndex((e,i)=>N.sign(v,e)!==N.sign(v,R[(i+R.length-1)%R.length]));assert(idx>=0);R=R.slice(idx).concat(R.slice(0,idx));
  let G=[];for(let e of R){let out=N.sign(v,e)===s,A=I.L.arcs.find(([a,b,f])=>f===e&&(out?a===q:b===q));assert(A);let mask=out?I.B[A[1]]:I.A[A[0]];assert(mask);if(!G.length||G.at(-1).out!==out)G.push({out,mask:0n});G.at(-1).mask|=mask;}
  assert(G.length%2===0&&G.length>=2);let all=0n,a=0n,b=0n;
  G.forEach(D=>{assert(D.mask&&!(D.mask&all));all|=D.mask;if(D.out)b|=D.mask;else a|=D.mask;pairStats.runMasks++;});
  assert.equal(a,I.A[q]);assert.equal(b,I.B[q]);
  let C=[];for(let u of O){let j=G.findIndex(D=>D.mask>>BigInt(u)&1n);if(j>=0&&C.at(-1)!==j)C.push(j);}
  if(C.length>1&&C[0]===C.at(-1))C.pop();
  assert(C.length===G.length&&new Set(C).size===G.length&&[1,G.length-1].some(d=>C.every((v,i)=>(C[(i+1)%C.length]-v+G.length)%G.length===d)),'run boundary order');pairStats.runBoundaryOrders++;
  groups.set(q,G.filter(D=>D.out).map(D=>D.mask));
  if(s===0){actual+=G.length/2;if(G.length>2)pairStats.multiRunVariables++;}
 }}
 pairStats.actualCoreVisits+=actual;pairStats.maxPaid=Math.max(pairStats.maxPaid,actual);
 const dist=(a,b)=>(rank[b]-rank[a]+n)%n,pair=(a,c)=>a<c?a+','+c:c+','+a;
 const alt=(a,c,b,d)=>new Set([a,c,b,d]).size===4&&((dist(a,b)<dist(a,c))!==(dist(a,d)<dist(a,c)));
 for(let code of base){const K=BigInt(code),m=indices(K,n).length,S=full^K;pairStats.covers++;
  const independent=oldEdges.every(([a,b])=>!(K>>BigInt(a)&1n)||!(K>>BigInt(b)&1n)),opts=[],sideMap=new Map,tally=new Map,chosenMixed=[];
  for(let v of H){let selected=[];for(let s of [0,1]){const q=2*v+s,A=I.A[q],B=I.B[q];if(A&S)continue;let ss=new Set;
   for(let G of groups.get(q)){let chosen=null;for(let b of indices(G,n)){
    const ar=indices(A,n).sort((x,y)=>dist(b,x)-dist(b,y)),a=Math.min(ar[0],ar.at(-1)),c=Math.max(ar[0],ar.at(-1));assert(a!==c);let side=+(dist(a,b)<dist(a,c)),M=(1n<<BigInt(a))|(1n<<BigInt(c));
    for(let u of ancestors.get(q)){if(u===q)continue;pairStats.properAncestors++;assert((I.A[u]&M)!==M,'earlier common ancestor');}
    let opt={q,v,a,c,b,side,mixed:!!(B&S),pair:pair(a,c)};if(!chosen)chosen=opt;opts.push(opt);pairStats.minimalityOptions++;
    const k=opt.pair+';'+side;if(!sideMap.has(k))sideMap.set(k,new Set());sideMap.get(k).add(v);
   }
   const k=chosen.pair+';'+chosen.side;assert(!ss.has(k),'duplicate output run slot');ss.add(k);selected.push(chosen);
  }}assert(selected.length);let mix=selected[0].mixed,local=0;
  for(let x of selected){assert.equal(x.mixed,mix);let w=mix?2:1;local+=w;
   if(!tally.has(x.pair))tally.set(x.pair,[]);tally.get(x.pair).push({...x,w});
   if(mix){chosenMixed.push(x);pairStats.chosenMixedSlots++;}else pairStats.chosenPureSlots++;
  }
  assert.equal(local,2*groups.get(2*v).length);
 }
 for(let D of sideMap.values()){assert(D.size<=1,'same-side distinct variable conflict');pairStats.sideBanks++;}
 let weighted=0;const extra=[];
 for(let D of tally.values()){assert(D.length<=2);if(D.length===2){
   const[a,b]=D;assert(a.side!==b.side);
   if(a.v===b.v){assert(a.q===b.q&&I.A[a.q]===((1n<<BigInt(a.a))|(1n<<BigInt(a.c))));pairStats.doubledSameVariable++;}
   else pairStats.doubledDifferentVariables++;
   if(a.mixed||b.mixed){
    extra.push(a);if(a.mixed!==b.mixed)pairStats.mixedPureDoubles++;
    for(let x of chosenMixed){assert(!alt(a.a,a.c,x.a,x.c),'crossing mixed assignment meets excess pair');pairStats.uncrossableTests++;}
   }
  }
  let w=D.reduce((a,b)=>a+b.w,0);weighted+=w;assert(w<=2+(D.length===2&&D.some(x=>x.mixed)?2:0));
 }
 for(let i=0;i<extra.length;i++)for(let j=0;j<i;j++){assert(!alt(extra[i].a,extra[i].c,extra[j].a,extra[j].c));pairStats.doubleNoncrossings++;}
 assert(extra.length<=(m>=2?Math.max(1,2*m-3):0));assert(weighted===2*actual&&actual<=m*(m-1)/2+extra.length);pairStats.weightedCoreChecks++;

 if(m>=3){
   const KO=O.filter(x=>K>>BigInt(x)&1n),bounds=new Set(KO.map((a,i)=>pair(a,KO[(i+1)%m]))),tri=new Map,add=(a,c)=>tri.set(pair(a,c),[a,c]);
   for(let i=0;i<m;i++)add(KO[i],KO[(i+1)%m]);for(let x of extra)add(x.a,x.c);
   for(let i=0;i<m;i++)for(let j=i+1;j<m;j++){let a=KO[i],c=KO[j];if([...tri.values()].every(([b,d])=>!alt(a,c,b,d)))add(a,c);}
   assert.equal(tri.size,2*m-3);pairStats.triangulations++;
   let flip=new Set,BMM=0,I_MM=0,MP=0;
   const all=[...tally.values()].flat();
   for(let D of tally.values())if(D.length===2){if(D[0].mixed&&D[1].mixed){
    let x=D[0];for(let y of all){assert(!alt(x.a,x.c,y.a,y.c),'MM excludes all assignments');pairStats.fullMMCrossChecks++;}
    if(bounds.has(x.pair)){BMM++;pairStats.mixedBoundaryMM++;}
    else{I_MM++;let F=KO.filter(b=>b!==x.a&&b!==x.c&&tri.has(pair(x.a,b))&&tri.has(pair(x.c,b)));assert.equal(F.length,2);
     let h=pair(...F);assert(!flip.has(h)&&!tally.has(h)&&alt(x.a,x.c,...F));
     assert([...tri.entries()].every(([k,[a,c]])=>k===x.pair||!alt(a,c,...F)));flip.add(h);pairStats.interiorMMFlips++;
    }
   }else if(D[0].mixed||D[1].mixed)MP++;}
   assert.equal(flip.size,I_MM);assert(actual*2<=m*(m-1)+2*BMM+MP);assert(BMM+I_MM+MP<=2*m-3);
   assert(actual<=Math.floor((m*(m-1)+3*m-3)/2));pairStats.refinedWeightedChecks++;
 }

 if(independent){pairStats.independentCovers++;assert(chosenMixed.length===actual);const KO=O.filter(x=>K>>BigInt(x)&1n);if(m>=3){
   let long=0;for(let i=0;i<m;i++){let a=KO[i],c=KO[(i+1)%m];if(opts.some(x=>x.pair===pair(a,c)&&dist(a,x.b)>dist(a,c)))long++;pairStats.independentLongGapTests++;}
   assert(long<m,'all adjacent pairs have long sink slots');assert(actual<=m*(m-1)/2+m-1);pairStats.independentExactBoundChecks++;
  }else assert(actual<=(m===2?2:0));
 }
 }
 return actual;
}
class Net{
 constructor(t,n,P,physical,boundary){
  this.t=t;this.n=n;this.P=P;this.V=P.map((_,i)=>({old:i>=2*t?i-2*t:-1,active:true,rot:[]}));
  this.E=physical.map(([u,v])=>({u,v,su:u<2*t?u%2:0,sv:v<2*t?v%2:0,active:true,match:u<2*t&&v<2*t&&(u>>1)===(v>>1),aux:false}));
  this.E.forEach((e,i)=>{this.V[e.u].rot.push(i);this.V[e.v].rot.push(i);});
  for(let u=0;u<P.length;u++)this.V[u].rot.sort((a,b)=>vcmp(this.vec(u,a),this.vec(u,b)));
  this.boundary=boundary;if(boundary){
   let nold=n,O=boundary.order,out=[],inc=[];
   for(let k=0;k<nold;k++){
    let a=2*t+O[k],b=2*t+O[(k+1)%nold],d=this.V.length;this.V.push({old:-2,active:true,rot:[]});
    let f=this.E.length;this.E.push({u:a,v:d,su:0,sv:0,active:true,aux:true},{u:d,v:b,su:0,sv:0,active:true,aux:true});out[a]=f;inc[b]=f+1;this.V[d].rot=[f,f+1];
   }
   for(let i=0;i<nold;i++){let u=2*t+i,o=boundary.outward(i);this.V[u].rot.sort((a,b)=>vcmp(this.vec(u,a),this.vec(u,b),o));this.V[u].rot=[out[u],...this.V[u].rot,inc[u]];}
   this.boundStart=[2*t+O[0],out[2*t+O[0]]];
  }
  for(let q=0;q<t;q++){let k=this.E.findIndex(e=>e.active&&e.match&&e.u===2*q&&e.v===2*q+1);assert(k>=0);this.contract(k,2*q,0,'matchedContractions');}
  this.clean();
 }
 vec(u,e){const v=this.other(u,e);return [this.P[v][0]-this.P[u][0],this.P[v][1]-this.P[u][1]];}
 other(u,i){const e=this.E[i];assert(e.u===u||e.v===u);return e.u===u?e.v:e.u;}
 sign(u,i){const e=this.E[i];return e.u===u?e.su:e.sv;}
 del(i,stat){const e=this.E[i];if(!e.active)return;e.active=false;this.V[e.u].rot=this.V[e.u].rot.filter(k=>k!==i);this.V[e.v].rot=this.V[e.v].rot.filter(k=>k!==i);if(stat)stats[stat]++;}
 contract(i,keep,flip,stat){
  const e=this.E[i],drop=this.other(keep,i);assert(!e.aux&&keep!==drop&&this.V[keep].active&&this.V[drop].active);
  assert(this.V[drop].old<0&&this.V[drop].old!==-2);const cut=(R)=>{let j=R.indexOf(i);assert(j>=0);return R.slice(j+1).concat(R.slice(0,j));};
  const R=cut(this.V[keep].rot).concat(cut(this.V[drop].rot));e.active=false;
  for(let k of this.V[drop].rot)if(k!==i){const x=this.E[k];if(x.u===drop){x.u=keep;x.su^=flip;}if(x.v===drop){x.v=keep;x.sv^=flip;}}
  this.V[keep].rot=R;this.V[drop].rot=[];this.V[drop].active=false;stats[stat]++;
 }
 clean(){
  const seen=new Map();for(let i=0;i<this.E.length;i++){let e=this.E[i];if(!e.active||e.aux)continue;
   if(e.u===e.v){assert(e.su!==e.sv,'non-tautological loop');this.del(i,'loopDeletes');continue;}
   if(this.V[e.u].old>=0)assert.equal(e.su,0);if(this.V[e.v].old>=0)assert.equal(e.sv,0);
   const a=e.u<e.v?e.u:e.v,b=e.u<e.v?e.v:e.u,s=e.u<e.v?e.su:e.sv,t=e.u<e.v?e.sv:e.su,key=[a,b,s,t].join();
   if(seen.has(key))this.del(i,'parallelDeletes');else seen.set(key,i);
  }
 }
 lit(skip=-1){
  const A=Array.from({length:2*this.V.length},()=>[]),R=A.map(()=>[]),arcs=[];
  for(let i=0;i<this.E.length;i++){let e=this.E[i];if(i===skip||!e.active||e.aux||e.match)continue;let u=2*e.u+e.su,v=2*e.v+e.sv;
   for(let [a,b] of [[u,v^1],[v,u^1]]){A[a].push(b);R[b].push(a);arcs.push([a,b,i]);}
  }return {A,R,arcs};
 }
 olds(){return this.V.flatMap((v,i)=>v.active&&v.old>=0?[i]:[]).sort((a,b)=>this.V[a].old-this.V[b].old);}
 reach(A,u){let S=new Set([u]),Q=[u];for(let v of Q)for(let w of A[v])if(!S.has(w)){S.add(w);Q.push(w);}return S;}
 info(L=this.lit()){
  let O=this.olds(),A=Array(L.A.length).fill(0n),R=Array(L.A.length).fill(0n),bad=[],H=[];
  for(let i=0;i<O.length;i++){let u=2*O[i],P=this.reach(L.A,u);if(P.has(u^1))bad.push(i);for(let v of P)A[v]|=1n<<BigInt(i);let Q=this.reach(L.R,u^1);for(let v of Q)R[v]|=1n<<BigInt(i);for(let j=i+1;j<O.length;j++)if(P.has(2*O[j]+1))H.push([i,j]);}
  return {L,O,A,B:R,H,bad};
 }
 check(H){let I=this.info();assert.deepEqual(I.H,H);assert.equal(I.bad.length,0);stats.oldReachChecks++;return I;}
 productive(H){
  const I=this.info();for(let [u,v,i] of I.L.arcs)if(this.E[i].active&&(!I.A[u]||!I.B[v]))this.del(i,'productivityDeletes');
  for(let v=0;v<this.V.length;v++)if(this.V[v].active&&this.V[v].old===-1&&!this.V[v].rot.length)this.V[v].active=false;
  if(H)this.check(H);
 }
 scc(I){
  const {A,R}=I.L,seen=Array(A.length).fill(false),order=[];function dfs(u){seen[u]=true;for(let v of A[u])if(!seen[v])dfs(v);order.push(u);}
  for(let u=0;u<A.length;u++)if(!seen[u])dfs(u);let id=Array(A.length).fill(-1),r=0;
  function dfs2(u){id[u]=r;for(let v of R[u])if(id[v]<0)dfs2(v);}
  for(let u of order.reverse())if(id[u]<0){dfs2(u);r++;}return id;
 }
 reduce(H){
  while(true){
   let I=this.check(H),sid=this.scc(I);
   let picked=null;
   for(let [u,v,e] of I.L.arcs){let a=u>>1,b=v>>1;if(this.V[a].old!==-1||this.V[b].old!==-1)continue;assert(a!==b);
    if(sid[u]===sid[v]){picked=[e,a,(u&1)^(v&1),'sccContractions'];break;}
   }
   if(!picked)for(let [u,v,e] of I.L.arcs){let a=u>>1,b=v>>1;if(this.V[a].old!==-1||this.V[b].old!==-1)continue;
    if(I.A[u]===I.A[v]||I.B[u]===I.B[v]){picked=[e,a,(u&1)^(v&1),'equalContractions'];break;}
   }
   if(!picked)break;this.contract(...picked);this.clean();
  }
  this.deleteRedundant(H);
  while(true){
   const I=this.check(H);let pick=null;
   for(let u=0;u<this.V.length&&!pick;u++)if(this.V[u].active&&this.V[u].old===-1){for(let s=0;s<2;s++){
    const A=I.A[2*u+s];assert(A>0n);if(A&(A-1n))continue;
    let inc=I.L.arcs.filter(([a,b])=>b===2*u+s);assert.equal(inc.length,1);let [a,b,e]=inc[0],old=a>>1;assert(this.V[old].old>=0&&(a&1)===0);assert.equal(this.V[u].rot.filter(k=>this.sign(u,k)===(s^1)).length,1);
    pick={u,s,e,old};break;
   }}
   if(!pick)break;const {u,s,e,old}=pick;
   this.contract(e,old,s,'starContractions');this.clean();
   let J=this.check(H);for(let v=0;v<this.V.length;v++)if(this.V[v].active&&this.V[v].old===-1){assert.equal(I.A[2*v],J.A[2*v]);assert.equal(I.A[2*v+1],J.A[2*v+1]);}
  }
  this.deleteRedundant(H);
  for(let v=0;v<this.V.length;v++)if(this.V[v].active&&this.V[v].old===-1&&!this.V[v].rot.length)this.V[v].active=false;
  if(this.boundary){let [u,i]=this.boundStart,start=this.boundStart,S=new Set();do{assert(this.E[i].aux);assert(!S.has(u+'/'+i));S.add(u+'/'+i);let v=this.other(u,i),r=this.V[v].rot,k=r.indexOf(i);assert(k>=0);[u,i]=[v,r[(k+1)%r.length]];}while(u!==start[0]||i!==start[1]);assert.equal(S.size,2*this.n);stats.boundaryChecks++;}
  this.fullH=H;this.fullRot=this.V.map(v=>v.rot.slice());this.directIds=this.E.flatMap((e,i)=>e.active&&!e.aux&&this.V[e.u].old>=0&&this.V[e.v].old>=0?[i]:[]);this.auxIds=this.E.flatMap((e,i)=>e.active&&e.aux?[i]:[]);stats.directResidualEdges+=this.directIds.length;
  // Strip auxiliary and direct old-old edges to expose the genuine core.
  for(let i=0;i<this.E.length;i++){let e=this.E[i];if(e.active&&(e.aux||this.V[e.u].old>=0&&this.V[e.v].old>=0))this.del(i);}
 }
 deleteRedundant(H){
  for(let i=0;i<this.E.length;i++){const e=this.E[i];if(!e.active||e.aux)continue;const L=this.lit(i),a=2*e.u+e.su,b=2*e.v+e.sv;
   if(this.reach(L.A,a).has(b^1)&&this.reach(L.A,b).has(a^1)){this.del(i,'redundantDeletes');this.check(H);}
  }
 }
 count(){
  let I=this.info(),sid=this.scc(I),paidCheck=extremeChecks(this,I);for(let [u,v] of I.L.arcs){assert.notEqual(sid[u],sid[v]);if(this.V[u>>1].old===-1&&this.V[v>>1].old===-1){assert(I.A[u]!==I.A[v]&&I.B[u]!==I.B[v]);}}
  const seen=new Set(),D=new Set(),comps=[];
  for(let x=0;x<this.V.length;x++)if(this.V[x].active&&this.V[x].rot.length&&!seen.has(x)){
   const Q=[x];seen.add(x);for(let u of Q)for(let e of this.V[u].rot){let v=this.other(u,e);if(!seen.has(v)){seen.add(v);Q.push(v);}}
   comps.push(Q);
  }
  let totalBound=0,totalH=0,totalPaid=0;
  for(let Q of comps){
   let l=Q.filter(v=>this.V[v].old>=0).length,h=Q.length-l,e=Q.reduce((s,v)=>s+this.V[v].rot.length,0)/2;
   assert(h>0&&l>=4);stats.survivingCoreComponents++;stats.coreVertices+=h;stats.coreEdges+=e;
   let F=[],sumA=0;
   for(let v of Q){
    const r=this.V[v].rot;
    if(this.V[v].old<0){
     const A=I.A[2*v],B=I.B[2*v];assert(A&(A-1n));assert(B&(B-1n));assert.equal(A&B,0n);
     assert(I.L.A[2*v].length>=2&&I.L.R[2*v].length>=2&&I.L.A[2*v+1].length>=2&&I.L.R[2*v+1].length>=2);
     let a=0;for(let i=0;i<r.length;i++)a+=Number(this.sign(v,r[i])!==this.sign(v,r[(i+1)%r.length]));assert(a>=2&&a%2===0);sumA+=a-2;
    }
    for(let k of r){const key=v+'/'+k;if(D.has(key))continue;
     const start=[v,k],verts=[];let u=v,ed=k,s=0,len=0;
     do{assert(!D.has(u+'/'+ed));D.add(u+'/'+ed);stats.faceDartChecks++;let w=this.other(u,ed),rr=this.V[w].rot,j=rr.indexOf(ed),f=rr[(j+1)%rr.length];s+=Number(this.sign(w,ed)===this.sign(w,f));len++;verts.push(w);[u,ed]=[w,f];}while(u!==start[0]||ed!==start[1]);
     assert(len>=3&&s>=2);if(len===3){assert.equal(s,3);stats.triangleFaces++;}else stats.otherFaces++;F.push({len,s,verts});
    }
   }
   assert.equal(l+h-e+F.length,2);const T=F.filter(f=>f.len===3).length,sumS=F.reduce((v,f)=>v+f.s-2,0);
   assert.equal(sumA+sumS,2*l-4);stats.faceIdentityChecks++;
   assert(T<=2*l-4&&2*e-4*h<=4*l-8+T);
   if(this.boundary){const outer=F.find(f=>Q.every(v=>this.V[v].old<0||f.verts.includes(v)));assert(outer&&outer.len>=2*l&&outer.s>=l);assert(T<=l-2&&2*e-4*h<=2*l-4+T);}
   const VS=new Set(Q),arcs=I.L.arcs.filter(([u,v])=>VS.has(u>>1)&&VS.has(v>>1));const inE=new Map(),outE=new Map();arcs.forEach(([u,v],i)=>{if(!inE.has(v))inE.set(v,[]);if(!outE.has(u))outE.set(u,[]);inE.get(v).push(i);outE.get(u).push(i);});
   const next=Array(arcs.length).fill(-1),prev=next.slice();for(let v of Q)if(this.V[v].old<0)for(let s=0;s<2;s++){
    const a=inE.get(2*v+s)||[],b=outE.get(2*v+s)||[];for(let k=0;k<Math.min(a.length,b.length);k++){next[a[k]]=b[k];prev[b[k]]=a[k];}
   }
   let P=0,visits=0,seenArcs=new Set();for(let a=0;a<arcs.length;a++)if(prev[a]<0){
    P++;let L=[arcs[a][0]],b=a;while(b>=0){assert(!seenArcs.has(b));seenArcs.add(b);L.push(arcs[b][1]);b=next[b];}
    let k=L.filter(x=>this.V[x>>1].old<0).length;assert(k<=l-3);visits+=k;
   }
   assert.equal(seenArcs.size,arcs.length);assert(P<=2*e-4*h&&visits>=4*h&&visits<=P*(l-3));stats.directedPaths+=P;stats.hiddenVisits+=visits;
   const phi=Math.max((l-2)**2,1.5*(l-2)*(l-3)),paid=h+sumA/2;
   assert(paid<=phi/(this.boundary?2:1)+1e-9);totalPaid+=paid;totalH+=h;
  }
  if(this.n>=4)assert(totalPaid<=Math.max((this.n-2)**2,1.5*(this.n-2)*(this.n-3))/(this.boundary?2:1)+1e-9);
  if(paidCheck!==undefined)assert.equal(paidCheck,totalPaid);stats.restoredPairs+=totalPaid;
  // Restore each signed incidence run as a real pole and each consecutive
  // positive/negative pair as a matched coordinate in a local equality cycle.
  let Vnew=[],Enew=[],map=new Map(),edgePorts=new Map(),rotData=[];
  function node(old){Vnew.push({old,rot:[]});return Vnew.length-1;}
  function add(u,su,v,sv,match=false){let e=Enew.length;Enew.push({u,v,su,sv,match});return e;}
  for(let u=0;u<this.V.length;u++)if(this.V[u].active&&this.V[u].rot.length){
   if(this.V[u].old>=0){let v=node(this.V[u].old);map.set(u,v);for(let e of this.V[u].rot)edgePorts.set(u+'/'+e,v);rotData.push({u,v,old:true});}
   else if(this.V[u].old===-1){
    let R=this.V[u].rot.slice(),i=R.findIndex((e,k)=>this.sign(u,e)!==this.sign(u,R[(k+R.length-1)%R.length]));assert(i>=0);R=R.slice(i).concat(R.slice(0,i));let B=[];for(let e of R){if(!B.length||this.sign(u,e)!==this.sign(u,B[B.length-1][0]))B.push([]);B[B.length-1].push(e);}
    assert(B.length%2===0);let Q=B.map(()=>node(-1)),cycle=[];
    for(let k=0;k<B.length;k++)for(let e of B[k])edgePorts.set(u+'/'+e,Q[k]);
    for(let k=0;k<B.length;k++){let z=(k+1)%B.length;if(B.length===2&&k===1)break;cycle.push(add(Q[k],this.sign(u,B[k][0]),Q[z],this.sign(u,B[z][0]),k%2===0));}
    rotData.push({u,B,Q,cycle,old:false});
   }
  }
  const edgeMap=new Map();for(let i=0;i<this.E.length;i++){let e=this.E[i];if(!e.active)continue;let a=edgePorts.get(e.u+'/'+i),b=edgePorts.get(e.v+'/'+i);assert(a!==undefined&&b!==undefined);edgeMap.set(i,add(a,e.su,b,e.sv));}
  for(let r of rotData){
   if(r.old)Vnew[r.v].rot=this.V[r.u].rot.map(e=>edgeMap.get(e));
   else {const {Q,B,cycle}=r;for(let i=0;i<Q.length;i++){const ext=B[i].map(e=>edgeMap.get(e));Vnew[Q[i]].rot=Q.length===2?[cycle[0],...ext]:[cycle[i],cycle[(i+Q.length-1)%Q.length],...ext];}}
  }
  // The explicit sign-cycle graph is still a signed network in which both
  // poles of each paid pair must be understood as one opposite coordinate.
  // Define a variable id for every matching pair and a sign at its two poles.
  const pid=Array(Vnew.length).fill(-1),ps=pid.slice();let nt=0;
  for(let e of Enew)if(e.match){assert(pid[e.u]<0&&pid[e.v]<0&&e.su!==e.sv);pid[e.u]=pid[e.v]=nt++;ps[e.u]=e.su;ps[e.v]=e.sv;}
  assert.equal(nt,totalPaid);let oldNew=new Map();for(let v=0;v<Vnew.length;v++)if(Vnew[v].old>=0){pid[v]=nt+Vnew[v].old;ps[v]=0;oldNew.set(Vnew[v].old,v);}
  const A=Array.from({length:2*(nt+this.n)},()=>[]);for(let e of Enew)if(!e.match){let u=2*pid[e.u]+ps[e.u],v=2*pid[e.v]+ps[e.v];A[u].push(v^1);A[v].push(u^1);}
  let H=[];for(let i=0;i<this.n;i++){let R=this.reach(A,2*(nt+i));assert(!R.has(2*(nt+i)+1));for(let j=i+1;j<this.n;j++)if(R.has(2*(nt+j)+1))H.push([i,j]);}
  assert.deepEqual(H,I.H);stats.restoredReachChecks++;
  // Check exact planar rotation Euler counts of every restored physical component.
  const Z=new Set(),DD=new Set();for(let i=0;i<Vnew.length;i++)if(!Z.has(i)){
   let Q=[i];Z.add(i);function other(u,e){return Enew[e].u===u?Enew[e].v:Enew[e].u;}
   for(let u of Q)for(let e of Vnew[u].rot){let v=other(u,e);if(!Z.has(v)){Z.add(v);Q.push(v);}}
   let e=Q.reduce((s,u)=>s+Vnew[u].rot.length,0)/2,f=e===0?1:0;for(let v of Q)for(let k of Vnew[v].rot){if(DD.has(v+'/'+k))continue;f++;let u=v,ed=k;do{assert(!DD.has(u+'/'+ed));DD.add(u+'/'+ed);let w=other(u,ed),R=Vnew[w].rot,j=R.indexOf(ed);[u,ed]=[w,R[(j+1)%R.length]];}while(u!==v||ed!==k);}
   assert.equal(Q.length-e+f,2,JSON.stringify({Q,e,f,Vnew,Enew}));stats.rotationChecks++;
  }
  // Restore the recorded direct skeleton edges and marked boundary cycle,
  // then perform the physical old-copy operation at every old root.
  const oldMap=new Map(),dummyMap=new Map();
  for(let u=0;u<this.V.length;u++)if(this.V[u].active&&this.V[u].old>=0){
   let v=oldNew.get(this.V[u].old);if(v===undefined)v=node(this.V[u].old);oldMap.set(u,v);
  }
  for(let e of this.directIds){
   const x=this.E[e];edgeMap.set(e,add(oldMap.get(x.u),0,oldMap.get(x.v),0));
   const u=nt+this.V[x.u].old,v=nt+this.V[x.v].old;A[2*u].push(2*v+1);A[2*v].push(2*u+1);
  }
  function mapRoot(u){if(oldMap.has(u))return oldMap.get(u);if(!dummyMap.has(u))dummyMap.set(u,node(-2));return dummyMap.get(u);}
  const auxNew=new Set();for(let e of this.auxIds){let x=this.E[e],f=add(mapRoot(x.u),0,mapRoot(x.v),0);edgeMap.set(e,f);auxNew.add(f);}
  for(let [u,v] of [...oldMap,...dummyMap])Vnew[v].rot=this.fullRot[u].filter(e=>edgeMap.has(e)).map(e=>edgeMap.get(e));
  // Copy only a verified cover, not every old. This keeps the original
  // exact boundary order and all old roots, without a run-kernel expansion.
  let Kmask=(1n<<BigInt(this.n))-1n;
