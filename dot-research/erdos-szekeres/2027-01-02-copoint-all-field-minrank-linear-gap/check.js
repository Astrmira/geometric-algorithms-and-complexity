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
 let G=Array(8).fill(0);for(let a=0;a<N;a++)for(let b=0;b<N;b++)for(let c=0;c<N;c++){let q=[L0[a][c],L1[b][c],L2[a][b]];for(let B=0;B<7;B++){let s=q.reduce((z,x,i)=>z+((B>>i&1)?0:x),0);G[B]=Math.max(G[B],s);}}return {L0,L1,L2,R,G};}
let seed=0xc6128b73;function rand(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return (seed>>>0)%n;}


const banks=[{"P":[[227,806,0],[618,929,0],[260,115,0],[825,846,0],[446,152,0],[73,398,0],[283,468,0]],"g":7,"support":[1,2,3,4,6,8,9,10,12,14,16,17,18,19,20],"cover":[[1,[11,13,17,20]],[1,[7,11,14,15,18]],[1,[8,11,14,15]],[1,[0,7,9,18]],[1,[0,8,11,20]],[1,[0,3,9,13]],[1,[0,3,10,13]],[1,[0,4,13,19]],[1,[0,4,10,13]],[2,[0,5,6,12]],[2,[1,11,13,16]],[1,[2,11,13,15,19]],[1,[2,11,13,17]]]},{"P":[[0,0,0],[10,5,0],[12,10,0],[13,9,0],[30,60,0],[60,30,0]],"g":5,"support":[1,2,3,4,8,9,11,12,13,15,16],"cover":[[1,[12,15]],[2,[4,7,10,13]],[2,[0,6,9,14,16]],[1,[0,3,15]],[1,[0,3,8,17]],[1,[1,12,17]],[1,[1,5,8,17]],[2,[2,5,11,17]]]}];
function edge(C,u,v){let i=u/3|0,j=v/3|0;return i!==j?(u%3!==C[i][j]&&v%3!==C[j][i]):u!==v;}

const S1=[1,2,4,12,14,20],S2=[1,2,9,12,14,20],U=[6,8,16,17,18,19],P=banks[0].P,C=matrix(P);
let checks=0,W=[];
function testClique(S){for(let i=0;i<S.length;i++)for(let j=i+1;j<S.length;j++){A(edge(C,S[i],S[j]));checks++;}}
testClique(S1);testClique(S2);testClique(U);
for(let v of [3,9])for(let s of S1){A(edge(C,v,s));checks++;}
for(let v of [4,10])for(let s of S2){A(edge(C,v,s));checks++;}
A(edge(C,3,4));checks++;
for(let s of U){let a=edge(C,3,s)?3:9,b=edge(C,4,s)?4:10;A(edge(C,a,s)&&edge(C,b,s));checks+=2;W.push([s,a,b]);}
A(GG(C)[0]===7);checks++;
// Exact finite-support necessity test for a rank-g scalar fitting matrix over any field.
function Efrom(C){return Array.from({length:3*C.length},(_,i)=>Array.from({length:3*C.length},(_,j)=>i!==j&&edge(C,i,j)));}
function supportCSP(B){let C=matrix(B.P),E=Efrom(C),n=E.length,g=B.g,L=Array.from({length:n},(_,i)=>i);
 function clique(S,L){if(S.length===g)return S;if(S.length+L.length<g)return null;for(let i=0;i<L.length;i++){let u=L[i],X=clique(S.concat(u),L.slice(i+1).filter(v=>E[u][v]));if(X)return X;}return null;}
 let basis=clique([],L);A(basis);let V=L.filter(v=>!basis.includes(v)),D=V.map(v=>{let m=basis.reduce((a,u,i)=>a|(!E[v][u]?1<<i:0),0),Q=[];for(let x=m;x;x=(x-1)&m)for(let y=m;y;y=(y-1)&m)if(x&y)Q.push([x,y]);return Q;});
 const single=x=>x!==0&&(x&(x-1))===0,compatible=(x,y)=>!single(x[0]&y[1])&&!single(x[1]&y[0]);let calls=0,arcs=0;
 function recurse(D){calls++;let i=-1;for(let j=0;j<D.length;j++){if(!D[j].length)return null;if(D[j].length>1&&(i<0||D[j].length<D[i].length))i=j;}if(i<0)return D.map(q=>q[0]);for(let q of D[i]){let F=D.map(S=>S.slice());F[i]=[q];let queue=[i],fail=false;while(queue.length&&!fail){let j=queue.pop();for(let l=0;l<V.length;l++)if(E[V[j]][V[l]]){arcs++;let U=F[l].filter(y=>F[j].some(x=>compatible(x,y)));if(U.length!==F[l].length){if(!U.length){fail=true;break;}F[l]=U;queue.push(l);}}}if(!fail){let R=recurse(F);if(R)return R;}}return null;}
 let result=recurse(D);A(result===null,'necessary support system feasible');return {n,g,basis,variables:V,initialDomains:D.map(q=>q.length),calls,arcs,result};}
console.log(JSON.stringify({analytic:{checks,W,S1,S2,U},scalar:banks.map(supportCSP)},null,2));
