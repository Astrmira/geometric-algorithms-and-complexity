function run(N){
let seed=0xa184fb4;const rnd=m=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)%m};
function H(P,r,a=-Infinity,c=Infinity){let Q=P.filter(p=>p[r]>=a&&p[(r+1)%3]<=c).sort((x,y)=>x[r]-y[r]),D=[],m=0;for(let i=0;i<Q.length;i++){let v=1;for(let j=0;j<i;j++)if(Q[j][(r+1)%3]<Q[i][(r+1)%3])v=Math.max(v,D[j]+1);D.push(v);m=Math.max(m,v)}return m;}
function bank(P,r){let n=P.length,A=P.map(p=>p[r]).sort((a,b)=>b-a),C=P.map(p=>p[(r+1)%3]).sort((a,b)=>a-b),T=Array.from({length:n+1},()=>Array(n+1).fill(0)),B=[];for(let i=1;i<=n;i++)for(let j=1;j<=n;j++){let h=H(P,r,A[i-1],C[j-1]),e=h-T[i-1][j]-T[i][j-1]+T[i-1][j-1];T[i][j]=h;if(e===1)B.push([A[i-1],C[j-1]]);else if(e!==0)throw Error('mixed')}return B}
let stats={states:0,height3:0,tested:0,fail:0,nodes:0,tight3:0,disjointForced:0},bad=null;
for(let t=0;t<N;t++){
let n=5+rnd(9),P=[];while(P.length<n){let a=rnd(500),c=rnd(500),p=[a,c,-a-c];if(P.some(q=>q.some((x,i)=>x===p[i])))continue;P.push(p)}P.sort((p,q)=>p[0]-q[0]);stats.states++;
let R=[];for(let i=0;i<n;i++){let x=1;for(let j=0;j<i;j++)if(P[j][1]>P[i][1])x=Math.max(x,R[j]+1);R.push(x)}if(Math.max(...R)!==3)continue;stats.height3++;
let G=bank(P,1),Hs=bank(P,2),B=[];
for(let i=0;i<G.length;i++)for(let j=0;j<Hs.length;j++){let[C,D]=G[i],[E,A]=Hs[j];if(D>E)continue;let S=P.filter(p=>p[0]>=A&&p[2]>=D),T=P.filter(p=>p[1]<=C&&p[2]<=E);if(!S.length||!T.length)continue;let a=Math.max(A,Math.min(...T.map(p=>p[0]))),c=Math.min(C,Math.max(...S.map(p=>p[1])));B.push({g:i,h:j,a,c})}
let y=P.reduce((p,q)=>p[1]>q[1]?p:q),x=P[0],base=B.findIndex(b=>G[b.g][0]===y[1]&&G[b.g][1]===y[2]&&Hs[b.h][0]===x[2]&&Hs[b.h][1]===x[0]);if(base<0)throw Error('base');
let L=P.map(p=>B.flatMap((b,k)=>k!==base&&p[0]>=b.a&&p[1]<=b.c?[k]:[])),M=R.flatMap((r,i)=>r===2?[i]:[]),U=R.flatMap((r,i)=>r===3?[i]:[]),F=U.map(i=>M.filter(j=>P[j][0]<P[i][0]&&P[j][1]>P[i][1])),colors=Array(n).fill(-1);
for(let ii=0;ii<U.length;ii++){let i=U[ii];if(L[i].length===2){stats.tight3++;let sets=F[ii].map(j=>L[j]);if(sets.some(a=>a.length===1&&a[0]===L[i][0])&&sets.some(a=>a.length===1&&a[0]===L[i][1])){stats.disjointForced++;bad={P,R,G,Hs,B,L,base,M,U,F};return {stats,bad}}}}M.sort((i,j)=>L[i].length-L[j].length);
function rec(k){stats.nodes++;if(U.some((i,ii)=>L[i].every(b=>F[ii].some(j=>colors[j]===b))))return false;if(k===M.length)return true;let i=M[k];for(let b of L[i]){colors[i]=b;if(rec(k+1))return true;colors[i]=-1}return false}
stats.tested++;if(!rec(0)){stats.fail++;bad={P,R,G,Hs,B,L,base,M,U,F};break}
}return {stats,bad}
}
console.log(JSON.stringify(run(200000),null,2));
