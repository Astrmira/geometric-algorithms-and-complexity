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


function F(P){let C=matrix(P);A(C);return GG(C);}
function countRegion(G){let g=G[0],n=0;for(let x=1;x<=G[6];x++)for(let y=1;y<=G[5];y++)for(let z=1;z<=G[3];z++)if(x+y+z<=g&&x+y<=G[4]&&x+z<=G[2]&&y+z<=G[1])n++;return n;}
const B=(n,k)=>k===2?n*(n-1)/2:n*(n-1)*(n-2)/6;
let R={tested:0,byGap:{},small:{},violations:0};for(let m=1;m<=8;m++)for(let n=1;n<=8;n++)for(let z=0;z<10;z++){
 // R child is balanced lex two-level hierarchy (hence full packing known); L arbitrary class0 chain in increasing a,c with b permutation.
 let R0=[];let u=m,v=n;for(let a=0;a<u;a++)for(let b=0;b<v;b++)R0.push([100*a+2*b,200*a+b,0]); // leading omitted0, next omitted1
 // Keep R width small for native exact control, choose L relative b threshold when R outside vertices all agree.
 let N=1+rand(8),L=[];let b=Array.from({length:N},(_,i)=>i*20+1);for(let j=N-1;j>0;j--){let x=rand(j+1);[b[j],b[x]]=[b[x],b[j]];}
 for(let i=0;i<N;i++)L.push([1000*i,b[i],0]);
 // Outside R shifted so all a,c exceed L. To ensure R sees every L uniformly, shrink/compress local b values of R relative to L b gaps by scaling L's b.
 let scale=10000,cut=rand(N+1)*20*scale;L=L.map(p=>[scale*p[0],scale*p[1],0]);
 let d=scale*(1000*N+1000),R0s=R0.map(p=>[p[0]+d,p[1]+cut,0]);
 let P=L.concat(R0s),C=matrix(P);if(!C)continue;let GL=tables(L).G,GR=tables(R0s).G,G=tables(P).G;let h=G[0]-GR[6];A(h>=2&&GL[1]<=h&&R0s.length<=countRegion(GR)&&P.length<=B(G[0],3));
 R.byGap[h]=1+(R.byGap[h]||0);if(h<=4){let what={h,W:GR[6],g:G[0],L:L.length,R:R0s.length,GL,GR,G};R.small[h]=what;}
 R.tested++;
}

R.explicit=[];
for(let W of [1,2,4,8])for(let P0 of [[0,1],[0,2,1,4,3]]){
 let scale=1000,cut=P0.length===2?scale/2:1.5*scale;
 let L=P0.map((b,i)=>[100000*i,b*scale,0]),R0=Array.from({length:W},(_,i)=>[1000000+i,cut+2*i,0]),P=L.concat(R0),C=matrix(P);A(C);
 for(let x=0;x<L.length;x++)for(let y=L.length;y<P.length;y++){A(C[x][y]===0);A(C[y][x]===C[L.length][x]);}
 let GL=GG(matrix(L)),GR=GG(matrix(R0)),G=GG(C),h=G[0]-GR[6];A(GR[6]===W&&h=== (P0.length===2?3:4));A(L.length<=B(G[0],3)-R0.length);
 let holeOuter=B(h,3),needed=Math.max(0,L.length-holeOuter),A0=L.filter((_,i)=>C[L.length][i]===1),B0=L.filter((_,i)=>C[L.length][i]===2),holes=new Set;
 for(let [j,X]of [[1,A0],[2,B0]])if(X.length){let q=GG(matrix(X))[1];A(q+GR[1<<j]<=G[0]);for(let x=1;x<=W;x++)for(let y=1;y<=G[0]-2;y++)for(let z=1;z<=G[0]-2;z++)if(x+y+z<=G[0]&&(j===1?x+z:x+y)>GR[1<<j])holes.add([x,y,z].join());}
 A(holes.size>=needed);R.explicit.push({W,h,L:L.length,g:G[0],outer:holeOuter,needed,holes:holes.size,GL,GR,G});
}
let RP=[[7038,14550,0],[13254,13802,0],[2826,10696,0],[13882,12764,0]],Lx=[-200000,10697,0],PP=[Lx,...RP],C=matrix(PP);A(C&&PP.slice(1).every((_,j)=>C[0][j+1]===0));let GR=GG(matrix(RP)),GP=GG(C);A(GR.every((x,i)=>x===GP[i])&&JSON.stringify(GR)===JSON.stringify([5,4,4,3,3,2,1,0]));R.noSurplus={L:Lx,R:RP,G:GR};console.log(JSON.stringify(R,null,2));