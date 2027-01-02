'use strict';
// finite sufficient debt-flow certificate for an actual weak-anchor stock.
// Every leaf is an actual vacant or double credit; no flow is a general theorem.
const ck=(b,s='assert')=>{if(!b)throw Error(s)};
function setup(P,E,t,D){
 P=P.map(p=>p.map(BigInt));const n=P.length,S=E.map((e,i)=>e-t[i]);
 const area=(i,j,k)=>(P[j][0]-P[i][0])*(P[k][1]-P[i][1])-(P[j][1]-P[i][1])*(P[k][0]-P[i][0]);
 for(let i=0;i<n;i++){ck(i===0||P[i][0]>P[i-1][0]);for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++)ck(area(i,j,k)!==0n,'GP')}
 const ranks=sign=>Array.from({length:n},(_,s)=>{const A=Array.from({length:n},()=>Array(n).fill(-1)),R=Array(n).fill(0);for(let j=s+1;j<n;j++)A[s][j]=1;for(let j=s+1;j<n;j++)for(let i=s;i<j;i++)if(A[i][j]>0){R[j]=Math.max(R[j],A[i][j]);for(let k=j+1;k<n;k++)if(BigInt(sign)*area(i,j,k)>0n)A[j][k]=Math.max(A[j][k],A[i][j]+1)}return R});
 const U=ranks(1),C=ranks(-1),u=P.map((_,i)=>Math.max(...U.map(a=>a[i]))),v=C.map(a=>Math.max(...a));ck(Math.max(...v)<=2);
 for(let i=0;i<n;i++){ck(E[i]>=u[i]&&D-S[i]>=v[i]&&t[i]>=1);for(let j=i+1;j<n;j++)ck(E[j]-S[i]>=U[i][j]+C[i][j]-1)}
 const A=Array.from({length:n},()=>Array(n).fill(0)),L=[],M=[];for(let i=n-1;i>=0;i--){L[i]=E[i];for(let j=i+1;j<n;j++)L[i]=Math.min(L[i],A[i][j]-1);M[i]=L[i];for(let h=0;h<i;h++){let z=E[i];for(let j=i+1;j<n;j++)z=Math.min(z,A[i][j]-1+(area(h,i,j)<0n?t[i]:0));M[i]=Math.max(M[i],A[h][i]=z)}}
 let rows=Array.from({length:D+2},()=>new Map());
 for(let i=0;i<n;i++){ck(L[i]>=0&&L[i]<=D+1&&M[i]>=L[i]&&M[i]<=E[i]&&S[i]<=L[i]);let d=M[i]-L[i];ck(!rows[L[i]].has(d));rows[L[i]].set(d,i);if(L[i]<D)ck(M[i]<=D&&[0,1].includes(L[i]-S[i])&&[0,1].includes(E[i]-M[i]))}
 for(let y=0;y<=D+1;y++){let h=rows[y].get(0);ck(h!==undefined&&L[h]===y&&M[h]===y&&E[h]===y&&t[h]===1);if(y>=D)ck(rows[y].size===1)}
 return {P,E,t,D,n,S,A,L,M,U,C,rows};
}

const X={"kind":"earliest-occupied-diversion-fail","P":[["0","0"],["1001","1000"],["100000","0"],["105000","6"],["200000","100"],["300000","300"],["301000","150000000"],["301001","139900000"],["350000","10000000"],["400000","401"],["401000","20000000000"],["401001","17000000000"],["500000","602"],["501001","200000300"],["501002","200000601"],["501003","200000903"],["501004","200001206"],["100000000","19800000000000"],["120000000","1000000000000000000"]],"D":6,"E":[0,2,1,2,2,3,4,5,5,4,5,6,5,7,7,7,7,6,7],"t":[1,2,1,1,1,1,4,5,3,1,6,6,1,6,5,4,3,1,1]};
const {E,t,D,n,S,A,L,M,U,C,rows}=setup(X.P,X.E,X.t,X.D),unit=1n<<BigInt(D+3),B=d=>Number(unit>>BigInt(d+1)),cr=[],ex=[];
for(let y=0;y<D;y++)for(let d=0;d<=D-y+1;d++){let i=rows[y].get(d),v=i===undefined?(d===D-y+1?2*B(d):B(d)):S[i]===y-1&&E[i]===M[i]+1?B(d)/2:0;if(v)cr.push({y,c:y+d,d,cap:v})}
for(let y=0;y<D;y++)for(let [d,i]of rows[y])if(d>0&&S[i]===y&&E[i]===M[i])ex.push(i);
function valid(q,x){let a=[];if(q>=x||S[q]!==L[q]||L[x]>L[q])return a;for(let r=L[q]+2;r<Math.min(M[x],D);r++){let h=rows[r].get(0);if(h<x&&U[q][h]===r-L[q]&&A[q][x]>=r)a.push(r)}return a}
const get=(y,d)=>cr.filter(z=>z.y===y&&z.d===d).map(z=>cr.indexOf(z));
function direct(q){return cr.filter(z=>z.y===L[q]&&z.c>M[q]&&!rows[z.y].has(z.d)||z.y>L[q]&&z.c===M[q]&&!rows[z.y].has(z.d)).map(z=>cr.indexOf(z))}
const memo=new Map();
function debt(q,x,r){let key=[q,x,r].join(',');if(memo.has(key))return memo.get(key);let k=M[x]-r,a=0,Z=new Set;while(a<=k&&rows[r].has(a))a++;for(let j=1;j<=Math.min(k,a-1);j++){let w=rows[r].get(j);if(w>x&&U[q][w]===M[w]-L[q]&&C[q][w]===2&&E[w]===M[w]+1)for(let u of get(r,j))Z.add(u);if(S[w]===r&&E[w]===M[w]&&w<x){for(let R of valid(w,x))for(let u of debt(w,x,R))Z.add(u);for(let u of direct(w))Z.add(u)}}if(a<=k)for(let u of get(r,a))Z.add(u);memo.set(key,[...Z]);return [...Z]}
const R=Array.from({length:D},(_,y)=>new Set(cr.map((z,i)=>z.y===y?i:-1).filter(i=>i>=0)));
for(let q of ex)for(let x=q+1;x<n;x++)for(let r of valid(q,x))for(let u of debt(q,x,r))R[L[q]].add(u);
let out=[];
for(let k=1;k<1<<ex.length;k++){let sel=ex.filter((q,i)=>k>>i&1),m=sel.reduce((s,q)=>s+B(M[q]-L[q]),0),grid=new Set,RH=new Set;for(let q of sel){for(let [z,j]of cr.map((z,j)=>[z,j]))if(z.y===L[q]||z.c===M[q])grid.add(j);for(let j of R[L[q]])RH.add(j)}for(let j of grid)RH.add(j);let cap=Z=>[...Z].reduce((s,i)=>s+cr[i].cap,0);out.push({sel,m,grid:cap(grid),RH:cap(RH)})}
ck(out.some(x=>x.m>x.grid));ck(out.every(x=>x.m<=x.RH));
console.log(JSON.stringify({n,D,unit:String(unit),exact:ex.map(q=>({q,y:L[q],c:M[q],b:B(M[q]-L[q])})),out,rowReach:R.map(s=>[...s].map(i=>[cr[i].y,cr[i].c,cr[i].cap]))},null,2));
