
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


function no4(E,n){let G=Array.from({length:n},()=>new Set);for(let[a,b]of E){G[a].add(b);G[b].add(a);}for(let a=0;a<n;a++)for(let b=a+1;b<n;b++){let m=0;for(let c of G[a])if(G[b].has(c)&&++m>1)return false;}return true;}
function minCover(E){if(!E.length)return 0;let v=E[0],a=v[0],b=v[1];return 1+Math.min(minCover(E.filter(e=>!e.includes(a))),minCover(E.filter(e=>!e.includes(b))));}
function contour(G){let a=0,b=G[a][0],u=a,v=b,L=[];do{L.push(u);let R=G[v],k=R.indexOf(u),w=R[(k+R.length-1)%R.length];[u,v]=[v,w];}while(u!==a||v!==b);assert.equal(L.length,2*G.length-2);return L;}

function scaffold(z){let n=4+rn(4),F=[Array.from({length:n},(_,i)=>i),Array.from({length:n},(_,i)=>n-i-1)];let qa=null;
 for(let k=0;k<4+z%9;k++){let f=rn(F.length),G=F[f];let a=rn(G.length),b=rn(G.length-1);if(b>=a)b++;if(a>b)[a,b]=[b,a];if(k>=1&&k%3!==0&&qa){let R=F.map((f,i)=>qa.every(a=>f.includes(a))?i:-1).filter(i=>i>=0);if(R.length){f=R[rn(R.length)];G=F[f];[a,b]=qa.map(x=>G.indexOf(x)).sort((a,b)=>a-b);}}qa=[G[a],G[b]];let U=Array.from({length:1+rn(3)},()=>n++);F.splice(f,1,G.slice(a,b+1).concat(U.slice().reverse()),G.slice(b).concat(G.slice(0,a+1),U));}
 return{F,n};}
function pendant(F,n,z){for(let j=0;j<z;j++){let i=rn(F.length),f=F[i],k=rn(f.length),a=f[k],q=Array.from({length:1+rn(3)},()=>n++);if(j%2&&q.length>=2){F[i]=f.slice(0,k+1).concat(q,[a],f.slice(k+1));F.push([a,...q.slice().reverse()]);}else F[i]=f.slice(0,k+1).concat(q,q.slice(0,-1).reverse(),[a],f.slice(k+1));}return {F,n};}


function faceDP(C,infos,leaf,canPay){
 let n=C.length;if(n<2)return leaf.some(Boolean)?new Map:new Map([[0,{price:0,E:[],K:[]}]]);
 let E=Array.from({length:n},()=>Array(n)),use=false;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){E[i][j]=infos.get(key(C[i],C[j]))||null;use||=!!E[i][j];}
 if(!use)return leaf.some(Boolean)?new Map:new Map([[0,{price:0,E:[],K:[]}]]);
  const pack=(m,a,b,x,y)=>m*16+(a<<3)+(b<<2)+(x<<1)+y;
 function opts(i,j,a,b){let h=E[i][j];return h&&(!h.forbid||a||b)?[0,1]:[0];}
 let F=Array.from({length:n},()=>Array(n));
 for(let i=0;i+1<n;i++){let L=[];for(let a=0;a<=+canPay[i];a++)for(let b=0;b<=+canPay[i+1];b++)L.push({m:0,a,b,x:0,y:0,cost:0,p:null});F[i][i+1]=L;}
 for(let len=2;len<n;len++)for(let i=0;i+len<n;i++){let j=i+len,T=new Map;
  for(let k=i+1;k<j;k++){let L=F[i][k],R=F[k][j];for(let A of L)for(let B of R){if(A.b!==B.a||A.m&B.m||A.y+B.x>1)continue;stats.statePairs++;
   for(let u of opts(i,k,A.a,A.b))for(let v of opts(k,j,B.a,B.b)){let m=A.m|B.m,x=A.x,z=A.y+B.x,y=B.y,ok=true;
    if(u){let e=E[i][k];if(e.bit){if(m&e.bit)ok=false;else m|=e.bit;}else if(C[i]===e.leaf)x++;else {assert(C[k]===e.leaf);z++;}}
    if(v){let e=E[k][j];if(e.bit){if(m&e.bit)ok=false;else m|=e.bit;}else if(C[k]===e.leaf)z++;else{assert(C[j]===e.leaf);y++;}}
    if(!ok||x>1||y>1||z!==+leaf[k])continue;stats.transitions++;let cost=A.cost+B.cost+A.b,key=pack(m,A.a,B.b,x,y),old=T.get(key);if(!old||cost<old.cost)T.set(key,{m,a:A.a,b:B.b,x,y,cost,p:{k,A,B,u,v}});
   }
  }}F[i][j]=[...T.values()];stats.intervalStates+=T.size;stats.coreMasks+=new Set(F[i][j].map(r=>r.m)).size;}

 let best=new Map;for(let A of F[0][n-1])for(let u of opts(0,n-1,A.a,A.b)){let m=A.m,x=A.x,y=A.y;if(u){let e=E[0][n-1];if(e.bit){if(m&e.bit)continue;m|=e.bit;}else if(C[0]===e.leaf)x++;else{assert(C[n-1]===e.leaf);y++;}}
  if(x!==+leaf[0]||y!==+leaf[n-1])continue;let cost=A.cost+A.a+A.b,old=best.get(m);if(!old||cost<old.price)best.set(m,{price:cost,A,u});}
 let out=new Map;for(let [m,B]of best){let D=[],S=[];function rec(i,j,A){if(!A.p)return;let{k,A:L,B:R,u,v}=A.p;if(L.b)S.push(k);if(u)D.push([i,k]);if(v)D.push([k,j]);rec(i,k,L);rec(k,j,R);}if(B.A.a)S.push(0);if(B.A.b)S.push(n-1);if(B.u)D.push([0,n-1]);rec(0,n-1,B.A);assert(S.length===B.price);out.set(m,{price:B.price,E:D,K:S});}return out;
}

const stats={stocks:0,feasible:0,infeasible:0,oracleNodes:0,oracleLeaves:0,ambiguousLeaves:0,uniqueLeaves:0,repeatCoreRoot:0,coreMax:0,coreMasks:0,intervalStates:0,statePairs:0,transitions:0,faceTables:0,globalStates:0,globalCombines:0,crossfaceCore:0,moreThanOneFace:0,permissionsMixed:0,triangles:0,activeRepeated:0,physical:0,paid:0,oldPairs:0,physicalEdges:0,physicalDarts:0,direct:0};
function no4(E,n){let G=Array.from({length:n},()=>new Set);for(let[a,b]of E){G[a].add(b);G[b].add(a);}for(let a=0;a<n;a++)for(let b=a+1;b<n;b++){let m=0;for(let c of G[a])if(G[b].has(c)&&++m>1)return false;}return true;}
function minCover(E){if(!E.length)return 0;let[a,b]=E[0];return 1+Math.min(minCover(E.filter(e=>!e.includes(a))),minCover(E.filter(e=>!e.includes(b))));}
function edgeOptions(F,e){let L=[];for(let f=0;f<F.length;f++){let C=F[f],A=C.map((v,i)=>v===e[0]?i:-1).filter(i=>i>=0),B=C.map((v,i)=>v===e[1]?i:-1).filter(i=>i>=0);for(let a of A)for(let b of B)L.push([f,a,b]);}return L;}
function solve(F,H,K,perm){
 let deg=new Map,infos=new Map,ordinary=new Map,m=0;for(let e of H)for(let a of e)deg.set(a,(deg.get(a)||0)+1);
 for(let e of H){let L=edgeOptions(F,e);if(!L.length)return null;let v=e.find(a=>!K.has(a)&&deg.get(a)===1),forbid=!perm.has(key(...e)),slots=v===undefined?[]:[...new Set(L.map(t=>t[0]+':'+(v===e[0]?t[1]:t[2])))];if(v!==undefined&&slots.length===1){ordinary.set(v,slots[0]);infos.set(key(...e),{leaf:v,bit:0,forbid});stats.uniqueLeaves++;}
 else{if(v!==undefined)stats.ambiguousLeaves++;else stats.repeatCoreRoot+=e.filter(a=>!K.has(a)&&F.some(f=>f.filter(v=>v===a).length>1)).length;if(new Set(L.map(t=>t[0])).size>1)stats.crossfaceCore++;infos.set(key(...e),{leaf:-1,bit:1<<m++,forbid});}}
 stats.coreMax=Math.max(stats.coreMax,m);assert(m<25);let T=new Map([[0,{price:0,L:[]}]]);
 for(let f=0;f<F.length;f++){let C=F[f],leaf=C.map((a,i)=>ordinary.get(a)===f+':'+i),canPay=C.map(a=>deg.has(a)),B=faceDP(C,infos,leaf,canPay);stats.faceTables+=B.size;
  let U=new Map;for(let[a,x]of T)for(let[b,y]of B)if(!(a&b)){stats.globalCombines++;let mask=a|b,cost=x.price+y.price,old=U.get(mask);if(!old||cost<old.price)U.set(mask,{price:cost,L:x.L.concat([y])});}T=U;stats.globalStates+=T.size;if(!T.size)return null;}
 let best=T.get((1<<m)-1)||null;if(best){let E=[];for(let i=0;i<F.length;i++){let C=F[i],D=best.L[i];assert(D.E.every((e,j)=>D.E.slice(0,j).every(f=>!cross(e,f))));assert(D.E.every(e=>perm.has(key(...e.map(a=>C[a])))||e.some(a=>D.K.includes(a))));E.push(...D.E.map(e=>e.map(a=>C[a])));}
 assert.equal(E.length,H.length);assert(seteq(Eset(E),Eset(H)));assert.equal(best.L.reduce((s,L)=>s+L.K.length,0),best.price);}
 return best;
}
function oracle(F,H,perm){let L=H.map(e=>edgeOptions(F,e)),I=H.map((_,i)=>i).sort((a,b)=>L[a].length-L[b].length),Q=F.map(()=>[]),best=Infinity,lb=minCover(H.filter(e=>!perm.has(key(...e))));
 function rec(i){stats.oracleNodes++;if(best===lb)return;if(i===I.length){stats.oracleLeaves++;best=Math.min(best,Q.reduce((s,L)=>s+minCover(L.filter(e=>!perm.has(key(...e.old))).map(e=>e.xy)),0));return;}let e=H[I[i]];for(let[f,a,b]of L[I[i]])if(Q[f].every(g=>!cross([a,b],g.xy))){Q[f].push({xy:[a,b],old:e});rec(i+1);Q[f].pop();}}
 rec(0);return best===Infinity?null:best;}
function physical(F,n,H,B,perm){
 let oldN=n,mid=new Map,F2=F.map(f=>{let out=[];for(let i=0;i<f.length;i++){let a=f[i],b=f[(i+1)%f.length],k=key(a,b);if(!mid.has(k))mid.set(k,oldN++);out.push(a,mid.get(k));}return out;});
 let edgeSet=new Set,arcs=new Set,adj=Array.from({length:oldN},()=>[]),P=adj.map(()=>new Map());for(let F of F2)for(let i=0;i<F.length;i++){let a=F[i],v=F[(i+1)%F.length],q=F[(i+2)%F.length];assert(!arcs.has(a+','+v));arcs.add(a+','+v);if(!edgeSet.has(key(a,v))){edgeSet.add(key(a,v));adj[a].push(v);adj[v].push(a);}assert(!P[v].has(q));P[v].set(q,a);}
 assert.equal(arcs.size,2*edgeSet.size);assert.equal(oldN-edgeSet.size+F2.length,2);let target=new Set(edgeSet);for(let e of H){assert(!target.has(key(...e)));target.add(key(...e));}let R=adj.map((L,i)=>{let Q=[L[0]],u=L[0];while(true){let v=P[i].get(u);assert(v!==undefined);if(v===Q[0])break;Q.push(v);u=v;}assert(Q.length===L.length&&new Set(Q).size===L.length);return Q;});
 const W2=[...edgeSet].map(e=>e.split(',').map(x=>2*Number(x))),allE=new Set(edgeSet),nb=e=>{assert(!allE.has(key(...e)));allE.add(key(...e));};
 let total=0;
 for(let f=0;f<F.length;f++){let C=F[f],L=B.L[f],n=C.length,K=L.K,t=K.length;if(!L.E.length){assert(!t);continue;}assert.equal(new Set(K).size,K.length);let copy=new Map(K.map((a,k)=>[a,2*n+2*k])),lit=a=>copy.has(a)?copy.get(a):2*a,W=L.E.map(e=>e.map(lit));for(let a of K)W.push([2*a,copy.get(a)^1]);
  let S=Array.from({length:n},()=>[]);for(let[a,b]of L.E){S[a].push(b);S[b].push(a);}for(let a=0;a<n;a++)S[a].sort((b,c)=>(b-a+n)%n-(c-a+n)%n);
  let rot=Array.from({length:n+2*t},()=>[]);for(let a=0;a<n;a++){let L=S[a].map(b=>phys(n,lit(b)));if(copy.has(a)){let b=phys(n,copy.get(a));rot[a]=[b+1];rot[b]=[b+1,...L];rot[b+1]=[a,b];}else rot[a]=L;}
  assert(seteq(project(n,t,W).E,Eset(L.E)));sphere(n,t,W,rot);
  let q=oldN+2*total,map=a=>a<n?C[a]:q+a-n,lit2=a=>a<2*n?2*C[a>>1]:q+oldN+a-2*n;
  for(let j=0;j<t;j++)nb([q+2*j,q+2*j+1]);for(let[a,b]of W){nb([map(phys(n,a)),map(phys(n,b))]);W2.push([lit2(a),lit2(b)]);}
  for(let a=0;a<n;a++){let j=2*a,G=F2[f],old=G[j];assert.equal(old,C[a]);let prev=G[(j+G.length-1)%G.length],next=G[(j+1)%G.length],L=R[old],i=L.indexOf(next);assert(L[(i+1)%L.length]===prev);L.splice(i+1,0,...rot[a].map(map));}for(let a=n;a<n+2*t;a++)R.push(rot[a].map(map));total+=t;
 }
 for(let a=0;a<oldN;a++){let q=R.length;nb([a,q]);R[a].push(q);R.push([a]);}
 let darts=new Set,Fc=0,sum=0;for(let a=0;a<R.length;a++){assert.equal(new Set(R[a]).size,R[a].length);sum+=R[a].length;for(let b of R[a])assert(allE.has(key(a,b))&&R[b].includes(a));}assert.equal(sum,2*allE.size);
 for(let a=0;a<R.length;a++)for(let b of R[a]){if(darts.has(a+','+b))continue;let u=a,v=b;Fc++;do{assert(!darts.has(u+','+v));darts.add(u+','+v);let L=R[v],i=L.indexOf(u);[u,v]=[v,L[(i+L.length-1)%L.length]];}while(u!==a||v!==b);}
 assert.equal(R.length-allE.size+Fc,2);assert.equal(darts.size,sum);assert(seteq(project(oldN,total,W2).E,target));assert.equal(total,B.price);stats.physical++;stats.paid+=total;stats.oldPairs+=oldN*(oldN-1)/2;stats.physicalEdges+=allE.size;stats.physicalDarts+=sum;
}
for(let z=0;z<160;z++){let{F,n}=scaffold(z%7);if(z%2===0)({F,n}=pendant(F,n,2+z%3));let V=Array.from({length:n},(_,i)=>i);
 for(let j=0;j<8;j++){let K=new Set(sh(V.slice()).slice(0,1+rn(3))),U=[];for(let a of K)for(let b of V)if(a!==b&&(!K.has(b)||a<b)&&(j%4===0||edgeOptions(F,[a,b]).length))U.push([a,b]);sh(U);let H=[];for(let e of U){if(rn(3)===0||!no4(H.concat([e]),n))continue;H.push(e);if(H.length>=4+rn(3))break;}let perm=new Set(H.filter(e=>j%3&&rn(2)).map(e=>key(...e)));stats.stocks++;stats.permissionsMixed+=+(perm.size>0&&perm.size<H.length);
 let R=new Set(H.flat());stats.activeRepeated+=[...R].filter(a=>F.some(f=>f.filter(v=>v===a).length>1)).length;let es=Eset(H);for(let a of V)for(let b of V)if(b>a)for(let c of V)if(c>b&&es.has(key(a,b))&&es.has(key(a,c))&&es.has(key(b,c)))stats.triangles++;
 let x=solve(F,H,K,perm),y=oracle(F,H,perm);assert.equal(x?.price??null,y,JSON.stringify({F,H,K:[...K],perm:[...perm],x,y}));if(x){stats.feasible++;stats.direct+=x.L.reduce((s,L)=>s+L.E.filter(e=>e.every(v=>!L.K.includes(v))).length,0);stats.moreThanOneFace+=+(x.L.filter(L=>L.E.length).length>1);physical(F,n,H,x,perm);}else stats.infeasible++;
 }}

stats.wheels=0;stats.doubleSharp=0;
for(let d=3;d<=45;d++){let n=2*d+1,F=[],outer=[];for(let i=0;i<d;i++){let a=i+1,b=(i+1)%d+1,y=d+1+i;F.push([0,a,y,b]);outer.push(a,y);}F.push(outer.slice().reverse());let H=Array.from({length:d},(_,i)=>[0,d+1+i]),K=new Set([0]),perm=new Set(H.filter((_,i)=>i%4===0).map(e=>key(...e))),x=solve(F,H,K,perm);assert.equal(x.price,H.length-perm.size);physical(F,n,H,x,perm);stats.wheels++;}
for(let k=1;k<=40;k++){let F=[[]],n=2*k+3;for(let a=1;a<n;a++)F[0].push(a,0);let H=[[0,1]];for(let i=0;i<=k;i++)H.push([0,2*i+2]);for(let i=1;i<=k;i++)H.push([1,2*i+1]);let x=solve(F,H,new Set([0,1]),new Set);assert.equal(x.price,k+2);physical(F,n,H,x,new Set);stats.doubleSharp++;}
console.log(JSON.stringify(stats));