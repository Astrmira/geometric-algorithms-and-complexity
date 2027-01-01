"use strict";
const stats={assertions:0,banks:0,queryPaths:0,activeLabels:0,conditionalWindows:0,
  exactDigitGaps:0,diameterWindows:0,forestParentChecks:0,noncanonicalEdges:0,
  maxBreaks:0,heavyThresholdRuns:0,heavyPathChecks:0,maxSelectedNet:0};
function ok(v,m){if(!v)throw Error(m);stats.assertions++}
let seed=3260501;function rng(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
function reverse(s,k){let t=0;for(let i=0;i<k;i++)t=(t<<1)|((s>>i)&1);return t}
function code(k,s,B){let q=0n,x=1n;for(let i=0;i<k;i++){if((s>>i)&1)q+=x;x*=BigInt(B)}return q}
function prefix(k,s,t,i){return i+":"+String(s>>i)+":"+String(t>>(k-i))}
function getQ(k,kind){
 const n=1<<k,Q=[];
 if(kind===0){for(let s=0;s<n;s++)for(let t=0;t<n;t++)if(rng(32)===0)Q.push([s,t])}
 else if(kind===1){const b=Math.floor(k/2),low=(1<<b)-1;for(let t=0;t<n;t++)for(let hi=0;hi<(1<<(k-b));hi++)Q.push([(hi<<b)|(reverse(t,k)&low),t])}
 else if(kind===2){for(let t=0;t<n;t++)Q.push([0,t])}
 else {for(let t=0;t<n;t++)for(let j=0;j<5;j++)Q.push([(reverse(t,k)+j*(1<<Math.floor(k/2)))&(n-1),t])}
 return Q
}
function run(k,kind,B){
 const Q=getQ(k,kind),L=Array.from({length:k+1},(_,i)=>Math.max(0,Math.floor(i/2)-1)),meta=new Map,paths=[];
 const codes=Array.from({length:1<<k},(_,s)=>code(k,s,B));
 for(let qi=0;qi<Q.length;qi++){
   const [s,t]=Q[qi],path=[];
   for(let i=0;i<=k;i++){
     const key=prefix(k,s,t,i);path.push(key);
     const suf=L[i]===0?0:((s>>(i-L[i]))&((1<<L[i])-1));
     let a=meta.get(key);
     if(!a){a={i,key,rep:qi,suf,good:true,min:codes[s],max:codes[s]};meta.set(key,a)}
     else {if(a.suf!==suf)a.good=false;if(codes[s]<a.min)a.min=codes[s];if(codes[s]>a.max)a.max=codes[s]}
   }
   paths.push(path)
 }
 const active=new Set;
 for(const a of meta.values()){
   // For kind 3 enforce literal diameter C0 B^i/a^i with C0=1, a=B^2.
   let good=a.good;
   if(kind===3){
     const diam=a.max-a.min;good=diam*(BigInt(B)**BigInt(2*a.i))<=BigInt(B)**BigInt(a.i);
     if(good){ok(a.good,"diameter implies common suffix");stats.diameterWindows++}
   }
   if(kind===2 && a.i!==0 && a.i!==k && a.i!==2 && a.i!==Math.max(3,k-2))good=false;
   if(good&&rng(5)!==0){active.add(a.key);stats.conditionalWindows++}
 }
 const N=active.size;stats.banks++;stats.activeLabels+=N;stats.queryPaths+=Q.length;
 // Direct fixed-base digit-gap checks for every pair of distinct s at small depth.
 for(let s=0;s<(1<<Math.min(k,6));s++)for(let t=s+1;t<(1<<Math.min(k,6));t++){
   const j=31-Math.clz32(s^t),d=codes[s]-codes[t];ok(2n*(d<0n?-d:d)>=BigInt(B)**BigInt(j),"digit separation");stats.exactDigitGaps++
 }
 const full=paths.map(p=>p.filter(v=>active.has(v)));
 for(let h=1;h<=k+1;h++){
  const heavy=full.map((v,i)=>v.length>=h?i:-1).filter(i=>i>=0);if(!heavy.length)continue;
  for(const J of [...new Set([0,Math.floor(h/2)])]){
   const A=[...active].filter(v=>meta.get(v).i>=J),parent=new Map,depth=new Map;
   A.sort((a,b)=>meta.get(a).i-meta.get(b).i);
   for(const v of A){
     const a=meta.get(v),p=paths[a.rep];let par=null;
     for(let j=a.i-1;j>=Math.max(J,a.i-L[a.i]);j--)if(active.has(p[j])){par=p[j];break}
     parent.set(v,par);depth.set(v,par===null?1:depth.get(par)+1);ok(depth.get(v)>=1,"acyclic parent depth");
   }
   let bmax=0;
   for(const qi of heavy){
     const p=paths[qi],act=full[qi].filter(v=>meta.get(v).i>=J);
     ok(act.length>=h-J,"truncate loses at most one per removed level");
     let breaks=0;
     for(const v of act){
       const i=meta.get(v).i;let actual=null;
       for(let j=i-1;j>=Math.max(J,i-L[i]);j--)if(active.has(p[j])){actual=p[j];break}
       ok(actual===parent.get(v),"same canonical functional predecessor");stats.forestParentChecks++;
     }
     for(let a=1;a<act.length;a++){
       if(parent.get(act[a])!==act[a-1]){
         breaks++;stats.noncanonicalEdges++;ok(meta.get(act[a]).i-meta.get(act[a-1]).i>L[meta.get(act[a]).i],"noncanonical jump outside window")
       }else ok(depth.get(act[a])===depth.get(act[a-1])+1,"canonical depth increment")
     }
     bmax=Math.max(bmax,breaks);
   }
   stats.maxBreaks=Math.max(stats.maxBreaks,bmax);
   const T=Math.ceil((h-J)/(bmax+1)),colors=Array.from({length:T},()=>[]);
   ok(T>=1,"positive modulus");for(const v of A)colors[depth.get(v)%T].push(v);
   colors.sort((a,b)=>a.length-b.length);const net=new Set(colors[0]);
   ok(net.size*T<=A.length,"smallest residue bound");
   stats.maxSelectedNet=Math.max(stats.maxSelectedNet,net.size);
   for(const qi of heavy){ok(full[qi].some(v=>net.has(v)),"actual full heavy trace hit by forest color");stats.heavyPathChecks++}
   stats.heavyThresholdRuns++;
  }
 }
}
for(let k of [5,7,9])for(let j=0;j<4;j++)run(k,j,[3,5,9,7][j]);
console.log(JSON.stringify(stats,null,2));