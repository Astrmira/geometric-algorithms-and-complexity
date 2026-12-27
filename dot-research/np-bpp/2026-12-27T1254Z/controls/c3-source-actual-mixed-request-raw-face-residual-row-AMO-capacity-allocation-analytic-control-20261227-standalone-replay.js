// C3 analytic carrier, fixed formula; no randomized search. NodeJS standalone.
const result=
(()=>{"use strict";
const a=i=>i,u=i=>3+i,v=i=>6+i,P=j=>[j,1],Q=j=>[j,0];
const rows=[];
for(let i=0;i<3;i++)rows.push([P(a(i)),P(u(i)),P(v(i))]);
for(let i=0;i<3;i++)rows.push([Q(a(i)),P(u(i)),P(v(i))]);
rows.push([Q(a(0)),Q(a(1)),Q(a(2))]);
for(let i=0;i<3;i++)rows.push([Q(u(i)),P(u((i+1)%3)),P(u((i+2)%3))]);
for(let i=0;i<3;i++)rows.push([Q(v(i)),P(v((i+1)%3)),P(v((i+2)%3))]);
const sat=(w,r)=>r.some(([j,s])=>((w>>j)&1)===s);
const hit=w=>rows.filter(r=>sat(w,r)).length;
const assert=(p,msg)=>{if(!p)throw Error(msg)};
const deg=Array(9).fill(0);for(const r of rows){assert(new Set(r.map(x=>x[0])).size===3,"proper");r.forEach(([j])=>deg[j]++)}
const w0=7;assert(hit(w0)===9,"baseline");
const baseline=[0,1,2,7,8,9,10,11,12];assert(baseline.every(r=>sat(w0,rows[r])),"oldgood");
let fullMax=0,fullExact=0;for(let w=0;w<512;w++){const h=hit(w);fullMax=Math.max(h,fullMax);fullExact+=Number(h===rows.length)}
const score=(z,t)=>6+z.reduce((s,x,i)=>s+Math.max(1,x+t[i]),0);
let rawA=-1,rawK=999,legalMax=-1,rawCount=0,decodeChecks=0,anchorPoor=-1;
for(let mask=0;mask<64;mask++){
 const z=[0,1,2].map(i=>(mask>>i)&1),t=[0,1,2].map(i=>(mask>>(3+i))&1);
 const S=score(z,t),sum=z.reduce((x,y)=>x+y,0),K=Math.max(0,sum-1);
 if(S>rawA){rawA=S;rawK=K;rawCount=1}else if(S===rawA){rawK=Math.min(rawK,K);rawCount++}
 if(sum<=1){
   legalMax=Math.max(legalMax,S);
   for(let w=0;w<8;w++){
    const opts=z.every((x,i)=>{let root=(w>>i)&1;return root?z[i]+t[i]<=1:z[i]+t[i]>=1});
    if(opts){assert(hit(w)>=S,"actual root score");decodeChecks++}
   }
   if(!z[0]&&!z[2]&&!t[1]&&!t[2])anchorPoor=Math.max(anchorPoor,S);
 }
}
assert(rawA===12&&rawK===2&&legalMax===10,"full bank");
let rawASparse=-1,rawKSparse=999;
for(let mask=0;mask<16;mask++){
 const z=[0,1,2].map(i=>(mask>>i)&1),t=[(mask>>3)&1,0,0],S=score(z,t),K=Math.max(0,z.reduce((x,y)=>x+y,0)-1);
 if(S>rawASparse){rawASparse=S;rawKSparse=K}else if(S===rawASparse)rawKSparse=Math.min(rawKSparse,K)
}
assert(rawASparse===10&&rawKSparse===0&&anchorPoor===9,"poor anchor");
function maxflow(V, edges, s, t){
 const g=Array.from({length:V},()=>[]);
 for(const [u,v,c] of edges){let i=g[u].length,j=g[v].length;g[u].push({to:v,c,rev:j});g[v].push({to:u,c:0,rev:i})}
 let F=0;
 while(true){
   const parent=Array(V).fill(null),queue=[s];parent[s]=[-1,-1];
   for(let q=0;q<queue.length&&parent[t]===null;q++){const u=queue[q];for(let i=0;i<g[u].length;i++){const e=g[u][i];if(e.c>0&&parent[e.to]===null){parent[e.to]=[u,i];queue.push(e.to)}}}
   if(parent[t]===null)break;
   let d=1e9;for(let x=t;x!==s;){const [u,i]=parent[x];d=Math.min(d,g[u][i].c);x=u}
   for(let x=t;x!==s;){const [u,i]=parent[x],e=g[u][i];e.c-=d;g[x][e.rev].c+=d;x=u}F+=d
 }
 const residual=[];for(let u=0;u<V;u++)for(const e of g[u])if(e.c>0)residual.push([u,e.to,e.c]);
 return {F,residual}
}
const N=17,s=15,t=16,H=100,edges=[],hard=[];
for(let i=0;i<3;i++){
 let b=6+i,r1=9+2*i,r2=r1+1;
 edges.push([b,t,1],[s,r1,1],[s,r2,1]);
 const hd=[[r1,b,H],[r1,i,H],[r2,b,H],[r2,3+i,H]];edges.push(...hd);hard.push(...hd);
}
const f=maxflow(N,edges,s,t);assert(f.F===3,"raw flow");
const pinCost=1+f.residual.reduce((p,e)=>p+e[2],0);
const minDebits=[];
for(let k=-1;k<3;k++){
 const pins=[];for(let i=0;i<3;i++)pins.push(k===i?[s,i,pinCost]:[i,t,pinCost]);
 const g=maxflow(N,[...f.residual,...hard.map(([u,v])=>[u,v,pinCost]),...pins],s,t);
 minDebits.push(g.F);
}
assert(Math.min(...minDebits)===2,"allocated residual debit");
return {n:9,m:13,degree:deg,baselineSatisfied:hit(w0),rawStates:64,rawA,rawCount,rawK,legalMax,decodeChecks,sourceWords:512,fullMax,fullExact,rawASparse,rawKSparse,anchorPoor,rawFlow:f.F,residualArcIDs:f.residual.length,rowBPatternDebits:minDebits,certifiedUpper:rawA-Math.min(...minDebits)};
})()
;
console.log(JSON.stringify(result,null,2));
