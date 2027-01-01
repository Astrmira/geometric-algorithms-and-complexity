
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

function transformProtected(A0,B,n,F,buffer=false){let A=copy(A0),m=A.length,D=margins(A,n);assert(sameArray(D,margins(B,n)),"margin");for(let r=0;r<m;r++)for(let v of F[r])assert(A[r].has(v)&&B[r].has(v),"F not common");let fd=dsu(m+n);for(let r=0;r<m;r++)for(let v of F[r])assert(fd.join(r,m+v),"F cycle");let Fcount=F.reduce((s,x)=>s+x.size,0),flex=3*m-Fcount,t=A.reduce((s,e,i)=>s+[...e].filter(v=>!B[i].has(v)).length,0),swaps=0,cycles=0,bad=0,maxMissing=0,missing=0;
 function checkSwap(r,s,x,y){missing+= +F[r].has(x)+ +F[s].has(y) - +F[r].has(y)- +F[s].has(x);swap(A,r,s,x,y);swaps++;maxMissing=Math.max(maxMissing,missing);assert(missing>=0&&missing<=(buffer?0:1),"protection");}
 function rotate(L,k){return L.slice(k).concat(L.slice(0,k))}
 function flip(R,C){let h=R.length;if(h===2){checkSwap(R[0],R[1],C[0],C[1]);return}
  let choice=null;for(let i=0;i<h&&!choice;i++)if(!F[R[i]].has(C[(i+1)%h]))choice=[i,1];
  if(!choice&&h>=4)for(let i=0;i<h&&!choice;i++)if(!F[R[i]].has(C[(i+h-2)%h]))choice=[i,h-2];
  if(!choice){assert(h===3,"long forest bad chord");bad++;
   if(buffer){let candidate=null;for(let s=0;s<m&&!candidate;s++)if(!R.includes(s)&&C.every(c=>!A[s].has(c)))for(let d of A[s])if(!F[s].has(d)&&!C.includes(d)&&R.every(r=>!A[r].has(d))){candidate=[s,d];break}
    assert(candidate,"no buffer");let [s,d]=candidate;
    checkSwap(R[0],s,C[0],d);checkSwap(R[1],s,C[1],C[0]);checkSwap(R[2],s,C[2],C[1]);checkSwap(R[0],s,d,C[2]);return
   }
   choice=[0,1]
  }
  let [i,j]=choice;R=rotate(R,i);C=rotate(C,i);
  let R1=R.slice(0,j+1),C1=C.slice(0,j+1),R2=[R[0],...R.slice(j+1)],C2=C.slice(j);
  if(A[R[0]].has(C[j])){flip(R2,C2);flip(R1,C1)}else{flip(R1,C1);flip(R2,C2)}
 }
 let adj=Array.from({length:m+n},()=>new Set),indeg=new Int32Array(m+n);for(let r=0;r<m;r++){for(let v of A[r])if(!B[r].has(v)){adj[r].add(m+v);indeg[m+v]++}for(let v of B[r])if(!A[r].has(v)){adj[m+v].add(r);indeg[r]++}}
 let active=new Set;for(let i=0;i<adj.length;i++){assert(adj[i].size===indeg[i],"balanced");if(adj[i].size)active.add(i)}
 while(active.size){let seen=new Map,path=[],v=active.values().next().value;while(!seen.has(v)){seen.set(v,path.length);path.push(v);v=adj[v].values().next().value}let cyc=path.slice(seen.get(v));if(cyc[0]>=m)cyc.push(cyc.shift());let R=[],C=[];for(let i=0;i<cyc.length;i+=2){R.push(cyc[i]);C.push(cyc[i+1]-m)}
 for(let i=0;i<cyc.length;i++){let u=cyc[i],w=cyc[(i+1)%cyc.length];adj[u].delete(w);if(!adj[u].size)active.delete(u)}
 let bc=bad,GG=dsu(R.length+C.length),cr=false;
GG=dsu(R.length+C.length);cr=false;for(let i=0;i<R.length;i++)GG.join((i+1)%R.length,R.length+i);for(let i=0;i<R.length;i++)for(let j=0;j<C.length;j++)if(F[R[i]].has(C[j])&&!GG.join(i,R.length+j))cr=true;
 flip(R,C);assert(bad-bc<=1&&(!(bad>bc)||cr),"bad cycle target witness");cycles++}
 assert(eq(A,B)&&missing===0&&swaps===t-cycles+(buffer?2*bad:0),"protected final/cost");assert(swaps<=(buffer?2*t:t),"bound");return{n,m,Fcount,flex,t,swaps,cycles,bad,maxMissing,buffer}
}
function obstruction(){let A=[new Set([0,1,3]),new Set([1,2,4]),new Set([2,0,5])],B=[new Set([2,1,3]),new Set([0,2,4]),new Set([1,0,5])],F=[new Set([1,3]),new Set([2,4]),new Set([0,5])],moves=0;for(let i=0;i<3;i++)for(let j=i+1;j<3;j++)for(let x of A[i])for(let y of A[j])if(!F[i].has(x)&&!F[j].has(y)&&!A[i].has(y)&&!A[j].has(x))moves++;assert(moves===0,"protected obstruction");let o=transformProtected(A,B,6,F,false);
 let A4=A.concat([new Set([6,7,8])]),B4=B.concat([new Set([6,7,8])]),F4=F.concat([new Set([7,8])]);let b=transformProtected(A4,B4,9,F4,true);return{protectedMoves:moves,oneLoss:o,buffer:b}}
function tests(){let rows=[[0,1,2],[0,1,3],[0,2,3],[1,2,3]],G=new Map,N=0;for(let z=0;z<256;z++){let A=Array.from({length:4},(_,i)=>new Set(rows[(z>>(2*i))&3])),key=margins(A,4).join(","),L=G.get(key)||[];L.push(A);G.set(key,L)}let sw=0,bad=0,max=0;for(let L of G.values())for(let A of L)for(let B of L){let C=dsu(8),F=A.map((e,r)=>new Set([...e].filter(v=>B[r].has(v)&&C.join(v,4+r)))),t=transformProtected(A,B,4,F);N++;sw+=t.swaps;bad+=t.bad;max=Math.max(max,t.maxMissing)}return{pairs:N,swaps:sw,bad,max}}
function badFamily(k){
 let A=[],B=[],F=[],n=6*k+3;
 for(let i=0;i<k;i++){let o=6*i;A.push(new Set([o,o+1,o+3]),new Set([o+1,o+2,o+4]),new Set([o+2,o,o+5]));B.push(new Set([o+2,o+1,o+3]),new Set([o,o+2,o+4]),new Set([o+1,o,o+5]));F.push(new Set([o+1,o+3]),new Set([o+2,o+4]),new Set([o,o+5]))}
 A.push(new Set([n-3,n-2,n-1]));B.push(new Set([n-3,n-2,n-1]));F.push(new Set([n-2,n-1]));return {smallLoss:transformProtected(A,B,n,F),buffer:transformProtected(A,B,n,F,true)}
}
function longBad(){
 let A=[],B=[],F=[],h=4,n=5;
 for(let i=0;i<h;i++){let f=new Set([(i+1)%h,(i+2)%h]);if(i===0){f.delete(1);f.add(4)}F.push(f);A.push(new Set([...f,i]));B.push(new Set([...f,(i+3)%h]))}
 return transformProtected(A,B,n,F,false)
}
function packet(mode){let rows=[];for(let n of(mode==="small"?[100,300]:[100,300,1000]))for(let w of[false,true])for(let i=0;i<(mode==="small"?1:3);i++){let seed=(0x793a1+n*129+i*978+Number(w)*1137)>>>0,R=rng(seed),B=plant(n,4,w,seed),F=fullForest(B,n).F,A=randomCompletion(B,F,n,R,40*B.length).A,t=transformProtected(A,B,n,F,false),maxD=Math.max(...margins(A,n)),r=3,bound=6*r*maxD+3*r+3*maxD;
 let b=t.flex>bound?transformProtected(A,B,n,F,true):null;rows.push({w,seed,maxD,bound,temporary:t,colored:b})}
 return{explicit:obstruction(),longBad:longBad(),badFamily:badFamily(mode==="small"?6:100),exhaustive:tests(),rows}}
console.log(JSON.stringify(packet(process.argv[2]||"small"),null,2))
