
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

let counts={scaffolds:0,faces:0,vertices:0,pairChecks:0,highOptionPairs:0,optionHist:{},crossingPairs:0,flexCross:0,forcedHighCross:0,stocks:0,c4Rejected:0,feasible:0,infeasible:0,withHigh:0,forcedHighBlocked:0,physical:0,paid:0,oldPairs:0,physicalEdges:0,faceDarts:0,treeSharp:0};
function modelFace(F,n){let actual=F,inactive=new Set;for(let f of F){let seen=new Set;for(let a of f){if(seen.has(a))inactive.add(a);seen.add(a);}}F=F.map(f=>f.filter(a=>!inactive.has(a)));let opts=new Map,idx=F.map(f=>new Map(f.map((x,i)=>[x,i])));for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)opts.set(key(i,j),F.map((f,k)=>idx[k].has(i)&&idx[k].has(j)?k:-1).filter(k=>k>=0));let crossF=(e,f,k)=>cross(e.map(x=>idx[k].get(x)),f.map(x=>idx[k].get(x)));
 return{F,n,opts,crossF,actual,inactive};}
function verifyTopology(M){let{F,n,opts,crossF}=M,E=[];for(let a=0;a<n;a++)for(let b=a+1;b<n;b++){let L=opts.get(key(a,b));if(!L.length)continue;counts.optionHist[L.length]=(counts.optionHist[L.length]||0)+1;counts.highOptionPairs+=L.length>=3;E.push([a,b]);}
 for(let i=0;i<E.length;i++)for(let j=0;j<i;j++){let e=E[i],f=E[j],I=opts.get(key(...e)),J=opts.get(key(...f));counts.pairChecks++;for(let k of I)if(J.includes(k)&&crossF(e,f,k)){counts.crossingPairs++;if(I.length>1&&J.length>1){counts.flexCross++;assert.deepEqual(I,J);assert.equal(I.length,2);assert(I.every(k=>crossF(e,f,k)));}if(I.length>=3||J.length>=3){counts.forcedHighCross++;assert(Math.min(I.length,J.length)===1);}}}}
function solveFace(M,E){let{F,opts,crossF}=M,N=E.length,L=E.map(e=>opts.get(key(...e))),ok=L.map(a=>new Set(a));if(L.some(a=>!a.length))return null;
 let G=E.map(()=>[]);for(let i=0;i<N;i++)for(let j=0;j<i;j++)for(let k of L[i])if(L[j].includes(k)&&crossF(E[i],E[j],k)){
  if(L[i].length===1&&L[j].length===1)return null;if(L[i].length===1){ok[j].delete(k);continue;}if(L[j].length===1){ok[i].delete(k);continue;}
  assert(L[i].length===2&&L[j].length===2&&eq(L[i],L[j]));if(!G[i].includes(j)){G[i].push(j);G[j].push(i);}
 }
 if(L.some((a,i)=>a.length>=3&&ok[i].size<a.length))counts.forcedHighBlocked++;
 if(ok.some(a=>!a.size))return null;
 let D=F.map(()=>[]),seen=E.map(()=>-1);for(let i=0;i<N;i++)if(seen[i]===-1){if(L[i].length!==2){D[[...ok[i]][0]].push(E[i]);seen[i]=0;continue;}
   seen[i]=0;let Q=[i];for(let u of Q)for(let v of G[u]){if(seen[v]===-1){seen[v]=seen[u]^1;Q.push(v);}else if(seen[v]===seen[u])return null;}
   let f=[0,1].find(b=>Q.every(u=>ok[u].has(L[u][seen[u]^b])));if(f===undefined)return null;for(let u of Q)D[L[u][seen[u]^f]].push(E[u]);
 }
 return D;}
function bruteFace(M,E){let {F,opts,crossF}=M,D=F.map(()=>[]),L=E.map(e=>opts.get(key(...e)));if(L.some(a=>!a.length))return null;let I=E.map((_,i)=>i).sort((a,b)=>L[a].length-L[b].length);
 function rec(k){if(k===I.length)return true;let i=I[k],e=E[i];for(let f of L[i])if(!D[f].some(a=>crossF(e,a,f))){D[f].push(e);if(rec(k+1))return true;D[f].pop();}return false;}
 return rec(0)?D:null;}
function scaffold(z){let n=4+rn(4),F=[Array.from({length:n},(_,i)=>i),Array.from({length:n},(_,i)=>n-i-1)];let qa=null;
 for(let k=0;k<4+z%9;k++){let f=rn(F.length),G=F[f];let a=rn(G.length),b=rn(G.length-1);if(b>=a)b++;if(a>b)[a,b]=[b,a];if(k>=1&&k%3!==0&&qa){let R=F.map((f,i)=>qa.every(a=>f.includes(a))?i:-1).filter(i=>i>=0);if(R.length){f=R[rn(R.length)];G=F[f];[a,b]=qa.map(x=>G.indexOf(x)).sort((a,b)=>a-b);}}qa=[G[a],G[b]];let U=Array.from({length:1+rn(3)},()=>n++);F.splice(f,1,G.slice(a,b+1).concat(U.slice().reverse()),G.slice(b).concat(G.slice(0,a+1),U));}
 return{F,n};}
function physical(M,A,H,D){
 let {F,n,actual}=M,oldN=n,mid=new Map,F2=actual.map(f=>{let out=[];for(let i=0;i<f.length;i++){let a=f[i],b=f[(i+1)%f.length],k=key(a,b);if(!mid.has(k))mid.set(k,oldN++);out.push(a,mid.get(k));}return out;});
 let edgeSet=new Set,arcs=new Set,adj=Array.from({length:oldN},()=>[]),P=adj.map(()=>new Map());
 for(let F of F2)for(let i=0;i<F.length;i++){let a=F[i],v=F[(i+1)%F.length],q=F[(i+2)%F.length];assert(!arcs.has(a+','+v));arcs.add(a+','+v);if(!edgeSet.has(key(a,v))){edgeSet.add(key(a,v));adj[a].push(v);adj[v].push(a);}assert(!P[v].has(q));P[v].set(q,a);}
 assert.equal(arcs.size,2*edgeSet.size);assert.equal(oldN-edgeSet.size+F2.length,2);
 let target=new Set(edgeSet);for(let e of H){assert(!target.has(key(...e)));target.add(key(...e));}
 let R=adj.map((L,i)=>{let Q=[L[0]],u=L[0];while(true){let v=P[i].get(u);assert(v!==undefined);if(v===Q[0])break;Q.push(v);u=v;}assert(Q.length===L.length&&new Set(Q).size===L.length);return Q;});
 const W2=[...edgeSet].map(e=>e.split(',').map(x=>2*Number(x))),allE=new Set(edgeSet),nb=e=>{assert(!allE.has(key(...e)));allE.add(key(...e));};
 function insert(old,F,fan){let j=F.indexOf(old),prev=F[(j+F.length-1)%F.length],next=F[(j+1)%F.length],rr=R[old],k=rr.indexOf(next);assert(rr[(k+1)%rr.length]===prev);rr.splice(k+1,0,...fan);}
 let total=0;
 for(let i=0;i<F.length;i++){if(F[i].length<2){assert(!D[i].length);continue;}let B={...makeLocal(F[i],D[i],A),F:F2[i]},q=oldN+2*total,nn=B.olds.length,map=a=>a<nn?B.olds[a]:q+a-nn,lit=a=>a<2*nn?2*B.olds[a>>1]:q+oldN+a-2*nn;
  for(let j=0;j<B.t;j++)nb([q+2*j,q+2*j+1]);for(let[a,b]of B.W){let h=x=>x<2*nn?B.olds[x>>1]:q+x-2*nn;nb([h(a),h(b)]);W2.push([lit(a),lit(b)]);}
  for(let a=0;a<nn;a++)insert(B.olds[a],B.F,B.rot[a].map(map));for(let a=nn;a<nn+2*B.t;a++)R.push(B.rot[a].map(map));total+=B.t;
 }
 for(let i=0;i<oldN;i++){let q=R.length;nb([i,q]);R[i].push(q);R.push([i]);}
 let darts=new Set,Fc=0,sum=0;for(let a=0;a<R.length;a++){assert.equal(new Set(R[a]).size,R[a].length);sum+=R[a].length;for(let b of R[a])assert(allE.has(key(a,b))&&R[b].includes(a));}assert.equal(sum,2*allE.size);
 for(let a=0;a<R.length;a++)for(let b of R[a]){if(darts.has(a+','+b))continue;let u=a,v=b;Fc++;do{assert(!darts.has(u+','+v));darts.add(u+','+v);let L=R[v],i=L.indexOf(u);[u,v]=[v,L[(i+L.length-1)%L.length]];}while(u!==a||v!==b);}
 assert.equal(R.length-allE.size+Fc,2);assert.equal(darts.size,sum);assert(seteq(project(oldN,total,W2).E,target));counts.physical++;counts.paid+=total;counts.oldPairs+=oldN*(oldN-1)/2;counts.physicalEdges+=allE.size;counts.faceDarts+=sum;return total;
}
function pendant(F,n,z){for(let j=0;j<z;j++){let i=rn(F.length),f=F[i],k=rn(f.length),a=f[k],q=Array.from({length:1+rn(3)},()=>n++);if(j%2&&q.length>=2){F[i]=f.slice(0,k+1).concat(q,[a],f.slice(k+1));F.push([a,...q.slice().reverse()]);}else F[i]=f.slice(0,k+1).concat(q,q.slice(0,-1).reverse(),[a],f.slice(k+1));}return {F,n};}
counts.non2conn=0;counts.inactive=0;counts.non2connStocks=0;counts.non2connPhysical=0;for(let z=0;z<480;z++){let {F,n}=scaffold(z);if(z>=360){({F,n}=pendant(F,n,3+z%6));counts.non2conn++;}let M=modelFace(F,n);counts.inactive+=M.inactive.size;counts.scaffolds++;counts.faces+=F.length;counts.vertices+=n;verifyTopology(M);
 for(let j=0;j<30;j++){let A=Array.from({length:n},()=>rn(2)),U=[];for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)if(!M.inactive.has(a)&&!M.inactive.has(b)&&A[a]!==A[b]&&(j%4===0||M.opts.get(key(a,b)).length))U.push([a,b]);sh(U);let E=[];for(let e of U){if(rn(4)===0){if(c4(E.concat([e]),A)){counts.c4Rejected++;continue;}E.push(e);if(E.length>=2+rn(15))break;}}
 counts.stocks++;counts.non2connStocks+=+(z>=360);if(E.some(e=>M.opts.get(key(...e)).length>=3))counts.withHigh++;
 let x=solveFace(M,E),y=bruteFace(M,E);assert.equal(!!x,!!y,JSON.stringify({F,A,E,x,y}));if(x){counts.feasible++;for(let [i,f]of x.entries()){assert(f.every(e=>M.opts.get(key(...e)).includes(i)));assert(f.every((e,j)=>f.slice(0,j).every(d=>!M.crossF(e,d,i))));}physical(M,A,E,x);counts.non2connPhysical+=+(z>=360);}else counts.infeasible++;
 }}
// Sharp tree proof control. Use per-face constructive minimums by matching, not exponential cover on long rim.
// Every member is checked using the complete actual physical graph.
let template=[[4,8],[2,4],[2,5],[0,6],[0,8],[1,5],[5,7],[0,3]],sharp=[];
for(let k=1;k<=30;k++){let n=9*k,F=[Array.from({length:n},(_,i)=>i),Array.from({length:n},(_,i)=>n-i-1)],A=Array.from({length:n},(_,i)=>[0,4,5].includes(i%9)?0:1),E=[],D=[[],[]];let colors=[0,1,1,1,0,1,0,0];for(let i=0;i<k;i++){for(let j=0;j<template.length;j++){let e=template[j].map(v=>v+9*i);E.push(e);D[colors[j]].push(e);}if(i){let e=[9*i-1,9*i];E.push(e);D[0].push(e);}}
 let M=modelFace(F,n);assert.equal(E.length,n-1);assert(!c4(E,A));assert.equal(vc(E,A),3*k);assert.equal(vc(D[0],A),3*k);assert.equal(vc(D[1],A),3*k);
 for(let i=0;i<2;i++)assert(D[i].every((e,j)=>D[i].slice(0,j).every(f=>!M.crossF(e,f,i))));
 assert.equal(physical(M,A,E,D),6*k);counts.treeSharp++;sharp.push({k,n,price:6*k,cover:3*k});}

let factor=[];
{let M=modelFace([[0,1,2,1]],3),A=[0,0,1],E=[[0,2]],D=solveFace(M,E);assert.equal(physical(M,A,E,D),1);factor.push({d:1,cover:1,price:1});}
factor.push({d:2,cover:3,price:6});
for(let d=3;d<=40;d++){let n=2*d+1,F=[],outer=[];for(let i=0;i<d;i++){let a=i+1,b=(i+1)%d+1,y=d+1+i;F.push([0,a,y,b]);outer.push(a,y);}F.push(outer.slice().reverse());let M=modelFace(F,n),A=Array.from({length:n},(_,i)=>i>d?1:0),E=A.map((v,i)=>v?[0,i]:null).filter(Boolean);
 assert(E.every(e=>M.opts.get(key(...e)).length===1));assert.equal(new Set(E.map(e=>M.opts.get(key(...e))[0])).size,d);let D=solveFace(M,E);assert.equal(vc(E,A),1);assert.equal(physical(M,A,E,D),d);factor.push({d,cover:1,price:d});
}
console.log(JSON.stringify({counts,ps,sharp,factor}));
