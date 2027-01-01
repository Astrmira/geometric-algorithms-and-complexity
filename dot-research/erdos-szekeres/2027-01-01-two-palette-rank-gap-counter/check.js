'use strict';
const A=(b,m)=>{if(!b)throw Error(m||'assert')};
const Z=[[2515,1553,1484],[922,837,1992],[2386,2925,1841],[1459,165,220],[122,3000,998],[54,1090,2530],[1713,253,1235],[2620,2133,1038],[2528,1710,2826],[2134,2934,134],[2294,2145,1967]];
const P=[[1n,0n,0n],[0n,1n,0n],[0n,0n,1n]].concat(Z.map(p=>p.map(z=>7n**BigInt(z))));
const sgn=x=>x>0n?1:x<0n?-1:0,det=(a,b,c)=>a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0]),o=(a,b,c)=>sgn(det(a,b,c));
let N=P.length,detChecks=0;for(let i=0;i<N;i++)for(let j=i+1;j<N;j++)for(let k=j+1;k<N;k++){A(o(P[i],P[j],P[k])!==0);detChecks++;}
function inside(p,a,b,c){let d=o(a,b,c);return d&&o(p,b,c)===d&&o(a,p,c)===d&&o(a,b,p)===d;}
let C=Array.from({length:N},()=>Array(N).fill(-1)),pairChecks=0;
for(let x=3;x<N;x++)for(let y=0;y<N;y++)if(x!==y){let q=y<3?y:Z[y-3].map((v,i)=>v-Z[x-3][i]).indexOf(Math.max(...Z[y-3].map((v,i)=>v-Z[x-3][i])));A([0,1,2].every(i=>i===q||P[y][q]*P[x][i]>4n*P[y][i]*P[x][q]));C[x][y]=q;pairChecks++;}
let contain=Array.from({length:N},()=>[]),triChecks=0;
for(let x=0;x<N;x++)for(let i=0;i<N;i++)for(let j=i+1;j<N;j++)for(let k=j+1;k<N;k++)if(x!==i&&x!==j&&x!==k){let v=inside(P[x],P[i],P[j],P[k]);if(v)contain[x].push((1<<i)|(1<<j)|(1<<k));if(x>=3)A(v===(new Set([C[x][i],C[x][j],C[x][k]]).size===3));else A(!v);triChecks++;}
let K=0,wit=[],subsets=0;for(let m=0;m<2**N;m++){let S=P.map((_,i)=>i).filter(i=>m>>i&1);if(S.every(x=>!contain[x].some(t=>(t&m)===t))&&S.length>K){K=S.length;wit=S;}subsets++;}A(K===7);
let order=Z.map((_,i)=>i+3).sort((a,b)=>sgn(P[a][1]*P[b][2]-P[b][1]*P[a][2]));let B=[{x:2,c:2}];for(let x of order)B.push({x,c:1},{x,c:2});B.push({x:1,c:1});
// cp contains other label iff its index not excluded class; anchors contain all others.
function contains(e,y){return e.x<3?y!==e.x:C[e.x][y]!==e.c&&e.x!==y;}
function adj(a,b){return contains(a,b.x)&&contains(b,a.x);}
let rank=B.map(()=>1),edgeChecks=0;for(let j=0;j<B.length;j++)for(let i=0;i<j;i++)if(adj(B[i],B[j])){rank[j]=Math.max(rank[j],rank[i]+1);edgeChecks++;}
let groups={};for(let i=0;i<order.length;i++){let l=rank[2*i+2],r=rank[2*i+1],k=l+','+r;A(l<=r);(groups[k]??=[]).push(order[i]-3);}
let V=groups['1,5'];A(V.length===4&&V.join(',')==='6,3,7,9');A(V.length>K-5+1);
console.log(JSON.stringify({K,Z,wit,detChecks,pairChecks,triChecks,subsets,edgeChecks,order:order.map(i=>i-3),rank,groups},null,2));