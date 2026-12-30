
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
const stats={permissionMixed:0,permissionAll:0,permissionNone:0,zeroPrice:0,directEdges:0,smallTests:0,smallPositive:0,largePositive:0,triangleStocks:0,trianglePositive:0,nonBipartiteStocks:0,stocks:0,feasible:0,infeasible:0,oracleNodes:0,oracleLeaves:0,coreAssignments:0,coverTests:0,cellChecks:0,starStates:0,starTransitions:0,emptyCore:0,corePositive:0,coreTriangles:0,outsideMulti:0,largeStar:0,largePlanted:0,physical:0,paid:0,oldPairs:0,physicalEdges:0,faceDarts:0,coreMax:0,priceGap:0};
function starDP(slots,C,K,leafColor,leafNeed,free,restricted){
 let n=slots.length,F=Array.from({length:n},()=>Array(n).fill(Infinity)),dec=F.map(()=>Array(n)),path=F.map(()=>null),T=slots.map(s=>leafColor.has(C[s])?{c:leafColor.get(C[s]),m:1|(leafNeed.get(C[s])?8:0),leaf:true}:K.has(C[s])?{c:C[s],m:free.has(s)?4:restricted.has(s)?6:2,leaf:false}:null);
 const val=(a,b)=>a>b?0:F[a][b];
 for(let l=n-1;l>=0;l--){let type=T[l],D=Array.from({length:n},()=>Array(16).fill(Infinity)),pre=D.map(()=>Array(16).fill(null));path[l]={D,pre};
  if(type){D[l][type.m]=0;for(let q=l+1;q<n;q++)if(T[q]?.c===type.c){let m=T[q].m;for(let p=l;p<q;p++)if(T[p]?.c===type.c)for(let st=1;st<=15;st++)if(Number.isFinite(D[p][st])){
    if(!T[q].leaf&&(st&6))continue;let z=st|m;if((z&6)===6&&(z&8))continue;let v=D[p][st]+val(p+1,q-1);stats.starTransitions++;if(v<D[q][z]){D[q][z]=v;pre[q][z]=[p,st];}
  }}}
  for(let r=l;r<n;r++){stats.starStates++;if(!type||!type.leaf){F[l][r]=val(l+1,r);dec[l][r]=null;}
    if(type)for(let q=l;q<=r;q++)for(let st of [3,5,7,11,13]){let v=D[q][st]+val(q+1,r)+(st===11?1:0);if(v<F[l][r]){F[l][r]=v;dec[l][r]=[q,st];}}
  }
 }
 let price=val(0,n-1);if(!Number.isFinite(price))return null;let edges=[],copies=[];
 function recover(l,r){if(l>r)return;let d=dec[l][r];if(!d){recover(l+1,r);return;}let[q,st]=d,P=path[l].pre,L=[q];while(q!==l){let t=P[q][st];assert(t);[q,st]=t;L.push(q);}L.reverse();let p=L.find(i=>!T[i].leaf);assert(p!==undefined);let root=slots[p];if(T[p].m===2&&L.some(i=>T[i].leaf&&(T[i].m&8)))copies.push(root);for(let i of L)if(i!==p)edges.push([root,slots[i]]);for(let i=1;i<L.length;i++)recover(L[i-1]+1,L[i]-1);recover(L.at(-1)+1,r);}
 recover(0,n-1);assert.equal(copies.length,price);return{price,edges,copies};
}
function splitCells(n,E){let cells=[Array.from({length:n},(_,i)=>i)];for(let[a,b]of E){let hit=-1;for(let i=0;i<cells.length;i++){let L=cells[i],x=L.indexOf(a),y=L.indexOf(b);if(x<0||y<0)continue;if(x>y)[x,y]=[y,x];if(y===x+1||x===0&&y===L.length-1)continue;assert(hit<0);hit=i;let U=L.slice(x,y+1),V=L.slice(y).concat(L.slice(0,x+1));cells.splice(i,1,U,V);break;}}
 return cells;}
function priceDP(C,H,K,perm=new Set){
 const n=C.length,occ=new Map;C.forEach((a,i)=>{if(!occ.has(a))occ.set(a,[]);occ.get(a).push(i)});let deg=new Map;for(let e of H)for(let a of e)deg.set(a,(deg.get(a)||0)+1);
 let core=[],leafColor=new Map,leafNeed=new Map;for(let[a,b]of H){if(!K.has(a))[a,b]=[b,a];assert(K.has(a));if(K.has(b)||deg.get(b)>1)core.push([a,b]);else{assert.equal(occ.get(b).length,1);leafColor.set(b,a);leafNeed.set(b,!perm.has(key(a,b)));}}
 if(!core.length)stats.emptyCore++;stats.outsideMulti+=[...deg].filter(([a,d])=>!K.has(a)&&d>=2).length;stats.coreMax=Math.max(stats.coreMax,core.length);
 if(core.length>3*K.size*(K.size-1)/2)assert(false);
 let E=core.slice().sort((e,f)=>occ.get(e[0]).length*occ.get(e[1]).length-occ.get(f[0]).length*occ.get(f[1]).length),D=[],best=null;
 function evalCore(){stats.coreAssignments++;let cells=splitCells(n,D),V=[...new Set(D.flat())];for(let [a]of leafColor){let s=occ.get(a)[0];assert.equal(cells.filter(L=>L.includes(s)).length,1);}
  assert(V.length<=20);for(let m=0;m<(1<<V.length);m++){let S=new Set(V.filter((_,i)=>m>>i&1));if(best&&S.size>=best.price)continue;if(D.some(e=>!perm.has(key(...e.map(v=>C[v])))&&e.every(v=>!S.has(v))))continue;stats.coverTests++;
   let off=new Set(V.filter(v=>!S.has(v))),price=S.size,result=D.map(e=>e.slice()),copies=[...S],ok=true;
   for(let L of cells){stats.cellChecks++;let q=starDP(L,C,K,leafColor,leafNeed,S,off);if(!q){ok=false;break;}price+=q.price;result.push(...q.edges);copies.push(...q.copies);if(best&&price>=best.price){ok=false;break;}}
   if(ok&&(!best||price<best.price)){assert.equal(new Set(copies).size,copies.length);best={price,E:result,K:copies};}
  }}
 function rec(i){if(i===E.length){evalCore();return;}let[a,b]=E[i];for(let p of occ.get(a))for(let q of occ.get(b)){let e=[p,q];if(D.some(f=>cross(e,f)))continue;D.push(e);rec(i+1);D.pop();}}
 rec(0);
 if(best){assert.equal(best.E.length,H.length);assert(best.E.every((e,i)=>best.E.slice(0,i).every(f=>!cross(e,f))));assert(best.E.every(e=>perm.has(key(...e.map(v=>C[v])))||e.some(v=>best.K.includes(v))));assert(seteq(Eset(best.E.map(e=>e.map(v=>C[v]))),Eset(H)));assert.equal(best.K.length,best.price);}
 return best;
}
function oracle(C,H,perm){let n=C.length,O=H.map(e=>e.map(a=>C.map((v,i)=>v===a?i:-1).filter(i=>i>=0))),I=H.map((_,i)=>i).sort((a,b)=>O[a][0].length*O[a][1].length-O[b][0].length*O[b][1].length),D=[],best=Infinity,lb=minCover(H.filter(e=>!perm.has(key(...e))));
 function rec(j){stats.oracleNodes++;if(best===lb)return;if(j===I.length){stats.oracleLeaves++;best=Math.min(best,minCover(D.filter(e=>!perm.has(key(...e.map(v=>C[v]))))));return;}let [A,B]=O[I[j]];for(let a of A)for(let b of B){let e=[a,b];if(D.some(f=>cross(e,f)))continue;D.push(e);rec(j+1);D.pop();}}
 rec(0);return best===Infinity?null:best;
}
function physical(G,C,H,B){
 let n0=G.length,n=C.length,mid=new Map,oldN=n0,oldFace=[];for(let i=0;i<n;i++){let a=C[i],b=C[(i+1)%n],k=key(a,b);if(!mid.has(k))mid.set(k,oldN++);oldFace.push(a,mid.get(k));}
 let oldE=new Set,arcs=new Set,adj=Array.from({length:oldN},()=>[]),P=adj.map(()=>new Map);
 for(let i=0;i<oldFace.length;i++){let a=oldFace[i],v=oldFace[(i+1)%oldFace.length],q=oldFace[(i+2)%oldFace.length];assert(!arcs.has(a+','+v));arcs.add(a+','+v);if(!oldE.has(key(a,v))){oldE.add(key(a,v));adj[a].push(v);adj[v].push(a);}assert(!P[v].has(q));P[v].set(q,a);}
 assert.equal(arcs.size,2*oldE.size);assert.equal(oldN-oldE.size+1,2);
 let R=adj.map((L,i)=>{let Q=[L[0]],u=L[0];while(true){let v=P[i].get(u);assert(v!==undefined);if(v===Q[0])break;Q.push(v);u=v;}assert(Q.length===L.length);return Q;});
 let K=B.K,t=K.length,copy=new Map(K.map((a,k)=>[a,2*n+2*k])),lit=a=>copy.has(a)?copy.get(a):2*a,W=B.E.map(e=>e.map(lit));for(let a of K)W.push([2*a,copy.get(a)^1]);
 let S=Array.from({length:n},()=>[]);for(let[a,b]of B.E){S[a].push(b);S[b].push(a);}for(let a=0;a<n;a++)S[a].sort((b,c)=>(b-a+n)%n-(c-a+n)%n);
 let rot=Array.from({length:n+2*t},()=>[]);for(let a=0;a<n;a++){let L=S[a].map(b=>phys(n,lit(b)));if(copy.has(a)){let b=phys(n,copy.get(a));rot[a]=[b+1];rot[b]=[b+1,...L];rot[b+1]=[a,b];}else rot[a]=L;}
 assert(seteq(project(n,t,W).E,Eset(B.E)));sphere(n,t,W,rot);
 const W2=[...oldE].map(e=>e.split(',').map(x=>2*Number(x))),allE=new Set(oldE),nb=e=>{assert(!allE.has(key(...e)));allE.add(key(...e));},map=a=>a<n?C[a]:oldN+a-n,lit2=a=>a<2*n?2*C[a>>1]:2*oldN+a-2*n;
 for(let j=0;j<t;j++)nb([oldN+2*j,oldN+2*j+1]);for(let[a,b]of W){nb([map(phys(n,a)),map(phys(n,b))]);W2.push([lit2(a),lit2(b)]);}
 for(let a=0;a<n;a++){let j=2*a,old=oldFace[j];assert.equal(old,C[a]);let prev=oldFace[(j+oldFace.length-1)%oldFace.length],next=oldFace[(j+1)%oldFace.length],L=R[old],i=L.indexOf(next);assert(L[(i+1)%L.length]===prev);L.splice(i+1,0,...rot[a].map(map));}for(let a=n;a<n+2*t;a++)R.push(rot[a].map(map));
 for(let a=0;a<oldN;a++){let q=R.length;nb([a,q]);R[a].push(q);R.push([a]);}
 let target=new Set(oldE);for(let e of H)target.add(key(...e));assert.equal(target.size,oldE.size+H.length);assert(seteq(project(oldN,t,W2).E,target));
 let darts=new Set,faces=0,sum=0;for(let a=0;a<R.length;a++){assert.equal(new Set(R[a]).size,R[a].length);sum+=R[a].length;for(let b of R[a])assert(allE.has(key(a,b))&&R[b].includes(a));}assert.equal(sum,2*allE.size);
 for(let a=0;a<R.length;a++)for(let b of R[a])if(!darts.has(a+','+b)){let u=a,v=b;faces++;do{assert(!darts.has(u+','+v));darts.add(u+','+v);let L=R[v],i=L.indexOf(u);[u,v]=[v,L[(i+L.length-1)%L.length]];}while(u!==a||v!==b);}
 assert.equal(R.length-allE.size+faces,2);assert.equal(darts.size,sum);stats.physical++;stats.paid+=t;stats.oldPairs+=oldN*(oldN-1)/2;stats.physicalEdges+=allE.size;stats.faceDarts+=sum;
}
function gen(k,n){let K=new Set(Array.from({length:k},(_,i)=>i)),G=Array.from({length:n},()=>[]);for(let a=1;a<n;a++){let b=rn(Math.min(a,k));G[a].push(b);G[b].push(a);}G=G.map(sh);return {K,G,C:contour(G)};}
function test(I,H,compare=true,perm=null){let{K,G,C}=I;assert(no4(H,G.length));let es=Eset(H),tri=0;for(let a=0;a<G.length;a++)for(let b=a+1;b<G.length;b++)for(let c=b+1;c<G.length;c++)if(es.has(key(a,b))&&es.has(key(a,c))&&es.has(key(b,c)))tri++;if(tri){stats.triangleStocks++;stats.coreTriangles+=tri;}let adj=G.map(()=>[]),col=G.map(()=>-1),bip=true;for(let[a,b]of H){adj[a].push(b);adj[b].push(a);}for(let a=0;a<G.length;a++)if(col[a]<0){col[a]=0;let Q=[a];for(let u of Q)for(let v of adj[u])if(col[v]<0){col[v]=1-col[u];Q.push(v);}else if(col[u]===col[v])bip=false;}stats.nonBipartiteStocks+=+!bip;stats.smallTests+=+compare;
 if(!perm){let mode=stats.stocks%5;perm=new Set(H.filter(e=>mode===1||mode>=2&&rn(2)).map(e=>key(...e)));}if(!perm.size)stats.permissionNone++;else if(perm.size===H.length)stats.permissionAll++;else stats.permissionMixed++;
 let x=priceDP(C,H,K,perm),y=compare?oracle(C,H,perm):null;stats.stocks++;if(compare)assert.equal(x?.price??null,y,JSON.stringify({K:[...K],G,C,H,perm:[...perm],x,y}));if(!x){stats.infeasible++;return;}stats.feasible++;stats.zeroPrice+=+(x.price===0);stats.directEdges+=x.E.filter(e=>e.every(v=>!x.K.includes(v))).length;stats.smallPositive+=+compare;stats.largePositive+=+!compare;stats.trianglePositive+=+(tri>0);if(H.some(e=>K.has(e[0])&&K.has(e[1])))stats.corePositive++;if(compare){let q=minCover(H.filter(e=>!perm.has(key(...e))));if(x.price>q)stats.priceGap++;}physical(G,C,H,x);}
for(let k=1;k<=4;k++)for(let z=0;z<220;z++){let n=k+2+rn(5),I=gen(k,n),U=[];for(let a=0;a<k;a++)for(let b=a+1;b<n;b++)U.push([a,b]);U=sh(U);let H=[];for(let e of U){if(rn(4)===0||!no4(H.concat([e]),n))continue;H.push(e);if(H.length>=Math.min(7,n+1))break;}test(I,H);}
for(let k=2;k<=3;k++){let n=k+3,I=gen(k,n),U=[];for(let a=0;a<k;a++)for(let b=a+1;b<n;b++)U.push([a,b]);for(let m=0;m<1<<U.length;m++){let H=U.filter((e,j)=>m>>j&1);if(no4(H,n))test(I,H);}}
for(let z=0;z<80;z++){let k=3+rn(7),n=k+8+rn(20),I=gen(k,n),H=[];for(let a=k;a<n;a++)if(rn(4)>0)H.push([rn(k),a]);test(I,H,false);stats.largeStar++;}
for(let z=0;z<40;z++){let k=4+rn(8),n=k+20+rn(22),I=gen(k,n),H=[];for(let a=k;a<n;a++){assert.equal(I.G[a].length,1);H.push([I.G[a][0],a]);}test(I,H,false);stats.largePlanted++;}
for(let k=1;k<=17;k++){let G=[Array.from({length:2*k+2},(_,i)=>i+1),...Array.from({length:2*k+2},()=>[0])],C=contour(G),K=new Set([0,1]),H=[[0,1]];for(let i=0;i<=k;i++)H.push([0,2*i+2]);for(let i=1;i<=k;i++)H.push([1,2*i+1]);let x=priceDP(C,H,K);assert.equal(x.price,k+2);physical(G,C,H,x);}
console.log(JSON.stringify(stats));
