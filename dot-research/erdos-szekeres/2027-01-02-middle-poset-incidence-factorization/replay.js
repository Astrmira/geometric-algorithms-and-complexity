// Node.js standalone. Exact integer rational geometry, no dependencies.
const assert = (v,m="assert")=>{if(!v)throw Error(m)};
let seed=0x7485ab39;function rand(m){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;seed>>>=0;return seed%m}
function det(p,q,r){return p[0]*(q[1]*r[2]-q[2]*r[1])-p[1]*(q[0]*r[2]-q[2]*r[0])+p[2]*(q[0]*r[1]-q[1]*r[0])}
function geom(P){
 let n=P.length,E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){
 let den=P[j][0]*P[i][2]-P[i][0]*P[j][2],num=P[j][1]*P[i][2]-P[i][1]*P[j][2];assert(den>0n,"x-order");E.push([i,j,num,den])}
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++)assert(det(P[i],P[j],P[k])!==0n,"GP");
 E.sort((a,b)=>{let d=a[2]*b[3]-b[2]*a[3];return d<0n?-1:d>0n?1:a[0]-b[0]||a[1]-b[1]});
 let rank=E=>{let A=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j?0:-999));for(let [i,j]of E)for(let h=0;h<=i;h++)if(A[h][i]>=0)A[h][j]=Math.max(A[h][j],A[h][i]+1);return A}
 let U=rank(E),C=rank(E.slice().reverse());return {E,U,C,H:U[0][n-1]+C[0][n-1]};
}
function phase(P,[i,j,m,d]){let b=P.length-1;if(i===0&&j===b)return 5;if(j===b)return 1;if(i===0)return 3;let [x,y,w]=P[i];if(m*(w-x)<-y*d)return 0;if(m*x>y*d)return 4;return 2}
function eye(n){return Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j?1n:0n))}
function mul(A,B){let n=A.length,C=Array.from({length:n},()=>Array(n).fill(0n));for(let i=0;i<n;i++)for(let k=0;k<n;k++)if(A[i][k])for(let j=0;j<n;j++)if(B[k][j])C[i][j]+=A[i][k]*B[k][j];return C}
function mulRight(A,i,j,z){for(let h=0;h<A.length;h++)A[h][j]+=z*A[h][i]}
function product(n,E,z){let A=eye(n);for(let [i,j]of E)mulRight(A,i,j,z);return A}
function equal(A,B){return A.every((r,i)=>r.every((x,j)=>x===B[i][j]))}
function degree(x,B){if(x===0n)return -999;assert(x>0n);let k=0;while(x>=B){x/=B;k++}return k}
function sub(A){return A.slice(1,-1).map(r=>r.slice(1,-1))}
function sum(A){return A.reduce((s,x)=>s+x,0n)}
function block(A,k){return A.map(r=>r[k])}
function replay(P,stats,expected){
 let n=P.length,m=n-2,b=n-1,G=geom(P),E=G.E,Z=1n<<BigInt(n+3);
 let phases=Array.from({length:6},()=>[]);for(let e of E)phases[phase(P,e)].push(e);
 let F=product(n,E,Z),I=product(n,E.slice().reverse(),-Z),V=product(n,E.slice().reverse(),Z),R=sub(product(n,phases[0],Z)),N=sub(product(n,phases[2],Z)),L=sub(product(n,phases[4],Z));
 let Ri=sub(product(n,phases[0].slice().reverse(),-Z)),Ni=sub(product(n,phases[2].slice().reverse(),-Z)),Li=sub(product(n,phases[4].slice().reverse(),-Z));
 assert(equal(F,product(n,phases.flat(),Z)),"phase");assert(equal(mul(F,I),eye(n))&&equal(mul(I,F),eye(n)),"inverse");
 assert(equal(sub(F),mul(mul(R,N),L))&&equal(sub(I),mul(mul(Li,Ni),Ri)),"interior");
 let NR=mul(Ni,Ri),LN=mul(Li,Ni);
 for(let i=0;i<m;i++){
 assert(F[0][i+1]===Z*sum(block(L,i)),"a row");
 assert(F[i+1][b]===Z*sum(R[i]),"b col");
 assert(I[0][i+1]===-Z*sum(block(NR,i)),"inv a row");
 assert(I[i+1][b]===-Z*sum(LN[i]),"inv b col");
 stats.endpointChecks+=4}
 assert(F[0][b]===Z&&I[0][b]===-Z+Z*Z*sum(Ni.map(sum)),"ab");
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){assert(degree(F[i][j],Z)===G.U[i][j]&&degree(V[i][j],Z)===G.C[i][j],"degrees");stats.degreeChecks+=2}
 let countM=phases[2].length,PM=Array.from({length:m},()=>Array(m).fill(0n));
 for(let [i,j]of phases[2])PM[i-1][j-1]=1n;
 if(expected){for(let i=0;i<m;i++)for(let j=i+1;j<m;j++){assert(PM[i][j]===BigInt(expected[i]<expected[j]),"specified poset");stats.posetChecks++}assert(G.H===(countM?4:3),"realization H")}
 // independently check descending-middle paths of two edges from raw exact slopes.
 let bad=0;for(let [i,j,y,x]of phases[2])for(let [k,l,v,u]of phases[2])if(j===k&&y*u>v*x)bad++;
 assert((G.H<=4)===(bad===0),"middle cap characterization");
 if(G.H<=4){let alpha=eye(m);for(let i=0;i<m;i++)for(let j=i+1;j<m;j++)alpha[i][j]=-Z*PM[i][j];assert(equal(alpha,Ni),"linear inverse");
 let zeta=eye(m);for(let i=0;i<m;i++)for(let j=i+1;j<m;j++)zeta[i][j]=PM[i][j];let Mu=sub(product(n,phases[2],-1n));assert(equal(mul(Mu,zeta),eye(m))&&equal(mul(zeta,Mu),eye(m)),"Mobius");
 // independent chain count by DAG recurrence
 let chains=eye(m);for(let i=m-1;i>=0;i--)for(let j=i+1;j<m;j++)if(PM[i][j])for(let k=j;k<m;k++)chains[i][k]+=Z*chains[j][k];
 assert(equal(chains,N),"chain count");stats.incidenceChecks++}
 stats.stock++;stats.nMax=Math.max(stats.nMax,m);stats.middleEdges+=countM;stats.H[G.H]=(stats.H[G.H]||0)+1;
}
function construct(pi){let n=pi.length,M=BigInt(2*n+4),C=BigInt(2*n+1)*M**BigInt(n);return [[0n,0n,1n],...pi.map((k,i)=>{let r=BigInt(i+1),v=M**BigInt(k);return[r,1n,r+C-v]}),[1n,0n,1n]]}
function* perms(n,a=[]){if(a.length===n){yield a;return}for(let i=1;i<=n;i++)if(!a.includes(i))yield*perms(n,[...a,i])}
function stat(){return{stock:0,nMax:0,middleEdges:0,degreeChecks:0,endpointChecks:0,posetChecks:0,incidenceChecks:0,H:{}}}
function arbitrary(n){for(;;){let P=[[0n,0n,BigInt(n+1)],...Array.from({length:n},(_,i)=>[BigInt(i+1),BigInt(1+rand(50000)),BigInt(n+1)]),[BigInt(n+1),0n,BigInt(n+1)]],ok=true;outer:for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++)for(let k=j+1;k<P.length;k++)if(!det(P[i],P[j],P[k])){ok=false;break outer}if(ok)return P}}
function run(mode){let mx=mode==="small"?5:7, cnt=mode==="small"?100:1800,S=stat(),A=stat(),permCount={};for(let n=1;n<=mx;n++){let before=S.stock;for(let p of perms(n))replay(construct(p),S,p);permCount[n]=S.stock-before}
for(let i=0;i<cnt;i++)replay(arbitrary(1+rand(mode==="small"?8:15)),A);
let Q=construct([1,3,2,4]);let r=geom(Q);let b4pairs=[];for(let i=0;i<4;i++)for(let j=0;j<4;j++)if(i!==j){assert(((1<<i)&((15)^(1<<j)))===(1<<i));b4pairs.push([i,j])}return{mode,permCount,realizations:S,arbitrary:A,diamond:{H:r.H,homogeneous:Q.map(p=>p.map(String)),B4CrossComparabilities:b4pairs.length}}
}
if(typeof process!=="undefined")console.log(JSON.stringify(run(process.argv[2]||"default"),null,2));
