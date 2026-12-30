
'use strict';
const assert=require('node:assert/strict');
const eq=(a,b)=>a.length===b.length&&a.every((v,i)=>v===b[i]);
const canon=A=>{if(!A.length)return[];let i=A.indexOf(Math.min(...A));return A.slice(i).concat(A.slice(0,i));};
const same=(A,B)=>eq(canon(A),canon(B));
function perms(L,cb){let A=L.slice();function rec(i){if(i===A.length){cb(A.slice());return;}for(let j=i;j<A.length;j++){[A[i],A[j]]=[A[j],A[i]];rec(i+1);[A[i],A[j]]=[A[j],A[i]];}}rec(0);}
function orders(L){if(!L.length)return[[]];let a=Math.min(...L),R=[];perms(L.filter(x=>x!==a),Q=>R.push([a,...Q]));return R;}
function restrict(O,P){let S=new Set(P);return O.filter(x=>S.has(x));}
function model(r){
 const E=[],idx=Array.from({length:r},()=>[]);for(let i=0;i<r;i++)for(let j=i+1;j<r;j++){idx[i][j]=idx[j][i]=E.length;E.push([i,j]);}
 const cycles=orders(Array.from({length:r},(_,i)=>i)),bank=new Map;
 for(let a=0;a<cycles.length;a++){let O=cycles[a],e=O.map((v,i)=>idx[v][O[(i+1)%r]]);for(let z=0;z<1<<r;z++){let M=0;for(let i=0;i<r;i++)if(z>>i&1)M|=1<<e[i];if(!bank.has(M))bank.set(M,[]);bank.get(M).push(a);}}
 return{r,E,idx,cycles,bank};
}
function structure(C,M){
 const G=Array.from({length:C.r},()=>[]);for(let i=0;i<C.E.length;i++)if(M>>i&1){let[a,b]=C.E[i];G[a].push(b);G[b].push(a);}if(G.some(L=>L.length>2))return null;
 let seen=new Set,paths=[],id=Array(C.r).fill(-1),idx=id.slice();
 for(let a=0;a<C.r;a++)if(!seen.has(a)){
  let Q=[a];seen.add(a);for(let u of Q)for(let v of G[u])if(!seen.has(v)){seen.add(v);Q.push(v);}
  let start=Q.find(u=>G[u].length<=1);if(start===undefined){
   if(Q.length!==C.r)return null;let O=[a],u=a,v=G[a][0];while(v!==a){O.push(v);let w=G[v].find(x=>x!==u);u=v;v=w;}assert.equal(O.length,C.r);return{cycle:O};
  }
  let P=[],u=start,prev=-1;while(u!==undefined){P.push(u);let v=G[u].find(x=>x!==prev);prev=u;u=v;}assert.equal(P.length,Q.length);
  let d=paths.length;P.forEach((v,i)=>{id[v]=d;idx[v]=i;});paths.push(P);
 }
 return{paths,id,idx};
}
function criterion(C,M,P,Q){
 let X=structure(C,M);if(!X)return false;
 if(X.cycle)return [X.cycle,X.cycle.slice().reverse()].some(O=>same(restrict(O,P),P)&&same(restrict(O,Q),Q));
 function read(L){
  const dirs=Array(X.paths.length).fill(3);if(!L.length)return{dirs,blocks:[]};
  let blocks=[];for(let a of L){let i=X.id[a];if(blocks.at(-1)!==i)blocks.push(i);}if(blocks.length>1&&blocks[0]===blocks.at(-1))blocks.pop();if(new Set(blocks).size!==blocks.length)return null;
  if(blocks.length===1){let j=blocks[0],A=restrict(X.paths[j],L),d=+(same(A,L))+2*+(same(A.slice().reverse(),L));if(!d)return null;dirs[j]=d;return{dirs,blocks};}
  let i=L.findIndex((a,j)=>X.id[a]!==X.id[L[(j+L.length-1)%L.length]]),R=L.slice(i).concat(L.slice(0,i)),groups=[];
  for(let a of R){let j=X.id[a];if(!groups.length||groups.at(-1).id!==j)groups.push({id:j,items:[]});groups.at(-1).items.push(X.idx[a]);}
  for(let {id,items}of groups){const inc=items.every((v,j)=>j===0||v>items[j-1]),dec=items.every((v,j)=>j===0||v<items[j-1]);dirs[id]=+inc+2*+dec;if(!dirs[id])return null;}
  return{dirs,blocks:groups.map(G=>G.id)};
 }
 let A=read(P),B=read(Q);if(!A||!B||A.dirs.some((x,i)=>!(x&B.dirs[i])))return false;
 return same(restrict(A.blocks,B.blocks),restrict(B.blocks,A.blocks));
}

let seed=0xae92e173;function rn(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return (seed>>>0)%n;}
function sh(a){for(let i=a.length-1;i>0;i--){let j=rn(i+1);[a[i],a[j]]=[a[j],a[i]];}return a;}
const cross=(e,f)=>{let[a,b]=e,[c,d]=f;if(a>b)[a,b]=[b,a];if(c>d)[c,d]=[d,c];return a<c&&c<b&&b<d||c<a&&a<d&&d<b;};
const key=(a,b)=>a<b?a+','+b:b+','+a;
function vc(E,A){let L=[...new Set(E.flat())].filter(a=>A[a]===0),G=new Map(L.map(a=>[a,[]]));for(let[a,b]of E){if(A[a]) [a,b]=[b,a];G.get(a).push(b);}let match=new Map;function one(a,seen){for(let b of G.get(a)){if(seen.has(b))continue;seen.add(b);if(!match.has(b)||one(match.get(b),seen)){match.set(b,a);return true;}}return false;}for(let a of L)one(a,new Set);return match.size;}
function bruteVC(E){let L=[...new Set(E.flat())],m=L.length,R=E.map(([a,b])=>(1<<L.indexOf(a))|(1<<L.indexOf(b)));for(let z=0;z<=m;z++)for(let mask=0;mask<(1<<m);mask++){let x=mask,p=0;while(x){x&=x-1;p++;}if(p===z&&R.every(e=>e&mask))return z;}}
function c4(E,A){let seen=new Set,adj=Array.from({length:A.length},()=>[]);for(let[a,b]of E){if(A[a]) [a,b]=[b,a];adj[a].push(b);}for(let L of adj)for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++){let k=key(L[i],L[j]);if(seen.has(k))return true;seen.add(k);}return false;}
const Eset=E=>new Set(E.map(e=>key(...e))),ok=(p,m)=>assert(p,m),seteq=(A,B)=>A.size===B.size&&[...A].every(e=>B.has(e));
function phys(n,l){return l<2*n?l>>1:l-n}
function project(n,t,W){
 const N=2*(n+t),adj=Array.from({length:N},()=>[]),pred=Array.from({length:N},()=>new Set),E=new Set;
 for(const[a,b]of W){adj[a].push(b^1);adj[b].push(a^1)}
 for(let a=0;a<n;a++){const Q=[2*a],S=new Set(Q);for(let i=0;i<Q.length;i++)for(const b of adj[Q[i]])if(!S.has(b)){S.add(b);Q.push(b)}ok(!S.has(2*a+1),'self conflict');for(const l of S)pred[l].add(a);for(let b=a+1;b<n;b++)if(S.has(2*b+1))E.add(key(a,b))}
 return{E,pred};
}
function sphere(n,t,W,rot){
 const N=n+2*t,R=rot.map(a=>[...a]),E=Eset(W.map(e=>e.map(l=>phys(n,l))));for(let k=0;k<t;k++)E.add(key(n+2*k,n+2*k+1));
 for(let i=0;i<n;i++){const next=N+i,prev=N+(i+n-1)%n;R[i]=[next,...R[i],prev];R.push([i,(i+1)%n]);E.add(key(i,next));E.add(key((i+1)%n,next))}
 let m=0;for(let a=0;a<R.length;a++){ok(new Set(R[a]).size===R[a].length,'repeated neighbor');m+=R[a].length;for(const b of R[a])ok(E.has(key(a,b))&&R[b].includes(a),'bad physical incidence')}m/=2;
 const Q=[0],vis=new Set(Q);for(let j=0;j<Q.length;j++)for(const v of R[Q[j]])if(!vis.has(v)){vis.add(v);Q.push(v)}
 ok(vis.size===R.length,'disconnected augmented graph');
 const seen=new Set;let F=0,outer=0;
 for(let a=0;a<R.length;a++)for(const b of R[a]){const start=a+','+b;if(seen.has(start))continue;let u=a,v=b,len=0,dummy=0,hidden=0;F++;
  do{const k=u+','+v;ok(!seen.has(k),'repeated face dart');seen.add(k);len++;if(v>=N)dummy++;if(v>=n&&v<N)hidden++;const L=R[v],j=L.indexOf(u),z=L[(j+L.length-1)%L.length];u=v;v=z}while(u!==a||v!==b);
  if(dummy===n&&hidden===0&&len===2*n)outer++;
 }
 ok(m===E.size&&seen.size===2*m&&R.length-m+F===2&&outer>=1,'nonplane augmented rotation '+JSON.stringify({n,t,V:R.length,m,F,rot,R}));
 return{physicalEdges:m-2*n,faces:F};
}

const ps={stocks:0,faces:0,paid:0,oldPairs:0,physicalEdges:0,faceDarts:0,localDemand:0,localDemandDuplicates:0,localCoverChecks:0};
function cover(E,A){
 let L=[...new Set(E.flat())].filter(a=>!A[a]),G=new Map(L.map(a=>[a,[]]));for(let[a,b]of E){if(A[a])[a,b]=[b,a];G.get(a).push(b);}let M=new Map,N=new Map;function one(a,seen){for(let b of G.get(a)){if(seen.has(b))continue;seen.add(b);if(!M.has(b)||one(M.get(b),seen)){M.set(b,a);N.set(a,b);return true;}}return false;}for(let a of L)one(a,new Set);
 let Z=new Set(L.filter(a=>!N.has(a))),Q=[...Z];for(let a of Q){if(A[a]){let b=M.get(a);if(b!==undefined&&!Z.has(b)){Z.add(b);Q.push(b);}}else for(let b of G.get(a))if(N.get(a)!==b&&!Z.has(b)){Z.add(b);Q.push(b);}}
 let K=L.filter(a=>!Z.has(a)).concat([...Z].filter(a=>A[a]));assert.equal(K.length,M.size);assert(E.every(e=>e.some(v=>K.includes(v))));return K;
}
function makeLocal(olds,demands,AA){
 const n=olds.length,H=demands.map(e=>e.map(x=>olds.indexOf(x))),A=olds.map(x=>AA[x]);let optimum=vc(H,A),K=cover(H,A);assert.equal(K.length,optimum);if(new Set(H.flat()).size<=16){assert.equal(optimum,bruteVC(H));ps.localCoverChecks++;}
 const t=K.length,copy=new Map(K.map((a,k)=>[a,2*n+2*k])),lit=a=>copy.has(a)?copy.get(a):2*a,W=H.map(e=>e.map(lit));
 for(let a of K)W.push([2*a,copy.get(a)^1]);
 const adj=Array.from({length:n},()=>[]);for(let [a,b]of H){adj[a].push(b);adj[b].push(a);}for(let a=0;a<n;a++)adj[a].sort((b,c)=>(b-a+n)%n-(c-a+n)%n);
 let rot=Array.from({length:n+2*t},()=>[]);for(let a=0;a<n;a++){let L=adj[a].map(b=>phys(n,lit(b)));if(copy.has(a)){let b=phys(n,copy.get(a));rot[a]=[b+1];rot[b]=[b+1,...L];rot[b+1]=[a,b];}else rot[a]=L;}
 assert(seteq(project(n,t,W).E,Eset(H)));sphere(n,t,W,rot);ps.faces++;ps.localDemand+=H.length;return {t,rot,W,H,olds};
}

function scaffold(z){let n=4+rn(4),F=[Array.from({length:n},(_,i)=>i),Array.from({length:n},(_,i)=>n-i-1)];let qa=null;
 for(let k=0;k<4+z%9;k++){let f=rn(F.length),G=F[f];let a=rn(G.length),b=rn(G.length-1);if(b>=a)b++;if(a>b)[a,b]=[b,a];if(k>=1&&k%3!==0&&qa){let R=F.map((f,i)=>qa.every(a=>f.includes(a))?i:-1).filter(i=>i>=0);if(R.length){f=R[rn(R.length)];G=F[f];[a,b]=qa.map(x=>G.indexOf(x)).sort((a,b)=>a-b);}}qa=[G[a],G[b]];let U=Array.from({length:1+rn(3)},()=>n++);F.splice(f,1,G.slice(a,b+1).concat(U.slice().reverse()),G.slice(b).concat(G.slice(0,a+1),U));}
 return{F,n};}
function pendant(F,n,z){for(let j=0;j<z;j++){let i=rn(F.length),f=F[i],k=rn(f.length),a=f[k],q=Array.from({length:1+rn(3)},()=>n++);if(j%2&&q.length>=2){F[i]=f.slice(0,k+1).concat(q,[a],f.slice(k+1));F.push([a,...q.slice().reverse()]);}else F[i]=f.slice(0,k+1).concat(q,q.slice(0,-1).reverse(),[a],f.slice(k+1));}return {F,n};}


const stats={outerComponents:0,dpRows:0,dpCombines:0,maxWidth:0,stocks:0,feasible:0,infeasible:0,oracleNodes:0,oracleLeaves:0,hittingTests:0,incidences:0,radialChecks:0,radialDarts:0,centerRepeats:0,leafRepeats:0,physical:0,paid:0,oldPairs:0,physicalEdges:0,physicalDarts:0,permitted:0,multiface:0,selectMax:0};
function minCover(E){if(!E.length)return 0;let[a,b]=E[0];return 1+Math.min(minCover(E.filter(e=>!e.includes(a))),minCover(E.filter(e=>!e.includes(b))));}
function options(F,e){return F.map((f,k)=>f.includes(e[0])&&f.includes(e[1])?k:-1).filter(k=>k>=0);}
function optimum(F,c,L,perm){let O=L.map(a=>options(F,[c,a]));if(O.some(a=>!a.length))return null;
 let faces=F.map((f,i)=>f.includes(c)?i:-1).filter(a=>a>=0),best=null;for(let m=0;m<1<<faces.length;m++){let S=faces.filter((_,i)=>m>>i&1);stats.hittingTests++;if(best&&S.length>=best.S.length)continue;if(L.every((a,i)=>perm.has(a)||O[i].some(f=>S.includes(f))))best={S};}
 assert(best);let D=F.map(()=>[]);for(let i=0;i<L.length;i++){let a=L[i],f=O[i].find(f=>best.S.includes(f));if(f===undefined)f=O[i][0];D[f].push(a);}return{...best,D,O};}
function oracle(F,c,L,perm){let O=L.map(a=>options(F,[c,a]));if(O.some(a=>!a.length))return null;let D=F.map(()=>[]),best=Infinity,lower=L.every(a=>perm.has(a))?0:1;
 function rec(i){stats.oracleNodes++;if(best===lower)return;if(i===L.length){stats.oracleLeaves++;best=Math.min(best,D.reduce((z,f)=>z+minCover(f.filter(e=>!e.perm).map(e=>e.xy)),0));return;}let leaf=L[i];for(let f of O[i]){let C=F[f],A=C.map((a,k)=>a===c?k:-1).filter(k=>k>=0),B=C.map((a,k)=>a===leaf?k:-1).filter(k=>k>=0);for(let a of A)for(let b of B){let e=[a,b];if(D[f].some(g=>cross(e,g.xy)))continue;D[f].push({xy:e,perm:perm.has(leaf)});rec(i+1);D[f].pop();}}}
 rec(0);return best===Infinity?null:best;}

function hitDP(F,c,L,perm){
 let fs=F.map((f,i)=>f.includes(c)?i:-1).filter(i=>i>=0),NF=fs.length,V=L.filter(a=>!perm.has(a)),graph=Array.from({length:NF+V.length},()=>new Set),edges=[];
 for(let i=0;i<V.length;i++)for(let j=0;j<NF;j++)if(F[fs[j]].includes(V[i])){graph[j].add(NF+i);graph[NF+i].add(j);edges.push([j,NF+i]);}
 let NN=graph.length,remain=new Set(Array.from({length:NN},(_,i)=>i)),fill=graph.map(L=>new Set(L)),bags=[],order=[],pos=[],children=graph.map(()=>[]),roots=[];
 while(remain.size){let v=null,best=Infinity;for(let a of remain){let L=[...fill[a]],score=0;for(let i=0;i<L.length;i++)for(let j=0;j<i;j++)if(!fill[L[i]].has(L[j]))score++;score=score*(NN+1)+L.length;if(score<best){best=score;v=a;}}let L=[...fill[v]];bags[v]=[v,...L];stats.maxWidth=Math.max(stats.maxWidth,L.length);pos[v]=order.length;order.push(v);remain.delete(v);for(let a of L){fill[a].delete(v);for(let b of L)if(a!==b)fill[a].add(b);}}
 for(let v of order){let L=bags[v].slice(1).sort((a,b)=>pos[a]-pos[b]);if(L.length){children[L[0]].push(v);assert(L.every(a=>bags[L[0]].includes(a)));}else roots.push(v);}
 let local=graph.map(()=>[]);for(let[a,b]of edges)local[pos[a]<pos[b]?a:b].push([a,b]);let tables=[];
 for(let v of order){let B=bags[v],I=new Map(B.map((a,i)=>[a,i])),face=B.filter(a=>a<NF),T=new Map;
  for(let m=0;m<1<<face.length;m++){let row=Array(B.length).fill(0);face.forEach((a,i)=>row[I.get(a)]=m>>i&1);for(let[a,b]of local[v])row[I.get(b)]|=row[I.get(a)];T.set(row.join(','),{row,cost:v<NF?row[I.get(v)]:0,picks:[]});}
  for(let u of children[v]){let C=bags[u],J=new Map(C.map((a,i)=>[a,i])),cf=C.filter(a=>I.has(a)&&a<NF),cw=C.filter(a=>I.has(a)&&a>=NF),gone=C.filter(a=>!I.has(a)&&a>=NF),N=new Map;
   for(let p of T.values())for(let q of tables[u].values()){if(gone.some(a=>!q.row[J.get(a)])||cf.some(a=>p.row[I.get(a)]!==q.row[J.get(a)]))continue;let row=p.row.slice();for(let a of cw)row[I.get(a)]|=q.row[J.get(a)];let cost=p.cost+q.cost,key=row.join(','),r=N.get(key);stats.dpCombines++;if(!r||cost<r.cost)N.set(key,{row,cost,picks:p.picks.concat([[u,q]])});}T=N;}
  stats.dpRows+=T.size;tables[v]=T;
 }
 let S=new Set,price=0;function rec(v,x){let B=bags[v];for(let i=0;i<B.length;i++)if(B[i]<NF&&x.row[i])S.add(fs[B[i]]);for(let[u,r]of x.picks)rec(u,r);}
 for(let v of roots){let B=bags[v],best=null;for(let r of tables[v].values())if(B.every((a,i)=>a<NF||r.row[i])&&(!best||r.cost<best.cost))best=r;if(!best)return null;price+=best.cost;rec(v,best);}
 assert.equal(S.size,price);assert(V.every(v=>[...S].some(f=>F[f].includes(v))));return [...S];
}
function rotation(F,n){let E=new Set,arcs=new Set,P=Array.from({length:n},()=>new Map),adj=P.map(()=>[]);
 for(let f of F)for(let i=0;i<f.length;i++){let a=f[i],v=f[(i+1)%f.length],q=f[(i+2)%f.length];assert(!arcs.has(a+','+v));arcs.add(a+','+v);if(!E.has(key(a,v))){E.add(key(a,v));adj[a].push(v);adj[v].push(a);}assert(!P[v].has(q));P[v].set(q,a);}
 assert.equal(E.size*2,arcs.size);assert.equal(n-E.size+F.length,2);
 let R=adj.map((L,a)=>{let u=L[0],Q=[u];while(true){let v=P[a].get(u);assert(v!==undefined);if(v===Q[0])break;Q.push(v);u=v;}assert.equal(Q.length,L.length);return Q;});return{E,R};}
function sphereR(E,R,V){let sum=0,darts=new Set,F=0;for(let a of V){assert(new Set(R[a]).size===R[a].length);sum+=R[a].length;for(let b of R[a])assert(V.has(b)&&E.has(key(a,b))&&R[b].includes(a));}
 for(let a of V)for(let b of R[a])if(!darts.has(a+','+b)){let u=a,v=b;F++;do{assert(!darts.has(u+','+v));darts.add(u+','+v);let L=R[v],k=L.indexOf(u);[u,v]=[v,L[(k+L.length-1)%L.length]];}while(u!==a||v!==b);}
 assert.equal(sum,2*E.size);assert.equal(V.size-E.size+F,2);return sum;}
function radial(F,n,c,L,B){let {E,R}=rotation(F,n),V=new Set(Array.from({length:n},(_,i)=>i)),g=new Map;
 for(let f=0;f<F.length;f++)if(F[f].includes(c)){let a=n+f,V0=[c,...L.filter((v,i)=>B.O[i].includes(f))],slots=V0.map(v=>[F[f].indexOf(v),v]).sort((a,b)=>a[0]-b[0]);V.add(a);R[a]=slots.map(e=>e[1]);for(let[i,v]of slots){let prev=F[f][(i+F[f].length-1)%F[f].length],next=F[f][(i+1)%F[f].length],q=R[v],k=q.indexOf(next);assert.equal(q[(k+1)%q.length],prev);q.splice(k+1,0,a);assert(!E.has(key(a,v)));E.add(key(a,v));}stats.incidences+=slots.length;}
 stats.radialDarts+=sphereR(E,R,V);stats.radialChecks++;
 // Validate outer-layer statement combinatorially on radial subgraph alone: deleting c leaves all its neighbor face nodes cofacial.
 // We retain cyclic orders from the actual embedding and walk the merged face starting with any surviving dart formerly next to c.
 let RR=R.map((A,v)=>V.has(v)?A.filter(w=>v>=n?w===c||L.includes(w):w>=n):[]),N=[...V].filter(v=>v>=n);
 let starts=new Map;for(let f of N){let a=RR[f],i=a.indexOf(c);assert(i>=0);if(a.length>1)starts.set(f,a[(i+a.length-1)%a.length]);RR[f]=a.filter(v=>v!==c);}RR[c]=[];
 let visited=new Set;for(let f of N)if(!visited.has(f)){let U=[f],C=new Set([f]);visited.add(f);for(let a of U)for(let b of RR[a])if(!visited.has(b)){visited.add(b);C.add(b);U.push(b);}let hubs=U.filter(v=>v>=n);if(RR[f].length===0){assert.equal(U.length,1);continue;}let a=f,b=starts.get(a),u=a,v=b,W=new Set;assert(b!==undefined);do{W.add(u);W.add(v);let A=RR[v],k=A.indexOf(u);assert(k>=0);[u,v]=[v,A[(k+A.length-1)%A.length]];}while(u!==a||v!==b);assert(hubs.every(v=>W.has(v)));stats.outerComponents++;}
}
function physical(F,n,c,L,B,perm){let mid=new Map,oldN=n,F2=F.map(f=>{let R=[];for(let i=0;i<f.length;i++){let a=f[i],b=f[(i+1)%f.length],k=key(a,b);if(!mid.has(k))mid.set(k,oldN++);R.push(a,mid.get(k));}return R;});let{E,R}=rotation(F2,oldN),target=new Set(E),W=[...E].map(e=>e.split(',').map(v=>2*Number(v))),nb=(a,b)=>{assert(!E.has(key(a,b)));E.add(key(a,b));},N=oldN,total=0;
 for(let a of L)target.add(key(c,a));
 for(let i=0;i<F.length;i++){let D=B.D[i];if(!D.length)continue;let f=F[i],G=F2[i],a=f.indexOf(c),local=[c,...D].map(v=>[f.indexOf(v),v]).sort((x,y)=>x[0]-y[0]);let ci=local.findIndex(v=>v[1]===c),ordered=local.slice(ci+1).concat(local.slice(0,ci)).map(e=>e[1]),paid=B.S.includes(i);
  function insert(v,fan){let j=f.indexOf(v)*2,prev=G[(j+G.length-1)%G.length],next=G[(j+1)%G.length],rr=R[v],h=rr.indexOf(next);assert(rr[(h+1)%rr.length]===prev);rr.splice(h+1,0,...fan);}
  if(paid){let p=N++,q=N++;nb(c,q);nb(p,q);W.push([2*c,oldN+q]);insert(c,[q]);R[p]=[q,...ordered];R[q]=[c,p];for(let a of ordered){nb(a,p);W.push([2*a,oldN+p]);insert(a,[p]);}total++;}
  else{assert(D.every(a=>perm.has(a)));insert(c,ordered);for(let a of ordered){nb(c,a);W.push([2*c,2*a]);insert(a,[c]);}}
 }
 for(let a=0;a<oldN;a++){let q=R.length;nb(a,q);R[a].push(q);R.push([a]);}
 assert.equal(total,B.S.length);stats.physicalDarts+=sphereR(E,R,new Set(Array.from({length:R.length},(_,i)=>i)));assert(seteq(project(oldN,total,W).E,target));stats.physical++;stats.paid+=total;stats.oldPairs+=oldN*(oldN-1)/2;stats.physicalEdges+=E.size;
}
for(let z=0;z<320;z++){let{F,n}=scaffold(z);if(z%2===0)({F,n}=pendant(F,n,2+z%5));for(let j=0;j<10;j++){let c=rn(n),U=Array.from({length:n},(_,i)=>i).filter(a=>a!==c&&(j%4===0||options(F,[c,a]).length));sh(U);let L=U.slice(0,2+rn(5)),perm=new Set(L.filter(a=>j%3&&rn(2)));stats.stocks++;stats.permitted+=perm.size;stats.centerRepeats+=+(F.some(f=>f.filter(a=>a===c).length>1));stats.leafRepeats+=L.filter(a=>F.some(f=>f.filter(v=>v===a).length>1)).length;
 let x=optimum(F,c,L,perm),y=oracle(F,c,L,perm);assert.equal(x?.S.length??null,y,JSON.stringify({F,c,L,perm:[...perm],x,y}));if(x){let S=hitDP(F,c,L,perm);assert.equal(S.length,x.S.length);let D=F.map(()=>[]);for(let i=0;i<L.length;i++){let f=x.O[i].find(f=>S.includes(f));if(f===undefined)f=x.O[i][0];D[f].push(L[i]);}x.S=S;x.D=D;stats.feasible++;stats.selectMax=Math.max(stats.selectMax,x.S.length);stats.multiface+=+(x.S.length>=2);radial(F,n,c,L,x);physical(F,n,c,L,x,perm);}else stats.infeasible++;
 }}
console.log(JSON.stringify(stats));