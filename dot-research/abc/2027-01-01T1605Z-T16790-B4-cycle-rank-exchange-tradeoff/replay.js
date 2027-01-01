
"use strict";
function rng(seed){let x=seed>>>0;return n=>{x^=x<<13;x^=x>>>17;x^=x<<5;x>>>=0;return n===undefined?x/4294967296:Math.floor(x/4294967296*n)}}
function assert(x,m){if(!x)throw Error(m)}
function margins(A,n){let D=Array(n).fill(0);for(let e of A){assert(e.size===3,"row size");for(let v of e){assert(v>=0&&v<n,"range");D[v]++}}return D}
function sameArray(a,b){return a.length===b.length&&a.every((x,i)=>x===b[i])}
function eq(A,B){return A.length===B.length&&A.every((e,i)=>e.size===B[i].size&&[...e].every(v=>B[i].has(v)))}
function copy(A){return A.map(e=>new Set(e))}
function swap(A,r,s,x,y){assert(r!==s&&x!==y&&A[r].has(x)&&A[s].has(y)&&!A[r].has(y)&&!A[s].has(x),"illegal interchange");A[r].delete(x);A[s].delete(y);A[r].add(y);A[s].add(x)}
function transform(A0,B,n){let A=copy(A0),m=A.length,D=margins(A,n);assert(sameArray(D,margins(B,n)),"unequal margins");let t=A.reduce((s,e,i)=>s+[...e].filter(v=>!B[i].has(v)).length,0),swaps=0,cycles=0,maxCycle=0,hist={};
 const flip=(R,C)=>{let h=R.length;assert(h===C.length&&h>=2,"bad cycle");if(h===2){swap(A,R[0],R[1],C[0],C[1]);swaps++;return}
  let rr=[R[0],R[1]],cc=[C[0],C[1]],R2=[R[0],...R.slice(2)],C2=C.slice(1);
  if(A[R[0]].has(C[1])){flip(R2,C2);flip(rr,cc)}else{flip(rr,cc);flip(R2,C2)}
 };
 // Decompose signed difference into edge-disjoint simple directed cycles.
 let adj=Array.from({length:m+n},()=>new Set),indeg=new Int32Array(m+n);
 for(let r=0;r<m;r++){for(let v of A[r])if(!B[r].has(v)){adj[r].add(m+v);indeg[m+v]++}for(let v of B[r])if(!A[r].has(v)){adj[m+v].add(r);indeg[r]++}}
 let active=new Set;for(let i=0;i<adj.length;i++){assert(adj[i].size===indeg[i],"unbalanced difference");if(adj[i].size)active.add(i)}
 while(active.size){let start=active.values().next().value,seen=new Map,path=[],v=start;
  while(!seen.has(v)){assert(adj[v].size,"sink in balanced diff");seen.set(v,path.length);path.push(v);v=adj[v].values().next().value}
  let cyc=path.slice(seen.get(v));if(cyc[0]>=m)cyc.push(cyc.shift());let R=[],C=[];
  for(let i=0;i<cyc.length;i+=2){let r=cyc[i],c=cyc[i+1]-m,nr=cyc[(i+2)%cyc.length];assert(r<m&&c>=0&&A[r].has(c)&&!A[nr].has(c),"cycle orientation");R.push(r);C.push(c)}
  for(let i=0;i<cyc.length;i++){let u=cyc[i],w=cyc[(i+1)%cyc.length];assert(adj[u].delete(w),"cycle edge");if(!adj[u].size)active.delete(u)}
  flip(R,C);cycles++;maxCycle=Math.max(maxCycle,R.length);hist[R.length]=(hist[R.length]||0)+1
 }
 assert(eq(A,B),"transformation failed");assert(swaps===t-cycles&&sameArray(margins(A,n),D),"cost/margins");return{t,swaps,cycles,maxCycle,hist}}
function dsu(N){let p=Int32Array.from({length:N},(_,i)=>i),size=new Int32Array(N).fill(1),count=N;function find(x){while(p[x]!==x){p[x]=p[p[x]];x=p[x]}return x}return{find,join:(a,b)=>{a=find(a);b=find(b);if(a===b)return false;if(size[a]<size[b])[a,b]=[b,a];p[b]=a;size[a]+=size[b];count--;return true},count:()=>count}}
function plant(n,c,weighted,seed){let m=Math.round(c*n),R=rng(seed),L=Array.from({length:n},()=>+(R(25)<13)),A=[],w=[0,4225,325,3925];for(let t=0;t<m;){let i=R(n),j=R(n),k=R(n);if(i===j||i===k||j===k)continue;if(weighted&&R(4225)>=w[L[i]+L[j]+L[k]])continue;A.push(new Set([i,j,k]));t++}return A}
function forest(A,n,D,k){let m=A.length,N=n+m,U=dsu(N),E=[];for(let r=0;r<m;r++)for(let v of A[r])if(U.join(v,n+r))E.push([v,n+r]);let C=U.count(),deg=margins(A,n);assert(E.length===N-C,"forest edge count");
 let high=0,adj=Array.from({length:N},()=>[]);for(let [v,r]of E){if(deg[v]>D){high++;continue}adj[v].push(r);adj[r].push(v)}
 let parent=new Int32Array(N).fill(-2),order=[];for(let v=0;v<N;v++)if(parent[v]===-2){parent[v]=-1;let stack=[v];while(stack.length){let u=stack.pop();order.push(u);for(let w of adj[u])if(w!==parent[u]){assert(parent[w]===-2,"forest cycle");parent[w]=u;stack.push(w)}}}
 let size=new Int32Array(N).fill(1),cut=new Set;
 for(let i=N-1;i>=0;i--){let v=order[i];if(parent[v]<0)continue;if(size[v]>=k)cut.add(Math.min(v,parent[v])+":"+Math.max(v,parent[v]));else size[parent[v]]+=size[v]}
 let F=Array.from({length:m},()=>new Set),J=dsu(N);for(let [v,r]of E)if(deg[v]<=D&&!cut.has(v+":"+r)){F[r-n].add(v);J.join(v,r)}let count=F.reduce((s,x)=>s+x.size,0);assert(count===N-C-high-cut.size,"fragment count");assert(cut.size<=N/k,"too many cuts");
 let counts=new Map;for(let v=0;v<N;v++){let r=J.find(v);counts.set(r,(counts.get(r)||0)+1)}assert(Math.max(...counts.values())<=1+Math.max(D,3)*(k-1),"oversize");
 let tail=deg.reduce((s,x)=>s+(x>D?x:0),0);assert(high<=tail,"high-tail bound");return{F,E,C,high,cut:cut.size,count,deg,maxPiece:Math.max(...counts.values()),tail}}
function fullForest(A,n){let U=dsu(n+A.length),F=Array.from({length:A.length},()=>new Set),C;for(let r=0;r<A.length;r++)for(let v of A[r])if(U.join(v,n+r))F[r].add(v);return{F,C:U.count(),count:F.reduce((s,x)=>s+x.size,0)}}
function canonical(F,n,D){
 let N=n+F.length,adj=Array.from({length:N},()=>[]);for(let r=0;r<F.length;r++)for(let v of F[r]){adj[v].push(n+r);adj[n+r].push(v)}
 let seen=new Uint8Array(N),G=new Map;
 function rec(v,p){let L=adj[v].filter(w=>w!==p).map(w=>rec(w,v));L.sort((a,b)=>a.code<b.code?-1:a.code>b.code?1:a.v-b.v);return{v,code:(v<n?"V"+D[v]:"R")+"("+L.map(x=>x.code).join("")+")",child:L}}
 for(let a=0;a<N;a++)if(!seen[a]){let W=[a];seen[a]=1;for(let i=0;i<W.length;i++)for(let b of adj[W[i]])if(!seen[b]){seen[b]=1;W.push(b)}
  let deg=new Map(W.map(v=>[v,adj[v].length])),Q=W.filter(v=>deg.get(v)<=1),left=W.length;while(left>2){left-=Q.length;let R=[];for(let v of Q)for(let w of adj[v])if(deg.get(w)>1){deg.set(w,deg.get(w)-1);if(deg.get(w)===1)R.push(w)}Q=R}
  let L=Q.map(v=>rec(v,-1)).sort((a,b)=>a.code<b.code?-1:a.code>b.code?1:a.v-b.v);assert(L.length===1||L.length===2,"tree centers");let T=L[0],old=G.get(T.code)||[];old.push(T);G.set(T.code,old)
 }return G
}
function align(Fa,Fb,Da,Db,n){let a=canonical(Fa,n,Da),b=canonical(Fb,n,Db);assert(a.size===b.size,"type counts");let map=new Int32Array(n+Fa.length).fill(-1),used=new Set;function tie(x,y){assert(x.code===y.code&&x.child.length===y.child.length,"bad iso");assert(map[x.v]===-1&&!used.has(y.v)&&((x.v<n)===(y.v<n)),"not bijective");map[x.v]=y.v;used.add(y.v);for(let i=0;i<x.child.length;i++)tie(x.child[i],y.child[i])}
 for(let [key,L]of a){let M=b.get(key);assert(M&&M.length===L.length,"component mult");for(let i=0;i<L.length;i++)tie(L[i],M[i])}assert(used.size===map.length,"incomplete iso");return{map,types:a.size}}
function shuffle(n,R){let P=Array.from({length:n},(_,i)=>i);for(let i=n-1;i>0;i--){let j=R(i+1);[P[i],P[j]]=[P[j],P[i]]}return P}
function relabel(A,F,V,P){let m=A.length,B=Array(m),G=Array(m);for(let i=0;i<m;i++){B[P[i]]=new Set([...A[i]].map(v=>V[v]));G[P[i]]=new Set([...F[i]].map(v=>V[v]))}return{B,G}}
function randomCompletion(B,F,n,R,steps){let A=copy(B),m=A.length,used=0;for(let z=0;z<steps;z++){let r=R(m),s=R(m);if(r===s)continue;let x=[...A[r]][R(3)],y=[...A[s]][R(3)];if(F[r].has(x)||F[s].has(y)||x===y||A[r].has(y)||A[s].has(x))continue;swap(A,r,s,x,y);used++}return{A,used}}
function actual(n,c,w,seed,D,k){let R=rng(seed^0x3fa23ab),B=plant(n,c,w,seed),m=B.length,F=forest(B,n,D,k),W=randomCompletion(B,F.F,n,R,50*m),V=shuffle(n,R),P=shuffle(m,R),{B:A,G}=relabel(W.A,F.F,V,P);
 let {map,types}=align(G,F.F,margins(A,n),F.deg,n),A2=Array(m);for(let r=0;r<m;r++)A2[map[n+r]-n]=new Set([...A[r]].map(v=>map[v]));let T=transform(A2,B,n),bound=3*m-F.count,excess=2*m-n+F.C;assert(bound===excess+F.high+F.cut&&T.swaps<=T.t&&T.t<=bound,"fragment bound");
 let G0=fullForest(B,n),extra=Math.floor((3*m-G0.count)/2),Q=copy(G0.F),free=[];for(let r=0;r<m;r++)for(let v of B[r])if(!Q[r].has(v))free.push([r,v]);for(let i=0;i<extra;i++){let [r,v]=free[i];Q[r].add(v)}let X=randomCompletion(B,Q,n,R,30*m),U=transform(X.A,B,n);assert(U.t<=3*m-G0.count-extra,"extra incidence bound");
 return{n,m,c,weighted:w,seed,D,k,components:F.C,cycleRank:excess,highEdges:F.high,tail:F.tail,cuts:F.cut,maxPiece:F.maxPiece,forestEdges:F.count,fragmentTypes:types,rewires:W.used,t:T.t,swaps:T.swaps,cycles:T.cycles,maxCycle:T.maxCycle,bound,extra,extraSwaps:U.swaps,extraBound:excess-extra}
}
function exhaustive(){let rows=[[0,1,2],[0,1,3],[0,2,3],[1,2,3]],G=new Map,stocks=0;for(let z=0;z<256;z++){let A=Array.from({length:4},(_,i)=>new Set(rows[(z>>(2*i))&3])),key=margins(A,4).join(","),L=G.get(key)||[];L.push(A);G.set(key,L);stocks++}
 let pairs=0,swaps=0,cycles=0,maxCycle=0;for(let L of G.values())for(let A of L)for(let B of L){let r=transform(A,B,4);pairs++;swaps+=r.swaps;cycles+=r.cycles;maxCycle=Math.max(maxCycle,r.maxCycle)}return{stocks,groups:G.size,pairs,swaps,cycles,maxCycle}}
function census(n,c,w,seed){let A=plant(n,c,w,seed),d=dsu(n+A.length),iso=new Int32Array(n);for(let r=0;r<A.length;r++)for(let v of A[r]){d.join(v,n+r);iso[v]++}return{n,c,weighted:w,components:d.count(),isolated:iso.reduce((a,x)=>a+ +(x===0),0),density:d.count()/n}}
function packet(mode){let rows=[];for(let n of(mode==="small"?[30,100]:[30,100,300,1000]))for(let w of[false,true])for(let i=0;i<(mode==="small"?1:3);i++)rows.push(actual(n,4,w,(0x3ac93+n*173+i*1297+Number(w)*7919)>>>0,18,8));let C=[];for(let c of[.1,.2,.5,1,4])for(let w of[false,true]){let n=mode==="small"?5000:200000,r=census(n,c,w,(0x73a11+Math.floor(c*15000)+Number(w)*713)>>>0),x=0;for(let i=0;i<10000;i++)x=Math.exp(-3*c*(1-x*x));r.theory=x-2*c*x**3;r.extinction=x;C.push(r)}return{exhaustive:exhaustive(),rows,census:C}}
console.log(JSON.stringify(packet(process.argv[2]||"small"),null,2))
