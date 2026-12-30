'use strict';const assert=require('assert/strict');
const K=(a,b)=>a<b?a+','+b:b+','+a, cross=(a,b,c,d)=>new Set([a,b,c,d]).size===4&&((a<c&&c<b)!==(a<d&&d<b));
const ori=(a,b,n)=>(b-a+n)%n;
function stock(n,E){
 const m=E.length,C=Array.from({length:m},()=>[]),X=new Map,roots=2*n;let last=roots;
 for(let i=0;i<m;i++)for(let j=i+1;j<m;j++)if(cross(...E[i],...E[j])){C[i].push(j);C[j].push(i);X.set(K(i,j),last++);}
 function start(i,j){
  const [a,b]=E[i],[c,d]=E[j],x=a===c||a===d?b:a;
  assert(x!==c&&x!==d);return c<x&&x<d?1:0;
 }
 function triple(L){
  let pos=L.map(v=>new Map(v.map((a,b)=>[a,b]))),checks=0;
  for(let i=0;i<m;i++)for(let j of C[i])if(i<j)for(let k=0;k<m;k++)if(k!==i&&k!==j){
   let a=start(i,k)^Number(pos[i].has(k)&&pos[i].get(k)<pos[i].get(j)),b=start(j,k)^Number(pos[j].has(k)&&pos[j].get(k)<pos[j].get(i));checks++;
   if(a!==b)return [false,checks];
  }
  return [true,checks];
 }
 function euler(L) {
  let R=Array.from({length:last},()=>[]),ports=Array.from({length:last},()=>[]),fan=Array.from({length:n},()=>[]);
  function route(i){return[E[i][0],...L[i].map(j=>X.get(K(i,j))),E[i][1]]}
  const S=L.map((_,i)=>route(i));let edges=2*n+S.reduce((s,a)=>s+a.length-1,0);
  for(let i=0;i<m;i++){let [a,b]=E[i],Q=S[i];fan[a].push([b,Q[1]]);fan[b].push([a,Q.at(-2)]);
   for(let k=1;k<Q.length-1;k++)ports[Q[k]].push([a,Q[k-1]],[b,Q[k+1]]);
  }
  for(let v=0;v<n;v++){R[n+v]=[(v+1)%n,v];R[v]=[n+v,...fan[v].sort((x,y)=>ori(v,x[0],n)-ori(v,y[0],n)).map(x=>x[1]),n+(v+n-1)%n];}
  for(let v=roots;v<last;v++){assert.equal(ports[v].length,4);R[v]=ports[v].sort((x,y)=>x[0]-y[0]).map(x=>x[1]);assert.equal(new Set(R[v]).size,4);}
  let seen=new Set,F=0;for(let a=0;a<last;a++)for(let b of R[a]){let u=a,v=b,key=u*last+v;if(seen.has(key))continue;F++;do{assert(!seen.has(u*last+v));seen.add(u*last+v);let A=R[v],p=A.indexOf(u);assert(p>=0);[u,v]=[v,A[(p+1)%A.length]];}while(u!==a||v!==b);}
  assert.equal(seen.size,2*edges);return last-edges+F===2;
 }
 function insert(L,T) {
  const Q=E.map((_,i)=>[]),frame=Array.from({length:n},(_,v)=>[v,n+v]).flat();let F=[frame],routeOwner=new Map;
  const facesAtEdge=(a,b)=>{let out=[];for(let f of F){let k=f.indexOf(a);if(k>=0&&(f[(k+1)%f.length]===b||f[(k+f.length-1)%f.length]===b))out.push(f);}return out;};
  function sideVector(h){
   let U=F.map(()=>0n),DS=new Map;
   for(let i=0;i<F.length;i++)for(let p=0;p<F[i].length;p++){let key=K(F[i][p],F[i][(p+1)%F[i].length]);if(!DS.has(key))DS.set(key,[]);DS.get(key).push(i);}
   let adj=F.map(()=>[]);for(let [key,A]of DS){assert(A.length===1||A.length===2);if(A.length===2){assert(routeOwner.has(key));let[a,b]=A,j=routeOwner.get(key);adj[a].push([b,j]);adj[b].push([a,j]);}}
   for(let j=0;j<h;j++){let a=E[j][0],bank=DS.get(K(a,n+a));assert.equal(bank.length,1);let s=bank.slice(),seen=new Set(s);
    for(let k=0;k<s.length;k++)for(let [v,jj]of adj[s[k]])if(jj!==j&&!seen.has(v)){seen.add(v);s.push(v);}
    for(let i of s)U[i]|=1n<<BigInt(j);assert(seen.size>0&&seen.size<F.length);T.dualVisits+=s.length;
   }
   let M=new Map(U.map((u,j)=>[u,F[j]]));assert.equal(M.size,F.length);T.faceChecks+=F.length;return M;
  }
  for(let h=0;h<m;h++){
    let M=sideVector(h),order=L[h].filter(j=>j<h),vertices=[E[h][0],...order.map(j=>X.get(K(h,j))),E[h][1]];
    let mask=0n;for(let j=0;j<h;j++)if(start(h,j))mask|=1n<<BigInt(j);
    let demandFaces=[M.get(mask)];for(let j of order){mask^=1n<<BigInt(j);demandFaces.push(M.get(mask));}assert(demandFaces.every(Boolean));assert.equal(new Set(demandFaces).size,demandFaces.length);
    for(let j of order){let x=X.get(K(h,j)),A=Q[j],t=L[j].filter(k=>k<h||k===h).indexOf(h),a=A[t],b=A[t+1];assert.equal(routeOwner.get(K(a,b)),j);
      let ff=facesAtEdge(a,b);assert.equal(ff.length,2);for(let f of ff){let i=f.indexOf(a),p=(i+1)%f.length;let k=f[p]===b?p:i;f.splice(k,0,x);assert.equal(new Set(f).size,f.length);}A.splice(t+1,0,x);routeOwner.delete(K(a,b));routeOwner.set(K(a,x),j);routeOwner.set(K(x,b),j);T.subdivisions++;
    }
    for(let p=0;p+1<vertices.length;p++){let a=vertices[p],b=vertices[p+1],f=demandFaces[p],i=f.indexOf(a),j=f.indexOf(b);assert(i>=0&&j>=0&&i!==j);let f1=[],f2=[];for(let k=i;;k=(k+1)%f.length){f1.push(f[k]);if(k===j)break;}for(let k=j;;k=(k+1)%f.length){f2.push(f[k]);if(k===i)break;}assert(f1.length>=3&&f2.length>=3);let at=F.indexOf(f);assert(at>=0);F.splice(at,1,f1,f2);let key=K(a,b);assert(!routeOwner.has(key));routeOwner.set(key,h);T.cuts++;}
    Q[h]=vertices;
  }
  let M=sideVector(m);assert.equal(M.size,1+m+X.size);assert.equal(F.length,M.size);for(let i=0;i<m;i++)assert.deepEqual(Q[i],[E[i][0],...L[i].map(j=>X.get(K(i,j))),E[i][1]]);
  const rot=Array.from({length:last},()=>[]),next=new Map;
  for(let f of F.concat([frame.slice().reverse()]))for(let i=0;i<f.length;i++){let a=f[(i+f.length-1)%f.length],b=f[i],c=f[(i+1)%f.length];assert(!next.has(a+','+b));next.set(a+','+b,c);}
  for(let [key,c]of next){let[a,b]=key.split(',').map(Number);rot[b].push(a);assert(next.has(c+','+b));}
  for(let b=0;b<last;b++){let A=rot[b],s=A[0],u=s,seen=new Set;do{assert(!seen.has(u));seen.add(u);u=next.get(u+','+b);}while(u!==s);assert.equal(seen.size,A.length);}
  // Every old rotation and every crossing rotation agrees with the marked-rim orientation.
  for(let b=0;b<n;b++){let A=rot[b],actual=[],a=n+b;do{actual.push(a);a=next.get(a+','+b);}while(a!==n+b);
   let expected=[n+b,...E.map((e,i)=>[e[0]===b?e[1]:e[1]===b?e[0]:-1,i]).filter(e=>e[0]>=0).sort((x,y)=>ori(b,x[0],n)-ori(b,y[0],n)).map(([a,i])=>E[i][0]===b?Q[i][1]:Q[i].at(-2)),n+(b+n-1)%n];assert.deepEqual([actual[0],...actual.slice(1).reverse()],expected);}
  for(let [key,v]of X){let [i,j]=key.split(',').map(Number),A=[i,j].flatMap(k=>{let a=Q[k].indexOf(v);return[[E[k][0],Q[k][a-1]],[E[k][1],Q[k][a+1]]];}).sort((p,q)=>p[0]-q[0]).map(x=>x[1]);let actual=[],a=A[0];do{actual.push(a);a=next.get(a+','+v);}while(a!==A[0]);assert.deepEqual([actual[0],...actual.slice(1).reverse()],A);}
  T.insert++;T.darts+=next.size;T.maxFaces=Math.max(T.maxFaces,F.length);
 }
 return{C,X,triple,euler,insert};
}
function perms(A){if(A.length<2)return[A.slice()];return A.flatMap((x,i)=>perms(A.filter((_,j)=>j!==i)).map(P=>[x,...P]));}
const T={graphs:0,skipped:0,orderLists:0,tripleChecks:0,yes:0,no:0,insert:0,cuts:0,subdivisions:0,dualVisits:0,faceChecks:0,darts:0,maxFaces:0,byN:{},random:0};
function test(S,L){let [v,c]=S.triple(L),u=S.euler(L);T.orderLists++;T.tripleChecks+=c;assert.equal(v,u);if(v){T.yes++;S.insert(L,T);}else T.no++;}
let fac=[1,1,2,6,24,120,720];for(let n=3;n<=6;n++){let E=[];for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)E.push([a,b]);let a=T.graphs,o=T.orderLists,y=T.yes;for(let s=0;s<1<<E.length;s++){let D=E.filter((_,i)=>s>>i&1),S=stock(n,D),p=S.C.reduce((x,Q)=>x*fac[Q.length],1);if(n===6&&p>128){T.skipped++;continue;}T.graphs++;let A=S.C.map(perms),L=Array(A.length);function dfs(i){if(i===A.length){test(S,L);return;}for(let P of A[i]){L[i]=P;dfs(i+1);}}dfs(0);}T.byN[n]={graphs:T.graphs-a,orderLists:T.orderLists-o,yes:T.yes-y};}
let seed=12097;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return(seed>>>7)%n;}
for(let n=6;n<=12;n++)for(let u=0;u<2000;u++){let E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(rnd(10)<1+u%9)E.push([i,j]);let S=stock(n,E),L=S.C.map(Q=>{let A=Q.slice();for(let i=0;i<A.length;i++){let j=i+rnd(A.length-i);[A[i],A[j]]=[A[j],A[i]];}return A;});test(S,L);T.random++;}
console.log(JSON.stringify(T));