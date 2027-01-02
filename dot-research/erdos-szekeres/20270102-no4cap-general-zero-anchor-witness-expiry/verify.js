'use strict';
const ck=(b,s='assert')=>{if(!b)throw Error(s)};
const P=[[0,0],[10,1],[100,0],[200,100],[201,100000],[202,90000],[203,81000],[400,-1],[500,1000000000],[600,1000000000000000]].map(p=>p.map(BigInt));
const D=4,E=[0,1,1,3,3,4,4,4,4,5],t=[1,1,1,1,4,4,3,1,1,1],n=P.length;
const area=(i,j,k)=>(P[j][0]-P[i][0])*(P[k][1]-P[i][1])-(P[j][1]-P[i][1])*(P[k][0]-P[i][0]);
for(let i=0;i<n;i++){ck(i===0||P[i][0]>P[i-1][0]);for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++)ck(area(i,j,k)!==0n)}
const ranks=sign=>Array.from({length:n},(_,s)=>{const A=Array.from({length:n},()=>Array(n).fill(-1)),R=Array(n).fill(0);for(let j=s+1;j<n;j++)A[s][j]=1;for(let j=s+1;j<n;j++)for(let i=s;i<j;i++)if(A[i][j]>0){R[j]=Math.max(R[j],A[i][j]);for(let k=j+1;k<n;k++)if(BigInt(sign)*area(i,j,k)>0n)A[j][k]=Math.max(A[j][k],A[i][j]+1)}return R});
const U=ranks(1),C=ranks(-1),u=P.map((_,i)=>Math.max(...U.map(a=>a[i]))),v=C.map(a=>Math.max(...a)),S=E.map((e,i)=>e-t[i]);ck(Math.max(...v)<=2);for(let i=0;i<n;i++){ck(E[i]>=u[i]&&D-S[i]>=v[i]);for(let j=i+1;j<n;j++)ck(E[j]-S[i]>=U[i][j]+C[i][j]-1)}
const A=Array.from({length:n},()=>Array(n).fill(0)),L=[],M=[];for(let i=n-1;i>=0;i--){L[i]=E[i];for(let j=i+1;j<n;j++)L[i]=Math.min(L[i],A[i][j]-1);M[i]=L[i];for(let h=0;h<i;h++){let z=E[i];for(let j=i+1;j<n;j++)z=Math.min(z,A[i][j]-1+(area(h,i,j)<0n?t[i]:0));M[i]=Math.max(M[i],A[h][i]=z)}}


ck(JSON.stringify(L)===JSON.stringify([0,0,1,2,0,1,2,3,4,5]));ck(JSON.stringify(M)===JSON.stringify([0,1,1,2,3,3,3,3,4,5]));
let H=[0,2,3,7,8,9],q=1,x=4,r=2,w=6;for(let y=0;y<=D+1;y++)ck(L[H[y]]===y&&M[H[y]]===y);ck(E[H[2]]===3&&S[H[2]]===2&&E[H[3]]===4&&S[H[3]]===3);
ck(S[q]===L[q]&&E[q]===M[q]&&L[x]===L[q]&&M[x]===3&&q<H[r]&&H[r]<x&&U[q][H[r]]===2&&A[q][x]>=r);
ck(U[q][w]===3&&C[q][w]===2&&area(q,x,w)<0n&&E[w]===M[w]+1&&S[w]===r-1);
let unit=128n,B=d=>unit>>BigInt(d+1),debt=B(3),credit=B(1)/2n;ck(debt<=credit);
console.log(JSON.stringify({n,D,lambda:L,e:M,tightZeroIndices:[3,7],actualTightExpiry:3,expiryRow:r,Aqx:A[q][x],witness:x,actualDouble:w,debt:String(debt),credit:String(credit),unit:String(unit)},null,2));
