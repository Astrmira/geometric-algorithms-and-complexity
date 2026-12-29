// Node 18+. Exact BigInt sweep, including tangent and multiway events; no numerical root solver.
const ok=(x,s)=>{if(!x)throw Error(s)},gcd=(a,b)=>b?gcd(b,a%b):a<0n?-a:a;
const rat=(n,d=1n)=>{let g=gcd(n,d);if(d<0n)g=-g;return [n/g,d/g]};
const cmp=([a,b],[c,d])=>a*d===c*b?0:a*d>c*b?1:-1,avg=([a,b],[c,d])=>rat(a*d+c*b,2n*b*d);
const rkey=q=>q.join("/");let seed=7813;const next=()=>seed=(Math.imul(seed,1664525)+1013904223)>>>0;
let tests=0,events=0,globalTies=0,adjacentTies=0,tangentAdjacent=0,multiGlobal=0,peakLifetimePairs=0,widthMax=0;
for(let trial=0;trial<300;trial++){let N=3+next()%11,m=[...Array(N).keys()].map(BigInt),b=m.map(()=>BigInt(next()%19)-9n);
for(let i=N-1;i>0;i--){let j=next()%(i+1);[m[i],m[j]]=[m[j],m[i]]}if(trial%7===0)b=m.map(x=>2n*x);
let qs=new Map(),lo=rat(-2n),hi=rat(2n);for(let i=0;i<N;i++)for(let j=i+1;j<N;j++){let q=rat(b[j]-b[i],m[i]-m[j]);qs.set(rkey(q),q)}qs.set(rkey(lo),lo);qs.set(rkey(hi),hi);
const asc=[...qs.values()].sort(cmp);const seq=[...asc.filter(q=>cmp(q,hi)<=0),...asc.filter(q=>cmp(lo,q)<=0&&cmp(q,hi)<0).reverse(),...asc.filter(q=>cmp(lo,q)<0)];
const init=seq[0],last=seq.at(-1),probes=[rat(init[0]-init[1],init[1]),...seq.slice(1).map((q,i)=>avg(q,seq[i])),rat(last[0]+last[1],last[1])];
const score=([x,y])=>m.map((a,i)=>a*x+b[i]*y),peak=a=>a.map((x,i)=>(!i||x>a[i-1])&&(i===N-1||x>a[i+1]));
const all=probes.map(q=>peak(score(q))),w=Math.max(...all.map(x=>x.filter(Boolean).length));widthMax=Math.max(w,widthMax);
let ids=Array(N).fill(-1),idx=0,I=new Set(),births=0;for(let j=0;j<all.length;j++){const A=all[j];for(let i=0;i<N;i++){if(A[i]&&ids[i]<0){ids[i]=idx++;if(j)births++}if(!A[i])ids[i]=-1}
 for(let i=0;i<N;i++)for(let z=i+1;z<N;z++)if(A[i]&&A[z])I.add([ids[i],ids[z]].join(","));}
let adj=0,Y=0;for(const q of seq){const a=score(q),mx=a.reduce((x,y)=>x>y?x:y),wins=a.filter(x=>x===mx).length,isAdj=a.slice(1).some((x,i)=>x===a[i]);
 if(isAdj){adj++;if(!cmp(q,lo)||!cmp(q,hi))tangentAdjacent++}if(wins>1)Y++;if(wins>2)multiGlobal++;}
ok(births<=3*(N-1),"births");ok(I.size<=w*(w-1)/2+births*(w-1),"lifetime overlap");ok(Y<=adj+3*I.size,"global tie count");ok(adj<=3*(N-1),"adjacent root bound");ok(Y<=(9*w-6)*(N-1)+3*w*(w-1)/2,"linear");tests++;events+=seq.length;globalTies+=Y;adjacentTies+=adj;peakLifetimePairs+=I.size;}
let families=0,oldNewSwitches=0,checkedCandidateSubsets=0,maximumPairs=0,vandermondeNonzero=0;const det=A=>A.length===1?A[0][0]:A[0].reduce((s,x,j)=>s+(j%2?-1n:1n)*x*det(A.slice(1).map(r=>r.filter((_,c)=>c!==j))),0n);
for(let n=3;n<=16;n++){for(let trial=0;trial<8;trial++){let t=-9n,S=[];for(let i=0;i<n;i++){t+=1n+BigInt(next()%5);S.push(t)}
let z=S.slice(1).map((a,i)=>16n*(a+S[i])),h=2n;const score=(i,x)=>-((x-32n*S[i])**4n);let D=[0n];
for(let i=0;i<n-1;i++)D.push(D[i]-(score(i+1,z[i]+h)-score(i,z[i]+h)));
const winners=(x,shift)=>{let v=S.map((_,i)=>score(i,x)+(shift?D[i]:0n)),a=v.reduce((x,y)=>x>y?x:y);return v.flatMap((t,i)=>a===t?[i]:[])};
for(let i=0;i<n-1;i++){for(let shift=0;shift<2;shift++){let p=z[i]+(shift?h:0n);ok(winners(p,shift).join(",")===[i,i+1].join(","),"switch");ok(winners(p-1n,shift).join(",")===String(i)&&winners(p+1n,shift).join(",")===String(i+1),"orientation");oldNewSwitches++;}}
const cnt=n-2;let opt=0;for(let mask=0;mask<2**cnt;mask++){let spanEnd,chosen=0,feasible=true;for(let j=0;j<cnt;j++)if(mask&(1<<j)){if(spanEnd!==undefined&&spanEnd>=z[j])feasible=false;spanEnd=z[j+1]+h;chosen++}if(feasible)opt=Math.max(opt,chosen);checkedCandidateSubsets++;}
ok(opt===Math.floor((n-1)/2),"exact alternating optimum");if(n>=5){let dd=det(S.slice(0,5).map(s=>[1n,4n*s,-6n*s*s,4n*s**3n,-(s**4n)]));ok(dd!==0n,"affine dimension");vandermondeNonzero++;}maximumPairs=Math.max(maximumPairs,opt);families++;}}
console.log(JSON.stringify({kineticPeakFamilies:tests,eventAbscissae:events,globalTieAbscissae:globalTies,adjacentTieAbscissae:adjacentTies,tangentAdjacentEvents:tangentAdjacent,atLeastThreeGlobalTies:multiGlobal,peakLifetimeOverlaps:peakLifetimePairs,maxTestedPeakWidth:widthMax,quarticNearestFamilies:families,fullRankDeterminants:vandermondeNonzero,exactOldNewSwitches:oldNewSwitches,markedSubsetsChecked:checkedCandidateSubsets,maxTestedExactPairOptimum:maximumPairs},null,2));