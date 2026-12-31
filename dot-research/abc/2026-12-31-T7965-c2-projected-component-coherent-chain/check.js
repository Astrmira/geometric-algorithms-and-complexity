'use strict';
// Actual cylinder sites and ordinary 3D ball intervals; independent component/gap and rare-step controls.
const B=BigInt,A=(x,m)=>{if(!x)throw Error(m);},sg=x=>x<0n?-1:x>0n?1:0,dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n),sub=(a,b)=>a.map((x,i)=>x-b[i]),norm=a=>dot(a,a),power=(p,c,r2)=>r2-norm(sub(p,c)),ab=x=>x<0n?-x:x;
let stats={banks:0,physicalSites:0,shortChordChecks:0,actualComponents:0,longestComponentShortestPath:0,projectedIntervalChecks:0,actualDescendantBalls:0,actualDescendantMemberships:0,crossingDescendants:0,ordinaryDescendants:0,maxMergedIntervals:0,widthShrinkCertificates:0};
for(let seed=0;seed<8;seed++){
 let q=4,n=64,groups=4,rr=200n,dd=2n**80n,common=1n,den=i=>rr*rr+i*i;
 for(let i=1n;i<=B(n);i++)common*=den(i);
 let R=common*dd,counts=[13+seed%5,17-seed%5,15,19];
 // With large physical z separation, each group sits in a tiny fixed-radius spherical cylinder layer.
 let P=[],col=[],step=2000n*R,cur=0;
 for(let g=0;g<groups;g++)for(let h=0;h<counts[g];h++){let i=B(++cur),f=common/den(i),x=(rr*rr-i*i)*f*dd,y=2n*rr*i*f*dd;
 let z=B(g)*step+B(h)*(common+1n);
 A(x*x+y*y===R*R,'actual common circular radius');P.push([x,y,z]);col.push(g);}
 stats.banks++;stats.physicalSites+=P.length;let diam=0n;
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let v=sub(P[i],P[j]),d=norm(v);if(d>diam)diam=d;}
 let edge=Array.from({length:n},()=>[]);
 let epsden=2n**50n;
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let v=sub(P[i],P[j]),d=norm(v);if(16n*d<=diam){A(v[2]*v[2]*epsden*epsden<=d,'true nearly planar short chord');edge[i].push(j);edge[j].push(i);stats.shortChordChecks++;}}
 let seen=new Set,comps=[];for(let i=0;i<n;i++)if(!seen.has(i)){let C=[i];seen.add(i);for(let k=0;k<C.length;k++)for(let j of edge[C[k]])if(!seen.has(j)){seen.add(j);C.push(j);}comps.push(C);}
 A(comps.length<=729,'dimension-volume component bound');stats.actualComponents+=comps.length;
 for(let C of comps)for(let i of C){let Q=[i],D=new Map([[i,0]]);for(let j=0;j<Q.length;j++)for(let k of edge[Q[j]])if(!D.has(k)){D.set(k,D.get(Q[j])+1);Q.push(k);}A(D.size===C.length,'component shortest paths');stats.longestComponentShortestPath=Math.max(stats.longestComponentShortestPath,...D.values());}
 let bounds=comps.map(C=>{let y=C.map(i=>P[i][2]).sort(sgSort);return[y[0],y[y.length-1]];}).sort((a,b)=>sg(a[0]-b[0]));function sgSort(a,b){return sg(a-b);}
 let merged=[];for(let v of bounds){if(merged.length&&v[0]<=merged[merged.length-1][1]){let e=merged[merged.length-1];if(v[1]>e[1])e[1]=v[1];}else merged.push(v.slice());}
 stats.maxMergedIntervals=Math.max(stats.maxMergedIntervals,merged.length);
 // Scalar projection a=z, convex anchor graph f=R²+a², width W exactly.
 function W(I){let a=P[I[0]][2],b=P[I[I.length-1]][2],s1=P[I[0]][2]+P[I[1]][2],s2=P[I[I.length-1]][2]+P[I[I.length-2]][2];return (b-a)*(s2-s1);}
 let totalW=W(P.map((_,i)=>i)),L=P[n-1][2]-P[0][2],cross=0;
 for(let at=0;at<n;at+=4){let I=Array.from({length:4},(_,i)=>at+i),lo=P[at][2],hi=P[at+3][2],sz=hi-lo;
 let center2=lo+hi,rad2=(hi-lo+1n)**2n+4n*R*R; // evaluate all in doubled physical coordinates
 for(let i=0;i<n;i++){let p=P[i].map(x=>2n*x);A((power(p,[0n,0n,center2],rad2)>0n)===(at<=i&&i<at+4),'actual collinear ordinary ball realizes this descendant interval');stats.actualDescendantMemberships++;}
 stats.actualDescendantBalls++;
 let hitMerged=merged.filter(([a,b])=>!(b<lo||a>hi));if(hitMerged.length>1){cross++;stats.crossingDescendants++;}else{stats.ordinaryDescendants++;
  A(hitMerged.length===1&&lo>=hitMerged[0][0]&&hi<=hitMerged[0][1],'descendant interval inside one merged component interval');
  A(sz*epsden< L,'exponential physical projection shrink in incoherent parent');stats.widthShrinkCertificates++;}
 A(W(I)*L<=totalW*sz,'actual convex slope range monotonicity');stats.projectedIntervalChecks++;}
 A(cross<=merged.length-1,'crossing child count by independent physical projection gaps');
}
let concentration={cases:0,exactStates:0,tailChecks:0};
function comb(n,k){if(k<0||k>n)return 0n;let a=1n;for(let j=1;j<=k;j++)a=a*B(n-j+1)/B(j);return a;}
for(let n of [12,18,24,30])for(let rule=0;rule<7;rule++){let M=new Map([['0,0',1n]]),g=4096n,success=3367n,h=Math.floor(n/3),k0=2;
 for(let j=0;j<n;j++){let R0=new Map;for(let [key,v] of M){let [a,b]=key.split(',').map(Number),bad=(a*7+b*3+j+rule)%(3+rule%3)!==0,yes=bad?success+B((a+b+j)%13):0n;
  let x=(a+Number(bad))+','+(b+1),y=(a+Number(bad))+','+b;
  if(yes>0n)R0.set(x,(R0.get(x)||0n)+v*yes);R0.set(y,(R0.get(y)||0n)+v*(g-yes));}
 M=R0;concentration.exactStates+=M.size;}
 let total=0n,target=0n;for(let [k,v] of M){total+=v;let [a,b]=k.split(',').map(Number);if(a>=h&&b<=k0)target+=v;}
 let bound=0n;for(let j=0;j<=k0;j++)bound+=comb(h,j)*success**B(j)*(g-success)**B(h-j);
 A(total===g**B(n)&&target*g**B(h)<=bound*total,'adaptive incoherent-parent shrink domination');concentration.tailChecks++;concentration.cases++;}
console.log(JSON.stringify({complete:true,physical:stats,adaptive:concentration},null,2));