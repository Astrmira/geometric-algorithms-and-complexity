function main(){
const abs=a=>a<0n?-a:a,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a},R=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}let g=gcd(a,b);return[a/g,b/g]},ad=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),su=(a,b)=>R(a[0]*b[1]-b[0]*a[1],a[1]*b[1]),mu=(a,b)=>R(a[0]*b[0],a[1]*b[1]),dv=(a,b)=>R(a[0]*b[1],a[1]*b[0]),cmp=(a,b)=>a<b?-1:a>b?1:0,rc=(a,b)=>cmp(a[0]*b[1],b[0]*a[1]),dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n),sub=(a,b)=>a.map((x,i)=>x-b[i]),norm=a=>dot(a,a),v=a=>a.map(BigInt);
let nonexactWitness=null,orderedPositionWitness=null;
let stats={shellRequests:0,shellCountTotal:0,shellMaxCount:0,shellCenterOccurrences:0,shellOldFixedCenters:0,shellNewUniqueCenters:0,shellReducedRequests:0,shellCenterBoundChecks:0,shellDistanceLowerChecks:0,envelopeRecords:0,envelopeSegments:0,envelopeClusterChecks:0,envelopeMaxChecks:0,batchRMQCalls:0,batchRMQMaxChecks:0,batchRangeReports:0,batchReportedSegments:0,batchLabelOccurrences:0,batchMaxOccurrences:0,batchThreeWindowControls:0,batchCertificates:0,batchSeedZeroCert:0,batchUIntervals:0,batchNearAncestorLookups:0,pairOracleCalls:0,pairOracleWindows:0,pairOracleLookupComparisons:0,pairOracleChecks:0,pairOracleMaxWindows:0,pairOracleExplicitBoundaryControls:0,pairOracleWindowStartHits:0,pairOracleClosedUpperHits:0,pairOracleOpenEndRejects:0,rankUpperChecks:0,rankIntervalWidthChecks:0,orderedRankChecks:0,orderedBelowTrueRank:0,farEstimateLabels:0,nearEstimateLabels:0,zeroSeedEstimateLabels:0,nearCenterScores:0,additionalActualScoreRequests:0,maxDistinctNearCenters:0,exactSortOracleInstances:0,exactSortOracleTriangleChecks:0,metricForcedArcs:0,euclideanForcedArcs:0,oracleTranscriptChecks:0,stockTriangleChecks:0,queryTriangleChecks:0,expansionBoundChecks:0,sortedStockPairs:0,sortedPairPops:0,sortedConflictPairs:0,sortedComponents:0,sortedStageChecks:0,metricRouteRows:0,metricBadRows:0,metricApproxChoices:0,metricBadTransitions:0,metricProgressChecks:0,sparseStateRecords:0,sparseNeighborEntries:0,sparseStateAudits:0,sparseMassAudits:0,sparseStateCountTests:0,sparseEmptyCountTests:0,sparseGroupTests:0,sparseRowTests:0,sparseRawTests:0,sparseNonstateGaps:0,rankwiseSetChecks:0,earlyExactRankChecks:0,earlyIncludedLabelChecks:0,zeroRankChecks:0,nonexactRankChecks:0,partialFinalCuts:0,centerCutoffTies:0,tiedQueryControls:0,tiedRankRequests:0,prefixMassChecks:0,partialClusterOutputs:0,actualScoreRequests:0,seedChecks:0,topRequests:0,centerEnumerations:0,centerScores:0,countCalls:0,earlyCountNo:0,countBrackets:0,zeroCases:0,rootFar:0,lowGapCertificates:0,gapSearches:0,bigGapSearches:0,additiveRankChecks:0,weakFactorChecks:0,rootFarCertificates:0,asserts:0,banks:0,sites:0,events:0,activeNodes:0,minPairChecks:0,priorityChecks:0,eventMassChecks:0,dropEdges:0,chainChecks:0,eventSeparationChecks:0,gapSeparationChecks:0,eventAncestorChecks:0,eventEqualityDrops:0,chargePairs:0,sameDropPackingChecks:0,intervalRecords:0,intervalNodes:0,intervalBalanceChecks:0,intervalQueries:0,intervalEndpointChecks:0,intervalAllStateChecks:0,intervalOutput:0,explicitUnionArcs:0,pairInclusionChecks:0,queryControls:0,queryRows:0,localScales:0,queryProbes:0,badRows:0,approxChoices:0,strongProgress:0,badToBad:0,smallerScales:0,ancestorChanges:0,ancestorScoreChecks:0,chainTransitions:0,maxBadH:0};
const ass=(p,m)=>{stats.asserts++;if(!p)throw Error(m)};
function intervalTree(A){
 if(!A.length)return null;
 let endpoints=A.flatMap(a=>[a.lo,a.hi]).sort(rc),m=endpoints[A.length],L=[],R0=[],C=[];
 for(let a of A){if(rc(a.hi,m)<0)L.push(a);else if(rc(a.lo,m)>0)R0.push(a);else C.push(a)}
 ass(2*L.length<=A.length&&2*R0.length<=A.length,"unbalanced interval cut");stats.intervalBalanceChecks++;
 let lo=C.slice().sort((a,b)=>rc(a.lo,b.lo)),hi=C.slice().sort((a,b)=>-rc(a.hi,b.hi)||Number(b.closed)-Number(a.closed));stats.intervalNodes++;
 return{m,lo,hi,L:intervalTree(L),R0:intervalTree(R0)}
}
function contains(a,t){let lo=rc(t,a.lo),hi=rc(t,a.hi);return lo>=0&&(hi<0||(hi===0&&a.closed))}
function stab(T,t){
 let ret=[];stats.intervalQueries++;
 while(T){let c=rc(t,T.m);if(c<0){for(let a of T.lo){if(rc(a.lo,t)>0)break;ret.push(a.y)}T=T.L}
   else{for(let a of T.hi){let q=rc(a.hi,t);if(q<0||(q===0&&!a.closed))break;ret.push(a.y)}T=c>0?T.R0:null}
 }
 stats.intervalOutput+=ret.length;return ret.sort((a,b)=>a-b)
}
function expansion(B){
 let D=B.dist,n=D.length,c=R(1);
 for(let i=0;i<n;i++){
  for(let j=0;j<n;j++){ass(D[i][j]>=0n&&D[i][j]===D[j][i]&&(D[i][j]===0n)===(i===j),"not metric");for(let k=0;k<n;k++){ass(D[i][j]<=D[i][k]+D[k][j],"stock triangle");stats.stockTriangleChecks++}}
  for(let x of [0n,...D[i]]){let a=D[i].filter(y=>y<=x).length,b=D[i].filter(y=>2n*y<=x).length,r=R(a,b);if(rc(r,c)>0)c=r}
 }
 for(let Q of B.qs)for(let i=0;i<n;i++)for(let j=0;j<n;j++){ass(abs(Q[i]-Q[j])<=D[i][j]&&D[i][j]<=Q[i]+Q[j],"query triangle");stats.queryTriangleChecks++}
 return c
}
function power(a,k){let z=R(1);while(k--)z=mu(z,a);return z}
function growthPack(c,rho){let z=1n,k=0;while(z<4n*rho){z*=2n;k++}return power(c,k+1)}
function orderedAudit(T){
 let {n,dist,E,N,W,drop,parent}=T,P=[];
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)P.push({i,j,L:dist[i][j]});
 P.sort((a,b)=>cmp(a.L,b.L)||a.i-b.i||a.j-b.j);stats.sortedStockPairs+=P.length;
 let act=new Set(Array.from({length:n},(_,i)=>i)),mass=new Map([...act].map(i=>[i,1])),p=0,t=0n,e=0,dp=Array(n).fill(null),pa=Array(n).fill(-1);
 function good(z){return act.has(z.i)&&act.has(z.j)}
 while(act.size>1){
  while(p<P.length&&!good(P[p])){p++;stats.sortedPairPops++}
  ass(p<P.length&&P[p].L>t,"ordered pair minimum absent");let delta=P[p].L,U=4n*t>delta?4n*t:delta,G=new Map;
  while(p<P.length&&P[p].L<=U){let {i,j}=P[p];if(good(P[p])){if(!G.has(i))G.set(i,[]);if(!G.has(j))G.set(j,[]);G.get(i).push(j);G.get(j).push(i);stats.sortedConflictPairs++}p++;stats.sortedPairPops++}
  let seen=new Set,D=[],updates=[];
  for(let v of G.keys())if(!seen.has(v)){
   let S=[v];seen.add(v);for(let k=0;k<S.length;k++)for(let y of G.get(S[k]))if(!seen.has(y)){seen.add(y);S.push(y)}
   S.sort((i,j)=>mass.get(j)-mass.get(i)||i-j);let chosen=new Set,rank=new Map(S.map((i,j)=>[i,j])),mp=new Map;
   for(let x of S){let y=null;for(let j of G.get(x))if(chosen.has(j)&&(y===null||rank.get(j)<rank.get(y)))y=j;
    if(y===null){chosen.add(x);mp.set(x,x)}else{D.push(x);mp.set(x,y);dp[x]=U;pa[x]=y}
   }
   let w=new Map([...chosen].map(i=>[i,0]));for(let x of S){let y=mp.get(x);w.set(y,w.get(y)+mass.get(x))}
   for(let [x,k] of w)updates.push([x,k]);stats.sortedComponents++
  }
  ass(D.length>0,"ordered build no drop");for(let x of D){act.delete(x);mass.delete(x)}for(let [x,k] of updates)mass.set(x,k);
  t=U;e++;ass(E[e]===t&&N[e].length===act.size&&N[e].every(x=>act.has(x)&&W[e].get(x)===mass.get(x)),"sorted event differs");stats.sortedStageChecks++
 }
 ass(e===E.length-1&&dp.every((x,i)=>x===drop[i]&&pa[i]===parent[i]),"sorted build parents/drop mismatch");
}
function build(B,lam,Aopt){
 let c=expansion(B),n=B.dist.length,P=Array.from({length:n},(_,i)=>i),lam2=mu(lam,lam),alpha=su(R(1),dv(R(1),lam2)),A=Aopt??(64n*alpha[1]+alpha[0]-1n)/alpha[0],M=2n*A+4n,dist=B.dist.map(a=>a.map(x=>x*x)),labels=P.slice(),packing=growthPack(c,2n*M);
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)ass(dist[i][j]>0n,"duplicate");
 let E=[0n],N=[labels.slice()],anc=[labels.slice()],W=[new Map(labels.map(i=>[i,1]))],drop=Array(n).fill(null),parent=new Int32Array(n).fill(-1),pmass=new Int32Array(n),recv=new Int32Array(n);
 while(N.at(-1).length>1){
   let prev=N.at(-1),old=W.at(-1),t=E.at(-1),delta=null;for(let i=0;i<prev.length;i++)for(let j=i+1;j<prev.length;j++){stats.minPairChecks++;let z=dist[prev[i]][prev[j]];if(delta===null||z<delta)delta=z}
   ass(delta>t,"net not > previous event");let T0=4n*t>delta?4n*t:delta;
   ass(T0>t&&T0>=4n*t,"event not double in radius");ass(4n*delta>T0,"gap separation failure");stats.gapSeparationChecks++;
   let sorted=prev.slice().sort((i,j)=>old.get(j)-old.get(i)||i-j),cur=[],mp=new Map;
   for(let x of sorted){let y=cur.find(z=>dist[x][z]<=T0);if(y===undefined){cur.push(x);mp.set(x,x)}else{ass(old.get(y)>=old.get(x),"lower weight parent");stats.priorityChecks++;mp.set(x,y);ass(drop[x]===null,"duplicate drop");drop[x]=T0;parent[x]=y;pmass[x]=old.get(x);stats.dropEdges++}}
   ass(cur.length<prev.length,"event dropped none");
   let w=new Map(cur.map(x=>[x,0]));for(let x of prev){let y=mp.get(x);w.set(y,w.get(y)+old.get(x))}
   for(let x of prev)if(mp.get(x)!==x){recv[x]=w.get(mp.get(x));ass(recv[x]>=2*pmass[x],"no doubled event mass")}
   E.push(T0);N.push(cur);W.push(w);anc.push(anc.at(-1).map(x=>mp.get(x)));stats.events++;
 }
 let root=N.at(-1)[0],ch=[];
 for(let x=0;x<n;x++){
  let z=x,m=1,C=[x];while(parent[z]>=0){let y=parent[z];ass(drop[y]===null||drop[y]>drop[z],"drop order");ass(pmass[z]>=m&&recv[z]>=2*pmass[z],"chain not doubling");m=recv[z];z=y;C.push(z)}
  ass(z===root&&C.length-1<=Math.floor(Math.log2(n)),"chain length");ch.push(C);stats.chainChecks++
 }
 function ancestor(x,s){while(parent[x]>=0&&rc(R(drop[x]),s)<=0)x=parent[x];return x}
 function live(x,s){return drop[x]===null||rc(s,R(drop[x]))<0}
 for(let k=0;k<E.length;k++){
   stats.activeNodes+=N[k].length;let count=new Map;for(let x of anc[k])count.set(x,(count.get(x)||0)+1);for(let y of N[k]){ass(count.get(y)===W[k].get(y),"mass membership mismatch");stats.eventMassChecks++}
   for(let i=0;i<N[k].length;i++)for(let j=i+1;j<N[k].length;j++){stats.eventSeparationChecks++;ass(dist[N[k][i]][N[k][j]]>E[k],"event separation")}
   for(let x=0;x<n;x++){
     let y=ancestor(x,R(E[k]));ass(y===anc[k][x],"event ancestor differs");if(E[k]>0n)ass(dist[x][y]<4n*E[k],"event covering too far");else ass(x===y,"initial not identity");stats.eventAncestorChecks++;
     if(drop[x]===E[k]){ass(y!==x,"event equality not dropped");stats.eventEqualityDrops++}
     if(k+1<E.length){let s=R(E[k]+E[k+1],2);ass(ancestor(x,s)===y,"gap ancestor changes");ass(rc(R(dist[x][y]),mu(R(4),s))<0,"gap cover");stats.eventAncestorChecks++}
   }
 }
 let records=Array.from({length:n},()=>[]),charge=Array.from({length:n},()=>[]),pairCount=0;
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){
   let z=dist[i][j],lo=R(z,M*M),hi=R(z,(A-4n)*(A-4n)),u=drop[i]===null?j:drop[j]===null?i:drop[i]<=drop[j]?i:j,w=u===i?j:i,T0=drop[u],cl=true;
   ass(T0!==null,"pair roots");if(rc(lo,R(T0))>=0)continue;
   if(rc(hi,R(T0))>=0){hi=R(T0);cl=false}
   ass(rc(lo,hi)<0,"empty stored interval");records[i].push({lo,hi,closed:cl,y:j});records[j].push({lo,hi,closed:cl,y:i});charge[u].push(w);pairCount++;stats.chargePairs++;
   ass(live(i,R(T0,4))&&live(j,R(T0,4)),"same continuous drop pack not live");ass(rc(R(z),R(M*M*T0))<0,"partner not in drop ball")
 }
 for(let u=0;u<n;u++)if(charge[u].length){let S=charge[u],T0=drop[u];ass(rc(R(S.length),packing)<=0,"intrinsic expansion packing bound");stats.expansionBoundChecks++;
   for(let a=0;a<S.length;a++)for(let b=a+1;b<S.length;b++){stats.sameDropPackingChecks++;ass(4n*dist[S[a]][S[b]]>T0,"strong pre-drop metric separation too small")}
 }
 stats.intervalRecords+=2*pairCount;let trees=records.map(intervalTree);
 function get(c,s){return stab(trees[c],s)}
 function brute(c,s){if(!live(c,s))return [];return labels.filter(y=>y!==c&&live(y,s)&&rc(R(dist[c][y]),mu(R((A-4n)*(A-4n)),s))>=0&&rc(R(dist[c][y]),mu(R(M*M),s))<=0)}
 function exact(c,s){let aa=get(c,s),bb=brute(c,s);ass(aa.length===bb.length&&aa.every((a,k)=>a===bb[k]),"stabbing vs live band");return aa}
 for(let c=0;c<n;c++){
   for(let a of records[c]){let L=get(c,a.lo),U=get(c,a.hi);ass(L.includes(a.y)&&U.includes(a.y)===a.closed,"interval endpoint wrong");stats.intervalEndpointChecks+=2;exact(c,a.lo);exact(c,a.hi)}
   for(let k=1;k<E.length;k++){exact(c,R(E[k]));stats.intervalAllStateChecks++;if(k+1<E.length){exact(c,R(E[k]+E[k+1],2));stats.intervalAllStateChecks++}}
 }
 for(let x=0;x<n;x++)for(let p=0;p<n;p++)if(x!==p){let s=R(dist[x][p],A*A),c=ancestor(x,s),b=ancestor(p,s);ass(c!==b&&exact(c,s).includes(b),"pair ancestor missing continuous band");stats.pairInclusionChecks++}
 let implied=0;for(let x=0;x<n;x++){let S=new Set;for(let c of ch[x])for(let a of records[c]){let lower=parent[x]===-1?R(0):R(0); // For stats only, compute exact intersection of the ancestor's live interval and the pair record.
    let i=ch[x].indexOf(c);if(i>0)lower=R(drop[ch[x][i-1]]);let t=rc(a.lo,lower)>0?a.lo:lower,h=a.hi,cmp0=rc(t,h);
    if(cmp0<0||(cmp0===0&&a.closed))S.add(a.y)
  }S.delete(x);implied+=S.size}
 stats.explicitUnionArcs+=implied;
 return{P,n,B,c,packing,lam,lam2,alpha,A,E,N,W,drop,parent,ancestor,live,dist,records,get,exact,ch,pairCount,implied}
}
let rng=9238764,rand=()=>{rng=(Math.imul(rng,1664525)+1013904223)>>>0;return rng};
function sqrtInt(x){if(x===0n)return 0n;let q=1n<<BigInt(Math.ceil(x.toString(2).length/2));while(true){let z=(q+x/q)>>1n;if(z>=q){ass(q*q===x,"control not integer metric distance");return q}q=z}}
function pairOracle(T){
 let {n,B,A,drop,parent,ch,records}=T,M=2n*A+4n,Q=records.map((row,x)=>row.map(rec=>({...rec,length:B.dist[x][rec.y]})).sort((a,b)=>a.y-b.y)),D=drop.map(x=>x===null?null:sqrtInt(x)),eta=R(8n,A-8n);
 function lookup(a,b){let P=Q[a],lo=0,hi=P.length;while(lo<hi){let k=(lo+hi)>>1;stats.pairOracleLookupComparisons++;if(P[k].y<b)lo=k+1;else hi=k}return lo<P.length&&P[lo].y===b?P[lo]:null}
 function estimate(x,p){
  stats.pairOracleCalls++;if(x===p)return{lo:R(0),hi:R(0)};
  let a=x,b=p,ell=0n,w=0;
  while(a!==b){
   w++;stats.pairOracleWindows++;let next=D[a]===null?D[b]:D[b]===null?D[a]:D[a]<D[b]?D[a]:D[b];ass(next!==null&&next>ell,"pair window not positive");
   let r=lookup(a,b);
   if(r){
    let s=R(r.length,M);if(rc(s,R(ell))<0)s=R(ell);
    let s2=mu(s,s);
    if(rc(s,R(next))===0||(rc(s2,r.hi)===0&&!r.closed))stats.pairOracleOpenEndRejects++;if(rc(s,R(next))<0&&contains(r,s2)){if(rc(s,R(ell))===0)stats.pairOracleWindowStartHits++;if(rc(s2,r.hi)===0&&r.closed)stats.pairOracleClosedUpperHits++;
      ass(T.ancestor(x,s2)===a&&T.ancestor(p,s2)===b,"pair oracle wrong actual ancestors");
      let L=R(r.length),v=mu(R(4),s),lo=su(L,v),hi=ad(L,v),actual=R(B.dist[x][p]);
      ass(lo[0]>0n&&rc(lo,actual)<=0&&rc(actual,hi)<=0&&rc(hi,mu(lo,ad(R(1),eta)))<=0,"pair oracle interval invalid");
      ass(w<=ch[x].length+ch[p].length,"pair oracle windows too many");stats.pairOracleChecks++;stats.pairOracleMaxWindows=Math.max(stats.pairOracleMaxWindows,w);return{lo,hi}
    }
   }
   if(D[a]===next)a=parent[a];if(D[b]===next)b=parent[b];ell=next
  }
  throw Error("no pair band witness")
 }
 if(B.name.startsWith("event-boundary-")){
  let old=lookup(1,2),r=lookup(0,2);ass(D[1]===1n&&T.ancestor(1,R(1))===0&&r&&contains(r,R(1)),"actual event boundary control");
  if(B.name==="event-boundary-lower"){ass(!old&&rc(r.lo,R(1))===0,"event lower equality")}
  if(B.name==="event-boundary-open-empty"){ass(B.dist[1][2]===M&&!old,"open empty interval should not be stored")}
  if(B.name==="event-boundary-closed-upper"){ass(r.closed&&rc(r.hi,R(1))===0&&!contains(r,R(4)),"closed upper singleton ancestor window")}
  stats.pairOracleExplicitBoundaryControls++;
 }
 for(let x=0;x<n;x++)for(let p=0;p<n;p++)estimate(x,p);
 return estimate
}
function batchEnvelope(T,children,prefix,tin,Euler){
 let {n,A,B,drop,parent,records}=T,M=2n*A+4n,D=drop.map(x=>x===null?null:R(sqrtInt(x)));
 const keyCmp=(a,b)=>rc(a.hi,b.hi)||Number(a.cl)-Number(b.cl),priority=(a,b)=>keyCmp(a,b)||a.id-b.id;
 function maxKey(a,b){if(!a)return b;if(!b)return a;return priority(a,b)>=0?a:b}
 let all=[];
 for(let c=0;c<n;c++){
  let I=records[c].map((rec,id)=>{
   let b=rec.y,L=B.dist[c][b],hi=rec.closed?R(L,A-4n):R(sqrtInt(rec.hi[0]),sqrtInt(rec.hi[1])),lo=R(L,M),cl=rec.closed,j=0;
   for(let y of children[b]){let z=rc(D[y],hi);if(z<0||z===0&&cl)j++;else break}
   let base=cl?hi:j&&rc(D[children[b][j-1]],lo)>0?D[children[b][j-1]]:lo;
   let l=tin[b],r=l+prefix[b][j];let sq=mu(base,base);
   ass(contains(rec,sq)&&T.ancestor(c,sq)===c&&T.ancestor(b,sq)===b,"bad base witness");
   for(let p=0;p<n;p++){ass((l<=tin[p]&&tin[p]<=r)===(T.ancestor(p,sq)===b),"recipient Euler prefix wrong");stats.envelopeClusterChecks++}
   stats.envelopeRecords++;return{c,b,L,lo,hi,cl,base,l,r,id,rec}
  });
  // Real sweep with lazy-expiration binary max heap.
  let P=I.slice().sort((a,b)=>a.l-b.l||a.id-b.id),X=[...new Set(I.flatMap(a=>[a.l,a.r+1]))].sort((a,b)=>a-b),H=[],j=0,S=[];
  function push(x){H.push(x);let k=H.length-1;while(k){let p=(k-1)>>1;if(priority(H[p],x)>=0)break;H[k]=H[p];k=p}H[k]=x}
  function pop(){let x=H.pop();if(H.length){let k=0;while(2*k+1<H.length){let y=2*k+1;if(y+1<H.length&&priority(H[y+1],H[y])>0)y++;if(priority(H[y],x)<=0)break;H[k]=H[y];k=y}H[k]=x}}
  for(let k=0;k+1<X.length;k++){
   let l=X[k],r=X[k+1]-1;while(j<P.length&&P[j].l<=l)push(P[j++]);while(H.length&&H[0].r<l)pop();
   if(H.length){let z=H[0];if(S.length&&S.at(-1).r+1===l&&S.at(-1).z===z)S.at(-1).r=r;else S.push({l,r,z})}
  }
  ass(S.length<=2*I.length,"envelope segment volume");stats.envelopeSegments+=S.length;
  for(let p=0;p<n;p++){let ref=null;for(let z of I)if(z.l<=p&&p<=z.r)ref=maxKey(ref,z);
   let z=S.find(x=>x.l<=p&&p<=x.r)?.z??null;ass(z===ref,"Euler max-upper envelope wrong");stats.envelopeMaxChecks++
  }
  // Actual exact range-maximum segment tree, used as the comparison
  // fallback. Independent linear scans audit every returned maximum.
  let m=1;while(m<S.length)m*=2;let ST=Array(2*m).fill(-1);
  function arg(a,b){if(a<0)return b;if(b<0)return a;return priority(S[a].z,S[b].z)>=0?a:b}
  for(let i=0;i<S.length;i++)ST[m+i]=i;for(let i=m-1;i>0;i--)ST[i]=arg(ST[2*i],ST[2*i+1]);
  function rmq(l,r){let a=l+m,b=r+m,z=-1;while(a<=b){if(a%2===1)z=arg(z,ST[a++]);if(b%2===0)z=arg(z,ST[b--]);a>>=1;b>>=1}stats.batchRMQCalls++;
   let y=-1;for(let i=l;i<=r;i++)y=arg(y,i);ass(z>=0&&priority(S[z].z,S[y].z)===0,"exact RMQ mismatch");stats.batchRMQMaxChecks++;return z
  }
  function report(l,r,a,callback){
   stats.batchRangeReports++;let L=0,R0=S.length;while(L<R0){let i=(L+R0)>>1;if(S[i].r<l)L=i+1;else R0=i}let p=L;L=0;R0=S.length;while(L<R0){let i=(L+R0)>>1;if(S[i].l<=r)L=i+1;else R0=i}let q=L-1;
   let calls=0,outputs=0;
   function rec(i,j){if(i>j)return;calls++;let k=rmq(i,j),z=S[k].z,v=rc(z.hi,a);if(v<0||v===0&&!z.cl)return;
    outputs++;callback(S[k]);rec(i,k-1);rec(k+1,j)
   }
   rec(p,q);ass(calls<=2*outputs+1,"RMQ range-report excessive branches")
  }
  all.push({S,report})
 }
 return function certificates(seed,ranges){
   ranges=ranges.slice().sort((a,b)=>a.l-b.l);let total=0;for(let i=0;i<ranges.length;i++){if(i)ass(ranges[i-1].r<ranges[i].l,"U Euler ranges overlap");ranges[i].off=total;total+=ranges[i].r-ranges[i].l+1}
   stats.batchUIntervals+=ranges.length;
   let C=Array(total).fill(null),cnt=Array(total).fill(0),labels=[];
   for(let rg of ranges)for(let i=rg.l;i<=rg.r;i++)labels.push(Euler[i]);
   let c=seed,a=R(0);
   while(true){
    for(let rg of ranges)all[c].report(rg.l,rg.r,a,seg=>{
     let z=seg.z,s=z.cl?z.hi:rc(z.base,a)>=0?z.base:a,s2=mu(s,s),w=mu(R(4),s),lo=su(R(z.L),w),hi=ad(R(z.L),w);
     ass(contains(z.rec,s2)&&T.ancestor(seed,s2)===c&&z.c===c,"invalid batch source window");
     stats.batchReportedSegments++;
     for(let e=Math.max(rg.l,seg.l);e<=Math.min(rg.r,seg.r);e++){
       let p=Euler[e],j=rg.off+e-rg.l,actual=R(B.dist[seed][p]);
       ass(p!==seed&&T.ancestor(p,s2)===z.b&&lo[0]>0n&&rc(lo,actual)<=0&&rc(actual,hi)<=0&&rc(hi,mu(lo,R(A,A-8n)))<=0,"batch pair certificate");
       cnt[j]++;stats.batchLabelOccurrences++;if(C[j]===null)C[j]={lo,hi};
     }
    });
    if(parent[c]<0)break;a=D[c];c=parent[c]
   }
   for(let j=0;j<labels.length;j++){ass(cnt[j]<=3,"more than three valid seed ancestors");stats.batchMaxOccurrences=Math.max(stats.batchMaxOccurrences,cnt[j]);if(labels[j]===seed){ass(!C[j]&&!cnt[j],"seed certified by distinct center");C[j]={lo:R(0),hi:R(0)};stats.batchSeedZeroCert++}else{ass(!!C[j]&&cnt[j]>0,"output unassigned batch certificate");stats.batchCertificates++}}
   if(B.name==="three-valid-ancestor-windows"&&seed===3&&labels.includes(4)){let j=labels.indexOf(4);ass(cnt[j]===3,"three-window sharp control");stats.batchThreeWindowControls++}
   return{labels,C}
 }
}
function topQueries(T){
 let {P,n,B,A,E,N,W,drop,parent,ancestor,live,exact}=T,M=2n*A+4n,children=Array.from({length:n},()=>[]),prefix=Array.from({length:n},()=>[0]),mass=Array(n).fill(1);
 for(let i=0;i<n;i++)if(parent[i]>=0)children[parent[i]].push(i);
 function fold(i){for(let j of children[i])mass[i]+=fold(j);children[i].sort((a,b)=>cmp(drop[a],drop[b])||a-b);for(let j of children[i])prefix[i].push(prefix[i].at(-1)+mass[j]);return mass[i]}
 ass(fold(N.at(-1)[0])===n,"cluster subtree mass");let Euler=[],tin=Array(n);function dfs(i){tin[i]=Euler.length;Euler.push(i);for(let y of children[i])dfs(y)}dfs(N.at(-1)[0]);let batch=batchEnvelope(T,children,prefix,tin,Euler);
 function countChildren(i,s){let a=children[i],lo=0,hi=a.length;while(lo<hi){let k=(lo+hi)>>1;if(rc(R(drop[a[k]]),s)<=0)lo=k+1;else hi=k}return lo}
 function weight(i,s){return 1+prefix[i][countChildren(i,s)]}
 function collect(i,s,number,out,ranges){
  let start=out.length;let until=out.length+number,limit=countChildren(i,s);out.push(i);
  function visit(y){if(out.length>=until)return;out.push(y);for(let z of children[y]){if(out.length>=until)break;visit(z)}}
  for(let k=0;k<limit&&out.length<until;k++)visit(children[i][k]);
  ass(out.length===until,"partial cluster output");for(let j=0;j<number;j++)ass(out[start+j]===Euler[tin[i]+j],"partial cluster is not Euler prefix");ranges.push({l:tin[i],r:tin[i]+number-1});stats.partialClusterOutputs+=number
 }
 for(let j=0;j<E.length;j++)for(let i of N[j]){ass(weight(i,R(E[j]))===W[j].get(i),"prefix cluster mass mismatch");stats.prefixMassChecks++}
 const K=(3n*A+15n)/16n+4n,evID=new Map(E.map((z,i)=>[String(z),i])),maps=Array.from({length:n},()=>new Map);
 function state(v,i){let m=maps[v];if(!m.has(i))m.set(i,{v,i,S:[]});return m.get(i)}
 for(let v=0;v<n;v++){state(v,0);if(parent[v]>=0)state(parent[v],evID.get(String(drop[v])))}
 for(let v=0;v<n;v++)for(let rec of T.records[v]){
  let w=rec.y,L=T.dist[v][w],lo=1,hi=E.length;
  while(lo<hi){let m=(lo+hi)>>1;if(E[m]*K*K>=L)hi=m;else lo=m+1}
  for(let i=lo;i<E.length&&live(v,R(E[i]))&&live(w,R(E[i]));i++){ass(E[i]<L,"sparse event pair not separated");state(v,i).S.push(w);stats.sparseNeighborEntries++}
 }
 let states=maps.map(m=>[...m.values()].sort((a,b)=>a.i-b.i)),entry=Array(n).fill(null);
 for(let v=0;v<n;v++){for(let j=0;j<states[v].length;j++){let o=states[v][j];o.pos=j;o.w=weight(v,R(E[o.i]));o.S=o.S.map(y=>({y,w:weight(y,R(E[o.i]))}));stats.sparseStateRecords++}
  if(parent[v]>=0){entry[v]=maps[parent[v]].get(evID.get(String(drop[v])));ass(!!entry[v],"parent receipt state absent")}
 }
 let rootState=states[N.at(-1)[0]].at(-1);ass(rootState.i===E.length-1,"root final state absent");
 for(let i=0;i<E.length;i++)for(let v of N[i]){
  let S=N[i].filter(w=>w!==v&&T.dist[v][w]<=K*K*E[i]).sort((a,b)=>a-b),st=maps[v].get(i),J0=(st?.S??[]).map(x=>x.y).sort((a,b)=>a-b);
  ass(S.length===J0.length&&S.every((w,j)=>w===J0[j]),"sparse event row missing true neighbor");stats.sparseStateAudits++;
  if(st){ass(st.w===W[i].get(v)&&st.S.every(x=>x.w===W[i].get(x.y)),"sparse event weights wrong");stats.sparseMassAudits++}
  else {let z=states[v].findLast(a=>a.i<i);ass(z&&z.w===W[i].get(v),"nonstate mass changed");stats.sparseMassAudits++}
 }
 let estimatePair=pairOracle(T),eps=R(64n,A-64n),Bfar=dv(R(16),eps),eta=R(8n,A-8n);ass(rc(eta,dv(eps,R(8)))<=0,"eta too large");let J=0;for(let z=1n;z<2n*(A-4n);z*=2n)J++;
 let Q=B.qs.map((q,i)=>[i,1n]);
 let local={queries:Q.length,topRequests:0,gapSearches:0,bigGapSearches:0,maxHops:0,maxCountCalls:0,maxProbeScores:0,rootFar:0,zeroCases:0};
 for(let [q,den] of Q){
  let dc=new Map,probes=0;
  const D=B.qs[q].map(x=>x*x),order=P.map((_,i)=>i).sort((a,b)=>cmp(D[a],D[b])||a-b);if(new Set(D.map(String)).size<n)stats.tiedQueryControls++;
  // Actual score requests only. The independent D array is never used
  // by the construction/selection below, only by the explicit assertions.
  function score(x){if(!dc.has(x)){dc.set(x,B.qs[q][x]**2n);probes++;stats.actualScoreRequests++}return dc.get(x)}
  function ds(x){return R(score(x),den*den)}
  let x=rand()%n,h=0,seedRows=0;
  while(h<1+Math.floor(Math.log2(n))){
   let dx=ds(x);if(!dx[0])break;let lo=dv(dx,R(4n*A*A)),hi=mu(R(9),lo),C=new Set;
   for(let ss=lo;rc(ss,hi)<=0;ss=mu(ss,R(4))){let c=ancestor(x,ss);for(let y of exact(c,ss))C.add(y)}
   let y=x;for(let z of C)if(score(z)<score(y)||score(z)===score(y)&&z<y)y=z;seedRows++;if(score(y)>=score(x))break;x=y;h++
  }
  ass(score(x)<=4n*D[order[0]],"seed not true 2-nearest");stats.seedChecks++;local.maxHops=Math.max(local.maxHops,h);
  let seed=x,ax=ds(x);
  const cut=(i)=>R(E[i]),R2=i=>R(A*A*E[i],256n);
  function enumerate(c,top,cutoff,bound2){
   let C=new Set([c]),t=top;
   for(let j=0;j<=J;j++){for(let y of exact(c,t))if(live(y,cutoff))C.add(y);t=dv(t,R(4))}
   let out=[...C].filter(y=>rc(ds(y),bound2)<=0);stats.centerEnumerations++;stats.centerScores+=C.size;
   return out
  }
  let seedProbes=probes;
  let requests=[...new Set([1,2,3,Math.floor(n/3),Math.floor(n/2),n-1,n].filter(k=>k>=1&&k<=n))];
  for(let k of requests){
   local.topRequests++;stats.topRequests++;if((k>1&&D[order[k-2]]===D[order[k-1]])||(k<n&&D[order[k]]===D[order[k-1]]))stats.tiedRankRequests++;dc=new Map([[seed,score(seed)]]);probes=0;let ccalls=0,out=[],ranges=[],lo=0,hi=E.length-1,lastNO=false; // seed score cached, unknown exact r.
   function truth(i){
    let r2=R2(i);if(rc(ax,mu(R(4),r2))>0)return 0;
    let b2=R((A+32n)**2n*E[i],256n);return N[i].filter(y=>rc(R(D[y],den*den),b2)<=0).reduce((a,y)=>a+W[i].get(y),0)
   }
   function stateCount(o,type){
    ccalls++;stats.countCalls++;stats.sparseStateCountTests++;if(type==="group")stats.sparseGroupTests++;if(type==="row")stats.sparseRowTests++;
    let r2=R2(o.i),res=0;if(rc(ax,mu(R(4),r2))<=0){
     let b2=R((A+32n)**2n*E[o.i],256n);
     for(let {y,w} of [{y:o.v,w:o.w},...o.S])if(rc(ds(y),b2)<=0)res+=w
    } else stats.earlyCountNo++;
    ass(res===truth(o.i),"sparse state count mismatch");stats.countBrackets++;return res
   }
   function emptyCount(o,i){
    ccalls++;stats.countCalls++;stats.sparseEmptyCountTests++;stats.sparseRawTests++;
    let v=o.v,r2=R2(i),b2=R((A+32n)**2n*E[i],256n);ass(!maps[v].has(i),"raw search hit sparse state");
    let z=rc(ax,mu(R(4),r2))<=0&&rc(ds(v),b2)<=0?o.w:0;
    ass(z===truth(i),"nonstate count mismatch");return z
   }
   function locate(){
    let groups=[states[seed][0]],x=seed;
    while(parent[x]>=0){groups.push(entry[x]);x=parent[x]}
    if(groups.at(-1).i!==rootState.i)groups.push(rootState);
    ass(groups[0].i===0&&groups.at(-1).i===E.length-1&&groups.every((o,j)=>j===0||o.i>groups[j-1].i),"bad seed group boundaries");
    let a=0,b=groups.length-1;
    while(b-a>1){let m=(a+b)>>1;if(stateCount(groups[m],"group")>=k)b=m;else a=m}
    let base=groups[a],end=groups[b],row=states[base.v],l=base.pos,r=(end.v===base.v?end.pos:row.length);
    ass(base.i<end.i&&row[l]===base,"row slice incorrect");if(end.v===base.v)ass(row[r]===end,"root sentinel bad");
    while(r-l>1){let m=(l+r)>>1;if(stateCount(row[m],"row")>=k)r=m;else l=m}
    let lower=row[l],upper=r===((end.v===base.v)?end.pos:row.length)?end:row[r],i=lower.i,j=upper.i;
    ass(i<j,"bad sparse adjacent states");
    if(j>i+1)stats.sparseNonstateGaps++;
    while(j-i>1){let m=(i+j)>>1;if(emptyCount(lower,m)>=k)j=m;else i=m}
    ass(j===i+1&&truth(j)>=k&&(i===0||truth(i)<k),"bad adjacent real gap");
    return[i,j]
   }
   if(!ax[0]&&k===1){out=[seed];ranges=[{l:tin[seed],r:tin[seed]}];local.zeroCases++;stats.zeroCases++}
   else if(hi===0){out=[seed];ranges=[{l:tin[seed],r:tin[seed]}]}
   else if(stateCount(rootState,"final")<k){out=Euler.slice(0,k);ranges=[{l:0,r:k-1}];lastNO=true;local.rootFar++;stats.rootFar++}
   else{
    [lo,hi]=locate();
    ass(rc(R(D[order[k-1]],den*den),R2(lo))>0,"adjacent lower not actual NO");stats.lowGapCertificates++;
    let s=cut(lo),tt=cut(hi),top=dv(tt,R(4)),c=ancestor(seed,s),b2=R((A+80n)**2n*E[hi],256n),C=enumerate(c,top,s,b2),ref=N[lo].filter(y=>rc(R(D[y],den*den),b2)<=0).sort((a,b)=>a-b),got=C.slice().sort((a,b)=>a-b);
    ass(got.length===ref.length&&got.every((x,i)=>x===ref[i]),"gap actual net balls missed");
    ass(C.reduce((a,x)=>a+weight(x,s),0)>=k,"gap mass not enough");
    C.sort((a,b)=>cmp(score(a),score(b))||a-b);
    for(let z of C){let full=weight(z,s),w=Math.min(k-out.length,full);if(w<full)stats.partialFinalCuts++;collect(z,s,w,out,ranges);if(out.length===k){if(C.some(y=>y!==z&&score(y)===score(z)))stats.centerCutoffTies++;break}}
    local.gapSearches++;stats.gapSearches++;if(E[lo]>0n&&E[hi]>2n**64n*E[lo]){local.bigGapSearches++;stats.bigGapSearches++}
    ass(new Set(out).size===k,"gap output duplicate");
    // Squared version of the additive rank bound uses rational square-
    // root elimination: d_j <= r_j+4*t_lo, so if X>0,
    // (d_j²-r_j²-16*t_lo²)² <= 64*r_j²*t_lo².
    for(let j=0;j<k;j++){
     let u=D[out[j]],v=D[order[j]],w=16n*E[lo]*den*den,g=u-v-w;
     ass(g<=0n||g*g<=4n*v*w,"additive rank proof fails");stats.additiveRankChecks++
    }
   }
   ass(out.length===k&&new Set(out).size===k,"not k distinct outputs");
   for(let y of out){ass(A*A*D[y]<=(A+64n)**2n*D[order[k-1]],"weak actual top-k factor failed");stats.weakFactorChecks++}
   let sortedOut=out.slice().sort((a,b)=>cmp(D[a],D[b])||a-b),set=new Set(out);
   if(!lastNO&&hi>0&&!(k===1&&!ax[0])){
     let w=16n*E[lo]*den*den,rk=D[order[k-1]];
     for(let p=0;p<n;p++){let g=rk-D[p]-w;if(g>0n&&g*g>4n*D[p]*w){ass(set.has(p),"strict early label omitted");stats.earlyIncludedLabelChecks++}}
     for(let j=0;j<k;j++){let v=D[order[j]],g=rk-v-w;if(g>0n&&g*g>4n*v*w){ass(D[sortedOut[j]]===v,"strict early rank not exact");stats.earlyExactRankChecks++}}
   }
   for(let j=0;j<k;j++){let u=D[sortedOut[j]],v=D[order[j]];ass((A-64n)**2n*u<=A*A*v,"actual sorted rankwise set factor");stats.rankwiseSetChecks++;if(!v){ass(!u,"zero rank lost");stats.zeroRankChecks++}
    if(u!==v){stats.nonexactRankChecks++;if(!nonexactWitness)nonexactWitness={A:String(A),metric:B.name,queryDistances:B.qs[q].map(String),den:String(den),k,seed,output:out.slice(),rank:j+1,trueDistSqNumerator:String(v),outputDistSqNumerator:String(u)}}
   }
   if(lastNO){ass(D[order[k-1]]*256n>A*A*E.at(-1)*den*den,"root far not actual");stats.rootFarCertificates++}
   // Order returned approximate SET without querying every actual output score.
   let before=probes,near=new Map,est=[],dx=R(sqrtInt(ax[0]),sqrtInt(ax[1])),U=batch(seed,ranges),shells=new Map,oldCenters=new Set;
   ass(U.labels.length===k&&U.labels.every(y=>out.includes(y)),"batch U not actual prior output");
   let oldS=dv(mu(eps,dx),R(16)),oldS2=mu(oldS,oldS);
   for(let j=0;j<U.labels.length;j++){
    let y=U.labels[j],z=U.C[j],upper,lower;
    if(!dx[0]){upper=z.hi;lower=z.lo;stats.zeroSeedEstimateLabels++}
    else if(rc(z.lo,mu(Bfar,dx))>=0){upper=ad(z.hi,dx);lower=su(z.lo,dx);stats.farEstimateLabels++}
    else{
      let H=rc(dx,z.lo)>=0?dx:z.lo,G=dx,sj=0;while(rc(mu(G,R(2)),H)<=0){G=mu(G,R(2));sj++}
      let t=R(B.qs[q][y]);ass(rc(t,dv(G,R(2)))>=0,"shell true distance lower");stats.shellDistanceLowerChecks++;
      if(!shells.has(sj)){let s=dv(mu(eps,G),R(16));shells.set(sj,{G,s,s2:mu(s,s),last:null,centers:new Set})}
      let sh=shells.get(sj),rank=tin[y],anc;
      if(sh.last&&sh.last.l<=rank&&rank<=sh.last.r){anc=sh.last.anc}
      else{anc=ancestor(y,sh.s2);ass(!sh.centers.has(anc),"near shell Euler cluster revisited");sh.centers.add(anc);if(!near.has(anc))near.set(anc,R(sqrtInt(score(anc))));sh.last={anc,l:tin[anc],r:tin[anc]+weight(anc,sh.s2)-1};stats.batchNearAncestorLookups++}
      ass(anc===ancestor(y,sh.s2),"near shell Euler skip ancestor false");
      ass(rc(R(B.dist[seed][anc]),ad(mu(R(4),G),mu(R(2),sh.s)))<=0,"shell center outside true ball");
      stats.shellCenterBoundChecks++;
      oldCenters.add(ancestor(y,oldS2));
      upper=ad(near.get(anc),mu(R(2),sh.s));lower=su(near.get(anc),mu(R(2),sh.s));stats.nearEstimateLabels++
    }
    let t=R(B.qs[q][y]);ass(rc(lower,R(0))>=0&&rc(lower,t)<=0&&rc(t,upper)<=0&&rc(upper,mu(lower,ad(R(1),eps)))<=0,"returned label interval not multiplicative");stats.rankIntervalWidthChecks++;ass(rc(upper,mu(t,ad(R(1),eps)))<=0,"returned label upper interval not multiplicative");est.push({y,upper});stats.rankUpperChecks++
   }
   if(shells.size){stats.shellRequests++;stats.shellCountTotal+=shells.size;stats.shellMaxCount=Math.max(stats.shellMaxCount,shells.size);stats.shellCenterOccurrences+=[...shells.values()].reduce((a,b)=>a+b.centers.size,0);stats.shellOldFixedCenters+=oldCenters.size;stats.shellNewUniqueCenters+=near.size;if(near.size<oldCenters.size)stats.shellReducedRequests++}
   stats.nearCenterScores+=near.size;stats.maxDistinctNearCenters=Math.max(stats.maxDistinctNearCenters,near.size);stats.additionalActualScoreRequests+=probes-before;
   est.sort((a,b)=>rc(a.upper,b.upper)||a.y-b.y);let factor=mu(ad(R(1),eps),ad(R(1),eps));
   for(let j=0;j<k;j++){ass(rc(R(B.qs[q][est[j].y]),mu(factor,R(B.qs[q][order[j]])))<=0,"ordered approximate rank failed");stats.orderedRankChecks++;if(B.qs[q][est[j].y]<B.qs[q][order[j]]){stats.orderedBelowTrueRank++;if(!orderedPositionWitness)orderedPositionWitness={metric:B.name,queryDistances:B.qs[q].map(String),k,rank:j+1,emitted:est.map(z=>z.y),actual:String(B.qs[q][est[j].y]),trueRank:String(B.qs[q][order[j]])}}}
   local.maxCountCalls=Math.max(local.maxCountCalls,ccalls);local.maxProbeScores=Math.max(local.maxProbeScores,probes+seedProbes);
   ass(ccalls<=4+3*Math.ceil(Math.log2(n+1)),"sparse search horizon");
  }
 }
 return local
}
function random(n,d,spread){let P=[];while(P.length<n){let a=Array.from({length:d},()=>BigInt(rand()%503-251));if(spread){let k=rand()%30;a=a.map(x=>x*2n**BigInt(k))}if(!P.some(p=>p.every((x,i)=>x===a[i])))P.push(a)}return P}
function dyadic(n,k,ratio){let P=[];for(let i=0;i<n;i++){let x=0n;for(let j=0;j<k;j++)if(i&(1<<j))x+=ratio**BigInt(j);P.push([x,0n])}return P}

function routeAudit(T){
 let {B,n,A,dist,ancestor,exact,ch}=T;
 for(let Q of B.qs){
  let D=Q.map(x=>x*x),p=D.indexOf(D.reduce((a,b)=>a<b?a:b)),r=D[p],order=Array.from({length:n},(_,i)=>i).sort((a,b)=>cmp(D[a],D[b])),H=Array(n).fill(0);
  function row(x){let S=[],C=new Set;if(D[x]===0n)return{S,C};let lo=R(D[x],4n*A*A),hi=mu(lo,R(9));for(let t=lo;rc(t,hi)<=0;t=mu(t,R(4))){S.push(t);for(let y of exact(ancestor(x,t),t))C.add(y)}return{S,C}}
  function ps(L,S){return S.find(t=>rc(R(L),mu(R(A*A),t))>=0&&rc(R(L),mu(R(4n*A*A),t))<0)}
  for(let x of order){
   stats.metricRouteRows++;let {S,C}=row(x);if(D[x]<=4n*r)continue;stats.metricBadRows++;
   let sx=ps(dist[x][p],S);ass(!!sx,"bad metric local coverage");let a=ancestor(p,sx);ass(C.has(a),"true metric nearest ancestor absent");
   let b=[...C].reduce((m,x)=>D[x]<m?D[x]:m,D[[...C][0]]),G=D[x]-r;
   for(let y of C)if(40n*D[y]<=43n*b){
    stats.metricApproxChoices++;ass(4n*(D[x]-D[y])>3n*G,"metric true-excess progress");stats.metricProgressChecks++;
    if(D[y]>4n*r){
     let sy=ps(dist[y][p],row(y).S),w=ancestor(p,sy);ass(rc(sy,sx)<0&&w!==a&&ch[p].indexOf(w)<ch[p].indexOf(a),"metric bad scale/ancestor");
     H[x]=Math.max(H[x],H[y]+1);stats.metricBadTransitions++
    }else H[x]=Math.max(H[x],1)
   }
   ass(H[x]>0&&H[x]<=ch[p].length,"metric move horizon");
  }
 }
}
function from(name,P,Q,metric,A=256n){return{name,dist:P.map(x=>P.map(y=>metric(x,y))),qs:Q.map(x=>P.map(y=>metric(x,y))),A}}
function matrixBank(name,D,ids,A=256n){return{name,dist:ids.map(i=>ids.map(j=>D[i][j])),qs:D.map(row=>ids.map(i=>row[i])),A}}
let grid=Array.from({length:25},(_,i)=>[BigInt(i%5),BigInt(Math.floor(i/5))]),Qgrid=grid.concat([[-10n,0n],[0n,-1000n],[100n,100n],[2n,6n],[3n,4n],[2n**80n,1n]]);
let treeN=47,treeD=Array.from({length:treeN},()=>Array(treeN).fill(null));
for(let i=0;i<treeN;i++)treeD[i][i]=0n;
for(let i=1;i<treeN;i++){let p=(i-1)>>1,w=BigInt(1+(13*i)%17);if(i===3)w=2n**128n;if(i===4)w=2n**256n;treeD[i][p]=treeD[p][i]=w}
for(let k=0;k<treeN;k++)for(let i=0;i<treeN;i++)for(let j=0;j<treeN;j++)if(treeD[i][k]!==null&&treeD[k][j]!==null){let z=treeD[i][k]+treeD[k][j];if(treeD[i][j]===null||z<treeD[i][j])treeD[i][j]=z}
let cyc=Array.from({length:37},(_,i)=>i),pref=[0n];for(let i of cyc)pref.push(pref.at(-1)+BigInt(1+(i*11)%17));let per=pref.at(-1),cycMetric=(i,j)=>{let a=abs(pref[i]-pref[j]);return a<per-a?a:per-a};
let ultr=Array.from({length:64},(_,i)=>i),ultra=(i,j)=>{if(i===j)return 0n;let k=0,z=i^j;while(z>>=1)k++;return 2n**BigInt(50*k)};
let eq=Array.from({length:16},(_,i)=>i),eqD=eq.map(i=>eq.map(j=>i===j?0n:2n)),eqQ=eq.concat(eq.map(x=>x+16)).map(j=>eq.map(i=>j<16?(i===j?0n:2n):(i===j-16?1n:2n)));
let banksSpec=[
 from("multi-shell-dense-line",[0n,...Array.from({length:8},(_,j)=>Array.from({length:6},(_,m)=>(1024n+BigInt(m))*2n**BigInt(j))).flat()],[-1024n,0n,-3000n],(a,b)=>abs(a-b),1024n),
 from("three-valid-ancestor-windows",[0n,2n,-1n,3n,-510n],[3n,0n,-510n,1000n],(a,b)=>abs(a-b),256n),
 from("event-boundary-lower",[0n,-1n,516n],[0n,-1n,516n,1n,1000n],(a,b)=>abs(a-b),256n),
 from("event-boundary-open-empty",[0n,-1n,515n],[0n,-1n,515n,1n,1000n],(a,b)=>abs(a-b),256n),
 from("event-boundary-closed-upper",[0n,-1n,252n],[0n,-1n,252n,1n,1000n],(a,b)=>abs(a-b),256n),
 from("real-Euclidean-line",Array.from({length:24},(_,i)=>i<12?BigInt(i):2n**BigInt(20+16*(i-12))),[0n,1n,100n,-100n,2n**100n,2n**640n].concat(Array.from({length:24},(_,i)=>i<12?BigInt(i):2n**BigInt(20+16*(i-12)))),(a,b)=>abs(a-b),256n),
 from("Manhattan-grid",grid,Qgrid,(a,b)=>abs(a[0]-b[0])+abs(a[1]-b[1])),
 from("Chebyshev-grid",grid,Qgrid,(a,b)=>{let x=abs(a[0]-b[0]),y=abs(a[1]-b[1]);return x>y?x:y},1024n),
 matrixBank("weighted-tree-external",treeD,Array.from({length:25},(_,i)=>2*i).filter(i=>i<treeN),256n),
 from("cycle-geodesic",cyc.filter(i=>i%3!==1),cyc,cycMetric,256n),
 from("ultrametric-huge-gaps",ultr.filter(i=>i%2===0),ultr,ultra,1024n),
 {name:"equilateral-spike-oracle",dist:eqD,qs:eqQ,A:256n}
];
let banks=[];
for(let B of banksSpec){let T=build(B,R(2),B.A);orderedAudit(T);routeAudit(T);let q=topQueries(T);stats.banks++;stats.sites+=T.n;banks.push({name:B.name,n:T.n,queryPoints:B.qs.length,A:String(T.A),expansion:T.c.map(String),metricPackingUpper:T.packing.map(String),events:T.E.length-1,intervalRecords:2*T.pairCount,eventScalesSq:T.E.map(String),q})}

let lower=[];
for(let n of [2,4,8,16,32,64]){
 let metric=0,euclid=0,checks=0;
 let P=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j?2n:0n));
 for(let j=0;j<n;j++){let q=Array.from({length:n},(_,i)=>i===j?1n:0n),D=P.map(p=>norm(sub(p,q))),Dm=Array.from({length:n},(_,i)=>i===j?1n:2n);
  ass(D[j]===1n&&D.every((x,i)=>i===j||x===5n),"wrong actual high-d Euclidean control");
  for(let i=0;i<n;i++)if(i!==j){ass(4n*Dm[i]**2n>9n*Dm[j]**2n&&Dm.every((x,k)=>k===j||x>=Dm[i])&&D[i]>4n*D[j]&&D.every((x,k)=>k===j||x>=D[i]),"forced sink edge not actual");metric++;euclid++}
 }
 // Fix a no-hit transcript querying any t labels in a fixed order.
 // At most the t queried hidden labels and one guessed unseen label can
 // yield success; adaptivity before a hit cannot change this branch.
 for(let t=0;t<n;t++){
  let success=0;for(let j=0;j<n;j++){let returned=j<t?j:t;if(returned===j)success++}
  ass(success===t+1,"oracle transcript count");checks++
 }
 stats.metricForcedArcs+=metric;stats.euclideanForcedArcs+=euclid;stats.oracleTranscriptChecks+=checks;lower.push({n,metricForcedArcs:metric,euclideanForcedArcs:euclid,allNoHitBudgetChecks:checks})
}
let exactSort=[];
for(let n of [2,4,8,16,32,64]){
 let checks=0;
 for(let j=0;j<n;j++){
  let D0=Array.from({length:n},(_,i)=>1000n*BigInt(n)+BigInt(100+i)),D1=D0.slice(),D2=D0.slice();D1[j]=1000n*BigInt(n)+1n;D2[j]=1000n*BigInt(n)+249n;
  for(let i=0;i<n;i++){if(i!==j)ass(D1[i]===D2[i]&&D1[j]<D1[i]&&D2[j]>D2[i],"unread-score order indistinguishability");
   for(let k=0;k<n;k++){let L=1000n*BigInt(Math.abs(i-k));for(let D of [D1,D2]){ass(abs(D[i]-D[k])<=L&&L<=D[i]+D[k],"line-stock metric sorting triangle");stats.exactSortOracleTriangleChecks++;checks++}}
  }
  stats.exactSortOracleInstances++
 }
 exactSort.push({n,unreadScoreChoices:n,triangleChecks:checks})
}
return{stats,banks,nonexactWitness,orderedPositionWitness,lower,exactSort}
}
console.log(JSON.stringify(main(),null,2));