function main(){
const abs=a=>a<0n?-a:a,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a},R=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}let g=gcd(a,b);return[a/g,b/g]},ad=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),su=(a,b)=>R(a[0]*b[1]-b[0]*a[1],a[1]*b[1]),mu=(a,b)=>R(a[0]*b[0],a[1]*b[1]),dv=(a,b)=>R(a[0]*b[1],a[1]*b[0]),cmp=(a,b)=>a<b?-1:a>b?1:0,rc=(a,b)=>cmp(a[0]*b[1],b[0]*a[1]),
 dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n),sub=(a,b)=>a.map((x,i)=>x-b[i]),norm=a=>dot(a,a),v=a=>a.map(BigInt),scale=j=>j>=0?R(1n<<BigInt(j)):R(1n,1n<<BigInt(-j));
function scmp(L,c,j){c=BigInt(c);let T=c*c;return j>=0?cmp(L,T<<BigInt(2*j)):cmp(L<<BigInt(-2*j),T)}
function layer(L,A){let j=0;while(scmp(L,A,j)<0)j--;while(scmp(L,A,j+1)>=0)j++;return j}
let stats={asserts:0,banks:0,sites:0,levels:0,netNodes:0,netChecks:0,dropEdges:0,weightChecks:0,clusterMassChecks:0,doublingChains:0,ancestorChecks:0,ancestorJumps:0,portalRecords:0,portalNodes:0,nonemptyScales:0,chargedPairs:0,chargedScales:0,explicitArcs:0,pairCandidateChecks:0,queryControls:0,queryRows:0,bandBisections:0,bandMatches:0,scaleLookups:0,probes:0,badRows:0,approxCandidates:0,qualifyingBadChoices:0,badToBad:0,scaleDecreases:0,ancestorChanges:0,smallRChecks:0,strongExcessChecks:0,goodStops:0,maxBadH:0,chainChargeTransitions:0,ancestorContradictionChecks:0,directGenerationChecks:0,directScaleChecks:0,directRowEquivalence:0,directRoutes:0,directRouteMoves:0,directQueryProbes:0,directNonInitialRows:0,directGoodHorizon:0};
const ass=(p,m)=>{stats.asserts++;if(!p)throw Error(m)};
function build(P,L2){
 let n=P.length,d=P[0].length,alpha=su(R(1),dv(R(1),L2)),A=(64n*alpha[1]+alpha[0]-1n)/alpha[0],low=1e9,high=-1e9,dist=P.map(p=>P.map(q=>norm(sub(p,q))));
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){ass(dist[i][j]>0n,"duplicate");low=Math.min(low,layer(dist[i][j],A)-2);high=Math.max(high,layer(dist[i][j],1n)+1)}
 let J=[];for(let j=low;j<=high;j++)J.push(j);
 let labels=P.map((_,i)=>i),N=[labels.slice()],anc=[labels.slice()],W=[new Map(labels.map(i=>[i,1]))],parent=new Int32Array(n).fill(-1),drop=Array(n).fill(high+1),chargeMass=new Int32Array(n),receMass=new Int32Array(n);
 for(let k=1;k<J.length;k++){
   let j=J[k],prev=N[k-1],old=W[k-1],sorted=prev.slice().sort((a,b)=>old.get(b)-old.get(a)||a-b),cur=[],mp=new Map;
   for(let x of sorted){
     let u=null;for(let y of cur){stats.netChecks++;if(scmp(dist[x][y],1n,j)<=0){u=y;break}}
     if(u===null){cur.push(x);mp.set(x,x)}
     else{mp.set(x,u);ass(old.get(u)>=old.get(x),"parent smaller weight");ass(parent[x]===-1,"double drop");parent[x]=u;drop[x]=j;chargeMass[x]=old.get(x);stats.dropEdges++;stats.weightChecks++}
   }
   let w=new Map(cur.map(x=>[x,0]));for(let x of prev){let y=mp.get(x);w.set(y,w.get(y)+old.get(x))}
   for(let x of prev)if(mp.get(x)!==x){let y=mp.get(x);receMass[x]=w.get(y);ass(receMass[x]>=2*chargeMass[x],"not double mass")}
   N.push(cur);W.push(w);anc.push(anc[k-1].map(x=>mp.get(x)))
 }
 let root=N.at(-1)[0];ass(N.at(-1).length===1,"not singleton");
 for(let k=0;k<J.length;k++){
   let actual=new Map;for(let x of anc[k])actual.set(x,(actual.get(x)||0)+1);
   for(let x of N[k]){stats.clusterMassChecks++;ass(actual.get(x)===W[k].get(x),"cluster mass wrong")}
   for(let a=0;a<N[k].length;a++)for(let b=a+1;b<N[k].length;b++)ass(scmp(dist[N[k][a]][N[k][b]],1n,J[k])>0,"net not separated");
   stats.levels++;stats.netNodes+=N[k].length;
 }
 let maxChain=0,chain=[];
 for(let x=0;x<n;x++){
   let u=x,M=1,h=0,C=[x];while(parent[u]>=0){ass(drop[parent[u]]>drop[u],"drop level order");ass(chargeMass[u]>=M,"mass not monotone");M=receMass[u];ass(M>=2*chargeMass[u],"chain did not double");u=parent[u];C.push(u);h++}
   ass(u===root&&h<=Math.floor(Math.log2(n)),"chain bound");maxChain=Math.max(maxChain,h);chain.push(C);stats.doublingChains++;
 }
 function ancestor(x,j){while(parent[x]>=0&&drop[x]<=j){stats.ancestorJumps++;x=parent[x]}return x}
 for(let x=0;x<n;x++)for(let k=0;k<J.length;k++){stats.ancestorChecks++;ass(ancestor(x,J[k])===anc[k][x],"compressed chain differs");ass(scmp(dist[x][anc[k][x]],2n,J[k])<0,"ancestor too far")}
 let K=0,M=2n*A+4n;while((1n<<BigInt(K))<M)K++;
 let Cands=[],scaleList=[],records=0,nodes=0,charges=Array.from({length:n},()=>new Map),allRows=Array.from({length:n},()=>new Set);
 for(let k=0;k<J.length;k++){
   let j=J[k],R0=new Map,any=false;
   for(let c of N[k]){let U=[];for(let b of N[k])if(c!==b&&scmp(dist[c][b],A-4n,j)>=0&&scmp(dist[c][b],2n*A+4n,j)<=0){U.push(b);records++;let u=drop[c]<=drop[b]?c:b;ass(u!==root&&drop[u]>j&&drop[u]<=j+K,"charge scale");charges[u].set(j,(charges[u].get(j)||0)+1);stats.chargedPairs++}
     if(U.length){nodes++;any=true;R0.set(c,U)}
   }
   Cands.push(R0);if(any)scaleList.push(k)
 }
 let cap=2n*(2n*M+1n)**BigInt(d);for(let x=0;x<n;x++){ass(charges[x].size<=K,"charged too many levels");stats.chargedScales+=charges[x].size;for(let k of charges[x].values())ass(BigInt(k)<=cap,"charged degree cap")}
 ass(BigInt(records)<=BigInt(n*K)*cap,"total portal records");stats.portalRecords+=records;stats.portalNodes+=nodes;stats.nonemptyScales+=scaleList.length;
 for(let x=0;x<n;x++)for(let k of scaleList)for(let y of Cands[k].get(ancestor(x,J[k]))||[]){ass(y!==x,"self candidate");allRows[x].add(y)}
 let explicit=allRows.reduce((s,r)=>s+r.size,0);stats.explicitArcs+=explicit;
 for(let x=0;x<n;x++)for(let p=0;p<n;p++)if(x!==p){
   let j=layer(dist[x][p],A),k=j-low,c=ancestor(x,j),b=ancestor(p,j);
   ass(c!==b&&Cands[k].get(c)?.includes(b),"true nearest ancestor missing candidate");
   ass(scmp(dist[p][b],2n,j)<0,"ancestor distance bound");stats.pairCandidateChecks++
 }
 return{P,d,n,L2,alpha,A,low,high,J,N,anc,drop,parent,ancestor,chain,Cands,scaleList,dist,records,nodes,explicit,maxChain,K}
}
let rng=8273165,rand=()=>{rng=(Math.imul(rng,1664525)+1013904223)>>>0;return rng};
function query(T){
 let {P,n,L2,alpha,A,J,low,Cands,scaleList,dist,ancestor,maxChain}=T,fac=ad(R(1),dv(alpha,R(10))),inv=dv(R(1),L2),
 Q=P.map(p=>[p,1n]);
 for(let k=0;k<30;k++){let a=P[rand()%n],b=P[rand()%n];Q.push([a.map((x,i)=>x+b[i]),2n],[a.map((x,i)=>3n*x+b[i]),4n],[a.map(x=>x+BigInt(rand()%513-256)),1n],[b.map(x=>12345n*x+BigInt(rand()%17)),1n])}
 function within(X,D){let a=dv(X,D),b=ad(a,su(R(1),inv));return rc(mu(b,b),mu(R(4),a))<=0}
 function lowerOK(k,D){let z=mu(R(2n*A),scale(J[k])),X=mu(z,z);return rc(X,D)>=0||within(X,D)}
 function upperOK(k,D){let z=mu(R(A),scale(J[k])),X=mu(z,z);return rc(X,D)<=0||within(X,D)}
 function scales(D){
   if(!D[0])return [];
   let S=scaleList,l=0,r=S.length;while(l<r){stats.bandBisections++;let m=(l+r)>>1;if(lowerOK(S[m],D))r=m;else l=m+1}let a=l;l=0;r=S.length;
   while(l<r){stats.bandBisections++;let m=(l+r)>>1;if(upperOK(S[m],D))l=m+1;else r=m}let z=S.slice(a,l),raw=S.filter(k=>lowerOK(k,D)&&upperOK(k,D));ass(z.length===raw.length&&z.every((k,i)=>k===raw[i]),"scale binary lookup differs");stats.bandMatches++;return z
 }
 let local={queries:Q.length,bad:0,maxBadH:0,maxProbes:0,maxScan:0,badTransitions:0,witness:null,maxDirectH:0};function Ncheck(y,k){return T.N[k].includes(y)}
 for(let [q,den] of Q){
   stats.queryControls++;let D=P.map(p=>norm(q.map((x,i)=>x-den*p[i]))),r=D.reduce((a,b)=>a<b?a:b),p=D.indexOf(r),order=P.map((_,i)=>i).sort((a,b)=>cmp(D[a],D[b])),H=new Int32Array(n),bestBadNext=new Int32Array(n).fill(-1);
   for(let x of order){
     stats.queryRows++;let bad=D[x]*L2[1]>r*L2[0],G=D[x]-r,S0=scales(R(D[x],den*den)),S=new Set,Gen=new Map,Pcount=0;
     for(let k of S0){let c=ancestor(x,J[k]);stats.scaleLookups++;for(let y of Cands[k].get(c)||[]){S.add(y);if(!Gen.has(y))Gen.set(y,[]);Gen.get(y).push(k);Pcount++}}
     stats.probes+=Pcount;local.maxProbes=Math.max(local.maxProbes,Pcount);local.maxScan=Math.max(local.maxScan,S0.length);
     let M0=null;for(let y of S)if(M0===null||D[y]<M0)M0=D[y];
     if(!bad){if(M0===null||M0>=D[x])stats.goodStops++;continue}
     stats.badRows++;local.bad++;let j=layer(dist[x][p],A),k=j-low,b=ancestor(p,j);
     ass(S0.includes(k)&&S.has(b),"nearest representative not scanned");
     ass(M0!==null&&D[b]>=M0,"row min missing");
     let h=0,nb=false;
     for(let y of S)if(D[y]*fac[1]<=M0*fac[0]){
       stats.approxCandidates++;stats.qualifyingBadChoices++;ass(D[y]<D[x],"bad approximate no improvement");
       ass(4n*(D[x]-D[y])>3n*G,"not strong quantitative contraction");stats.strongExcessChecks++;
       if(D[y]*L2[1]>r*L2[0]){
         stats.badToBad++;local.badTransitions++;let j2=layer(dist[y][p],A),b2=ancestor(p,j2);
         ass(36n*r<D[x]&&16n*D[y]<D[x],"bad-to-bad small r/d fails");stats.smallRChecks++;
         ass(4n*dist[y][p]<dist[x][p]&&j2<j,"bad-to-bad scale not decreasing");stats.scaleDecreases++;
         ass(D[y]*fac[1]<=D[b]*fac[0]&&D[b2]*fac[0]<D[y]*fac[1],"direct ancestor comparison contradiction");stats.ancestorContradictionChecks++;ass(b!==b2,"nearest ancestor did not change");stats.ancestorChanges++;
         let c=T.chain[p];ass(c.indexOf(b2)<c.indexOf(b),"wrong compressed ancestor direction");stats.chainChargeTransitions++;
         for(let g of Gen.get(y)){
           stats.directGenerationChecks++;ass(Ncheck(y,g),"target not net label at generation scale");ass(scmp(dist[x][y],2n*A+6n,J[g])<=0,"target exceeds generation length");
           let J1=scales(R(D[y],den*den)),U=new Set,V=new Set;
           for(let u of J1){stats.directScaleChecks++;ass(u<=g,"later bad scan demands higher scale");ass(ancestor(y,J[u])===y,"later bad row needs ancestor");for(let z of Cands[u].get(y)||[])U.add(z);for(let z of Cands[u].get(ancestor(y,J[u]))||[])V.add(z)}
           ass(U.size===V.size&&[...U].every(z=>V.has(z)),"direct row differs");stats.directRowEquivalence++
         }
         let h2=H[y]+1;if(h2>h){h=h2;bestBadNext[x]=y}nb=true
       }else if(h<1){h=1;bestBadNext[x]=y}
     }
     ass(h>=1&&h<=T.chain[p].length,"bad path exceeds nearest chain");H[x]=h;
     if(h>local.maxBadH){local.maxBadH=h;stats.maxBadH=Math.max(stats.maxBadH,h);let a=x,P0=[a];while(bestBadNext[a]>=0){a=bestBadNext[a];P0.push(a);if(P0.length>n+1)throw Error("loop")}local.witness={q:q.map(String),den:String(den),nearest:p,path:P0}}
   }
   // Independent chosen approximate paths with only one initial ancestor search.
   for(let start=0;start<n;start++){
     let x=start,g=null,count=0;
     for(;count<1+Math.floor(Math.log2(n));count++){
       let S=new Map,J0=scales(R(D[x],den*den));if(g!==null){stats.directNonInitialRows++;J0=J0.filter(k=>k<=g)}
       for(let k of J0){let c=g===null?ancestor(x,J[k]):x;if(g!==null)ass(Ncheck(x,k),"direct label not at scale");for(let y of Cands[k].get(c)||[]){stats.directQueryProbes++;if(!S.has(y))S.set(y,k)}}
       if(!S.size)break;let S0=[...S.keys()],m=S0.reduce((u,v)=>D[u]<=D[v]?u:v),J1=S0.filter(y=>D[y]*fac[1]<=D[m]*fac[0]),y=J1.reduce((a,b)=>D[a]>=D[b]?a:b);
       if(D[y]>=D[x])break;ass(D[y]<D[x],"direct path not strict");g=S.get(y);x=y;stats.directRouteMoves++
     }
     stats.directRoutes++;stats.directGoodHorizon++;ass(D[x]*L2[1]<=r*L2[0],"direct row route failed horizon");local.maxDirectH=Math.max(local.maxDirectH,count)
   }
 }
 return local
}
function random(n,d,spread){let P=[];while(P.length<n){let a=Array.from({length:d},()=>BigInt(rand()%503-251));if(spread){let k=rand()%24;a=a.map(x=>x*2n**BigInt(k))}if(!P.some(p=>p.every((x,i)=>x===a[i])))P.push(a)}return P}
function dyadic(n,k,ratio){let P=[];for(let i=0;i<n;i++){let x=0n;for(let j=0;j<k;j++)if(i&(1<<j))x+=ratio**BigInt(j);P.push([x,0n])}return P}
let banks=[];
for(let [name,P,L2] of [
 ["grid2",Array.from({length:25},(_,i)=>[BigInt(i%5),BigInt(Math.floor(i/5))]),R(121,100)],
 ["random3",random(22,3,false),R(9,8)],
 ["spread2",random(28,2,true),R(1000001,1000000)],
 ["spread4",random(24,4,true),R(2)],
 ["spread5",random(24,5,true),R(4)],
 ["sharedLine",[...Array.from({length:24},(_,i)=>[BigInt(i),0n]),...Array.from({length:20},(_,i)=>[0n,2n**BigInt(20+8*i)])],R(4)],
 ["deepAspect",[...Array.from({length:18},(_,i)=>[BigInt(i),0n]),[0n,2n**256n],[0n,-(2n**512n)],[2n**640n,0n]],R(9,8)],
 ["cluster3",[[0,0,0],[1,0,0],[0,1,0],[0,0,1],[10000,0,0],[9999,1,0],[10001,0,1],[200000,0,0],[-300000,0,0],[0,400000,0]].map(v),R(2)],
 ["binaryClusters",dyadic(64,6,256n),R(9,8)]
]){
 let T=build(P,L2),q=query(T);stats.banks++;stats.sites+=P.length;banks.push({name,n:T.n,d:T.d,L2:T.L2.map(String),A:String(T.A),levels:T.J.length,low:T.low,high:T.high,maxChain:T.maxChain,portalRecords:T.records,portalNodes:T.nodes,nonemptyScales:T.scaleList.length,explicitArcs:T.explicit,chargeScaleCap:T.K,q})
}
return{stats,banks}
}
console.log(JSON.stringify(main(),null,2));