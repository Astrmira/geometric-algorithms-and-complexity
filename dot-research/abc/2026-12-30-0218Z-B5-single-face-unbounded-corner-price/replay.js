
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

const stats={stocks:0,sharpPairs:0,oldPairs:0,physicalEdges:0,physicalDarts:0,slotAssignments:0,disjointSlotChecks:0,slotReachChecks:0,allowedSlots:[],maxK:0};
function makeSharp(k){
 let r=2*k+2,active=r+1,leaves=Array.from({length:r},(_,i)=>i+1),C=[];for(let a of leaves)C.push(a,0);let n=C.length,A=C.map(v=>v===0||v>=3&&v%2===1?0:1); // x=0 and b_j are one bipartition side; y and t_i other.
 let B=Array.from({length:k},(_,i)=>[0,2*(2*i+2)]),T=Array.from({length:k+1},(_,i)=>2*(2*i+1)),F=[];for(let x of T){let L=C.map((v,i)=>v===0&&!B.some(e=>cross([i,x],e))?i:-1).filter(i=>i>=0);assert(L.length===2);F.push(L);}
 for(let i=0;i<F.length;i++)for(let j=0;j<i;j++){assert(F[i].every(x=>!F[j].includes(x)));stats.disjointSlotChecks++;}
 let H=B.concat(T.map(x=>[x-1,x]),[[1,0]]);assert(H.every((e,i)=>H.slice(0,i).every(f=>!cross(e,f))));let K=cover(H,A);assert.equal(K.length,k+2);assert.equal(vc(H,A),k+2);
 // Small all-assignment oracle with independently computed crossing and matching.
 if(k<=10){let D=B.slice(),best=Infinity;function rec(j){if(j===T.length){for(let a=1;a<n;a+=2){let e=[a,0];if(D.some(f=>cross(e,f)))continue;D.push(e);stats.slotAssignments++;best=Math.min(best,vc(D,A));D.pop();}return;}
  for(let a of F[j]){let e=[a,T[j]];if(D.some(f=>cross(e,f)))continue;D.push(e);rec(j+1);D.pop();}}rec(0);assert.equal(best,k+2);}
 stats.allowedSlots.push({k,slots:F.map(L=>L.length),price:k+2,cover:2});stats.maxK=k;
 // Build explicit subdivided scaffold with repeating root in its sole face.
 let oldN=2*r+1,oldFace=[];for(let i=0;i<r;i++){let a=leaves[i],b=leaves[(i+1)%r];oldFace.push(a,active+i,0,active+(i+1)%r);}let oldE=new Set,arcs=new Set,adj=Array.from({length:oldN},()=>[]),P=adj.map(()=>new Map);
 for(let i=0;i<oldFace.length;i++){let a=oldFace[i],v=oldFace[(i+1)%oldFace.length],q=oldFace[(i+2)%oldFace.length];assert(!arcs.has(a+','+v));arcs.add(a+','+v);if(!oldE.has(key(a,v))){oldE.add(key(a,v));adj[a].push(v);adj[v].push(a);}assert(!P[v].has(q));P[v].set(q,a);}
 assert.equal(arcs.size,2*oldE.size);assert.equal(oldN-oldE.size+1,2);
 let R=adj.map((L,i)=>{let Q=[L[0]],u=L[0];while(true){let v=P[i].get(u);assert(v!==undefined);if(v===Q[0])break;Q.push(v);u=v;}assert(Q.length===L.length);return Q;});
 // Use precisely the explicit cover, not a matching tie alternative, for actual construction.
 K=[0,...T.map(x=>x-1)];let t=K.length,copy=new Map(K.map((a,k)=>[a,2*n+2*k])),lit=a=>copy.has(a)?copy.get(a):2*a,W=H.map(e=>e.map(lit));for(let a of K)W.push([2*a,copy.get(a)^1]);
 let S=Array.from({length:n},()=>[]);for(let[a,b]of H){S[a].push(b);S[b].push(a);}for(let a=0;a<n;a++)S[a].sort((b,c)=>(b-a+n)%n-(c-a+n)%n);
 let rot=Array.from({length:n+2*t},()=>[]);for(let a=0;a<n;a++){let L=S[a].map(b=>phys(n,lit(b)));if(copy.has(a)){let b=phys(n,copy.get(a));rot[a]=[b+1];rot[b]=[b+1,...L];rot[b+1]=[a,b];}else rot[a]=L;}
 assert(seteq(project(n,t,W).E,Eset(H)));sphere(n,t,W,rot);stats.slotReachChecks+=n*(n-1)/2;
 const W2=[...oldE].map(e=>e.split(',').map(x=>2*Number(x))),allE=new Set(oldE),nb=e=>{assert(!allE.has(key(...e)));allE.add(key(...e));},map=a=>a<n?C[a]:oldN+a-n,lit2=a=>a<2*n?2*C[a>>1]:2*oldN+a-2*n;
 for(let j=0;j<t;j++)nb([oldN+2*j,oldN+2*j+1]);for(let[a,b]of W){nb([map(phys(n,a)),map(phys(n,b))]);W2.push([lit2(a),lit2(b)]);}
 for(let a=0;a<n;a++){let j=2*a,old=oldFace[j];assert.equal(old,C[a]);let prev=oldFace[(j+oldFace.length-1)%oldFace.length],next=oldFace[(j+1)%oldFace.length],L=R[old],i=L.indexOf(next);assert(L[(i+1)%L.length]===prev);L.splice(i+1,0,...rot[a].map(map));}for(let a=n;a<n+2*t;a++)R.push(rot[a].map(map));
 for(let a=0;a<oldN;a++){let q=R.length;nb([a,q]);R[a].push(q);R.push([a]);}
 let target=new Set(oldE);for(let e of H)target.add(key(...e.map(a=>C[a])));assert.equal(target.size,oldE.size+H.length);assert(seteq(project(oldN,t,W2).E,target));
 let darts=new Set,faces=0,sum=0;for(let a=0;a<R.length;a++){assert.equal(new Set(R[a]).size,R[a].length);sum+=R[a].length;for(let b of R[a])assert(allE.has(key(a,b))&&R[b].includes(a));}assert.equal(sum,2*allE.size);
 for(let a=0;a<R.length;a++)for(let b of R[a])if(!darts.has(a+','+b)){let u=a,v=b;faces++;do{assert(!darts.has(u+','+v));darts.add(u+','+v);let L=R[v],i=L.indexOf(u);[u,v]=[v,L[(i+L.length-1)%L.length]];}while(u!==a||v!==b);}
 assert.equal(R.length-allE.size+faces,2);assert.equal(darts.size,sum);stats.stocks++;stats.sharpPairs+=t;stats.oldPairs+=oldN*(oldN-1)/2;stats.physicalEdges+=allE.size;stats.physicalDarts+=sum;
}
for(let k=1;k<=50;k++)makeSharp(k);
console.log(JSON.stringify(stats));
