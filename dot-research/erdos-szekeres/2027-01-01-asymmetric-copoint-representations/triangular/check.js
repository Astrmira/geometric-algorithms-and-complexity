'use strict';
const A=(x,m)=>{if(!x)throw Error(m||'check failed')};
const P=[[60,48],[82,61],[64,45],[95,87],[15,5],[97,33]];
const o=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);
for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)for(let k=j+1;k<6;k++)A(o(P[i],P[j],P[k])!==0);
let C=[];for(let i=0;i<6;i++){let S=new Set;for(let j=0;j<6;j++)if(j!==i){let a=0,b=0;for(let k=0;k<6;k++)if(k!==i){let v=o(P[i],P[j],P[k]);if(v>=0)a|=1<<k;if(v<=0)b|=1<<k;}S.add(a);S.add(b);}for(let x of S)if(![...S].some(y=>x!==y&&(x&y)===x))C.push([i,x]);}
A(JSON.stringify(C)===JSON.stringify([[0,54],[0,46],[0,24],[1,53],[1,29],[1,40],[2,43],[2,27],[2,48],[3,55],[4,47],[5,31]]));
const adj=(i,j)=>Boolean((C[i][1]>>C[j][0]&1)&&(C[j][1]>>C[i][0]&1));
let K=0;for(let m=0;m<2**C.length;m++){let q=C.map((c,i)=>i).filter(i=>m>>i&1);if(q.length>K&&q.every(i=>q.every(j=>i===j||adj(i,j))))K=q.length;}A(K===4);
const G=[[0,1],[3,4],[6,7]],H=[9,10,11];
let bipartite=0,hullWitness=0,hh=0;
for(let i=0;i<3;i++)for(let j=i+1;j<3;j++)for(let x of G[i])for(let y of G[j]){A(adj(x,y));bipartite++;}
for(let g of G)for(let h of H){A(g.some(c=>adj(c,h)));hullWitness++;}
for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){A(adj(H[i],H[j]));hh++;}
let color=[0,0,0,1,1,0,2,3,0,4,2,3];for(let i=0;i<C.length;i++)for(let j=i+1;j<C.length;j++)A(!adj(i,j)||color[i]!==color[j]);
let orders=0,rankCases=0,triangleChecks=0;
function check(order){orders++;let pos=order.map((x,i)=>order.indexOf(i));for(let mask=0;mask<8;mask++){let r=[0,1,2].map(i=>1+(mask>>i&1));rankCases++;if(r.reduce((a,b)=>a+b)>4)continue;let labels=[...r.map((v,i)=>v===1?i:-1).filter(x=>x>=0),3,4,5];A(labels.length>=5);let g=labels.map(x=>x<3?G[x]:[H[x-3]]);for(let i=0;i<labels.length;i++)for(let j=i+1;j<labels.length;j++){A(g[i].some(x=>g[j].some(y=>adj(x,y))));A(pos[labels[i]]!==pos[labels[j]]);triangleChecks++;}}}
function perms(a,i){if(i===a.length){check(a);return;}for(let j=i;j<a.length;j++){[a[i],a[j]]=[a[j],a[i]];perms(a,i+1);[a[i],a[j]]=[a[j],a[i]];}}perms([0,1,2,3,4,5],0);
console.log(JSON.stringify({K,C,bipartite,hullWitness,hh,orders,rankCases,triangleChecks,color},null,2));