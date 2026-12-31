function main(){
const abs=a=>a<0n?-a:a,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a},R=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}let g=gcd(a,b);return[a/g,b/g]},ad=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),su=(a,b)=>R(a[0]*b[1]-b[0]*a[1],a[1]*b[1]),mu=(a,b)=>R(a[0]*b[0],a[1]*b[1]),dv=(a,b)=>R(a[0]*b[1],a[1]*b[0]),cmp=(a,b)=>a<b?-1:a>b?1:0,rc=(a,b)=>cmp(a[0]*b[1],b[0]*a[1]),
 dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n),sub=(a,b)=>a.map((x,i)=>x-b[i]),norm=a=>dot(a,a),rdot=(a,b)=>a.reduce((s,x,i)=>ad(s,mu(x,b[i])),R(0)),v=a=>a.map(BigInt),scale=j=>j>=0?R(1n<<BigInt(j)):R(1n,1n<<BigInt(-j));
function scmp(L,c,j){c=BigInt(c);let T=c*c;return j>=0?cmp(L,T<<BigInt(2*j)):cmp(L<<BigInt(-2*j),T)}
function layer(L,A){let j=0;while(scmp(L,A,j)<0)j--;while(scmp(L,A,j+1)>=0)j++;return j}
function chord(u,w,e){let b=su(R(1),dv(mu(e,e),R(2))),z=dot(u,w);return z>=0n&&z*z*b[1]*b[1]>=b[0]*b[0]*norm(u)*norm(w)}
let stats={asserts:0,banks:0,sites:0,levels:0,netNodes:0,netDistances:0,ancestorChecks:0,portalCandidates:0,directionTests:0,directions:0,portalChoices:0,earliestAssignments:0,pairTransfers:0,physicalArcs:0,queryControls:0,queryRows:0,badQueries:0,badNeighborComparisons:0,allQueryRows:0,apolloniusBalls:0,activeSets:0,projectionChecks:0,ballControls:0,inducedControls:0,longCross:0,longOutgoing:0,longIncoming:0,sharedLongTargets:0,shortCross:0,cutChecks:0,radialEvents:0,impliedIntervalBounds:0,ancestorLongChecks:0,multiLongScaleBalls:0,sharedOutgoingPortalUses:0,maxSimultaneousLongScales:0,balancedSampleCuts:0,closureRegions:0,closurePriorBoundary:0,closureBoundaryChecks:0,closureAncestralDepthGroups:0,closureInboundPairChecks:0,closureOutChargeChecks:0,closureInChargeChecks:0,closureArcs:0,closureQueryRows:0,closureStrictMoves:0,closureGoodSinks:0,closureTieStates:0,dirRegions:0,dirPriorCross:0,dirBoundaryChecks:0,dirPointers:0,dirTargetMembers:0,dirArcs:0,dirRowEquivalences:0,dirOutPointers:0,dirQueryRows:0,dirMinChecks:0,dirStrictMoves:0,dirGoodSinks:0,dirTieStates:0,queryUniqueSetLookups:0,querySharedMinReuse:0,sampleBanks:0,sampleQueryCells:0,sampleRangeMasks:0,sampleStrictReports:0,sampleLiftChecks:0,sampleRows:0};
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
 return{P,L2,alpha,A,low,high,J,N,anc,Port,Z,rows,assign,dist,d,pairCount,physicalArcs}
}
function solve(G,b){
 let n=G.length,M=G.map((r,i)=>[...r,b[i]]);
 for(let i=0;i<n;i++){
   let k=i;while(k<n&&!M[k][i][0])k++;if(k===n)return null;[M[i],M[k]]=[M[k],M[i]];
   let a=M[i][i];M[i]=M[i].map(x=>dv(x,a));
   for(let j=0;j<n;j++)if(j!==i&&M[j][i][0]){let c=M[j][i];M[j]=M[j].map((x,k)=>su(x,mu(c,M[i][k])))}
 }
 return M.map(r=>r[n])
}
function universal(T){
 let {P,rows,alpha,d}=T,n=P.length;
 for(let x=0;x<n;x++){
  stats.allQueryRows++;
  let U=P.map(p=>sub(p,P[x])),S=rows[x],V=U.map(u=>u.map(a=>R(a))),h=U.map(u=>R(norm(u),2n)),sets=[[]];
  function gen(a,i){if(a.length===d)return;for(let k=i;k<S.length;k++){let b=[...a,S[k]];sets.push(b);gen(b,k+1)}}gen([],0);
  for(let p=0;p<n;p++)if(p!==x){
   stats.apolloniusBalls++;
   let c=V[p].map(a=>dv(a,alpha)),r2=mu(R(norm(U[p])),dv(su(R(1),alpha),mu(alpha,alpha))),best=null;
   for(let A of sets){
    stats.activeSets++;let z=c;
    if(A.length){let G=A.map(i=>A.map(j=>R(dot(U[i],U[j])))),b=A.map(i=>su(rdot(V[i],c),h[i])),l=solve(G,b);if(l===null)continue;
      z=c.map((a,k)=>A.reduce((s,i,j)=>su(s,mu(l[j],V[i][k])),a))
    }
    stats.projectionChecks++;
    if(S.some(i=>rc(rdot(V[i],z),h[i])>0))continue;let e=z.map((a,i)=>su(a,c[i])),q=rdot(e,e);if(best===null||rc(q,best)<0)best=q
   }
   ass(best!==null&&rc(best,r2)>=0,"independent all-query bad sink")
  }
 }
}
let seed=716153,rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed};
function queries(T){
 let {P,L2,rows,d}=T,Q=P.map(p=>[p,1n]);for(let k=0;k<35;k++){
   let a=P[rand()%P.length],b=P[rand()%P.length];
   Q.push([a.map((x,i)=>x+b[i]),2n],[a.map((x,i)=>3n*x+b[i]),4n],[a.map(x=>x+BigInt(rand()%37-18)),1n],[b.map(x=>100000n*x+BigInt(rand()%23)),1n])
 }
 let bad=0;
 for(let [q,D] of Q){stats.queryControls++;let G=P.map(p=>norm(q.map((x,i)=>x-D*p[i]))),r=G.reduce((a,b)=>a<b?a:b);
  for(let x=0;x<P.length;x++){stats.queryRows++;if(G[x]*L2[1]<=r*L2[0])continue;bad++;stats.badQueries++;
   let ok=false;for(let y of rows[x]){stats.badNeighborComparisons++;if(G[y]<G[x])ok=true}ass(ok,"sample actual bad sink")
  }
 }
 return{queries:Q.length,bad}
}
function portalMeta(T,x,j){let k=j-T.low;return k<0?x:k>=T.J.length?T.anc.at(-1)[x]:T.anc[k][x]}
function netAt(T,j){let k=j-T.low;return k<0?T.P.map((_,i)=>i):k>=T.J.length?T.N.at(-1):T.N[k]}
function exactRad2(P,c,den){return P.map(p=>R(norm(p.map((x,i)=>den*x-c[i])),den*den))}
function ballControls(T){
 let {P,rows,assign,A,d}=T,n=P.length,M=2n*A+6n,local={balls:0,maxLongTargets:0,maxShortTargets:0,maxDistinctExitCenters:0,induced:0,intervals:0,maxLongScales:0,sharedPortalUses:0,multiLongScaleBalls:0};
 let raw=[];
 for(let k=0;k<18;k++){
   let x=rand()%n,y=rand()%n,c=P[x].map((a,i)=>a+P[y][i]),den=2n,L=T.dist[x][y]||1n,j=layer(L,1n),J=j+Number(rand()%5)-2;
   raw.push({c,den,j0:J});if(k%3===0)raw.push({c:P[x],den:1n,j0:J})
 }
 let assignments=T.assign.flatMap((r,x)=>[...r.values()].map(e=>({...e,x}))).sort((a,b)=>a.j-b.j);
 for(let e of assignments.filter((_,i)=>i%Math.max(1,Math.floor(assignments.length/9))===0)){raw.push({c:P[e.x],den:1n,j0:e.j-2,all:true},{c:P[e.y],den:1n,j0:e.j-2,all:true})}
 raw.push({c:P[0],den:1n,j0:5,all:true},{c:P[0],den:1n,j0:7,all:true});
 for(let {c,den,j0,all} of raw){
   let Rad=exactRad2(P,c,den),R0=scale(j0),U=P.map((_,i)=>i).filter(i=>all||rand()%5!==0),US=new Set(U),Q=Array.from({length:n},()=>[]),balls=[R0,mu(R0,R(3,2)),mu(R0,R(2))];
   stats.inducedControls++;local.induced++;
   // Aggregate actual scale-target crossing radius intervals on each induced subset, over ALL sources.
   let groups=new Map;
   for(let x of U)for(let e of assign[x].values())if(US.has(e.y)&&e.j<j0){
     let key=e.j+":"+e.y;if(!groups.has(key))groups.set(key,{j:e.j,y:e.y,lo:Rad[e.y],hi:Rad[e.y]});
     let a=groups.get(key);if(rc(Rad[x],a.lo)<0)a.lo=Rad[x];if(rc(Rad[x],a.hi)>0)a.hi=Rad[x]
   }
   for(let a of groups.values()){
    let lo=rc(a.lo,mu(R0,R0))<0?mu(R0,R0):a.lo,rr=mu(R(4),mu(R0,R0)),hi=rc(a.hi,rr)>0?rr:a.hi;
    if(rc(lo,hi)>=0)continue;stats.radialEvents++;local.intervals++;
    let w=mu(R(2n*M),scale(a.j)),w2=mu(w,w),v=su(ad(hi,lo),w2);
    ass(v[0]<=0n||rc(mu(v,v),mu(R(4),mu(hi,lo)))<=0,"crossing interval too wide");
    let t=ad(mu(R(2),R0),mu(R(M),scale(a.j)));ass(rc(Rad[a.y],mu(t,t))<=0,"short target outside cover");stats.impliedIntervalBounds++
   }
   for(let t of balls){
    stats.ballControls++;local.balls++;let t2=mu(t,t),inside=i=>rc(Rad[i],t2)<=0,long=new Set,short=new Set,H=new Set,exit=new Map,centers=new Set,longLayers=new Set;
    for(let x of U)for(let e of assign[x].values())if(US.has(e.y)&&inside(x)!==inside(e.y)){
     H.add(e.y);
     if(e.j>=j0){stats.longCross++;long.add(e.y);longLayers.add(e.j);
      if(inside(e.y)){stats.longIncoming++;ass(netAt(T,j0).includes(e.y),"incoming target not coarse net")}
      else{stats.longOutgoing++;let c0=portalMeta(T,x,j0),key=c0+":"+e.z;centers.add(c0);
       if(exit.has(key)){stats.sharedOutgoingPortalUses++;local.sharedPortalUses++;ass(exit.get(key)===e.y,"nonshared long target across scales")}else exit.set(key,e.y);
       let kk=Math.max(0,j0-T.low),found=null;for(let k=kk;k<T.J.length;k++){let row=T.Port[k].get(T.anc[k][x]);if(row.has(e.z)){found={k,y:row.get(e.z)};break}}
       ass(found!==null&&found.k===e.k&&found.y===e.y,"long portal not first above coarse level");stats.ancestorLongChecks++
      }
     }else{stats.shortCross++;short.add(e.y)}
    }
    // Actual distinct coarse centers are separated, and their distance to center is <= t+2*2^j0.
    let C=[...centers],rad=ad(t,mu(R(2),scale(j0)));
    for(let i=0;i<C.length;i++){ass(rc(Rad[C[i]],mu(rad,rad))<=0,"outgoing center too far");for(let j=i+1;j<C.length;j++)ass(scmp(T.dist[C[i]][C[j]],1n,j0)>0,"coarse centers not separated")}
    let inc=[...long].filter(y=>inside(y));ass(long.size<=exit.size+inc.length,"long target accounting");
    stats.sharedLongTargets+=long.size;local.maxLongScales=Math.max(local.maxLongScales,longLayers.size);stats.maxSimultaneousLongScales=Math.max(stats.maxSimultaneousLongScales,longLayers.size);if(longLayers.size>=2){stats.multiLongScaleBalls++;local.multiLongScaleBalls++};let insideN=U.filter(inside).length;if(U.length>=4&&3*insideN>=U.length&&3*(U.length-insideN)>=U.length)stats.balancedSampleCuts++;
    for(let x of U)if(!H.has(x))for(let y of rows[x])if(US.has(y)&&!H.has(y)){stats.cutChecks++;ass(inside(x)===inside(y),"remaining cross edge")}
    local.maxLongTargets=Math.max(local.maxLongTargets,long.size);local.maxShortTargets=Math.max(local.maxShortTargets,short.size);local.maxDistinctExitCenters=Math.max(local.maxDistinctExitCenters,centers.size)
   }
 }
 return local
}
function closure(T){
 let {P,rows,d,L2,dist}=T,n=P.length,base=rows.map(r=>new Set(r)),H=Array.from({length:n},()=>new Set);
 for(let x=0;x<n;x++)for(let y of rows[x]){H[x].add(y);H[y].add(x)}
 function comps(V){let U=new Set(V),C=[];while(U.size){let x=U.values().next().value;U.delete(x);let V0=[x];for(let i=0;i<V0.length;i++)for(let y of H[V0[i]])if(U.delete(y))V0.push(y);C.push(V0)}return C}
 ass(comps(P.map((_,i)=>i)).length===1,"portal graph disconnected");
 function choose(V){
   let m=V.length,lim=Math.floor(3*m/4),best=null,Cbest=null,US=new Set(V);
   function test(S){S=[...new Set(S)];if(!S.length||(best&&S.length>=best.length))return;let Q=new Set(S),C=comps(V.filter(x=>!Q.has(x)));if(C.every(a=>a.length<=lim)){best=S;Cbest=C}}
   for(let x of V)test([x]);
   for(let c of V){
     let A=V.slice().sort((i,j)=>cmp(dist[c][i],dist[c][j]));
     for(let cut of [Math.floor(m/4),Math.floor(m/2),Math.ceil(3*m/4)])if(cut>=1&&cut<m&&dist[c][A[cut-1]]<dist[c][A[cut]]){
       let inside=new Set(A.slice(0,cut)),S=new Set;for(let x of V)for(let y of base[x])if(US.has(y)&&inside.has(x)!==inside.has(y))S.add(y);test([...S])
     }
   }
   if(!best)test(V);return{S:best,C:Cbest}
 }
 let Rg=[],home=new Int32Array(n).fill(-1),dep=new Int32Array(n),G=Array.from({length:n},()=>new Set);
 const Csep=16n;
 function go(V,parent,depth){
   let {S,C}=choose(V),id=Rg.length,T0=new Set(V),B=[...new Set(V.flatMap(x=>[...H[x]].filter(y=>!T0.has(y))))],J=[...S,...B],m=BigInt(V.length),ss=BigInt(S.length);
   ass(ss**BigInt(d)<=Csep**BigInt(d)*m**BigInt(d-1),"finite separator bound");
   ass(C.every(r=>4*r.length<=3*V.length),"finite balance");
   for(let v of B){let p=parent;while(p>=0&&p!==home[v])p=Rg[p].parent;ass(p>=0,"nonancestor boundary")}
   let r={id,parent,V,T0,S,B,depth};Rg.push(r);stats.closureRegions++;
   for(let a=0;a<B.length;a++)for(let b=a+1;b<B.length;b++){stats.closurePriorBoundary++;ass(G[B[a]].has(B[b]),"unpaid old boundary")}
   for(let x of J)for(let y of J)if(x!==y)G[x].add(y);
   for(let x of S){home[x]=id;dep[x]=depth}
   for(let v of C)go(v,id,depth+1)
 }
 go(P.map((_,i)=>i),-1,0);
 let Bdeg=BigInt(Math.max(...rows.map(r=>r.length))),depth=Math.max(...dep),budget=0;
 for(let r of Rg){budget+=r.S.length*(r.S.length-1)+2*r.S.length*r.B.length;let Bset=new Set(r.B);
   for(let x of r.V)for(let y of G[x]){stats.closureBoundaryChecks++;if(!r.T0.has(y))ass(Bset.has(y),"closure boundary escape")}
   for(let x of r.S)for(let y of G[x])if(dep[y]>dep[x])ass(Rg[home[y]].B.includes(x),"closure deeper missing boundary")
 }
 let arcs=G.reduce((s,r)=>s+r.size,0);ass(arcs<=budget,"closure arc charge failed");stats.closureArcs+=arcs;
 for(let u of Rg){
   let U=new Set(u.S),groups=new Map,outCharge=0n,inCharge=0n,su0=BigInt(u.S.length),m0=BigInt(u.V.length);
   for(let r of Rg)if(r.id!==u.id&&r.V.every(x=>u.T0.has(x))){
     let bo=0,bi=0,b=0;for(let y of u.S){let out=[...base[y]].some(x=>r.T0.has(x)),inc=r.V.some(x=>base[x].has(y));if(out)bo++;if(inc)bi++;if(out||inc)b++}
     ass(b===r.B.filter(y=>U.has(y)).length,"directed boundary classification");
     ass(BigInt(bi)<=su0&&BigInt(bi)<=Bdeg*BigInt(r.V.length),"incoming bound");stats.closureInboundPairChecks++;
     let h=r.depth-u.depth;groups.set(h,(groups.get(h)||0)+bo);outCharge+=BigInt(r.S.length*bo);inCharge+=BigInt(r.S.length*bi)
   }
   for(let k of groups.values()){stats.closureAncestralDepthGroups++;ass(BigInt(k)<=Bdeg*su0,"outgoing per-depth bound")}
   let a=8n*Csep*Bdeg*su0,c=4n*BigInt(d+2)*Csep*Bdeg*m0;
   stats.closureOutChargeChecks++;ass(outCharge**BigInt(d)<=a**BigInt(d)*m0**BigInt(d-1),"out charge inequality");
   stats.closureInChargeChecks++;ass(inCharge**BigInt(d)<=c**BigInt(d)*su0**BigInt(d-1),"in charge inequality")
 }
 let Q=P.map(p=>[p,1n]);for(let k=0;k<30;k++){let u=P[rand()%n],v=P[rand()%n];Q.push([u.map((a,i)=>a+v[i]),2n]);Q.push([u.map(a=>a+BigInt(rand()%51-25)),1n])}
 let maxH=0,localTies=0;
 for(let [q,den] of Q){
   let D=P.map(p=>norm(q.map((x,i)=>x-den*p[i]))),order=P.map((_,i)=>i).sort((a,b)=>cmp(D[a],D[b])),r=D[order[0]],H0=new Int32Array(n),S=Array.from({length:n},()=>[]);
   for(let x of order){stats.closureQueryRows++;let best=D[x],J=[];for(let y of G[x]){if(D[y]<best){best=D[y];J=[y]}else if(D[y]===best&&best<D[x])J.push(y)}S[x]=J;if(!J.length){stats.closureGoodSinks++;ass(D[x]*L2[1]<=r*L2[0],"closure bad sink");continue}
      if(J.length>1){localTies++;stats.closureTieStates++}let h=0;for(let y of J){stats.closureStrictMoves++;if(dep[y]>=dep[x])for(let z of S[y])ass(dep[z]>dep[y],"closure phase violation");h=Math.max(h,H0[y]+1)}H0[x]=h;ass(h<=2*depth+1,"closure path too long");maxH=Math.max(maxH,h)
   }
 }
 // Directed target-set closure with an independently regenerated pointer factorization.
 let GD=Array.from({length:n},()=>new Set),ptr=Array.from({length:n},()=>new Set),sets=[],Dreg=[];
 for(let r of Rg){
   let BI=r.B.filter(y=>[...base[y]].some(x=>r.T0.has(x))),BO=r.B.filter(y=>r.V.some(x=>base[x].has(y))),T0=[...r.S,...BO],S0=[...r.S,...BI];Dreg.push({BI,BO,T0,S0});sets.push(T0);stats.dirRegions++;stats.dirTargetMembers+=T0.length;
   for(let x of BI)for(let y of BO)if(x!==y){stats.dirPriorCross++;ass(GD[x].has(y),"unpaid incoming-outgoing ancestor arc")}
   for(let x of S0){ptr[x].add(r.id);for(let y of T0)if(x!==y)GD[x].add(y)}
 }
 let ptr2=Array.from({length:n},(_,x)=>new Set([home[x]])),hopsMax=0;
 for(let x=0;x<n;x++){
   for(let y of base[x]){
     ass(GD[x].has(y),"original directed arc lost");
     if(dep[y]>dep[x]){
       let z=home[y];while(z>=0&&z!==home[x]){ptr2[x].add(z);z=Rg[z].parent}
       ass(z===home[x],"later original target not descendant")
     }else if(dep[y]===dep[x])ass(home[x]===home[y],"equal original depth incomparable")
   }
   stats.dirPointers+=ptr[x].size;stats.dirOutPointers+=ptr2[x].size;ass(ptr[x].size===ptr2[x].size&&[...ptr[x]].every(r=>ptr2[x].has(r)),"shared pointers not equal");
   ass(ptr[x].size<=1+rows[x].length*depth,"row pointer budget");
   let U=new Set([...ptr2[x]].flatMap(r=>sets[r]).filter(y=>y!==x));ass(U.size===GD[x].size&&[...U].every(y=>GD[x].has(y)),"implicit row not exact");
   stats.dirRowEquivalences++;stats.dirArcs+=GD[x].size;
   for(let y of GD[x])if(dep[y]>=dep[x]){let r=home[y];if(dep[y]===dep[x])ass(r===home[x],"same depth different home");else ass(Dreg[r].BI.includes(x),"deeper target source not incoming boundary");for(let z of sets[r])if(z!==x)ass(GD[x].has(z),"target set unavailable")}
 }
 let mem=sets.reduce((s,r)=>s+r.length,0),ptc=ptr.reduce((s,r)=>s+r.size,0),old=rows.reduce((s,r)=>s+r.length,0);
 ass(mem<=n+old*depth&&ptc<=n+old*depth,"total shared storage bound");
 for(let r of Rg){let O=new Set(Dreg[r.id].BO);for(let x of r.V)for(let y of GD[x])if(!r.T0.has(y)){stats.dirBoundaryChecks++;ass(O.has(y),"directed closure escape")}}
 let dirMaxH=0,dirSetCalls=0,dirReuse=0;
 for(let [q,den] of Q){
   let D=P.map(p=>norm(q.map((x,i)=>x-den*p[i]))),order=P.map((_,i)=>i).sort((a,b)=>cmp(D[a],D[b])),r=D[order[0]],L=new Int32Array(n),S=Array.from({length:n},()=>[]),Min=sets.map(U=>U.reduce((a,b)=>D[a]<=D[b]?a:b));
   // Verify exact scores computed from shared target sets versus each explicit row.
   for(let x of order){stats.dirQueryRows++;let best=D[x],J=[];for(let y of GD[x]){if(D[y]<best){best=D[y];J=[y]}else if(D[y]===best&&best<D[x])J.push(y)}S[x]=J;
     let k=x;for(let a of ptr2[x]){if(D[Min[a]]<D[k])k=Min[a]}stats.dirMinChecks++;ass(D[k]===best,"shared region minima mismatch");
     if(!J.length){stats.dirGoodSinks++;ass(D[x]*L2[1]<=r*L2[0],"directed closure bad sink");continue}
     if(J.length>1)stats.dirTieStates++;
     let h=0;for(let y of J){stats.dirStrictMoves++;if(dep[y]>=dep[x])for(let z of S[y])ass(dep[z]>dep[y],"directed phase");h=Math.max(h,L[y]+1)}L[x]=h;ass(h<=2*depth+1,"directed hop budget");dirMaxH=Math.max(dirMaxH,h)
   }
   // One actual compressed path from each start; cache region minima only for that route.
   for(let start=0;start<n;start++){
     let seen=new Set,x=start;
     while(true){let y=x;for(let r0 of ptr2[x]){if(seen.has(r0)){stats.querySharedMinReuse++;dirReuse++}else{seen.add(r0);stats.queryUniqueSetLookups++;dirSetCalls++}if(D[Min[r0]]<D[y])y=Min[r0]}if(y===x)break;ass(S[x].includes(y),"implicit chosen label not explicit best");x=y}
     ass(seen.size<=(2*depth+2)*(1+Number(Bdeg)*depth),"shared lookup count")
   }
 }
 return{arcs,budget,regions:Rg.length,depth,maxH,localTies,queries:Q.length,dirArcs:GD.reduce((s,r)=>s+r.size,0),mem,ptc,dirMaxH,dirSetCalls,dirReuse}
}
function randStock(n,d,spread){let P=[];while(P.length<n){let a=Array.from({length:d},()=>BigInt(rand()%101-50));if(spread){let k=rand()%20;a=a.map(x=>x*2n**BigInt(k))}if(!P.some(p=>p.every((x,i)=>x===a[i])))P.push(a)}return P}
let raw=[
 ["line2",[[0,0],[1,0],[3,0],[16,0],[-1,0],[100000,0],[-100000,0]].map(v),R(121,100),true],
 ["grid2",Array.from({length:9},(_,i)=>[BigInt(i%3),BigInt(Math.floor(i/3))]),R(4),true],
 ["random2",randStock(12,2,false),R(9,8),true],
 ["spread2",randStock(16,2,true),R(1000001,1000000),false],
 ["random3",randStock(8,3,false),R(4),true],
 ["spread3",randStock(18,3,true),R(121,100),false],
 ["spread4",randStock(17,4,true),R(9,8),false],
 ["spread5",randStock(20,5,true),R(2),false],
 ["sharedMultiscale4",[...Array.from({length:24},(_,i)=>[BigInt(i),0n,0n,0n]),[0n,2n**24n,0n,0n],[0n,-(2n**32n),0n,0n],[0n,0n,2n**40n,0n],[0n,0n,-(2n**48n),0n],[0n,0n,0n,2n**56n],[0n,0n,0n,-(2n**64n)]],R(4),false],
 ["microcluster3",[[0,0,0],[1,0,0],[0,1,0],[0,0,1],[10000,0,0],[9999,1,0],[10001,0,1],[200000,0,0],[-300000,0,0],[0,400000,0]].map(v),R(2),false]
];
let banks=[];
for(let [name,P,L2,all] of raw){
 let T=build(P,L2);if(all)universal(T);
 let q=queries(T),b=ballControls(T),g=closure(T);
 stats.banks++;stats.sites+=P.length;
 banks.push({name,n:P.length,d:T.d,L2:L2.map(String),A:String(T.A),all,low:T.low,high:T.high,netSizes:T.N.map(r=>r.length),directions:T.Z.length,arcs:T.physicalArcs,maxDegree:Math.max(...T.rows.map(r=>r.length)),pairTransfers:T.pairCount,q,b,g})
}
function sampleControls(){
function uniq(A){let M=new Map;for(let a of A)M.set(a.join("/"),a);return [...M.values()].sort(rc)}
function slices(A){let C=uniq(A);if(!C.length)return[R(0n)];let Q=[su(C[0],R(1n))];for(let i=0;i<C.length;i++){Q.push(C[i]);if(i+1<C.length)Q.push(dv(ad(C[i],C[i+1]),R(2n)))}Q.push(ad(C.at(-1),R(1n)));return Q}
function allQ(P){
 let L=new Map;for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++){let u=sub(P[j],P[i]),a=2n*u[0],b=2n*u[1],c=norm(P[j])-norm(P[i]),g=gcd(gcd(a,b),c);[a,b,c]=[a/g,b/g,c/g];if(a<0n||(a===0n&&b<0n))[a,b,c]=[-a,-b,-c];L.set([a,b,c].join(","),[a,b,c])}
 let ls=[...L.values()],xs=[];for(let [i,[a,b,c]] of ls.entries()){if(!b)xs.push(R(c,a));for(let [u,v,w] of ls.slice(i+1)){let D=a*v-b*u;if(D)xs.push(R(c*v-b*w,D))}}
 let Q=[];for(let x of slices(xs)){let ys=[];for(let[a,b,c]of ls)if(b)ys.push(R(c*x[1]-a*x[0],b*x[1]));for(let y of slices(ys))Q.push([[x[0]*y[1],y[0]*x[1]],x[1]*y[1]])}return Q
}
let raw=[
 ["grid3",Array.from({length:9},(_,i)=>[BigInt(i%3),BigInt(Math.floor(i/3))])],
 ["random8",randStock(8,2,false)],
 ["line12",Array.from({length:12},(_,i)=>[BigInt(i*i),0n])],
 ["wheel9",[[0,0],[65,0],[39,52],[0,65],[-39,52],[-65,0],[-39,-52],[0,-65],[39,-52]].map(v)]
],out=[];
for(let [name,P] of raw){
 let Q=allQ(P),k=P.length,t=Math.ceil(Math.sqrt(k)),Masks=new Set,states=[];
 for(let [q,D] of Q){
   let S=P.map(p=>norm(q.map((x,i)=>x-D*p[i]))),order=P.map((_,i)=>i).sort((i,j)=>cmp(S[i],S[j])),cap=S[order[t-1]],mask=0;for(let i of order)if(S[i]<=cap)mask|=1<<i;
   // A strict ball's first achievable prefix with >=t labels is this complete tie class.
   Masks.add(mask);states.push(S);for(let i=0;i<k;i++){let lift=D*D*norm(P[i])-2n*D*dot(q,P[i]);ass(lift===S[i]-norm(q),"paraboloid score mismatch");stats.sampleLiftChecks++}
 }
 let sample=null;for(let s=1;s<=k&&!sample;s++){function rec(A,i,M){if(sample)return;if(A.length===s){if([...Masks].every(x=>(x&M)!==0))sample=A;return}for(let j=i;j<=k-(s-A.length);j++)rec([...A,j],j+1,M|(1<<j))}rec([],0,0)}
 ass(!!sample,"missing hit sample");let maxReport=0;
 for(let D of states){let best=sample.reduce((a,b)=>D[a]<=D[b]?a:b),R=D.map((_,i)=>i).filter(i=>D[i]<D[best]);ass(R.length<t,"hitting sample leaves heavy strict ball");
   let ans=[best,...R].reduce((a,b)=>D[a]<=D[b]?a:b);ass(D.every(x=>x>=D[ans]),"strict report min wrong");maxReport=Math.max(maxReport,R.length);stats.sampleStrictReports+=R.length;stats.sampleRows++
 }
 stats.sampleBanks++;stats.sampleQueryCells+=Q.length;stats.sampleRangeMasks+=Masks.size;
 out.push({name,k,t,sample,queries:Q.length,masks:Masks.size,maxReport})
}
return out
}
return{stats,banks,samples:sampleControls()}
}
console.log(JSON.stringify(main(),null,2));