function run(N){
let seed=0x50a31be;const rnd=m=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)%m};
function H(P,r,u=-Infinity,v=Infinity){let Q=P.filter(p=>p[r]>=u&&p[(r+1)%3]<=v).sort((a,b)=>a[r]-b[r]),D=[],m=0;for(let i=0;i<Q.length;i++){let x=1;for(let j=0;j<i;j++)if(Q[j][(r+1)%3]<Q[i][(r+1)%3])x=Math.max(x,D[j]+1);D.push(x);m=Math.max(m,x)}return m}
function B(P,r){let n=P.length,A=P.map(p=>p[r]).sort((a,b)=>b-a),C=P.map(p=>p[(r+1)%3]).sort((a,b)=>a-b),T=Array.from({length:n+1},()=>Array(n+1).fill(0)),B=[];for(let i=1;i<=n;i++)for(let j=1;j<=n;j++){let h=H(P,r,A[i-1],C[j-1]),e=h-T[i-1][j]-T[i][j-1]+T[i-1][j-1];T[i][j]=h;if(e===1)B.push([A[i-1],C[j-1]]);else if(e!==0)throw Error('mixed')}return B}
let P=[[9,274,-283],[10,311,-321],[70,295,-365],[226,210,-436],[406,475,-881],[410,376,-786],[445,88,-533]],n=P.length;
let G=B(P,1),Hs=B(P,2),V=[];for(let i=0;i<G.length;i++)for(let j=0;j<Hs.length;j++){let[C,D]=G[i],[E,A]=Hs[j];if(D<=E){let S=P.filter(p=>p[0]>=A&&p[2]>=D),T=P.filter(p=>p[1]<=C&&p[2]<=E);if(S.length&&T.length)V.push({a:Math.max(A,Math.min(...T.map(p=>p[0]))),c:Math.min(C,Math.max(...S.map(p=>p[1]))),i,j})}}
let R=[],L=P.map(p=>V.flatMap((b,k)=>p[0]>=b.a&&p[1]<=b.c?[k]:[])),color=[0,0,3,4,0,2,1],GP=true;for(let i=0;i<n;i++){let k=1;for(let j=0;j<i;j++)if(P[j][1]>P[i][1])k=Math.max(k,R[j]+1);R.push(k);if(!L[i].includes(color[i]))throw Error('eligible');for(let j=0;j<i;j++)if(color[j]===color[i]&&P[j][1]>P[i][1])throw Error('chain');for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++)if((P[j][0]-P[i][0])*(P[k][1]-P[i][1])===(P[j][1]-P[i][1])*(P[k][0]-P[i][0]))GP=false;}if(!GP)throw Error('GP');return {P,G,Hs,V,R,L,color,GP}
}
console.log(JSON.stringify(run(),null,2));
