function main(){
const abs=a=>a<0n?-a:a,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a},R=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}let g=gcd(a,b);return[a/g,b/g]},ad=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),su=(a,b)=>R(a[0]*b[1]-b[0]*a[1],a[1]*b[1]),mu=(a,b)=>R(a[0]*b[0],a[1]*b[1]),dv=(a,b)=>R(a[0]*b[1],a[1]*b[0]),cmp=(a,b)=>a<b?-1:a>b?1:0,rc=(a,b)=>cmp(a[0]*b[1],b[0]*a[1]),dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n),sub=(a,b)=>a.map((x,i)=>x-b[i]),norm=a=>dot(a,a),v=a=>a.map(BigInt);
let nonexactWitness=null;
let stats={sparseStateRecords:0,sparseNeighborEntries:0,sparseStateAudits:0,sparseMassAudits:0,sparseStateCountTests:0,sparseEmptyCountTests:0,sparseGroupTests:0,sparseRowTests:0,sparseRawTests:0,sparseNonstateGaps:0,rankwiseSetChecks:0,earlyExactRankChecks:0,earlyIncludedLabelChecks:0,zeroRankChecks:0,nonexactRankChecks:0,partialFinalCuts:0,centerCutoffTies:0,tiedQueryControls:0,tiedRankRequests:0,prefixMassChecks:0,partialClusterOutputs:0,actualScoreRequests:0,seedChecks:0,topRequests:0,centerEnumerations:0,centerScores:0,countCalls:0,earlyCountNo:0,countBrackets:0,zeroCases:0,rootFar:0,lowGapCertificates:0,gapSearches:0,bigGapSearches:0,additiveRankChecks:0,weakFactorChecks:0,rootFarCertificates:0,asserts:0,banks:0,sites:0,events:0,activeNodes:0,minPairChecks:0,priorityChecks:0,eventMassChecks:0,dropEdges:0,chainChecks:0,eventSeparationChecks:0,gapSeparationChecks:0,eventAncestorChecks:0,eventEqualityDrops:0,chargePairs:0,sameDropPackingChecks:0,intervalRecords:0,intervalNodes:0,intervalBalanceChecks:0,intervalQueries:0,intervalEndpointChecks:0,intervalAllStateChecks:0,intervalOutput:0,explicitUnionArcs:0,pairInclusionChecks:0,queryControls:0,queryRows:0,localScales:0,queryProbes:0,badRows:0,approxChoices:0,strongProgress:0,badToBad:0,smallerScales:0,ancestorChanges:0,ancestorScoreChecks:0,chainTransitions:0,maxBadH:0};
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
function build(P,lam,Aopt){
 let n=P.length,d=P[0].length,lam2=mu(lam,lam),alpha=su(R(1),dv(R(1),lam2)),A=Aopt??(64n*alpha[1]+alpha[0]-1n)/alpha[0],M=2n*A+4n,dist=P.map(p=>P.map(q=>norm(sub(p,q)))),labels=P.map((_,i)=>i);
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
 for(let u=0;u<n;u++)if(charge[u].length){let S=charge[u],T0=drop[u];ass(BigInt(S.length)<=(8n*M+1n)**BigInt(d),"continuous packing size");
   for(let a=0;a<S.length;a++)for(let b=a+1;b<S.length;b++){stats.sameDropPackingChecks++;ass(16n*dist[S[a]][S[b]]>T0,"pre-drop continuous separation too small")}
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
 return{P,n,d,lam,lam2,alpha,A,E,N,W,drop,parent,ancestor,live,dist,records,get,exact,ch,pairCount,implied}
}
let rng=9238764,rand=()=>{rng=(Math.imul(rng,1664525)+1013904223)>>>0;return rng};
function topQueries(T){
 let {P,n,d,A,E,N,W,drop,parent,ancestor,live,exact}=T,M=2n*A+4n,children=Array.from({length:n},()=>[]),prefix=Array.from({length:n},()=>[0]),mass=Array(n).fill(1);
 for(let i=0;i<n;i++)if(parent[i]>=0)children[parent[i]].push(i);
 function fold(i){for(let j of children[i])mass[i]+=fold(j);children[i].sort((a,b)=>cmp(drop[a],drop[b])||a-b);for(let j of children[i])prefix[i].push(prefix[i].at(-1)+mass[j]);return mass[i]}
 ass(fold(N.at(-1)[0])===n,"cluster subtree mass");
 function countChildren(i,s){let a=children[i],lo=0,hi=a.length;while(lo<hi){let k=(lo+hi)>>1;if(rc(R(drop[a[k]]),s)<=0)lo=k+1;else hi=k}return lo}
 function weight(i,s){return 1+prefix[i][countChildren(i,s)]}
 function collect(i,s,number,out){
  let until=out.length+number,limit=countChildren(i,s);out.push(i);
  function visit(y){if(out.length>=until)return;out.push(y);for(let z of children[y]){if(out.length>=until)break;visit(z)}}
  for(let k=0;k<limit&&out.length<until;k++)visit(children[i][k]);
  ass(out.length===until,"partial cluster output");stats.partialClusterOutputs+=number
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
 let J=0;for(let z=1n;z<2n*(A-4n);z*=2n)J++;
 let Q=P.map(p=>[p,1n]);if(d===2)Q.push([[100n,0n],1n],[[17n,0n],1n],[[-100n,0n],1n]);
 for(let k=0;k<20;k++){let u=P[rand()%n],v=P[rand()%n];Q.push([u.map((x,i)=>x+v[i]),2n],[u.map((x,i)=>3n*x+v[i]),4n],[u.map(x=>x+BigInt(rand()%127-63)),1n],[v.map(x=>12345n*x+BigInt(rand()%17)),1n])}
 let local={queries:Q.length,topRequests:0,gapSearches:0,bigGapSearches:0,maxHops:0,maxCountCalls:0,maxProbeScores:0,rootFar:0,zeroCases:0};
 for(let [q,den] of Q){
  let dc=new Map,probes=0;
  const D=P.map(p=>norm(q.map((x,i)=>x-den*p[i]))),order=P.map((_,i)=>i).sort((a,b)=>cmp(D[a],D[b])||a-b);if(new Set(D.map(String)).size<n)stats.tiedQueryControls++;
  // Actual score requests only. The independent D array is never used
  // by the construction/selection below, only by the explicit assertions.
  function score(x){if(!dc.has(x)){dc.set(x,norm(q.map((z,i)=>z-den*P[x][i])));probes++;stats.actualScoreRequests++}return dc.get(x)}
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
   local.topRequests++;stats.topRequests++;if((k>1&&D[order[k-2]]===D[order[k-1]])||(k<n&&D[order[k]]===D[order[k-1]]))stats.tiedRankRequests++;dc=new Map([[seed,score(seed)]]);probes=0;let ccalls=0,out=[],lo=0,hi=E.length-1,lastNO=false; // seed score cached, unknown exact r.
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
   if(!ax[0]&&k===1){out=[seed];local.zeroCases++;stats.zeroCases++}
   else if(hi===0){out=[seed]}
   else if(stateCount(rootState,"final")<k){out=P.map((_,i)=>i).slice(0,k);lastNO=true;local.rootFar++;stats.rootFar++}
   else{
    [lo,hi]=locate();
    ass(rc(R(D[order[k-1]],den*den),R2(lo))>0,"adjacent lower not actual NO");stats.lowGapCertificates++;
    let s=cut(lo),tt=cut(hi),top=dv(tt,R(4)),c=ancestor(seed,s),b2=R((A+80n)**2n*E[hi],256n),C=enumerate(c,top,s,b2),ref=N[lo].filter(y=>rc(R(D[y],den*den),b2)<=0).sort((a,b)=>a-b),got=C.slice().sort((a,b)=>a-b);
    ass(got.length===ref.length&&got.every((x,i)=>x===ref[i]),"gap actual net balls missed");
    ass(C.reduce((a,x)=>a+weight(x,s),0)>=k,"gap mass not enough");
    C.sort((a,b)=>cmp(score(a),score(b))||a-b);
    for(let z of C){let full=weight(z,s),w=Math.min(k-out.length,full);if(w<full)stats.partialFinalCuts++;collect(z,s,w,out);if(out.length===k){if(C.some(y=>y!==z&&score(y)===score(z)))stats.centerCutoffTies++;break}}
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
    if(u!==v){stats.nonexactRankChecks++;if(!nonexactWitness)nonexactWitness={A:String(A),points:P.map(z=>z.map(String)),query:q.map(String),den:String(den),k,seed,output:out.slice(),rank:j+1,trueDistSqNumerator:String(v),outputDistSqNumerator:String(u)}}
   }
   if(lastNO){ass(D[order[k-1]]*256n>A*A*E.at(-1)*den*den,"root far not actual");stats.rootFarCertificates++}
   local.maxCountCalls=Math.max(local.maxCountCalls,ccalls);local.maxProbeScores=Math.max(local.maxProbeScores,probes+seedProbes);
   ass(ccalls<=4+3*Math.ceil(Math.log2(n+1)),"sparse search horizon");
  }
 }
 return local
}
function random(n,d,spread){let P=[];while(P.length<n){let a=Array.from({length:d},()=>BigInt(rand()%503-251));if(spread){let k=rand()%30;a=a.map(x=>x*2n**BigInt(k))}if(!P.some(p=>p.every((x,i)=>x===a[i])))P.push(a)}return P}
function dyadic(n,k,ratio){let P=[];for(let i=0;i<n;i++){let x=0n;for(let j=0;j<k;j++)if(i&(1<<j))x+=ratio**BigInt(j);P.push([x,0n])}return P}
let banks=[];
for(let [name,P,A] of [
 ["grid2",Array.from({length:25},(_,i)=>[BigInt(i%5),BigInt(Math.floor(i/5))]),256n],
 ["random3",random(22,3,false),1024n],
 ["spread4",random(24,4,true),256n],
 ["sharedLine",[...Array.from({length:20},(_,i)=>[BigInt(i),0n]),...Array.from({length:15},(_,i)=>[0n,2n**BigInt(20+8*i)])],1024n],
 ["deepAspect",[...Array.from({length:18},(_,i)=>[BigInt(i),0n]),[0n,2n**256n],[0n,-(2n**512n)],[2n**640n,0n]],256n],
 ["cluster3",[[0,0,0],[1,0,0],[0,1,0],[0,0,1],[10000,0,0],[9999,1,0],[10001,0,1],[200000,0,0],[-300000,0,0],[0,400000,0]].map(v),4096n],
 ["binaryClusters",dyadic(32,5,256n),256n],
 ["singleton",[[0n,0n]],256n],
 ["strict-nonexact-control",[[0n,0n],[1n,0n],[10000n,0n]],256n]
]){
 let T=build(P,R(2),A),q=topQueries(T);stats.banks++;stats.sites+=P.length;banks.push({name,n:T.n,d:T.d,A:String(T.A),events:T.E.length-1,maxChain:Math.max(...T.ch.map(a=>a.length-1)),intervalRecords:2*T.pairCount,eventScalesSq:T.E.map(String),q})
}
return{stats,banks,nonexactWitness}
}
console.log(JSON.stringify(main(),null,2));