function main(){
const abs=a=>a<0n?-a:a,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a},R=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}let g=gcd(a,b);return[a/g,b/g]},ad=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),su=(a,b)=>R(a[0]*b[1]-b[0]*a[1],a[1]*b[1]),mu=(a,b)=>R(a[0]*b[0],a[1]*b[1]),dv=(a,b)=>R(a[0]*b[1],a[1]*b[0]),cmp=(a,b)=>a<b?-1:a>b?1:0,rc=(a,b)=>cmp(a[0]*b[1],b[0]*a[1]),
 dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n),sub=(a,b)=>a.map((x,i)=>x-b[i]),norm=a=>dot(a,a),rdot=(a,b)=>a.reduce((s,x,i)=>ad(s,mu(x,b[i])),R(0)),v=a=>a.map(BigInt),scale=j=>j>=0?R(1n<<BigInt(j)):R(1n,1n<<BigInt(-j));
function scmp(L,c,j){c=BigInt(c);let T=c*c;return j>=0?cmp(L,T<<BigInt(2*j)):cmp(L<<BigInt(-2*j),T)}
function layer(L,A){let j=0;while(scmp(L,A,j)<0)j--;while(scmp(L,A,j+1)>=0)j++;return j}
function chord(u,w,e){let b=su(R(1),dv(mu(e,e),R(2))),z=dot(u,w);return z>=0n&&z*z*b[1]*b[1]>=b[0]*b[0]*norm(u)*norm(w)}
let stats={asserts:0,banks:0,sites:0,levels:0,netNodes:0,netDistances:0,ancestorChecks:0,portalCandidates:0,directionTests:0,directions:0,portalChoices:0,earliestAssignments:0,pairTransfers:0,physicalArcs:0,dropEdges:0,chargedPairs:0,chargedScales:0,portalRecords:0,nonemptyScaleNodes:0,nonemptyScales:0,dropAncestorChecks:0,heavyJumps:0,heavyBisections:0,globalRecordDegreeChecks:0,capIncidences:0,quantPairTransfers:0,explicitAllArcs:0,queries:0,queryRows:0,scaleLookups:0,bandBisections:0,bandMatches:0,portalProbes:0,fullSetScans:0,badRows:0,approxCandidates:0,approxContractions:0,goodStopStates:0,approxStrictMoves:0,exactStrictMoves:0};
const ass=(p,m)=>{stats.asserts++;if(!p)throw Error(m)};
function build(P,L2){
 let n=P.length,d=P[0].length,alpha=su(R(1),dv(R(1),L2)),eps=dv(alpha,R(128)),A=(1024n*alpha[1]+alpha[0]-1n)/alpha[0],low=1000000,high=-1000000,dist=Array.from({length:n},(_,i)=>P.map(p=>norm(sub(P[i],p))));
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){ass(dist[i][j]>0n,"duplicate");let h=layer(dist[i][j],A);low=Math.min(low,h);high=Math.max(high,layer(dist[i][j],1n)+1)}
 low-=2;let J=[];for(let j=low;j<=high;j++)J.push(j);
 let N=[],anc=[],par=[],P0=Array.from({length:n},(_,i)=>i);
 for(let k=0;k<J.length;k++){let j=J[k];
   if(k===0){N.push(P0.slice());anc.push(P0.slice());par.push(null)}
   else{
     let prev=N[k-1],cur=[];for(let p of prev){let ok=true;for(let u of cur){stats.netDistances++;if(scmp(dist[p][u],1n,j)<=0){ok=false;break}}if(ok)cur.push(p)}
     let map=new Map;for(let p of prev){let u=cur.find(v=>scmp(dist[p][v],1n,j)<=0);ass(u!==undefined,"net not covering");map.set(p,u)}
     N.push(cur);par.push(map);anc.push(anc[k-1].map(x=>map.get(x)))
   }
   for(let a=0;a<N[k].length;a++)for(let b=a+1;b<N[k].length;b++)ass(scmp(dist[N[k][a]][N[k][b]],1n,j)>0,"net not separated");
   for(let x=0;x<n;x++){stats.ancestorChecks++;ass(scmp(dist[x][anc[k][x]],2n,j)<0,"ancestor too far")}
   stats.levels++;stats.netNodes+=N[k].length
 }
 ass(N.at(-1).length===1,"top net not singleton");
 let Cands=[],Z=[];
 for(let k=0;k<J.length;k++){let j=J[k],M=new Map;
  for(let c of N[k]){
   let C=[];for(let b of N[k])if(c!==b&&scmp(dist[c][b],A-4n,j)>=0&&scmp(dist[c][b],2n*A+4n,j)<=0){
    let u=sub(P[b],P[c]);stats.portalCandidates++;C.push({b,u});
    if(!Z.some(z=>{stats.directionTests++;return chord(u,z,eps)}))Z.push(u)
   }M.set(c,C)
  }Cands.push(M)
 }
 stats.directions+=Z.length;
 for(let i=0;i<Z.length;i++)for(let j=i+1;j<Z.length;j++)ass(!chord(Z[i],Z[j],eps),"direction labels not separated");
 let Port=J.map((j,k)=>new Map([...Cands[k]].map(([c,C])=>{let row=new Map;
   for(let p of C){let found=false;for(let z=0;z<Z.length;z++){stats.directionTests++;if(!chord(p.u,Z[z],eps))continue;found=true;if(!row.has(z)||dist[c][p.b]<dist[c][row.get(z)])row.set(z,p.b)}
     ass(found,"candidate uncovered")
   }
   stats.portalChoices+=row.size;return[c,row]
 })));
 let rows=[],assign=[];
 for(let x=0;x<n;x++){
   let first=new Map;for(let k=0;k<J.length;k++){let c=anc[k][x],row=Port[k].get(c);
     for(let [z,y] of row)if(!first.has(z)){ass(y!==x,"portal self");ass(scmp(dist[x][y],A-6n,J[k])>=0&&scmp(dist[x][y],2n*A+6n,J[k])<=0,"chosen portal length not band");
       first.set(z,{z,y,k,j:J[k],c});stats.earliestAssignments++
     }
   }assign.push(first);rows.push([...new Set([...first.values()].map(e=>e.y))])
 }
 let pairCount=0;
 for(let x=0;x<n;x++)for(let p=0;p<n;p++)if(x!==p){
  let j=layer(dist[x][p],A),k=j-low,c=anc[k][x],b=anc[k][p];ass(c!==b,"pair ancestors coincide");
  ass(scmp(dist[c][b],A-4n,j)>=0&&scmp(dist[c][b],2n*A+4n,j)<=0,"pair portal candidate missing");
  let u=sub(P[b],P[c]),z=Z.findIndex(w=>chord(u,w,eps));ass(z>=0,"no pair direction");
  let e=assign[x].get(z);ass(e!==undefined&&e.k<=k,"earliest portal missing");
  if(e.k===k)ass(dist[c][e.y]<=dist[c][b],"portal not closest");
  ass(dist[x][e.y]*A*A<=dist[x][p]*(A+6n)*(A+6n),"portal too long");
  ass(chord(sub(P[e.y],P[x]),sub(P[p],P[x]),dv(alpha,R(16))),"unit direction error");
  stats.pairTransfers++;pairCount++
 }
 let physicalArcs=rows.reduce((s,r)=>s+r.length,0);stats.physicalArcs+=physicalArcs;
 return{P,L2,alpha,A,low,high,J,N,anc,par,Cands,Port,Z,rows,assign,dist,d,pairCount,physicalArcs}
}

// Compressed drop-tree plus all-layer/shared portal record proof.
function compress(T){
 let {P,A,J,N,anc,par,Cands,Port,Z,alpha,low,high,dist,d}=T,n=P.length,drop=Array(n).fill(high+1),parent=new Int32Array(n).fill(-1);
 for(let k=1;k<J.length;k++)for(let u of N[k-1])if(!N[k].includes(u)){ass(parent[u]===-1,"double drop");drop[u]=J[k];parent[u]=par[k].get(u);stats.dropEdges++;ass(parent[u]!==u,"drop self");ass(scmp(dist[u][parent[u]],1n,drop[u])<=0,"drop parent far")}
 let root=N.at(-1)[0],children=Array.from({length:n},()=>[]);
 for(let x=0;x<n;x++)if(x!==root){ass(parent[x]>=0&&drop[parent[x]]>drop[x],"parent times not strict");children[parent[x]].push(x)}
 ass(parent[root]===-1,"root parent");
 let size=new Int32Array(n),hc=new Int32Array(n).fill(-1),head=new Int32Array(n),pos=new Int32Array(n),pathId=new Int32Array(n),paths=[];
 function dfs(x){let s=1,b=0;for(let y of children[x]){let t=dfs(y);s+=t;if(t>b){b=t;hc[x]=y}}return size[x]=s}ass(dfs(root)===n,"drop tree not all");
 function go(x,id){head[x]=paths[id][0]??x;pathId[x]=id;pos[x]=paths[id].length;paths[id].push(x);if(hc[x]>=0)go(hc[x],id);for(let y of children[x])if(y!==hc[x]){paths.push([]);go(y,paths.length-1)}}paths.push([]);go(root,0);
 for(let Q of paths)for(let k=1;k<Q.length;k++)ass(drop[Q[k-1]]>drop[Q[k]],"heavy path drop order");
 function ancestor(x,j){
   if(j>high)return root;
   while(drop[x]<=j){let a=head[x];if(drop[a]<=j){stats.heavyJumps++;ass(parent[a]>=0,"passed root");x=parent[a];continue}
     let Q=paths[pathId[x]],l=0,r=pos[x]+1;
     while(r-l>1){stats.heavyBisections++;let k=(l+r)>>1;if(drop[Q[k]]>j)l=k;else r=k}return Q[l]
   }return x
 }
 for(let x=0;x<n;x++){for(let k=0;k<J.length;k++){stats.dropAncestorChecks++;ass(ancestor(x,J[k])===anc[k][x],"compressed ancestor differs")}
   ass(ancestor(x,low-300)===x&&ancestor(x,high+300)===root,"extended ancestry")
 }
 let K=0,Tmax=2n*A+4n;while((1n<<BigInt(K))<Tmax)K++;
 let charge=Array.from({length:n},()=>new Map),recordCount=0,chargedLocal=0,capLocal=0,nonempty=0,scaleList=[],allRows=Array.from({length:n},()=>new Set);
 for(let k=0;k<J.length;k++){
   let j=J[k],any=false;
   for(let [c,C] of Cands[k]){
     let row=Port[k].get(c);
     for(let p of C){
       let u=drop[c]<=drop[p.b]?c:p.b;ass(u!==root,"charged root");ass(drop[u]>j&&drop[u]<=j+K,"drop charge scale invalid");
       charge[u].set(j,(charge[u].get(j)||0)+1);stats.chargedPairs++;chargedLocal++;
       let cap=0;for(let z of Z)if(chord(p.u,z,dv(alpha,R(128))))cap++;
       stats.capIncidences+=cap;capLocal+=cap;ass(cap<=3**d,"cap overlap packing");
     }
     for(let [z,y] of row){ass(C.some(p=>p.b===y&&chord(p.u,Z[z],dv(alpha,R(128)))),"record not candidate")}
     if(row.size){recordCount+=row.size;nonempty++;any=true}
   }
   if(any)scaleList.push(k)
 }
 let pack=2n*(2n*Tmax+1n)**BigInt(d);
 for(let u=0;u<n;u++){ass(charge[u].size<=K,"too many charged scales per endpoint");stats.chargedScales+=charge[u].size;for(let k of charge[u].values()){stats.globalRecordDegreeChecks++;ass(BigInt(k)<=pack,"charged scale packing")}}
 ass(recordCount<=capLocal&&capLocal<=chargedLocal*3**d,"portal cap charge");ass(BigInt(chargedLocal)<=BigInt(n*K)*pack,"global local unordered pair charge");
 stats.portalRecords+=recordCount;stats.nonemptyScaleNodes+=nonempty;stats.nonemptyScales+=scaleList.length;
 for(let x=0;x<n;x++)for(let k of scaleList){let c=ancestor(x,J[k]);for(let y of Port[k].get(c).values())allRows[x].add(y)}
 let allArcs=allRows.reduce((s,r)=>s+r.size,0);stats.explicitAllArcs+=allArcs;
 for(let x=0;x<n;x++)for(let p=0;p<n;p++)if(x!==p){
   let j=layer(dist[x][p],A),k=j-low,c=ancestor(x,j),b=ancestor(p,j),u=sub(P[b],P[c]),z=Z.findIndex(w=>chord(u,w,dv(alpha,R(128)))),y=Port[k].get(c).get(z);
   ass(z>=0&&y!==undefined,"same-layer portal absent");
   ass(dist[c][y]<=dist[c][b],"same-layer not nearest");
   ass(dist[x][y]*A*A<=dist[x][p]*(A+6n)*(A+6n),"same layer too long");
   ass(4n*A*A*dist[x][y]>=(A-6n)*(A-6n)*dist[x][p],"same layer too short relative p");
   ass(chord(sub(P[y],P[x]),sub(P[p],P[x]),dv(alpha,R(16))),"same layer angle too big");stats.quantPairTransfers++;
 }
 return{ancestor,scaleList,drop,parent,recordCount,nonempty,allArcs,K,allRows}
}
let rng=382755,rand=()=>{rng=(Math.imul(rng,1664525)+1013904223)>>>0;return rng};
function quantQueries(T,C){
 let {P,L2,alpha,A,d,J,Port,dist}=T,n=P.length,gamma=R(1,5),tau=mu(gamma,dv(alpha,R(2))),fac=ad(R(1),tau),Q=P.map(p=>[p,1n]);
 for(let k=0;k<30;k++){let a=P[rand()%n],b=P[rand()%n];Q.push([a.map((x,i)=>x+b[i]),2n],[a.map((x,i)=>3n*x+b[i]),4n],[a.map(x=>x+BigInt(rand()%33-16)),1n],[b.map(x=>100000n*x+BigInt(rand()%17)),1n])}
 // a closed shell [lo,hi] intersects query band iff hi>=d(1−1/λ), lo<=d(1+1/λ).
 let il=dv(R(1),L2);
 function within(X,D){let a=dv(X,D),b=ad(a,su(R(1),il));return rc(mu(b,b),mu(R(4),a))<=0}
 function lowerOK(k,D){let z=mu(R(2n*A),scale(J[k])),X=mu(z,z);return rc(X,D)>=0||within(X,D)}
 function upperOK(k,D){let z=mu(R(A),scale(J[k])),X=mu(z,z);return rc(X,D)<=0||within(X,D)}
 function getScale(D){
   if(!D[0])return [];
   let S=C.scaleList,l=0,r=S.length;while(l<r){stats.bandBisections++;let m=(l+r)>>1;if(lowerOK(S[m],D))r=m;else l=m+1}let a=l;l=0;r=S.length;
   while(l<r){stats.bandBisections++;let m=(l+r)>>1;if(upperOK(S[m],D))l=m+1;else r=m}
   let T0=S.slice(a,l),raw=S.filter(k=>lowerOK(k,D)&&upperOK(k,D));ass(T0.length===raw.length&&T0.every((k,i)=>k===raw[i]),"query range binary mismatch");stats.bandMatches++;
   return T0
 }
 let local={queries:Q.length,bad:0,maxScan:0,maxProbes:0,maxExactH:0,maxApproxH:0},improved=0;
 for(let [q,den] of Q){stats.queries++;let D=P.map(p=>norm(q.map((x,i)=>x-den*p[i]))),r=D.reduce((a,b)=>a<b?a:b),p=D.indexOf(r),order=P.map((_,i)=>i).sort((a,b)=>cmp(D[a],D[b])),H=new Int32Array(n),H0=new Int32Array(n);
  for(let x of order){stats.queryRows++;let bad=D[x]*L2[1]>r*L2[0],G=D[x]-r,J0=getScale(R(D[x],den*den)),S=new Set,probes=0;
    for(let k of J0){let c=C.ancestor(x,J[k]);stats.scaleLookups++;for(let y of Port[k].get(c).values()){S.add(y);probes++}}
    stats.portalProbes+=probes;stats.fullSetScans+=C.allRows[x].size;local.maxScan=Math.max(local.maxScan,J0.length);local.maxProbes=Math.max(local.maxProbes,probes);
    let M0=null;for(let y of S){if(M0===null||D[y]<M0)M0=D[y]}
    if(bad){stats.badRows++;local.bad++;let k=layer(dist[x][p],A)-T.low;ass(J0.includes(k),"true nearest shell excluded");ass(M0!==null&&5n*(D[x]-M0)>G,"exact row no quantitative margin")}
    if(M0===null){ass(!bad,"empty bad row");continue}
    let ex=[...S].filter(y=>D[y]===M0),approx=[...S].filter(y=>D[y]*fac[1]<=M0*fac[0]);
    ass(approx.length>0,"no approximate choices");let e=0,h=0;
    for(let y of approx){stats.approxCandidates++;
      if(bad){stats.approxContractions++;ass(10n*(D[x]-D[y])>G,"approx fail progress")}
      if(D[y]>=D[x]){ass(!bad,"approx nonimproving bad");stats.goodStopStates++;continue}stats.approxStrictMoves++;h=Math.max(h,H[y]+1)
    }
    for(let y of ex)if(D[y]<D[x]){stats.exactStrictMoves++;e=Math.max(e,H0[y]+1)}
    H[x]=h;H0[x]=e;local.maxApproxH=Math.max(local.maxApproxH,h);local.maxExactH=Math.max(local.maxExactH,e)
  }
 }
 return local
}
function randStock(n,d,spread){let P=[];while(P.length<n){let a=Array.from({length:d},()=>BigInt(rand()%101-50));if(spread){let k=rand()%20;a=a.map(x=>x*2n**BigInt(k))}if(!P.some(p=>p.every((x,i)=>x===a[i])))P.push(a)}return P}
let banks=[];
for(let [name,P,L2] of [
 ["grid2",Array.from({length:16},(_,i)=>[BigInt(i%4),BigInt(Math.floor(i/4))]),R(121,100)],
 ["random3",randStock(16,3,false),R(9,8)],
 ["spread2",randStock(24,2,true),R(1000001,1000000)],
 ["spread4",randStock(20,4,true),R(2)],
 ["spread5",randStock(20,5,true),R(4)],
 ["sharedLine", [...Array.from({length:24},(_,i)=>[BigInt(i),0n]),...Array.from({length:20},(_,i)=>[0n,2n**BigInt(20+8*i)])],R(4)],
 ["deepAspect", [...Array.from({length:18},(_,i)=>[BigInt(i),0n]),[0n,2n**256n],[0n,-(2n**512n)],[2n**640n,0n]],R(9,8)],
 ["cluster3",[[0,0,0],[1,0,0],[0,1,0],[0,0,1],[10000,0,0],[9999,1,0],[10001,0,1],[200000,0,0],[-300000,0,0],[0,400000,0]].map(v),R(2)]
]){
 let T=build(P,L2),C=compress(T),q=quantQueries(T,C);stats.banks++;stats.sites+=P.length;
 banks.push({name,n:P.length,d:T.d,L2:L2.map(String),A:String(T.A),low:T.low,high:T.high,levels:T.J.length,directions:T.Z.length,portalRecords:C.recordCount,nonemptyScaleNodes:C.nonempty,nonemptyScales:C.scaleList.length,dropEdges:P.length-1,chargeScaleCap:C.K,explicitAllArcs:C.allArcs,earliestArcs:T.physicalArcs,q})
}
return {stats,banks}
}
console.log(JSON.stringify(main(),null,2));