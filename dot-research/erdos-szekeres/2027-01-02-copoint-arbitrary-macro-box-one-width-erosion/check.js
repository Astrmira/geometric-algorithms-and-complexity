
let seed=0x165892;function rand(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return (seed>>>0)%n;}
function maxima(P){let M=new Map;for(let p of P)M.set(p.join(),p);let V=[...M.values()];return V.filter(p=>!V.some(q=>q.every((x,i)=>x>=p[i])&&q.some((x,i)=>x>p[i])));}
function count(P){let X=Math.max(0,...P.map(p=>p[0])),Y=Math.max(0,...P.map(p=>p[1])),N=0;for(let x=1;x<=X;x++)for(let y=1;y<=Y;y++)N+=Math.max(0,...P.filter(q=>q[0]>=x&&q[1]>=y).map(q=>q[2]));return N;}
function matrix(P){let n=P.length,C=Array.from({length:n},()=>Array(n));for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let d=P[j].map((x,k)=>x-P[i][k]),Q=[0,1,2].sort((a,b)=>d[a]-d[b]);if(d[Q[0]]===d[Q[1]]||d[Q[1]]===d[Q[2]])return null;C[i][j]=Q[2];C[j][i]=Q[0];}return C;}
function compose(C,L){let n=C.length,P=[];for(let M=1;M<1<<n;M++){let Q=[[0,0,0]];for(let i=0;i<n;i++)if(M>>i&1){let E=0;for(let j=0;j<n;j++)if(i!==j&&(M>>j&1))E|=1<<C[i][j];let V=maxima(L[i].map(p=>p.map((x,r)=>E>>r&1?0:x)));Q=maxima(Q.flatMap(a=>V.map(b=>a.map((x,r)=>x+b[r]))));}P=maxima(P.concat(Q));}return P;}

const A=(x,m)=>{if(!x)throw Error(m||'assert')};
function width(D,k){return Math.max(0,...D.map(p=>p[k]));}
function inside(D,p){return D.some(q=>q.every((x,i)=>x>=p[i]));}
function countProjection(D,r){let q=[0,1,2].filter(s=>s!==r);return D.reduce((s,p)=>Math.max(s,p[q[0]]),0)&&Array.from({length:width(D,q[0])},(_,i)=>i+1).reduce((s,x)=>s+Math.max(0,...D.filter(p=>p[r]>0&&p[q[0]]>=x).map(p=>p[q[1]])),0);}
function tailCount(D,M){return count(maxima(D.map(p=>p.map((x,r)=>Math.max(0,x-M[r])))));}
function child(){return maxima(Array.from({length:1+rand(5)},()=>[rand(6),rand(6),rand(6)]));}
function P(n){let p;do{p=Array.from({length:n},()=>[rand(50001),rand(50001),0]);}while(!matrix(p));return p;}
function checkMask(C,P,L,Q){let n=C.length,R=[[],[],[]];for(let i=0;i<n;i++)for(let j=0;j<3;j++)if(L[i]>>j&1)R[j].push(i);let pos=P.map(p=>[p[0],p[1]-p[0],-p[1]]),lo=Array(3).fill(-Infinity),hi=Array(3).fill(Infinity);for(let r=0;r<3;r++){lo[r]=Math.max(-Infinity,...R[(r+2)%3].map(x=>pos[x][r]));hi[r]=Math.min(Infinity,...R[r].map(x=>pos[x][r]));A(lo[r]<=hi[r]);Q.thresholds++;}let dropped=new Set;for(let i=0;i<n;i++){let q=[0,1,2].filter(r=>L[i]>>r&1);if(q.length>1){for(let a of q)for(let b of q)if(b===(a+1)%3){let r=b;A(lo[r]===hi[r]&&lo[r]===pos[i][r]);Q.boundary++;}let d=q.length===3?[1,2]:[q[1]===q[0]+1?q[1]:q[0]];for(let r of d){A(!dropped.has(r));dropped.add(r);Q.discards++;}}}}
let Q={stocks:0,boxMaxima:0,tailPoints:0,boundaryBudget:0,maskStocks:0,masks:0,thresholds:0,boundary:0,discards:0,uniform:0,uniformTail:0};
for(let n=1;n<=10;n++)for(let t=0;t<(n<=7?100:20);t++){let X=P(n),C=matrix(X),D=Array.from({length:n},()=>child()),B=D.map(p=>[[0,1,2].map(r=>width(p,r))]),M=[0,1,2].map(r=>Math.max(...B.map(p=>p[0][r]))),Z=compose(C,D),Y=compose(C,B),N=count(Y),G=count(Z),H=tailCount(Y,M);for(let p of Y){A(inside(Z,p.map((x,r)=>Math.max(0,x-M[r]))));Q.boxMaxima++;}A(H<=G&&G<=N);let J=[0,1,2].reduce((s,r)=>s+M[r]*countProjection(Y,r),0);A(N-G<=J);Q.tailPoints+=H;Q.boundaryBudget+=J;Q.stocks++;
let w=[1+rand(4),1+rand(4),1+rand(4)],W=Array.from({length:n},()=>[w.slice()]),U=compose(C,W),K=compose(C,Array.from({length:n},()=>[[1,1,1]])),V=count(K),B0=w.reduce((s,x)=>s*x,1),T=tailCount(K,[1,1,1]);A(count(U)===B0*V&&tailCount(U,w)===B0*T);Q.uniform++;Q.uniformTail+=B0*T;}
for(let n=2;n<=45;n++)for(let t=0;t<8;t++){let X=P(n),C=matrix(X);Q.maskStocks++;for(let k=0;k<60;k++){let L=Array(n).fill(0),S=[];for(let i=0;i<n;i++)if(rand(5)===0)S.push(i);for(let i of S){let E=0;for(let j of S)if(i!==j)E|=1<<C[i][j];L[i]=(rand(8)&~E);}checkMask(C,X,L,Q);Q.masks++;}}
console.log(JSON.stringify(Q,null,2));