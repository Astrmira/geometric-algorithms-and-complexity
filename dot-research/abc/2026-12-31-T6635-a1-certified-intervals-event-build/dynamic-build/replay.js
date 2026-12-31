function main(){
const abs=a=>a<0n?-a:a,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a},R=(a,b=1n)=>{if(b<0n){a=-a;b=-b}let g=gcd(a,b);return[a/g,b/g]},cmp=(a,b)=>a<b?-1:a>b?1:0,rc=(a,b)=>cmp(a[0]*b[1],a[1]*b[0]),norm=a=>a.reduce((s,x)=>s+x*x,0n),sub=(a,b)=>a.map((x,i)=>x-b[i]),v=a=>a.map(BigInt);
let stats={asserts:0,banks:0,sites:0,events:0,naiveActiveNodes:0,naivePairComparisons:0,cpCalls:0,cpBruteComparisons:0,cpTemporaryDeletes:0,cpReinserts:0,components:0,processedLabels:0,componentDrops:0,bfsRangeCalls:0,bfsBallOutputs:0,actualConflictEdges:0,candidateRangeCalls:0,candidateBallOutputs:0,intervalPairs:0,annCalls:0,annBruteComparisons:0,annTemporaryDeletes:0,annRestores:0,annFalsePositives:0,annStopChecks:0,annMaxTemporarilyRemoved:0,intervalBuildNodes:0,intervalBuildEndpointPartitions:0,intervalBuildCenterRecords:0,intervalMaxDepth:0,intervalQueries:0,intervalExpectedOutputs:0,rangeExactChecks:0,referenceStageMatches:0,referenceWeights:0,referenceRecords:0};
const ass=(p,m)=>{stats.asserts++;if(!p)throw Error(m)};
function rangeIndex(P){
 let active=new Set(P.map((_,i)=>i)),ann=new Set(active),d=P[0].length;
 function D(x,y){return norm(sub(P[x],P[y]))}
 function del(x){ass(active.delete(x)&&ann.delete(x),"permanent ANN deletion absent")}
 function query(x,r2){
  let removed=[],out=[];
  while(ann.size){
   // Brute lawful 3/2-ANN: maximize the returned true squared distance
   // subject to the actual approximation guarantee, breaking ties by ID.
   // Deliberately choose an adverse, not exact, approximate answer.
   let q=[...ann].map(y=>({y,L:D(x,y)}));stats.annBruteComparisons+=q.length;
   let best=q.reduce((m,a)=>m===null||a.L<m?a.L:m,null),z=null;
   for(let a of q)if(4n*a.L<=9n*best&&(z===null||a.L>z.L||(a.L===z.L&&a.y>z.y)))z=a;
   stats.annCalls++;ass(z&&4n*z.L<=9n*best,"unlawful approximation");
   if(z.L>4n*r2){ass(q.every(a=>a.L>r2),"bad ANN stop");stats.annStopChecks++;break}
   ass(ann.delete(z.y),"ANN temp deletion absent");stats.annTemporaryDeletes++;removed.push(z.y);
   if(z.L<=r2)out.push(z.y);else stats.annFalsePositives++
  }
  for(let y of removed){ass(!ann.has(y),"ANN temp restore duplicate");ann.add(y);stats.annRestores++}
  ass(ann.size===active.size&&[...active].every(y=>ann.has(y)),"ANN full pre-event identity lost");
  let a=out.sort((a,b)=>a-b),b=[...active].filter(y=>D(x,y)<=r2).sort((a,b)=>a-b);
  ass(a.length===b.length&&a.every((x,i)=>x===b[i]),"ANN ball range not exact");
  stats.rangeExactChecks++;stats.annMaxTemporarilyRemoved=Math.max(stats.annMaxTemporarilyRemoved,removed.length);
  return a
 }
 return{query,del,active}
}
function naive(P,A){
 let n=P.length,dist=P.map(p=>P.map(q=>norm(sub(p,q)))),N=P.map((_,i)=>i),W=new Map(N.map(i=>[i,1])),T0=0n,E=[],drop=Array(n).fill(null),parent=new Int32Array(n).fill(-1);
 while(N.length>1){
  stats.naiveActiveNodes+=N.length;let z=null;for(let i=0;i<N.length;i++)for(let j=i+1;j<N.length;j++){stats.naivePairComparisons++;let d=dist[N[i]][N[j]];if(z===null||d<z)z=d}
  let T=4n*T0>z?4n*T0:z,N1=[],mp=new Map,order=N.slice().sort((a,b)=>W.get(b)-W.get(a)||a-b);
  for(let x of order){let y=N1.find(y=>dist[x][y]<=T);if(y===undefined){N1.push(x);mp.set(x,x)}else{mp.set(x,y);drop[x]=T;parent[x]=y}}
  let W1=new Map(N1.map(i=>[i,0]));for(let x of N){let y=mp.get(x);W1.set(y,W1.get(y)+W.get(x))}
  E.push({T,N:N1.slice().sort((a,b)=>a-b),W:[...W1].sort((a,b)=>a[0]-b[0])});N=N1;W=W1;T0=T
 }
 let M=2n*A+4n,records=new Map;
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let T=drop[i]===null?drop[j]:drop[j]===null?drop[i]:drop[i]<drop[j]?drop[i]:drop[j],L=dist[i][j];if(L>=M*M*T)continue;let lo=R(L,M*M),hi=R(L,(A-4n)*(A-4n)),cl=true;if(rc(hi,R(T))>=0){hi=R(T);cl=false}records.set(i+":"+j,{lo,hi,cl})}
 return{E,drop,parent,records,dist}
}

function intervalAudit(n,records){
 // Two directed source-row records for each unordered physical pair.
 const rows=Array.from({length:n},()=>[]);
 for(let [k,r] of records){let [u,v]=k.split(":").map(Number);rows[u].push({...r,id:v});rows[v].push({...r,id:u})}
 function build(E,L,H,depth=1){
  if(!L.length){ass(!E.length&&!H.length,"empty partition inconsistency");return null}
  ass(E.length===2*L.length&&H.length===L.length,"presorted list count");
  let m=E[Math.floor(E.length/2)].t,side=new Map;
  for(let r of L)side.set(r.id,rc(r.hi,m)<0?-1:rc(r.lo,m)>0?1:0);
  let el=[],er=[],ll=[],lr=[],hl=[],hr=[],lc=[],hc=[];
  for(let e of E){let k=side.get(e.id);if(k===-1)el.push(e);else if(k===1)er.push(e);stats.intervalBuildEndpointPartitions++}
  for(let r of L){let k=side.get(r.id);(k===-1?ll:k===1?lr:lc).push(r)}
  for(let r of H){let k=side.get(r.id);(k===-1?hl:k===1?hr:hc).push(r)}
  ass(ll.length<=Math.floor(L.length/2)&&lr.length<=Math.floor(L.length/2),"median subtree unbalanced");
  ass(lc.length&&lc.length===hc.length,"missing center interval");
  for(let i=1;i<lc.length;i++)ass(rc(lc[i-1].lo,lc[i].lo)<=0,"center lower order");
  for(let i=1;i<hc.length;i++)ass(rc(hc[i-1].hi,hc[i].hi)>0||(rc(hc[i-1].hi,hc[i].hi)===0&&(hc[i-1].cl||!hc[i].cl)),"center upper order");
  stats.intervalBuildNodes++;stats.intervalBuildCenterRecords+=lc.length;stats.intervalMaxDepth=Math.max(stats.intervalMaxDepth,depth);
  return{m,lc,hc,L:build(el,ll,hl,depth+1),R:build(er,lr,hr,depth+1)}
 }
 function query(T,t,out){
  if(!T)return;
  let c=rc(t,T.m);
  if(c<0){for(let r of T.lc){if(rc(r.lo,t)>0)break;out.push(r.id)}query(T.L,t,out)}
  else if(c>0){for(let r of T.hc){let z=rc(r.hi,t);if(z<0||(z===0&&!r.cl))break;out.push(r.id)}query(T.R,t,out)}
  else for(let r of T.hc){let z=rc(r.hi,t);if(z<0||(z===0&&!r.cl))break;out.push(r.id)}
 }
 for(let P of rows){
  if(!P.length)continue;
  let E=P.flatMap(r=>[{id:r.id,t:r.lo},{id:r.id,t:r.hi}]).sort((a,b)=>rc(a.t,b.t)||a.id-b.id),
    L=P.slice().sort((a,b)=>rc(a.lo,b.lo)||a.id-b.id),H=P.slice().sort((a,b)=>-rc(a.hi,b.hi)||Number(b.cl)-Number(a.cl)||a.id-b.id),
    T=build(E,L,H),X=[R(0n),...E.map(e=>e.t)].sort(rc),U=X.filter((v,i)=>!i||rc(v,X[i-1])!==0),Q=U.slice();
  for(let i=1;i<U.length;i++)Q.push(R(U[i][0]*U[i-1][1]+U[i-1][0]*U[i][1],2n*U[i][1]*U[i-1][1]));
  Q.push(R(2n*U.at(-1)[0]+U.at(-1)[1],U.at(-1)[1]));
  for(let t of Q){
   let a=[],b=P.filter(r=>rc(r.lo,t)<=0&&(rc(r.hi,t)>0||(rc(r.hi,t)===0&&r.cl))).map(r=>r.id).sort((a,b)=>a-b);
   query(T,t,a);a.sort((a,b)=>a-b);ass(a.length===b.length&&a.every((v,i)=>v===b[i]),"interval stabbing mismatch");stats.intervalQueries++;stats.intervalExpectedOutputs+=b.length
  }
 }
}

function componentBuild(P,A,ref){
 let n=P.length,d=P[0].length,dist=ref.dist,RI=rangeIndex(P),CP=new Set(P.map((_,i)=>i)),W=new Map(P.map((_,i)=>[i,1])),E=0n,drop=Array(n).fill(null),parent=new Int32Array(n).fill(-1),records=new Map,events=0,processed=0,removed=0,maxComp=0,maxDegree=0,localTempDelete=0,localReinsert=0,localCP=0;
 function pair(){stats.cpCalls++;localCP++;let S=[...CP],b=null;
   for(let i=0;i<S.length;i++)for(let j=i+1;j<S.length;j++){stats.cpBruteComparisons++;let m=dist[S[i]][S[j]];if(b===null||m<b.z)b={u:S[i],v:S[j],z:m}}
   return b
 }
 while(CP.size>1){
   let first=pair(),T=4n*E>first.z?4n*E:first.z,old=new Map(W),mp=new Map,D=new Set,keep=[],eventProc=0,eventComps=0;
   ass(first.z>E&&4n*first.z>T,"event separation");
   let cur=first;
   while(cur!==null&&cur.z<=T){
     let C=[cur.u],seen=new Set(C),adj=new Map,deg=0;
     for(let i=0;i<C.length;i++){let x=C[i],ball=RI.query(x,T);stats.bfsRangeCalls++;stats.bfsBallOutputs+=ball.length;let nbr=ball.filter(y=>y!==x&&dist[x][y]<=T);stats.actualConflictEdges+=nbr.length;adj.set(x,nbr);deg=Math.max(deg,nbr.length);
       for(let y of nbr){ass(CP.has(y),"found previously processed conflict neighbor");if(!seen.has(y)){seen.add(y);C.push(y)}}
     }
     ass(C.length>=2&&C.includes(cur.v),"incomplete component");
     for(let x of C){for(let y of adj.get(x))ass(seen.has(y)&&adj.get(y).includes(x),"component adjacency incomplete");ass(CP.delete(x),"temporary closest pair removal");stats.cpTemporaryDeletes++;localTempDelete++}
     let S=[],X=[];for(let x of C.slice().sort((a,b)=>old.get(b)-old.get(a)||a-b)){
       let y=S.find(z=>adj.get(x).includes(z));if(y===undefined){S.push(x);mp.set(x,x)}else{ass(old.get(y)>=old.get(x),"priority mismatch");mp.set(x,y);D.add(x);X.push(x);drop[x]=T;parent[x]=y}
     }
     ass(X.length>0&&C.length<=(deg+1)*X.length,"component charge failed");ass(deg+1<=5**d,"conflict degree packing");maxDegree=Math.max(maxDegree,deg);eventProc+=C.length;processed+=C.length;removed+=X.length;eventComps++;stats.components++;stats.processedLabels+=C.length;stats.componentDrops+=X.length;maxComp=Math.max(maxComp,C.length);keep.push(...S);
     cur=pair()
   }
   // The range index still contains EVERY pre-event label, including previous components.
   let pre=[...RI.active];ass(D.size>0,"event did not drop");
   for(let u of D){let ball=RI.query(u,(2n*A+4n)**2n*T);stats.candidateRangeCalls++;stats.candidateBallOutputs+=ball.length;
     for(let w of ball)if(w!==u&&dist[u][w]<(2n*A+4n)**2n*T&&(!D.has(w)||u<w)){
       ass(RI.active.has(w),"other endpoint not live before event");let i=Math.min(u,w),j=Math.max(u,w),key=i+":"+j,M=2n*A+4n,L=dist[u][w],lo=R(L,M*M),hi=R(L,(A-4n)*(A-4n)),cl=true;if(rc(hi,R(T))>=0){hi=R(T);cl=false}
       ass(!records.has(key),"duplicate interval");records.set(key,{lo,hi,cl});stats.intervalPairs++
     }
   }
   let W1=new Map;for(let x of pre){let y=mp.get(x)??x;W1.set(y,(W1.get(y)||0)+old.get(x))}
   for(let x of D)RI.del(x);
   for(let x of keep){ass(!CP.has(x),"reinsert already present");CP.add(x);stats.cpReinserts++;localReinsert++}
   ass(CP.size===RI.active.size&&[...CP].every(x=>RI.active.has(x)),"two indices mismatch");
   let answer=ref.E[events],N1=[...CP].sort((a,b)=>a-b),Wsort=[...W1].sort((a,b)=>a[0]-b[0]);ass(answer.T===T&&answer.N.length===N1.length&&answer.N.every((x,i)=>x===N1[i]),"event selection differs reference");stats.referenceStageMatches++;
   for(let i=0;i<N1.length;i++){ass(answer.W[i][0]===Wsort[i][0]&&answer.W[i][1]===Wsort[i][1],"event weight differs");stats.referenceWeights++}
   W=W1;E=T;events++
 }
 ass(events===ref.E.length&&removed===n-1,"event count");for(let x=0;x<n;x++)ass(drop[x]===ref.drop[x]&&parent[x]===ref.parent[x],"drop/parent not reference");
 ass(records.size===ref.records.size,"record count differs");
 for(let [k,r] of records){let z=ref.records.get(k);ass(!!z&&rc(r.lo,z.lo)===0&&rc(r.hi,z.hi)===0&&r.cl===z.cl,"pair interval differs");stats.referenceRecords++}
 intervalAudit(n,records);
 ass(processed<=(maxDegree+1)*(n-1),"total processed bound");ass(localTempDelete===processed&&localReinsert===processed-(n-1),"cp updates charge");
 return{events,processed,removed,maxComp,maxDegree,cpCalls:localCP,tempDeletes:localTempDelete,reinsert:localReinsert,records:records.size}
}
let seed=93853,rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed};
function random(n,d,spread){let P=[];while(P.length<n){let a=Array.from({length:d},()=>BigInt(rand()%503-251));if(spread){let k=rand()%20;a=a.map(x=>x*2n**BigInt(k))}if(!P.some(p=>p.every((x,i)=>x===a[i])))P.push(a)}return P}
function dyadic(n,k,base){let P=[];for(let i=0;i<n;i++){let x=0n;for(let j=0;j<k;j++)if(i&(1<<j))x+=base**BigInt(j);P.push([x,0n])}return P}
let banks=[];
for(let [name,P,A] of [
 ["grid2",Array.from({length:100},(_,i)=>[BigInt(i%10),BigInt(Math.floor(i/10))]),86n],
 ["grid3",Array.from({length:64},(_,i)=>[BigInt(i%4),BigInt(Math.floor(i/4)%4),BigInt(Math.floor(i/16))]),86n],
 ["random2",random(60,2,false),369n],
 ["spread4",random(40,4,true),576n],
 ["spread5",random(40,5,true),128n],
 ["manyEvents",[ [0n,0n],...Array.from({length:63},(_,i)=>[2n**BigInt(4*(i+1)),0n])],86n],
 ["deepAspect",[...Array.from({length:24},(_,i)=>[BigInt(i),0n]),[0n,2n**256n],[0n,-(2n**512n)],[2n**640n,0n]],369n],
 ["binaryClusters",dyadic(64,6,256n),369n]
]){
 let na=stats.naiveActiveNodes,ref=naive(P,A),r=componentBuild(P,A,ref);stats.banks++;stats.sites+=P.length;stats.events+=r.events;
 banks.push({name,n:P.length,d:P[0].length,A:String(A),naiveActiveNodes:stats.naiveActiveNodes-na,r})
}
return{stats,banks}
}
console.log(JSON.stringify(main(),null,2));