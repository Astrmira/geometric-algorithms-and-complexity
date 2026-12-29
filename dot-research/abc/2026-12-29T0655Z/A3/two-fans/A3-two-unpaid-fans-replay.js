// node 18+, no dependencies. Integer-coordinate distance orders, positive integer purchases.
// Exhaustive outerplanar completion compared with a two-sector + independent interval DP.
"use strict";
const ok=(b,m)=>{if(!b)throw Error(m)}, count=x=>{let k=0;while(x){x&=x-1;k++}return k},bit=x=>31-Math.clz32(x&-x);
const cross=([a,b],[c,d])=>a<c&&c<b&&b<d||c<a&&a<d&&d<b;
function trial(q,seed){let n=q.length,D=q.map(([x,y])=>q.map(([a,b])=>(x-a)**2+(y-b)**2)),e=[],idx=Array.from({length:n},()=>[]);for(let a=0;a<n;a++)for(let b=a+1;b<n;b++){idx[a][b]=idx[b][a]=e.length;e.push([a,b])}
 let maskN=1<<e.length, full=maskN-1, w=e.map(([a,b],j)=>seed%2?Math.ceil(Math.sqrt(D[a][b])*100):1+(37*j*j+13*seed*j+7*seed)%100),xc=e.map(u=>e.reduce((m,v,k)=>m|(cross(u,v)?1<<k:0),0));let rows=Array.from({length:n},(_,a)=>Array.from({length:n-1},(_,k)=>(a+1+k)%n).map(t=>({t,m:D[t].reduce((m,v,i)=>m|(v<D[t][a]?1<<idx[a][i]:0),0)})));
 // Oracle: score every noncrossing complete graph, propagate cheapest legal supersets by subset transform.
 const INF=1e9, price=new Int32Array(maskN), conflicts=new Int32Array(maskN), legalOpt=new Int32Array(maskN).fill(INF);
 for(let m=0;m<maskN;m++){if(m){let j=bit(m),s=m&(m-1);price[m]=price[s]+w[j];conflicts[m]=conflicts[s]|xc[j]}if(!(conflicts[m]&m)&&rows.every(R=>R.every(v=>v.m&m)))legalOpt[m]=price[m]}
 for(let k=0;k<e.length;k++)for(let m=0;m<maskN;m++)if(!(m>>k&1))legalOpt[m]=Math.min(legalOpt[m],legalOpt[m|1<<k]);
 function fan(a,base,allow){let R=rows[a].filter(r=>!(r.m&base)),N=R.length,dp=Array(N+1).fill(INF);dp[N]=0;let intervals=[];for(let j=0;j<e.length;j++)if(allow>>j&1){let hits=R.map((r,i)=>r.m>>j&1?i:-1).filter(i=>i>=0);if(hits.length){ok(hits.length===hits.at(-1)-hits[0]+1,"noninterval");intervals.push([hits[0],hits.at(-1),w[j]])}}for(let i=N-1;i>=0;i--)for(let [l,r,c] of intervals)if(l<=i&&i<=r)dp[i]=Math.min(dp[i],c+dp[r+1]);return dp[0]}
 let out={all:0,zero:0,one:0,two:0,twoFeasible:0,twoImpossible:0,requiresNewShared:0,separateBeatsShared:0};for(let base=0;base<maskN;base++){if(base&conflicts[base])continue;const S=rows.flatMap((R,i)=>R.some(r=>!(r.m&base))?[i]:[]);if(S.length>2)continue;out.all++;out[["zero","one","two"][S.length]]++;let ans=0;
 let [a,b]=S;if(a!==undefined&&b===undefined){let allow=e.reduce((m,u,j)=>m|((u.includes(a)&&!(base>>j&1)&&!(xc[j]&base))?1<<j:0),0);ans=fan(a,base,allow)}
 if(S.length===2){let j=idx[a][b],shared=1<<j,abIn=!!(base&shared),models=[INF,INF];let arcs=[[],[]];for(let v=(a+1)%n;v!==b;v=(v+1)%n)arcs[0].push(v);for(let v=(a-1+n)%n;v!==b;v=(v-1+n)%n)arcs[1].push(v);
 for(let buy=0;buy<=(abIn||xc[j]&base?0:1);buy++){let B=base|(buy?shared:0),bad=B|conflicts[B];for(let t0=0;t0<=arcs[0].length;t0++)for(let t1=0;t1<=arcs[1].length;t1++){let aa=0,bb=0;arcs.forEach((arc,k)=>arc.forEach((v,i)=>{let ix=i+1,t=k?t1:t0;if(ix<=t)aa|=1<<idx[a][v];if(ix>=t)bb|=1<<idx[b][v]}));let v=(buy?w[j]:0)+fan(a,B,aa&~bad)+fan(b,B,bb&~bad);models[buy]=Math.min(models[buy],v)}}
 ans=Math.min(...models);if(ans>=INF)out.twoImpossible++;else {out.twoFeasible++;if(!abIn&&models[1]<models[0])out.requiresNewShared++;if(!abIn&&!(xc[j]&base)&&models[0]<models[1])out.separateBeatsShared++}}
 ok((ans>=INF?INF:ans)===((legalOpt[base]>=INF)?INF:legalOpt[base]-price[base]),"mismatch bank="+seed+" base="+base)}
 return out}
let pool=[[[-11541,5768],[-10000,0],[1,-5770],[10000,-5000],[10000,0],[-1,5770]],[[-11542,5768],[-10000,0],[1,-5770],[10000,-5000],[10000,0],[-1,5770]],[[-1,12],[-23,0],[-20,-6],[8,-11],[23,-2],[23,0]],[[-7,1],[-5,-4],[3,-6],[7,0],[5,5],[-4,6]],[[5,0],[3,4],[-3,4],[-5,0],[-3,-4],[3,-4]],[[-3,4],[-2,1],[-1,0],[0,0],[1,1],[2,4]]];
let total={};for(let i=0;i<pool.length;i++)for(let j=0;j<2;j++){let a=trial(pool[i],2*i+j);for(let [k,v] of Object.entries(a))total[k]=(total[k]||0)+v}console.log(JSON.stringify({banks:2*pool.length,...total},null,2));