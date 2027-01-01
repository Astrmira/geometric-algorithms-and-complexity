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
let stats={stocks:0,labels:0,leading:0,interspersedReserve:0,rejected:0,rankChecks:0,tripleChecks:0,potentialChecks:0,grades:0,boundaryGrades:0,boundaryIsolates:0,literalWords:0,literalChains:0,literalRankChecks:0,normalizationDoublings:0};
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



function genOld(m,l,r,leading){let q=bpg(m,l),O=q.O.slice(),V=q.V.slice(),possible=[];
 if(leading)possible=[0];else for(let k=0;k<=O.length;k++){let a=O.slice(0,k).map(q=>q.join()).sort().join(";"),b=V.slice(0,k).map(q=>q.join()).sort().join(";");if(a===b)possible.push(k)}
 let G=Array.from({length:r},()=>possible[rand(possible.length)]).sort((a,b)=>b-a);for(let i=0;i<G.length;i++){O.splice(G[i],0,["I",i]);V.splice(G[i],0,["I",i])}
 let Y={},x=0n,y=0n;for(let a of V){y+=BigInt(1+rand(1000));Y[a.join()]=y}
 let P=O.map(a=>{x+=BigInt(1+rand(1000));return[x,Y[a.join()]]});
 let minY=P.map(p=>p[1]).reduce(min),maxY=P.map(p=>p[1]).reduce(max),span=P.at(-1)[0]-P[0][0],hY=maxY+1n,gap=10n*(hY-minY+1n)*(span+1n)+1n;
 P=[[P[0][0]-gap,hY],...P];let Q=100n*(maxY+2n)**4n+1n;P=P.map(([x,y])=>[Q*x+y*y,y]);let hx=P[0][0],hy=P[0][1];P=P.map(([x,y])=>[x-hx,y-hy,1n]);
 // Arbitrary alternate positive-denominator chart; integer homogeneous coordinates.
 let scale=BigInt(1+rand(1000)),shear=BigInt(rand(21)-10);let chart=P.map(([x,y,w])=>[scale*x,scale*(y+shear*x),scale*w+x]);return{O,V,P,chart}}
function normalize(C){let M=1n;for(let i=1;i<C.length;i++){let [x,y]=C[i];if(y>=M*x)M=y/x+2n}
 let S=C.map(([x,y,w])=>[x,y-M*x,w]),L=1n;
 for(let k=0;k<1000;k++){let P=S.map(([x,y,w])=>[-L*w,L*y,L*x+w]),G=geom(P),old=G.E.filter(e=>e[0]>0),h=G.E.filter(e=>e[0]===0);let ok=h.every(a=>a[2]<0n&&old.every(b=>b[2]>0n||b[2]*a[3]<a[2]*b[3]));
  if(ok&&old.every(e=>e[2]*det(C[0],C[e[0]],C[e[1]])>0n)){stats.normalizationDoublings+=k;return P}
  L*=2n
 }throw Error("normalization")}
function test(m,l,r,leading,over){let q=genOld(m,l,r,leading),P=normalize(q.chart),G=geom(P),G0=geom(q.chart),n=P.length;literal(P,G);
 for(let i=0;i<n;i++)for(let j=i;j<n;j++){assert(G.U[i][j]===G0.U[i][j]&&G.C[i][j]===G0.C[i][j],"projective ranks");stats.rankChecks+=2}
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++){assert(det(P[i],P[j],P[k])*det(q.chart[i],q.chart[j],q.chart[k])>0n,"projective triple");stats.tripleChecks++}
 let A=[],B=[],I=[];for(let i=0;i<q.O.length;i++)({"A":A,"B":B,"I":I}[q.O[i][0]]).push(i+1);let AI=A.concat(I),BI=B.concat(I),pos=positiveData(P.slice(1));
 for(let[i,j,num]of G.E)if(i>0&&num<0n)assert(A.includes(i)&&B.includes(j),"radial graph");
 let E=[0],F=[2];for(let i=1;i<n;i++){E.push(1+pos.u[i-1]+Number(B.includes(i)));F.push(Math.max(...G.C[i]))}
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let d=G.U[i][j]+G.C[i][j]+1-F[i]-E[j];if(d>0){if(i>0&&rand(2))F[i]+=d;else E[j]+=d}}if(over)for(let i=1;i<n;i++){E[i]+=rand(3);F[i]+=rand(3)}
 let z=check(P,E,F);assert(z.D===2);
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){assert(F[i]+E[j]>=G.U[i][j]+G.C[i][j]+1);stats.potentialChecks++}
 let kept=G.E.filter(([i,j])=>i>0&&(AI.includes(i)&&AI.includes(j)||BI.includes(i)&&BI.includes(j))),vr=Array(n).fill(0);
 for(let[i,j]of kept)vr[i]=Math.max(vr[i],vr[j]+1); // positive ascending ensures cap reverse recurrence
 if(A.some(i=>F[i]<vr[i]+1)){assert(!leading);stats.rejected++;return null}
 let e=E.map((v,i)=>i===0?0:v-(B.includes(i)?2:1)),f=F.map((v,i)=>i===0?0:v-Number(A.includes(i))),X=e.slice(),Y=f.slice(),R=e.map(()=>"");
 for(let[i,j]of kept.slice().reverse()){let x=Math.min(X[i],X[j]-1),y=Math.min(Y[j],Y[i]-1);R[i]="H".repeat(X[i]-x)+R[i];R[j]="V".repeat(Y[j]-y)+R[j];X[i]=x;Y[j]=y;assert(x>=0&&y>=0)}
 let T=X.map((x,i)=>"H".repeat(x)+"V".repeat(Y[i])+R[i]),pref=(a,b)=>a.startsWith(b)||b.startsWith(a);for(let S of [AI,BI])for(let i of S)for(let j of S)if(i!==j)assert(!pref(T[i],T[j]));
 let t=z.t,N0=Math.max(...t);
 for(let N=N0;N<=N0+2;N++)for(let a=0;a<=N+2;a++){let H=N+1,x=a-1;function ext(i,bit){let l=e[i]+f[i];if(l===H)return BigInt(T[i].at(-1)===bit&&e[i]===x);return choose(H-l-1,x-e[i]-Number(bit==="H"))}
 let aa=AI.reduce((s,i)=>s+ext(i,"V"),0n),bb=BI.reduce((s,i)=>s+ext(i,"H"),0n),old=t.slice(1).reduce((s,t,i)=>s+choose(N-t,a-E[i+1]),0n);
 assert(aa+bb===old&&aa<=choose(N,a-1)&&bb<=choose(N,a-2),"direct coefficient");
 if(N===N0&&N<=8&&n<=10){let ca=0n,cb=0n;for(let mask=0;mask<(1<<H);mask++){let w=Array.from({length:H},(_,k)=>(mask>>k&1)?"H":"V").join("");if(w.split("H").length-1!==x)continue;if(w.at(-1)==="V")ca+=BigInt(AI.filter(i=>w.startsWith(T[i])).length);else cb+=BigInt(BI.filter(i=>w.startsWith(T[i])).length);stats.literalWords++}assert(ca===aa&&cb===bb)}
 stats.grades++;if(N===N0){stats.boundaryGrades++;for(let i of I)if(t[i]===N&&E[i]===a){assert(ext(i,"V")+ext(i,"H")===1n);stats.boundaryIsolates++}}
 }
 stats.stocks++;stats.labels+=n;stats[leading?"leading":"interspersedReserve"]++;
 return{m,l,r,leading,O:q.O,chart:q.chart.map(p=>p.map(String)),normalized:P.map(p=>p.map(String)),E,F,t,A,B,I,X,Y,T}
}
function main(mode){let selected=[],inter=[];for(let r=0;r<(mode==="small"?180:2000);r++){let z=test(1+rand(9),1+rand(9),rand(6),true,rand(3)===0);if(selected.length<2)selected.push(z)}
 for(let r=0;r<(mode==="small"?120:1500);r++){let z=test(1+rand(8),1+rand(8),1+rand(5),false,rand(3)===0);if(z&&inter.length<2)inter.push(z)}return{mode,stats,selected,inter}}
if(typeof process!=="undefined"&&process.argv&&process.argv[1])console.log(JSON.stringify(main(process.argv[2]||"default"),null,2));
