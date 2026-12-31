// Convex boundary navigation: interval automaton and triangulation DP, integer controls.
let seed=17261771, assertions=0;
function rand(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
function ck(x,m){assertions++;if(!x)throw Error(m)}
const stats={banks:0,collinearBanks:0,strictBanks:0,signed:0,forced:0,forbidden:0,ties:0,allMasks:0,triangulations:0,triMasks:0,planeMasks:0,navMasks:0,automatonSubsets:0,antiReverseChecks:0,leftInversions:0,states:0,joins:0,reducedStates:0,reducedMinPlus:0,throughExcluded:0,forcedCrossInfeasible:0};
function o(a,b,c){return(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])}
function d(a,b){return(a[0]-b[0])**2+(a[1]-b[1])**2}
function on(a,b,c){return o(a,b,c)===0&&Math.min(a[0],b[0])<=c[0]&&c[0]<=Math.max(a[0],b[0])&&Math.min(a[1],b[1])<=c[1]&&c[1]<=Math.max(a[1],b[1])}
function meet(a,b,c,d){return(o(a,b,c)*o(a,b,d)<0&&o(c,d,a)*o(c,d,b)<0)||on(a,b,c)||on(a,b,d)||on(c,d,a)||on(c,d,b)}
function hull(P){let p=[...new Map(P.map(q=>[q.join(","),q])).values()].sort((a,b)=>a[0]-b[0]||a[1]-b[1]),L=[],R=[];
 for(let a of p){while(L.length>1&&o(L.at(-2),L.at(-1),a)<=0)L.pop();L.push(a)}
 for(let a of p.slice().reverse()){while(R.length>1&&o(R.at(-2),R.at(-1),a)<=0)R.pop();R.push(a)}
 return L.slice(0,-1).concat(R.slice(0,-1))
}
function stock(b){let P;do{P=hull(Array.from({length:20},()=>[rand(101)-50,rand(101)-50]))}while(P.length<3);while(P.length>5+b%3)P.splice(rand(P.length),1);P=P.map(p=>p.map(x=>x*2));
 if(b%3===0){let i=rand(P.length),a=P[i],c=P[(i+1)%P.length];P.splice(i+1,0,[(a[0]+c[0])/2,(a[1]+c[1])/2]);stats.collinearBanks++}return P
}
function setup(P,signed){
 let n=P.length,E=[],by=new Map(),I=Array.from({length:n},()=>Array(n)),ties=false,conflicts=[];
 for(let s=0;s<n;s++)for(let v=0;v<n;v++)if(s!==v){
  let G=[];for(let j=1;j<n;j++){let t=(s+j)%n,a=d(P[v],P[t]),b=d(P[s],P[t]);if(a===b)ties=true;if(a<b)G.push(j)}
  ck(G.length>0,"self neighbor covered");I[s][v]=[G[0],G.at(-1)];ck(G.every((x,i)=>x===G[0]+i),"interval");
 }
 for(let s=0;s<n;s++)for(let i=1;i<n;i++)for(let j=i+1;j<n;j++){
 let a=I[s][(s+i)%n],b=I[s][(s+j)%n];stats.antiReverseChecks++;if(b[0]<a[0]){stats.leftInversions++;ck(b[1]>=a[1],"reverse intervals")}
 }
 for(let u=0;u<n;u++)for(let v=u+1;v<n;v++){
  if(P.some((p,t)=>t!==u&&t!==v&&on(P[u],P[v],p))){stats.throughExcluded++;continue}
  let e={u,v,bit:1<<E.length,w:signed?rand(13)-6:1+rand(9)};
  E.push(e);by.set(u+","+v,e);by.set(v+","+u,e);
 }
 for(let i=0;i<E.length;i++)for(let j=0;j<i;j++){let a=E[i],b=E[j];if([a.u,a.v].includes(b.u)||[a.u,a.v].includes(b.v))continue;if(meet(P[a.u],P[a.v],P[b.u],P[b.v]))conflicts.push(a.bit|b.bit)}
 let direct=P.map((a,u)=>P.map((b,v)=>E.reduce((m,e)=>{let t=e.u===u?e.v:(e.v===u?e.u:-1);return t>=0&&d(P[t],b)<d(a,b)?m|e.bit:m},0)));
 return {P,n,E,by,I,ties,conflicts,direct}
}
function update(A,s,v,p){let [l,r]=A.I[s][v];return l<=p+1?Math.max(p,r):p}
function automaton(A){
 let n=A.n;
 for(let s=0;s<n;s++)for(let mask=0;mask<1<<(n-1);mask++)for(let init=0;init<n;init++){
  let p=init,covered=Array(n).fill(false);for(let j=1;j<=init;j++)covered[j]=true;
  for(let j=1;j<n;j++)if(mask&(1<<(j-1))){let v=(s+j)%n;p=update(A,s,v,p);for(let i=1;i<n;i++)if(d(A.P[v],A.P[(s+i)%n])<d(A.P[s],A.P[(s+i)%n]))covered[i]=true}
  let exact=0;while(exact+1<n&&covered[exact+1])exact++;ck(p===exact,"automaton prefix");stats.automatonSubsets++;
 }
}
function plane(A,M){return !A.conflicts.some(c=>(M&c)===c)}
function nav(A,M){return A.direct.every((r,s)=>r.every((m,t)=>s===t||!!(m&M)))}
function cost(A,M){return A.E.reduce((z,e)=>z+((M&e.bit)?e.w:0),0)}
function brute(A,F,B){
 let best=Infinity;
 function evalmask(M){if((M&F)!==F||(M&B)||!plane(A,M))return;stats.planeMasks++;if(nav(A,M)){stats.navMasks++;best=Math.min(best,cost(A,M))}}
 if(A.n<=6){for(let M=0;M<1<<A.E.length;M++){stats.allMasks++;evalmask(M)}}
 else {let memo=new Map();function tri(i,j){let key=i+","+j;if(memo.has(key))return memo.get(key);let e=A.by.get(key),out=[];if(e){if(j===i+1)out=[e.bit];else for(let k=i+1;k<j;k++)if(o(A.P[i],A.P[k],A.P[j])>0)for(let L of tri(i,k))for(let R of tri(k,j))out.push(L|R|e.bit)}memo.set(key,out);return out}
  let seen=new Set();for(let T of tri(0,A.n-1)){stats.triangulations++;ck(plane(A,T),"tri plane");for(let M=T;;M=(M-1)&T){stats.triMasks++;if(!seen.has(M)){seen.add(M);evalmask(M)}if(M===0)break}}
 }
 return best
}
function solve(A,F,B){
 const n=A.n, maps=new Map();
 function key(a,b,c,d){return [a,b,c,d].join(",")}
 function add(map,S,M,c){let k=key(...S),old=map.get(k);if(!old||c<old.c)map.set(k,{S,M,c})}
 if(!plane(A,F)){stats.forcedCrossInfeasible++;return Infinity}
 function allowed(e){return e&&!A.conflicts.some(c=>(c&e.bit)&&((c^e.bit)&F))}
 for(let len=1;len<n;len++)for(let i=0;i+len<n;i++){
  let j=i+len,e=A.by.get(i+","+j),map=new Map();maps.set(i+","+j,map);if(!allowed(e))continue;
  for(let take=0;take<=1;take++)if(!(take&&B&e.bit)&&!(!take&&F&e.bit)){
   if(len===1){for(let a=0;a<n;a++)for(let c=0;c<n;c++){let b=take?update(A,i,j,a):a,d=take?update(A,j,i,c):c;add(map,[a,b,c,d],take?e.bit:0,take?e.w:0)}}
   else for(let k=i+1;k<j;k++)if(o(A.P[i],A.P[k],A.P[j])>0){
    let L=maps.get(i+","+k),R=maps.get(k+","+j),right=Array.from({length:n},()=>[]);
    for(let r of R.values())if(r.S[0]===0)right[r.S[1]].push(r);
    for(let l of L.values())if(l.S[3]===n-1){
     let [a,ci,ck0,bk]=l.S;for(let r of right[ck0]){
      let cj=r.S[2],d=r.S[3],b=take?update(A,i,j,ci):ci;stats.joins++;
      ck(!(l.M&r.M)&&!((l.M|r.M)&e.bit),"edge cost once");
      let M=l.M|r.M|(take?e.bit:0),c0=l.c+r.c+(take?e.w:0);
      for(let c=0;c<n;c++)if((take?update(A,j,i,c):c)===cj)add(map,[a,b,c,d],M,c0)
     }
    }
   }
  }
  stats.states+=map.size;
 }
 let ans=maps.get("0,"+(n-1)).get(key(0,n-1,0,n-1));if(!ans)return Infinity;
 ck((ans.M&F)===F&&!(ans.M&B),"constraints");ck(plane(A,ans.M),"dp plane");ck(nav(A,ans.M),"dp direct nav");ck(cost(A,ans.M)===ans.c,"exact price");
 return ans.c
}
function solveReduced(A,F,B){
 let n=A.n,maps=new Map();if(!plane(A,F))return Infinity;
 function allow(e){return e&&!A.conflicts.some(c=>(c&e.bit)&&((c^e.bit)&F))}
 function add(map,b,a,M,c){let key=b*n+a,old=map.get(key);if(!old||c<old.c)map.set(key,{b,a,M,c})}
 for(let len=1;len<n;len++)for(let i=0;i+len<n;i++){
 let j=i+len,e=A.by.get(i+","+j),D=new Map();maps.set(i+","+j,D);if(!allow(e))continue;
 if(len===1){for(let take=0;take<2;take++)if(!(take&&B&e.bit)&&!(!take&&F&e.bit)){let b=take?update(A,i,j,0):0;for(let a=0;a<n;a++)if((take?update(A,j,i,a):a)===n-1)add(D,b,a,take?e.bit:0,take?e.w:0)}}
 else for(let k=i+1;k<j;k++)if(o(A.P[i],A.P[k],A.P[j])>0){
 let L=maps.get(i+","+k),R=maps.get(k+","+j),P=new Map(),rr=Array.from({length:n},()=>[]);
 for(let r of R.values())rr[r.b].push(r);
 for(let l of L.values())for(let r of rr[l.a]){stats.reducedMinPlus++;ck(!(l.M&r.M),"reduced disjoint children");add(P,l.b,r.a,l.M|r.M,l.c+r.c)}
 for(let take=0;take<2;take++)if(!(take&&B&e.bit)&&!(!take&&F&e.bit)){
 let cand=Array.from({length:n},()=>[]);for(let x of P.values())cand[x.a].push(x);
 for(let a=0;a<n;a++){let cj=take?update(A,j,i,a):a;for(let x of cand[cj]){let b=take?update(A,i,j,x.b):x.b;ck(!(x.M&e.bit),"reduced side once");add(D,b,a,x.M|(take?e.bit:0),x.c+(take?e.w:0))}}
 }
 }
 stats.reducedStates+=D.size
 }
 let ans=maps.get("0,"+(n-1)).get((n-1)*n);if(!ans)return Infinity;ck(plane(A,ans.M)&&nav(A,ans.M)&&(ans.M&F)===F&&!(ans.M&B)&&cost(A,ans.M)===ans.c,"reduced reconstruction");return ans.c
}
const directStocks=[
 [[1,0],[0,10],[-1,0],[0,-10]],
 [[0,0],[2,0],[4,0],[4,3],[2,3],[0,3]],
 [[0,0],[1,0],[2,0],[3,0],[3,4],[0,4]],
 [[0,0],[3,0],[4,2],[3,4],[0,4],[-1,2]]
];
// first polygon listed CCW; others CCW.
for(let b=0;b<100;b++){
 let P=b<directStocks.length?directStocks[b]:stock(b),signed=b%3===0,A=setup(P,signed);
 automaton(A);
 let F=0,B=0;if(b===0){F=A.by.get("0,2").bit|A.by.get("1,3").bit;stats.forced++}if(b%5>=2){F=A.E[rand(A.E.length)].bit;stats.forced++;if(b%7===0)F|=A.E[rand(A.E.length)].bit}if(b%4>=2){let e=A.E[rand(A.E.length)];if(!(F&e.bit)){B=e.bit;stats.forbidden++}}
 let truth=brute(A,F,B),ans=solve(A,F,B);ck(truth===ans,"cost mismatch bank "+b+" "+JSON.stringify(P)+" got "+ans+" expected "+truth);ck(solveReduced(A,F,B)===truth,"reduced DP mismatch "+b);
 stats.banks++;if(!P.some((p,i)=>o(P[(i+P.length-1)%P.length],p,P[(i+1)%P.length])===0))stats.strictBanks++;if(signed)stats.signed++;if(A.ties)stats.ties++
}
console.log(JSON.stringify({...stats,assertions},null,2));