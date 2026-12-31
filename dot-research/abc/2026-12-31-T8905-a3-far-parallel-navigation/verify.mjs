let assertions=0;function A(x,m='assertion'){assertions++;if(!x)throw Error(m)}
let seed=0x4b6628d2;function rand(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
function sqrtI(x){if(x<2n)return x;let y=1n<<BigInt(Math.ceil(x.toString(2).length/2));while(true){let z=(y+x/y)/2n;if(z>=y)return y;y=z}}
const scale=1000000000000n,ds=(a,b,D)=>BigInt(D*D+(a-b)*(a-b));
const rootLow=q=>sqrtI(q*scale*scale),rootHi=q=>{const l=rootLow(q);return l*l===q*scale*scale?l:l+1n};
let controls={banks:0,unitExt:0,mongePairs:0,crossSubsets:0,weightedDP:0,noncrossExt:0,allGraphSubsets:0,irregular:0};
for(let bank=0;bank<400;bank++){
 let m=1+rand(4),n=1+rand(4),aa=new Set(),bb=new Set();while(aa.size<m)aa.add(rand(18)-9);while(bb.size<n)bb.add(rand(18)-9);
 let X=[...aa].sort((a,b)=>a-b),Y=[...bb].sort((a,b)=>a-b),span=Math.max(X.at(-1)-X[0],Y.at(-1)-Y[0]),D=span+1+rand(5);if(bank%3===0)Y=Y.map(y=>y+1000);
 const actA=X.map(a=>Y.some(b=>X.every(c=>Math.abs(a-b)<=Math.abs(c-b)))),actB=Y.map(b=>X.some(a=>Y.every(c=>Math.abs(a-b)<=Math.abs(c-a))));
 const activeA=actA.filter(Boolean).length,activeB=actB.filter(Boolean).length,target=Math.max(activeA,activeB);A(activeA&&activeB);
 const E=[];for(let i=0;i<m;i++)for(let j=0;j<n;j++)E.push([i,j]);const C=X.map(a=>Y.map(b=>rootHi(ds(a,b,D))));
 let min=Infinity,minNC=Infinity,weighted=null,weightedNC=null,lowerOpt=null;
 for(let i=0;i<m;i++)for(let k=i+1;k<m;k++)for(let j=0;j<n;j++)for(let l=j+1;l<n;l++){
  const hi=rootHi(ds(X[i],Y[j],D))+rootHi(ds(X[k],Y[l],D)),lo=rootLow(ds(X[i],Y[l],D))+rootLow(ds(X[k],Y[j],D));A(hi<lo,'exact interval strict Monge actual lengths');controls.mongePairs++;
 }
 for(let mask=0;mask<2**E.length;mask++){
  const F=E.filter((_,k)=>(mask>>>k)&1),a=new Set(F.map(e=>e[0])),b=new Set(F.map(e=>e[1]));if(actA.some((v,i)=>v&&!a.has(i))||actB.some((v,j)=>v&&!b.has(j)))continue;
  let w=F.reduce((s,[i,j])=>s+C[i][j],0n),l=F.reduce((s,[i,j])=>s+rootLow(ds(X[i],Y[j],D)),0n);
  min=Math.min(min,F.length);if(weighted===null||w<weighted)weighted=w;if(lowerOpt===null||l<lowerOpt)lowerOpt=l;
  let nc=!F.some(([i,j])=>F.some(([k,l])=>i<k&&j>l));
  if(nc){minNC=Math.min(minNC,F.length);if(weightedNC===null||w<weightedNC)weightedNC=w}
  controls.crossSubsets++;
 }
 A(min===target&&minNC===target);controls.unitExt++;A(weighted===weightedNC);controls.noncrossExt++;
 // monotone edge sequence DP with actual rounded upper lengths, and active gap conditions.
 const dp=Array.from({length:m},()=>Array(n).fill(null));
 for(let i=0;i<m;i++)for(let j=0;j<n;j++){
  let q=null;if(!actA.slice(0,i).some(Boolean)&&!actB.slice(0,j).some(Boolean))q=C[i][j];
  for(let k=0;k<=i;k++)for(let l=0;l<=j;l++)if((k!==i||l!==j)&&dp[k][l]!==null&&!actA.slice(k+1,i).some(Boolean)&&!actB.slice(l+1,j).some(Boolean)){
   const v=dp[k][l]+C[i][j];if(q===null||v<q)q=v
  }dp[i][j]=q
 }
 let dpopt=null;for(let i=0;i<m;i++)for(let j=0;j<n;j++)if(dp[i][j]!==null&&!actA.slice(i+1).some(Boolean)&&!actB.slice(j+1).some(Boolean)){if(dpopt===null||dp[i][j]<dpopt)dpopt=dp[i][j]}
 A(dpopt===weightedNC&&dpopt>=lowerOpt&&dpopt-lowerOpt<=BigInt(m+n));controls.weightedDP++;
 if(activeA<m||activeB<n)controls.irregular++;
 // Independent actual geometric strict navigation feasibility of the chain + monotone active pairing.
 const P=X.map(y=>[0,y]).concat(Y.map(y=>[D,y])),N=m+n,DD=P.map(a=>P.map(b=>(a[0]-b[0])**2+(a[1]-b[1])**2)),F=[];
 for(let i=0;i<m-1;i++)F.push([i,i+1]);for(let j=0;j<n-1;j++)F.push([m+j,m+j+1]);
 const IA=actA.map((v,i)=>v?i:-1).filter(x=>x>=0),IB=actB.map((v,j)=>v?j:-1).filter(x=>x>=0);
 for(let k=0;k<target;k++)F.push([IA[Math.min(k,IA.length-1)],m+IB[Math.min(k,IB.length-1)]]);
 function valid(F){return P.every((_,i)=>P.every((_,t)=>i===t||F.some(([a,b])=>a===i?DD[b][t]<DD[i][t]:b===i?DD[a][t]<DD[i][t]:false)))}
 A(valid(F));A(F.length===N-2+target);
 // Full exhaustive independent graph optimum at all small banks N≤6.
 if(N<=6){const E=[];for(let i=0;i<N;i++)for(let j=i+1;j<N;j++)E.push([i,j]);let opt=N*(N-1)/2;
  for(let mask=0;mask<2**E.length;mask++){let F=E.filter((_,i)=>(mask>>>i)&1);if(F.length>=opt)continue;if(valid(F))opt=F.length;controls.allGraphSubsets++}
  A(opt===N-2+target)
 }
 controls.banks++;
}
console.log(JSON.stringify({assertions,controls},null,2));
