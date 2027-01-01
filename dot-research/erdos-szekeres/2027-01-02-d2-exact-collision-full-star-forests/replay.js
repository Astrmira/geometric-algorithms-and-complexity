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
function block(m,ID){let s=100n*(BigInt(m)+1n)**2n,s2=s*s,P=[[0n,10n*s2]],E=[3],F=[2],ids=[[ID,-1]];for(let i=0n;i<BigInt(m);i++){P.push([s2+i*s,10n*i*s+i*i]);E.push(2+Number(i));F.push(2+Number(i+1n<BigInt(m)));ids.push([ID,Number(i)])}return{P,E,F,ids}}
let max=(a,b)=>a>b?a:b,min=(a,b)=>a<b?a:b;
function join(L,R){let P=L.P,Q=R.P,dy=P.map(z=>z[1]).reduce(max)-Q.map(z=>z[1]).reduce(min)+1n;Q=Q.map(([x,y])=>[x,y+dy]);let Y=P.concat(Q).map(z=>z[1]).reduce(max)-P.concat(Q).map(z=>z[1]).reduce(min),W=max(P.at(-1)[0]-P[0][0],Q.at(-1)[0]-Q[0][0]),dx=P.at(-1)[0]-Q[0][0]+(Y+1n)*(W+1n)+1n;Q=Q.map(([x,y])=>[x+dx,y]);return{P:P.concat(Q),E:L.E.concat(R.E.map(x=>x+1)),F:L.F.map(x=>x+1).concat(R.F),ids:L.ids.concat(R.ids)}}
function build(M,shape="balanced",lo=0,hi=M.length){if(hi===lo+1)return block(M[lo],lo);let k=shape==="left"?hi-1:shape==="right"?lo+1:shape==="random"?lo+1+rand(hi-lo-1):Math.floor((lo+hi)/2);return join(build(M,shape,lo,k),build(M,shape,k,hi))}
function blockEq(m,ID,rotate=false){
 let s=100n*(BigInt(m)+1n)**2n,s2=s*s,P=[[0n,20n*s2],[s2,21n*s2],[2n*s2,23n*s2]],E=[1,2,3],F=[3,3,2],ids=[[ID,-3],[ID,-2],[ID,-1]];
 for(let i=0n;i<BigInt(m);i++){P.push([3n*s2+i*s,10n*i*s+i*i]);E.push(2+Number(i));F.push(2+Number(i+1n<BigInt(m)));ids.push([ID,Number(i)])}
 P.push([4n*s2,10n*s2]);E.push(3);F.push(1);ids.push([ID,-4]);
 if(rotate){P=P.reverse().map(([x,y])=>[-x,-y]);[E,F]=[F.reverse(),E.reverse()];ids=ids.reverse()}
 return {P,E,F,ids}
}
function buildEq(M,shape="balanced",lo=0,hi=M.length,right=false){if(hi===lo+1)return blockEq(M[lo],lo,right);let k=shape==="left"?hi-1:shape==="right"?lo+1:shape==="random"?lo+1+rand(hi-lo-1):Math.floor((lo+hi)/2);return join(buildEq(M,shape,lo,k,false),buildEq(M,shape,k,hi,true))}
function anchor(G){let P=G.P,H=P.map(z=>z[1]).reduce(max)+1n,dy=H-P.map(z=>z[1]).reduce(min),span=P.at(-1)[0]-P[0][0],R=10n*(dy+1n)*(span+1n)+1n;P=[[P[0][0]-R,H],...P,[P.at(-1)[0]+R,H]];
 let Y=P.map(p=>p[1]<0n?-p[1]:p[1]).reduce(max)+1n,Q=100n*Y**4n+1n;
 P=P.map(([x,y])=>[Q*x+y*y,y,1n]);
 return {P,E:[0,...G.E,2],F:[2,...G.F,0],ids:[[-1,-1],...G.ids,[-1,-1]]}}
function literalSmall(P,E,F,z){
 let n=P.length,K=Math.max(...z.t);
 if(n<=8){
  let U=Array.from({length:n},()=>Array(n).fill(0)),C=U.map(r=>r.slice());
  for(let mask=1;mask<(1<<n);mask++){let I=Array.from({length:n},(_,i)=>i).filter(i=>mask>>i&1),a=I[0],b=I.at(-1),D=[];for(let q=1;q+1<I.length;q++)D.push(det(P[I[q-1]],P[I[q]],P[I[q+1]]));if(D.every(d=>d>0n))U[a][b]=Math.max(U[a][b],I.length-1);if(D.every(d=>d<0n))C[a][b]=Math.max(C[a][b],I.length-1)}
  let g=geom(P);for(let i=0;i<n;i++)for(let j=i;j<n;j++){assert(g.U[i][j]===U[i][j]&&g.C[i][j]===C[i][j],"literal ranks");stats.literalRankChecks+=2}
 }
 if(n>10||K>10)return;
 function words(h,v){if(!h)return ["V".repeat(v)];if(!v)return ["H".repeat(h)];return words(h-1,v).map(w=>"H"+w).concat(words(h,v-1).map(w=>"V"+w))}
 const headsort=w=>w.slice(0,2).split("").sort().join("")+w.slice(2),pref=[];
 for(let i=0;i<n;i++){let raw=words(z.X[i],z.Y[i]).map(w=>w+z.W[i]);let A=[...new Set(raw.map(headsort))];pref.push(A)}
 let removed=z.stars.flatMap(s=>s.leaf),g=z.X.map((_,i)=>pref[i].length);
 for(let A=0;A<=K+2;A++){
  let union=0,multiplicity=0;
  for(let w of words(A,K+2-A)){if(w.slice(0,2)==="VH")continue;let count=0;for(let i=0;i<n;i++)for(let p of pref[i])if(w.startsWith(p))count++;union+=+(count>0);multiplicity+=count;stats.literalWords++}
  let m=z.t.map((t,i)=>choose(K-t,A-E[i])),count=m.reduce((s,q,i)=>s+q*BigInt(g[i]),0n),overlap=removed.reduce((s,i)=>s+m[i],0n);
  assert(count===BigInt(multiplicity)&&count-overlap===BigInt(union),"literal occupancy");stats.literalGradeChecks++
 }
}
let stats={equalityStocks:0,equalityLabels:0,equalityFullStars:0,equalityProperStars:0,equalityPartialEdges:0,equalityLeaves:0,equalityGrades:0,equalityOverlapGrades:0,completeClassStocks:0,completeClassGrades:0,literalRankChecks:0,literalWords:0,literalGradeChecks:0,stocks:0,labels:0,stars:0,properStars:0,leaves:0,grades:0,arbitraryTables:0,arbitraryStars:0,arbitraryEdges:0};
function test(M,shape){let a=anchor(build(M,shape)),z=check(a.P,a.E,a.F),n=a.P.length,ix=new Map(a.ids.map((z,i)=>[String(z),i]));assert(z.D===2&&z.rich.length===2&&z.rich[0]===0&&z.rich[1]===n-1);let S=z.stars;assert(S.length===M.length);let centres=[];
 for(let k=0;k<M.length;k++){let p=ix.get(String([k,-1])),q=ix.get(String([k,0])),star=S.find(s=>s.a===p||s.leaf.length===1&&s.leaf.includes(p));assert(star);
 // Equal K2 may use either endpoint; normalize the designated centre.
 if(star.a!==p)star={a:p,leaf:[star.a]};
 let leaves=Array.from({length:M[k]-1},(_,i)=>ix.get(String([k,i+1])));
 assert(star.leaf.slice().sort((x,y)=>x-y).join()===leaves.join(),"exact leaves");
 assert(!z.C.some(e=>e.includes(q)),"noncollider");
 assert(z.hinges.filter(e=>e[0]===p).length===M[k],"hinge star");
 for(let N=Math.max(...z.t);N<=Math.max(...z.t)+2;N++)for(let A=0;A<=N+2;A++){let c=choose(N-z.t[p],A-a.E[p]),r=leaves.reduce((s,i)=>s+choose(N-z.t[i],A-a.E[i]),0n);assert(c===r,"full graded star");stats.grades++}
 centres.push(p);stats.properStars+=+(leaves.length>1);stats.leaves+=leaves.length;stats.stars++;
 }
 let K=Math.max(...z.t),mass=z.t.reduce((s,t)=>s+(1n<<BigInt(K-t)),0n),centerMass=centres.reduce((s,i)=>s+(1n<<BigInt(K-z.t[i])),0n);assert(8n*mass===19n*(1n<<BigInt(K)));assert(8n*centerMass===(1n<<BigInt(K)));
 literalSmall(a.P,a.E,a.F,z);stats.stocks++;stats.labels+=n;
 return{sizes:M,shape,coords:a.P.map(p=>p.slice(0,2).map(String)),E:a.E,F:a.F,t:z.t,tails:z.tails,hinges:z.hinges,stars:z.stars}
}
function testEq(M,shape){let a=anchor(buildEq(M,shape)),z=check(a.P,a.E,a.F),n=a.P.length,ix=new Map(a.ids.map((z,i)=>[String(z),i]));assert(z.D===2&&z.rich.length===2&&z.rich[0]===0&&z.rich[1]===n-1);assert(z.stars.length===2*M.length,"eq stars");
 let centres=[],small=[];
 for(let k=0;k<M.length;k++){
  let p=ix.get(String([k,-1])),q=ix.get(String([k,0])),p0=ix.get(String([k,-3])),p1=ix.get(String([k,-2])),r=ix.get(String([k,-4]));
  let star=z.stars.find(s=>s.a===p||s.leaf.length===1&&s.leaf.includes(p));assert(star,"eq full star");if(star.a!==p)star={a:p,leaf:[star.a]};
  let leaves=Array.from({length:M[k]-1},(_,i)=>ix.get(String([k,i+1])));assert(star.leaf.slice().sort((x,y)=>x-y).join()===leaves.slice().sort((x,y)=>x-y).join(),"eq leaves");
  assert(z.C.some(e=>e.includes(q)&&e.includes(p0))&&!z.C.some(e=>e.includes(p1)||e.includes(r)),"eq partial+isolates");
  assert(z.t[q]===z.t[p0]+1,"eq half");
  let hingeSet=z.hinges.filter(e=>a.ids[e[0]][0]===k&&a.ids[e[1]][0]===k);assert(hingeSet.length===3*(M[k]+1),"eq hinges");
  for(let N=Math.max(...z.t);N<=Math.max(...z.t)+2;N++)for(let A=0;A<=N+2;A++){let c=choose(N-z.t[p],A-a.E[p]),r=leaves.reduce((s,i)=>s+choose(N-z.t[i],A-a.E[i]),0n);assert(c===r,"eq full graded");stats.equalityGrades++}
  centres.push(p);small.push(q);stats.equalityProperStars+=+(leaves.length>1);stats.equalityFullStars++;stats.equalityPartialEdges++;stats.equalityLeaves+=leaves.length;
 }
 let K=Math.max(...z.t),mass=z.t.reduce((s,t)=>s+(1n<<BigInt(K-t)),0n),centerMass=centres.reduce((s,i)=>s+(1n<<BigInt(K-z.t[i])),0n),q0Mass=small.reduce((s,i)=>s+(1n<<BigInt(K-z.t[i])),0n);assert(mass===3n*(1n<<BigInt(K)));assert(8n*centerMass===(1n<<BigInt(K))&&q0Mass===centerMass);
 for(let N=K;N<=K+2;N++)for(let A=0;A<=N+2;A++){let q=z.stars.flatMap(s=>s.leaf).reduce((v,i)=>v+choose(N-z.t[i],A-a.E[i]),0n);assert(q===choose(N-2,A-2),"sharp overlap grade");stats.equalityOverlapGrades++}
 stats.equalityStocks++;stats.equalityLabels+=n;literalSmall(a.P,a.E,a.F,z);
 return{sizes:M,shape,coords:a.P.map(p=>p.slice(0,2).map(String)),E:a.E,F:a.F,t:z.t,tails:z.tails,hinges:z.hinges,stars:z.stars}
}
function randomP(n){for(;;){let P=Array.from({length:n},(_,i)=>[BigInt(i),BigInt(rand(2**20)),1n]);let ok=true;outer:for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++)if(!det(P[i],P[j],P[k])){ok=false;break outer}if(ok)return P}}
function testGeneric(N){
 for(let r=0;r<N;r++){let n=4+rand(15),P=randomP(n),G=geom(P),E=G.U.map((_,i)=>Math.max(...G.U.map(x=>x[i]))+rand(3)),F=G.C.map(x=>Math.max(...x)+rand(3));for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let d=G.U[i][j]+G.C[i][j]+1-F[i]-E[j];if(d>0){if(rand(2))F[i]+=d;else E[j]+=d}}for(let i=0;i<n;i++)if(E[i]+F[i]<2){if(rand(2))E[i]=2-F[i];else F[i]=2-E[i]}let z=check(P,E,F);if(r<100)literalSmall(P,E,F,z);stats.arbitraryTables++;stats.arbitraryStars+=z.stars.length;stats.arbitraryEdges+=z.C.length}
}
function completeRandom(m,l){
 let P=[];for(;;){
  P=[];let y=10000n;for(let i=0;i<m;i++){y+=BigInt(1+rand(1000));P.push([BigInt(i*100+rand(100)),y])}
  y=0n;for(let i=0;i<l;i++){y+=BigInt(1+rand(100));P.push([BigInt((m+i)*100+rand(100)),y])}
  let ok=true;outer:for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++)for(let k=j+1;k<P.length;k++)if(!det([...P[i],1n],[...P[j],1n],[...P[k],1n])){ok=false;break outer}if(ok)break
 }
 let E=[],F=[];for(let b=0;b<2;b++){let Q=(b?P.slice(m):P.slice(0,m)).map(p=>[...p,1n]),G=geom(Q);for(let i=0;i<Q.length;i++){E.push(1+b+Math.max(...G.U.map(r=>r[i])));F.push(2-b+Math.max(...G.C[i]))}}
 let a=anchor({P,E,F,ids:P.map((_,i)=>[0,i])}),z=check(a.P,a.E,a.F),K=Math.max(...z.t);
 assert(z.D===2&&z.L.length===m&&z.R.length===l);
 for(let N=Math.max(2,K);N<=Math.max(2,K)+2;N++)for(let A=0;A<=N+2;A++){let q=z.stars.flatMap(s=>s.leaf).reduce((v,i)=>v+choose(N-z.t[i],A-a.E[i]),0n);assert(q<=choose(N-2,A-2),"complete class coefficient");stats.completeClassGrades++}
 stats.completeClassStocks++;
}
function main(mode){let selected=[test([2],"balanced"),test([3],"balanced"),test([3,4,2],"left"),test([3,4,2],"right")];
 for(let m=4;m<=(mode==="small"?12:45);m++)test([m],"balanced");
 for(let h=0;h<(mode==="small"?25:140);h++){let M=Array.from({length:1+rand(mode==="small"?5:12)},()=>2+rand(mode==="small"?5:10));test(M,["left","right","balanced","random"][rand(4)])}
 let equalitySelected=[testEq([2],"balanced"),testEq([3],"balanced"),testEq([3,4,2],"left"),testEq([3,4,2],"right")];
 for(let m=4;m<=(mode==="small"?12:45);m++)testEq([m],"balanced");
 for(let h=0;h<(mode==="small"?25:140);h++){let M=Array.from({length:1+rand(mode==="small"?5:12)},()=>2+rand(mode==="small"?5:10));testEq(M,["left","right","balanced","random"][rand(4)])}
 for(let i=0;i<(mode==="small"?200:2500);i++)completeRandom(1+rand(10),1+rand(10)); testGeneric(mode==="small"?500:8000);return {mode,stats,selected,equalitySelected}}
if(typeof process!=="undefined"&&process.argv&&process.argv[1])console.log(JSON.stringify(main(process.argv[2]||"default"),null,2));
