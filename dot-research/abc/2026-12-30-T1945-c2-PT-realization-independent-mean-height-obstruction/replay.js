"use strict";
const A=(x,m)=>{if(!x)throw Error(m)},key=(i,p,q)=>i+":"+p+":"+q;
let rnd=18621731;const rng=n=>{rnd=(Math.imul(rnd,1664525)+1013904223)>>>0;return (rnd>>>5)%n};
const result={banks:[],maskSystems:0,markedPaths:0,actualBlockCellChecks:0,actualQueryHitChecks:0,forbiddenHitChecks:0,uniqueCoverageChecks:0,weightedAveragingChecks:0,approxColumnErrorChecks:0,approxMissedQueryChecks:0,approxHeavyMissedChecks:0,exactSmallSearchCases:0,exactSmallCandidateNets:0,exactSmallWeightNecessityChecks:0,exactSmallOptimalityChecks:0};
function stock(d){
 let n=1<<d,rows=[],ids=new Map();
 for(let i=0;i<=d;i++)for(let p=0;p<(1<<(d-i));p+=2)for(let q=0;q<(1<<i);q+=2){ids.set(key(i,p,q),rows.length);rows.push({i,p,q})}
 A(rows.length===(d+3)*n/4,'literal even-even row count');
 const rid=(i,p,q)=>ids.get(key(i,p-(p%2),q-(q%2)));
 const query=(s,t)=>{let R=[];for(let i=0;i<=d;i++){let p=s>>i,q=t>>(d-i);if(p%2===0&&q%2===0)R.push(rid(i,p,q))}return R}
 return {d,n,rows,rid,query}
}
function control(B,U,S,weights){
 let {n,d,rows,rid,query}=B,m=rows.length;
 const marked=(i,p,q)=>((p%2)===(q%2))===(U[rid(i,p,q)]&&!S[rid(i,p,q)]);
 let cnt=Array(m).fill(0),sum=0n,best=0n,paths=0,W=0n,Wsel=0n;let e=rng(d+2),polluted=rows.map((z,i)=>!U[i]&&rng(3)===0?i:-1).filter(i=>i>=0),bestApprox=0,un=U.filter(Boolean).length,sn=S.filter(Boolean).length;
 for(let i=0;i<m;i++)if(U[i]){W+=weights[i];if(S[i])Wsel+=weights[i]}
 for(let p0=0;p0<n;p0++)if(marked(0,p0,0)){
   let bs=[[0,p0,0]],p=p0,q=0;
   for(let i=0;i<d;i++){
      p>>=1;q*=2;let x=marked(i+1,p,q),y=marked(i+1,p,q+1);A(x!==y,'literal paired-mark uniqueness');if(y)q++;bs.push([i+1,p,q])
   }
   let s=p0,t=q;
   for(let [i,p,q] of bs){A((s>>i)===p&&(t>>(d-i))===q,'literal chosen cell belongs to every marked block of its path');result.actualBlockCellChecks++}
   let H=query(s,t),fromPath=bs.filter(([i,p,q])=>p%2===0&&q%2===0).map(([i,p,q])=>rid(i,p,q));
   A(H.length===fromPath.length&&H.every((v,i)=>v===fromPath[i]),'actual full incidence query equal to path original-row touches');
   let V=0n;for(let row of H){result.actualQueryHitChecks++;A(U[row]&&!S[row],'actual query omits every deleted or selected row group');result.forbiddenHitChecks++;cnt[row]++;V+=weights[row]}
   if(V>best)best=V;sum+=V;paths++;result.markedPaths++;let missed=H.filter(()=>rng(2)===0).slice(0,e),actual=H.filter(i=>!missed.includes(i)),falseHits=polluted.filter(()=>rng(4)===0);actual.push(...falseHits);A(missed.length<=e&&falseHits.every(i=>!U[i]),'literal permitted column losses and global polluted-row additions');result.approxColumnErrorChecks++;let ull=actual.filter(i=>U[i]);A(ull.every(i=>!S[i]),'actual perturbed query still avoids selected surviving groups');if(ull.length>bestApprox)bestApprox=ull.length;
 }
 A(paths===n/2,'actual n/2 marked paths');
 for(let i=0;i<m;i++){A(cnt[i]===(U[i]&&!S[i]?1:0),'every surviving unselected genuine even row covered exactly once');result.uniqueCoverageChecks++}
 A(sum===W-Wsel,'exact weighted path partition');
 A(best*BigInt(n)>=2n*(W-Wsel),'literal weighted avoidance averaging bound at absolute threshold W/n');result.weightedAveragingChecks++;
 A(bestApprox*n>=2*(un-sn)-n*e,'actual approximate missed-query count with localized false hits');result.approxMissedQueryChecks++;if(un>=2*n*e&&2*sn<un){A(2*n*bestApprox>un,'strict actual approximate heavy missed column');result.approxHeavyMissedChecks++}
 if(Wsel*2n<W)A(best*BigInt(n)>W,'strictly heavy missed grid column when selected weight below half');
 result.maskSystems++;
}
for(let d=1;d<=9;d++){
 let B=stock(d),m=B.rows.length,bank={depth:d,n:B.n,rows:m,systems:0};
 const runs=d<=3?(1<<m):(d<=6?200:100);
 for(let mask=0;mask<runs;mask++){
   let U=[],S=[],weights=[];
   for(let i=0;i<m;i++){
      let forbidden=d<=3?!!(mask&(1<<i)):rng(5)<2,selected=forbidden&&rng(2)===0;
      U.push(!forbidden||selected);S.push(selected);
      weights.push((mask%5===0?1n<<BigInt(rng(120)):1n)+BigInt(rng(10000)+1))
   }
   control(B,U,S,weights);bank.systems++;
 }
 if(d<=3){
   let qs=[];for(let s=0;s<B.n;s++)for(let t=0;t<B.n;t++)qs.push(B.query(s,t).reduce((m,i)=>m|(1<<i),0));
   for(let z=0;z<30;z++){
     let um=1+rng((1<<m)-1),w=Array.from({length:m},(_,i)=>1+rng(11)),weight=mask=>w.reduce((a,x,i)=>a+(mask&(1<<i)?x:0),0),W=weight(um),heavy=qs.map(h=>h&um).filter(h=>weight(h)*B.n>=W),best=m+1,bestW=0;
     for(let sm=um;;sm=(sm-1)&um){
       if(heavy.every(h=>h&sm)){let ws=weight(sm);result.exactSmallCandidateNets++;A(2*ws>=W,'independent all-query exhaustive net weight must remove at least half');result.exactSmallWeightNecessityChecks++;let c=0,x=sm;while(x){x&=x-1;c++}if(c<best){best=c;bestW=ws}}
       if(!sm)break
     }
     A(best<=m&&bestW*2>=W,'independent exact optimum exists and satisfies weighted avoidance lower bound');result.exactSmallOptimalityChecks++;result.exactSmallSearchCases++;
   }
 }
 result.banks.push(bank)
}
if(typeof console!=="undefined")console.log(JSON.stringify(result,null,2));else text(JSON.stringify(result,null,2));
