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


function effective(G,i,x){let [j,k]=[0,1,2].filter(r=>r!==i),M=Math.min(G[1<<i],G[0]-x),U=Math.min(G[7^(1<<j)],G[1<<k]-x,M-1),V=Math.min(G[7^(1<<k)],G[1<<j]-x,M-1);if(M<2||U<1||V<1)return {U:0,V:0,M:0,size:0};M=Math.min(M,U+V);let size=0;for(let y=1;y<=U;y++)size+=Math.max(0,Math.min(V,M-y));A(Math.max(U,V)+1<=M&&M<=U+V);return {U,V,M,size};}
function volume(G){let N=0;for(let x=1;x<=G[6];x++)N+=effective(G,0,x).size;return N;}
function macroCap(C,T){let n=C.length,R=[0,0,0];for(let M=1;M<1<<n;M++){let A0=0,B0=0,D0=0;for(let z=0;z<n;z++)if(M>>z&1){let E=1;for(let y=0;y<n;y++)if(y!==z&&(M>>y&1))E|=1<<C[z][y];let q=T[z];if(!(E&2))A0+=q.U;if(!(E&4))B0+=q.V;D0+=E===1?q.M:E===3?q.V:E===5?q.U:0;}R[0]=Math.max(R[0],A0);R[1]=Math.max(R[1],B0);R[2]=Math.max(R[2],D0);}return R;}
function compose(C,T){let n=C.length,R=Array(8).fill(0);for(let M=1;M<1<<n;M++)for(let E=0;E<7;E++){let s=0;for(let z=0;z<n;z++)if(M>>z&1){let b=E;for(let y=0;y<n;y++)if(y!==z&&(M>>y&1))b|=1<<C[z][y];s+=T[z][b];}R[E]=Math.max(R[E],s);}return R;}
function macroStock(p){return p.map((b,i)=>[1000*i,b,0]);}
function childSurrogate({U,V,M}){let L=[],b=0;for(let j=1;j<=U;j++){let len=Math.min(V,M-U+j-1);for(let r=0;r<len;r++)L.push([1000*j+10*(len-r),b++,0]);}return L;}
function substitute(P,L){let D=4*Math.max(1,...L.flat(2).map(Math.abs))+1;return P.flatMap((p,i)=>L[i].map(l=>p.map((v,j)=>v*D+l[j])));}
let Q={stocks:0,points:0,capacities:0,slices:0,inequalities:0,actualSurrogates:0,exactVolumeEqual:0,minSurplus:1e9,primeExample:null};
function test(P,L,independent=false){let C=matrix(P),T=L.map(X=>tables(X).G),F=substitute(P,L),D=matrix(F);A(C&&D);let G=tables(F).G,H=compose(C,T);A(G.every((x,i)=>x===H[i]));Q.capacities+=8;Q.stocks++;Q.points+=F.length;
 let expected=T.reduce((s,t)=>s+volume(t),0),actual=volume(G);A(expected<=actual,'volume add');Q.minSurplus=Math.min(Q.minSurplus,actual-expected);if(actual===expected)Q.exactVolumeEqual++;
 for(let x=1;x<=G[6];x++){let K=T.map(t=>effective(t,0,x)),z=macroCap(C,K),P0=effective(G,0,x);A(z[0]<=P0.U&&z[1]<=P0.V&&z[2]<=P0.M);let sum=K.reduce((s,q)=>s+q.size,0);A(sum<=P0.size);Q.slices++;Q.inequalities+=4;
 if(independent){let L2=K.map(childSurrogate);if(sum&&sum<=130){let V=substitute(P,L2),H0=tables(V).G;A(matrix(V)&&V.length===sum&&H0[5]===z[0]&&H0[3]===z[1]&&H0[1]===z[2]);Q.actualSurrogates++;}}}
 return {G,T,expected,actual,points:F.length};}
for(let n=2;n<=9;n++)for(let t=0;t<55;t++){let q=Array.from({length:n},(_,i)=>i);for(let i=n-1;i>0;i--){let j=rand(i+1);[q[i],q[j]]=[q[j],q[i]];}
 let L=q.map(()=>{for(;;){let P=Array.from({length:1+rand(9)},()=>[rand(1001),rand(1001),0]);if(matrix(P))return P;}});test(macroStock(q),L,t<3);}
let M=macroStock([2,4,1,3]),L=M.map(()=>{let V=[];for(let a=0;a<2;a++)for(let b=0;b<2;b++)for(let c=0;c<2;c++)V.push([10000*a+100*b+c,20000*a+10*b-2*c,0]);return V;});Q.primeExample=test(M,L,true);Q.primeExample.macro=M;Q.primeExample.children=L;
console.log(JSON.stringify(Q,null,2));