console.log(JSON.stringify((function(){
let seed=0x913b747;function rand(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)%n;}
function stage(P){let n=P.length,O=[0,1,2].map(r=>Array.from({length:n},(_,i)=>i).sort((a,b)=>{let f=p=>r===0?p[0]:r===1?p[1]-p[0]:-p[1];return f(P[a])-f(P[b]);})),I=O.map(p=>{let q=Array(n);p.forEach((x,i)=>q[x]=i);return q;});return {O,I};}
function stock(n){for(;;){let P=Array.from({length:n},()=>[rand(100001),rand(100001),0]);if([0,1,2].every(r=>new Set(P.map(p=>r===0?p[0]:r===1?p[1]-p[0]:-p[1])).size===n))return P;}}
function table(O,I,r,w){let n=w.length,q=(r+1)%3,L=Array.from({length:n},()=>Array(n).fill(0));for(let a=0;a<n;a++){let d=Array(n).fill(0);for(let i=a;i<n;i++){let x=O[r][i],b=I[q][x],v=w[x];for(let j=a;j<i;j++)if(I[q][O[r][j]]<b)v=Math.max(v,w[x]+d[j]);d[i]=v;L[a][b]=Math.max(L[a][b],v);}for(let b=1;b<n;b++)L[a][b]=Math.max(L[a][b],L[a][b-1]);}return L;}
function planeBoxes(P,O,T){
 let n=P.length,V=P.map(p=>[p[0],p[1]-p[0],-p[1]]),F=O.map((v,r)=>{let W=[];for(let k=0;k<n;k++)W.push({lo:V[v[k]][r],hi:V[v[k]][r],inc:true,L:k,U:k});for(let k=0;k<=n;k++)W.push({lo:k?V[v[k-1]][r]:-Infinity,hi:k<n?V[v[k]][r]:Infinity,inc:false,L:k,U:k-1});return W;}),G=new Map;
 for(let a of F[0])for(let b of F[1])for(let c of F[2]){let lo=a.lo+b.lo+c.lo,hi=a.hi+b.hi+c.hi;if(lo>0||hi<0||(lo===0||hi===0)&&!(a.inc&&b.inc&&c.inc))continue;let A=[a,b,c],g=A.map((p,r)=>p.L<n&&A[(r+1)%3].U>=0?T[r][p.L][A[(r+1)%3].U]:0);G.set(g.join(),g);}
 return maximal([...G.values()]);
}
function maximal(A){let M=new Map(A.map(x=>[x.join(),x]));let B=[...M.values()];return B.filter(x=>!B.some(y=>x!==y&&y.every((v,i)=>v>=x[i])));}
function project(B,mask){return maximal(B.map(x=>x.map((v,r)=>mask>>r&1?v:0)));}
function cells(B,mask=7){let S=new Set;for(let b of B){let L=b.map((v,r)=>mask>>r&1?v:1);for(let x=1;x<=L[0];x++)for(let y=1;y<=L[1];y++)for(let z=1;z<=L[2];z++)S.add([x,y,z].map((v,r)=>mask>>r&1?v:0).join());}return S;}
function equal(A,B){return A.size===B.size&&[...A].every(x=>B.has(x));}
function pairB(O,T,r){let n=O[0].length,q=(r+1)%3,B=[];for(let i=0;i<n;i++){let x=[0,0,0];x[r]=T[r][0][i];x[q]=T[q][i][n-1];B.push(x);}return maximal(B);}


function arcs(P,W){let n=P.length,{O,I}=stage(P),T=W.map((w,r)=>table(O,I,r,w)),E=[];
for(let r=0;r<3;r++){let H=[];for(let i=0;i<n;i++)for(let j=0;j<n;j++){let p=(i,j)=>i>=n||j<0?0:T[r][i][j]-((i+1<n)?T[r][i+1][j]:0),m=p(i,j)-p(i,j-1);if(m<0)throw Error("negative");if(m)H.push([i,j,m,O[r][i],O[(r+1)%3][j]]);}E.push(H);}return {E,O,I,T};}

function comp(P,S,A,r,x){let u=(r+1)%3,F=[x],M=new Set(F);for(let h=0;h<F.length;h++)for(let y of A){let z=F[h];if(!M.has(y)&&(S[z][r]-S[y][r])*(S[z][u]-S[y][u])<0){M.add(y);F.push(y);}}return F;}
function exact(P,W){let n=P.length,S=P.map(p=>[p[0],p[1]-p[0],-p[1]]),{E,O,I,T}=arcs(P,W),R=O.map((R,r)=>{let A=[];for(let i=0;i<n;i++){A.push({lo:S[R[i]][r],hi:S[R[i]][r],L:i,U:i,op:0});A.push({lo:i?S[R[i-1]][r]:-Infinity,hi:S[R[i]][r],L:i,U:i-1,op:1});}A.push({lo:S[R[n-1]][r],hi:Infinity,L:n,U:n-1,op:1});return A;}),Q={subsets:0,cutCells:0,componentRestrictions:0,thresholdChecks:0,tripleCount:0,canonicalChecks:0,subVol:0};
let B=[];for(let a of R[0])for(let b of R[1])for(let c of R[2]){let A=[a,b,c],op=A.reduce((x,y)=>x+y.op,0),lo=A.reduce((x,y)=>x+y.lo,0),hi=A.reduce((x,y)=>x+y.hi,0);if(op?!(lo<0&&hi>0):lo!==0)continue;let H=A.map((p,r)=>p.L<n&&A[(r+1)%3].U>=0?T[r][p.L][A[(r+1)%3].U]:0);if(H.some(x=>!x))continue;let E0=[],C0=[];for(let r=0;r<3;r++){let u=(r+1)%3,X=P.map((_,x)=>x).filter(x=>I[r][x]>=A[r].L&&I[u][x]<=A[u].U),L=[],M=new Set;for(let x of X)if(!M.has(x)){let Z=comp(P,S,X,r,x);Z.forEach(y=>M.add(y));L.push(Z);}let E1=E[r].map((e,j)=>e[0]>=A[r].L&&e[1]<=A[u].U?j:-1).filter(j=>j>=0),Ct=E1.map(j=>{let e=E[r][j],Z=L.find(X=>X.includes(e[3]));if(!Z||!Z.includes(e[4]))throw Error("active arc comp");return Z.reduce((m,x)=>m|1<<x,0);});
for(let C of L){let X=C.map(x=>P[x]),Wr=C.map(x=>W[r][x]),{O:oo,I:ii}=stage(X),h=table(oo,ii,r,Wr)[0][C.length-1],sum=E1.filter(j=>C.includes(E[r][j][3])).reduce((z,j)=>z+E[r][j][2],0);if(h!==sum)throw Error("component count");Q.componentRestrictions++;}
E0.push(E1);C0.push(Ct);}
B.push({A,E:E0,C:C0,sign:(op?op-1:0)%2?-1:1});Q.cutCells++;
}
let global=new Map,tripMass=key=>key.split(",").map(Number).reduce((v,j,r)=>v*E[r][j][2],1);
for(let i=0;i<E[0].length;i++)for(let j=0;j<E[1].length;j++)for(let h=0;h<E[2].length;h++){let A=[E[0][i],E[1][j],E[2][h]],lo=A.map((_,r)=>S[A[(r+2)%3][4]][r]),hi=A.map((_,r)=>S[A[r][3]][r]);if(lo.some((v,r)=>v>hi[r])||lo.reduce((x,y)=>x+y)>0||hi.reduce((x,y)=>x+y)<0)continue;let C=[];for(let r=0;r<3;r++){let u=(r+1)%3,v=(r+2)%3,a0=Math.max(lo[r],-hi[u]-hi[v]),c0=Math.min(hi[u],-lo[r]-lo[v]),R=P.map((_,x)=>x).filter(x=>S[x][r]>=a0&&S[x][u]<=c0),F=comp(P,S,R,r,A[r][3]);if(!F.includes(A[r][4]))throw Error("canonical comp");C.push(F.reduce((m,x)=>m|1<<x,0));}global.set([i,j,h].join(),C);}
for(let m=1;m<1<<n;m++){let X=P.filter((_,i)=>m>>i&1),WW=W.map(R=>R.filter((_,i)=>m>>i&1)),{O:OO,I:II,T:TT}=arcs(X,WW),V=cells(planeBoxes(X,OO,TT)).size,M=new Map,T0=new Set,N=0;
for(let b of B){let E0=b.E.map((R,r)=>R.filter((_,j)=>m&b.C[r][j])),H=E0.map((R,r)=>R.reduce((v,j)=>v+E[r][j][2],0));if(H.some(v=>!v))continue;
for(let x=1;x<=H[0];x++)for(let y=1;y<=H[1];y++)for(let z=1;z<=H[2];z++){let k=[x,y,z].join();M.set(k,(M.get(k)||0)+b.sign);}
for(let i of E0[0])for(let j of E0[1])for(let h of E0[2])T0.add([i,j,h].join());}
if([...M.values()].some(v=>v!==1))throw Error("support threshold Euler");let V2=[...T0].reduce((s,k)=>s+tripMass(k),0);if(V2!==M.size||V2<V)throw Error("simult localization");for(let [k,C] of global)if(C.every(v=>v&m))N+=tripMass(k);for(let k of T0)if(!global.get(k)?.every(v=>v&m))throw Error("canonical support");if(N<V2)throw Error("canonical lower");Q.subsets++;Q.thresholdChecks+=M.size;Q.tripleCount+=T0.size;Q.canonicalChecks+=global.size;Q.subVol+=V;}
return Q;}
let Q={banks:0,roots:0,unit:0,weighted:0};for(let i=0;i<300;i++){let P=stock(2+rand(6)),W=[0,1,2].map(()=>P.map(()=>i%2?1+rand(3):1)),R=exact(P,W);Q.banks++;Q.roots+=P.length;Q[i%2?"weighted":"unit"]++;for(let k in R)Q[k]=(Q[k]||0)+R[k];}return Q;})(),null,2));
