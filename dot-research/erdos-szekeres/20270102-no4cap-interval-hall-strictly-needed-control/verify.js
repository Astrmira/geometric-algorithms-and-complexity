'use strict';
const ck=(b,s='assert')=>{if(!b)throw Error(s)};
const P1=[[0,0],[10,1],[100,0],[200,100],[201,100000],[202,90000],[203,81000],[400,-1],[500,1000000000]], P2=[[0,0],[100,1],[101,10000],[102,9000],[200,100],[300,300],[301,10000000],[302,9000000],[303,8100000],[304,7300000],[500,0],[600,1000000000000]];
const L1=[0,0,1,2,0,1,2,3,4], M1=[0,1,1,2,3,3,3,3,4], L2=[0,1,0,1,2,3,0,1,2,3,4,5],M2=[0,1,2,2,2,3,4,4,4,4,4,5];
const cases=[
{kind:'single',P:P1,D:3,E:[0,1,1,2,3,4,4,3,4],t:[1,1,1,1,4,4,3,1,1],L:L1,M:M1,expected:[[0,4,2,1,4,'double']]},
{kind:'multi-no-peak',P:P2,D:4,E:[0,1,2,2,2,3,4,5,5,5,4,5],t:[1,1,2,2,1,1,4,5,4,3,1,1],L:L2,M:M2,expected:[[0,6,3,1,4,'double']]},
{kind:'neutral',P:P2,D:4,E:[0,1,2,2,2,3,4,5,5,5,4,5],t:[1,1,2,2,1,1,5,5,4,2,1,1],L:L2,M:M2,expected:[[0,6,3,2,2,'neutral-hole']]}
];
const P3=[[0,0],[100,1],[101,10000],[102,9000],[200,100],[300,300],[301,20000000],[302,18000000],[303,16200000],[400,10000000],[401,10200000],[700,-1],[701,9000000],[5000,0],[6000,1000000000000000]];
cases.splice(0,cases.length,{kind:'mixed',P:P3,D:5,E:[0,1,2,2,2,3,5,5,6,5,6,4,6,5,6],t:[1,1,2,1,1,1,5,4,5,3,4,1,3,1,1],L:[0,1,0,1,2,3,0,1,2,3,3,4,4,5,6],M:[0,1,2,2,2,3,5,5,5,4,5,4,5,5,6]});
const out=[];
for(const X of cases){
 const P=X.P.map(p=>p.map(BigInt)),{D,E,t}=X,n=P.length;
 const area=(i,j,k)=>(P[j][0]-P[i][0])*(P[k][1]-P[i][1])-(P[j][1]-P[i][1])*(P[k][0]-P[i][0]);
 for(let i=0;i<n;i++){ck(i===0||P[i][0]>P[i-1][0]);for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++)ck(area(i,j,k)!==0n)}
 // independent fixed-start, penultimate-vertex longest-path DP on exact orientations
 const ranks=sign=>Array.from({length:n},(_,s)=>{
   const A=Array.from({length:n},()=>Array(n).fill(-1)),R=Array(n).fill(0);
   for(let j=s+1;j<n;j++)A[s][j]=1;
   for(let j=s+1;j<n;j++)for(let i=s;i<j;i++)if(A[i][j]>0){
     R[j]=Math.max(R[j],A[i][j]);
     for(let k=j+1;k<n;k++)if(BigInt(sign)*area(i,j,k)>0n)A[j][k]=Math.max(A[j][k],A[i][j]+1)
   }return R;
 });
 const U=ranks(1),C=ranks(-1),u=P.map((_,i)=>Math.max(...U.map(a=>a[i]))),v=C.map(a=>Math.max(...a)),S=E.map((e,i)=>e-t[i]);
 ck(Math.max(...v)<=2);
 for(let i=0;i<n;i++){ck(t[i]>=1&&E[i]>=u[i]&&D-S[i]>=v[i]);for(let j=i+1;j<n;j++)ck(E[j]-S[i]>=U[i][j]+C[i][j]-1)}
 const A=Array.from({length:n},()=>Array(n).fill(0)),L=[],M=[];
 for(let i=n-1;i>=0;i--){L[i]=E[i];for(let j=i+1;j<n;j++)L[i]=Math.min(L[i],A[i][j]-1);M[i]=L[i];for(let h=0;h<i;h++){let z=E[i];for(let j=i+1;j<n;j++)z=Math.min(z,A[i][j]-1+(area(h,i,j)<0n?t[i]:0));M[i]=Math.max(M[i],A[h][i]=z)}}
 ck(JSON.stringify(L)===JSON.stringify(X.L)&&JSON.stringify(M)===JSON.stringify(X.M));const rows=Array.from({length:D+2},()=>new Map());for(let i=0;i<n;i++){let d=M[i]-L[i];ck(!rows[L[i]].has(d));rows[L[i]].set(d,i);ck(M[i]<=E[i]&&S[i]<=L[i]&&L[i]>=0);}
 for(let y=0;y<=D+1;y++){let h=rows[y].get(0);ck(h!==undefined&&E[h]===y&&t[h]===1);if(y>=D)ck(rows[y].size===1)}
 const exact=rows.slice(0,D).map((m,y)=>[...m].filter(([d,i])=>d>0&&S[i]===y&&E[i]===M[i]).sort((a,b)=>a[0]-b[0]));
 const colCheck=i=>{let y=L[i],c=M[i];for(let r=y+1;r<c;r++)ck(rows[r].has(c-r));let h=rows[c+1].get(0);ck(U[i][h]===c+1-y);};
 for(let y=0;y<D;y++)for(let [d,i]of rows[y]){
   ck(M[i]<=D&&[0,1].includes(L[i]-S[i])&&[0,1].includes(E[i]-M[i]));
   if(d&&S[i]===y){if(E[i]===M[i])colCheck(i);else{ck(X.kind==='neutral');colCheck(i);ck(!rows[y].has(d+1))}}
 }
 if(X.kind==='single')ck(exact.every(a=>a.length<=1));
 else if(X.kind==='multi-no-peak')ck(exact.every(a=>a.every(([d])=>d>=2))&&exact.some(a=>a.length>1));
 else if(X.kind==='mixed')ck(exact.filter(a=>a.length>1).length===2&&exact.some(a=>a.some(([d])=>d===1)));else ck(exact.every(a=>a.length<=1&&a.every(([d])=>d>=2)));
 // all money in units 1/64; every occupied offset in these small fixtures has d<=4.
 const unit=256n,B=d=>unit>>BigInt(d+1),used=new Map(),debts=[];
 const add=(r,d,w)=>{let k=r+':'+d;used.set(k,(used.get(k)||0n)+w)};
 for(let y=0;y<D;y++)for(let j=0;j<exact[y].length;j++){let [d,q]=exact[y][j],z=exact[y][j+1]?.[0]??D-y+1,mass=0n;
   for(let k=d+1;k<z;k++){mass+=B(k);if(rows[y].has(k))debts.push([y,rows[y].get(k),q,B(k)]);else add(y,k,B(k))}
   if(j+1<exact[y].length){mass+=2n*B(z);debts.push([y,rows[y].get(z),q,2n*B(z)])}
   else{mass+=2n*B(z);add(y,z,2n*B(z))/* exact aggregate of infinite vacant suffix */}
   ck(mass===B(d));
 }
 const log=[],jobs=[];
 for(let [y,x,q,w]of debts){while(true){let r=M[q]+1,k=M[x]-r,h=rows[r].get(0);ck(r>y&&k>=1&&q<x&&h<x&&U[q][h]===r-L[q]);let a=0;while(a<=k&&rows[r].has(a))a++;
   const p=exact[r].find(([d])=>d<a);
   if(p){ck(p[1]<x);q=p[1];continue}
   ck(a>k,'this fixture needs actual double targets');let ell=k;
   for(let j=1;j<=k;j++){let z=rows[r].get(j);if(z>x)ell=Math.min(ell,j)}
   for(let j=ell;j<=k;j++){let z=rows[r].get(j);ck(x<z&&U[q][z]===M[z]-L[q]&&C[q][z]===2&&E[z]===M[z]+1&&S[z]===r-1)}
   jobs.push({y,x,r,ell,k,w});break;
 }}
 ck(jobs.length===2&&jobs.every(j=>j.r===3&&j.ell===1&&j.k===2));
 const rightDemand=jobs.reduce((s,j)=>s+j.w,0n),rightCap=B(2)/2n;ck(rightDemand===24n&&rightCap===16n&&rightDemand>rightCap);
 // Independent exact Hall check for all nonempty subsets of actual jobs.
 for(let mask=1;mask<1<<jobs.length;mask++){let dem=0n,ss=new Set();for(let i=0;i<jobs.length;i++)if(mask>>i&1){let j=jobs[i];dem+=j.w;for(let a=j.ell;a<=j.k;a++)ss.add(a)}let cap=[...ss].reduce((v,a)=>v+B(a)/2n,0n);ck(dem<=cap)}
 // Integer-currency matching; each dyadic unit is independently augmented on
 // the actual eligible sink intervals (small exact verifier, no external solver).
 const match=new Map(),tokens=[];for(let i=0;i<jobs.length;i++)for(let z=0n;z<jobs[i].w;z++)tokens.push(i);
 const slots=[];for(let a=1;a<=2;a++)for(let z=0n;z<B(a)/2n;z++)slots.push(a);
 function place(t,seen){let j=jobs[tokens[t]];for(let u=0;u<slots.length;u++){let a=slots[u];if(a<j.ell||a>j.k||seen.has(u))continue;seen.add(u);if(!match.has(u)||place(match.get(u),seen)){match.set(u,t);return true}}return false}
 for(let t=0;t<tokens.length;t++)ck(place(t,new Set()),'full sink matching');
 for(let [u,t]of match){let j=jobs[tokens[t]],a=slots[u];add(j.r,a,1n);log.push([j.y,j.x,j.r,a])}
 const flow={};for(let l of log){let key=l.join(':');flow[key]=(flow[key]||0)+1}
 for(const [key,w]of used){let [r,d]=key.split(':').map(Number),i=rows[r].get(d);let cap=i===undefined?(d===D-r+1?2n*B(d):B(d)):B(d)/2n;ck(w<=cap,key+' cap')}
 let total=t.reduce((a,j)=>a+(unit>>BigInt(j)),0n);ck(total<=BigInt(D+1)*unit);
 out.push({kind:X.kind,n,D,vMax:Math.max(...v),WNumerator:String(total),WDenominator:String(unit),rightEndpointDemand:String(rightDemand),rightEndpointCredit:String(rightCap),eligibleIntervals:jobs.map(j=>[j.y,j.x,j.r,j.ell,j.k,Number(j.w)]),actualPayments:flow});
}
console.log(JSON.stringify(out,null,2));
