
"use strict";
function ck(b,s=""){if(!b)throw Error(s)}
function fact(n){return n<2?1:n*fact(n-1)}
function choose(n,k){let p=1;for(let j=1;j<=k;j++)p=p*(n-j+1)/j;return p}
function rootRun(n){
 let m=(n-1)/2,root=Array.from({length:n},(_,i)=>i),can=p=>{let i=p.indexOf(0),q=p.slice(i).concat(p.slice(0,i)),r=[0].concat(q.slice(1).reverse()),a=q.join(","),b=r.join(",");return a<b?a:b};
 let rootKey=can(root),Q=[rootKey],D=new Map([[rootKey,0]]),hist={},odd=Infinity,edgeTwice=0,weightHist={},minNeighbors=0;let adj=(i,j)=>((j-i+n)%n)<=m;
 let shifts=[];function shift(v,s){if(v.length===n){if(s===0)shifts.push(v.slice());return}for(let z=-1;z<=1;z++)if(Math.abs(s+z)<=n-1-v.length){v.push(z);shift(v,s+z);v.pop()}}shift([],0);
 let metricChecks=0;
 function metric(p){let inv=Array(n);p.forEach((x,i)=>inv[x]=i);let best=Infinity;for(let a=0;a<n;a++)for(let s of [1,-1]){let P=inv.map(x=>(s*x+a+n)%n);let beta=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)beta.push([i,j,P[j]<P[i]?1:0]);for(let k of shifts){let sum=0;for(let [i,j,b] of beta){sum+=Math.abs(k[j]-k[i]-b);if(sum>=best)break}if(sum<best)best=sum}}return best}
 for(let h=0;h<Q.length;h++){let K=Q[h],d=D.get(K),p=K.split(",").map(Number),inv=Array(n);p.forEach((x,i)=>inv[x]=i);hist[d]=(hist[d]||0)+1;
  let w=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(adj(i,j)!==adj(inv[i],inv[j]))w++;w=Math.min(w,choose(n,2)-w);weightHist[w]=(weightHist[w]||0)+1;ck(d<=3*w&&w<=3*d,"Hamming comparability");
  if(w===3){minNeighbors++;ck(d===1,"only adjacent swaps are distance-three")}
  if(d===1)ck(w===3,"every adjacent swap is distance-three");
  if(n<=7||h%683===0||h===Q.length-1&&d>=10){ck(metric(p)===d,"affine metric");metricChecks++}
  let E=new Set;for(let i=0;i<n;i++){let q=p.slice(),j=(i+1)%n;[q[i],q[j]]=[q[j],q[i]];let B=can(q);E.add(B);if(!D.has(B)){D.set(B,d+1);Q.push(B)}else if((D.get(B)-d)%2===0)odd=Math.min(odd,D.get(B)+d+1)}
  ck(E.size===n,"degree");edgeTwice+=E.size
 }
 ck(Q.length===fact(n-1)/2&&minNeighbors===n,"type count / minimum degree");ck(m%2===0?odd===Infinity:odd===m*m,"odd girth");
 return {n,vertices:Q.length,edges:edgeTwice/2,degree:n,minNeighbors,hist,weightHist,diameter:Math.max(...Object.keys(hist).map(Number)),oddGirth:odd===Infinity?null:odd,metricChecks,balancedTernaryShifts:shifts.length}
}
function reflection(n){
 let m=(n-1)/2,o=m%2===1?m:m+1,a=(o+1)/2,c=(o-1)/2,b=n-o,k=[...Array(a).fill(0),...Array(b).fill(1),...Array(c).fill(2)];
 ck(k.reduce((s,i)=>s+i,0)===n-1);let f=k.map((x,i)=>-i+n*x),L=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)L+=Math.abs(Math.floor((f[j]-f[i])/n));ck(L===m*m,"reflection sharp");
 let g=f.slice(),steps=0;
 for(;;){let i=0;while(i<n-1&&g[i]<g[i+1])i++;if(i===n-1&&g[i]<g[0]+n)break;
  if(i===n-1){[g[n-1],g[0]]=[g[0]+n,g[n-1]-n]}else [g[i],g[i+1]]=[g[i+1],g[i]];steps++;ck(steps<=m*m,"affine descent")
 }
 ck(g.every((x,i)=>x===i)&&steps===m*m,"exact shortest reflection path");
 return {n,m,oddCount:o,counts:[a,b,c],length:L,descentSteps:steps}
}
let out={census:[5,7,9].map(rootRun),reflections:Array.from({length:24},(_,i)=>5+2*i).map(reflection)};console.log(JSON.stringify(out,null,2));