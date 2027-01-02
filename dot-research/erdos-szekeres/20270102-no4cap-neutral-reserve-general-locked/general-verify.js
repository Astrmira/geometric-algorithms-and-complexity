'use strict';
const ck=(b,s='assert')=>{if(!b)throw Error(s)};
const P=[[0,0],[10,1],[100,0],[200,100],[201,20000000],[202,18000000],[300,10000000],[301,10200000],[600,-1],[601,65000000],[602,10000000000],[603,9990000000],[604,9981000000],[2000,38000000000],[3000,1000000000000000000n]].map(p=>p.map(BigInt));
const D=5,E=[0,1,1,2,4,5,4,5,3,4,5,6,6,5,6],t=[1,1,1,1,5,5,3,3,1,1,4,4,3,1,1],n=P.length;
const area=(i,j,k)=>(P[j][0]-P[i][0])*(P[k][1]-P[i][1])-(P[j][1]-P[i][1])*(P[k][0]-P[i][0]);
for(let i=0;i<n;i++){ck(i===0||P[i][0]>P[i-1][0]);for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++)ck(area(i,j,k)!==0n)}
// independent longest monotone path DP, fixed start and penultimate vertex
const ranks=sign=>Array.from({length:n},(_,s)=>{const A=Array.from({length:n},()=>Array(n).fill(-1)),R=Array(n).fill(0);for(let j=s+1;j<n;j++)A[s][j]=1;for(let j=s+1;j<n;j++)for(let i=s;i<j;i++)if(A[i][j]>0){R[j]=Math.max(R[j],A[i][j]);for(let k=j+1;k<n;k++)if(BigInt(sign)*area(i,j,k)>0n)A[j][k]=Math.max(A[j][k],A[i][j]+1)}return R});
const U=ranks(1),C=ranks(-1),u=P.map((_,i)=>Math.max(...U.map(a=>a[i]))),v=C.map(a=>Math.max(...a)),S=E.map((e,i)=>e-t[i]);ck(Math.max(...v)<=2);for(let i=0;i<n;i++){ck(E[i]>=u[i]&&D-S[i]>=v[i]);for(let j=i+1;j<n;j++)ck(E[j]-S[i]>=U[i][j]+C[i][j]-1)}
const A=Array.from({length:n},()=>Array(n).fill(0)),L=[],M=[];for(let i=n-1;i>=0;i--){L[i]=E[i];for(let j=i+1;j<n;j++)L[i]=Math.min(L[i],A[i][j]-1);M[i]=L[i];for(let h=0;h<i;h++){let z=E[i];for(let j=i+1;j<n;j++)z=Math.min(z,A[i][j]-1+(area(h,i,j)<0n?t[i]:0));M[i]=Math.max(M[i],A[h][i]=z)}}
ck(JSON.stringify(L)===JSON.stringify([0,0,1,2,0,1,2,2,3,4,2,3,4,5,6]));ck(JSON.stringify(M)===JSON.stringify([0,1,1,2,4,4,3,4,3,4,5,5,5,5,6]));
const rows=Array.from({length:D+2},()=>new Map());for(let i=0;i<n;i++){let d=M[i]-L[i];ck(!rows[L[i]].has(d));rows[L[i]].set(d,i);if(L[i]<D){ck(M[i]<=D&&[0,1].includes(L[i]-S[i])&&[0,1].includes(E[i]-M[i]))}}
for(let y=0;y<=D+1;y++){let h=rows[y].get(0);ck(h!==undefined&&E[h]===y&&t[h]===1);if(y>=D)ck(rows[y].size===1)}
const ex=[],neu=[];for(let i=0;i<n;i++)if(M[i]>L[i]&&S[i]===L[i]){if(E[i]===M[i])ex.push(i);else neu.push(i)}ck(JSON.stringify(ex)==='[1]'&&JSON.stringify(neu)==='[7]');
const expiry=new Map([[1,2],[7,4]]);for(let q of [...ex,...neu]){let y=L[q],c=M[q],r=expiry.get(q),h=rows[r-1].get(0),g=rows[r].get(0);ck(y+2===r&&r<=c+1&&q<h&&h<g&&area(q,h,g)>0n&&U[q][g]===r-y);if(neu.includes(q))ck(rows[y].get(c-y+1)===10&&!rows[y+1].has(c-y-1))}
const unit=256n,B=d=>unit>>BigInt(d+1),used=new Map(),queue=Array.from({length:D},()=>[]),generated=new Set();let V0=0n,V1=0n,J0=0n,J1=0n,Mpay=0n,Cpay=0n;
const use=(r,d,m)=>{let k=r+':'+d;used.set(k,(used.get(k)||0n)+m)};
function tailReserve(q,kind){let y=L[q],d=M[q]-y,mass=0n;
 for(let j=d+1;j<=D-y;j++){let w=B(j);mass+=w;if(rows[y].has(j)){let x=rows[y].get(j),r=expiry.get(q);ck(!generated.has(x)&&r<D&&x>rows[r].get(0));generated.add(x);queue[r].push({q,x,w,kind});if(kind==='initial')J0+=w;else J1+=w;}else{use(y,j,w);if(kind==='initial')V0+=w;else V1+=w;}}
 let j=D-y+1,w=2n*B(j);mass+=w;use(y,j,w);if(kind==='initial')V0+=w;else V1+=w;ck(mass===B(d));return mass;}
const bonus=tailReserve(ex[0],'initial');let activated=new Set(),flow=[];
for(let r=0;r<D;r++){let incoming=queue[r],reserveMass=0n,neutral=-1;for(let j of incoming){let {q,x,w,kind}=j,k=M[x]-r,h=rows[r].get(0);ck(r>=L[x]+2&&q<x&&x>h&&S[q]===L[q]&&U[q][h]===r-L[q]);for(let a=0;a<=k;a++)ck(rows[r].has(a),'fixture uses occupied right target');let z=rows[r].get(k);ck(x<z&&U[q][z]===M[z]-L[q]&&C[q][z]===2&&E[z]===M[z]+1&&w<=B(k)/2n);if(S[z]===r){ck(z===neu[0]&&rows[r].has(k+1));reserveMass+=w;neutral=z;flow.push({origin:L[x],witness:x,target:r,offset:k,mass:String(w),sink:'reserve',createdBy:kind})}else{ck(S[z]===r-1);use(r,k,w);Cpay+=w;flow.push({origin:L[x],witness:x,target:r,offset:k,mass:String(w),sink:'double',createdBy:kind})}}
 if(reserveMass){ck(neutral>=0&&!activated.has(neutral));activated.add(neutral);Mpay+=reserveMass;ck(tailReserve(neutral,'reserve')>=reserveMass);}}
ck(activated.size===1&&generated.size===2&&J0===8n&&J1===16n&&Mpay===8n&&Cpay===16n);ck(bonus===V0+J0&&J0+J1===Cpay+Mpay&&bonus<=V0+Cpay+V1);
for(let [key,w]of used){let [r,d]=key.split(':').map(Number),i=rows[r].get(d),cap=i===undefined?(d===D-r+1?2n*B(d):B(d)):B(d)/2n;ck(w<=cap,key)}
let W=t.reduce((s,z)=>s+(unit>>BigInt(z)),0n);ck(W<=BigInt(D+1)*unit);console.log(JSON.stringify({n,D,maxCap:Math.max(...v),WNumerator:String(W),WDenominator:String(unit),activated:[...activated],expiries:[...expiry],flow,B:String(bonus),V0:String(V0),J0:String(J0),M:String(Mpay),V1:String(V1),J1:String(J1),C:String(Cpay)},null,2));
