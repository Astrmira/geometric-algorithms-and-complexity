'use strict';
const ck=(b,s='assert')=>{if(!b)throw Error(s)};
const P=[[0,0],[100000,0],[105000,6],[106000,150000000],[200000,100],[201000,50500000],[300000,300],[400000,401],[401000,50000000000],[401001,46000000000],[500000,602],[501000,200000000],[501001,200000500],[501002,200001001],[501003,200001503],[100000000,17000000000000],[120000000,1000000000000000000n]].map(p=>p.map(BigInt));
const D=6,E=[0,1,2,4,2,3,3,4,5,5,5,7,7,7,7,6,7],t=[1,1,2,4,1,3,1,1,6,5,1,6,5,4,3,1,1],n=P.length;
const area=(i,j,k)=>(P[j][0]-P[i][0])*(P[k][1]-P[i][1])-(P[j][1]-P[i][1])*(P[k][0]-P[i][0]);
for(let i=0;i<n;i++){ck(i===0||P[i][0]>P[i-1][0]);for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++)ck(area(i,j,k)!==0n)}
const ranks=sign=>Array.from({length:n},(_,s)=>{const A=Array.from({length:n},()=>Array(n).fill(-1)),R=Array(n).fill(0);for(let j=s+1;j<n;j++)A[s][j]=1;for(let j=s+1;j<n;j++)for(let i=s;i<j;i++)if(A[i][j]>0){R[j]=Math.max(R[j],A[i][j]);for(let k=j+1;k<n;k++)if(BigInt(sign)*area(i,j,k)>0n)A[j][k]=Math.max(A[j][k],A[i][j]+1)}return R});
const U=ranks(1),C=ranks(-1),u=P.map((_,i)=>Math.max(...U.map(a=>a[i]))),v=C.map(a=>Math.max(...a)),S=E.map((e,i)=>e-t[i]);ck(Math.max(...v)<=2);for(let i=0;i<n;i++){ck(E[i]>=u[i]&&D-S[i]>=v[i]);for(let j=i+1;j<n;j++)ck(E[j]-S[i]>=U[i][j]+C[i][j]-1)}
const A=Array.from({length:n},()=>Array(n).fill(0)),L=[],M=[];for(let i=n-1;i>=0;i--){L[i]=E[i];for(let j=i+1;j<n;j++)L[i]=Math.min(L[i],A[i][j]-1);M[i]=L[i];for(let h=0;h<i;h++){let z=E[i];for(let j=i+1;j<n;j++)z=Math.min(z,A[i][j]-1+(area(h,i,j)<0n?t[i]:0));M[i]=Math.max(M[i],A[h][i]=z)}}


ck(JSON.stringify(L)===JSON.stringify([0,1,1,0,2,1,3,4,0,1,5,2,3,4,5,6,7]));ck(JSON.stringify(M)===JSON.stringify([0,1,2,4,2,3,3,4,5,5,5,6,6,6,6,6,7]));
let H=[0,1,4,6,7,10,15,16],q=3;for(let r=0;r<=D+1;r++)ck(E[H[r]]===r&&L[H[r]]===r&&M[H[r]]===r&&t[H[r]]===1);ck(S[q]===L[q]&&E[q]===M[q]&&L[8]===0&&M[8]===5);
let ex=[];for(let i=0;i<n;i++)if(L[i]<D&&M[i]>L[i]&&S[i]===L[i]){ck(E[i]===M[i]);ex.push(i)}ck(JSON.stringify(ex)==='[3]');for(let r=1;r<=M[q]+1;r++)ck(U[q][H[r]]<r);ck(U[q][H[6]]===6);
let rows=Array.from({length:D+2},()=>new Map());for(let i=0;i<n;i++){let d=M[i]-L[i];ck(!rows[L[i]].has(d));rows[L[i]].set(d,i)}
let z=q,s=0,c=M[q],bends=[],hole;
while(true){
 let r=s+1;while(r<c&&rows[r].has(c-r)){let w=rows[r].get(c-r);ck(z<w&&M[z]===M[w]);z=w;r++}
 ck(r<c);let a=c-r,b=0;while(rows[r].has(b))b++;
 if(a===b&&z<rows[r].get(a-1)){let w=rows[r].get(a-1);ck(L[w]===r&&M[w]===c-1&&A[z][w]===r);for(let j=w+1;j<n;j++)ck(area(z,w,j)>0n);bends.push({hole:[r,a],from:z,to:w,oldColumn:c,newColumn:c-1});z=w;s=r;c=c-1;continue}
 hole=[r,a];break;
}
ck(JSON.stringify(bends)==='[{"hole":[1,3],"from":3,"to":5,"oldColumn":4,"newColumn":3}]'&&JSON.stringify(hole)==='[2,1]');
let unit=256n,B=d=>unit>>BigInt(d+1),demand=B(M[q]),credit=B(hole[1]);ck(demand===8n&&credit===64n&&demand<=credit);
console.log(JSON.stringify({n,D,maxCap:Math.max(...v),unlockedExact:q,firstTightWeak:6,bends,terminalActualHole:hole,demand:String(demand),credit:String(credit),unit:String(unit)},null,2));
