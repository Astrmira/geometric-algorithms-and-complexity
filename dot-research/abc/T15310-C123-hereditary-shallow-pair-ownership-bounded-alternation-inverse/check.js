"use strict";
// Exact finite controls. No external dependencies.
const stats={assertions:0,banks:0,orderedBanks:0,planeBanks:0,spaceCurveBanks:0,queries:0,
  realBallSigns:0,pairSwitches:0,pairCrossings:0,restrictedStocks:0,halfSampleTerms:0,
  exactTwoRestrictionTerms:0,weightedMarkedEdges:0,pairWitnessProbabilities:0,maxExclusiveSwitch:0,
  maxPairGraphDegeneracy:0,coincidentFeaturePairs:0};
function ok(v,msg){if(!v)throw Error(msg);stats.assertions++}
let seed=320197;function rand(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
function pop(x){let n=0;for(;x;x&=x-1)n++;return n}
const bit=i=>1<<i;
function labels(x,n){let a=[];for(let i=0;i<n;i++)if(x&bit(i))a.push(i);return a}
function key(u,v){return u<v?u+":"+v:v+":"+u}
function mask(a){return a.reduce((x,i)=>x|bit(i),0)}
function submasks(U){let a=[];for(let S=U;;S=(S-1)&U){a.push(S);if(S===0)break}return a}
function pairMasks(E,n){let a=labels(E,n),out=[];for(let i=0;i<a.length;i++)for(let j=i+1;j<a.length;j++)out.push(bit(a[i])|bit(a[j]));return out}
function exactPairs(edges,U){return new Set(edges.map(e=>e&U).filter(e=>pop(e)===2))}
function bitPatternSwitch(edges,u,v){let prev=0,s=0;for(const E of edges){const a=!!(E&bit(u)),b=!!(E&bit(v));if(a===b)continue;const z=a?1:-1;if(prev&&prev!==z)s++;prev=z}return s}
function stableSweep(edges,n,sMax){
 const ids=Array.from({length:n},(_,i)=>i);
 let cur=ids.slice().sort((u,v)=>{for(const E of edges){let a=!!(E&bit(u)),b=!!(E&bit(v));if(a!==b)return a?-1:1}return u-v});
 const prefs=[cur.slice()],swaps=[],counts=new Map;
 for(const E of edges){
   const target=cur.filter(i=>E&bit(i)).concat(cur.filter(i=>!(E&bit(i))));
   for(let pos=0;pos<n;pos++){
     let j=cur.indexOf(target[pos],pos);while(j>pos){
       const u=cur[j-1],v=cur[j];ok(!(E&bit(u))&&!!(E&bit(v)),"noninverted swap");
       swaps.push({u,v,below:mask(cur.slice(0,j-1))});counts.set(key(u,v),(counts.get(key(u,v))||0)+1);
       cur[j-1]=v;cur[j]=u;j--;prefs.push(cur.slice());stats.pairCrossings++;
     }
   }
   ok(mask(cur.slice(0,pop(E)))===E,"prefix realization");
 }
 for(let u=0;u<n;u++)for(let v=u+1;v<n;v++){
   const s=bitPatternSwitch(edges,u,v);ok(s===(counts.get(key(u,v))||0),"exact exclusive switches");
   if(sMax!==undefined)ok(s<=sMax,"bounded switches");
   stats.maxExclusiveSwitch=Math.max(stats.maxExclusiveSwitch,s);stats.pairSwitches++;
 }
 return {prefs,swaps}
}
function verifyBank(n,edges,k,kind,sMax){
 stats.banks++;stats.queries+=edges.length;
 const F=(1<<n)-1,band=[...new Set(edges.filter(E=>pop(E)>=k&&pop(E)<=2*k))];
 const W=band.map((e,i)=>1+(i*13+rand(9))%17);
 let sweep=null;if(kind!=="plane"){sweep=stableSweep(edges,n,sMax);stats.orderedBanks++}
 const exact=Array(1<<n),env=Array(1<<n),t1=Array(1<<n),sweepPairs=Array(1<<n);
 for(let U=0;U<=F;U++){
   stats.restrictedStocks++;exact[U]=exactPairs(edges,U).size;
   if(kind==="plane")ok(exact[U]<=7*pop(U),"linear plane feature two-trace count");
   if(sweep){
     const P=new Set;let prev=-1,changes=0;
     for(const perm of sweep.prefs){const a=perm.filter(i=>U&bit(i));if(a.length>=2)P.add(bit(a[0])|bit(a[1]));if(a.length&&a[0]!==prev){if(prev>=0)changes++;prev=a[0]}}
     sweepPairs[U]=P.size;env[U]=0;t1[U]=0;
     for(const c of sweep.swaps)if((U&bit(c.u))&&(U&bit(c.v))){
       const d=pop(U&c.below);if(d<=1)t1[U]++;if(d===0)env[U]++;
     }
     ok(env[U]===changes,"lower envelope visible crossing equality");
     ok(exact[U]<=P.size,"actual pairs in full sweep");
     ok(P.size<=1+t1[U],"pair change count");
     for(const p of exactPairs(edges,U))ok(P.has(p),"trace represented by sweep");
   }
 }
 let G=new Map;
 for(let i=0;i<band.length;i++)for(const p of pairMasks(band[i],n)){
   let a=G.get(p);if(!a)G.set(p,a={witness:band[i],weight:0});a.weight+=W[i];
 }
 const K=BigInt(k),KM=BigInt(k-1);
 for(let U=0;U<=F;U++){
   const m=pop(U);let numer=0n,vis=0;
   for(const S of submasks(U)){
     numer+=BigInt(exact[S])*(KM**BigInt(m-pop(S)));stats.exactTwoRestrictionTerms++;
     if(sweep){vis+=env[S];stats.halfSampleTerms++}
   }
   if(sweep)ok(8*vis>=2**m*t1[U],"exact half-sample visibility");
   let witnessLB=0n;
   for(const [p,c] of G)if((U&p)===p){
     const a=pop(c.witness&U);ok(a>=2&&a<=2*k,"witness rank");
     witnessLB+=(KM**BigInt(a-2))*(K**BigInt(m-a));stats.pairWitnessProbabilities++;
   }
   ok(numer>=witnessLB,"exact rational pair probability lower bound");
 }
 const adj=Array.from({length:n},()=>new Set),out=Array.from({length:n},()=>new Set);
 let lambda=0;for(const [p,c] of G){const [u,v]=labels(p,n);adj[u].add(v);adj[v].add(u);lambda=Math.max(lambda,c.weight)}
 let alive=new Set(Array.from({length:n},(_,i)=>i)),D=0;
 while(alive.size){let v=[...alive].sort((a,b)=>adj[a].size-adj[b].size||a-b)[0];D=Math.max(D,adj[v].size);for(const u of adj[v]){out[v].add(u);adj[u].delete(v)}alive.delete(v);adj[v].clear()}
 stats.maxPairGraphDegeneracy=Math.max(stats.maxPairGraphDegeneracy,D);
 const markedLoad=Array(n).fill(0);let total=0,mtotal=0;
 for(let i=0;i<band.length;i++){
   const E=band[i],a=labels(E,n),marked=a.filter(v=>4*[...out[v]].filter(u=>E&bit(u)).length>=a.length-1);
   ok(3*marked.length>=a.length,"marked fraction");stats.weightedMarkedEdges++;
   total+=a.length*W[i];mtotal+=marked.length*W[i];for(const v of marked)markedLoad[v]+=W[i];
 }
 ok(total<=3*mtotal,"total ownership mass");for(let v=0;v<n;v++)ok((k-1)*markedLoad[v]<=4*D*lambda,"marked pair load");
}
function permBank(n,rounds,k){
 let cur=Array.from({length:n},(_,i)=>i),edges=[];
 for(let j=0;j<rounds;j++){
   let target=cur.slice();for(let i=n-1;i>0;i--){let a=rand(i+1);[target[i],target[a]]=[target[a],target[i]]}
   for(let i=0;i<n;i++){
     let p=cur.indexOf(target[i]);while(p>i){
       [cur[p],cur[p-1]]=[cur[p-1],cur[p]];p--;
       for(let a=k;a<=Math.min(n,2*k);a++)if(rand(3)!==0)edges.push(mask(cur.slice(0,a)));
     }
   }
 }
 return edges.length?edges:[mask(cur.slice(0,k))];
}
for(let n=5;n<=9;n++)for(let s=1;s<=3;s++){
 const k=2+(s%2);verifyBank(n,permBank(n,s,k),k,"abstract",s)
}
function physicalBank(kind,n,run){
 const P=[],used=new Set;for(let i=0;i<n;i++){
   let p;if(kind==="plane"&&i===1)p=[P[0][0],P[0][1],-P[0][2]];
   else {do{p=[rand(17)-8,rand(17)-8,1+rand(9)]}while(used.has(p.join(",")))}
   used.add(p.join(","));P.push(p)
 }
 if(kind==="plane"){ok(P[0][0]===P[1][0]&&P[0][1]===P[1][1]&&P[0][2]**2===P[1][2]**2,"coincident plane feature");stats.coincidentFeaturePairs++}
 const centers=[];
 if(kind==="plane"){for(let a=-4;a<=4;a++)for(let b=-4;b<=4;b++)centers.push([3*a,3*b,0])}
 else {for(let t=-8;t<=8;t++)centers.push([t,t*t,t*t*t])}
 let edges=[];
 for(const c of centers){
   const d=P.map(p=>p.reduce((z,x,i)=>z+(x-c[i])**2,0));
   for(const r of [...new Set(d)].sort((a,b)=>a-b)){
     const E=mask(d.map((x,i)=>x<=r?i:-1).filter(i=>i>=0));
     for(let i=0;i<n;i++){
       ok(!!(E&bit(i))===(2*d[i]<2*r+1),"true positive radius squared open ball");
       ok(!!(E&bit(i))===(d[i]<=r),"closed trace");stats.realBallSigns+=2;
     }
     edges.push(E)
   }
 }
 if(kind==="plane")stats.planeBanks++;else stats.spaceCurveBanks++;
 verifyBank(n,edges,2+(run%2),kind,kind==="curve"?3:undefined)
}
for(let j=0;j<3;j++){physicalBank("plane",7+j,j);physicalBank("curve",7+j,j)}
console.log(JSON.stringify(stats,null,2));