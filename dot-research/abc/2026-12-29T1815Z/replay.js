"use strict";
function ck(v,m){if(!v)throw Error(m)}
let C={banks:0,lambdaBanks:0,matchingTimes:0,capLossTimes:0,gapChecks:0,initialChecks:0,windowCharges:0,maxChargedSpan:0,capStates:0,dyadicSlopeChecks:0,energyChecks:0,subintervalChecks:0,balancedChecks:0,nonbalancedPairChecks:0,commonPrefixChecks:0};
let summaries=[];
function make(L,W,kind){
 let D=L*W,M=3,K=2,J=1+Math.ceil(Math.log2(2*L)),A=Array(D+1).fill(0),B=Array(D+1).fill(0);
 // Sparse large first-coordinate jumps, with monotone 1-Lipschitz second
 // coordinate. The diagonal crosses repeated threshold values.
 let jumps=new Map([[Math.floor(D/12),Math.floor(L/9)],[Math.floor(D/4),Math.floor(L/8)],[Math.floor(5*D/8),Math.floor(L/7)],[Math.floor(7*D/8),Math.floor(L/12)]]);
 for(let i=1;i<=D;i++){A[i]=A[i-1]+(jumps.get(i)||0);B[i]=B[i-1]+(B[i-1]<Math.floor(L/2)&&(kind%2===1?i<=Math.floor(L/2):((i*7+kind*5)%Math.max(3,W*3+1)<2))?1:0)}
 let G=[A[0]],idx=[0];for(let i=1;i<=D;i++){if(A[i]<=G[i-1]+M){G.push(A[i]);idx.push(i)}else{G.push(G[i-1]+M);idx.push(idx[i-1])}ck(G[i]===A[idx[i]]+M*(i-idx[i]),'cap minimizer');ck(G[i]-G[i-1]<=M&&G[i]>=G[i-1],'capped slope');C.capStates++}
 let diag=A.map((a,i)=>Math.floor(L/2)+a-B[i]),gdiag=G.map((a,i)=>Math.floor(L/2)+a-B[i]),loss=0,win=0;
 for(let lam=0;lam<=L;lam++){let H=[];for(let t=0;t<=D;t++)if(Math.abs(diag[t]-lam)<=K)H.push(t);if(!H.length)continue;C.lambdaBanks++;C.matchingTimes+=H.length;
   if(H.length>1){let s=H[0],t=H.at(-1),AQ=A.map((x,i)=>i>s&&i<t?A[s]:x),GQ=[AQ[0]];for(let i=1;i<=t;i++)GQ.push(Math.min(AQ[i],GQ[i-1]+M));for(let k=0;k<=s;k++)ck(A[k]-B[t]===AQ[k]-B[t],'shared transformed prefix equality');ck(G[s]-B[t]===GQ[s]-B[t],'capped common-prefix equality');let U=(G[s]-B[s])-(G[s]-B[t]),V=(GQ[t]-B[t])-(GQ[s]-B[t]);ck(U-V===(G[s]-B[s])-(GQ[t]-B[t]),'cross-hit shared term cancels');C.commonPrefixChecks++;}
   let windows=new Map();for(let t of H)if(gdiag[t]<lam-4*K){
     C.capLossTimes++;loss++;let k=idx[t],d=t-k;ck(d>0&&M*d<=L,'positive capped interval bounded by value span');let j=H.findLastIndex(s=>s<=k);
     if(j<0){ck(t-H[0]<=L/M,'initial cap loss window');windows.set('first',{len:1+Math.ceil(L/M)});C.initialChecks++}
     else{let s=H[j],next=H[j+1],g=next-s;ck(t-s>M*d+K,'gap from prior hit');ck(g>(M-1)*d+K,'long gap');ck(t-next<=g/(M-1),'charged short window');windows.set(next,{len:1+Math.ceil(g/(M-1)),g});C.gapChecks++}
   }
   let cost=0;for(let w of windows.values())cost+=w.len+J;C.windowCharges+=windows.size;C.maxChargedSpan=Math.max(C.maxChargedSpan,cost);ck(cost<=2*(L/M+D/(M-1)+(D/K+1)*(J+2)),'total cap-loss charge uses actual D');win=Math.max(win,cost)
 }
 let DP=1;while(DP<D)DP*=2;let AB=Array.from({length:DP+1},(_,i)=>B[Math.min(D,i)]),AG=Array.from({length:DP+1},(_,i)=>G[Math.min(D,i)]);
 for(let vals of [AB,AG]){
  let lev=[(vals[DP]-vals[0])/DP],ener=0;
  for(let d=1;d<=Math.min(6,Math.log2(DP));d++){let len=DP/(2**d),cur=Array.from({length:2**d},(_,i)=>(vals[(i+1)*len]-vals[i*len])/len),square=0;for(let j=0;j<lev.length;j++){ck((cur[2*j]+cur[2*j+1])/2===lev[j],'additive four-corner dyadic slopes');C.dyadicSlopeChecks++;square+=((cur[2*j]-lev[j])**2+(cur[2*j+1]-lev[j])**2)/cur.length}ener+=square;lev=cur}
  let init=(vals[DP]-vals[0])/DP;ck(Math.abs(ener-(lev.reduce((a,b)=>a+b*b,0)/lev.length-init*init))<1e-10,'telescoping square energy');ck(ener<=M*M+1e-10,'slope energy independent of actual D');C.energyChecks++
 }
 let len=DP/4,subLen=len/16;if(subLen<1)throw Error('control length');
 for(let a=0;a<DP;a+=len){let b=a+len,ub=(AB[b]-AB[a])/len,vb=(AG[b]-AG[a])/len,devU=0,devV=0;for(let s=a;s<b;s+=subLen){devU+=Math.abs(AB[s+subLen]-AB[s]-ub*subLen);devV+=Math.abs(AG[s+subLen]-AG[s]-vb*subLen)}
  for(let p=0;p<16;p++)for(let q=p;q<16;q++){let s=a+p*subLen+Math.floor(subLen/3),t=a+q*subLen+Math.floor(2*subLen/3);ck(Math.abs(AB[t]-AB[s]-ub*(t-s))<=devU+2*M*subLen+1e-10,'all-window u error');ck(Math.abs(AG[t]-AG[s]-vb*(t-s))<=devV+2*M*subLen+1e-10,'all-window v error');C.subintervalChecks++;
    if(Math.abs(ub-vb)<=1/M){ck(Math.abs((AG[t]-AB[t])-(AG[s]-AB[s]))<= (t-s)/M+devU+devV+4*M*subLen+1e-10,'balanced diagonal oscillation');C.balancedChecks++;}
    else if(s<t){let dp=AG[t]-AG[s]-AB[t]+AB[s];ck(Math.abs((vb-ub)*(t-s)-dp)<=devU+devV+4*M*subLen+1e-10,'slope imbalance relation');C.nonbalancedPairChecks++}
  }
 }
 return {L,W,D,DP,loss,maxCharge:win};
}
for(let L of [128,256,512])for(let W of [1,3,6]){C.banks++;summaries.push(make(L,W,W+L))}
ck(C.capLossTimes>0&&C.gapChecks>0&&C.initialChecks>0&&C.balancedChecks>0&&C.nonbalancedPairChecks>0,'nonvacuous time controls');
let result={checks:C,summaries};if(typeof console!=='undefined')console.log(JSON.stringify(result,null,2));result;