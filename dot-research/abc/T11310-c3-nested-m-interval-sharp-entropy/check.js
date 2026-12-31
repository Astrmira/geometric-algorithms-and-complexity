
"use strict";
let count={assertions:0,seedBanks:0,exactPhaseRootChecks:0,largeThresholdCases:0,splitBreakpointCandidates:0,integerGapFeasibilityChecks:0,largeThresholdNets:0,smallDPInstances:0,smallDPStates:0,smallDPEdges:0,smallRecoveredThresholdChecks:0};
function ck(x,m){count.assertions++;if(!x)throw Error(m);}
const divceil=(a,b)=>(a+b-1n)/b,ratioLess=(a,b)=>a[0]*b[1]<b[0]*a[1],ratioMax=(a,b)=>ratioLess(a,b)?b:a;
function tau(N,m,k){
 let lo=0n,hi=N;
 while(lo<hi){let b=(lo+hi)/2n,q=(N-b)/(b+1n),r=(N-b)%(b+1n),j=m<(b+1n)?m:b+1n,miss=j*q+(j<r?j:r);if(miss<k)hi=b;else lo=b+1n;}
 return lo;
}
function rootFloor(w,i,J){
 let n=w**BigInt(J)*(1n<<BigInt(i)),lo=w,hi=2n*w;
 while(hi-lo>1n){let mid=(lo+hi)/2n;if(mid**BigInt(J)<=n)lo=mid;else hi=mid;}
 ck(lo**BigInt(J)<=n&&(lo+1n)**BigInt(J)>n,"exact seed phase root");count.exactPhaseRootChecks++;return lo;
}
function piece(l,s){let q=divceil(l,s);return q<=1n?1n:(1n<<BigInt((q-1n).toString(2).length));}
let large=[];
for(let bits of [24,40,56,80,128]){
 let N=1n<<BigInt(bits),L=N+1n,lo=1n<<BigInt(bits/4),hi=1n<<BigInt(bits*3/4),w=1n<<BigInt(bits*7/8),J=bits,
     seed=Array.from({length:J},(_,i)=>{let l=rootFloor(w,i,J);return {l,c:L/(BigInt(J)*l)};});
 let used=seed.reduce((a,z)=>a+z.l*z.c,0n),E=L-used;ck(E>=0n&&E<2n*BigInt(J)*w,"exact positive integer leftover");
 if(E)seed.push({l:E,c:1n});
 ck(seed.reduce((a,z)=>a+z.l*z.c,0n)===L,"exact seed partition");count.seedBanks++;
 for(let m of [1n,2n,5n,1n<<BigInt(bits/8)]){
   let candidates=new Set([lo.toString(),hi.toString()]);
   for(let z of seed)for(let d=0;d<=bits+1;d++){
     let s=divceil(z.l,1n<<BigInt(d)),k=m*(s-1n);
     for(let a of [k,k+1n])if(a>=lo&&a<=hi)candidates.add(a.toString());
   }
   let best=[0n,1n],bestK=0n;
   for(let item of candidates){
     let k=BigInt(item),s=divceil(k,m);ck(s>=2n,"smallest integer gap target");
     let G=0n;
     for(let z of seed){let p=piece(z.l,s);ck(p<=z.l&&z.l<=p*s,"positive integer split feasibility");count.integerGapFeasibilityChecks++;G+=z.c*p;}
     ck(m*(s-1n)<k,"exact strong interval net max gap");let b=G-1n,t=tau(N,m,k);
     ck(b>=t,"strong nested candidate cannot beat exact optimum");let r=[b,t];if(ratioLess(best,r)){best=r;bestK=k;}
     count.largeThresholdNets++;
   }
   count.splitBreakpointCandidates+=candidates.size;count.largeThresholdCases++;
   large.push({log2N:bits,m:m.toString(),thresholdCandidates:candidates.size,maxRatioExact:best.map(x=>x.toString()).join("/"),maxRatioApprox:Number(best[0])/Number(best[1]),worstThreshold:bestK.toString()});
 }
}
const pop=x=>{let s=0;while(x){x&=x-1;s++;}return s;};let small=[];
for(let n=6;n<=11;n++)for(let m=1;m<=Math.min(4,n);m++){
 let lo=2,hi=n-1,nn=1<<n,miss=[];
 for(let mask=0;mask<nn;mask++){
   let gs=[0];for(let i=0;i<n;i++)if(mask&(1<<i))gs.push(0);else gs[gs.length-1]++;
   miss.push(gs.sort((a,b)=>b-a).slice(0,m).reduce((a,b)=>a+b,0));
 }
 let taus=Array(n+1).fill(Infinity);
 for(let k=1;k<=n;k++)for(let mask=0;mask<nn;mask++)if(miss[mask]<k)taus[k]=Math.min(taus[k],pop(mask));
 let DP=Array(nn).fill(null),prev=Array(nn).fill(-1);DP[0]=[0n,1n];
 for(let mask=0;mask<nn;mask++)if(DP[mask]){
   count.smallDPStates++;
   for(let i=0;i<n;i++)if(!(mask&(1<<i))){
     let nxt=mask|(1<<i),upper=Math.min(hi,miss[mask]),lower=Math.max(lo,miss[nxt]+1),r=DP[mask];
     if(lower<=upper)r=ratioMax(r,[BigInt(pop(nxt)),BigInt(taus[upper])]);
     if(!DP[nxt]||ratioLess(r,DP[nxt])){DP[nxt]=r;prev[nxt]=mask;}
     count.smallDPEdges++;
   }
 }
 let terminal=-1;for(let mask=0;mask<nn;mask++)if(miss[mask]<lo&&(terminal<0||ratioLess(DP[mask],DP[terminal])))terminal=mask;
 let order=[];for(let mask=terminal;mask>=0;mask=prev[mask])order.push(mask);order.reverse();
 let recovered=[0n,1n];for(let k=lo;k<=hi;k++){
   let node=order.find(mask=>miss[mask]<k);ck(node!==undefined,"recovered nested net hits every required k");let v=[BigInt(pop(node)),BigInt(taus[k])];recovered=ratioMax(recovered,v);count.smallRecoveredThresholdChecks++;
 }
 ck(!ratioLess(recovered,DP[terminal])&&!ratioLess(DP[terminal],recovered),"exact DP path reproduces predicted nested max ratio");
 count.smallDPInstances++;small.push({n,m,window:[lo,hi],optimalNestedRatio:recovered.map(String).join("/")});
}
console.log(JSON.stringify({scope:"exact integer phase partitions and full-window breakpoint max, exhaustive finite nested insertion DP; asymptotic proof analytical",counter:count,large,small},null,2)+"\n");
