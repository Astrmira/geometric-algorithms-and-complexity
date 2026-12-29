"use strict";
function replay(){
 let counts={actualCircles:0,pointPowerChecks:0,heavyThresholds:0,exactArcTransversals:0,contiguousMaxCrossed:0,contiguousResidualRows:0,shuffledResidualRows:0,shuffledExposedSites:0,dualLoadChecks:0,disjointDualRows:0};
 let details=[]; const pt=(i,h)=>{let a=BigInt(i),b=BigInt(h);return [b*b-a*a,2n*a*b,b*b+a*a];};
 const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
 const det=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0n);
 for(const n of [64,128,256,512]){
 let P=Array.from({length:n},(_,i)=>pt(i,n)), gap=Array.from({length:n},(_,i)=>i===0?[-1n,0n,1n]:pt(2*i-1,2*n));
 for(let k=1;k<=n;k*=2){if(k**3<n||k**3>n*n||k<4)continue;
 counts.heavyThresholds++;
 let s=k/4,m=n/s, charged=new Set, chi=new Set, anchor=new Set(Array.from({length:m},(_,i)=>n-m+i)), maxMix=0,nRes=0,loads=Array(n).fill(0), pay=0;
 for(let j=0;j<n;j++){
 let line=cross(gap[j],gap[(j+k)%n]);if(det(line,P[j])<0n)line=line.map(a=>-a);let [cx,cy,off]=line;
 // Given X^2+Y^2=1 and line cx*x+cy*y+off>0, ball center=(cx,cy,0), r^2=1+cx^2+cy^2+2off.
 let radius=1n+cx*cx+cy*cy+2n*off;if(radius<=0n)throw "radius";let row=[];
 for(let p=0;p<n;p++){let [x,y,d]=P[p];let v=(x-cx*d)**2n+(y-cy*d)**2n-radius*d*d;
 if(v===0n || (v<0n)!==((p-j+n)%n<k))throw "true squared power";if(v<0n)row.push(p);counts.pointPowerChecks++;}
 counts.actualCircles++;let cg=Array(m).fill(0),sg=Array(m).fill(0);row.forEach(x=>{cg[Math.floor(x/s)]++;sg[x%m]++});
 let cc=cg.filter(x=>x>0&&x<s).length;counts.contiguousMaxCrossed=Math.max(counts.contiguousMaxCrossed,cc);if(cc>2)throw "arc cuts too many contiguous groups";
 if(!row.some(x=>x%s===0)){counts.contiguousResidualRows++;throw "whole contiguous group missing";}
 if(!row.some(x=>anchor.has(x))){nRes++;let v=sg.filter(x=>x>0&&x<s).length;maxMix=Math.max(maxMix,v);if(v<4)throw "bad contact";row.forEach(x=>chi.add(x));}
 if(j%k===0 && j+k<=n/2 && j+k<=n-m){row.forEach(x=>{if(anchor.has(x)||++loads[x]>1)throw "dual";charged.add(x);});pay++;}
 // every kth point is a true net; disjoint arcs starting at multiples of k supply a matching lower bound n/k
 if(!row.some(x=>x%k===0))throw "miss";
 }
 if(pay*k!==charged.size||charged.size<Math.min(n/2,n-m)-k+1)throw "charge";
 counts.shuffledResidualRows+=nRes;counts.shuffledExposedSites+=chi.size;counts.disjointDualRows+=pay;counts.dualLoadChecks+=n;counts.exactArcTransversals++;
 details.push({n,k,groupSize:s,groups:m,exactTau:n/k,shuffledResidual:nRes,exposedSites:chi.size,disjointDualValue:pay,chargedSites:charged.size,shuffledMaxCutGroups:maxMix});
 }
 }
 return {counts,details};
}
if(typeof module!=="undefined"&&require.main===module)console.log(JSON.stringify(replay(),null,2));
