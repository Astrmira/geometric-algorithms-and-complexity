
'use strict';const assert=require('node:assert/strict');
function perm(n,cb){let A=Array.from({length:n},(_,i)=>i);function rec(i){if(i===n)return cb(A.slice());for(let j=i;j<n;j++){[A[i],A[j]]=[A[j],A[i]];if(rec(i+1))return true;[A[i],A[j]]=[A[j],A[i]];}return false;}return rec(0);}
function regionRoutes(r,P,mask,f){
 const N=4*r,side=Array.from({length:N},()=>null),V=[];
 for(let i=0;i<r;i++)if(+(!!(mask>>i&1))===f){let a=4*i+1,b=4*P[i]+3;side[a]=[b,i,0];side[b]=[a,i,1];V.push(i);}
 const R=Array.from({length:N},(_,i)=>[(i+1)%N,...(side[i]?[side[i][0]]:[]),(i+N-1)%N]),seen=new Set,faces=[],rootRegion=new Map,ports=new Map,vec=Array.from({length:r},()=>[]);
 for(let u=0;u<N;u++)for(let v of R[u])if(!seen.has(u+','+v)){
  let F=[],a=u,b=v;do{seen.add(a+','+b);F.push([a,b]);let Q=R[b],j=Q.indexOf(a);[a,b]=[b,Q[(j+Q.length-1)%Q.length]];}while(a!==u||b!==v);
  if(F.every(([a,b])=>b===(a+N-1)%N))continue;
  let id=faces.length,L=[];for(let[a,b] of F){if(a%2===0)L.push('r'+a);if(side[a]?.[0]===b){let [v,i,x]=side[a];L.push('c'+i+'_'+x);vec[i][x]=id;}}
  for(let j=0;j<L.length;j++){let z=L[j];assert(!ports.has(z));ports.set(z,{id,j});if(z.startsWith('r'))rootRegion.set(+z.slice(1),id);}
  faces.push(L);
 }
 assert.equal(faces.length,V.length+1);assert.equal(rootRegion.size,2*r);
 const D=faces.map(()=>[]);for(let i of V){assert(vec[i].length===2&&vec[i][0]!==vec[i][1]);D[vec[i][0]].push([vec[i][1],i]);}
 const routes=[],edgeSet=new Map,edgeData=[];
 function add(u,v){let a=ports.get(u),b=ports.get(v);assert(a.id===b.id);let key=[u,v].sort().join('-');if(!edgeSet.has(key)){edgeSet.set(key,edgeData.length);edgeData.push({face:a.id,ends:[a.j,b.j],names:[u,v]});}return edgeSet.get(key);}
 for(let i=0;i<r;i++)for(let j=0;j<r;j++){
  let s=rootRegion.get(4*i),t=rootRegion.get(4*j+2);if(s===t){routes.push(null);continue;}
  const Q=[s],parent=new Map([[s,null]]);for(let u of Q)for(let [v,k] of D[u])if(!parent.has(v)){parent.set(v,[u,k]);Q.push(v);}
  if(!parent.has(t)){routes.push(null);continue;}let T=[],v=t;while(v!==s){let [u,k]=parent.get(v);T.push(k);v=u;}T.reverse();
  let L=[],last='r'+4*i;for(let k of T){L.push(add(last,'c'+k+'_0'));last='c'+k+'_1';}L.push(add(last,'r'+(4*j+2)));routes.push(L);
 }
 return{routes,edgeData,faces,V};
}

function satExact(r,X,missing,blocked,stats){
 const n=r*r,g=Array.from({length:2*n},()=>[]),rg=g.map(()=>[]),valid=X.map((D,f)=>D.routes.map((L,i)=>i!==missing&&!!(L&&!L.includes(blocked[f]))));
 function add(a,b){g[a].push(b);rg[b].push(a);}
 for(let i=0;i<n;i++)if(i!==missing){if(!valid[0][i])add(2*i,2*i+1);if(!valid[1][i])add(2*i+1,2*i);if(!valid[0][i]&&!valid[1][i]){stats.missingBoth++;return false;}}
 for(let f of[0,1]){
  const{routes,edgeData}=X[f],C=edgeData.map(()=>new Set);
  for(let i=0;i<edgeData.length;i++)for(let j=0;j<i;j++){
   let A=edgeData[i],B=edgeData[j];if(A.face!==B.face)continue;let[a,b]=A.ends,[c,d]=B.ends;if(a>b)[a,b]=[b,a];
   if(new Set([a,b,c,d]).size===4&&((a<c&&c<b)!==(a<d&&d<b))){C[i].add(j);C[j].add(i);}
  }
  for(let i=0;i<n;i++)if(valid[f][i])for(let j=0;j<i;j++)if(valid[f][j]&&routes[i].some(u=>routes[j].some(v=>C[u].has(v)))){let a=2*i+f,b=2*j+f;add(a,b^1);add(b,a^1);}
 }
 let seen=new Uint8Array(2*n),order=[];function dfs(a){seen[a]=1;for(let b of g[a])if(!seen[b])dfs(b);order.push(a);}for(let i=0;i<2*n;i++)if(!seen[i])dfs(i);
 const id=new Int32Array(2*n).fill(-1);let k=0;function dfs2(a){id[a]=k;for(let b of rg[a])if(id[b]<0)dfs2(b);}for(let a of order.reverse())if(id[a]<0){dfs2(a);k++;}
 let unsat=false;for(let i=0;i<n;i++)if(i!==missing&&id[2*i]===id[2*i+1]){unsat=true;break;}
 // Independent implication BFS test, not SCC condensation.
 let unsat2=false;for(let i=0;i<n&&!unsat2;i++)if(i!==missing){
  function reach(a,b){let Q=[a],S=new Uint8Array(2*n);S[a]=1;for(let u of Q){if(u===b)return true;for(let v of g[u])if(!S[v]){S[v]=1;Q.push(v);}}return false;}
  if(reach(2*i,2*i+1)&&reach(2*i+1,2*i))unsat2=true;
 }
 assert.equal(unsat,unsat2);stats.independentSATChecks++;if(unsat)stats.implicationUnsat++;else stats.sat++;
 return !unsat;
}
function run(r){
 let miss=Array.from({length:Math.ceil(r/2)-1},(_,i)=>i+1),stats={r,perms:0,bipartite:0,colorings:0,routeChecks:0,perMissing:Object.fromEntries(miss.map(j=>[j,{directedReject:0,directedPass:0,blockingChoices:0,missingBoth:0,independentSATChecks:0,implicationUnsat:0,sat:0}]))};
 const in2=(a,b,p)=>{let n=4*r,d=(p-a+n)%n;return d>0&&d<(b-a+n)%n;};
 perm(r,P=>{
  stats.perms++;let G=Array.from({length:r},()=>[]),A=Array(r).fill(0),B=A.slice();
  for(let i=0;i<r;i++){
   let a=4*i+1,b=4*P[i]+3;for(let x=0;x<r;x++){if(!in2(a,b,4*x))A[x]|=1<<i;if(!in2(a,b,4*x+2))B[x]|=1<<i;}
   for(let j=0;j<i;j++)if(in2(a,b,4*j+1)!==in2(a,b,4*P[j]+3)){G[i].push(j);G[j].push(i);}
  }
  let C=Array(r).fill(-1),comp=[];for(let i=0;i<r;i++)if(C[i]<0){let Q=[i];C[i]=0;for(let u of Q)for(let v of G[u]){if(C[v]<0){C[v]=C[u]^1;Q.push(v);}else if(C[v]===C[u])return false;}comp.push(Q);}stats.bipartite++;
  const correct=[],wrong=[];for(let a=0;a<r;a++)for(let b=0;b<r;b++){correct.push(A[a]&~B[b]);wrong.push(B[b]&~A[a]);}
  let F=0;for(let i=0;i<r;i++)if(C[i])F|=1<<i;
  let cm=comp.map(Q=>Q.reduce((m,i)=>m|1<<i,0));for(let z=0;z<1<<(cm.length-1);z++){let mask=F;for(let i=1;i<cm.length;i++)if(z>>(i-1)&1)mask^=cm[i];stats.colorings++;
   let X=[regionRoutes(r,P,mask,0),regionRoutes(r,P,mask,1)];
   for(let i=0;i<r*r;i++)for(let f of[0,1]){let s=f===1?mask:~mask;assert.equal(!!X[f].routes[i],!(wrong[i]&s)&&!!(correct[i]&s));stats.routeChecks++;}
   for(let j of miss){let S=stats.perMissing[j];if(X[0].routes.some((L,i)=>i!==j&&!L&&!X[1].routes[i])){S.directedReject++;continue;}S.directedPass++;
    for(let a of X[0].routes[j]||[-1])for(let b of X[1].routes[j]||[-1]){S.blockingChoices++;if(satExact(r,X,j,[a,b],S)){console.log('hit',r,P,mask,j,a,b);}}
   }
  }return false;
 });
 console.log(JSON.stringify(stats));
}
for(let r=4;r<=7;r++)run(r);
