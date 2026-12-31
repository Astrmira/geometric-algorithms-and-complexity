function main(){
const abs=a=>a<0n?-a:a,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a},R=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}let g=gcd(a,b);return[a/g,b/g]},ad=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),su=(a,b)=>R(a[0]*b[1]-b[0]*a[1],a[1]*b[1]),mu=(a,b)=>R(a[0]*b[0],a[1]*b[1]),dv=(a,b)=>R(a[0]*b[1],a[1]*b[0]),cmp=(a,b)=>a<b?-1:a>b?1:0,rc=(a,b)=>cmp(a[0]*b[1],b[0]*a[1]),dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n),sub=(a,b)=>a.map((x,i)=>x-b[i]),norm=a=>dot(a,a),v=a=>a.map(BigInt);
let stats={asserts:0,banks:0,sites:0,events:0,activeNodes:0,minPairChecks:0,priorityChecks:0,eventMassChecks:0,dropEdges:0,chainChecks:0,eventSeparationChecks:0,gapSeparationChecks:0,eventAncestorChecks:0,eventEqualityDrops:0,chargePairs:0,sameDropPackingChecks:0,intervalRecords:0,intervalNodes:0,intervalBalanceChecks:0,intervalQueries:0,intervalEndpointChecks:0,intervalAllStateChecks:0,intervalOutput:0,explicitUnionArcs:0,pairInclusionChecks:0,queryControls:0,queryRows:0,localScales:0,queryProbes:0,badRows:0,approxChoices:0,strongProgress:0,badToBad:0,smallerScales:0,ancestorChanges:0,ancestorScoreChecks:0,chainTransitions:0,maxBadH:0};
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
function build(P,lam){
 let n=P.length,d=P[0].length,lam2=mu(lam,lam),alpha=su(R(1),dv(R(1),lam2)),A=(64n*alpha[1]+alpha[0]-1n)/alpha[0],M=2n*A+4n,dist=P.map(p=>P.map(q=>norm(sub(p,q)))),labels=P.map((_,i)=>i);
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
 return{P,n,d,lam,lam2,alpha,A,E,N,drop,parent,ancestor,dist,records,get,exact,ch,pairCount,implied}
}
let rng=9238764,rand=()=>{rng=(Math.imul(rng,1664525)+1013904223)>>>0;return rng};
function query(T){
 let {P,n,d,lam,lam2,alpha,A,dist,ancestor,exact,ch}=T,fac=ad(R(1),dv(alpha,R(10))),inv=dv(R(1),lam),a=su(R(1),inv),b=ad(R(1),inv),Q=P.map(p=>[p,1n]);
 for(let k=0;k<30;k++){let u=P[rand()%n],v=P[rand()%n];Q.push([u.map((x,i)=>x+v[i]),2n],[u.map((x,i)=>3n*x+v[i]),4n],[u.map(x=>x+BigInt(rand()%127-63)),1n],[v.map(x=>12345n*x+BigInt(rand()%17)),1n])}
 function scales(D){
   if(!D[0])return [];
   let lo=mu(D,dv(mu(a,a),R(A*A))),hi=mu(D,dv(mu(b,b),R(A*A))),S=[];
   for(let s=lo;rc(s,hi)<=0;s=mu(R(4),s))S.push(s);return S
 }
 function chosenScale(L2,S){for(let s of S){let z=mu(R(A*A),s);if(rc(R(L2),z)>=0&&rc(R(L2),mu(R(4),z))<0)return s}return null}
 let local={queries:Q.length,bad:0,maxBadH:0,maxProbes:0,maxScales:0,badTransitions:0};
 for(let [q,den] of Q){
   stats.queryControls++;let D=P.map(p=>norm(q.map((x,i)=>x-den*p[i]))),r=D.reduce((a,b)=>a<b?a:b),p=D.indexOf(r),order=P.map((_,i)=>i).sort((a,b)=>cmp(D[a],D[b])),H=new Int32Array(n);
   for(let x of order){
     stats.queryRows++;let bad=D[x]*lam2[1]>r*lam2[0],G=D[x]-r,S0=scales(R(D[x],den*den)),C=new Set,probes=0;for(let s of S0){stats.localScales++;let c=ancestor(x,s),T0=exact(c,s);for(let y of T0){ass(y!==x,"self continuous candidate");C.add(y);probes++}}
     stats.queryProbes+=probes;local.maxProbes=Math.max(local.maxProbes,probes);local.maxScales=Math.max(local.maxScales,S0.length);
     if(!bad)continue;stats.badRows++;local.bad++;
     let sx=chosenScale(dist[x][p],S0);ass(sx!==null,"continuous local scale absent");let b0=ancestor(p,sx);ass(C.has(b0),"continuous p ancestor absent");let M=[...C].reduce((a,y)=>a===null||D[y]<a?D[y]:a,null),h=0;
     for(let y of C)if(D[y]*fac[1]<=M*fac[0]){stats.approxChoices++;ass(4n*(D[x]-D[y])>3n*G,"continuous strong progress");stats.strongProgress++;
       if(D[y]*lam2[1]>r*lam2[0]){
         stats.badToBad++;local.badTransitions++;let sy=chosenScale(dist[y][p],scales(R(D[y],den*den))),b1=ancestor(p,sy);ass(sy!==null&&rc(sy,sx)<0&&4n*dist[y][p]<dist[x][p],"local scales did not lower");stats.smallerScales++;
         ass(b1!==b0&&D[y]*fac[1]<=D[b0]*fac[0]&&D[b1]*fac[0]<D[y]*fac[1],"ancestor score contradiction");stats.ancestorChanges++;stats.ancestorScoreChecks++;
         ass(ch[p].indexOf(b1)<ch[p].indexOf(b0),"wrong continuous ancestor order");stats.chainTransitions++;h=Math.max(h,H[y]+1)
       }else h=Math.max(h,1)
     }
     ass(h>=1&&h<=ch[p].length,"continuous hop horizon");H[x]=h;local.maxBadH=Math.max(local.maxBadH,h);stats.maxBadH=Math.max(stats.maxBadH,h)
   }
 }
 return local
}
function random(n,d,spread){let P=[];while(P.length<n){let a=Array.from({length:d},()=>BigInt(rand()%503-251));if(spread){let k=rand()%30;a=a.map(x=>x*2n**BigInt(k))}if(!P.some(p=>p.every((x,i)=>x===a[i])))P.push(a)}return P}
function dyadic(n,k,ratio){let P=[];for(let i=0;i<n;i++){let x=0n;for(let j=0;j<k;j++)if(i&(1<<j))x+=ratio**BigInt(j);P.push([x,0n])}return P}
let banks=[];
for(let [name,P,lam] of [
 ["grid2",Array.from({length:25},(_,i)=>[BigInt(i%5),BigInt(Math.floor(i/5))]),R(11,10)],
 ["random3",random(22,3,false),R(5,4)],
 ["nearOne2",random(28,2,true),R(1000001,1000000)],
 ["spread4",random(24,4,true),R(3,2)],
 ["spread5",random(24,5,true),R(2)],
 ["sharedLine",[...Array.from({length:24},(_,i)=>[BigInt(i),0n]),...Array.from({length:20},(_,i)=>[0n,2n**BigInt(20+8*i)])],R(2)],
 ["deepAspect",[...Array.from({length:18},(_,i)=>[BigInt(i),0n]),[0n,2n**256n],[0n,-(2n**512n)],[2n**640n,0n]],R(11,10)],
 ["cluster3",[[0,0,0],[1,0,0],[0,1,0],[0,0,1],[10000,0,0],[9999,1,0],[10001,0,1],[200000,0,0],[-300000,0,0],[0,400000,0]].map(v),R(3,2)],
 ["binaryClusters",dyadic(64,6,256n),R(11,10)]
]){
 let T=build(P,lam),q=query(T);stats.banks++;stats.sites+=P.length;banks.push({name,n:T.n,d:T.d,lam:lam.map(String),A:String(T.A),events:T.E.length-1,maxChain:Math.max(...T.ch.map(a=>a.length-1)),intervalRecords:2*T.pairCount,explicitUnionArcs:T.implied,eventScalesSq:T.E.map(String),q})
}
return{stats,banks}
}
console.log(JSON.stringify(main(),null,2));