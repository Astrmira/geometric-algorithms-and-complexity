'use strict';
const ck=(b,s='assert')=>{if(!b)throw Error(s)};
const P=[[0,0],[100000,0],[105000,6],[200000,100],[300000,300],[301000,150000000],[400000,401],[401000,20000000000],[401001,19000000000],[500000,602],[501000,200000000],[501001,200000300],[501002,200000601],[100000000,19800000000000],[120000000,1000000000000000000n]].map(p=>p.map(BigInt));
const D=6,E=[0,1,2,2,3,4,4,5,6,5,7,7,7,6,7],t=[1,1,1,1,1,2,1,5,5,1,5,4,3,1,1],n=P.length;
const area=(i,j,k)=>(P[j][0]-P[i][0])*(P[k][1]-P[i][1])-(P[j][1]-P[i][1])*(P[k][0]-P[i][0]);
for(let i=0;i<n;i++){ck(i===0||P[i][0]>P[i-1][0]);for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++)ck(area(i,j,k)!==0n)}
const ranks=sign=>Array.from({length:n},(_,s)=>{const A=Array.from({length:n},()=>Array(n).fill(-1)),R=Array(n).fill(0);for(let j=s+1;j<n;j++)A[s][j]=1;for(let j=s+1;j<n;j++)for(let i=s;i<j;i++)if(A[i][j]>0){R[j]=Math.max(R[j],A[i][j]);for(let k=j+1;k<n;k++)if(BigInt(sign)*area(i,j,k)>0n)A[j][k]=Math.max(A[j][k],A[i][j]+1)}return R});
const U=ranks(1),C=ranks(-1),u=P.map((_,i)=>Math.max(...U.map(a=>a[i]))),v=C.map(a=>Math.max(...a)),S=E.map((e,i)=>e-t[i]);ck(Math.max(...v)<=2);for(let i=0;i<n;i++){ck(E[i]>=u[i]&&D-S[i]>=v[i]);for(let j=i+1;j<n;j++)ck(E[j]-S[i]>=U[i][j]+C[i][j]-1)}
const A=Array.from({length:n},()=>Array(n).fill(0)),L=[],M=[];for(let i=n-1;i>=0;i--){L[i]=E[i];for(let j=i+1;j<n;j++)L[i]=Math.min(L[i],A[i][j]-1);M[i]=L[i];for(let h=0;h<i;h++){let z=E[i];for(let j=i+1;j<n;j++)z=Math.min(z,A[i][j]-1+(area(h,i,j)<0n?t[i]:0));M[i]=Math.max(M[i],A[h][i]=z)}}


ck(JSON.stringify(L)===JSON.stringify([0,1,1,2,3,2,4,1,2,5,3,4,5,6,7]));ck(JSON.stringify(M)===JSON.stringify([0,1,2,2,3,4,4,5,6,5,6,6,6,6,7]));
let H=[0,1,3,4,6,9,13,14],p=2,q=5,x=7;for(let r=0;r<=D+1;r++)ck(E[H[r]]===r&&L[H[r]]===r&&M[H[r]]===r&&t[H[r]]===1);
let rows=Array.from({length:D+2},()=>new Map());for(let i=0;i<n;i++){let d=M[i]-L[i];ck(!rows[L[i]].has(d));rows[L[i]].set(d,i)}
let exact=[];for(let i=0;i<n;i++)if(L[i]<D&&M[i]>L[i]&&S[i]===L[i]){ck(E[i]===M[i]);exact.push(i)}ck(JSON.stringify(exact)==='[2,5]');
ck(M[q]===4&&L[q]===2&&M[8]===6&&L[8]===2&&q<8&&U[q][H[4]]===1&&U[q][H[5]]===2&&U[q][H[6]]===4);
ck(!rows[3].has(1)&&q>H[3]);ck(U[p][H[3]]===2&&x>H[3]&&A[p][x]>=3&&L[x]===1&&M[x]===5);for(let j=H[2]+1;j<n;j++)ck(area(p,H[2],j)>0n);
let unit=256n,B=d=>unit>>BigInt(d+1),direct=B(2),native=B(4),hole=B(1);ck(direct===32n&&native===8n&&direct+native<=hole);
console.log(JSON.stringify({n,D,maxCap:Math.max(...v),unlockedAdjacentSource:q,lockedSource:p,actualFirstHole:[3,1],direct:String(direct),lateNativeWitness:x,native:String(native),combined:String(direct+native),actualCredit:String(hole),unit:String(unit)},null,2));
