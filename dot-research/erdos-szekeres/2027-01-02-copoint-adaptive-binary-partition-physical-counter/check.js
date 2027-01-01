'use strict';
const A=(x,m)=>{if(!x)throw Error(m||'assert')},pc=x=>{let z=0;while(x){z++;x&=x-1;}return z;};
function rank(P){let V=P.map(p=>[p[0],p[1],p[0]-p[1]]),O=[];for(let k=0;k<3;k++){let L=V.map((_,i)=>i).sort((a,b)=>V[a][k]-V[b][k]);for(let j=1;j<L.length;j++)if(V[L[j]][k]===V[L[j-1]][k])return null;O.push(L);}return O;}
class Fenwick {
 constructor(n){this.n=n;this.F=new Float64Array(n+1);this.arg=new Int32Array(n+1).fill(-1);}
 get(i){let v=0,j=-1;for(;i>0;i-=i&-i)if(this.F[i]>v){v=this.F[i];j=this.arg[i];}return [v,j];}
 put(i,v,j=-1){for(;i<=this.n;i+=i&-i)if(v>this.F[i]){this.F[i]=v;this.arg[i]=j;}}
}
function data(X,Y,w=null){let n=X.length,posX=new Int32Array(n),posY=new Int32Array(n);X.forEach((r,i)=>posX[r]=i);Y.forEach((r,i)=>posY[r]=i);return {n,X,Y,posX,posY,w};}
function suffix(D){let {n,X,posY,w}=D,F=new Fenwick(n),H=new Float64Array(n+1),m=0;for(let i=n-1;i>=0;i--){let x=X[i],r=n-posY[x],v=(w?w[x]:1)+F.get(r-1)[0];F.put(r,v);m=Math.max(m,v);H[i]=m;}return H;}
function row(D,i){let {n,Y,posX,w}=D,F=new Fenwick(n),L=new Float64Array(n+1),m=0;for(let j=0;j<n;j++){let x=Y[j],r=posX[x];if(r>=i){let v=(w?w[x]:1)+F.get(r)[0];F.put(r+1,v);m=Math.max(m,v);}L[j+1]=m;}return L;}
function chain(D,i,j){let {n,Y,posX,w}=D,F=new Fenwick(n),pred=new Int32Array(n).fill(-1),best=-1,m=0;for(let l=0;l<j;l++){let x=Y[l],r=posX[x];if(r>=i){let [u,p]=F.get(r),v=u+(w?w[x]:1);pred[x]=p;F.put(r+1,v,x);if(v>m){m=v;best=x;}}}let P=[];while(best>=0){P.push(best);best=pred[best];}P.reverse();return {value:m,roots:P};}
function sparse(D,Q=null){A(!D.w,'unweighted');let H=suffix(D),S=[],seen=new Set;for(let i=0;i<D.n;i++){A(H[i]-H[i+1]===0||H[i]-H[i+1]===1);if(H[i]===H[i+1])continue;let A0=row(D,i),B0=row(D,i+1),v=-1,last=0;for(let j=0;j<=D.n;j++){let x=A0[j]-B0[j];A(x===0||x===1);A(x>=last);if(x>last){A(v===-1&&j>0);v=j-1;}last=x;}A(v>=0&&!seen.has(v));seen.add(v);S.push([i,v]);if(Q)Q.rows+=2;}A(S.length===H[0]);return S;}
function upper(L,x){let a=0,b=L.length;while(a<b){let m=(a+b)>>1;if(L[m]<=x)a=m+1;else b=m;}return a;}
function lower(L,x){let a=0,b=L.length;while(a<b){let m=(a+b)>>1;if(L[m]<x)a=m+1;else b=m;}return a;}
function rectangleMatrix(X,Y,S,rx,ry){let r=X.length,c=Y.length,K=c+1,D=new Int32Array((r+1)*K);
 for(let p of S){let [x0,x1]=rx(p),[y0,y1]=ry(p);if(x0>=x1||y0>=y1)continue;D[x0*K+y0]++;D[x1*K+y0]--;D[x0*K+y1]--;D[x1*K+y1]++;}
 let T=Array.from({length:r},()=>new Int32Array(c));for(let i=0;i<r;i++)for(let j=0;j<c;j++){let k=i*K+j,v=D[k]+(i?D[k-K]:0)+(j?D[k-1]:0)-(i&&j?D[k-K-1]:0);D[k]=v;T[i][j]=v;}return T;}
function orders(P,w=null){let O=rank(P);if(!O)return null;let [a,b,c]=O;return [data(a,c.slice().reverse(),w&&w[0]),data(b,c,w&&w[1]),data(b.slice().reverse(),a,w&&w[2])];}
function compressed(D,S){let n=D[0].n,A0=new Set([0]),B0=new Set([0]),C0=new Set([0]);for(let [u,v]of S[0]){A0.add(u+2);C0.add(n-v+1);}for(let [u,v]of S[1]){B0.add(u+2);C0.add(v+1);}for(let [u,v]of S[2]){B0.add(n-u);A0.add(v+1);}
 let X=[...A0].sort((a,b)=>a-b),Y=[...B0].sort((a,b)=>a-b),Z=[...C0].sort((a,b)=>a-b);
 let L0=rectangleMatrix(X,Z,S[0],p=>[0,upper(X,p[0]+1)],p=>[0,upper(Z,n-p[1])]);
 let L1=rectangleMatrix(Y,Z,S[1],p=>[0,upper(Y,p[0]+1)],p=>[lower(Z,p[1]+1),Z.length]);
 let L2=rectangleMatrix(X,Y,S[2],p=>[lower(X,p[1]+1),X.length],p=>[lower(Y,n-p[0]),Y.length]);
 return {L0,L1,L2,X,Y,Z};}
function optimize(T,Q=null){let {L0,L1,L2,X,Y,Z}=T,G=Array(8).fill(-1),W=Array(8);G[7]=0;W[7]=[0,0,0];
 for(let E=0;E<7;E++)for(let a=0;a<X.length;a++){
  function value(b,c){if(Q)Q.evals++;return (E&1?0:L0[a][c])+(E&2?0:L1[b][c])+(E&4?0:L2[a][b]);}
  function rec(lo,hi,l,r){if(lo>=hi)return;let b=(lo+hi)>>1,best=-Infinity,p=l;for(let c=l;c<=r;c++){let v=value(b,c);if(v>=best){best=v;p=c;}}if(best>G[E]){G[E]=best;W[E]=[X[a],Y[b],Z[p]];}rec(lo,b,p,r);rec(b+1,hi,l,p);}
  rec(0,Y.length,0,Z.length-1);
 }return {G,W};}
function fast(P,Q=null){let D=orders(P);A(D);let S=D.map(x=>sparse(x,Q)),T=compressed(D,S),R=optimize(T,Q);return {D,S,T,...R};}
function clip(x,n){return Math.max(0,Math.min(n,x));}
function physical(p,n){let [a,b,c]=p;return [[clip(a-1,n),clip(n+1-c,n)],[clip(b-1,n),clip(c,n)],[clip(n-b,n),clip(a,n)]];}
function reconstruct(D,S,p){let M=physical(p,D[0].n);return S.map((L,r)=>L.filter(([u,v])=>u>=M[r][0]&&v<M[r][1]).length);}
function fullTables(D){let n=D[0].n,L=D.map(x=>Array.from({length:n+1},(_,i)=>row(x,i))),X=Array.from({length:n+2},(_,i)=>i),Y=X,Z=X,L0=X.map(a=>Z.map(c=>L[0][clip(a-1,n)][clip(n+1-c,n)])),L1=Y.map(b=>Z.map(c=>L[1][clip(b-1,n)][clip(c,n)])),L2=X.map(a=>Y.map(b=>L[2][clip(n-b,n)][clip(a,n)]));return {L,L0,L1,L2,X,Y,Z};}
function brute(T){let {X,Y,Z,L0,L1,L2}=T,G=Array(8).fill(0);for(let a=0;a<X.length;a++)for(let b=0;b<Y.length;b++)for(let c=0;c<Z.length;c++){let x=L0[a][c],y=L1[b][c],z=L2[a][b];for(let E=0;E<7;E++)G[E]=Math.max(G[E],(E&1?0:x)+(E&2?0:y)+(E&4?0:z));}return G;}
function maxdiff(P,x,y){let d=P[y].map((v,k)=>v-P[x][k]);return d.indexOf(Math.max(...d));}
function subset(P,w=null){let G=Array(8).fill(0),n=P.length,C=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j?-1:maxdiff(P,i,j)));for(let M=1;M<1<<n;M++)for(let E=0;E<7;E++){let s=0;for(let x=0;x<n;x++)if(M>>x&1){let B=E;for(let y=0;y<n;y++)if(x!==y&&(M>>y&1))B|=1<<C[x][y];for(let r=0;r<3;r++)if(!(B>>r&1))s+=w?w[r][x]:1;}G[E]=Math.max(G[E],s);}return G;}
function witness(P,R,w,Q){let n=P.length;for(let E=0;E<7;E++){let M=physical(R.W[E],n),sum=0,roles=[];for(let r=0;r<3;r++)if(!(E>>r&1)){let C=chain(R.D[r],M[r][0],M[r][1]);sum+=C.value;for(let x of C.roots)roles.push([x,r]);}A(sum===R.G[E]);Q.witnesses++;
 // For huge witnesses avoid quadratic direct graph pair loops. Ordered chains and threshold comparisons still certify all.
 if(roles.length<=200)for(let i=0;i<roles.length;i++)for(let j=i+1;j<roles.length;j++){let [x,r]=roles[i],[y,s]=roles[j];A(x===y?r!==s:maxdiff(P,x,y)!==r&&maxdiff(P,y,x)!==s);Q.witnessPairs++;}}}

function maxs(P){let U=[...new Map(P.map(q=>[q.join(),q])).values()];return U.filter(p=>!U.some(q=>q.every((v,i)=>v>=p[i])&&q.some((v,i)=>v>p[i]))).sort((a,b)=>a[0]-b[0]||a[1]-b[1]||a[2]-b[2]);}
function product(a,b,c){let K=8*Math.max(a,b,c)+1,P=[];for(let x=0;x<a;x++)for(let y=0;y<b;y++)for(let z=0;z<c;z++){let v=[K*y+z,K*K*x-z,-K*K*x-K*y];P.push(v.map(q=>q-v[2]));}
 A(rank(P));return P;}
const Macro=[[4397,247,0],[4622,9439,0],[7820,2302,0],[3586,2966,0]],C=Macro.map((p,i)=>Macro.map((q,j)=>i===j?null:maxdiff(Macro,i,j)));
const K=[[2,5,22],[11,11,10],[15,5,16],[13,8,1]],L=K.map(v=>product(...v)),B=4*Math.max(...L.flat(2).map(Math.abs))+1,P=L.map((X,i)=>X.map(x=>x.map((v,j)=>B*Macro[i][j]+v)));
function exactRegion(X){let R=fast(X),{T}=R,{X:a,Y:b,Z:c,L0,L1,L2}=T,W0=Math.max(...L0.flatMap(p=>[...p])),W1=Math.max(...L1.flatMap(p=>[...p])),H=Array.from({length:W0+1},()=>new Int32Array(W1+1).fill(-1));let E=0;
 for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)for(let k=0;k<c.length;k++){let x=L0[i][k],y=L1[j][k],z=L2[i][j];H[x][y]=Math.max(H[x][y],z);E++;}
 for(let i=W0;i>=0;i--)for(let j=W1;j>=0;j--){if(i<W0)H[i][j]=Math.max(H[i][j],H[i+1][j]);if(j<W1)H[i][j]=Math.max(H[i][j],H[i][j+1]);}
 let v=0;for(let i=1;i<=W0;i++)for(let j=1;j<=W1;j++)v+=Math.max(0,H[i][j]);let Q=[];for(let i=0;i<=W0;i++)for(let j=0;j<=W1;j++)if(H[i][j]>=0)Q.push([i,j,H[i][j]]);
 return {v,F:maxs(Q),G:R.G,thresholds:[a.length,b.length,c.length],E};}
function macroCompose(m){let Q=[];for(let s=1;s<16;s++)if((m&s)===s){let p=[0,0,0];for(let i=0;i<4;i++)if(s>>i&1){let E=0;for(let j=0;j<4;j++)if(i!==j&&(s>>j&1))E|=1<<C[i][j];for(let r=0;r<3;r++)if(!(E>>r&1))p[r]+=K[i][r];}Q.push(p);}return maxs(Q);}
function vol(P){let X=Math.max(0,...P.map(p=>p[0])),Y=Math.max(0,...P.map(p=>p[1])),v=0;for(let x=1;x<=X;x++)for(let y=1;y<=Y;y++)v+=Math.max(0,...P.filter(p=>p[0]>=x&&p[1]>=y).map(p=>p[2]));return v;}
let Q={Macro,C,K,scale:B,roots:P.map(p=>p.length),crossClassChecks:0,subset:[],gaps:[],totalThresholdTriples:0};
for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)for(let x of P[i])for(let y of P[j]){A(maxdiff([x,y],0,1)===C[i][j]&&maxdiff([x,y],1,0)===C[j][i]);Q.crossClassChecks+=2;}
let V=[0];for(let m=1;m<16;m++){let X=P.flatMap((p,i)=>m>>i&1?p:[]),R=exactRegion(X),F=macroCompose(m),v=vol(F);A(JSON.stringify(R.F)===JSON.stringify(F)&&R.v===v,'exact region '+m);V.push(v);Q.totalThresholdTriples+=R.E;Q.subset.push({m,n:X.length,v,F,G:R.G,thresholds:R.thresholds,E:R.E});}
for(let m=1;m<8;m++){let g=V[15]-V[m]-V[15^m];A(g<0);Q.gaps.push(g);}Q.V=V;Q.childSum=Q.roots.reduce((a,b)=>a+b,0);Q.parent=V[15];Q.surplus=Q.parent-Q.childSum;console.log(JSON.stringify(Q,null,2));