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



function choose(n,k){if(k<0||k>n)return 0n;k=Math.min(k,n-k);let b=1n;for(let j=1;j<=k;j++)b=b*BigInt(n-j+1)/BigInt(j);return b}
function check(P,E,F){
 let G=geom(P),n=P.length,t=E.map((x,i)=>x+F[i]-2);
 let d=[],u=G.U.map((_,i)=>Math.max(...G.U.map(r=>r[i]))),v=G.C.map(r=>Math.max(...r));
 for(let i=0;i<n;i++){assert(E[i]>=u[i]&&F[i]>=v[i]&&t[i]>=0,"endpoint");d[i]=u[i];for(let j=0;j<i;j++){let H=G.U[j][i]+G.C[j][i];assert(F[j]+E[i]>=H+1,"pair");d[i]=Math.max(d[i],d[j]+H-1-t[j])}}
 let D=Math.max(0,...d.map((x,i)=>x+v[i]-t[i]));assert(D<=2);
 let X=E.slice(),Y=F.slice(),W=t.map(()=>""),hinges=[],events=[];
 for(let[i,j]of G.E.slice().reverse()){
  let dx=X[i]-Math.min(X[i],X[j]-1),dy=Y[j]-Math.min(Y[j],Y[i]-1);
  X[i]-=dx;Y[j]-=dy;W[i]="H".repeat(dx)+W[i];W[j]="V".repeat(dy)+W[j];
  assert(X[i]>=0&&Y[j]>=0&&X[i]<X[j]&&Y[i]>Y[j],"states");
  if(X[i]===0&&Y[i]===1&&X[j]===1&&Y[j]===0)hinges.push([i,j]);
 }
 let L=[],R=[],rich=[];for(let i=0;i<n;i++){if(X[i]===0&&Y[i]===1){L.push(i);assert(W[i][0]==="H")}else if(X[i]===1&&Y[i]===0){R.push(i);assert(W[i][0]==="V")}else{rich.push(i);assert(X[i]+Y[i]>=2)}assert(X[i]+Y[i]+W[i].length===E[i]+F[i])}
 let tails=W.map(w=>w.slice(1)),B=L.concat(R),C=[],pref=(a,b)=>b.startsWith(a);
 for(let i of L)for(let j of R)if(pref(tails[i],tails[j])||pref(tails[j],tails[i])){assert(hinges.some(e=>e[0]===i&&e[1]===j));C.push([i,j])}
 for(let S of [L,R])for(let i of S)for(let j of S)if(i!==j)assert(!pref(tails[i],tails[j]),"same color prefix");
 let adj=Array.from({length:n},()=>[]),stars=[],seen=new Set();
 for(let[i,j]of C){adj[i].push(j);adj[j].push(i)}
 for(let i of B)if(adj[i].length&&!seen.has(i)){
  let a=adj[i].length===1&&adj[adj[i][0]].length>1?adj[i][0]:i;
  let leaf=adj[a].slice();if(leaf.length===1&&tails[leaf[0]].length<tails[a].length){let old=a;a=leaf[0];leaf=[old]}
  for(let j of leaf){assert(adj[j].length===1&&pref(tails[a],tails[j]),"star");seen.add(j)}seen.add(a);stars.push({a,leaf});
 }
 assert(stars.reduce((s,z)=>s+z.leaf.length,0)===C.length);
 for(let S of stars)for(let N=Math.max(...t);N<=Math.max(...t)+2;N++)for(let A=0;A<=N+2;A++){let k=choose(N-t[S.a],A-E[S.a]),l=S.leaf.reduce((s,j)=>s+choose(N-t[j],A-E[j]),0n);assert(l<=k);}
 return{D,t,X,Y,W,hinges,stars,L,R,rich,tails,C}
}

let max=(a,b)=>a>b?a:b,min=(a,b)=>a<b?a:b;
function makeOld(m,l,pure){let P=[];
 for(let c=0;c<2;c++){let n=c?l:m,shift=BigInt(c?0:1000000),x=c?P.at(-1)[0]+100n:0n,y=shift;
  for(let i=0;i<n;i++){let xx=pure?x+BigInt(i):x+BigInt(i*100+rand(100));if(pure)y=shift+BigInt(i*i+i);else y+=BigInt(1+rand(300));P.push([xx,y])}}
 return P}
function anchor(P){let minY=P.map(p=>p[1]).reduce(min),maxY=P.map(p=>p[1]).reduce(max),span=P.at(-1)[0]-P[0][0],hY=maxY+1n,gap=10n*(hY-minY+1n)*(span+1n)+1n,jY=maxY+10n*(span+2n)*(maxY-minY+1n)+1n;
 let Q=[[P[0][0]-gap,hY],...P,[P.at(-1)[0]+1n,jY]];
 let Y=Q.map(p=>p[1]<0n?-p[1]:p[1]).reduce(max)+1n,scale=100n*Y**4n+1n;return Q.map(([x,y])=>[x*scale+y*y,y,1n])}
let stats={stocks:0,labels:0,minimumTables:0,overbudgetTables:0,grades:0,equalities:0,strictTables:0,poorBounds:0,overlapBounds:0,pureStocks:0,purePoorLabels:0,pureCollisionLeaves:0,pureGrades:0,literalChains:0,literalRankChecks:0};
function literal(P,G){if(P.length>10)return;let n=P.length,U=Array.from({length:n},()=>Array(n).fill(0)),C=U.map(r=>r.slice());for(let mask=1;mask<(1<<n);mask++){let I=Array.from({length:n},(_,i)=>i).filter(i=>mask>>i&1),a=I[0],b=I.at(-1),D=[];for(let k=1;k+1<I.length;k++)D.push(det(P[I[k-1]],P[I[k]],P[I[k+1]]));if(D.every(d=>d>0n))U[a][b]=Math.max(U[a][b],I.length-1);if(D.every(d=>d<0n))C[a][b]=Math.max(C[a][b],I.length-1);stats.literalChains++}for(let i=0;i<n;i++)for(let j=i;j<n;j++){assert(U[i][j]===G.U[i][j]&&C[i][j]===G.C[i][j]);stats.literalRankChecks+=2}}
function ordinary(Q){let G=geom(Q),u=G.U.map((_,i)=>Math.max(...G.U.map(r=>r[i]))),v=G.C.map(r=>Math.max(...r)),w=G.U.map(r=>Math.max(...r));return{G,u,v,w,c:Math.max(...u)}}
function checkStock(m,l,pure,delta,over){
 let P=anchor(makeOld(m,l,pure)),G=geom(P),n=P.length,A=ordinary(P.slice(1,1+m)),B=ordinary(P.slice(1+m,-1)),K=Math.max(A.c,B.c)+delta;
 literal(P,G);
 let E=[0,...A.u.map(x=>1+x),...B.u.map(x=>2+x),K+2],F=[2,...A.v.map(x=>Math.max(x+1,K===B.c?2:1)),...B.v.map(x=>Math.max(x,1)),0],minE=E.slice(),minF=F.slice();
 if(over)for(let i=1;i<n-1;i++){E[i]+=rand(3);F[i]+=rand(3)}
 let z=check(P,E,F);assert(z.D===2);stats.stocks++;stats.labels+=n;stats[over?"overbudgetTables":"minimumTables"]++;
 // Independently verify that each actual pair/endpoint lower bound implies prescribed minima when h,j held fixed.
 for(let i=1;i<n-1;i++){
  let u=Math.max(...G.U.map(r=>r[i])),v=Math.max(...G.C[i]),e=Math.max(u,G.U[0][i]+G.C[0][i]-1),f=Math.max(v,G.U[i][n-1]+G.C[i][n-1]-1-K);
  // Pair with j: F>=H+1-(K+2)=H-K-1
  assert(e===minE[i]&&f===minF[i],"sharp individual minima");
 }
 let wantL=K===B.c?Array.from({length:m},(_,i)=>1+i):[],wantR=K===B.c?B.w.map((w,i)=>w===K?m+1+i:-1).filter(i=>i>=0):[];
 assert(z.L.join()===wantL.join()&&z.R.join()===wantR.join(),"poor types");
 // Verify selected augmented ordinary B+j scan residual r'=0,s'>=1, positive-rank endpoint budgets.
 let QB=P.slice(1+m),GB=geom(QB),e=E.slice(1+m).map((x,i)=>i<l?x-2:x-1),f=F.slice(1+m),X=e.slice(),Y=f.slice();
 for(let i=0;i<e.length;i++){assert(e[i]>=Math.max(...GB.U.map(r=>r[i]))&&f[i]>=Math.max(...GB.C[i]))}
 for(let[i,j]of GB.E.slice().reverse()){X[i]=Math.min(X[i],X[j]-1);Y[j]=Math.min(Y[j],Y[i]-1);assert(X[i]>=0&&Y[j]>=0)}
 for(let i of wantR)assert(X[i-m-1]===0&&Y[i-m-1]>=1);
 let N0=Math.max(...z.t),mass=z.t.reduce((s,t)=>s+(1n<<BigInt(N0-t)),0n),total=1n<<BigInt(N0),eq=mass===3n*total;
 let colorMass=C=>C.u.reduce((s,x,i)=>s+(1n<<BigInt(N0-x-C.v[i])),0n);
 assert(N0>=Math.max(...A.u.map((x,i)=>x+A.v[i]),...B.u.map((x,i)=>x+B.v[i])));
 let criteria=E.every((x,i)=>x===minE[i]&&F[i]===minF[i])&&colorMass(A)===total&&colorMass(B)===total&&(K===B.c?(A.u.at(-1)===K&&B.u.at(-1)===K):B.u.at(-1)===K-1);
 assert(eq===criteria,"equality iff");stats[eq?"equalities":"strictTables"]++;
 let overlap=z.stars.flatMap(s=>s.leaf);
 for(let N=N0;N<=N0+2;N++)for(let q=0;q<=N+2;q++){
  let coeff=i=>choose(N-z.t[i],q-E[i]),lhs=z.t.reduce((s,_,i)=>s+coeff(i),0n),rhs=choose(N,q)+choose(N,q-1)+choose(N,q-2);
  assert(lhs<=rhs&&(!eq||lhs===rhs),"graded");
  let r=z.R.reduce((s,i)=>s+coeff(i),0n),o=overlap.reduce((s,i)=>s+coeff(i),0n);assert(r<=choose(N-1,q-2));assert(o<=r);stats.grades++;stats.poorBounds++;stats.overlapBounds++;
  if(pure&&delta===0&&m===l&&!over){assert(eq&&o===choose(N-1,q-2)-choose(N-K-1,q-K-2),"pure exact grade");stats.pureGrades++}
 }
 if(pure&&delta===0&&m===l&&!over){assert(eq&&z.L.length===m&&z.R.length===1&&z.stars.length===+(K>0));let R=z.stars[0];if(K>0)assert(R.a===m+1&&R.leaf.length===K);assert(z.tails[m+1]==="H");for(let i=0;i<m;i++)assert(z.tails[i+1]==="H".repeat(i)+"V");let p=z.L.concat(z.R).reduce((s,i)=>s+(1n<<BigInt(N0-z.t[i])),0n),q=overlap.reduce((s,i)=>s+(1n<<BigInt(N0-z.t[i])),0n);assert(2n*p===3n*total- (1n<<BigInt(N0-K)));assert(2n*q===total-(1n<<BigInt(N0-K)));stats.pureStocks++;stats.purePoorLabels+=z.L.length+1;stats.pureCollisionLeaves+=K}
 return{m,l,K,pure,over,eq,P:P.map(q=>q.slice(0,2).map(String)),E,F,t:z.t,cA:A.c,cB:B.c,uA:A.u,uB:B.u,vA:A.v,vB:B.v,L:z.L,R:z.R,tails:z.tails,stars:z.stars}
}
function main(mode){let selected=[checkStock(2,2,true,0,false),checkStock(3,3,true,0,false),checkStock(4,3,true,0,false),checkStock(3,4,true,0,false),checkStock(4,3,false,1,true)];
 for(let K=3;K<=(mode==="small"?12:55);K++)checkStock(K+1,K+1,true,0,false);
 for(let i=0;i<(mode==="small"?200:2500);i++)checkStock(1+rand(11),1+rand(11),false,rand(4),rand(2)===0);
 // K=0 two singleton limit separately.
 checkStock(1,1,true,1,false);checkStock(1,1,true,0,false);return{mode,stats,selected}}
if(typeof process!=="undefined"&&process.argv&&process.argv[1])console.log(JSON.stringify(main(process.argv[2]||"default"),null,2));
