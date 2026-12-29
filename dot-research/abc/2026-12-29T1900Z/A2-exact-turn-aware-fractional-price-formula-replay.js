
'use strict';
function chk(x,s){if(!x)throw Error(s)}
// Edge weights in quarter units; objective in eighth units.
function wireDP(seq,a,b,Q=4){
 const W=Q+1;let dp=Array(W).fill(Infinity);dp[a]=2*a; // charge entering boundary edge
 for(let i=0;i<seq.length;i++){
  let nd=Array(W).fill(Infinity),kind=seq[i];
  for(let p=0;p<=Q;p++)for(let q=0;q<=Q;q++){
   let local=kind==="P"?2*Math.max(0,Q-p-q):2*Q*19-p-q;
   nd[q]=Math.min(nd[q],dp[p]+local+2*q);
  }dp=nd;
 }
 return dp[b];
}
const wireSizes=[];let wireChecks=0;
for(let q=1;q<=15;q+=2)for(let cuts=0;cuts<=4;cuts++){
 for(let r=0;r<=4;r++){
  let seq=Array(q).fill("P"),n=q;for(let i=0;i<cuts;i++){let j=(r*(i+1)+i*3)%(seq.length+1);seq.splice(j,0,"C");n+=38;}
  for(let a=0;a<=4;a++)for(let b=0;b<=4;b++){
   let k=(n-1)/2,exp=cuts?8*k+4+a+b:8*(k+1)+2*Math.max(0,a+b-4);
   chk(wireDP(seq,a,b)===exp,"wire formula");wireChecks++;
  }
  wireSizes.push({ordinary:q,cuts,placement:r});
 }
}
// Bipartite double flow with b in HALF units; max undirected fractional matching in QUARTER units.
function maxDouble(n,H,b){
 let N=2*n+2,s=2*n,t=s+1,C=Array.from({length:N},()=>Array(N).fill(0));
 for(let i=0;i<n;i++){C[s][i]=b[i];C[n+i][t]=b[i];}
 for(let [i,j]of H){C[i][n+j]=C[j][n+i]=2*n+1;}
 let flow=0;while(true){let prev=Array(N).fill(-1);prev[s]=s;let todo=[s];for(let i=0;i<todo.length&&prev[t]<0;i++)for(let v=0;v<N;v++)if(C[todo[i]][v]>0&&prev[v]<0){prev[v]=todo[i];todo.push(v);}
 if(prev[t]<0)break;let x=Infinity;for(let v=t;v!==s;v=prev[v])x=Math.min(x,C[prev[v]][v]);for(let v=t;v!==s;v=prev[v]){C[prev[v]][v]-=x;C[v][prev[v]]+=x;}flow+=x;
 }return flow;
}
function graphCase(G,mask){
 const n=G.n,H=G.e.filter((e,i)=>!(mask>>i&1)),d=Array(n).fill(0);for(let [u,v]of H){d[u]++;d[v]++}
 let b=d.map(x=>Math.max(0,x-1)),dual=maxDouble(n,H,b),bs=b.reduce((s,v)=>s+v,0),best=Infinity,count=0;
 // z in HALF units; F objective in QUARTER units.
 for(let zc=0;zc<3**n;zc++){let x=zc,z=Array(n);for(let i=0;i<n;i++){z[i]=x%3;x=Math.floor(x/3);}
  let f=z.reduce((s,x,i)=>s+(1-d[i])*x,0)+H.reduce((s,[u,v])=>s+2*Math.max(0,z[u]+z[v]-2),0);best=Math.min(best,f);count++;
 }
 chk(best===dual-2*bs,"graph matching formula");return{n,E:G.e.length,H:H.length,b:bs,quarterMu:dual,quarterF:best,enum:count};
}
const K4={n:4,e:[[0,1],[0,2],[0,3],[1,2],[1,3],[2,3]]};
const prism={n:6,e:[[0,1],[1,2],[2,0],[3,4],[4,5],[5,3],[0,3],[1,4],[2,5]]};
const cube={n:8,e:[]};for(let i=0;i<8;i++)for(let b=1;b<=4;b*=2){let j=i^b;if(i<j)cube.e.push([i,j]);}
const res=[];for(let G of [K4,prism])for(let mask=0;mask<2**G.e.length;mask++)res.push(graphCase(G,mask));
let seen=new Set([0,2**cube.e.length-1]),seed=941;while(seen.size<256){seed=(Math.imul(seed,1664525)+1013904223)>>>0;seen.add(seed%(2**cube.e.length));}
for(let mask of seen)res.push(graphCase(cube,mask));
const data={wireChecks,wireCases:wireSizes.length,graphs:res.length,halfIntegralEnumerations:res.reduce((s,x)=>s+x.enum,0),summary:res.reduce((s,x)=>{let k=x.n;if(!s[k])s[k]={cases:0,quarterMin:x.quarterF,quarterMax:x.quarterF};s[k].cases++;s[k].quarterMin=Math.min(s[k].quarterMin,x.quarterF);s[k].quarterMax=Math.max(s[k].quarterMax,x.quarterF);return s},{}),allTurn:res.filter(x=>x.H===0),noTurn:res.filter(x=>x.H===x.E)};
if(typeof console!=='undefined')console.log(JSON.stringify(data));data;