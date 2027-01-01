'use strict';
const A=(x,m)=>{if(!x)throw Error(m||'assert')};
const sign=x=>x>0n?1:x<0n?-1:0;
function det(a,b,c){return a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0]);}
function d(a,b,c){return sign(det(a,b,c));}
function inside(p,a,b,c){let s=d(a,b,c);return s!==0&&d(p,b,c)===s&&d(a,p,c)===s&&d(a,b,p)===s;}
let seed=5370131;function rng(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%n;}
let R={banks:0,innerLabels:0,triangles:0,pairClasses:0,subsets:0,copointSets:0,orderTransitivity:0,rankDistinct:0,chainUnionChecks:0,profile:[]};
const E=[[1n,0n,0n],[0n,1n,0n],[0n,0n,1n]];
for(let n=1;n<=9;n++)for(let rep=0;rep<9;rep++){
let Z,P;
for(let attempt=0;;attempt++){
 A(attempt<100000,'generation');Z=Array.from({length:n},()=>[rng(31),rng(31),rng(31)]);
 if(!Z.every((z,i)=>Z.every((w,j)=>i===j||new Set(z.map((x,k)=>w[k]-x)).size===3)))continue;
 P=E.concat(Z.map(z=>z.map(s=>7n**BigInt(s))));
 let gp=true;for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++)for(let k=j+1;k<P.length;k++)if(!d(P[i],P[j],P[k]))gp=false;
 if(gp)break;
}
let N=P.length,full=(1<<N)-1;
let cls=Array.from({length:N},()=>Array(N).fill(-1));
for(let i=3;i<N;i++)for(let j=0;j<N;j++)if(i!==j){
 let k;
 if(j<3)k=j;else{let diff=Z[j-3].map((z,x)=>z-Z[i-3][x]);k=diff.indexOf(Math.max(...diff));}
 cls[i][j]=k;
 for(let l=0;l<3;l++)if(l!==k)A(P[j][k]*P[i][l]>P[j][l]*P[i][k]);
 let anchors=[0,1,2].filter(x=>x!==k);
 if(j>=3)A(inside(P[i],P[j],P[anchors[0]],P[anchors[1]]));R.pairClasses++;
}
let contain=P.map(()=>[]);
for(let i=0;i<N;i++)for(let a=0;a<N;a++)for(let b=a+1;b<N;b++)for(let c=b+1;c<N;c++)if(i!==a&&i!==b&&i!==c){
 let v=inside(P[i],P[a],P[b],P[c]);if(v)contain[i].push((1<<a)|(1<<b)|(1<<c));
 if(i>=3)A(v===(new Set([cls[i][a],cls[i][b],cls[i][c]]).size===3));
 if(i<3)A(!v);R.triangles++;
}
let maxK=0,copointCount=0;
for(let mask=1;mask<=full;mask++){
 let pts=P.map((p,i)=>i).filter(i=>mask>>i&1),convex=pts.every(i=>!contain[i].some(t=>(t&mask)===t));
 if(convex)maxK=Math.max(maxK,pts.length);
 for(let i=3;i<N;i++)if(!(mask>>i&1)){
  let v=contain[i].some(t=>(t&mask)===t),pred=new Set(pts.map(j=>cls[i][j])).size===3;A(v===pred);R.subsets++;
 }
}
for(let i=3;i<N;i++){
 let anti=[];for(let mask=0;mask<=full;mask++)if(!(mask>>i&1)&&!contain[i].some(t=>(t&mask)===t)){
  let maximal=true;for(let j=0;j<N;j++)if(j!==i&&!(mask>>j&1)&&!contain[i].some(t=>(t&(mask|(1<<j)))===t))maximal=false;
  if(maximal)anti.push(mask);
 }
 let classes=[0,1,2].map(k=>P.reduce((s,p,j)=>s|(i!==j&&cls[i][j]!==k?(1<<j):0),0));
 A(anti.length===3&&classes.every(b=>anti.includes(b)));R.copointSets+=3;
}
const pairs=[[0,1],[0,2],[1,2]];
let rank=Array.from({length:n},()=>[]);
for(let [a,b] of pairs){
 const less=(i,j)=>i!==j&&cls[i+3][j+3]===a&&cls[j+3][i+3]===b;
 let order=Array.from({length:n},(_,i)=>i).sort((i,j)=>(Z[i][a]-Z[i][b])-(Z[j][a]-Z[j][b]));
 let rr=Array(n).fill(1),chains=Array.from({length:n},(_,i)=>[i]);
 for(let j of order)for(let i of order)if(less(i,j)&&rr[i]+1>rr[j]){rr[j]=rr[i]+1;chains[j]=[...chains[i],j];}
 for(let i=0;i<n;i++)for(let j=0;j<n;j++)for(let k=0;k<n;k++)if(less(i,j)&&less(j,k)){A(less(i,k));R.orderTransitivity++;}
 for(let i=0;i<n;i++){rank[i].push(rr[i]);A(rr[i]+2<=maxK);let mask=(1<<a)|(1<<b);for(let j of chains[i])mask|=1<<(j+3);A(P.every((p,k)=>!(mask>>k&1)||!contain[k].some(t=>(t&mask)===t)));R.chainUnionChecks++;}
}
A(new Set(rank.map(r=>r.join(','))).size===n);R.rankDistinct+=n;A(n<=(maxK-2)**3);
R.banks++;R.innerLabels+=n;R.profile.push([n,maxK,rank.map(r=>r.join('')).join(',')]);
}
console.log(JSON.stringify(R,null,2));