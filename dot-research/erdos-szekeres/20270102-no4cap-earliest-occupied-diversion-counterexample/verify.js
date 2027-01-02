'use strict';
const ck=(b,s='assert')=>{if(!b)throw Error(s)};
const P=[[0,0],[1001,1000],[100000,0],[105000,6],[200000,100],[300000,300],[301000,150000000],[301001,139900000],[350000,10000000],[400000,401],[401000,20000000000],[401001,17000000000],[500000,602],[501001,200000300],[501002,200000601],[501003,200000903],[501004,200001206],[100000000,19800000000000],[120000000,1000000000000000000n]].map(p=>p.map(BigInt));
const D=6,E=[0,2,1,2,2,3,4,5,5,4,5,6,5,7,7,7,7,6,7],t=[1,2,1,1,1,1,4,5,3,1,6,6,1,6,5,4,3,1,1],n=P.length;
const area=(i,j,k)=>(P[j][0]-P[i][0])*(P[k][1]-P[i][1])-(P[j][1]-P[i][1])*(P[k][0]-P[i][0]);
for(let i=0;i<n;i++){ck(i===0||P[i][0]>P[i-1][0]);for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++)ck(area(i,j,k)!==0n)}
const ranks=sign=>Array.from({length:n},(_,s)=>{const A=Array.from({length:n},()=>Array(n).fill(-1)),R=Array(n).fill(0);for(let j=s+1;j<n;j++)A[s][j]=1;for(let j=s+1;j<n;j++)for(let i=s;i<j;i++)if(A[i][j]>0){R[j]=Math.max(R[j],A[i][j]);for(let k=j+1;k<n;k++)if(BigInt(sign)*area(i,j,k)>0n)A[j][k]=Math.max(A[j][k],A[i][j]+1)}return R});
const U=ranks(1),C=ranks(-1),u=P.map((_,i)=>Math.max(...U.map(a=>a[i]))),v=C.map(a=>Math.max(...a)),S=E.map((e,i)=>e-t[i]);ck(Math.max(...v)<=2);for(let i=0;i<n;i++){ck(E[i]>=u[i]&&D-S[i]>=v[i]);for(let j=i+1;j<n;j++)ck(E[j]-S[i]>=U[i][j]+C[i][j]-1)}
const A=Array.from({length:n},()=>Array(n).fill(0)),L=[],M=[];for(let i=n-1;i>=0;i--){L[i]=E[i];for(let j=i+1;j<n;j++)L[i]=Math.min(L[i],A[i][j]-1);M[i]=L[i];for(let h=0;h<i;h++){let z=E[i];for(let j=i+1;j<n;j++)z=Math.min(z,A[i][j]-1+(area(h,i,j)<0n?t[i]:0));M[i]=Math.max(M[i],A[h][i]=z)}}



ck(JSON.stringify(L)===JSON.stringify([0,0,1,1,2,3,0,1,3,4,0,1,5,2,3,4,5,6,7]));ck(JSON.stringify(M)===JSON.stringify([0,2,1,2,2,3,4,4,4,4,5,6,5,6,6,6,6,6,7]));
let H=[0,2,4,5,9,12,17,18],a=1,p=3,q=6,z=8,b=7;for(let r=0;r<=D+1;r++)ck(E[H[r]]===r&&L[H[r]]===r&&M[H[r]]===r&&t[H[r]]===1);
ck([a,p,q].every(i=>S[i]===L[i]&&E[i]===M[i]));ck(L[q]===0&&M[q]===4&&L[10]===0&&M[10]===5&&q<10&&10<H[5]);
ck(U[q][H[4]]===3&&U[q][H[5]]===4&&U[q][H[6]]===6);
ck(U[a][H[3]]===3&&U[p][H[3]]===2&&q>H[3]&&b>q&&z>b&&area(a,p,H[2])>0n&&area(p,H[2],H[3])>0n);
let rows=Array.from({length:D+2},()=>new Map());for(let i=0;i<n;i++){let d=M[i]-L[i];ck(!rows[L[i]].has(d));rows[L[i]].set(d,i)}ck(rows[1].get(3)===b&&!rows[2].has(2)&&rows[3].get(1)===z&&!rows[2].has(1));
ck(L[z]===3&&M[z]===4&&E[z]===5&&S[z]===2);
for(let [g,x]of [[a,q],[p,q],[p,b]]){ck(U[g][z]===4-L[g]&&C[g][z]===2&&x<z&&area(g,x,z)<0n)}
// All three actual jobs have one singleton possible occupied sink (k=1).
let unit=256n,B=d=>unit>>BigInt(d+1),nativeQ=2n*B(4),nativeB=B(3),direct=B(4),double=B(1)/2n,directHole=B(2);
ck(nativeQ+nativeB===double&&nativeQ+nativeB+direct>double&&direct<=directHole);
console.log(JSON.stringify({n,D,maxCap:Math.max(...v),unlockedExact:q,realFirstHole:[2,2],earlierOccupiedConflict:[1,3],singletonSink:[3,1],nativeQ:String(nativeQ),nativeB:String(nativeB),earlyDirect:String(direct),earlyDemand:String(nativeQ+nativeB+direct),doubleCredit:String(double),continuedDirectHoleCredit:String(directHole),unit:String(unit)},null,2));
