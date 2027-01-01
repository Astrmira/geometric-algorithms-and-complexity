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
function child(k){let L=[],D=4*k+1;for(let a=0;a<k;a++)for(let b=0;b<k;b++)for(let c=0;c<k;c++){
 let z=[D*b+c,D*D*a-c,-D*D*a-D*b];L.push(z.map(x=>x-z[2]));}
 let W=[[],[],[]],id=(a,b,c)=>a*k*k+b*k+c;
 for(let a=0;a<k;a++)W[0].push(id(a,a===k-1?k-1:0,a===0?k-1:0));
 for(let b=0;b<k;b++)W[1].push(id(k-1,b,0));
 for(let c=0;c<k;c++)W[2].push(id(0,0,c));
 return {L,W};}
let R={banks:[],triples:0,coverPairs:0,coverage:0,childCliques:0,substitutionPairs:0,substitutionCaps:0};
for(let B of banks){let C=matrix(B.P),n=B.P.length,A0=GG(C);A(A0[0]===B.g);let S=B.support,w=Array(3*n).fill(0),sum=0;
 for(let i=0;i<S.length;i++)for(let j=i+1;j<S.length;j++)for(let k=j+1;k<S.length;k++){A(edge(C,S[i],S[j])||edge(C,S[i],S[k])||edge(C,S[j],S[k]),'support tri');R.triples++;}
 for(let [t,I]of B.cover){sum+=t;for(let u of I)w[u]+=t;for(let i=0;i<I.length;i++)for(let j=i+1;j<I.length;j++){A(!edge(C,I[i],I[j]),'cover independent');R.coverPairs++;}}
 A(sum===S.length);for(let x of w){A(x>=2);R.coverage++;}
 let sub=[];for(let k=1;k<=3;k++){let {L,W}=child(k),D=matrix(L);A(D);let T=tables(L).G;A(T[0]===3*k&&[6,5,3].every(i=>T[i]===k));let J=W.flatMap((L,r)=>L.map(x=>3*x+r));A(J.length===3*k&&new Set(J).size===J.length);
 for(let i=0;i<J.length;i++)for(let j=i+1;j<J.length;j++){A(edge(D,J[i],J[j]),'child clique');R.childCliques++;}
 let M=4*Math.max(...L.flat().map(Math.abs))+1,P=B.P.flatMap(p=>L.map(l=>p.map((v,i)=>M*v+l[i]))),F=matrix(P);A(F);
 for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++){let p=i/L.length|0,q=j/L.length|0;A(F[i][j]===(p===q?D[i%L.length][j%L.length]:C[p][q])&&F[j][i]===(p===q?D[j%L.length][i%L.length]:C[q][p]));R.substitutionPairs++;}
 let G=tables(P).G;A(G[0]===k*B.g);R.substitutionCaps++;
 // Check full adjacency of the specified K_k blow-up, not just its vertex count.
 let U=[];for(let v of S){let x=v/3|0,r=v%3;for(let y of W[r])U.push({v,id:3*(x*L.length+y)+r});}
 for(let i=0;i<U.length;i++)for(let j=i+1;j<U.length;j++){let X=U[i],Y=U[j];A(edge(F,X.id,Y.id)===(X.v===Y.v||edge(C,X.v,Y.v)));R.substitutionPairs++;}
 sub.push({k,n:P.length,g:G[0],support:U.length});}
 R.banks.push({n,g:B.g,twiceFractionalChromatic:S.length,sub});}
console.log(JSON.stringify(R,null,2));