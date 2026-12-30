
'use strict';const assert=require('node:assert/strict');
let seed=0x3ab6e5df;function rn(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)%n;}function sh(a){for(let i=a.length-1;i>0;i--){let j=rn(i+1);[a[i],a[j]]=[a[j],a[i]];}return a;}const key=(a,b)=>a<b?a+','+b:b+','+a;
function scaffold(z){let n=4+rn(4),F=[Array.from({length:n},(_,i)=>i),Array.from({length:n},(_,i)=>n-i-1)];let qa=null;
 for(let k=0;k<4+z%9;k++){let f=rn(F.length),G=F[f];let a=rn(G.length),b=rn(G.length-1);if(b>=a)b++;if(a>b)[a,b]=[b,a];if(k>=1&&k%3!==0&&qa){let R=F.map((f,i)=>qa.every(a=>f.includes(a))?i:-1).filter(i=>i>=0);if(R.length){f=R[rn(R.length)];G=F[f];[a,b]=qa.map(x=>G.indexOf(x)).sort((a,b)=>a-b);}}qa=[G[a],G[b]];let U=Array.from({length:1+rn(3)},()=>n++);F.splice(f,1,G.slice(a,b+1).concat(U.slice().reverse()),G.slice(b).concat(G.slice(0,a+1),U));}
 return{F,n};}
function pendant(F,n,z){for(let j=0;j<z;j++){let i=rn(F.length),f=F[i],k=rn(f.length),a=f[k],q=Array.from({length:1+rn(3)},()=>n++);if(j%2&&q.length>=2){F[i]=f.slice(0,k+1).concat(q,[a],f.slice(k+1));F.push([a,...q.slice().reverse()]);}else F[i]=f.slice(0,k+1).concat(q,q.slice(0,-1).reverse(),[a],f.slice(k+1));}return {F,n};}



const stats={stocks:0,faces:0,slots:0,wheels:0,baseVertices:0,baseEdges:0,baseFaceDarts:0,baseComponents:0,maxBaseRadius:0,maxB:0,maxBaseWidth:0,maxLocalHostWidth:0,maxBudgetHostWidth:0,localHostEdges:0,budgetHostEdges:0,bags:0,projectionChecks:0,globalProjected:0,faceProjected:0,crossfaceSelf:0,repeatKFaces:0,directCandidates:0};
function oldRot(F,n){let P=Array.from({length:n},()=>new Map),adj=P.map(()=>[]),E=new Set;for(let f of F)for(let i=0;i<f.length;i++){let a=f[i],v=f[(i+1)%f.length],b=f[(i+2)%f.length],k=key(a,v);if(!E.has(k)){E.add(k);adj[a].push(v);adj[v].push(a);}assert(!P[v].has(b));P[v].set(b,a);}return adj.map((L,v)=>{let a=L[0],Q=[a];while(true){let w=P[v].get(a);assert(w!==undefined);if(w===Q[0])break;Q.push(w);a=w;}assert.equal(Q.length,L.length);return Q;});}
function sphereComponents(R,E){let seenV=new Set,darts=new Set,sum=0,c=0,F=0,isolated=0;for(let a=0;a<R.length;a++){assert(new Set(R[a]).size===R[a].length);sum+=R[a].length;for(let b of R[a])assert(E.has(key(a,b))&&R[b].includes(a));if(!seenV.has(a)){c++;let Q=[a];seenV.add(a);for(let u of Q)for(let v of R[u])if(!seenV.has(v)){seenV.add(v);Q.push(v);}if(Q.length===1)isolated++;}}assert.equal(sum,2*E.size);for(let a=0;a<R.length;a++)for(let b of R[a])if(!darts.has(a+','+b)){let u=a,v=b;F++;do{assert(!darts.has(u+','+v));darts.add(u+','+v);let L=R[v],i=L.indexOf(u);[u,v]=[v,L[(i+L.length-1)%L.length]];}while(u!==a||v!==b);}assert.equal(R.length-E.size+F+isolated,2*c);stats.baseFaceDarts+=sum;return c;}
function decomposition(R){let n=R.length,G=R.map(L=>new Set(L)),remaining=new Set(Array.from({length:n},(_,i)=>i)),bags=[],order=[],pos=[],tree=R.map(()=>[]);while(remaining.size){let a=null,best=Infinity;for(let v of remaining){let L=[...G[v]],s=0;for(let i=0;i<L.length;i++)for(let j=0;j<i;j++)if(!G[L[i]].has(L[j]))s++;s=s*(n+1)+L.length;if(s<best){best=s;a=v;}}let L=[...G[a]];bags[a]=new Set([a,...L]);pos[a]=order.length;order.push(a);remaining.delete(a);for(let u of L){G[u].delete(a);for(let v of L)if(u!==v)G[u].add(v);}}let roots=[];for(let a of order){let L=[...bags[a]].filter(v=>v!==a).sort((a,b)=>pos[a]-pos[b]);if(L.length){let v=L[0];tree[a].push(v);tree[v].push(a);}else roots.push(a);}for(let i=1;i<roots.length;i++){let a=roots[0],b=roots[i];tree[a].push(b);tree[b].push(a);}return{bags,tree};}
function verify(bags,tree,edges,N){assert([...edges].every(e=>{let[a,b]=e.split(',').map(Number);return bags.some(B=>B.has(a)&&B.has(b));}));for(let v=0;v<N;v++){let L=bags.map((B,i)=>B.has(v)?i:-1).filter(i=>i>=0),S=new Set(L);assert(L.length);let Q=[L[0]],seen=new Set(Q);for(let a of Q)for(let b of tree[a])if(S.has(b)&&!seen.has(b)){seen.add(b);Q.push(b);}assert.equal(Q.length,L.length);}return Math.max(...bags.map(B=>B.size))-1;}
function project(n,t,E,ids){let N=n+2*t,G=Array.from({length:N},()=>[]),mate=x=>n+((x-n)^1);for(let[a,b]of E){if(b>=n)G[a].push(mate(b));if(a>=n)G[b].push(mate(a));}let roots=[...new Set(ids)],out=new Set;for(let a of roots){let Q=ids.map((v,i)=>v===a?i:-1).filter(i=>i>=0),S=new Set(Q);for(let u of Q)for(let v of G[u])if(!S.has(v)){S.add(v);Q.push(v);}for(let[x,y]of E){if(S.has(x)&&y<n)out.add(key(a,ids[y]));if(S.has(y)&&x<n)out.add(key(a,ids[x]));}}return out;}
for(let z=0;z<260;z++){
 let {F,n}=scaffold(z%4);if(z%2===0)({F,n}=pendant(F,n,2+z%3));let oldR=oldRot(F,n),K=new Set(sh(Array.from({length:n},(_,i)=>i)).slice(0,1+rn(3))),H=new Set;for(let a of K)for(let b=0;b<n;b++)if(a!==b&&F.some(f=>f.includes(a)&&f.includes(b))&&rn(3)>0)H.add(key(a,b));let D=new Set([...H].filter(e=>rn(2))),faces=F.filter(f=>f.some(v=>K.has(v)));
 let R=Array.from({length:n},()=>[]),E=new Set,ports=R.map(()=>[]),baseN=n,info=[];
 function edge(a,b){assert(!E.has(key(a,b)));E.add(key(a,b));}
 for(let f of faces){let slots=f.map(()=>baseN++),dummies=f.map(()=>baseN++),apex=baseN++,rim=[];for(let i=0;i<f.length;i++)rim.push(slots[i],dummies[i]);R[apex]=rim.slice();
  for(let i=0;i<f.length;i++){let a=slots[i],d=dummies[i],p=dummies[(i+f.length-1)%f.length],next=slots[(i+1)%f.length],v=f[i],q=f[(i+1)%f.length];R[a]=[d,apex,p,v];R[d]=[next,apex,a];edge(a,d);edge(d,next);edge(a,apex);edge(d,apex);edge(a,v);ports[v].push([oldR[v].indexOf(q),a]);}
  let ks=slots.filter((s,i)=>K.has(f[i]));stats.maxB=Math.max(stats.maxB,ks.length);stats.repeatKFaces+=+(ks.length>new Set(ks.map(a=>f[slots.indexOf(a)])).size);info.push({f,slots,dummies,apex,ks});stats.faces++;stats.slots+=slots.length;stats.wheels++;
 }
 for(let i=0;i<n;i++){ports[i].sort((a,b)=>a[0]-b[0]);assert(ports[i].every((v,j)=>!j||v[0]>ports[i][j-1][0]));R[i]=ports[i].map(x=>x[1]);}
 assert.equal(R.length,baseN);stats.baseVertices+=baseN;stats.baseEdges+=E.size;stats.baseComponents+=sphereComponents(R,E);
 let seen=new Set;for(let c of K)if(!seen.has(c)){let Q=[c],dist=new Map([[c,0]]);seen.add(c);for(let u of Q)for(let v of R[u])if(!dist.has(v)){dist.set(v,dist.get(u)+1);Q.push(v);seen.add(v);}assert(Math.max(...dist.values())<=9*K.size);stats.maxBaseRadius=Math.max(stats.maxBaseRadius,...dist.values());}for(let a=n;a<baseN;a++)assert(seen.has(a));
 let{bags,tree}=decomposition(R),width=verify(bags,tree,E,baseN);stats.bags+=bags.length;stats.maxBaseWidth=Math.max(stats.maxBaseWidth,width);
 // Local-pair host for optimization, with variable local capacities just to stress the graph decomposition extension.
 let localN=baseN,LE=new Set([...E,...H]),memo=new Map;
 for(let B of info){let t=1+rn(3),P=Array.from({length:2*t},()=>localN++);memo.set(B.apex,[...P,...B.ks]);
  for(let p of P){LE.add(key(p,B.apex));for(let a of B.slots)LE.add(key(p,a));for(let q of P)if(q!==p)LE.add(key(p,q));}
  for(let i=0;i<B.slots.length;i++)for(let j=0;j<i;j++)if(D.has(key(B.f[i],B.f[j]))){assert(K.has(B.f[i])||K.has(B.f[j]));LE.add(key(B.slots[i],B.slots[j]));stats.directCandidates++;}
 }
 let Lbags=bags.map(B=>{let X=new Set([...B,...K]);for(let a of B)if(memo.has(a))for(let v of memo.get(a))X.add(v);return X;});let w=verify(Lbags,tree,LE,localN);stats.localHostEdges+=LE.size;stats.maxLocalHostWidth=Math.max(stats.maxLocalHostWidth,w);
 // Global budget host with face-assignment edges.
 let t=1+rn(3),P=Array.from({length:2*t},(_,i)=>baseN+i),BE=new Set([...E,...H]);for(let p of P){for(let q of P)if(p!==q)BE.add(key(p,q));for(let B of info){BE.add(key(p,B.apex));for(let s of B.slots)BE.add(key(p,s));}}
 for(let B of info)for(let i=0;i<B.slots.length;i++)for(let j=0;j<i;j++)if(D.has(key(B.f[i],B.f[j])))BE.add(key(B.slots[i],B.slots[j]));
 let Bbags=bags.map(B=>{let X=new Set([...B,...K,...P]);for(let a of B){let q=info.find(f=>f.apex===a);if(q)for(let s of q.ks)X.add(s);}return X;});let wb=verify(Bbags,tree,BE,baseN+P.length);stats.budgetHostEdges+=BE.size;stats.maxBudgetHostWidth=Math.max(stats.maxBudgetHostWidth,wb);
 // Random independent local physical comparison sets: identity projection of their global union equals union of face-local projections.
 let ids=info.flatMap(f=>f.f),S=[],ns=ids.length,nt=0,off=0,localProj=new Set;
 for(let B of info){let N=B.f.length,t=1+rn(2),U=[];for(let a=0;a<N;a++)for(let b=N;b<N+2*t;b++)U.push([a,b]);for(let a=N;a<N+2*t;a++)for(let b=a+1;b<N+2*t;b++)if(((a-N)>>1)!==((b-N)>>1))U.push([a,b]);for(let a=0;a<N;a++)for(let b=a+1;b<N;b++)if(D.has(key(B.f[a],B.f[b])))U.push([a,b]);sh(U);let E=U.slice(0,2+rn(4)),projected=project(N,t,E,B.f);for(let e of projected)localProj.add(e);stats.faceProjected+=projected.size;
  for(let e of E)S.push(e.map(a=>a<N?off+a:ns+2*nt+a-N));off+=N;nt+=t;
 }
 let A=project(ns,nt,S,ids);assert.equal(A.size,localProj.size);assert([...A].every(e=>localProj.has(e)));stats.globalProjected+=A.size;stats.crossfaceSelf+=[...A].filter(e=>{let[a,b]=e.split(',');return a===b;}).length;stats.projectionChecks++;stats.stocks++;
}
console.log(JSON.stringify(stats));
