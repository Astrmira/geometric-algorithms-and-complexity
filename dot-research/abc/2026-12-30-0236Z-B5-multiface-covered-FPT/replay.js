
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

function modelFace(F,n){let actual=F,inactive=new Set;for(let f of F){let seen=new Set;for(let a of f){if(seen.has(a))inactive.add(a);seen.add(a);}}F=F.map(f=>f.filter(a=>!inactive.has(a)));let opts=new Map,idx=F.map(f=>new Map(f.map((x,i)=>[x,i])));for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)opts.set(key(i,j),F.map((f,k)=>idx[k].has(i)&&idx[k].has(j)?k:-1).filter(k=>k>=0));let crossF=(e,f,k)=>cross(e.map(x=>idx[k].get(x)),f.map(x=>idx[k].get(x)));
 return{F,n,opts,crossF,actual,inactive};}
function scaffold(z){let n=4+rn(4),F=[Array.from({length:n},(_,i)=>i),Array.from({length:n},(_,i)=>n-i-1)];let qa=null;
 for(let k=0;k<4+z%9;k++){let f=rn(F.length),G=F[f];let a=rn(G.length),b=rn(G.length-1);if(b>=a)b++;if(a>b)[a,b]=[b,a];if(k>=1&&k%3!==0&&qa){let R=F.map((f,i)=>qa.every(a=>f.includes(a))?i:-1).filter(i=>i>=0);if(R.length){f=R[rn(R.length)];G=F[f];[a,b]=qa.map(x=>G.indexOf(x)).sort((a,b)=>a-b);}}qa=[G[a],G[b]];let U=Array.from({length:1+rn(3)},()=>n++);F.splice(f,1,G.slice(a,b+1).concat(U.slice().reverse()),G.slice(b).concat(G.slice(0,a+1),U));}
 return{F,n};}
function pendant(F,n,z){for(let j=0;j<z;j++){let i=rn(F.length),f=F[i],k=rn(f.length),a=f[k],q=Array.from({length:1+rn(3)},()=>n++);if(j%2&&q.length>=2){F[i]=f.slice(0,k+1).concat(q,[a],f.slice(k+1));F.push([a,...q.slice().reverse()]);}else F[i]=f.slice(0,k+1).concat(q,q.slice(0,-1).reverse(),[a],f.slice(k+1));}return {F,n};}

const stats={stocks:0,feasible:0,infeasible:0,permissionsMixed:0,oracleNodes:0,oracleLeaves:0,triangles:0,nonbip:0,highConstraints:0,coreHigh:0,twoGroups:0,coreOnlyPair:0,forcingRejects:0,radialChecks:0,radialEdges:0,radialRadiusMax:0,radialDarts:0,bagRows:0,bagCombines:0,maxWidth:0,maxQ:0,faceMasks:0,relations:0,components:0,physical:0,paid:0,oldPairs:0,physicalEdges:0,physicalDarts:0,direct:0,forcedHighBlocked:0,faceOptionsMax:0};
function no4(E,n){let G=Array.from({length:n},()=>new Set);for(let[a,b]of E){G[a].add(b);G[b].add(a);}for(let a=0;a<n;a++)for(let b=a+1;b<n;b++){let m=0;for(let c of G[a])if(G[b].has(c)&&++m>1)return false;}return true;}
const pop=m=>{let n=0;while(m){m&=m-1;n++;}return n;};
function minCover(E){if(!E.length)return 0;let [a,b]=E[0];return 1+Math.min(minCover(E.filter(e=>!e.includes(a))),minCover(E.filter(e=>!e.includes(b))));}
function radial(M,Q,leaves,original){
 let {n,actual,F}=M,NF=F.length,rad=Array.from({length:n+NF},()=>new Set),oldEdges=new Set,adj=Array.from({length:n+NF},()=>[]),P=adj.map(()=>new Map),arcs=new Set;
 for(let f of actual)for(let i=0;i<f.length;i++){let a=f[i],v=f[(i+1)%f.length],q=f[(i+2)%f.length],k=key(a,v);assert(!arcs.has(a+','+v));arcs.add(a+','+v);if(!oldEdges.has(k)){oldEdges.add(k);adj[a].push(v);adj[v].push(a);}assert(!P[v].has(q));P[v].set(q,a);}
 let R=adj.map((L,v)=>{if(!L.length)return[];let u=L[0],Q=[u];while(true){let w=P[v].get(u);assert(w!==undefined);if(w===Q[0])break;Q.push(w);u=w;}assert.equal(Q.length,L.length);return Q;});
 let allE=new Set(oldEdges),used=new Set(Array.from({length:n},(_,i)=>i)),N=new Set(Q);
 for(let f=0;f<NF;f++){let F0=F[f],hub=n+f,L=F0.filter(v=>N.has(v)||leaves.has(v)&&original[leaves.get(v)].includes(f));if(!L.some(v=>N.has(v))){assert.equal(L.length,0);continue;}used.add(hub);R[hub]=L;for(let a of L){let G=actual[f],i=G.indexOf(a),prev=G[(i+G.length-1)%G.length],next=G[(i+1)%G.length],r=R[a],k=r.indexOf(next);assert(r[(k+1)%r.length]===prev);r.splice(k+1,0,hub);assert(!allE.has(key(a,hub)));allE.add(key(a,hub));rad[a].add(hub);rad[hub].add(a);}}
 let sum=0,darts=new Set,faces=0;for(let a of used){for(let b of R[a])assert(used.has(b)&&allE.has(key(a,b))&&R[b].includes(a));sum+=R[a].length;}
 for(let a of used)for(let b of R[a])if(!darts.has(a+','+b)){let u=a,v=b;faces++;do{assert(!darts.has(u+','+v));darts.add(u+','+v);let L=R[v],j=L.indexOf(u);[u,v]=[v,L[(j+L.length-1)%L.length]];}while(u!==a||v!==b);}
 assert.equal(used.size-allE.size+faces,2);assert.equal(sum,2*allE.size);stats.radialChecks++;stats.radialEdges+=(allE.size-oldEdges.size);stats.radialDarts+=sum;
 let seen=new Set;for(let c of Q)if(!seen.has(c)){let U=[c],d=new Map([[c,0]]);seen.add(c);for(let u of U)for(let v of rad[u])if(!d.has(v)){d.set(v,d.get(u)+1);U.push(v);seen.add(v);}let max=Math.max(...d.values());assert(max<=5*Q.length);stats.radialRadiusMax=Math.max(stats.radialRadiusMax,max);}
 for(let [v]of leaves)assert(seen.has(v));for(let f=0;f<NF;f++)if(rad[n+f].size)assert(seen.has(n+f));return rad;
}
function solve(M,H,K,perm){
 let {n,F,opts,crossF}=M,NF=F.length,deg=Array(n).fill(0);for(let[a,b]of H){deg[a]++;deg[b]++;}
 let Q=[...K].concat(Array.from({length:n},(_,i)=>i).filter(i=>!K.has(i)&&deg[i]>=2)),idx=new Map(Q.map((v,i)=>[v,i])),leaves=new Map,core=[];for(let [i,e]of H.entries()){let o=e.find(v=>!idx.has(v));if(o!==undefined){assert(deg[o]===1);leaves.set(o,i);}else core.push(i);}
 stats.maxQ=Math.max(stats.maxQ,Q.length);assert(core.length<=3*K.size*(K.size-1)/2);assert(Q.length<=K.size+K.size*(K.size-1)/2);
 let L=H.map(e=>opts.get(key(...e))),ok=L.map(L=>new Set(L)),X=H.map(()=>[]);if(L.some(a=>!a.length))return null;stats.faceOptionsMax=Math.max(stats.faceOptionsMax,...L.map(a=>a.length));let rad=radial(M,Q,leaves,L);
 for(let i=0;i<H.length;i++)for(let j=0;j<i;j++)for(let f of L[i])if(L[j].includes(f)&&crossF(H[i],H[j],f)){
  if(L[i].length===1&&L[j].length===1){stats.forcingRejects++;return null;}if(L[i].length===1){ok[j].delete(f);continue;}if(L[j].length===1){ok[i].delete(f);continue;}
  assert(L[i].length===2&&L[j].length===2&&eq(L[i],L[j]));if(!X[i].includes(j)){X[i].push(j);X[j].push(i);}
 }
 for(let i=0;i<H.length;i++)if(L[i].length>=3&&ok[i].size<L[i].length)stats.forcedHighBlocked++;if(ok.some(s=>!s.size))return null;
 let cover=(e,m)=>perm.has(key(...H[e]))||H[e].some(a=>idx.has(a)&&(m>>idx.get(a)&1));
 let masks=F.map(()=>0),single=F.map(()=>[]),high=[],groups=new Map;
 for(let i=0;i<H.length;i++){for(let f of ok[i])for(let a of H[i])if(idx.has(a)&&!perm.has(key(...H[i])))masks[f]|=1<<idx.get(a);if(L[i].length===1)single[L[i][0]].push(i);else if(L[i].length>=3)high.push(i);else{let k=key(...L[i]);if(!groups.has(k))groups.set(k,[]);groups.get(k).push(i);}}
 let domains=F.map((_,i)=>{let L=[];for(let sub=masks[i];;sub=(sub-1)&masks[i]){if(single[i].every(e=>cover(e,sub)))L.push(sub);if(!sub)break;}return L;});if(domains.some(a=>!a.length))return null;stats.faceMasks+=domains.reduce((n,a)=>n+a.length,0);
 let rel=new Map,detail=new Map,G2=new Map,NN=NF+high.length,edges=[],graph=Array.from({length:NN},()=>new Set);
 function add(a,b,type,id){assert(!graph[a].has(b));graph[a].add(b);graph[b].add(a);edges.push({a,b,type,id});}
 for(let [k,V]of groups){let[a,b]=k.split(',').map(Number),color=new Map,comp=[];for(let i of V)if(!color.has(i)){color.set(i,0);let R=[i];for(let u of R)for(let v of X[u]){if(!color.has(v)){color.set(v,1-color.get(u));R.push(v);}else if(color.get(v)===color.get(u))return null;}comp.push(R);}
  stats.components+=comp.length;stats.twoGroups++;if(!V.some(i=>H[i].some(v=>leaves.get(v)===i)))stats.coreOnlyPair++;else{let i=V.find(i=>H[i].some(v=>leaves.get(v)===i)),v=H[i].find(v=>leaves.get(v)===i);assert(rad[v].has(n+a)&&rad[v].has(n+b));}
  let allowed=(ma,mb,rec=false)=>{let Fv=[a,b],Mv=[ma,mb],out=[];for(let W of comp){let flip=[0,1].find(z=>W.every(i=>{let j=color.get(i)^z;return ok[i].has(Fv[j])&&cover(i,Mv[j]);}));if(flip===undefined)return null;if(rec)for(let i of W)out.push([i,Fv[color.get(i)^flip]]);}return out;};
  let R=new Set;for(let ma of domains[a])for(let mb of domains[b])if(allowed(ma,mb)!==null)R.add(ma+','+mb);if(!R.size)return null;stats.relations+=R.size;rel.set(k,R);detail.set(k,allowed);add(a,b,0,k);
 }
 for(let j=0;j<high.length;j++){let i=high[j];stats.highConstraints++;if(core.includes(i))stats.coreHigh++;for(let f of ok[i])add(f,NF+j,1,i);}
 // Min-fill elimination is used only as a finite concrete decomposition builder; the theorem uses the bounded-width radial minor construction.
 let fill=graph.map(L=>new Set(L)),remain=new Set(Array.from({length:NN},(_,i)=>i)),order=[],bags=[],par=[],pos=Array(NN),children=Array.from({length:NN},()=>[]);
 while(remain.size){let best=null,score=Infinity;for(let a of remain){let L=[...fill[a]],v=0;for(let i=0;i<L.length;i++)for(let j=0;j<i;j++)if(!fill[L[i]].has(L[j]))v++;let z=v*(NN+1)+L.length;if(z<score){score=z;best=a;}}let a=best,L=[...fill[a]];bags[a]=[a,...L];stats.maxWidth=Math.max(stats.maxWidth,L.length);pos[a]=order.length;order.push(a);remain.delete(a);for(let u of L){fill[u].delete(a);for(let v of L)if(u!==v)fill[u].add(v);}}
 let roots=[];for(let a of order){let L=bags[a].slice(1).sort((a,b)=>pos[a]-pos[b]);if(L.length){par[a]=L[0];children[L[0]].push(a);assert(L.every(v=>bags[L[0]].includes(v)));}else roots.push(a);}
 let local=Array.from({length:NN},()=>[]);for(let e of edges){let v=pos[e.a]<pos[e.b]?e.a:e.b;assert(bags[v].includes(e.a)&&bags[v].includes(e.b));local[v].push(e);}
 let tables=Array(NN);
 for(let v of order){let B=bags[v],I=new Map(B.map((a,i)=>[a,i])),face=B.filter(a=>a<NF),row=Array(B.length).fill(0),T=new Map;
  function gen(j){if(j<face.length){let a=face[j],p=I.get(a);for(let m of domains[a]){row[p]=m;gen(j+1);}return;}let a=row.slice();for(let e of local[v]){let x=a[I.get(e.a)],y=a[I.get(e.b)];if(e.type===0){if(!rel.get(e.id).has(x+','+y))return;}else if(cover(e.id,x))a[I.get(e.b)]=1;}
   let cost=v<NF?pop(a[I.get(v)]):0,k=a.join(',');T.set(k,{a,cost,picks:[]});}
  gen(0);
  for(let u of children[v]){let C=bags[u],J=new Map(C.map((a,i)=>[a,i])),common=C.filter(a=>I.has(a)),cf=common.filter(a=>a<NF),cw=common.filter(a=>a>=NF),forget=C.filter(a=>a>=NF&&!I.has(a)),U=new Map;
   for(let r of tables[u].values()){if(forget.some(a=>!r.a[J.get(a)]))continue;let fk=cf.map(a=>r.a[J.get(a)]).join(','),w=cw.map(a=>r.a[J.get(a)]).join(',');if(!U.has(fk))U.set(fk,new Map);let m=U.get(fk),old=m.get(w);if(!old||r.cost<old.cost)m.set(w,r);}
   let V=new Map;for(let r of T.values()){let fk=cf.map(a=>r.a[I.get(a)]).join(',');for(let q of (U.get(fk)||new Map).values()){stats.bagCombines++;let a=r.a.slice();for(let w of cw)a[I.get(w)]|=q.a[J.get(w)];let cost=r.cost+q.cost,k=a.join(','),prev=V.get(k);if(!prev||cost<prev.cost)V.set(k,{a,cost,picks:r.picks.concat([[u,q]])});}}T=V;
  }stats.bagRows+=T.size;tables[v]=T;
 }
 let chosen=Array(NF),best=0;function unpack(v,row){let B=bags[v];for(let i=0;i<B.length;i++)if(B[i]<NF){let f=B[i];if(chosen[f]!==undefined)assert.equal(chosen[f],row.a[i]);chosen[f]=row.a[i];}for(let [u,r]of row.picks)unpack(u,r);}
 for(let v of roots){let B=bags[v],I=new Map(B.map((a,i)=>[a,i])),bestRow=null;for(let r of tables[v].values())if(B.every(a=>a<NF||r.a[I.get(a)])&&(!bestRow||r.cost<bestRow.cost))bestRow=r;if(!bestRow)return null;best+=bestRow.cost;unpack(v,bestRow);}
 assert.equal(chosen.reduce((n,m)=>n+pop(m),0),best);
 let assigned=Array(H.length).fill(-1);for(let i=0;i<NF;i++)for(let e of single[i])assigned[e]=i;
 for(let [k,fn]of detail){let [a,b]=k.split(',').map(Number),D=fn(chosen[a],chosen[b],true);assert(D);for(let[e,f]of D)assigned[e]=f;}
 for(let i of high){let f=[...ok[i]].find(f=>cover(i,chosen[f]));assert(f!==undefined);assigned[i]=f;}
 let D=F.map(()=>[]),Copies=F.map((_,i)=>Q.filter((v,j)=>chosen[i]>>j&1));for(let i=0;i<H.length;i++){let f=assigned[i];assert(ok[i].has(f)&&cover(i,chosen[f]));D[f].push(H[i]);}for(let i=0;i<NF;i++)assert(D[i].every((e,j)=>D[i].slice(0,j).every(a=>!crossF(e,a,i))));
 return{price:best,D,Copies};
}
function oracle(M,H,perm){let I=H.map((_,i)=>i).sort((a,b)=>M.opts.get(key(...H[a])).length-M.opts.get(key(...H[b])).length),D=M.F.map(()=>[]),best=Infinity,lb=minCover(H.filter(e=>!perm.has(key(...e))));
 function rec(i){stats.oracleNodes++;if(best===lb)return;if(i===I.length){stats.oracleLeaves++;best=Math.min(best,D.reduce((z,L)=>z+minCover(L.filter(e=>!perm.has(key(...e)))),0));return;}let e=H[I[i]];for(let f of M.opts.get(key(...e)))if(D[f].every(d=>!M.crossF(e,d,f))){D[f].push(e);rec(i+1);D[f].pop();}}
 rec(0);return best===Infinity?null:best;}
function localBuild(olds,E,chosen,perm){
 let n=olds.length,H=E.map(e=>e.map(v=>olds.indexOf(v))),K=chosen.map(v=>olds.indexOf(v));assert(E.every(e=>perm.has(key(...e))||e.some(v=>chosen.includes(v))));
 const t=K.length,copy=new Map(K.map((a,k)=>[a,2*n+2*k])),lit=a=>copy.has(a)?copy.get(a):2*a,W=H.map(e=>e.map(lit));
 for(let a of K)W.push([2*a,copy.get(a)^1]);let R=Array.from({length:n},()=>[]);for(let[a,b]of H){R[a].push(b);R[b].push(a);}for(let a=0;a<n;a++)R[a].sort((b,c)=>(b-a+n)%n-(c-a+n)%n);
 let rot=Array.from({length:n+2*t},()=>[]);for(let a=0;a<n;a++){let L=R[a].map(b=>phys(n,lit(b)));if(copy.has(a)){let b=phys(n,copy.get(a));rot[a]=[b+1];rot[b]=[b+1,...L];rot[b+1]=[a,b];}else rot[a]=L;}
 assert(seteq(project(n,t,W).E,Eset(H)));sphere(n,t,W,rot);return{t,rot,W,H,olds};
}
function physical(M,H,B,perm){
 let {F,n,actual}=M,oldN=n,mid=new Map,F2=actual.map(f=>{let out=[];for(let i=0;i<f.length;i++){let a=f[i],b=f[(i+1)%f.length],k=key(a,b);if(!mid.has(k))mid.set(k,oldN++);out.push(a,mid.get(k));}return out;});
 let edgeSet=new Set,arcs=new Set,adj=Array.from({length:oldN},()=>[]),P=adj.map(()=>new Map());
 for(let F of F2)for(let i=0;i<F.length;i++){let a=F[i],v=F[(i+1)%F.length],q=F[(i+2)%F.length];assert(!arcs.has(a+','+v));arcs.add(a+','+v);if(!edgeSet.has(key(a,v))){edgeSet.add(key(a,v));adj[a].push(v);adj[v].push(a);}assert(!P[v].has(q));P[v].set(q,a);}
 assert.equal(arcs.size,2*edgeSet.size);assert.equal(oldN-edgeSet.size+F2.length,2);
 let target=new Set(edgeSet);for(let e of H){assert(!target.has(key(...e)));target.add(key(...e));}
 let R=adj.map((L,i)=>{let Q=[L[0]],u=L[0];while(true){let v=P[i].get(u);assert(v!==undefined);if(v===Q[0])break;Q.push(v);u=v;}assert(Q.length===L.length&&new Set(Q).size===L.length);return Q;});
 const W2=[...edgeSet].map(e=>e.split(',').map(x=>2*Number(x))),allE=new Set(edgeSet),nb=e=>{assert(!allE.has(key(...e)));allE.add(key(...e));};
 function insert(old,F,fan){let j=F.indexOf(old),prev=F[(j+F.length-1)%F.length],next=F[(j+1)%F.length],rr=R[old],k=rr.indexOf(next);assert(rr[(k+1)%rr.length]===prev);rr.splice(k+1,0,...fan);}
 let total=0;
 for(let i=0;i<F.length;i++){if(F[i].length<2){assert(!B.D[i].length&&!B.Copies[i].length);continue;}let L={...localBuild(F[i],B.D[i],B.Copies[i],perm),F:F2[i]},q=oldN+2*total,nn=L.olds.length,map=a=>a<nn?L.olds[a]:q+a-nn,lit=a=>a<2*nn?2*L.olds[a>>1]:q+oldN+a-2*nn;
  for(let j=0;j<L.t;j++)nb([q+2*j,q+2*j+1]);for(let[a,b]of L.W){let h=x=>x<2*nn?L.olds[x>>1]:q+x-2*nn;nb([h(a),h(b)]);W2.push([lit(a),lit(b)]);}
  for(let a=0;a<nn;a++)insert(L.olds[a],L.F,L.rot[a].map(map));for(let a=nn;a<nn+2*L.t;a++)R.push(L.rot[a].map(map));total+=L.t;
 }
 for(let i=0;i<oldN;i++){let q=R.length;nb([i,q]);R[i].push(q);R.push([i]);}
 let darts=new Set,Fc=0,sum=0;for(let a=0;a<R.length;a++){assert.equal(new Set(R[a]).size,R[a].length);sum+=R[a].length;for(let b of R[a])assert(allE.has(key(a,b))&&R[b].includes(a));}assert.equal(sum,2*allE.size);
 for(let a=0;a<R.length;a++)for(let b of R[a]){if(darts.has(a+','+b))continue;let u=a,v=b;Fc++;do{assert(!darts.has(u+','+v));darts.add(u+','+v);let L=R[v],i=L.indexOf(u);[u,v]=[v,L[(i+L.length-1)%L.length]];}while(u!==a||v!==b);}
 assert.equal(R.length-allE.size+Fc,2);assert.equal(darts.size,sum);assert(seteq(project(oldN,total,W2).E,target));assert.equal(total,B.price);stats.physical++;stats.paid+=total;stats.oldPairs+=oldN*(oldN-1)/2;stats.physicalEdges+=allE.size;stats.physicalDarts+=sum;stats.direct+=B.D.reduce((z,L,i)=>z+L.filter(e=>e.every(a=>!B.Copies[i].includes(a))).length,0);return total;
}

for(let z=0;z<180;z++){let{F,n}=scaffold(z);if(z%3===0)({F,n}=pendant(F,n,3+z%4));let M=modelFace(F,n),V=Array.from({length:n},(_,i)=>i).filter(i=>!M.inactive.has(i));
 for(let j=0;j<12;j++){let K=new Set(sh(V.slice()).slice(0,1+rn(3))),U=[];for(let a of K)for(let b of V)if(a!==b&&(!K.has(b)||a<b)&&(j%5===0||M.opts.get(key(a,b)).length))U.push([a,b]);sh(U);let H=[];for(let e of U){if(!rn(3)||!no4(H.concat([e]),n))continue;H.push(e);if(H.length>=3+rn(6))break;}let perm=new Set(H.filter(e=>j%4===1||j%4>=2&&rn(2)).map(e=>key(...e)));stats.stocks++;stats.permissionsMixed+=+(perm.size>0&&perm.size<H.length);
 let es=Eset(H),tri=0;for(let a of V)for(let b of V)if(b>a)for(let c of V)if(c>b&&es.has(key(a,b))&&es.has(key(a,c))&&es.has(key(b,c)))tri++;stats.triangles+=tri;let col=new Map,bip=true,adj0=new Map(V.map(v=>[v,[]]));for(let[a,b]of H){adj0.get(a).push(b);adj0.get(b).push(a);}for(let a of V)if(!col.has(a)){col.set(a,0);let Q=[a];for(let u of Q)for(let v of adj0.get(u))if(!col.has(v)){col.set(v,1-col.get(u));Q.push(v);}else if(col.get(u)===col.get(v))bip=false;}stats.nonbip+=+!bip;
 let x=solve(M,H,K,perm),y=oracle(M,H,perm);assert.equal(x?.price??null,y,JSON.stringify({F,n,H,K:[...K],perm:[...perm],x,y}));if(x){stats.feasible++;physical(M,H,x,perm);}else stats.infeasible++;
 }}

function grid(q){let f=[],v=(i,j)=>i*q+j;for(let i=0;i<q-1;i++)for(let j=0;j<q-1;j++){let a=v(i,j),b=v(i,j+1),c=v(i+1,j+1),d=v(i+1,j);f.push([a,b,c],[a,c,d]);}let O=[];for(let j=0;j<q;j++)O.push(v(0,j));for(let i=1;i<q;i++)O.push(v(i,q-1));for(let j=q-2;j>=0;j--)O.push(v(q-1,j));for(let i=q-2;i>0;i--)O.push(v(i,0));f.push(O.reverse());return{F:f,n:q*q};}
stats.gridStocks=0;stats.gridMaxWidth=0;for(let q=3;q<=5;q++){let {F,n}=grid(q),M=modelFace(F,n),U=new Map;for(let f of F)for(let i=0;i<f.length;i++){let a=f[i],b=f[(i+1)%f.length];U.set(key(a,b),[a,b]);}
 for(let z=0;z<40;z++){let H=[],ds=Array.from({length:n},(_,i)=>i);function find(i){while(ds[i]!==i)i=ds[i];return i;}for(let [a,b]of sh([...U.values()])){let x=find(a),y=find(b);if(x===y)continue;ds[x]=y;H.push([a,b]);}
 assert.equal(H.length,n-1);let col=Array(n).fill(-1),adj=Array.from({length:n},()=>[]);for(let[a,b]of H){adj[a].push(b);adj[b].push(a);}col[0]=0;let Q=[0];for(let a of Q)for(let b of adj[a])if(col[b]<0){col[b]=1-col[a];Q.push(b);}let K=new Set(col.map((a,i)=>a===z%2?i:-1).filter(i=>i>=0));let perm=new Set(H.filter(e=>z%3&&rn(2)).map(e=>key(...e)));stats.stocks++;stats.gridStocks++;
 let x=solve(M,H,K,perm);assert(x); // original edges are directly embeddable along either adjacent old face.
 if(q===3){let y=oracle(M,H,perm);assert.equal(x.price,y);}
 stats.feasible++;physical(M,H,x,perm);stats.gridMaxWidth=Math.max(stats.gridMaxWidth,stats.maxWidth);
 }}

function brick(h,w){let n=h*w,G=Array.from({length:n},()=>[]),xy=a=>[a%w,Math.floor(a/w)],add=(a,b)=>{G[a].push(b);G[b].push(a);};for(let i=0;i<h;i++)for(let j=0;j<w;j++){let a=i*w+j;if(j+1<w)add(a,a+1);if(i+1<h&&(i+j)%2===0)add(a,a+w);}
 G.forEach((L,a)=>{let [x,y]=xy(a);L.sort((u,v)=>{let [p,q]=xy(u),[r,s]=xy(v);return Math.atan2(q-y,p-x)-Math.atan2(s-y,r-x);});});let F=[],darts=new Set;for(let a=0;a<n;a++)for(let b of G[a])if(!darts.has(a+','+b)){let f=[],u=a,v=b;do{assert(!darts.has(u+','+v));darts.add(u+','+v);f.push(u);let L=G[v],i=L.indexOf(u);[u,v]=[v,L[(i+L.length-1)%L.length]];}while(u!==a||v!==b);F.push(f);}assert.equal(F.length+n-darts.size/2,2);return{F,n,G};}
stats.brickStocks=0;stats.brickMaxWidth=0;for(let [h,w]of [[4,5],[4,6],[5,5]]){let{F,n,G}=brick(h,w),M=modelFace(F,n),H=[];for(let a=0;a<n;a++)for(let b of G[a])if(a<b&&!M.inactive.has(a)&&!M.inactive.has(b))H.push([a,b]);assert(no4(H,n));let K=new Set(Array.from({length:n},(_,i)=>i).filter(i=>!M.inactive.has(i)&&((i%w+Math.floor(i/w))%2===0)));
 for(let z=0;z<12;z++){let forbid=new Set(sh(H.slice()).slice(0,4+z%2).map(e=>key(...e))),perm=new Set(H.filter(e=>!forbid.has(key(...e))).map(e=>key(...e)));stats.stocks++;stats.brickStocks++;let x=solve(M,H,K,perm);assert(x);if(z===0&&h===4&&w===5)assert.equal(x.price,oracle(M,H,perm));stats.feasible++;physical(M,H,x,perm);stats.brickMaxWidth=Math.max(stats.brickMaxWidth,stats.maxWidth);}
}
console.log(JSON.stringify(stats));