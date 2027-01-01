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
let stats={stocks:0,labels:0,minimumTables:0,overbudgetTables:0,grades:0,equalities:0,strictTables:0,partialStocks:0,partialLabels:0,minimumChecks:0,maxMissing:0,barriers:0,candidateComparisons:0,candidateTriples:0,partialGrades:0,immediateOne:0,immediateTwo:0,literalChains:0,literalRankChecks:0};
function literal(P,G){if(P.length>10)return;let n=P.length,U=Array.from({length:n},()=>Array(n).fill(0)),C=U.map(r=>r.slice());for(let mask=1;mask<(1<<n);mask++){let I=Array.from({length:n},(_,i)=>i).filter(i=>mask>>i&1),a=I[0],b=I.at(-1),D=[];for(let k=1;k+1<I.length;k++)D.push(det(P[I[k-1]],P[I[k]],P[I[k+1]]));if(D.every(d=>d>0n))U[a][b]=Math.max(U[a][b],I.length-1);if(D.every(d=>d<0n))C[a][b]=Math.max(C[a][b],I.length-1);stats.literalChains++}for(let i=0;i<n;i++)for(let j=i;j<n;j++){assert(U[i][j]===G.U[i][j]&&C[i][j]===G.C[i][j]);stats.literalRankChecks+=2}}
function ordinary(Q){let G=geom(Q),u=G.U.map((_,i)=>Math.max(...G.U.map(r=>r[i]))),v=G.C.map(r=>Math.max(...r)),w=G.U.map(r=>Math.max(...r));return{G,u,v,w,c:Math.max(...u)}}

function bpg(m,l){for(;;){
 let L=Array.from({length:m},()=>rand(l)).sort((a,b)=>a-b);L[0]=0;
 let R=L.map(x=>x+rand(l-x));for(let i=1;i<m;i++)R[i]=Math.max(R[i],R[i-1]);R[m-1]=l-1;
 if(Array.from({length:l},(_,j)=>L.some((x,i)=>x<=j&&j<=R[i])).some(x=>!x))continue;
 let O=[],V=[];
 for(let j=0;j<l;j++){for(let i=0;i<m;i++)if(L[i]===j)O.push(["A",i]);O.push(["B",j]);V.push(["B",j]);for(let i=0;i<m;i++)if(R[i]===j)V.push(["A",i])}
 let Y={},x=0n,y=0n;for(let a of V){y+=BigInt(1+rand(1000));Y[a.join()]=y}
 let P=O.map((a,i)=>{x+=BigInt(1+rand(1000));return [x,Y[a.join()]]});return{L,R,O,V,P}
 }}
function positiveData(P){let G=geom(P),n=P.length,X=Array(n).fill(0),Y=X.slice();for(let[i,j,num]of G.E)if(num>0n)X[j]=Math.max(X[j],X[i]+1);for(let[i,j,num]of G.E.slice().reverse())if(num>0n)Y[i]=Math.max(Y[i],Y[j]+1);return {u:X,v:Y,c:Math.max(...X)}}

function partial(P,E,F,I,J,K,q){let p=I.at(-1),n=P.length,II=J.concat([p,n-1]).sort((a,b)=>a-b),Q=II.map(i=>P[i]),G=geom(Q),e=II.map(i=>i===p?E[i]-1:i===n-1?K+1:E[i]-2),f=II.map(i=>F[i]),X=e.slice(),Y=f.slice(),W=e.map(()=>""),p0=II.indexOf(p),S=new Map();
 assert(F[p]===1&&e[p0]<=K);
 for(let[i,j,num]of G.E.slice().reverse()){
  let x=num>0n?Math.min(X[i],X[j]-1):X[i],y=Math.min(Y[j],Y[i]-1);
  W[i]="H".repeat(X[i]-x)+W[i];W[j]="V".repeat(Y[j]-y)+W[j];X[i]=x;Y[j]=y;
  assert(X[i]>=0&&Y[j]>=0,"partial nonnegative");
  if(j===p0){assert(X[i]<=K-1&&Y[i]>=2,"before-p barrier");stats.barriers++}
  if(i!==p0&&j!==p0)assert(X[i]<X[j]&&Y[i]>Y[j],"counted strict");
  S.set(i+","+j,[X[i],Y[i],X[j],Y[j]]);
 }
 let T=W.map((w,i)=>"H".repeat(X[i])+"V".repeat(Y[i])+w),pref=(a,b)=>a.startsWith(b)||b.startsWith(a),B=II.map((_,i)=>i).filter(i=>i!==p0&&i!==II.length-1),counted=B.concat([II.length-1]);
 assert(T.at(-1)==="H".repeat(K+1));
 for(let i of counted)for(let j of counted)if(i!==j)assert(!pref(T[i],T[j]),"partial prefix");
 let words=Array.from({length:K+1},(_,i)=>"H".repeat(i)+"V"+"H".repeat(K-i)),missing=[],touch=new Set();
 for(let w of words){let hits=B.filter(i=>pref(T[i],w));if(!hits.length)missing.push(w);for(let i of hits){assert(i>p0);touch.add(i)}}
 let L=[...touch].sort((a,b)=>a-b);assert(L.length<=K&&missing.length>0,"missing cylinder");
 for(let i of L){assert(words.filter(w=>pref(T[i],w)).length===1,"one candidate per label");for(let j of L)if(i<j){let s=S.get(i+","+j);assert(s[1]===1&&s[3]===0,"candidate states");stats.candidateComparisons++}}
 for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++)for(let k=j+1;k<L.length;k++){assert(det(Q[L[i]],Q[L[j]],Q[L[k]])>0n,"candidate cup");stats.candidateTriples++;}
 let n0=Math.max(...E.map((x,i)=>x+F[i]-2));for(let N=n0;N<=n0+2;N++)for(let a=0;a<=N+2;a++){
  let sum=B.reduce((s,i)=>s+choose(N-e[i]-f[i],a-2-e[i]),0n),bound=choose(N,a-2)-choose(N-K,a-K-2);assert(sum<=bound,"two cylinders exact dominance");stats.partialGrades++;
 }
 return{order:II,e,f,X,Y,W,T,missing,candidateLabels:L.map(i=>II[i])}
}
function actual(m,l,delta,over){let q=bpg(m,l),P=anchor(q.P),G=geom(P),n=P.length,old=P.slice(1,-1),pos=positiveData(old),I=[],J=[];for(let i=0;i<q.O.length;i++)(q.O[i][0]==="A"?I:J).push(i+1);let A=ordinary(I.map(i=>P[i])),B=ordinary(J.map(i=>P[i])),K=pos.c+delta;
 literal(P,G);
 let E=[0],F=[2];for(let i=1;i<n-1;i++){E.push(1+pos.u[i-1]+Number(J.includes(i)));F.push(Math.max(...G.C[i],G.U[i][n-1]-K))}E.push(K+2);F.push(0);
 let minE=E.slice(),minF=F.slice(),Q=null,p=I.at(-1);
 for(let i=1;i<n-1;i++){let u=Math.max(...G.U.map(r=>r[i])),v=Math.max(...G.C[i]);assert(Math.max(u,G.U[0][i]+G.C[0][i]-1)===E[i]&&Math.max(v,G.U[i][n-1]+G.C[i][n-1]-1-K)===F[i],"min");stats.minimumChecks+=2}
 let z0=check(P,E,F);assert(z0.D===2);
 if(K===B.c&&F[p]===1){Q=partial(P,E,F,I,J,K,q);stats.partialStocks++;stats.partialLabels+=J.length;stats.maxMissing=Math.max(stats.maxMissing,Q.missing.length)}
 else if(K>B.c||B.u.at(-1)<K)stats.immediateOne++;
 else {assert(F[p]>=2);stats.immediateTwo++}
 if(over)for(let i=1;i<n-1;i++){E[i]+=rand(3);F[i]+=rand(3)}
 let z=check(P,E,F);assert(z.D===2);stats.stocks++;stats.labels+=n;stats[over?"overbudgetTables":"minimumTables"]++;
 let N0=Math.max(...z.t),mass=z.t.reduce((s,t)=>s+(1n<<BigInt(N0-t)),0n),total=1n<<BigInt(N0),eq=mass===3n*total;stats[eq?"equalities":"strictTables"]++;
 for(let N=N0;N<=N0+2;N++)for(let a=0;a<=N+2;a++){let lhs=z.t.reduce((s,t,i)=>s+choose(N-t,a-E[i]),0n),rhs=choose(N,a)+choose(N,a-1)+choose(N,a-2);assert(lhs<=rhs&&(!eq||lhs===rhs));stats.grades++}
 return {m,l,K,delta,over,eq,signs:{L:q.L,R:q.R,O:q.O},P:P.map(p=>p.slice(0,2).map(String)),E,F,minE,minF,t:z.t,Q}
}
function main(mode){
 let selected=[],partialSelected=[],eqSelected=[];
 for(let i=0;i<(mode==="small"?500:7000);i++){let m=1+rand(11),l=1+rand(11),d=i%3?0:rand(4),z=actual(m,l,d,rand(3)===0);
 if(selected.length<2)selected.push(z);if(z.Q&&partialSelected.length<3)partialSelected.push(z);if(z.eq&&eqSelected.length<2)eqSelected.push(z)}
 return {mode,stats,selected,partialSelected,eqSelected}
}
if(typeof process!=="undefined"&&process.argv&&process.argv[1])console.log(JSON.stringify(main(process.argv[2]||"default"),null,2));
