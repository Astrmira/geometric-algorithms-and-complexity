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


const X={"P":[[0,0],[10000,1000],[100000,0],[200000,100000],[299000,20000000],[300000,151000],[306000,3000000000],[308000,1500000000],[310000,1000000000],[400000,600000],[410000,60000000000],[500000,1000000],[600000,1500000],[600001,1500000000],[600002,1500003000],[600003,1500006100],[600004,1500009300],[700000,300000000000],[800000,700000001000]],"E":[0,1,1,2,4,3,4,5,5,4,5,5,6,7,7,7,7,7,8],"t":[1,1,1,1,3,1,4,4,3,1,3,1,1,4,3,2,1,1,1],"D":7};
const T=setup(X.P,X.E,X.t,X.D),{n,D,E,t,S,L,M,A,U,C,rows}=T;
const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
ck(same(L,[0,0,1,2,2,3,0,1,2,4,2,5,6,3,4,5,6,7,8]),'lambda');ck(same(M,[0,1,1,2,3,3,4,4,4,4,5,5,6,7,7,7,7,7,8]),'e');ck(same(S,[-1,0,0,1,1,2,0,1,2,3,2,4,5,3,4,5,6,6,7]),'S');
const lock=i=>{let R=[];for(let r=L[i]+2;r<=Math.min(M[i]+1,D+1);r++)if(U[i][rows[r].get(0)]===r-L[i])R.push(r);return R};const q=1,x=6,v=4,w=8,p=10,h2=3,h3=5;
const exact=[];for(let i=0;i<n;i++)if(M[i]>L[i]&&S[i]===L[i]&&E[i]===M[i])exact.push([i,L[i],M[i],lock(i)]);
ck(same(exact,[[1,0,1,[2]],[6,0,4,[]],[10,2,5,[]],[13,3,7,[7,8]],[14,4,7,[7,8]],[15,5,7,[7,8]],[16,6,7,[8]]]),'exact source classifications');
ck(L[w]===2&&M[w]===4&&S[w]===2&&E[w]===5&&lock(w).length===0,'w neutral unlocked');ck(L[p]===2&&M[p]===5&&S[p]===2&&E[p]===5&&lock(p).length===0,'p exact unlocked');ck(L[v]===2&&M[v]===3&&S[v]===1&&E[v]===4,'previous double');ck(same([0,1,2,3].map(d=>rows[2].get(d)),[h2,v,w,p])&&!rows[2].has(4),'w,p filled prefix');ck(rows[3].get(0)===h3&&!rows[3].has(1)&&!rows[3].has(2)&&h3<w,'next first gap and nonfirst gap');
ck(same(lock(q),[2])&&q<x&&h2<x&&v<x&&x<w&&A[q][x]===4&&M[x]===4&&S[x]===L[x]&&E[x]===M[x],'q old genuine native2');ck(U[q][w]===4&&C[q][w]===2,'actual blocker at w');ck(A[x][7]===1&&A[7][w]===2,'same-column direct path x to w');
// q's next selected exact is x at col4: real vacant cols2,3 and native2 at col4. The only old terminal eligible target before/equal deadline4 is w; v before witness x, h2 before x, following p after deadline. 
ck(!rows[0].has(2)&&!rows[0].has(3)&&rows[0].get(4)===x);const eligible=[v,w,p].filter(i=>i>x&&M[i]<=M[x]);ck(same(eligible,[w]),'forced nominal activation');
const denominator=256,B=d=>denominator/2**(d+1),qBonus=B(1),basePay=[B(2),B(3)],forced=2*B(4);ck(basePay.reduce((a,b)=>a+b,0)+forced===qBonus,'original q allocation');ck(forced===16,'activation=1/16');
const firstGap=B(1),pGap=B(2),pBonus=B(3),xBonus=B(4),spare=pGap-pBonus;ck(spare===forced&&xBonus+forced<=firstGap,'actual local gap ledger');
// No other selected exact starts in row <=2 at column5; x at col4 cannot increase column. Thus p sole ordinary direct source for this next-row nonfirst gap in this explicit schedule. 
ck(!exact.some(([i,y,e])=>i!==p&&y<=2&&e>=5));
console.log(JSON.stringify({n,D,L,M,S,exact,neutral:w,nextExact:p,priorWitness:x,qAnchor:q,A_qx:A[q][x],U_qw:U[q][w],C_qw:C[q][w],eligible,locksW:lock(w),locksP:lock(p),unit:'1/256',qBonus,basePay,forced,firstGap,pGap,pBonus,xBonus,spare,oldActivationPositive:true},null,2));
