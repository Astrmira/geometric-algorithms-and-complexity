function main(){
const abs=a=>a<0n?-a:a,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a},R=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}let g=gcd(a,b);return[a/g,b/g]},ad=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),su=(a,b)=>R(a[0]*b[1]-b[0]*a[1],a[1]*b[1]),mu=(a,b)=>R(a[0]*b[0],a[1]*b[1]),dv=(a,b)=>R(a[0]*b[1],a[1]*b[0]),cmp=(a,b)=>a<b?-1:a>b?1:0,rc=(a,b)=>cmp(a[0]*b[1],b[0]*a[1]),
 dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n),sub=(a,b)=>a.map((x,i)=>x-b[i]),norm=a=>dot(a,a),v=a=>a.map(BigInt),scale=j=>j>=0?R(1n<<BigInt(j)):R(1n,1n<<BigInt(-j));
function scmp(L,c,j){c=BigInt(c);let T=c*c;return j>=0?cmp(L,T<<BigInt(2*j)):cmp(L<<BigInt(-2*j),T)}
function layer(L,A){let j=0;while(scmp(L,A,j)<0)j--;while(scmp(L,A,j+1)>=0)j++;return j}
let stats={asserts:0,banks:0,sites:0,levels:0,netNodes:0,netChecks:0,dropEdges:0,weightChecks:0,clusterMassChecks:0,doublingChains:0,ancestorChecks:0,ancestorJumps:0,portalRecords:0,portalNodes:0,nonemptyScales:0,chargedPairs:0,chargedScales:0,explicitArcs:0,pairCandidateChecks:0,queryControls:0,queryRows:0,bandBisections:0,bandMatches:0,scaleLookups:0,probes:0,badRows:0,approxCandidates:0,qualifyingBadChoices:0,badToBad:0,scaleDecreases:0,ancestorChanges:0,smallRChecks:0,strongExcessChecks:0,goodStops:0,maxBadH:0,chainChargeTransitions:0,ancestorContradictionChecks:0,intervalRoutes:0,intervalRows:0,currentRefines:0,currentZeroStops:0,expandedScaleChecks:0,extraScaleKeys:0,exactKeyInclusions:0,intervalConservativeChecks:0,intervalCertifiedMoves:0,intervalCertifiedStops:0,intervalEmptyStops:0,fallbackRows:0,fallbackCandidates:0,strictFail:0,factorFail:0,preciseDichotomies:0,weightedBadSteps:0,weightedBadToBad:0,weightedAncestorCharges:0,weightedGapChecks:0,widenedOnlyMoves:0,intervalGoodHorizon:0,abstractRows:0,abstractCertifiedMoves:0,abstractCertifiedStops:0,abstractFactorChecks:0,boundaryKeyControls:0,targetedWidenedOnly:0};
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

let seed=737391,rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed};
function ints(f,alpha,mode){
 let rho=dv(alpha,R(64)),es=mode===0?[R(0),dv(rho,R(2)),rho]:mode===1?[R(0),dv(rho,R(2)),dv(alpha,R(8)),dv(alpha,R(2)),R(1,2)]:[R(0),R(1,8),R(1,2),R(15,16)],a=es[rand()%es.length],b=es[rand()%es.length];
 if(f===0n&&mode!==0&&rand()%3===0)return [R(0),R(1)];
 let lo=mu(R(f),su(R(1),a)),hi=mu(R(f),ad(R(1),mode===2?mu(R(4),b):b));return [lo,hi]
}
function cert(X,S,alpha){
 let [L,U]=X,fac=ad(R(1),dv(alpha,R(10))),beta=dv(alpha,R(2));
 if(!S.length)return{stop:true,v:-1,strict:true,factor:true};
 let mL=S.reduce((a,b)=>rc(a[0],b[0])<=0?a:b)[0],v=0;for(let i=1;i<S.length;i++)if(rc(S[i][1],S[v][1])<0)v=i;
 let strict=rc(S[v][1],L)<0,factor=rc(S[v][1],mu(fac,mL))<=0;
 let stop=rc(su(U,mL),mu(beta,L))<=0;
 return{stop,v,strict,factor};
}
function abstract(){
 for(let alpha of [R(1,2),R(3,4),R(1,100),R(1,1000000),R(99,100)])for(let z=0;z<2000;z++){
  let f=BigInt(rand()%40001),F=Array.from({length:1+rand()%9},()=>BigInt(rand()%50001)),X=ints(f,alpha,0),S=F.map(x=>ints(x,alpha,0)),C=cert(X,S,alpha),min=F.reduce((a,b)=>a<b?a:b),fac=ad(R(1),dv(alpha,R(10))),beta=dv(alpha,R(2));stats.abstractRows++;
  ass(C.factor,"precision fail approximate");stats.abstractFactorChecks++;
  ass(C.stop||C.strict,"precision dichotomy fails");
  if(C.stop){stats.abstractCertifiedStops++;ass(rc(R(f-min),mu(beta,R(f)))<=0,"false abstract stop")}
  else{stats.abstractCertifiedMoves++;ass(F[C.v]<f&&F[C.v]*fac[1]<=min*fac[0],"false abstract move")}
 }
}
function intervalRoutes(T,target=false){
 let {P,n,L2,alpha,A,J,low,Cands,scaleList,dist,ancestor}=T,fac=ad(R(1),dv(alpha,R(10))),beta=dv(alpha,R(2)),inv=dv(R(1),L2),Q=P.map(p=>[p,1n]);
 for(let k=0;k<12;k++){let a=P[rand()%n],b=P[rand()%n];Q.push([a.map((x,i)=>x+b[i]),2n],[a.map((x,i)=>3n*x+b[i]),4n],[a.map(x=>x+BigInt(rand()%513-256)),1n])}
 if(target)Q.push([[2n*A+1n,0n],3n]);
 function within(X,D){let a=dv(X,D),b=ad(a,su(R(1),inv));return rc(mu(b,b),mu(R(4),a))<=0}
 function lowerOK(k,D){if(!D[0])return true;let z=mu(R(2n*A),scale(J[k])),X=mu(z,z);return rc(X,D)>=0||within(X,D)}
 function upperOK(k,D){if(!D[0])return false;let z=mu(R(A),scale(J[k])),X=mu(z,z);return rc(X,D)<=0||within(X,D)}
 function range(L,U,den,g=null){let a=dv(L,R(den*den)),b=dv(U,R(den*den));return scaleList.filter(k=>(g===null||k<=g)&&lowerOK(k,a)&&upperOK(k,b))}
 function scan(x,K,g){let S=new Map;for(let k of K){let c=g===null?ancestor(x,J[k]):x;if(g!==null)ass(T.N[k].includes(x),"direct label not survive");for(let y of Cands[k].get(c)||[])if(!S.has(y))S.set(y,k)}return S}
 let local={queries:Q.length,routes:0,certMoves:0,certStops:0,fallback:0,widenedOnly:0,extraKeys:0,maxSteps:0};
 if(target){
  let q=[2n*A+1n,0n],D=norm(q),L=R((2n*A-1n)*(2n*A-1n)),U=R(D),trueK=range(U,U,3n),pointK=range(L,L,3n),wide=range(L,U,3n),j=0-low;
  ass(trueK.includes(j)&&!pointK.includes(j)&&wide.includes(j),"boundary routing control");stats.boundaryKeyControls++;
 }
 for(let [q,den] of Q){
   let D=P.map(p=>norm(q.map((x,i)=>x-den*p[i]))),r=D.reduce((a,b)=>a<b?a:b),p=D.indexOf(r);
   for(let mode of [0,1,2]){
     let I=D.map(f=>ints(f,alpha,mode));
     for(let start=0;start<n;start++){
       let x=start,g=null,h=0;stats.intervalRoutes++;local.routes++;
       while(h<1+Math.floor(Math.log2(n))){
         stats.intervalRows++;let bad=D[x]*L2[1]>r*L2[0],[L,U]=I[x];ass(rc(L,R(D[x]))<=0&&rc(R(D[x]),U)<=0,"current interval not conservative");
         if(U[0]===0n){ass(D[x]===0n,"false zero");stats.currentZeroStops++;break}
         if(!L[0]||rc(U,mu(R(2),L))>0){stats.currentRefines++;L=U=R(D[x]);if(!U[0]){stats.currentZeroStops++;break}}
         let ex=range(R(D[x]),R(D[x]),den,g),wide=range(L,U,den,g),E=scan(x,ex,g),W=scan(x,wide,g);stats.expandedScaleChecks++;
         ass(ex.every(k=>wide.includes(k)),"expanded window lost exact key");stats.exactKeyInclusions+=ex.length;stats.extraScaleKeys+=wide.length-ex.length;local.extraKeys+=wide.length-ex.length;
         let j=-1,b=-1;if(bad){j=layer(dist[x][p],A);b=ancestor(p,j);ass(ex.includes(j-low)&&E.has(b)&&W.has(b),"bad nearest ancestor excluded")}
         let keys=[...W.keys()],S=keys.map(y=>I[y]);
         for(let k=0;k<keys.length;k++){stats.intervalConservativeChecks++;ass(rc(S[k][0],R(D[keys[k]]))<=0&&rc(R(D[keys[k]]),S[k][1])<=0,"candidate interval not conservative")}
         let C=cert([L,U],S,alpha);
         if(mode===0){stats.preciseDichotomies++;ass(C.stop||(C.strict&&C.factor),"physical precise dichotomy failed")}
         let y=null,kk=null;
         if(C.stop){ass(!bad,"interval false stop");stats.intervalCertifiedStops++;local.certStops++;if(!keys.length)stats.intervalEmptyStops++;break}
         if(C.strict&&C.factor){
           y=keys[C.v];kk=W.get(y);stats.intervalCertifiedMoves++;local.certMoves++;
           let min=keys.reduce((a,k)=>D[k]<a?D[k]:a,D[keys[0]]);
           ass(D[y]<D[x]&&D[y]*fac[1]<=min*fac[0],"interval false move");
           if(!E.has(y)){stats.widenedOnlyMoves++;local.widenedOnly++}
         }else{
           stats.fallbackRows++;local.fallback++;if(!C.strict)stats.strictFail++;if(!C.factor)stats.factorFail++;
           let V=[...E.keys()];stats.fallbackCandidates+=V.length;
           if(!V.length) {ass(!bad,"fallback false empty");break}
           y=V.reduce((a,b)=>D[a]<=D[b]?a:b);kk=E.get(y);if(D[y]>=D[x]){ass(!bad,"fallback false stop");break}
         }
         if(bad){stats.weightedBadSteps++;ass(4n*(D[x]-D[y])>3n*(D[x]-r),"interval lost quantitative margin");stats.weightedGapChecks++;
           if(D[y]*L2[1]>r*L2[0]){
             stats.weightedBadToBad++;let j2=layer(dist[y][p],A),b2=ancestor(p,j2);ass(j2<j&&b2!==b&&D[y]*fac[1]<=D[b]*fac[0]&&D[b2]*fac[0]<D[y]*fac[1],"interval lost ancestor charge");stats.weightedAncestorCharges++
           }
         }
         ass(D[y]<D[x],"route not strict");x=y;g=kk;h++;
       }
       ass(D[x]*L2[1]<=r*L2[0],"interval horizon bad");stats.intervalGoodHorizon++;local.maxSteps=Math.max(local.maxSteps,h)
     }
   }
 }
 return local
}
function random(n,d,spread){let P=[];while(P.length<n){let a=Array.from({length:d},()=>BigInt(rand()%503-251));if(spread){let k=rand()%20;a=a.map(x=>x*2n**BigInt(k))}if(!P.some(p=>p.every((x,i)=>x===a[i])))P.push(a)}return P}
function dyadic(n,k,ratio){let P=[];for(let i=0;i<n;i++){let x=0n;for(let j=0;j<k;j++)if(i&(1<<j))x+=ratio**BigInt(j);P.push([x,0n])}return P}
abstract();
let banks=[];
for(let [name,P,L2,target] of [
 ["boundaryScale",[[0n,0n],[86n,0n]],R(4),true],
 ["grid2",Array.from({length:16},(_,i)=>[BigInt(i%4),BigInt(Math.floor(i/4))]),R(121,100),false],
 ["random3",random(12,3,false),R(9,8),false],
 ["nearOne2",random(12,2,true),R(1000001,1000000),false],
 ["deepAspect",[...Array.from({length:10},(_,i)=>[BigInt(i),0n]),[0n,2n**256n],[0n,-(2n**512n)],[2n**640n,0n]],R(9,8),false],
 ["binaryClusters",dyadic(32,5,256n),R(9,8),false]
]){
 let T=build(P,L2),q=intervalRoutes(T,target);stats.banks++;stats.sites+=T.n;banks.push({name,n:T.n,d:T.d,L2:L2.map(String),A:String(T.A),maxChain:T.maxChain,levels:T.J.length,q})
}
function targetedExtra(){
 let T=build([[0n,0n],[173n,0n],[171n,0n]],R(4)),{A,J,low,scaleList,Cands,ancestor}=T,x=0,p=1,v=2;
 ass(A===86n&&T.drop[v]===1,"targeted drop geometry");let q=[345n,0n],den=1n,D=T.P.map(a=>norm(sub(q,a))),L=R(343n*343n),U=R(D[x]),fac=ad(R(1),dv(T.alpha,R(10))),inv=dv(R(1),T.L2);
 function within(X,D){let a=dv(X,D),b=ad(a,su(R(1),inv));return rc(mu(b,b),mu(R(4),a))<=0}
 function lowerOK(k,D){let z=mu(R(2n*A),scale(J[k])),X=mu(z,z);return rc(X,D)>=0||within(X,D)}
 function upperOK(k,D){let z=mu(R(A),scale(J[k])),X=mu(z,z);return rc(X,D)<=0||within(X,D)}
 function scan(L,U){let S=new Map;for(let k of scaleList)if(lowerOK(k,L)&&upperOK(k,U))for(let y of Cands[k].get(ancestor(x,J[k]))||[])S.set(y,k);return S}
 let E=scan(U,U),W=scan(L,U);ass(E.has(p)&&!E.has(v)&&W.has(v),"true widened-only witness missing");
 let keys=[...W.keys()],S=keys.map(y=>[R(D[y]),R(y===v?D[v]:(D[y]>D[v]+1n?D[y]:D[v]+1n))]),C=cert([L,U],S,T.alpha);
 ass(!C.stop&&C.strict&&C.factor&&keys[C.v]===v,"targeted widened-only not certified");
 ass(D[x]>4n*D[p]&&D[v]*fac[1]<=D[p]*fac[0]&&D[v]<4n*D[p],"targeted scores not bad/good");
 stats.targetedWidenedOnly++;return {P:T.P.map(a=>a.map(String)),q:q.map(String),L:L.map(String),U:U.map(String),exact:[...E],widened:[...W],chosen:v,score:D.map(String)}
}
let targeted=targetedExtra();return{stats,banks,targeted}
}
console.log(JSON.stringify(main(),null,2));