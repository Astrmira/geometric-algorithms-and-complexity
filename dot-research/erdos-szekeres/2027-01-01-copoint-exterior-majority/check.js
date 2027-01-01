'use strict';
const assert=(b,m)=>{if(!b)throw Error(m||'check failed')};
function basis(a,d){let p=Array(d).fill(0),out=[];for(let x of a){let y=x;for(let k=d-1;k>=0;k--)if(y>>k&1){if(p[k])y^=p[k];else{p[k]=y;out.push(x);break;}}}return out;}
const rank=(a,d)=>basis(a,d).length;
function window(a,i,h){return Array.from({length:h},(_,j)=>a[(i+j+a.length)%a.length]);}
let C={instances:0,windows:0,deletions:0,independentLeaves:0,oddDimensionCounts:{}};
function witness(a,d){let m=a.length,h=(m+1)>>1;assert(m%2===1&&a.every(Boolean));for(let i=0;i<m;i++){let b=window(a,i,h);if(rank(b,d)<h){let j=1;while(rank(b.slice(0,j+1),d)===j+1)j++;assert(j<h);j=(i+j)%m;let first=(j-h+m)%m,last=(j-1+m)%m,I=window(a,first,h);assert(rank([...I,a[j]],d)===rank(I,d));let reduced=a.filter((v,k)=>k!==first&&k!==last);C.deletions++;return witness(reduced,d);}}let W=basis(a,d);if(W.length%2===0)W.pop();C.independentLeaves++;return W;}
function check(a,d){let W=witness(a,d),m=a.length,h=(m+1)>>1,k=W.length;assert(k>0&&k%2===1&&rank(W,d)===k);C.instances++;C.oddDimensionCounts[k]=(C.oddDimensionCounts[k]||0)+1;for(let i=0;i<m;i++){let b=window(a,i,h),intersection=k+rank(b,d)-rank([...W,...b],d);assert(2*intersection>k,JSON.stringify({a,W,i,intersection,d}));C.windows++;}}
for(let [d,m] of [[2,1],[2,3],[2,5],[2,7],[3,1],[3,3],[3,5],[4,1],[4,3]]){let a=Array(m).fill(1),v=2**d-1;function go(i){if(i===m){check(a,d);return;}for(a[i]=1;a[i]<=v;a[i]++)go(i+1);}go(0);}
let seed=712351;function rng(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%n;}
for(let d=3;d<=10;d++)for(let j=0;j<2000;j++){let m=3+2*rng(12),a=[];for(let i=0;i<m;i++){if(i&&rng(3)===0)a.push(a[rng(i)]||1);else if(i>1&&rng(3)===0){let v=a[rng(i)]^a[rng(i)];a.push(v||a[rng(i)]);}else a.push(1+rng(2**d-1));}check(a,d);}
const P=[[60,48],[82,61],[64,45],[95,87],[15,5],[97,33]];
function orient(a,b,c){return (b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);}
let det=[];for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)for(let k=j+1;k<6;k++){let v=orient(P[i],P[j],P[k]);assert(v!==0);det.push(v);}
const n=P.length;let CP=[];for(let a=0;a<n;a++){let S=new Set();for(let b=0;b<n;b++)if(a!==b){let pos=0,neg=0;for(let c=0;c<n;c++)if(c!==a){let d=orient(P[a],P[b],P[c]);if(d>=0)pos|=1<<c;if(d<=0)neg|=1<<c;}S.add(pos);S.add(neg);}let L=[...S];for(let s of L)if(!L.some(t=>s!==t&&(s&t)===s))CP.push([a,s]);}
const bank=[[0,54],[0,46],[0,24],[1,53],[1,29],[1,40],[2,43],[2,27],[2,48],[3,55],[4,47],[5,31]];
assert(JSON.stringify(CP)===JSON.stringify(bank));
const G=CP.map(x=>CP.map(y=>Boolean((x[1]>>y[0]&1)&&(y[1]>>x[0]&1))));
let clique=0;for(let mask=0;mask<(1<<CP.length);mask++){let I=CP.map((x,i)=>i).filter(i=>mask>>i&1);if(I.length>clique&&I.every(i=>I.every(j=>i===j||G[i][j])))clique=I.length;}assert(clique===4);
let cycle=[0,1,10,6,7,11,4,3,9];for(let i=0;i<9;i++)for(let j=i+1;j<9;j++)assert(G[cycle[i]][cycle[j]]===(j-i!==1&&j-i!==8));
let color=[0,0,0,1,1,0,2,3,0,4,2,3];for(let i=0;i<CP.length;i++)for(let j=i+1;j<CP.length;j++)assert(!G[i][j]||color[i]!==color[j]);
function inside(p,a,b,c){let s=[orient(a,b,p),orient(b,c,p),orient(c,a,p)];return s.every(x=>x>0)||s.every(x=>x<0);}
let fiveWitness=[];for(let omit=0;omit<6;omit++){let J=P.map((x,i)=>i).filter(i=>i!==omit),w;for(let i of J)for(let j of J)for(let k of J)for(let l of J)if(i!==j&&i!==k&&i!==l&&j<k&&k<l&&inside(P[i],P[j],P[k],P[l]))w=[i,j,k,l];assert(w);fiveWitness.push(w);}
const result={majority:C,integerGeometry:{P,det,CP,clique,cycle,color,fiveWitness}};
console.log(JSON.stringify(result,null,2));