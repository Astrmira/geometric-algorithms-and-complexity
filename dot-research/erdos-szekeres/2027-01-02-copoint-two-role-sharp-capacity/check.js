'use strict';
const A=(x,m)=>{if(!x)throw Error(m||'assert')},pc=x=>{let z=0;while(x){z++;x&=x-1;}return z;};
function rel(a,b){let d=b.map((x,k)=>x-a[k]),p=[0,1,2].sort((i,j)=>d[i]<d[j]?-1:d[i]>d[j]?1:0);if(d[p[0]]===d[p[1]]||d[p[1]]===d[p[2]])return null;return [p[2],p[0]];}
function matrix(P){let n=P.length,C=Array.from({length:n},()=>Array(n));for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let r=rel(P[i],P[j]);if(!r)return null;C[i][j]=r[0];C[j][i]=r[1];}return C;}
function caps(P){let n=P.length,C=matrix(P);A(C);let mask=Array.from({length:n},(_,i)=>{let a=[0,0,0];for(let j=0;j<n;j++)if(i!==j)a[C[i][j]]|=1<<j;return a;});let F=Array(8).fill(0);for(let M=1;M<1<<n;M++){let s=pc(M);for(let B=0;B<7;B++)if(s>F[B]){let ok=true;for(let i=0;i<n;i++)if(M>>i&1){let b=B;for(let k=0;k<3;k++)if(M&mask[i][k])b|=1<<k;if(b===7){ok=false;break;}}if(ok)F[B]=s;}}return F;}
function module(C,M){let n=C.length,a=-1;for(let i=0;i<n;i++)if(M>>i&1){a=i;break;}for(let z=0;z<n;z++)if(!(M>>z&1))for(let j=0;j<n;j++)if(M>>j&1)if(C[z][j]!==C[z][a]||C[j][z]!==C[a][z])return false;return true;}
function ranks(P){let V=P.map(z=>[z[0],z[1],z[0]-z[1]]);let O=[];for(let k=0;k<3;k++){let L=V.map((_,i)=>i).sort((i,j)=>V[i][k]<V[j][k]?-1:1),R=Array(P.length);L.forEach((i,t)=>R[i]=t);O.push(R);}return O;}
function interval(O,M){let n=pc(M);for(let R of O){let lo=1e9,hi=-1;for(let i=0;i<R.length;i++)if(M>>i&1){lo=Math.min(lo,R[i]);hi=Math.max(hi,R[i]);}if(hi-lo+1!==n)return false;}return true;}

const pairs=[[1,2],[0,2],[0,1]],perms=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]];
function GG(C){let n=C.length,M=Array.from({length:n},(_,i)=>{let a=[0,0,0];for(let j=0;j<n;j++)if(i!==j)a[C[i][j]]|=1<<j;return a;}),G=Array(8).fill(0);
for(let m=1;m<1<<n;m++){let vals=new Int16Array(8);for(let i=0;i<n;i++)if(m>>i&1){let z=0;for(let k=0;k<3;k++)if(m&M[i][k])z|=1<<k;vals[z]++;}for(let B=0;B<7;B++){let s=0;for(let z=0;z<8;z++)s+=vals[z]*(3-pc(z|B));G[B]=Math.max(G[B],s);}}return G;}
function comp(P,k){let M=new Map;for(let p of P){let q=p.slice();q[k]=0;let u=M.get(q.join())||{q,n:0};u.n++;M.set(q.join(),u);}let V=[];for(let {q,n}of M.values())for(let i=1;i<=n;i++){let p=q.slice();p[k]=i;V.push(p);}return V;}
function pack(C,mask){let n=C.length,P=Array.from({length:n},()=>[1,1,1]);for(let k=0;k<3;k++){let [i,j]=pairs[k];if(mask>>k&1)[i,j]=[j,i];for(let t=0;t<n;t++)for(let u=0;u<n;u++)for(let v=0;v<n;v++)if(u!==v&&C[u][v]===i&&C[v][u]===j)P[v][k]=Math.max(P[v][k],P[u][k]+1);}A(new Set(P.map(String)).size===n);return P;}

function rank(P){let n=P.length,V=P.map(p=>[p[0],p[1],p[0]-p[1]]),O=[],R=[];for(let k=0;k<3;k++){let L=V.map((_,i)=>i).sort((a,b)=>V[a][k]-V[b][k]);O.push(L);let R0=Array(n);L.forEach((i,j)=>R0[i]=j+1);R.push(R0);}return {O,R};}
function tables(P){let {O,R}=rank(P),n=P.length,N=n+2,L0=Array.from({length:N},()=>new Int16Array(N)),L1=Array.from({length:N},()=>new Int16Array(N)),L2=Array.from({length:N},()=>new Int16Array(N));
 for(let B=0;B<N;B++){let d=new Int16Array(n),m=0;for(let k=0;k<n;k++){let x=O[0][k];if(R[1][x]<=B){let z=1;for(let l=0;l<k;l++){let y=O[0][l];if(d[y]&&R[1][y]>R[1][x])z=Math.max(z,d[y]+1);}d[x]=z;m=Math.max(m,z);}L2[k+1][B]=m;}L2[n+1][B]=m;
 d.fill(0);m=0;for(let k=0;k<n;k++){let x=O[2][k];if(R[1][x]>=B){let z=1;for(let l=0;l<k;l++){let y=O[2][l];if(d[y]&&R[1][y]<R[1][x])z=Math.max(z,d[y]+1);}d[x]=z;m=Math.max(m,z);}L1[B][k+1]=m;}L1[B][n+1]=m;}
 for(let C=0;C<N;C++){let d=new Int16Array(n),m=0;for(let k=n-1;k>=0;k--){let x=O[0][k];if(R[2][x]>=C){let z=1;for(let l=k+1;l<n;l++){let y=O[0][l];if(d[y]&&R[2][y]<R[2][x])z=Math.max(z,d[y]+1);}d[x]=z;m=Math.max(m,z);}L0[k+1][C]=m;}L0[0][C]=m;}
 let G=Array(8).fill(0);for(let a=0;a<N;a++)for(let b=0;b<N;b++)for(let c=0;c<N;c++){let x=L0[a][c],y=L1[b][c],z=L2[a][b];G[0]=Math.max(G[0],x+y+z);G[1]=Math.max(G[1],y+z);G[2]=Math.max(G[2],x+z);G[4]=Math.max(G[4],x+y);G[3]=Math.max(G[3],z);G[5]=Math.max(G[5],y);G[6]=Math.max(G[6],x);}return {L0,L1,L2,R,G};}
let seed=0xc6128b73;function rand(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return (seed>>>0)%n;}


function canonical(P){let n=P.length,O=Array.from({length:n},(_,i)=>i).sort((i,j)=>P[i][0]-P[j][0]),Q=Array.from({length:n},()=>[1,1,1]);
 for(let j=0;j<n;j++)for(let i=0;i<j;i++){let u=O[i],v=O[j],da=P[v][0]-P[u][0],db=P[v][1]-P[u][1],k=db>da?0:db>0?1:2;Q[v][k]=Math.max(Q[v][k],Q[u][k]+1);}A(new Set(Q.map(String)).size===n);return Q;}
function test(P,Q){if(!matrix(P))return;let {G}=tables(P);Q.tested++;for(let B=0;B<7;B++)for(let r=0;r<3;r++)if(!(B>>r&1)){A(G[B]>=G[B|(1<<r)]+1,'strict');Q.strict++;}
 for(let pivot=0;pivot<3;pivot++){
 let V=P.map(p=>[p[(pivot+1)%3]-p[pivot],p[(pivot+2)%3]-p[pivot],0]);
 // In normalized chart coordinates, rel role0=(pivot+1), role1=(pivot+2), role2=pivot.
 let H=canonical(V);for(let k=0;k<3;k++)H=comp(H,k);
 let R=[(pivot+1)%3,(pivot+2)%3,pivot],S=Array.from({length:8},(_,B)=>G[R.reduce((m,r,k)=>m|(((B>>k)&1)<<r),0)]);
 let W=[S[6],S[5],S[3]],sum=0;
 for(let u=1;u<=W[0];u++)sum+=Math.max(0,Math.min(W[1],S[4]-u))*Math.max(0,Math.min(W[2],S[2]-u));
 for(let [u,v,w] of H){A(u+v<=S[4]&&u+w<=S[2],'pair');A(u<=W[0]&&v<=W[1]&&w<=W[2],'width');Q.pairs+=2;Q.widths+=3;}
 A(H.length===P.length&&P.length<=sum,'card');A(sum<=(G[0]-2)*(G[0]-1)*(2*G[0]-3)/6,'upper');Q.sums++;
 }}


let P=[2,0,5,4,1,8,3,7,6].map((b,i)=>[100*i,b,0]),G=GG(matrix(P)),Q=canonical(P),D1=comp(comp(comp(Q,0),1),2),D2=comp(comp(comp(Q,0),2),1);A(G[0]===6&&D1.some(p=>p.reduce((a,b)=>a+b)>6)&&D2.some(p=>p.reduce((a,b)=>a+b)>6));
function pairRank(P){let n=P.length,L=Array.from({length:n},(_,i)=>i).sort((i,j)=>P[i][0]-P[j][0]),D=P.map(()=>[1,1]);for(let i=n-1;i>=0;i--)for(let j=i+1;j<n;j++){let x=L[i],y=L[j],da=P[y][0]-P[x][0],db=P[y][1]-P[x][1];if(db<0)D[x][1]=Math.max(D[x][1],D[y][1]+1);else if(db<da)D[x][0]=Math.max(D[x][0],D[y][0]+1);}return D;}
let R={negative:{P,G,Q,D1,D2},sharp:[],pairChecks:0,injectivity:0};for(let m=2;m<=45;m++){let P=[],b=0;for(let j=1;j<m;j++)for(let r=0;r<j;r++){// increasing b; within block a decreasing; between blocks a increasing
 P.push([10000*j+10*(j-r),b++,0]);}let D=pairRank(P),N=P.length;A(new Set(D.map(String)).size===N);R.injectivity+=N;for(let p of D){A(p[0]+p[1]<=m);R.pairChecks++;}A(N===m*(m-1)/2);if(m<=15){let H=tables(P).G;A(H[1]===m&&H[0]===m+1&&H[6]===1);}R.sharp.push({m,N,maxPair:Math.max(...D.map(p=>p[0]+p[1]))});}
R.weighted=[];R.substitutionPairs=0;
for(let m=2;m<=9;m++)for(let k=1;k<=4;k++){let P=[],b=0;for(let j=1;j<m;j++)for(let r=0;r<j;r++)P.push([100*j+3*(j-r),b++,0]);let C=matrix(P),M=8*k+1,V=P.flatMap(p=>Array.from({length:k},(_,i)=>[M*p[0]+i,M*p[1]+2*i,0])),E=matrix(V);A(C&&E);let T=tables(V).G;A(T[6]===k&&T[1]===m&&T[0]===k+m&&V.length===k*m*(m-1)/2);
for(let i=0;i<V.length;i++)for(let j=i+1;j<V.length;j++){let x=i/k|0,y=j/k|0;A(x===y? E[i][j]===1&&E[j][i]===2:E[i][j]===C[x][y]&&E[j][i]===C[y][x]);R.substitutionPairs++;}
R.weighted.push({k,m,N:V.length,g:T[0]});}
console.log(JSON.stringify(R,null,2));