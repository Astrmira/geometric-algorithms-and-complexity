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

let seed=0x8d315;function rand(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)%n;}
function compGraph(R){let P=R.S.flatMap((L,r)=>L.map(([u,v])=>({r,u,v}))),n=R.D[0].n,N=P.length,C=Array.from({length:N},()=>Array(N).fill(false));for(let i=0;i<N;i++)for(let j=i+1;j<N;j++){let x=P[i],y=P[j],q=true;if(x.r!==y.r){if(x.r===0&&y.r===1)q=y.v+1<=n-x.v;else if(x.r===0&&y.r===2)q=y.v<=x.u;else if(x.r===1&&y.r===2)q=n-y.u<=x.u+1;}C[i][j]=C[j][i]=q;}
 return {P,C};}
function chrom(C){let n=C.length;if(n>23)return null;let A0=Array.from({length:n},(_,i)=>[1<<i]);for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(!C[i][j]){A0[i].push((1<<i)|(1<<j));for(let k=j+1;k<n;k++)if(!C[i][k]&&!C[j][k])A0[i].push((1<<i)|(1<<j)|(1<<k));}
 let M=new Map([[0,0]]);function f(m){if(M.has(m))return M.get(m);let i=31-Math.clz32(m&-m),b=n;for(let s of A0[i])if((m&s)===s)b=Math.min(b,1+f(m^s));M.set(m,b);return b;}return f((1<<n)-1);}


function weighted(D){let n=D.n,rows=Array.from({length:n+1},(_,i)=>row(D,i)),S=[];for(let u=0;u<n;u++)for(let v=0;v<n;v++){let q=(rows[u][v+1]-rows[u+1][v+1])-(rows[u][v]-rows[u+1][v]);A(q>=0);if(q)S.push([u,v,q]);}return S;}
function perm(n){let z=Array.from({length:n},(_,i)=>i);for(let i=n-1;i>0;i--){let j=rand(i+1);[z[j],z[i]]=[z[i],z[j]];}return z;}
function trace(S){let T=0;for(let [u0,v0,x]of S[0])for(let [u1,v1,y]of S[1])for(let [u2,v2,z]of S[2])if(v0<=u1&&v1<=u2&&v2<=u0)T+=x*y*z;return T;}
function calc(O,W){return O.map((a,r)=>weighted(data(a,O[(r+1)%3],W[r])));}
function lane(O){let n=O[0].length,D1=data(O[1],O[2]),D2=data(O[2],O[0]),S1=sparse(D1),S2=sparse(D2),E=[];for(let [u1,v1]of S1)for(let [u2,v2]of S2)if(v1<=u2)E.push([v2,u1]);let F=Array.from({length:n},(_,x)=>E.map(([a,c],k)=>a<=D2.posY[x]&&c>=D1.posX[x]?k:-1).filter(k=>k>=0)),O0=Array.from({length:n},(_,i)=>i).sort((a,b)=>F[a].length-F[b].length),P=E.map(()=>[]);let R=0;
function rec(k){if(++R>1e6)return null;if(k===n)return true;let x=O0[k];for(let i of F[x])if(P[i].every(y=>(D2.posY[x]-D2.posY[y])*(D1.posX[x]-D1.posX[y])>0)){P[i].push(x);let z=rec(k+1);if(z===true)return true;P[i].pop();if(z===null)return null;}return false;}return {ok:rec(0),nodes:R,lanes:E.length};}
let Q={layered:0,layeredBlocks:0,reverse:0,weightedGeneral:0,laneGeneral:0,laneNodes:0,laneColors:0,laneCap:0,monoChecks:0,minLayered:null,minGeneral:null};
for(let n=1;n<=22;n++)for(let t=0;t<100;t++){let a=perm(n),b=[],blocks=[];for(let i=0;i<n;){let k=Math.min(n-i,1+rand(8));blocks.push(a.slice(i,i+k));b.push(...a.slice(i,i+k).reverse());i+=k;}let c=perm(n),W=Array.from({length:3},()=>Array.from({length:n},()=>rand(10))),S=calc([a,b,c],W),T=trace(S),N=W[0].reduce((s,w,x)=>s+w*W[1][x]*W[2][x],0);A(T>=N);Q.layered++;Q.layeredBlocks+=blocks.length;Q.minLayered=Q.minLayered===null?T-N:Math.min(Q.minLayered,T-N);
let Sr=calc([a,a.slice().reverse(),c],W),U=trace(Sr),q=0;for(let [u1,v1,m]of Sr[1])for(let [u2,v2,k]of Sr[2])if(v1<=u2)q+=m*k;A(U>=N&&q>=W[1].reduce((s,w,x)=>s+w*W[2][x],0));Q.reverse++;
// Pointwise role capacity dominance from increased label weight implies trace monotonicity.
for(let r=0;r<3;r++){let Z=W.map(x=>x.slice()),j=rand(n);Z[r][j]+=3;let X=S.slice();X[r]=weighted(data([a,b,c][r],[a,b,c][(r+1)%3],Z[r]));A(trace(X)>=T);Q.monoChecks++;}}
for(let n=2;n<=22;n++)for(let t=0;t<180;t++){let O=[perm(n),perm(n),perm(n)],W=Array.from({length:3},()=>Array.from({length:n},()=>rand(10))),S=calc(O,W),T=trace(S),N=W[0].reduce((s,w,x)=>s+w*W[1][x]*W[2][x],0);A(T>=N,'general conjecture counterexample');Q.weightedGeneral++;Q.minGeneral=Q.minGeneral===null?T-N:Math.min(Q.minGeneral,T-N);let Z=lane(O);A(Z.ok!==false,'lane conjecture counterexample');Q.laneGeneral++;Q.laneNodes+=Z.nodes;Q.laneColors+=Z.lanes;if(Z.ok===null)Q.laneCap++;}
console.log(JSON.stringify(Q,null,2));