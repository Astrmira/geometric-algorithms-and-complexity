function main(){
const abs=a=>a<0n?-a:a,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a},R=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}let g=gcd(a,b);return[a/g,b/g]},ad=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),su=(a,b)=>R(a[0]*b[1]-b[0]*a[1],a[1]*b[1]),mu=(a,b)=>R(a[0]*b[0],a[1]*b[1]),dv=(a,b)=>R(a[0]*b[1],a[1]*b[0]),cmp=(a,b)=>a<b?-1:a>b?1:0,rc=(a,b)=>cmp(a[0]*b[1],b[0]*a[1]),dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n),sub=(a,b)=>a.map((x,i)=>x-b[i]),norm=a=>dot(a,a),v=a=>a.map(BigInt);
let nonexactWitness=null;
let stats={projectionBaseSegments:0,projectionBuilds:0,projectionRankCalls:0,projectionEmptySegments:0,projectionSegments:0,projectionMaxChecks:0,projectedBatchRequests:0,projectedBatchRanges:0,projectedBatchRMQ:0,projectedBatchSegments:0,projectedBatchOccurrences:0,projectedBatchMaxOccurrences:0,projectedThreeWindowControls:0,projectedBatchCertificates:0,projectedBatchSeed:0,projectedOrderedChecks:0,projectedIntervalChecks:0,projectedExtraScores:0,filterSets:0,filterEmptyCases:0,filterOversizedCases:0,filterZeroRequests:0,filterRequests:0,filterSeedExcluded:0,filterExcludedZero:0,filterRareRequests:0,filterRankCalls:0,filterRankChecks:0,filterSelectedLabels:0,filterCountTests:0,filterEmptyStateTests:0,filterAdjacentGaps:0,filterRankwiseChecks:0,filterEarlyIncluded:0,filterRangeChecks:0,filterRangeOutputs:0,filterRangeZero:0,filterDynamicUpdates:0,filterDynamicRankChecks:0,filterDynamicSelectChecks:0,filterDynamicReportChecks:0,metricForcedArcs:0,euclideanForcedArcs:0,oracleTranscriptChecks:0,stockTriangleChecks:0,queryTriangleChecks:0,expansionBoundChecks:0,sortedStockPairs:0,sortedPairPops:0,sortedConflictPairs:0,sortedComponents:0,sortedStageChecks:0,metricRouteRows:0,metricBadRows:0,metricApproxChoices:0,metricBadTransitions:0,metricProgressChecks:0,sparseStateRecords:0,sparseNeighborEntries:0,sparseStateAudits:0,sparseMassAudits:0,sparseStateCountTests:0,sparseEmptyCountTests:0,sparseGroupTests:0,sparseRowTests:0,sparseRawTests:0,sparseNonstateGaps:0,rankwiseSetChecks:0,earlyExactRankChecks:0,earlyIncludedLabelChecks:0,zeroRankChecks:0,nonexactRankChecks:0,partialFinalCuts:0,centerCutoffTies:0,tiedQueryControls:0,tiedRankRequests:0,prefixMassChecks:0,partialClusterOutputs:0,actualScoreRequests:0,seedChecks:0,topRequests:0,centerEnumerations:0,centerScores:0,countCalls:0,earlyCountNo:0,countBrackets:0,zeroCases:0,rootFar:0,lowGapCertificates:0,gapSearches:0,bigGapSearches:0,additiveRankChecks:0,weakFactorChecks:0,rootFarCertificates:0,asserts:0,banks:0,sites:0,events:0,activeNodes:0,minPairChecks:0,priorityChecks:0,eventMassChecks:0,dropEdges:0,chainChecks:0,eventSeparationChecks:0,gapSeparationChecks:0,eventAncestorChecks:0,eventEqualityDrops:0,chargePairs:0,sameDropPackingChecks:0,intervalRecords:0,intervalNodes:0,intervalBalanceChecks:0,intervalQueries:0,intervalEndpointChecks:0,intervalAllStateChecks:0,intervalOutput:0,explicitUnionArcs:0,pairInclusionChecks:0,queryControls:0,queryRows:0,localScales:0,queryProbes:0,badRows:0,approxChoices:0,strongProgress:0,badToBad:0,smallerScales:0,ancestorChanges:0,ancestorScoreChecks:0,chainTransitions:0,maxBadH:0};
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
function sqrtInt(x){if(!x)return 0n;let p=1n<<BigInt(Math.ceil(x.toString(2).length/2));while(true){let q=(p+x/p)>>1n;if(q>=p){ass(p*p===x,"metric scale not square integer");return p}p=q}}
function sqrtR(x){return R(sqrtInt(x[0]),sqrtInt(x[1]))}
function topQueries(T){
 const {P,n,B,A,E,N,W,drop,parent,ancestor,live,exact}=T,M=2n*A+4n,K=(3n*A+15n)/16n+4n,children=Array.from({length:n},()=>[]),pref=Array.from({length:n},()=>[0]),mass=Array(n).fill(1),tin=Array(n),Euler=[],root=N.at(-1)[0],evID=new Map(E.map((z,i)=>[String(z),i]));
 for(let i=0;i<n;i++)if(parent[i]>=0)children[parent[i]].push(i);
 function fold(v){for(let y of children[v])mass[v]+=fold(y);children[v].sort((a,b)=>cmp(drop[a],drop[b])||a-b);for(let y of children[v])pref[v].push(pref[v].at(-1)+mass[y]);return mass[v]}
 ass(fold(root)===n,"filtered cluster mass");
 function dfs(v){tin[v]=Euler.length;Euler.push(v);for(let u of children[v])dfs(u)}dfs(root);
 function childCount(v,s){let lo=0,hi=children[v].length;while(lo<hi){let m=(lo+hi)>>1;if(rc(R(drop[children[v][m]]),s)<=0)lo=m+1;else hi=m}return lo}
 function J(v,s){return{v,l:tin[v],r:tin[v]+pref[v][childCount(v,s)]}}
 let maps=Array.from({length:n},()=>new Map);
 function state(v,i){if(!maps[v].has(i))maps[v].set(i,{v,i,S:[]});return maps[v].get(i)}
 for(let v=0;v<n;v++){state(v,0);if(parent[v]>=0)state(parent[v],evID.get(String(drop[v])))}
 for(let v=0;v<n;v++)for(let r of T.records[v]){
  let y=r.y,L=T.dist[v][y],lo=1,hi=E.length;while(lo<hi){let m=(lo+hi)>>1;if(E[m]*K*K>=L)hi=m;else lo=m+1}
  for(let i=lo;i<E.length&&live(v,R(E[i]))&&live(y,R(E[i]));i++)state(v,i).S.push(y)
 }
 let states=maps.map(m=>[...m.values()].sort((a,b)=>a.i-b.i)),entry=Array(n).fill(null);
 for(let v=0;v<n;v++){for(let j=0;j<states[v].length;j++){let o=states[v][j];o.pos=j;o.J=J(v,R(E[o.i]));o.S=o.S.map(y=>J(y,R(E[o.i])))}
   if(parent[v]>=0){entry[v]=maps[parent[v]].get(evID.get(String(drop[v])));ass(!!entry[v],"filtered receipt absent")}
 }
 let rootState=states[root].at(-1);ass(rootState.i===E.length-1,"filtered root state");
 for(let i=0;i<E.length;i++)for(let v of N[i]){let o=maps[v].get(i),ref=N[i].filter(y=>y!==v&&T.dist[v][y]<=K*K*E[i]).sort((a,b)=>a-b),got=(o?.S??[]).map(j=>j.v).sort((a,b)=>a-b);
  ass(ref.length===got.length&&ref.every((y,j)=>y===got[j]),"filtered event row mismatch");
  let j=J(v,R(E[i])),old=o??states[v].findLast(x=>x.i<i);ass(old.J.l===j.l&&old.J.r===j.r,"filtered missing cluster membership changed");
  for(let p=0;p<n;p++)ass((tin[p]>=j.l&&tin[p]<=j.r)===(ancestor(p,R(E[i]))===v),"filtered Euler interval wrong");
 }
 // Build the ordinary full-stock Euler maximum envelope once.
 const keyCmp=(x,y)=>rc(x.r.hi,y.r.hi)||Number(x.r.closed)-Number(y.r.closed)||x.id-y.id;
 let base=Array.from({length:n},()=>[]);
 for(let c=0;c<n;c++){
  let I=T.records[c].map((r,id)=>{let b=r.y,j=0;for(let z of children[b]){let t=rc(R(drop[z]),r.hi);if(t<0||t===0&&r.closed)j++;else break}
   let s=r.closed?r.hi:j&&rc(R(drop[children[b][j-1]]),r.lo)>0?R(drop[children[b][j-1]]):r.lo;
   ass(contains(r,s)&&ancestor(b,s)===b,"project base witness wrong");return{c,b,r,id,s,L:B.dist[c][b],l:tin[b],h:tin[b]+pref[b][j]}
  });
  let X=[...new Set(I.flatMap(z=>[z.l,z.h+1]))].sort((a,b)=>a-b),S=base[c];for(let j=0;j+1<X.length;j++){
    let l=X[j],h=X[j+1]-1,z=null;for(let w of I)if(w.l<=l&&l<=w.h&&(!z||keyCmp(w,z)>0))z=w;
    if(z){if(S.length&&S.at(-1).h+1===l&&S.at(-1).z===z)S.at(-1).h=h;else S.push({l,h,z})}
  }stats.projectionBaseSegments+=S.length
 }
 let projectionCache=new Map;
 function project(F){
  let key=F.posts.join(":");if(projectionCache.has(key))return projectionCache.get(key);
  let arrays=[];stats.projectionBuilds++;
  for(let c=0;c<n;c++){
   let S=[];
   for(let e of base[c]){
    let l=F.rank(e.l-1),h=F.rank(e.h)-1;stats.projectionRankCalls+=2;
    if(l>h){stats.projectionEmptySegments++;continue}
    if(S.length&&S.at(-1).h+1===l&&S.at(-1).z===e.z)S.at(-1).h=h;else S.push({l,h,z:e.z})
   }
   stats.projectionSegments+=S.length;
   for(let i=0;i<F.posts.length;i++){let ref=base[c].find(e=>e.l<=F.posts[i]&&F.posts[i]<=e.h)?.z??null,got=S.find(e=>e.l<=i&&i<=e.h)?.z??null;ass(ref===got,"posting projection wrong");stats.projectionMaxChecks++}
   let m=1;while(m<S.length)m*=2;let ST=Array(2*m).fill(-1);
   function arg(a,b){if(a<0)return b;if(b<0)return a;return keyCmp(S[a].z,S[b].z)>=0?a:b}
   for(let i=0;i<S.length;i++)ST[m+i]=i;for(let i=m-1;i>0;i--)ST[i]=arg(ST[2*i],ST[2*i+1]);
   function rmq(l,r){let a=l+m,b=r+m,z=-1;while(a<=b){if(a%2)z=arg(z,ST[a++]);if(!(b%2))z=arg(z,ST[b--]);a>>=1;b>>=1}stats.projectedBatchRMQ++;return z}
   function report(l,h,a,callback){let p=0,q=S.length;while(p<q){let j=(p+q)>>1;if(S[j].h<l)p=j+1;else q=j}let L=p;p=0;q=S.length;while(p<q){let j=(p+q)>>1;if(S[j].l<=h)p=j+1;else q=j}let R0=p-1;
    function run(i,j){if(i>j)return;let k=rmq(i,j),z=S[k].z,t=rc(z.r.hi,a);if(t<0||t===0&&!z.r.closed)return;callback(S[k]);run(i,k-1);run(k+1,j)}
    run(L,R0)
   }
   arrays.push({report})
  }
  projectionCache.set(key,arrays);return arrays
 }
 function projectedCertificates(F,seed,ranges,arrays){
  ranges=ranges.slice().sort((a,b)=>a.l-b.l);let total=0;
  for(let j=0;j<ranges.length;j++){if(j)ass(ranges[j-1].h<ranges[j].l,"filter posting U ranges overlap");ranges[j].off=total;total+=ranges[j].h-ranges[j].l+1}
  stats.projectedBatchRanges+=ranges.length;let C=Array(total).fill(null),cnt=Array(total).fill(0),U=[];
  for(let rg of ranges)for(let i=rg.l;i<=rg.h;i++)U.push(Euler[F.posts[i]]);
  let c=seed,a=R(0);
  while(true){
   for(let rg of ranges)arrays[c].report(rg.l,rg.h,a,e=>{
    let z=e.z,s=z.r.closed?z.r.hi:rc(z.s,a)>=0?z.s:a;ass(contains(z.r,s)&&ancestor(seed,s)===c,"projected source witness invalid");
    let w=mu(R(4),sqrtR(s)),lo=su(R(z.L),w),hi=ad(R(z.L),w);stats.projectedBatchSegments++;
    for(let j=Math.max(rg.l,e.l);j<=Math.min(rg.h,e.h);j++){let p=Euler[F.posts[j]],off=rg.off+j-rg.l,L=R(B.dist[seed][p]);ass(p!==seed&&ancestor(p,s)===z.b&&lo[0]>0n&&rc(lo,L)<=0&&rc(L,hi)<=0&&rc(hi,mu(lo,R(A,A-8n)))<=0,"projected true pair certificate invalid");cnt[off]++;stats.projectedBatchOccurrences++;if(!C[off])C[off]={lo,hi}}
   });
   if(parent[c]<0)break;a=R(drop[c]);c=parent[c]
  }
  for(let j=0;j<U.length;j++){ass(cnt[j]<=3,"projected more than 3 source ancestors");stats.projectedBatchMaxOccurrences=Math.max(stats.projectedBatchMaxOccurrences,cnt[j]);if(U[j]===seed){ass(!cnt[j]&&!C[j],"filtered seed certified by distinct record");C[j]={lo:R(0),hi:R(0)};stats.projectedBatchSeed++}else{ass(!!C[j],"projected target unassigned");stats.projectedBatchCertificates++}}
  if(B.name==="projected-three-window-line"&&seed===3&&U.includes(4)){ass(cnt[U.indexOf(4)]===3,"projected triple window lost");stats.projectedThreeWindowControls++}
  return{U,C}
 }
 let Jlog=0;for(let x=1n;x<2n*(A-4n);x*=2n)Jlog++;
 function makeFilter(F){
  F=[...new Set(F)].sort((a,b)=>a-b);let set=new Set(F),posts=F.map(v=>tin[v]).sort((a,b)=>a-b);
  function rank(pos){let l=0,r=posts.length;while(l<r){let m=(l+r)>>1;if(posts[m]<=pos)l=m+1;else r=m}stats.filterRankCalls++;ass(l===posts.filter(x=>x<=pos).length,"posting rank mismatch");stats.filterRankChecks++;return l}
  function count(j){return rank(j.r)-rank(j.l-1)}
  function emit(j,k,out,ranges){let a=rank(j.l-1),b=a+k;if(ranges&&k)ranges.push({l:a,h:b-1});ass(b<=rank(j.r),"filtered partial exceeds cluster");for(let i=a;i<b;i++){out.push(Euler[posts[i]]);stats.filterSelectedLabels++}}
  return{F,set,posts,rank,count,emit}
 }
 let local={queries:B.qs.length,filters:0,requests:0,excludedZero:0,rare:0,rangeOutputs:0,maxScoreRequests:0};
 for(let Q of B.qs){
  let D=Q.map(x=>x*x),order=P.slice().sort((a,b)=>cmp(D[a],D[b])||a-b),cache=new Map,probes=0;
  function score(v){if(!cache.has(v)){cache.set(v,Q[v]**2n);probes++;stats.actualScoreRequests++}return cache.get(v)}
  let x=rand()%n;
  for(let h=0;h<1+Math.floor(Math.log2(n));h++){let dx=R(score(x));if(!dx[0])break;let lo=dv(dx,R(4n*A*A)),hi=mu(R(9),lo),C=new Set;for(let s=lo;rc(s,hi)<=0;s=mu(s,R(4)))for(let y of exact(ancestor(x,s),s))C.add(y);
    let y=x;for(let v of C)if(score(v)<score(y)||score(v)===score(y)&&v<y)y=v;if(score(y)>=score(x))break;x=y
  }
  let seed=x,ax=R(score(x));ass(score(x)<=4n*D[order[0]],"full seed not 2ANN");stats.seedChecks++;
  function enumerate(c,top,cutoff,b2){let C=new Set([c]),s=top;for(let j=0;j<=Jlog;j++){for(let y of exact(c,s))if(live(y,cutoff))C.add(y);s=dv(s,R(4))}
   return [...C].filter(y=>rc(R(score(y)),b2)<=0)}
  function R2(i){return R(A*A*E[i],256n)}
  let stockFilters=[[],P.slice(),P.filter(i=>i%2===0),P.filter(i=>i%7===3),[0,n-1],[order.at(-1)],order.slice(Math.floor(n*2/3)),P.filter(i=>D[i]>0n)];
  let dedup=new Set;
  for(let f0 of stockFilters){let key=[...new Set(f0)].sort((a,b)=>a-b).join(":");if(dedup.has(key))continue;dedup.add(key);
   let F=makeFilter(f0),m=F.F.length,of=F.F.slice().sort((a,b)=>cmp(D[a],D[b])||a-b);local.filters++;stats.filterSets++;
   if(m)ass(score(seed)<=4n*D[of[0]],"full seed not valid filtered proxy");
   let req=[...new Set([0,1,2,Math.floor(m/2),m,m+3])];
   function truth(i){if(rc(ax,mu(R(4),R2(i)))>0)return 0;let b2=R((A+32n)**2n*E[i],256n),z=0;for(let p of F.F){let y=ancestor(p,R(E[i]));if(rc(R(D[y]),b2)<=0)z++}return z}
   function stateCount(o){let res=0;if(rc(ax,mu(R(4),R2(o.i)))<=0){let b2=R((A+32n)**2n*E[o.i],256n);for(let j of [o.J,...o.S])if(rc(R(score(j.v)),b2)<=0)res+=F.count(j)}ass(res===truth(o.i),"filtered sparse count mismatch");stats.filterCountTests++;return res}
   function locate(k){let g=[states[seed][0]],v=seed;while(parent[v]>=0){g.push(entry[v]);v=parent[v]}if(g.at(-1).i!==rootState.i)g.push(rootState);
    let l=0,r=g.length-1;while(r-l>1){let j=(l+r)>>1;if(stateCount(g[j])>=k)r=j;else l=j}
    let base=g[l],end=g[r],row=states[base.v],a=base.pos,b=end.v===base.v?end.pos:row.length,endpos=b;
    while(b-a>1){let j=(a+b)>>1;if(stateCount(row[j])>=k)b=j;else a=j}
    let lower=row[a],upper=b===endpos?end:row[b],i=lower.i,j=upper.i,fc=F.count(lower.J);
    while(j-i>1){let q=(i+j)>>1;ass(!maps[base.v].has(q),"filter raw hit state");let yes=rc(ax,mu(R(4),R2(q)))<=0&&rc(R(score(base.v)),R((A+32n)**2n*E[q],256n))<=0,answer=yes?fc:0;ass(answer===truth(q),"filter raw count mismatch");stats.filterEmptyStateTests++;if(answer>=k)j=q;else i=q}
    ass(j===i+1&&truth(j)>=k&&(i===0||truth(i)<k),"filter true adjacent bracket");stats.filterAdjacentGaps++;return[i,j]
   }
   for(let request of req){
    let k=Math.min(request,m);if(request>m)stats.filterOversizedCases++;if(!k){if(!m)stats.filterEmptyCases++;else stats.filterZeroRequests++;continue}
    cache=new Map([[seed,ax[0]]]);let before=probes,out=[],ranges=[],i=-1;stats.filterRequests++;local.requests++;if(!F.set.has(seed)){stats.filterSeedExcluded++;if(!ax[0]){stats.filterExcludedZero++;local.excludedZero++}}if(m<=2){stats.filterRareRequests++;local.rare++}
    if(!ax[0]&&F.set.has(seed)&&k===1){out=[seed];let p=F.rank(tin[seed])-1;ranges=[{l:p,h:p}]}
    else if(n===1){out=[F.F[0]];ranges=[{l:0,h:0}]}
    else if(stateCount(rootState)<k){for(let j=0;j<k;j++)out.push(Euler[F.posts[j]]);ranges=[{l:0,h:k-1}];ass(D[of[k-1]]*256n>A*A*E.at(-1),"filter root NO false")}
    else{
     let [lo,hi]=locate(k);i=lo;let s=R(E[lo]),top=R(E[hi],4n),c=ancestor(seed,s),b2=R((A+80n)**2n*E[hi],256n),C=enumerate(c,top,s,b2);
     ass(C.reduce((a,y)=>a+F.count(J(y,s)),0)>=k,"filter gap not enough mass");
     C.sort((a,b)=>cmp(score(a),score(b))||a-b);for(let y of C){let j=J(y,s),z=Math.min(k-out.length,F.count(j));if(z)F.emit(j,z,out,ranges);if(out.length===k)break}
     let w=16n*E[i],rk=D[of[k-1]],set=new Set(out);for(let p of F.F){let g=rk-D[p]-w;if(g>0n&&g*g>4n*D[p]*w){ass(set.has(p),"filtered strict early label omitted");stats.filterEarlyIncluded++}}
    }
    ass(out.length===k&&new Set(out).size===k&&out.every(y=>F.set.has(y)),"filtered result labels wrong");
    let sorted=out.slice().sort((a,b)=>cmp(D[a],D[b])||a-b);
    for(let j=0;j<k;j++){ass((A-64n)**2n*D[sorted[j]]<=A*A*D[of[j]],"filtered rankwise set invalid");stats.filterRankwiseChecks++}
    // Preindex selected stable/sparse filters separately, never charge
    // the projection build as if it were a free generic predicate.
    if(m<=2||m===n||F.F.every(v=>v%2===0)){
     let arrays=project(F),X=projectedCertificates(F,seed,ranges,arrays),extra=probes,eps=R(64n,A-64n),dx=R(Q[seed]),Bfar=dv(R(16),eps),s0=dv(mu(dx,eps),R(16)),S2=mu(s0,s0),scores=[],seen=new Map;
     ass(X.U.length===k&&X.U.every(y=>out.includes(y)),"projected U differs");stats.projectedBatchRequests++;
     for(let j=0;j<k;j++){let p=X.U[j],z=X.C[j],lo,hi;
      if(!dx[0]){lo=z.lo;hi=z.hi}
      else if(rc(z.lo,mu(Bfar,dx))>=0){lo=su(z.lo,dx);hi=ad(z.hi,dx)}
      else{let b=ancestor(p,S2);if(!seen.has(b))seen.set(b,R(sqrtInt(score(b))));lo=su(seen.get(b),mu(R(2),s0));hi=ad(seen.get(b),mu(R(2),s0))}
      let d=R(Q[p]);ass(rc(lo,R(0))>=0&&rc(lo,d)<=0&&rc(d,hi)<=0&&rc(hi,mu(lo,ad(R(1),eps)))<=0,"projected interval score invalid");stats.projectedIntervalChecks++;scores.push({p,hi})
     }
     scores.sort((a,b)=>rc(a.hi,b.hi)||a.p-b.p);let factor=mu(ad(R(1),eps),ad(R(1),eps));
     for(let j=0;j<k;j++){ass(rc(R(Q[scores[j].p]),mu(factor,R(Q[of[j]])))<=0,"projected filtered ordered result invalid");stats.projectedOrderedChecks++}
     stats.projectedExtraScores+=probes-extra
    }
    local.maxScoreRequests=Math.max(local.maxScoreRequests,probes-before)
   }
   // Approximate closed metric-ball reporting for this exact filter.
   let rr=m?Q[of[0]]:0n,Rads=[R(0),R(rr,2),R(rr),R(rr+1n),R(Q[order.at(-1)],2)];
   for(let rad of Rads){cache=new Map([[seed,ax[0]]]);let s=mu(rad,R(16n,A)),s2=mu(s,s),out=[];
    if(!rad[0]){if(!ax[0]&&F.set.has(seed))out=[seed];stats.filterRangeZero++}
    else if(rc(ax,mu(R(4),mu(rad,rad)))<=0){let c=ancestor(seed,s2),b=ad(rad,mu(R(2),s)),C=enumerate(c,s2,s2,mu(b,b));for(let y of C){let j=J(y,s2),z=F.count(j);if(z)F.emit(j,z,out)}}
    let set=new Set(out),upper=ad(rad,mu(R(4),s));ass(set.size===out.length&&out.every(y=>F.set.has(y)&&rc(R(Q[y]),upper)<=0)&&F.F.every(y=>rc(R(Q[y]),rad)>0||set.has(y)),"filtered range sandwich failed");stats.filterRangeChecks++;stats.filterRangeOutputs+=out.length;local.rangeOutputs+=out.length;
   }
  }
 }
 // Dynamic membership-only Fenwick + linked Euler posting list.
 let bit=new Int32Array(n+1),active=Array(n).fill(false),prev=Array(n).fill(-1),next=Array(n).fill(-1),head=-1,size=0;
 function rank(p){let z=0;for(let i=p+1;i>0;i-=i&-i)z+=bit[i];return z}
 function updateBit(p,v){for(let i=p+1;i<=n;i+=i&-i)bit[i]+=v}
 function select(k){ass(k>=0&&k<size,"dynamic select invalid");let p=0,b=1,z=k+1;while((b<<1)<=n)b<<=1;for(;b;b>>=1){let j=p+b;if(j<=n&&bit[j]<z){z-=bit[j];p=j}}return p}
 function toggle(p){
  if(active[p]){let a=prev[p],b=next[p];if(a>=0)next[a]=b;else head=b;if(b>=0)prev[b]=a;prev[p]=next[p]=-1;active[p]=false;updateBit(p,-1);size--}
  else{let z=rank(p-1),a=z?select(z-1):-1,b=z<size?select(z):-1;prev[p]=a;next[p]=b;if(a>=0)next[a]=p;else head=p;if(b>=0)prev[b]=p;active[p]=true;updateBit(p,1);size++}
 }
 for(let t=0;t<4*n+25;t++){toggle(rand()%n);stats.filterDynamicUpdates++;let list=P.filter(i=>active[i]);ass(list.length===size,"dynamic filter size");
  for(let p=0;p<n;p++){ass(rank(p)===list.filter(x=>x<=p).length,"dynamic rank");stats.filterDynamicRankChecks++}
  for(let j=0;j<size;j++){ass(select(j)===list[j],"dynamic select");stats.filterDynamicSelectChecks++}
  for(let a=0;a<5;a++){let l=rand()%n,r=rand()%n;if(l>r)[l,r]=[r,l];let z=rank(l-1),end=rank(r),out=[];if(z<end){let p=select(z);while(p>=0&&p<=r){out.push(p);p=next[p]}}
   let ref=list.filter(x=>l<=x&&x<=r);ass(out.length===ref.length&&out.every((x,j)=>x===ref[j]),"dynamic interval report");stats.filterDynamicReportChecks++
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
 from("projected-three-window-line",[0n,2n,-1n,3n,-510n],[3n,0n,-510n,1000n],(a,b)=>abs(a-b),256n),
 from("rare-filter-huge-line",[0n,1n,2n,3n,4n,2n**100n,2n**200n,2n**400n,2n**640n],[0n,1n,-1n,2n**123n,2n**641n],(a,b)=>abs(a-b),1024n),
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
return{stats,banks,nonexactWitness,lower}
}
console.log(JSON.stringify(main(),null,2));