// Standalone full fixedpoint-policy count and actual padded scaffold replay.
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
function full(o){
 let n=o.n,N=1<<n,direct=Array(N).fill(0n),least=Array(n+1).fill(0n),risk=[];
 for(let S=0;S<N;S++)risk.push(o.risk(Array.from({length:n},(_,i)=>S>>>i&1)));
 let pol=0,fp=0,head=Array(o.U.length).fill(0);
 function policy(seed){
   let H=o.U.map((e,i)=>[1<<e.tail,1<<head[i]]).concat(o.B.map(b=>[(1<<b.a)|(1<<b.b),1<<b.v]));
   function T(S){let F=seed;for(let [a,b]of H)if((S&a)===a)F|=b;return F}
   let F=0;while(true){let w=T(F);if(w===F)break;assert((F&w)===F,"least monotone");F=w}
   least[risk[F]]++;let found=false;for(let S=0;S<N;S++)if(T(S)===S){direct[S]++;fp++;assert((S&F)===F&&risk[S]>=risk[F],"least subset");if(S===F)found=true}assert(found,"least fixedpoint");
   pol++
 }
 function unary(i,seed){if(i===o.U.length){policy(seed);return}for(let v of [o.U[i].a,o.U[i].b]){head[i]=v;unary(i+1,seed)}}
 function roots(i,seed){if(i===o.R.length){unary(0,seed);return}for(let v of o.R[i])roots(i+1,seed|(1<<v))}
 roots(0,0);
 let H=Array(n+1).fill(0n),stats={},positive=0,max=0n;
 for(let S=0;S<N;S++){let F=Array.from({length:n},(_,i)=>S>>>i&1),z=fixed(o,F);assert(z.count===direct[S],"exact fixed count");if(z.count){assert(o.actual(F)===risk[S],"actual risk");positive++;max=max>z.count?max:z.count;H[risk[S]]+=z.count}for(let[k,v]of Object.entries(z))if(k!=="count")stats[k]=(stats[k]||0)+v}
 for(let q of [1n,2n,3n,17n]){let num=A=>A.reduce((s,w,i)=>s+w*q**BigInt(n-i),0n);let a=num(least),b=num(H);assert(a<=b&&b<=2n**BigInt(n)*a,"fixed partition")}
 return {n,roots:o.R.length,unary:o.U.length,forced:o.B.length,assignments:N,policies:pol,fp,positive,max:String(max),stats}
}
function ring(b){let n=6*b,C=[];for(let i=0;i<n;i++)C.push([[i,1],[(i+1)%n,0],[(i+2)%n,0]]);for(let k=0;k<n;k+=6)C.push([[k,1],[k+1,1],[k+2,1]],[[k+3,1],[k,0],[k+4,0]],[[k+4,1],[k+1,0],[k+5,0]],[[k+5,1],[k+2,0],[k+3,0]]);return C}
function comb(a,k,f,i=0,L=[]){if(k===0){f(L.slice());return}for(let j=i;j<=a.length-k;j++){L.push(a[j]);comb(a,k-1,f,j+1,L);L.pop()}}
let triple=[],random=[],fixedSmall=[];
comb(Array.from({length:8},(_,a)=>[0,1,2].map(v=>[v,a>>>v&1])),5,C=>triple.push(full(make(3,C))));
for(let k=0;k<80;k++){let b=k<64?1:2,C=ring(b),seen=new Set();C=C.map(c=>{let z,key;do{z=c.map(([v])=>[v,rng()&1]);key=z.map(a=>a.join(":")).sort().join(",")}while(seen.has(key));seen.add(key);return z});random.push(full(make(6*b,C)))}
for(let b of [1,2])fixedSmall.push(full(make(6*b,ring(b))));
// Partial source scaffolds, completed by nine copies with distinct all-positive padding triple partitions.
function scaffold(kind){
 let C=[],n=0,F=[];
 function varNew(f=0){let v=n++;F[v]=f;return v}
 function group(vals){let a=vals.map(f=>varNew(f));C.push(a.map(v=>[v,0]));return a}
 if(kind==="selfcycle"){let a=varNew(1),b=varNew(1),c=varNew(1);C.push([[a,0],[b,0],[c,1]],[[b,0],[c,0],[a,1]],[[c,0],[a,0],[b,1]])}
 else if(kind==="isolated"){let a=varNew(1),b=varNew(0),c=varNew(0),d=varNew(0),e=varNew(0);C.push([[a,0],[b,0],[c,0]],[[a,0],[d,0],[e,0]])}
 else if(kind==="isolatedChoices"){
   let a=varNew(1),b=varNew(1),c=varNew(0),d=varNew(1),e=varNew(0);C.push([[a,0],[b,0],[c,0]],[[a,0],[d,0],[e,0]]);
   for(let v of [b,d]){let z=varNew(0),w=group([1,0,0])[0];C.push([[v,0],[z,0],[w,1]])}
 }
 else if(kind==="longpath"||kind==="splitpath"){
   let a=group([1,0,0])[0],b=group([1,0,0])[0];
   let V=kind==="longpath"?[a,varNew(1),varNew(1),varNew(1),varNew(1),b]:[a,varNew(0),varNew(1),b];
   for(let i=0;i+1<V.length;i++){let w=group([1,0,0])[0];C.push([[V[i],0],[V[i+1],0],[w,1]])}
 }
 else {
   let edges={tree:[[0,1],[1,2]],cycle:[[0,1],[1,2],[2,0]],parallel:[[0,1],[0,1]],dense:[[0,1],[0,2],[0,3],[1,2],[1,3],[2,3]],loop:[[0,0]]}[kind];
   let v=1+Math.max(...edges.flat()),need=Array(v).fill(0);for(let[a,b]of edges){need[a]++;need[b]++}let ports=need.map(k=>group(Array.from({length:3},(_,i)=>i<k?1:0))),ix=Array(v).fill(0);
   for(let[a,b]of edges){let u=ports[a][ix[a]++],q=ports[b][ix[b]++],w=group([1,0,0])[0];C.push([[u,0],[q,0],[w,1]])}
 }
 // Independent brute policy count on partial scaffold: signs are already majority-default oriented after filling.
 let R=C.filter(c=>c.every(a=>a[1]===0)).map(c=>c.map(a=>a[0])),U=C.filter(c=>c.filter(a=>a[1]===0).length===2).map(c=>({head:c.filter(a=>a[1]===0).map(a=>a[0]),tail:c.find(a=>a[1]===1)[0]})),manual=0n,S=Array(n).fill(0);
 function us(i){if(i===U.length){if(S.every((x,v)=>!!x===!!F[v]))manual++;return}let e=U[i];for(let v of e.head){let old=S[v];if(F[e.tail])S[v]=1;us(i+1);S[v]=old}}
 function rs(i){if(i===R.length){us(0);return}for(let v of R[i]){let old=S[v];S[v]=1;rs(i+1);S[v]=old}}rs(0);
 let deg=Array(n).fill(0);for(let c of C)for(let[v]of c)deg[v]++;
 let full=[],Y=[];for(let k=0;k<9;k++){full.push(...C.map(c=>c.map(([v,b])=>[k*n+v,b])));Y.push(...F)}
 for(let v=0;v<n;v++)for(let t=0;t<5-deg[v];t++)for(let i=0;i<3;i++)full.push([[i*n+v,1],[(3+(i+t%3)%3)*n+v,1],[(6+(i+(t/3|0))%3)*n+v,1]]);
 let o=make(9*n,full),z=fixed(o,Y);assert(z.count===manual**9n,"replicated exact count");
 return{kind,n:o.n,m:o.C.length,baseCount:String(manual),fullCount:String(z.count),stats:Object.fromEntries(Object.entries(z).filter(([k])=>k!=="count")),actualU:o.actual(Y)}
}
let scaffolds=["tree","cycle","parallel","dense","loop","isolated","selfcycle","longpath","splitpath","isolatedChoices"].map(scaffold);
let A=triple.concat(random,fixedSmall),sum=k=>A.reduce((s,a)=>s+a[k],0),stats={};for(let r of A)for(let[k,v]of Object.entries(r.stats))stats[k]=(stats[k]||0)+v;
return {summary:{controls:A.length,assignments:sum("assignments"),policies:sum("policies"),fixedpoints:sum("fp"),positiveWords:sum("positive"),stats},scaffolds,fixedSmall};

})();
console.log(JSON.stringify(r,null,2));
