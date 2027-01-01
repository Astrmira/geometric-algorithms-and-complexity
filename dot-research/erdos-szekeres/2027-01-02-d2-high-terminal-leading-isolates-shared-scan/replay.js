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
let stats={stocks:0,labels:0,isolates:0,grades:0,boundaryGrades:0,boundaryIsolates:0,literalWordChecks:0,plainOne:0,plainTwo:0,hard:0,hardGrades:0,barriers:0,missing:0,conditionalStocks:0,conditionalGrades:0,conditionalRejected:0,literalChains:0,literalRankChecks:0,allocationFailures:0};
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
function shared(z){
 let {P,G,n,pos,A,B,I,K,E,F,original,AI,BI,GA,GB}=z,p=A.at(-1),b=B.at(-1),a0=GA.u.at(-1),b0=GB.u.at(-1),mode=b0<K?0:F[p]>=2?1:2,aux=n,j=n-1;
 let e=Array(n+1).fill(0),f=e.slice(),X=e.slice(),Y=f.slice(),R=e.map(()=>"");for(let i of A){e[i]=E[i]-1;f[i]=F[i]-1}for(let i of B){e[i]=E[i]-2;f[i]=F[i]}for(let i of I){e[i]=E[i]-1;f[i]=F[i]}
 if(mode<2){e[b]=b0;f[b]=0;if(mode===1){e[p]=a0;f[p]=0}}
 else{for(let i of BI)e[i]=pos.u[i-1];e[aux]=pos.u[p-1];f[aux]=1;e[j]=K+1;f[j]=0}
 X=e.slice();Y=f.slice();let S=new Map();
 function update(i,jx,doX){let xx=doX?Math.min(X[i],X[jx]-1):X[i],yy=Math.min(Y[jx],Y[i]-1);R[i]="H".repeat(X[i]-xx)+R[i];R[jx]="V".repeat(Y[jx]-yy)+R[jx];X[i]=xx;Y[jx]=yy;assert(xx>=0&&yy>=0,"shared residual");S.set(i+","+jx,[X[i],Y[i],X[jx],Y[jx]]);if(jx===aux){assert(X[i]<=K-1&&Y[i]>=2);stats.barriers++}}
 for(let [i,k,num] of G.E.slice().reverse()){
  if(i===0)continue;
  if(k===j){if(mode===2){if(BI.includes(i))update(i,j,true);else if(i===p)update(aux,j,true)}continue}
  if(AI.includes(i)&&AI.includes(k)||BI.includes(i)&&BI.includes(k))update(i,k,true);
  if(mode===2){if(k===p&&BI.includes(i))update(i,aux,true);else if(i===p&&B.includes(k))update(aux,k,false)}
 }
 let T=e.map((_,i)=>"H".repeat(X[i])+"V".repeat(Y[i])+R[i]),pref=(a,b)=>a.startsWith(b)||b.startsWith(a),missing=[];
 for(let ids of [AI,BI.concat(mode===2?[j]:[])])for(let i of ids)for(let k of ids)if(i!==k){assert(!pref(T[i],T[k]),"shared prefixes");}
 if(mode===2){let words=Array.from({length:K+1},(_,i)=>"H".repeat(i)+"V"+"H".repeat(K-i));for(let w of words){let touch=BI.filter(i=>pref(T[i],w));assert(touch.every(i=>i>p));if(!touch.length)missing.push(w)}assert(missing.length);assert(T[j]==="H".repeat(K+1));stats.hard++;stats.missing+=missing.length}
 else stats[mode===0?"plainOne":"plainTwo"]++;
 let t=original.t,N0=Math.max(...t),last=A.includes(p)?p:A.at(-1);
 for(let N=N0;N<=N0+2;N++)for(let a=0;a<=N+2;a++){
  let g=a-1,H=N+1;
  function restricted(i,bit){let w=T[i],h=e[i],l=e[i]+f[i],k=bit==="H"?1:0;if(l>H)return 0n;if(l===H)return BigInt(w.at(-1)===bit&&h===g);return choose(H-l-1,g-h-k)}
  let ac=AI.reduce((s,i)=>s+restricted(i,"V"),0n),bc=BI.reduce((s,i)=>s+restricted(i,"H"),0n);
  assert(ac<=choose(N,a-1)&&bc<=choose(N,a-2));
  if(N===N0&&N<=8&&n<=10){
    let ca=0n,cb=0n;for(let mask=0;mask<(1<<H);mask++){let w=Array.from({length:H},(_,k)=>(mask>>k&1)?"H":"V").join("");if(w.split("H").length-1!==g)continue;let ia=AI.filter(i=>w.startsWith(T[i])).length,ib=BI.filter(i=>w.startsWith(T[i])).length;assert(ia<=1&&ib<=1);if(w.at(-1)==="V")ca+=BigInt(ia);else cb+=BigInt(ib);stats.literalWordChecks++}assert(ca===ac&&cb===bc,"literal last-bit counts")
  }
  let old=A.concat(B,I).reduce((s,i)=>s+choose(N-t[i],a-E[i]),0n),virtual=ac+bc;
  assert(virtual>=old,"shared assignment");
  for(let i of I)if(t[i]===N&&a===E[i]){let count=restricted(i,"V")+restricted(i,"H");assert(count>=1,"zero padding isolate");stats.boundaryIsolates++}
  let jcost=choose(N-K,a-K-2);
  if(mode===2){let jreserved=restricted(j,"H"),w=missing[0],miss=choose(N+1-w.length-1,g-K-1);assert(bc+jreserved+miss<=choose(N,a-2)&&jreserved+miss===jcost,"two reserved restrictions");stats.hardGrades++}
  else assert(virtual-old>=jcost,"floor reserve");
  let rhs=choose(N,a)+choose(N,a-1)+choose(N,a-2);
  assert(old+choose(N,a)+jcost<=rhs,"all grades");stats.grades++;if(N===N0)stats.boundaryGrades++;
 }
 return{mode,K,E,F,t,AI,BI,e,f,T:T.slice(0,n+1),missing}
}
function conditional(z){let {P,G,n,pos,A,B,I,K,E,F,original,AI,BI,GA,GB}=z;if(A.some(i=>F[i]-1<GA.v[AI.indexOf(i)])){stats.conditionalRejected++;return false}
 let p=AI.at(-1),uA=GA.u.at(-1),uB=GB.u.at(-1),fA=I.includes(p)?F[p]:F[p]-1,hard=uB===K&&fA===0;
 if(hard){assert(A.includes(p)&&I.every(i=>i<p));let II=BI.concat([p,n-1]).sort((a,b)=>a-b),Q=II.map(i=>P[i]),QG=geom(Q),e=II.map(i=>i===n-1?K+1:pos.u[i-1]),f=II.map(i=>F[i]),X=e.slice(),Y=f.slice(),W=e.map(()=>""),p0=II.indexOf(p);assert(e[p0]<=K&&f[p0]===1);
 for(let[i,j,num]of QG.E.slice().reverse()){let x=num>0n?Math.min(X[i],X[j]-1):X[i],y=Math.min(Y[j],Y[i]-1);W[i]="H".repeat(X[i]-x)+W[i];W[j]="V".repeat(Y[j]-y)+W[j];X[i]=x;Y[j]=y;assert(x>=0&&y>=0);if(j===p0)assert(X[i]<=K-1&&Y[i]>=2)}
 let T=W.map((w,i)=>"H".repeat(X[i])+"V".repeat(Y[i])+w),pref=(a,b)=>a.startsWith(b)||b.startsWith(a),B0=II.map((_,i)=>i).filter(i=>i!==p0&&i!==II.length-1),words=Array.from({length:K+1},(_,i)=>"H".repeat(i)+"V"+"H".repeat(K-i));assert(words.some(w=>B0.every(i=>!pref(w,T[i]))));}
 let N0=Math.max(...original.t);for(let N=N0+1;N<=N0+3;N++)for(let a=0;a<=N+2;a++){let lhs=original.t.reduce((s,t,i)=>s+choose(N-t,a-E[i]),0n),rhs=choose(N,a)+choose(N,a-1)+choose(N,a-2);assert(lhs<=rhs);stats.conditionalGrades++}stats.conditionalStocks++;return true}
function counter(){let P=[[-100,13],[0,4],[1,0],[2,6],[3,2],[4,12],[5,1000]].map(a=>a.map(BigInt).concat(1n)),E=[0,1,2,2,3,3,5],F=[2,2,2,1,1,1,0],z=check(P,E,F),A=ordinary([P[1],P[3],P[5]]),B=ordinary([P[2],P[4],P[5]]);assert(z.D===2&&A.v[1]===1&&B.u[2]===2&&F[3]-1===0&&E[5]-2===1);literal(P,geom(P));stats.allocationFailures++;return {P:P.map(q=>q.slice(0,2).map(String)),E,F,t:z.t,star:z.stars,A:{u:A.u,v:A.v},B:{u:B.u,v:B.v}}}
function main(mode){let selected=[],hardCases=[],conditionalCases=[],ctr=counter();
 for(let r=0;r<(mode==="small"?500:4000);r++){let q=gen(1+rand(9),1+rand(9),1+rand(6),true),z=setup(q,r%3?0:rand(3),rand(3)===0),S=shared(z);literal(z.P,z.G);stats.stocks++;stats.labels+=z.n;stats.isolates+=z.I.length;let d={P:z.P.map(q=>q.slice(0,2).map(String)),O:q.O,S};if(selected.length<2)selected.push(d);if(S.mode===2&&hardCases.length<2)hardCases.push(d)}
 for(let r=0;r<(mode==="small"?250:2000);r++){let q=gen(1+rand(8),1+rand(8),1+rand(4),false),z=setup(q,rand(3),rand(3)===0);if(conditional(z)&&conditionalCases.length<2)conditionalCases.push({P:z.P.map(q=>q.slice(0,2).map(String)),O:q.O,E:z.E,F:z.F,K:z.K})}
 return{mode,stats,selected,hardCases,conditionalCases,ctr}}
if(typeof process!=="undefined"&&process.argv&&process.argv[1])console.log(JSON.stringify(main(process.argv[2]||"default"),null,2));
