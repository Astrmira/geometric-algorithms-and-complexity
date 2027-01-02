'use strict';
const ck=(b,s='assert')=>{if(!b)throw Error(s)};
const P=[[0,0],[1001,1000],[100000,0],[105000,6],[200000,100],[300000,300],[301000,150000000],[400000,401],[401000,20000000000],[500000,602],[501000,200000000],[501001,200000300],[501002,200000601],[501003,200000903],[501004,200001206],[100000000,19800000000000],[120000000,1000000000000000000n]].map(p=>p.map(BigInt));
const D=6,E=[0,2,1,2,2,3,4,4,5,5,7,7,7,7,7,6,7],t=[1,2,1,1,1,1,4,1,6,1,7,6,5,4,3,1,1],n=P.length;
const area=(i,j,k)=>(P[j][0]-P[i][0])*(P[k][1]-P[i][1])-(P[j][1]-P[i][1])*(P[k][0]-P[i][0]);
for(let i=0;i<n;i++){ck(i===0||P[i][0]>P[i-1][0]);for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++)ck(area(i,j,k)!==0n)}
const ranks=sign=>Array.from({length:n},(_,s)=>{const A=Array.from({length:n},()=>Array(n).fill(-1)),R=Array(n).fill(0);for(let j=s+1;j<n;j++)A[s][j]=1;for(let j=s+1;j<n;j++)for(let i=s;i<j;i++)if(A[i][j]>0){R[j]=Math.max(R[j],A[i][j]);for(let k=j+1;k<n;k++)if(BigInt(sign)*area(i,j,k)>0n)A[j][k]=Math.max(A[j][k],A[i][j]+1)}return R});
const U=ranks(1),C=ranks(-1),u=P.map((_,i)=>Math.max(...U.map(a=>a[i]))),v=C.map(a=>Math.max(...a)),S=E.map((e,i)=>e-t[i]);ck(Math.max(...v)<=2);for(let i=0;i<n;i++){ck(E[i]>=u[i]&&D-S[i]>=v[i]);for(let j=i+1;j<n;j++)ck(E[j]-S[i]>=U[i][j]+C[i][j]-1)}
const A=Array.from({length:n},()=>Array(n).fill(0)),L=[],M=[];for(let i=n-1;i>=0;i--){L[i]=E[i];for(let j=i+1;j<n;j++)L[i]=Math.min(L[i],A[i][j]-1);M[i]=L[i];for(let h=0;h<i;h++){let z=E[i];for(let j=i+1;j<n;j++)z=Math.min(z,A[i][j]-1+(area(h,i,j)<0n?t[i]:0));M[i]=Math.max(M[i],A[h][i]=z)}}


ck(JSON.stringify(L)===JSON.stringify([0,0,1,1,2,3,0,4,0,5,1,2,3,4,5,6,7]));ck(JSON.stringify(M)===JSON.stringify([0,2,1,2,2,3,4,4,5,5,6,6,6,6,6,6,7]));
let H=[0,2,4,5,7,9,15,16],a=1,p=3,q=6;for(let r=0;r<=D+1;r++)ck(E[H[r]]===r&&L[H[r]]===r&&M[H[r]]===r&&t[H[r]]===1);
ck([a,p,q].every(i=>S[i]===L[i]&&E[i]===M[i]));ck(L[a]===L[q]&&M[a]===2&&M[q]===4&&q<8&&L[8]===0&&M[8]===5);
ck(U[q][H[4]]===1&&U[q][H[5]]===2&&U[q][H[6]]===6);
let rows=Array.from({length:D+2},()=>new Map());for(let i=0;i<n;i++){let d=M[i]-L[i];ck(!rows[L[i]].has(d));rows[L[i]].set(d,i)}
ck(!rows[1].has(3)&&!rows[2].has(1)&&!rows[3].has(1));
ck(U[a][H[3]]===3&&U[p][H[3]]===2&&q>H[3]);ck(a<p&&p<H[2]&&area(a,p,H[2])>0n&&area(p,H[2],H[3])>0n);for(let j=p+1;j<n;j++)ck(area(a,p,j)>0n);for(let j=H[2]+1;j<n;j++)ck(area(p,H[2],j)>0n);
let unit=256n,B=d=>unit>>BigInt(d+1),native=2n*B(4),direct=B(4),other=B(5),hole=B(1);
ck(native===16n&&direct===8n&&native+direct+other<=hole);
console.log(JSON.stringify({n,D,maxCap:Math.max(...v),sameActualWitness:q,combinedSameTerminalMass:String(native+direct),combinedHoleDemand:String(native+direct+other),nativeEndpointDebt:{amount:String(native),initialRow:3,payment:'actual first hole'},directColumnDebt:{amount:String(direct),conflictRow:1,redirectRow:3,payment:'actual first hole'},otherRow3Debt:String(other),eachHoleCredit:String(hole),unit:String(unit)},null,2));
