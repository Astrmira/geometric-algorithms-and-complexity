"use strict";
let counts={assertions:0,stocks:0,groupHealthMasks:0,thresholdControls:0,groupSumOptima:0,occupiedCellLowerChecks:0,dependentGroupLaws:0,linearExpectationChecks:0,markovChecks:0};
function ck(x,s){counts.assertions++;if(!x)throw Error(s)}
function pop(x){let n=0;while(x){x&=x-1;n++}return n}
function opt(F,n){let best=n;for(let S=0;S<(1<<n);S++)if(pop(S)<best&&F.every(t=>t&S))best=pop(S);return best}
const G=3,n=2,K=G*n;
// Every cell has 0,1,2 actual sample labels. Good group witness family includes
// all k-cell traces; bad groups contribute no witnesses whatever their occupancy.
for(let code=0;code<3**K;code++){
 let x=code,occ=[],sampleCounts=[];for(let g=0;g<G;g++){let O=0,c=0;for(let i=0;i<n;i++){let a=x%3;x=Math.floor(x/3);c+=a;if(a)O|=1<<i}occ.push(O);sampleCounts.push(c)}
 counts.stocks++;
 for(let good=0;good<(1<<G);good++){
  counts.groupHealthMasks++;
  for(let k=1;k<=n;k++){
   let F=[],sum=0,goodOcc=0,goodN=pop(good);
   for(let g=0;g<G;g++)if((good>>g)&1){
    let fg=[];for(let t=0;t<(1<<n);t++)if((t&occ[g])===t&&pop(t)>=k)fg.push(t);
    F.push(...fg.map(t=>t<<(g*n)));sum+=opt(fg,n);goodOcc+=pop(occ[g]);
   }
   const O=opt(F,K);
   ck(O===sum,"global optimum is sum over successful isolated groups");counts.groupSumOptima++;
   counts.thresholdControls++;
   for(let m0=k;m0<=n;m0++)if(occ.every((o,g)=>!(good>>g&1)||pop(o)>=m0)){
     // For s=k/m0, omission fraction >=s forces at least k occupied cells.
     // Actual samples in failed groups arbitrary; bound counts successful only.
     ck(O*m0>=(m0-k)*goodOcc,"per-good occupied fraction");
     ck(O*m0>=(m0-k)*goodN*m0,"successful-group count lower");
     counts.occupiedCellLowerChecks+=2
   }
  }
 }
}
// Enumerate correlated joint laws on 3 arbitrary group failure indicators,
// with integer weights 0,1,2 at each of eight patterns. Exact rational Markov.
for(let code=1;code<3**(1<<G);code++){
 let x=code,w=[],total=0,mass=Array(G).fill(0),sum=0;
 for(let S=0;S<(1<<G);S++){
  let z=x%3;x=Math.floor(x/3);w.push(z);total+=z;sum+=z*pop(S);
  for(let g=0;g<G;g++)if(S>>g&1)mass[g]+=z
 }
 ck(sum===mass.reduce((a,b)=>a+b,0),"linearity for arbitrary correlations");counts.linearExpectationChecks++;
 let max=Math.max(...mass);ck(sum<=G*max,"common marginal bound");counts.dependentGroupLaws++;
 // threshold a/G means >a failed groups; compare numerator
 for(let a=1;a<=G;a++){
  let bad=w.reduce((s,z,S)=>s+(pop(S)>a?z:0),0);
  ck(a*bad<=sum&&a*bad<=G*max,"Markov without independence");counts.markovChecks++
 }
}
process.stdout.write(JSON.stringify(counts)+"\n");