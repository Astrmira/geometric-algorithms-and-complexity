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


const I=(n,M)=>Array.from({length:n},(_,i)=>i).filter(i=>M>>i&1),key=p=>p.join(',');
function cap(C,M){let L=I(C.length,M);return GG(L.map(i=>L.map(j=>C[i][j])));}
function histogram(C,i,M){let h=[0,0,0];for(let j=0;j<C.length;j++)if(j!==i&&(M>>j&1))h[C[i][j]]++;return h;}
function oneWay(C,M){let L=I(C.length,M),N=I(C.length,((1<<C.length)-1)^M);return !!L.length&&N.every(y=>L.every(x=>C[x][y]===C[L[0]][y]));}
function crop(C,a){let n=C.length,F=(1<<n)-1,M=0;for(let x=0;x<n;x++)if(histogram(C,x,F).every((v,i)=>v>=a[i]))M|=1<<x;return M;}
function thresh(C,M){let L=I(C.length,M),F=(1<<C.length)-1,H=L.map(x=>histogram(C,x,F));return [0,1,2].map(i=>Math.min(...H.map(h=>h[i])));}
function boundary(C,M){return I(C.length,M).reduce((s,x)=>s+histogram(C,x,M).filter(v=>!v).length,0);}
function choose(n,k){if(k<0||k>n)return 0;let z=1;for(let i=1;i<=k;i++)z=z*(n-i+1)/i;return z;}
function edge(C,u,v){let i=u/3|0,j=v/3|0;return i===j?u!==v:u%3!==C[i][j]&&v%3!==C[j][i];}
function partition(C,L,R){let A0=I(C.length,L),B0=I(C.length,R),f=A0.every(x=>B0.every(y=>C[x][y]===C[A0[0]][B0[0]]));if(!f){let T=L;L=R;R=T;A0=I(C.length,L);B0=I(C.length,R);}
 let i=C[A0[0]][B0[0]];A(A0.every(x=>B0.every(y=>C[x][y]===i)),'constant dir');let [j,k]=[0,1,2].filter(r=>r!==i),LJ=0,LK=0;for(let x of A0){let r=C[B0[0]][x];A(B0.every(y=>C[y][x]===r),'module');if(r===j)LJ|=1<<x;else {A(r===k);LK|=1<<x;}}
 let GL=cap(C,L),GR=cap(C,R),GJ=cap(C,LJ),GK=cap(C,LK);
 return Array.from({length:8},(_,E)=>Math.max(GL[E],GR[E],GJ[E|1<<i]+GR[E|1<<j],GK[E|1<<i]+GR[E|1<<k],GL[E|1<<i]+GR[E|(1<<j)|(1<<k)]));}
function compose(P,C,M,Q){let n=C.length,R=I(n,M),T=I(n,((1<<n)-1)^M),L=T.flatMap(x=>[0,1,2].map(r=>3*x+r)),G=Array(8).fill(0),cache=new Map;
 function accept(U){let B=0,E0=0;for(let v of U){B|=1<<C[R[0]][v/3|0];E0|=1<<(v%3);}
  let H=0;for(let x of R){let ok=true,alt=true;for(let v of U){let y=v/3|0,s=v%3,i=C[x][y];if(C[y][x]===s)ok=false;if(s!==i){let k=[0,1,2].find(q=>q!==s&&q!==i);if(!(P[x][s]-P[x][k]<P[y][s]-P[y][k]))alt=false;}}
   A(ok===alt,'threshold side');Q.intervalChecks++;if(ok)H|=1<<x;}
  let K=cache.get(H);if(!K){K=cap(C,H);cache.set(H,K);}
  for(let E=0;E<8;E++)if(!(E&E0))G[E]=Math.max(G[E],U.length+K[E|B]);Q.cliques++;
 }
 function rec(U,L){accept(U);for(let i=0;i<L.length;i++)rec(U.concat(L[i]),L.slice(i+1).filter(v=>edge(C,L[i],v)));}
 rec([],L);return G;}
let Q={stocks:0,crops:0,cropRoots:0,saturated:0,modules:0,modulePairs:0,partitionChecks:0,compositionChecks:0,cliques:0,intervalChecks:0,deletionChecks:0,reciprocalCounter:null};
for(let n=2;n<=10;n++)for(let z=0;z<45;z++){let P=Array.from({length:n},()=>[rand(10001),rand(10001),0]),C=matrix(P);if(!C)continue;let F=(1<<n)-1,G=GG(C),mods=[];Q.stocks++;
 for(let a=0;a<n;a++)for(let b=0;b<n-a;b++)for(let c=0;c<n-a-b;c++){let A0=[a,b,c],M=crop(C,A0),L=I(n,M);A(L.length<=n-a-b-c,'spread');Q.crops++;for(let x of L){let h=histogram(C,x,M),old=histogram(C,x,F);A(h.every((v,i)=>v<=old[i]-A0[i]));Q.cropRoots++;}A(boundary(C,M)<=G[0]);if(L.length===n-a-b-c){A(oneWay(C,M));Q.saturated++;}}
 for(let M=1;M<=F;M++)if(oneWay(C,M)){mods.push(M);let a=thresh(C,M);A(crop(C,a)===M&&pc(M)===n-a.reduce((s,x)=>s+x));Q.modules++;
  if(n<=6&&z<5){let H=compose(P,C,M,Q);A(H.every((x,i)=>x===G[i]));Q.compositionChecks+=8;}
  let R=F^M;if(R&&oneWay(C,R)){let H=partition(C,M,R);A(H.every((x,i)=>x===G[i]));Q.partitionChecks+=8;}
 }
 for(let i=0;i<mods.length;i++)for(let j=i+1;j<mods.length;j++){let L=mods[i],R=mods[j],M=L&R;Q.modulePairs++;if(M){A(oneWay(C,L|R)&&oneWay(C,M));let a=thresh(C,L),b=thresh(C,R);A(thresh(C,M).every((x,i)=>x===Math.max(a[i],b[i]))&&thresh(C,L|R).every((x,i)=>x===Math.min(a[i],b[i])));}else {let A0=I(n,L),B0=I(n,R),i0=new Set(B0.map(y=>C[A0[0]][y])),j0=new Set(A0.map(x=>C[B0[0]][x]));A([...i0].every(x=>!j0.has(x))&&(i0.size===1||j0.size===1));}}
 if(n<=8&&z<8){let Nr=Array(n).fill(0);for(let x=0;x<n;x++)for(let r of histogram(C,x,F))Nr[r]++;for(let j=0;j<=n;j++){let s=0;for(let D=0;D<=F;D++)if(pc(D)===j)s+=boundary(C,F^D);let expected=Nr.reduce((v,w,r)=>v+w*choose(n-1-r,j-r),0);A(s===expected);Q.deletionChecks++;}}
}
let P=[[0,0,0],[20,2,0],[200,1,0]],C=matrix(P),R=3;A(oneWay(C,R)&&C[2][0]!==C[2][1]);Q.reciprocalCounter={P,C,R,a:thresh(C,R)};
console.log(JSON.stringify(Q,null,2));
