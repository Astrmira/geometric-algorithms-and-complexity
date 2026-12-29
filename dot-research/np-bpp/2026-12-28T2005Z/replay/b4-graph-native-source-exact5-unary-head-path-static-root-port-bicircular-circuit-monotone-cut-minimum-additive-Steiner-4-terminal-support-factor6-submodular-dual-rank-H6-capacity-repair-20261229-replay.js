// Standalone exact bicircular support/circuit/repair replay.
const r=(()=>{

"use strict";const assert=(b,m="assert")=>{if(!b)throw Error(m)};
let seed=0x4b405529;function rng(){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return seed>>>0}
function make(n,C){let deg=Array(n).fill(0),pos=Array(n).fill(0),seen=new Set();
 for(let c of C){assert(c.length===3&&new Set(c.map(a=>a[0])).size===3,"proper");let k=c.map(a=>a.join(":")).sort().join(",");assert(!seen.has(k),"dup");seen.add(k);for(let[v,b]of c){deg[v]++;pos[v]+=b}}
 assert(deg.every(x=>x===5)&&3*C.length===5*n,"exact5");let conn=new Set([0]);for(let i=0;i<n;i++)for(let c of C)if(c.some(([v])=>conn.has(v)))for(let [v] of c)conn.add(v);assert(conn.size===n,"connected");let d=pos.map(x=>x>=3?1:0),P=[],M=[],R=[],U=[],B=[],rootInc=Array.from({length:n},()=>[]),headDeg=Array(n).fill(0),minor=Array(n).fill(0);
 for(let j=0;j<C.length;j++){let p=[],m=[];for(let[v,b]of C[j]){if(b===d[v])m.push(v);else{p.push(v);minor[v]++}}P.push(p);M.push(m);
  if(p.length===3){let r=R.length;R.push(p);for(let i=0;i<3;i++)rootInc[p[i]].push([r,i])}
  if(p.length===2){U.push({a:p[0],b:p[1],tail:m[0]});headDeg[p[0]]++;headDeg[p[1]]++}
  if(p.length===1)B.push({v:p[0],a:m[0],b:m[1]})
 }
 assert(minor.every(x=>x<=2)&&headDeg.every(x=>x<=2),"head cap");
 const risk=F=>P.reduce((s,p,j)=>s+(!p.length&&M[j].every(v=>F[v])?1:0),0),actual=F=>C.reduce((s,c)=>s+(c.every(([v,b])=>(d[v]^F[v])!==b)?1:0),0);
 return {n,C,P,M,R,U,B,rootInc,headDeg,risk,actual}
}
const gcd=(a,b)=>{while(b){let t=a%b;a=b;b=t}return a};
function fixed(o,F){
 let {n,R,U,B,rootInc,headDeg}=o,forced=Array(n).fill(0),adj=Array.from({length:n},()=>[]),E=[],inactive=0;
 let stats={pairs:0,pathPairs:0,isoPairs:0,loops:0,tree:0,cycle:0,dense:0,allCycles:0,paths:0,rank1:0};
 const zero=()=>({count:0n,...stats});
 for(let r of R)if(!r.some(v=>F[v]))return zero();
 for(let b of B)if(F[b.a]&&F[b.b]){if(!F[b.v])return zero();forced[b.v]=1}
 for(let e of U){if(!F[e.tail]){inactive++;continue}if(!F[e.a]&&!F[e.b])return zero();let i=E.length;E.push(e);adj[e.a].push(i);adj[e.b].push(i)}
 let unary=R.map(a=>a.map(v=>F[v]?1n:0n)),pairs=[],ports=new Set(),constant=2n**BigInt(inactive);
 function un(ref,w){let [r,p]=ref;for(let i=0;i<3;i++)unary[r][i]*=w[i===p?1:0]}
 function pair(a,b,w,label){
   assert(a[0]!==b[0]||a[1]!==b[1],"distinct ports");
   assert(w[0]===0n&&w[1]===1n&&w[2]===1n&&w[3]>=1n,"required pair shape");
   if(a[0]===b[0]){stats.loops++;for(let i=0;i<3;i++)unary[a[0]][i]*=w[2*(i===a[1]?1:0)+(i===b[1]?1:0)];return}
   for(let x of [a,b]){let k=x.join(":");assert(!ports.has(k),"one pair per port");ports.add(k)}
   pairs.push({a,b,w});stats.pairs++;if(label==="path")stats.pathPairs++;else stats.isoPairs++
 }
 function factor(refs,w,label,L){
   if(!refs.length){constant*=w[0];return}
   if(refs.length===1){un(refs[0],w);return}
   assert(refs.length===2,"two refs");
   if(w.every(x=>x===0n)){constant=0n;return}
   if(w[0]*w[3]===w[1]*w[2]){
     let i=(w[0]||w[1])?0:1,a=w[2*i],b=w[2*i+1],g=gcd(a,b),right=[a/g,b/g],left=[];
     let j=right[0]?0:1;
     for(let r=0;r<2;r++){assert(w[2*r+j]%right[j]===0n,"rank1 int");left.push(w[2*r+j]/right[j]);assert(left[r]*right[0]===w[2*r]&&left[r]*right[1]===w[2*r+1],"rank1 factors")}
     un(refs[0],left);un(refs[1],right);stats.rank1++;return
   }
   assert(w[3]===BigInt(L),"pair endpoint count");pair(refs[0],refs[1],w,label)
 }
 // Local active-component orientation DP. b_i=1 selects next vertex.
 function countPath(V,cyc,seeded){
   let l=V.length;if(!cyc&&l===1)return F[V[0]]===seeded[V[0]]?1n:0n;
   const ok=(v,incoming)=>F[v]===((seeded[v]||incoming)?1:0),
     allow=(i,b)=>!!F[V[(i+(b?1:0))%l]];
   if(!cyc){
     let dp=[0n,0n];for(let b=0;b<2;b++)if(allow(0,b)&&ok(V[0],!b))dp[b]=1n;
     for(let i=1;i<l-1;i++){let next=[0n,0n];for(let p=0;p<2;p++)for(let b=0;b<2;b++)if(allow(i,b)&&ok(V[i],p||!b))next[b]+=dp[p];dp=next}
     return dp.reduce((s,w,b)=>s+(ok(V[l-1],b)?w:0n),0n)
   }
   let total=0n;
   for(let first=0;first<2;first++)if(allow(0,first)){
     let dp=[0n,0n];dp[first]=1n;
     for(let i=1;i<l;i++){let next=[0n,0n];for(let p=0;p<2;p++)for(let b=0;b<2;b++)if(allow(i,b)&&ok(V[i],p||!b))next[b]+=dp[p];dp=next}
     for(let last=0;last<2;last++)if(ok(V[0],last||!first))total+=dp[last]
   }
   return total
 }
 let seen=new Set();
 for(let v=0;v<n;v++)if(!seen.has(v)){
   let comp=[],todo=[v];seen.add(v);while(todo.length){let a=todo.pop();comp.push(a);for(let e of adj[a]){let z=E[e].a===a?E[e].b:E[e].a;if(!seen.has(z)){seen.add(z);todo.push(z)}}}
   let cyc=comp.length>1&&comp.every(v=>adj[v].length===2),st=cyc?comp[0]:comp.find(v=>adj[v].length<=1);assert(st!==undefined,"path start");
   let V=[st],cur=st,prev=-1;while(true){let ed=adj[cur].find(i=>i!==prev);if(ed===undefined)break;let w=E[ed].a===cur?E[ed].b:E[ed].a;prev=ed;cur=w;if(cur===st){assert(cyc,"cycle");break}V.push(cur)}
   assert(V.length===comp.length,"ordered");
   if(cyc&&V.every(v=>F[v]))stats.allCycles++;if(!cyc)stats.paths++;
   let refs=[],vv=[];for(let w of V){for(let r of rootInc[w]){refs.push(r);vv.push(w)}}
   assert(refs.length<=2,"endpoint roots");let w=[];for(let x=0;x<(1<<refs.length);x++){
     let z=forced.slice();for(let i=0;i<refs.length;i++)if(x>>>(refs.length-1-i)&1)z[vv[i]]=1;
     w.push(countPath(V,cyc,z))
   }
   // Independent path existence test for each endpoint state.
   for(let x=0;x<w.length;x++){let z=forced.slice();for(let i=0;i<refs.length;i++)if(x>>>(refs.length-1-i)&1)z[vv[i]]=1;
     let feas=V.every(v=>!z[v]||F[v])&&(cyc||!V.every(v=>F[v])||V.some(v=>z[v]));
     // Every active edge already covered; with nonselected vertices, seed-subset and boundary runs suffice.
     assert((w[x]>0n)===feas,"interval orientation criterion");
     if(cyc&&V.every(v=>F[v]))assert(w[x]===2n,"all cycle count")
   }
   factor(refs,w,V.length===1?"iso":"path",V.length);if(constant===0n)return zero()
 }
 let A=Array.from({length:R.length},()=>[]);for(let i=0;i<pairs.length;i++){A[pairs[i].a[0]].push(i);A[pairs[i].b[0]].push(i)}
 let sSeen=new Set(),total=constant;
 const edgeWeight=(e,r,s,t)=>r===e.a[0]?e.w[2*(s===e.a[1]?1:0)+(t===e.b[1]?1:0)]:e.w[2*(t===e.a[1]?1:0)+(s===e.b[1]?1:0)];
 for(let r=0;r<R.length;r++)if(!sSeen.has(r)){
   let V=[],setE=new Set(),treeE=new Set(),todo=[r],parent=new Map();sSeen.add(r);
   while(todo.length){let x=todo.pop();V.push(x);for(let i of A[x]){setE.add(i);let e=pairs[i],y=e.a[0]===x?e.b[0]:e.a[0];if(!sSeen.has(y)){sSeen.add(y);treeE.add(i);parent.set(y,[x,i]);todo.push(y)}}}
   if(setE.size>V.length){stats.dense++;return zero()}
   let off=[...setE].filter(i=>!treeE.has(i));assert(off.length<=1,"pseudoforest");
   function tree(fix){let dp=new Map();for(let i=V.length-1;i>=0;i--){let x=V[i],z=unary[x].slice();if(fix.has(x))for(let j=0;j<3;j++)if(j!==fix.get(x))z[j]=0n;
      for(let j of A[x])if(treeE.has(j)){let e=pairs[j],y=e.a[0]===x?e.b[0]:e.a[0];if(parent.get(y)?.[0]!==x)continue;let q=dp.get(y);assert(q,"child DP");for(let a=0;a<3;a++){let S=0n;for(let b=0;b<3;b++)S+=edgeWeight(e,x,a,b)*q[b];z[a]*=S}}
      dp.set(x,z)
    }return dp.get(r).reduce((s,x)=>s+x,0n)}
   let w=0n;if(!off.length){stats.tree++;w=tree(new Map())}
   else {stats.cycle++;let e=pairs[off[0]];for(let a=0;a<3;a++)for(let b=0;b<3;b++)w+=edgeWeight(e,e.a[0],a,b)*tree(new Map([[e.a[0],a],[e.b[0],b]]))}
   total*=w;if(total===0n)return zero()
 }
 return {count:total,...stats}
}

function potential(o){
 let adj=Array.from({length:o.n},()=>[]);for(let i=0;i<o.U.length;i++){let e=o.U[i];adj[e.a].push(i);adj[e.b].push(i)}
 let seen=new Set(),E=[],ports=new Set(),mult=Array(o.n).fill(0);
 function add(a,b,S){for(let q of [a,b]){let k=q.join(":");assert(!ports.has(k),"static unique port");ports.add(k)}let L=[...new Set(S)].sort((x,y)=>x-y);for(let v of L)mult[v]++;E.push({a:a[0],b:b[0],ap:a[1],bp:b[1],S:L})}
 for(let v=0;v<o.n;v++)if(!seen.has(v)){
   let V=[],K=new Set(),Q=[v];seen.add(v);while(Q.length){let u=Q.pop();V.push(u);for(let i of adj[u]){K.add(i);let e=o.U[i],w=e.a===u?e.b:e.a;if(!seen.has(w)){seen.add(w);Q.push(w)}}}
   if(V.length===1){let a=o.rootInc[v];if(a.length===2)add(a[0],a[1],[v]);continue}
   let end=V.filter(u=>adj[u].length===1);if(end.length===2&&end.every(u=>o.rootInc[u].length===1))add(o.rootInc[end[0]][0],o.rootInc[end[1]][0],V.concat([...K].map(i=>o.U[i].tail)))
 }
 assert(mult.every(x=>x<=6),"support multiplicity");return {n:o.R.length,E,mult}
}
function rank(G,A){let p=Array.from({length:G.n},(_,i)=>i);function find(x){while(p[x]!==x){p[x]=p[p[x]];x=p[x]}return x}
 for(let i of A){let e=G.E[i],a=find(e.a),b=find(e.b);if(a!==b)p[a]=b}
 let v=new Map(),e=new Map();for(let i=0;i<G.n;i++){let r=find(i);v.set(r,(v.get(r)||0)+1)}for(let i of A){let r=find(G.E[i].a);e.set(r,(e.get(r)||0)+1)}
 let r=0;for(let[k,a]of e)r+=Math.min(a,v.get(k));return r
}
function comps(G,A){let adj=Array.from({length:G.n},()=>[]);for(let i of A){let e=G.E[i];adj[e.a].push(i);if(e.b!==e.a)adj[e.b].push(i)}
 let seen=new Set(),out=[];for(let v=0;v<G.n;v++)if(adj[v].length&&!seen.has(v)){let V=[],E=new Set(),Q=[v];seen.add(v);while(Q.length){let x=Q.pop();V.push(x);for(let i of adj[x]){E.add(i);let e=G.E[i],y=e.a===x?e.b:e.a;if(!seen.has(y)){seen.add(y);Q.push(y)}}}out.push({V,E:[...E]})}return out
}
function circuit(G,A){assert(rank(G,A)<A.length,"dependent");let C=A.slice();for(let i of A){let A2=C.filter(j=>j!==i);if(rank(G,A2)<A2.length)C=A2}
 assert(rank(G,C)===C.length-1&&C.every(i=>rank(G,C.filter(j=>j!==i))===C.length-1),"minimal circuit");
 let v=new Set(C.flatMap(i=>[G.E[i].a,G.E[i].b]));assert(C.length===v.size+1&&comps(G,C).length===1,"circuit excess");
 return C
}
const TC=new Map();function trees(k){
 if(TC.has(k))return TC.get(k);let A=[];
 if(k===1)A=[[]];else if(k===2)A=[[[0,1]]];else {
  let P=Array(k-2).fill(0);
  function rec(i){if(i===P.length){let d=Array(k).fill(1),L=[];for(let a of P)d[a]++;for(let a of P){let b=d.indexOf(1);L.push([a,b]);d[a]--;d[b]--}let u=d.map((z,i)=>z===1?i:-1).filter(x=>x>=0);assert(u.length===2);L.push(u);A.push(L);return}for(let a=0;a<k;a++){P[i]=a;rec(i+1)}}rec(0)
 }TC.set(k,A);return A
}
function minSteiner(G,comp,ex,T,w){
 let V=comp.V,ix=new Map(V.map((v,i)=>[v,i])),n=V.length,D=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j?0:Infinity)),P=Array.from({length:n},()=>Array.from({length:n},()=>[]));
 for(let j of comp.E)if(!ex.has(j)){let e=G.E[j],a=ix.get(e.a),b=ix.get(e.b);if(a!==b&&w[j]<D[a][b]){D[a][b]=D[b][a]=w[j];P[a][b]=P[b][a]=[j]}}
 for(let k=0;k<n;k++)for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(D[i][k]+D[k][j]<D[i][j]){D[i][j]=D[i][k]+D[k][j];P[i][j]=P[i][k].concat(P[k][j])}
 let term=[...new Set(T)].map(v=>ix.get(v));if(term.some(i=>!isFinite(D[term[0]][i])))return null;
 let other=Array.from({length:n},(_,i)=>i).filter(i=>!term.includes(i)),best=Infinity,bestEdges=null;
 function tryV(L){
   for(let a of trees(L.length)){let z=0;for(let[i,j]of a)z+=D[L[i]][L[j]];if(z<best){best=z;bestEdges=[...new Set(a.flatMap(([i,j])=>P[L[i]][L[j]]))]}}
 }
 tryV(term);for(let i=0;i<other.length;i++){tryV(term.concat(other[i]));if(term.length>=4)for(let j=i+1;j<other.length;j++)tryV(term.concat(other[i],other[j]))}
 assert(bestEdges&&isFinite(best),"Steiner topology");
 let used=new Set(),p=Array.from({length:G.n},(_,i)=>i);function f(x){while(p[x]!==x)x=p[x];return x}
 for(let i of bestEdges){let e=G.E[i],a=f(e.a),b=f(e.b);if(a!==b){p[a]=b;used.add(i)}}let q=new Set(T);
 while(true){let d=Array(G.n).fill(0);for(let i of used){let e=G.E[i];d[e.a]++;d[e.b]++}let i=[...used].find(i=>{let e=G.E[i];return(d[e.a]===1&&!q.has(e.a))||(d[e.b]===1&&!q.has(e.b))});if(i===undefined)break;used.delete(i)}
 let L=[...used],vv=new Set(T.concat(L.flatMap(i=>[G.E[i].a,G.E[i].b])));assert(L.length===vv.size-1&&L.every(i=>!ex.has(i))&&L.reduce((s,i)=>s+w[i],0)<=best,"Steiner trim");
 return L
}
function minCircuit(G,A,w){let best=null,cost=Infinity,pairs=0;
 for(let comp of comps(G,A))if(comp.E.length>comp.V.length){for(let a=0;a<comp.E.length;a++)for(let b=a+1;b<comp.E.length;b++){
   let i=comp.E[a],j=comp.E[b],T=minSteiner(G,comp,new Set([i,j]),[G.E[i].a,G.E[i].b,G.E[j].a,G.E[j].b],w);pairs++;if(T===null)continue;
   let L=circuit(G,T.concat(i,j)),z=L.reduce((s,k)=>s+w[k],0);if(z<cost){cost=z;best=L}
 }}
 assert((best!==null)===(rank(G,A)<A.length),"minimum circuit existence");return{best,cost,pairs}
}
function sets(A){let R=[];for(let s=0;s<(1<<A.length);s++)R.push(A.filter((_,i)=>s>>>i&1));return R}
function bruteCircuit(G,A,w,c){let add=Infinity,uni=Infinity,count=0;for(let L of sets(A))if(rank(G,L)<L.length&&L.every(i=>rank(G,L.filter(j=>j!==i))===L.length-1)){count++;add=Math.min(add,L.reduce((s,i)=>s+w[i],0));uni=Math.min(uni,[...new Set(L.flatMap(i=>G.E[i].S))].reduce((s,v)=>s+c[v],0))}
 return {add,uni,count}}
function greedyRepair(G,A,c){let vars=[...new Set(A.flatMap(i=>G.E[i].S))],D=new Set(),R=[],nu=A.length-rank(G,A),gain=0;
 const value=D=>{let L=A.filter(i=>!D.has(i));return nu-(L.length-rank(G,L))};
 while(gain<nu){let best=null;for(let v of vars)if(!R.includes(v)){let z=new Set(D);for(let i of A)if(G.E[i].S.includes(v))z.add(i);let val=value(z),delta=val-gain;if(delta>0&&(best===null||c[v]*best.delta<c[best.v]*delta)){best={v,z,val,delta}}}assert(best,"repair gain");R.push(best.v);D=best.z;gain=best.val}
 assert(rank(G,A.filter(i=>!D.has(i)))===A.length-D.size,"repair complete");return{R,cost:R.reduce((s,v)=>s+c[v],0),nu}
}
function bruteRepair(G,A,c){let vars=[...new Set(A.flatMap(i=>G.E[i].S))];assert(vars.length<=22,"finite brute");let best=Infinity,checks=0;
 for(let R of sets(vars)){let cost=R.reduce((s,v)=>s+c[v],0);if(cost>=best)continue;let L=A.filter(i=>!G.E[i].S.some(v=>R.includes(v)));checks++;if(rank(G,L)===L.length)best=cost}
 return{best,checks}
}
let abstract=[];
for(let z=0;z<64;z++){
 let n=1+z%6,N=2+z%7,sv=8,E=[],usage=Array(sv).fill(0);
 for(let i=0;i<N;i++){let a=rng()%n,b=rng()%n,S=[];let t=1+rng()%3;while(S.length<t){let v=rng()%sv;if(!S.includes(v)&&usage[v]<6){S.push(v);usage[v]++}}E.push({a,b,S})}
 let G={n,E},A=E.map((_,i)=>i),c=Array.from({length:sv},()=>1+rng()%5),w=E.map(e=>e.S.reduce((s,v)=>s+c[v],0));
 let opt=bruteCircuit(G,A,w,c),r=minCircuit(G,A,w);assert(r.cost===opt.add,"min additive");
 if(r.best){let union=[...new Set(r.best.flatMap(i=>E[i].S))].reduce((s,v)=>s+c[v],0);assert(union<=6*opt.uni,"support approx")}
 let a=greedyRepair(G,A,c),b=bruteRepair(G,A,c);assert(20*a.cost<=49*b.best,"H6");
 let IS=sets(A).filter(L=>rank(G,L)===L.length),aug=0;
 for(let X of IS)for(let Y of IS)if(X.length<Y.length){assert(Y.some(i=>!X.includes(i)&&rank(G,X.concat(i))===X.length+1),"matroid augmentation");aug++}
 abstract.push({n,N,dependent:r.best!==null,pairs:r.pairs,circuits:opt.count,aug,repairChecks:b.checks,opt:b.best,cost:a.cost,nu:a.nu})
}
function actual(kind){
 let C=[],n=0,F=[];
 function v(f=0){let i=n++;F[i]=f;return i}function root(vals){let L=vals.map(f=>v(f));C.push(L.map(i=>[i,0]));return L}
 let edges={dense:[[0,1],[0,2],[0,3],[1,2],[1,3],[2,3]],shared:[[0,1],[0,2],[0,3],[1,2],[1,3],[2,3]],parallel:[[0,1],[0,1],[0,1]],handcuff:[[0,0],[1,1],[0,1]],loop:[[0,0]],long:[[0,1]]}[kind];
 let nn=1+Math.max(...edges.flat()),need=Array(nn).fill(0);for(let[a,b]of edges){need[a]++;need[b]++}let ports=need.map(k=>root(Array.from({length:3},(_,i)=>i<k?1:0))),ix=Array(nn).fill(0);
 let shared=kind==="shared"?[root([1,0,0])[0],root([1,0,0])[0]]:null;
 for(let i=0;i<edges.length;i++){let[a,b]=edges[i],u=ports[a][ix[a]++],z=ports[b][ix[b]++];
   let V=kind==="long"?[u,v(1),v(1),v(1),v(1),z]:[u,z];
   for(let j=0;j+1<V.length;j++){let w=shared?shared[i<4?0:1]:root([1,0,0])[0];C.push([[V[j],0],[V[j+1],0],[w,1]])}
 }
 let deg=Array(n).fill(0);for(let c of C)for(let[x]of c)deg[x]++;
 let rows=[],Y=[];for(let i=0;i<9;i++){rows.push(...C.map(c=>c.map(([v,b])=>[i*n+v,b])));Y.push(...F)}
 for(let v=0;v<n;v++)for(let t=0;t<5-deg[v];t++)for(let i=0;i<3;i++)rows.push([[i*n+v,1],[(3+(i+t%3)%3)*n+v,1],[(6+(i+(t/3|0))%3)*n+v,1]]);
 let o=make(9*n,rows),G=potential(o),A=G.E.map((e,i)=>e.S.every(v=>Y[v])?i:-1).filter(i=>i>=0),c=Array(9*n).fill(1),w=G.E.map(e=>e.S.length),r=minCircuit(G,A,w),fix=fixed(o,Y);
 assert((fix.count===0n)||rank(G,A)===A.length,"actual necessary");
 let B=A.filter(i=>G.E[i].S[0]<n);for(let i of A)assert(new Set(G.E[i].S.map(v=>v/n|0)).size===1,"copy support");
 let opt=bruteCircuit(G,B,w,c);assert(r.cost===opt.add,"actual min additive repeated");
 let repair=greedyRepair(G,A,c),b=bruteRepair(G,B,c);assert(20*repair.cost<=49*9*b.best,"actual repair factor");
 return {kind,n:o.n,m:o.C.length,edges:G.E.length,active:A.length,rank:rank(G,A),nu:repair.nu,maxMult:Math.max(...G.mult),minCircuit:r.best?{weights:r.cost,union:[...new Set(r.best.flatMap(i=>G.E[i].S))].length,edges:r.best.length}:null,baseRepair:b.best,repair:repair.cost,fixed:String(fix.count),actualU:o.actual(Y)}
}
let fixedCases=["dense","shared","parallel","handcuff","loop","long"].map(actual);
// Exhaustive necessary-cut verification over fixed random-sign small proper source charts.
function ring(b){let n=6*b,C=[];for(let i=0;i<n;i++)C.push([[i,1],[(i+1)%n,0],[(i+2)%n,0]]);for(let k=0;k<n;k+=6)C.push([[k,1],[k+1,1],[k+2,1]],[[k+3,1],[k,0],[k+4,0]],[[k+4,1],[k+1,0],[k+5,0]],[[k+5,1],[k+2,0],[k+3,0]]);return C}
let randomChecks=0,positive=0,dependent=0,graphs=0,edges=0;
for(let k=0;k<64;k++){let b=k<48?1:2,C=ring(b),used=new Set();C=C.map(c=>{let a,key;do{a=c.map(([v])=>[v,rng()&1]);key=a.map(x=>x.join(":")).sort().join(",")}while(used.has(key));used.add(key);return a});let o=make(6*b,C),G=potential(o);graphs++;edges+=G.E.length;
 for(let s=0;s<(1<<o.n);s++){let F=Array.from({length:o.n},(_,i)=>s>>>i&1),A=G.E.map((e,i)=>e.S.every(v=>F[v])?i:-1).filter(i=>i>=0),r=rank(G,A),z=fixed(o,F);if(z.count>0n){assert(r===A.length,"necessary all fixedpoints");positive++}if(r<A.length)dependent++;randomChecks++}
}
return {fixedCases,abstract:{count:abstract.length,dependent:abstract.filter(a=>a.dependent).length,circuits:abstract.reduce((s,a)=>s+a.circuits,0),pairs:abstract.reduce((s,a)=>s+a.pairs,0),augmentation:abstract.reduce((s,a)=>s+a.aug,0),repairChecks:abstract.reduce((s,a)=>s+a.repairChecks,0),maxRepairRatio:Math.max(...abstract.map(a=>a.opt?a.cost/a.opt:1))},random:{graphs,edges,randomChecks,positive,dependent}};

})();
console.log(JSON.stringify(r,null,2));
