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
let stats={sectorStocks:0,eligible:0,excludedDoubleTight:0,doubleTightLabels:0,labels:0,groupsA:0,groupsB:0,directedIntersections:0,withinIntersections:0,crossTagIntersections:0,heteroBanks:0,heteroCopies:0,heteroIntersections:0,literalChains:0,literalRankChecks:0};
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


function gen(m,l,r,leading){let q=bpg(m,l),O=q.O.slice(),V=q.V.slice(),possible=[];
 if(leading)possible=[0];else for(let k=0;k<=O.length;k++){let a=O.slice(0,k).map(q=>q.join()).sort().join(";"),b=V.slice(0,k).map(q=>q.join()).sort().join(";");if(a===b)possible.push(k)}
 let G=Array.from({length:r},()=>possible[rand(possible.length)]).sort((a,b)=>b-a);for(let i=0;i<G.length;i++){O.splice(G[i],0,["I",i]);V.splice(G[i],0,["I",i])}
 let Y={},x=0n,y=0n;for(let a of V){y+=BigInt(1+rand(1000));Y[a.join()]=y}
 let P=anchor(O.map(a=>{x+=BigInt(1+rand(1000));return[x,Y[a.join()]]}));return{P,O,V}
}
function setup(q,delta,over){let P=q.P,G=geom(P),n=P.length,old=P.slice(1,-1),pos=positiveData(old),A=[],B=[],I=[];for(let i=0;i<q.O.length;i++)({"A":A,"B":B,"I":I}[q.O[i][0]]).push(i+1);let K=pos.c+delta,E=[0],F=[2];
 for(let i=1;i<n-1;i++){E.push(1+pos.u[i-1]+Number(B.includes(i)));F.push(Math.max(...G.C[i],G.U[i][n-1]-K))}
 E.push(K+2);F.push(0);for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let d=G.U[i][j]+G.C[i][j]+1-F[i]-E[j];if(d>0){if(rand(2)&&j<n-1)E[j]+=d;else if(i>0)F[i]+=d;else E[j]+=d}}
 if(over)for(let i=1;i<n-1;i++){E[i]+=rand(3);F[i]+=rand(3)}
 let original=check(P,E,F),AI=A.concat(I).sort((a,b)=>a-b),BI=B.concat(I).sort((a,b)=>a-b),GA=ordinary(AI.map(i=>P[i])),GB=ordinary(BI.map(i=>P[i]));assert(original.D===2);
 return{P,G,n,pos,A,B,I,K,E,F,original,AI,BI,GA,GB}
}

function code(P,rev){let Q=rev?P.slice().reverse().map(([x,y,w])=>[-x,y,w]):P,n=Q.length;if(!n)return[];let G=geom(Q),X=Array(n).fill(0),Y=X.slice(),W=X.map(()=>""),u=G.U.map((_,i)=>Math.max(...G.U.map(r=>r[i]))),v=G.C.map(r=>Math.max(...r));
 for(let[i,j]of G.E){let x=Math.max(X[j],X[i]+1),y=Math.max(Y[i],Y[j]+1);W[j]+="H".repeat(x-X[j]);W[i]+="V".repeat(y-Y[i]);X[j]=x;Y[i]=y}
 assert(X.join()===u.join()&&Y.join()===v.join(),"direction ranks");let S=W.map(w=>({H:[...w].flatMap((c,i)=>c==="H"?[i]:[]),V:[...w].flatMap((c,i)=>c==="V"?[i]:[]),w}));
 return S}
function posRanks(P){let G=geom(P),n=P.length,E=G.E.filter(e=>e[2]>0n),U=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j?0:-999)),C=U.map(r=>r.slice());for(let[i,j]of E)for(let h=0;h<=i;h++)if(U[h][i]>=0)U[h][j]=Math.max(U[h][j],U[h][i]+1);for(let[i,j]of E.slice().reverse())for(let h=0;h<=i;h++)if(C[h][i]>=0)C[h][j]=Math.max(C[h][j],C[h][i]+1);return {G,u:U.map((_,i)=>Math.max(...U.map(r=>r[i]))),w:U.map(r=>Math.max(...r)),v:C.map(r=>Math.max(...r))}}
function test(q,bank=false){let P=q.P.slice(1,-1),n=P.length,{G,u,w,v}=posRanks(P),a=Math.max(...G.U.map(r=>Math.max(...r))),b=Math.max(...v.map((x,i)=>x+Number(q.O[i][0]==="A")));
 stats.sectorStocks++;literal(P,G);
 let A=[],B=[],I=[],bad=[];for(let i=0;i<n;i++){if(q.O[i][0]==="A"){A.push(i);assert(v[i]<=b-1)}else if(q.O[i][0]==="B"){B.push(i);assert(w[i]<=a-1)}else{I.push(i);if(v[i]<=b-1)A.push(i);else if(w[i]<=a-1)B.push(i);else bad.push(i)}}
 if(bad.length){stats.excludedDoubleTight++;stats.doubleTightLabels+=bad.length;return{bad}}
 let S=code(A.map(i=>P[i]),false),T=code(B.map(i=>P[i]),true),theta=n*2+5,sets=[];
 for(let i=0;i<S.length;i++){S[i].V.push(theta);sets.push({...S[i],i:A[i],group:0})}
 for(let i=0;i<T.length;i++){T[i].H.push(theta);sets.push({...T[i],i:B[B.length-1-i],group:1})}
 let meet=(x,y)=>x.some(i=>y.includes(i));
 for(let i=0;i<n;i++){assert(sets[i].H.length<=a&&sets[i].V.length<=b&&!meet(sets[i].H,sets[i].V));for(let j=i+1;j<n;j++){assert(meet(sets[i].V,sets[j].H),"directed");stats.directedIntersections++;stats[sets[i].group===sets[j].group?"withinIntersections":"crossTagIntersections"]++}}
 assert(BigInt(n)<=choose(a+b,a));stats.eligible++;stats.labels+=n;stats.groupsA+=A.length;stats.groupsB+=B.length;
 if(bank&&n<=8){
  let id=theta+1,orig=sets.map(s=>{let H=s.H.slice(),V=s.V.slice();for(let k=0;k<rand(2);k++)H.push(id++);for(let k=0;k<rand(2);k++)V.push(id++);return{H,V}}),N=Math.max(...orig.map(s=>s.H.length+s.V.length))+rand(3),grade=rand(N+1),expanded=[];
  let total=orig.reduce((v,s)=>v+choose(N-s.H.length-s.V.length,grade-s.H.length),0n);if(N<=12&&total<=500n){for(let s of orig){let k=N-s.H.length-s.V.length,l=grade-s.H.length;if(l<0||l>k)continue;let D=Array.from({length:k},()=>id++);for(let mask=0;mask<(1<<k);mask++){let H=D.filter((_,i)=>mask>>i&1);if(H.length!==l)continue;let V=D.filter((_,i)=>!(mask>>i&1));expanded.push({H:s.H.concat(H),V:s.V.concat(V)})}}
  assert(BigInt(expanded.length)===total&&total<=choose(N,grade));for(let i=0;i<expanded.length;i++){assert(expanded[i].H.length===grade&&expanded[i].V.length===N-grade&&!meet(expanded[i].H,expanded[i].V));for(let j=i+1;j<expanded.length;j++){assert(meet(expanded[i].V,expanded[j].H));stats.heteroIntersections++}}stats.heteroBanks++;stats.heteroCopies+=expanded.length}}
 return{a,b,n,A,B,O:q.O,P:P.map(q=>q.slice(0,2).map(String)),sets}
}
function main(mode){let out=[],excluded=[];for(let i=0;i<(mode==="small"?1000:15000);i++){let q=gen(1+rand(10),1+rand(10),rand(7),false),z=test(q,i<1000);if(z.bad){if(excluded.length<2)excluded.push({P:q.P.slice(1,-1).map(p=>p.slice(0,2).map(String)),O:q.O,bad:z.bad})}else if(out.length<3)out.push(z)}
 return {mode,stats,out,excluded}}
if(typeof process!=="undefined"&&process.argv&&process.argv[1])console.log(JSON.stringify(main(process.argv[2]||"default"),null,2));
