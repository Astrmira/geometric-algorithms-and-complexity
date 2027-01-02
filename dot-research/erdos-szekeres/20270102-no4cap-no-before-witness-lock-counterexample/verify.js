'use strict';
const ck=(b,s='assert')=>{if(!b)throw Error(s)};
const P1=[[0,0],[10,1],[100,0],[200,100],[201,100000],[202,90000],[203,81000],[400,-1],[500,1000000000]], P2=[[0,0],[100,1],[101,10000],[102,9000],[200,100],[300,300],[301,10000000],[302,9000000],[303,8100000],[304,7300000],[500,0],[600,1000000000000]];
const L1=[0,0,1,2,0,1,2,3,4], M1=[0,1,1,2,3,3,3,3,4], L2=[0,1,0,1,2,3,0,1,2,3,4,5],M2=[0,1,2,2,2,3,4,4,4,4,4,5];
const cases=[
{kind:'single',P:P1,D:3,E:[0,1,1,2,3,4,4,3,4],t:[1,1,1,1,4,4,3,1,1],L:L1,M:M1,expected:[[0,4,2,1,4,'double']]},
{kind:'multi-no-peak',P:P2,D:4,E:[0,1,2,2,2,3,4,5,5,5,4,5],t:[1,1,2,2,1,1,4,5,4,3,1,1],L:L2,M:M2,expected:[[0,6,3,1,4,'double']]},
{kind:'neutral',P:P2,D:4,E:[0,1,2,2,2,3,4,5,5,5,4,5],t:[1,1,2,2,1,1,5,5,4,2,1,1],L:L2,M:M2,expected:[[0,6,3,2,2,'neutral-hole']]}
];

const P=[[0,-745199],[100,1],[101,10000],[200,100],[201,10000000],[300,300],[301,1500000],[302,1507455],[303,1514913],[10000,2000000000],[12000,1000000000000000]].map(p=>p.map(BigInt));
const D=4,E=[0,1,2,2,3,3,4,5,5,4,5],t=[1,1,2,1,4,1,4,4,3,1,1],n=P.length;
const area=(i,j,k)=>(P[j][0]-P[i][0])*(P[k][1]-P[i][1])-(P[j][1]-P[i][1])*(P[k][0]-P[i][0]);
for(let i=0;i<n;i++){ck(i===0||P[i][0]>P[i-1][0]);for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++)ck(area(i,j,k)!==0n)}
const ranks=sign=>Array.from({length:n},(_,s)=>{const A=Array.from({length:n},()=>Array(n).fill(-1)),R=Array(n).fill(0);for(let j=s+1;j<n;j++)A[s][j]=1;for(let j=s+1;j<n;j++)for(let i=s;i<j;i++)if(A[i][j]>0){R[j]=Math.max(R[j],A[i][j]);for(let k=j+1;k<n;k++)if(BigInt(sign)*area(i,j,k)>0n)A[j][k]=Math.max(A[j][k],A[i][j]+1)}return R});
const U=ranks(1),C=ranks(-1),u=P.map((_,i)=>Math.max(...U.map(a=>a[i]))),v=C.map(a=>Math.max(...a)),S=E.map((e,i)=>e-t[i]);ck(Math.max(...v)<=2);for(let i=0;i<n;i++){ck(E[i]>=u[i]&&D-S[i]>=v[i]);for(let j=i+1;j<n;j++)ck(E[j]-S[i]>=U[i][j]+C[i][j]-1)}
const A=Array.from({length:n},()=>Array(n).fill(0)),L=[],M=[];for(let i=n-1;i>=0;i--){L[i]=E[i];for(let j=i+1;j<n;j++)L[i]=Math.min(L[i],A[i][j]-1);M[i]=L[i];for(let h=0;h<i;h++){let z=E[i];for(let j=i+1;j<n;j++)z=Math.min(z,A[i][j]-1+(area(h,i,j)<0n?t[i]:0));M[i]=Math.max(M[i],A[h][i]=z)}}
ck(JSON.stringify(L)===JSON.stringify([0,1,0,2,0,3,1,2,3,4,5])&&JSON.stringify(M)===JSON.stringify([0,1,2,2,3,3,4,4,4,4,5]));const q=2,H=[0,1,3,5,9,10];ck(S[q]===L[q]&&E[q]===M[q]);for(let r=0;r<=D+1;r++)ck(E[H[r]]===r&&L[H[r]]===r&&M[H[r]]===r&&t[H[r]]===1);
ck(H[1]<q&&U[q][H[2]]===1&&U[q][H[3]]===2&&U[q][H[4]]===4);ck(q<4&&4<H[3]&&L[4]===L[q]&&M[4]>M[q]);console.log(JSON.stringify({n,D,lambda:L,e:M,weak:H,exactIndex:q,weakCupLengths:H.map(i=>U[q][i]),maxCap:Math.max(...v),laterNativeIndex:4,nominalE:2,earliestTightWeakIndex:4,noBeforeWitnessLock:true,W64:String(t.reduce((s,z)=>s+(64n>>BigInt(z)),0n))},null,2));
