
function assert(x,s){if(!x)throw Error(s)}
function* comb(n,k,st=0,p=[]){if(!k){yield p;return}for(let i=st;i<=n-k;i++)yield*comb(n,k-1,i+1,[...p,i])}
let seed=958839;function R(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
function perm(n){let p=Array.from({length:n},(_,i)=>i);for(let j=n-1;j>0;j--){let k=R(j+1);[p[j],p[k]]=[p[k],p[j]]}return p}
function rank(A){let B=A.map(()=>Array(4));for(let c=0;c<4;c++){let p=A.map((_,i)=>i).sort((i,j)=>A[i][c]-A[j][c]);for(let i=0;i<p.length;i++){if(i)assert(A[p[i-1]][c]!==A[p[i]][c],"GP");B[p[i]][c]=i}}return B}
function mod(n,t){if(t===0){let A=[];while(A.length<n){let p=Array.from({length:3},()=>R(1009));p.push(-p.reduce((a,b)=>a+b,0));if(A.every(q=>q.every((x,i)=>x!==p[i])))A.push(p)}return rank(A)}
 let a=perm(n),b=perm(n),c=perm(n);if(t===1)return a.map((v,i)=>[v,n-1-v,b[i],n-1-b[i]]);if(t===2)return a.map((v,i)=>[v,n-1-v,b[i],c[i]]);return a.map((v,i)=>[v,v,n-1-v,b[i]])}
const le=(a,b)=>a.every((x,i)=>x<=b[i]);
const edge=(a,b)=>a<b?a+":"+b:b+":"+a
const allJ=Array.from({length:15},(_,i)=>i+1)
function Jset(m){return [0,1,2,3].filter(c=>m>>c&1)}
function minProj(A,S,J){return S.filter(i=>S.every(j=>j===i||!J.every(c=>A[j][c]<=A[i][c])))}
function sc(A,S,E,J,full=true){const u=J.map(c=>Math.max(...E.map(i=>A[i][c])));
 if(E.some(i=>!J.some((c,k)=>A[i][c]===u[k])))return false
 return S.every(a=>E.includes(a)||!J.every((c,k)=>A[a][c]<=u[k]))
}
function greedyGraph(N,G){const adj=Array.from({length:N},()=>new Set());for(const e of G){let [a,b]=e.split(":").map(Number);adj[a].add(b);adj[b].add(a)}let rem=new Set(Array.from({length:N},(_,i)=>i)),order=[],deg=0;while(rem.size){let i=-1,m=N+1;for(let j of rem){let d=Array.from(adj[j]).filter(k=>rem.has(k)).length;if(d<m){m=d;i=j}}deg=Math.max(deg,m);rem.delete(i);order.push(i)}
 let c=Array(N).fill(-1),mx=-1;for(let i of order.reverse()){let ban=new Set(Array.from(adj[i]).map(j=>c[j]));let t=0;while(ban.has(t))t++;c[i]=t;mx=Math.max(mx,t)}return {c,colors:mx+1,deg}
}
function moduleColor(r,F){if(!F.length)return {c:Array(r).fill(0),chi:1};for(let k=2;k<=r;k++){let c=Array(r).fill(0),done=false;
 function rec(i){if(i===r){if(F.every(X=>!X.every(v=>c[v]===c[X[0]]))){done=true;return true}return false}
 for(let j=0;j<k;j++){c[i]=j;if(rec(i+1))return true}return false}
 if(rec(0))return {c,chi:k}}
 throw Error("color")}
const key=E=>E.slice().sort((a,b)=>a-b).join(":")
function hit(E,G,H){return E.some((a,i)=>E.slice(i+1).some(b=>G.has(edge(a,b))||H.has(edge(a,b))))}
function det(A){A=A.map(r=>r.slice());let n=A.length,s=1n,p=1n;for(let k=0;k<n-1;k++){let i=k;while(i<n&&!A[i][k])i++;if(i===n)return 0n;if(i!==k){[A[i],A[k]]=[A[k],A[i]];s=-s}let q=A[k][k];for(i=k+1;i<n;i++){for(let j=k+1;j<n;j++){let v=A[i][j]*q-A[i][k]*A[k][j];assert(v%p===0n,"Bareiss");A[i][j]=v/p}A[i][k]=0n}p=q}return s*A[n-1][n-1]}
let counts={banks:0,leaves:0,internalNodes:0,pairFrontierChecks:0,pairExactDecompositions:0,pairForestChecks:0,pairGraphEdges:0,completeMinEdges:0,restrictedMinEdges:0,recurrenceMacroCases:0,recurrenceFaces:0,recurrenceOutsiderChecks:0,bruteCandidates:0,bruteFullComparisons:0,root3Faces:0,root4Faces:0,hittingChecks:0,topdownAssignments:0,topdownEdgeChecks:0,actualRoot4GeomSigns:0,root4ColorChecks:0},banks=[]
for(const target of [12,20,32,50,80,120])for(const s0 of [2,3,4,6,8]){
 let root={ch:[]},leaves=[root];while(leaves.length<target){let i=R(leaves.length),u=leaves[i],s=Math.min(2+R(s0-1),target-leaves.length+1);if(s<2)break;u.mod=mod(s,R(4));u.ch=Array.from({length:s},()=>({ch:[]}));leaves.splice(i,1,...u.ch)}
 let nodes=[],leafCount=0;function label(u){nodes.push(u);if(!u.ch.length){u.id=leafCount++;u.S=[u.id]}else{for(let c of u.ch)label(c);u.S=u.ch.flatMap(c=>c.S)}}
 label(root);const N=leafCount;assert(N===target,"tree size");let A=Array.from({length:N},()=>Array(4));function order(u,c){if(!u.ch.length)return [u.id];return u.ch.map((_,i)=>i).sort((i,j)=>u.mod[i][c]-u.mod[j][c]).flatMap(i=>order(u.ch[i],c))}
 for(let c=0;c<4;c++){const O=order(root,c);O.forEach((x,i)=>A[x][c]=i+1)}
 assert(A.every((p,i)=>A.every((q,j)=>i===j||!le(p,q))),"tree antichain");
 for(let u of nodes){u.min=[0,1,2,3].map(c=>u.S.reduce((a,b)=>A[a][c]<A[b][c]?a:b));u.front=new Map();u.faces=new Map()}
 let GP=new Set(),pairG=Array.from(comb(4,2)).map(J=>({J,G:new Set()}));
 for(const u of nodes.slice().reverse())for(let f of pairG){const {J,G}=f,m=(1<<J[0])|(1<<J[1]),M=minProj(A,u.S,J).sort((a,b)=>A[a][J[0]]-A[b][J[0]]);
 u.front.set(m,M);counts.pairFrontierChecks++;
 if(u.ch.length){let inds=minProj(u.mod,u.ch.map((_,i)=>i),J).sort((a,b)=>u.mod[a][J[0]]-u.mod[b][J[0]]),pred=inds.flatMap(i=>u.ch[i].front.get(m));assert(String(pred)===String(M),"frontier exact");counts.pairExactDecompositions++}
 for(let i=1;i<M.length;i++){let e=edge(M[i-1],M[i]);G.add(e);GP.add(e)}
 }
 for(let {G} of pairG){let p=Array.from({length:N},(_,i)=>i);function find(x){while(x!==p[x])x=p[x];return x}for(let e of G){let [a,b]=e.split(":").map(Number),s=find(a),t=find(b);assert(s!==t,"forest");p[s]=t;counts.pairForestChecks++}assert(G.size<=N-1,"forest budget")}
 // Local full Scarf contact recurrence, all nonempty coordinate subsets.
 function faces(u,m){if(u.faces.has(m))return u.faces.get(m);let J=Jset(m),out=[];
 if(!u.ch.length){if(J.length===1)out=[[u.id]];u.faces.set(m,out);return out}
 const S=u.ch.map((_,i)=>i);
 for(let s=1;s<=Math.min(J.length,S.length);s++)for(let D of comb(S.length,s)){
  if(!sc(u.mod,S,D,J))continue;counts.recurrenceMacroCases++;let owned=D.map(d=>J.filter(c=>D.every(e=>d===e||u.mod[d][c]>u.mod[e][c])));assert(owned.every(a=>a.length>0),"ownership")
  let V=D.map((d,i)=>faces(u.ch[d],owned[i].reduce((m,c)=>m|1<<c,0)));if(V.some(v=>!v.length))continue;
  let F=[[]];for(let U of V)F=F.flatMap(e=>U.map(f=>[...e,...f]));out.push(...F.map(e=>e.sort((a,b)=>a-b)))
 }
 assert(new Set(out.map(key)).size===out.length,"unique recurrence");for(let E of out){assert(E.length===J.length&&sc(A,u.S,E,J),"actual recurrent face");counts.recurrenceFaces++;counts.recurrenceOutsiderChecks+=u.S.length-E.length}
 u.faces.set(m,out);return out
 }
 for(let u of nodes)for(let m of allJ){let J=Jset(m);if(J.length>=3)faces(u,m)}
 // Independently brute all full-contact Scarf sets at small root, not only generated faces.
 if(N<=32)for(let m of allJ){let J=Jset(m);if(J.length<3)continue;const pred=new Set(faces(root,m).map(key)),actual=new Set();
 for(let E of comb(N,J.length)){counts.bruteCandidates++;if(sc(A,root.S,E,J))actual.add(key(E))}
 assert(actual.size===pred.size&&Array.from(actual).every(e=>pred.has(e)),"brute recurrence");counts.bruteFullComparisons++}
 // Complete min-bridge graph, and restricted min graph plus boundary cliques.
 let HC=new Set(),HR=new Set(),chi0=1;
 for(let u of nodes)if(u.ch.length){let s=u.ch.length,S=u.ch.map((_,i)=>i),F4=Array.from(comb(s,4)).filter(E=>sc(u.mod,S,E,[0,1,2,3])),mc=moduleColor(s,F4);u.mc=mc;chi0=Math.max(chi0,mc.chi);
 let G3=new Set(),G4=new Set();for(let J of comb(4,3)){let M=minProj(u.mod,S,J);for(let a=0;a<M.length;a++)for(let b=a+1;b<M.length;b++)if(sc(u.mod,M,[M[a],M[b]],J))G3.add(edge(M[a],M[b]))}
 for(let E of F4){let a=E[0],b=E.find(i=>mc.c[i]!==mc.c[a]);assert(b!==undefined,"module weak");G4.add(edge(a,b))}
 u.g3=greedyGraph(s,G3);assert(u.g3.colors<=25,"G3 color");
 let Smin=u.ch.map(c=>Array.from(new Set(c.min)));u.local=new Map();
 for(let i=0;i<s;i++){for(let a of Smin[i])u.local.set(a,4*(u.g3.c[i]*mc.chi+mc.c[i])+Smin[i].indexOf(a));for(let a=0;a<Smin[i].length;a++)for(let b=a+1;b<Smin[i].length;b++)HR.add(edge(Smin[i][a],Smin[i][b]))}
 for(let i=0;i<s;i++)for(let j=i+1;j<s;j++)for(let a of Smin[i])for(let b of Smin[j]){let e=edge(a,b);HC.add(e);if(G3.has(edge(i,j))||G4.has(edge(i,j)))HR.add(e)}
 }
 assert(HC.size<=8*s0*(N-1)&&GP.size<=6*(N-1),"linear budget");
 let K=100*chi0,hu=Array(N).fill(-1);Array.from(new Set(root.min)).forEach((x,i)=>hu[x]=i);
 function top(u){if(!u.ch.length)return;const fixed=Array.from(u.local.keys()).filter(x=>hu[x]>=0);assert(fixed.every(x=>u.min.includes(x))&&fixed.length<=4&&new Set(fixed.map(x=>hu[x])).size===fixed.length,"boundary")
 let used=new Set(fixed.map(x=>hu[x])),avail=Array.from({length:K+4},(_,i)=>i).filter(i=>!used.has(i));assert(avail.length>=K,"palette");
 for(let [x,c] of u.local)if(hu[x]<0){assert(c<K,"local K");hu[x]=avail[c];counts.topdownAssignments++}
 for(let c of u.ch){assert(new Set(c.min.map(x=>hu[x])).size===new Set(c.min).size,"child distinct");top(c)}
 }top(root);assert(hu.every(c=>c>=0&&c<K+4),"all assigned");
 for(let e of HR){let [a,b]=e.split(":").map(Number);assert(hu[a]!==hu[b],"H restricted coloring");counts.topdownEdgeChecks++}
 let gpc=greedyGraph(N,GP);assert(gpc.colors<=13,"forest union colors")
 for(let u of nodes)for(let m of allJ){let J=Jset(m);if(J.length<3)continue;for(let E of faces(u,m)){assert(hit(E,GP,HC)&&hit(E,GP,HR),"hitting");counts.hittingChecks++}}
 // Real 4D T=8 strict support of all root Scarf tetra by integer Cramer.
 let X=A.concat(Array.from({length:4},(_,j)=>Array.from({length:4},(_,c)=>j===c?N+1:0))).map(p=>p.map(a=>8n**BigInt(a)))
 const F4=faces(root,15);for(let E of F4){let C=E.map(i=>X[i]),D=det(C);assert(D!==0n,"actual rank");const a=[0,1,2,3].map(c=>det(C.map(r=>r.map((x,j)=>c===j?1n:x))));let sg=D<0n?-1n:1n;assert(a.every(x=>x*sg>0n),"positive coefficients")
 for(let i=0;i<X.length;i++){let z=(X[i].reduce((s,x,c)=>s+x*a[c],0n)-D)*sg;assert(E.includes(i)?z===0n:z>0n,"physical support");counts.actualRoot4GeomSigns++}
 assert(new Set(E.map(i=>hu[i]+(K+4)*gpc.c[i])).size>=2,"weak combined");counts.root4ColorChecks++
 }
 let deg=greedyGraph(N,new Set([...GP,...HC])).deg;
 counts.banks++;counts.leaves+=N;counts.internalNodes+=nodes.length-N;counts.pairGraphEdges+=GP.size;counts.completeMinEdges+=HC.size;counts.restrictedMinEdges+=HR.size;counts.root4Faces+=F4.length;for(let m of [7,11,13,14])counts.root3Faces+=faces(root,m).length;
 banks.push({N,s0,nodes:nodes.length,chi0,pairGraph:GP.size,minComplete:HC.size,minRestricted:HR.size,completeDeg:deg,combinedColors:new Set(hu.map((c,i)=>c+(K+4)*gpc.c[i])).size,actualRoot4:F4.length})
}
console.log(JSON.stringify({counts,banks},null,2))
