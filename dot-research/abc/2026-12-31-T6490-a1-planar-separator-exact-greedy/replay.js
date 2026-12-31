function main(){
 const abs=a=>a<0n?-a:a,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a},R=(a,b=1n)=>{if(b<0n){a=-a;b=-b}let d=gcd(a,b);return[a/d,b/d]},ad=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),mu=(a,b)=>R(a[0]*b[0],a[1]*b[1]),su=(a,b)=>R(a[0]*b[1]-b[0]*a[1],a[1]*b[1]),dv=(a,b)=>R(a[0]*b[1],a[1]*b[0]),cmp=(a,b)=>a<b?-1:a>b?1:0,rc=(a,b)=>cmp(a[0]*b[1],b[0]*a[1]),dot=(a,b)=>a[0]*b[0]+a[1]*b[1],sub=(a,b)=>[a[0]-b[0],a[1]-b[1]],cross=(a,b)=>a[0]*b[1]-a[1]*b[0],norm=a=>dot(a,a),v=a=>a.map(BigInt);
 let stats={asserts:0,banks:0,sites:0,strongEdges:0,bisectorTests:0,properPairChecks:0,regions:0,sepLabels:0,boundaryLabels:0,strictAncestorPairs:0,boundaryContractionRows:0,rootCliqueEdges:0,priorBoundaryEdges:0,physicalConfinementChecks:0,shortcutEdges:0,queryCells:0,allQueryBanks:0,queryRows:0,neighborChecks:0,improvingArcs:0,tiedStates:0,sinks:0,ascent:0,same:0,descent:0,scoreControls:0};
 const ass=(p,m)=>{stats.asserts++;if(!p)throw Error(m)};
 function strong(P){
  let N=P.length,H=Array.from({length:N},()=>new Set),E=[];
  for(let i=0;i<N;i++)for(let j=i+1;j<N;j++){
   let d=sub(P[j],P[i]),w=[-d[1],d[0]],mid=[P[i][0]+P[j][0],P[i][1]+P[j][1]],lo=null,hi=null,ok=true;
   ass(norm(d)>0n,"duplicate");
   for(let k=0;k<N;k++)if(k!==i&&k!==j){stats.bisectorTests++;let u=sub(P[k],P[i]),a=dot(w,u),b=norm(P[k])-norm(P[i])-dot(mid,u);
    if(a===0n){if(b<=0n){ok=false;break}}else{let q=R(b,a);if(a>0n){if(hi===null||rc(q,hi)<0)hi=q}else if(lo===null||rc(q,lo)>0)lo=q}
    if(lo!==null&&hi!==null&&rc(lo,hi)>=0){ok=false;break}
   }
   if(ok){H[i].add(j);H[j].add(i);E.push([i,j])}
  }
  function on(p,a,b){return cross(sub(p,a),sub(b,a))===0n&&dot(sub(p,a),sub(p,b))<=0n}
  for(let [i,e] of E.entries())for(let f of E.slice(i+1))if(e.every(x=>!f.includes(x))){
   stats.properPairChecks++;let [a,b]=e.map(k=>P[k]),[c,d]=f.map(k=>P[k]),s=cross(sub(b,a),sub(c,a)),t=cross(sub(b,a),sub(d,a)),u=cross(sub(d,c),sub(a,c)),w=cross(sub(d,c),sub(b,c));
   ass(!(s*t<0n&&u*w<0n)&&!on(a,c,d)&&!on(b,c,d)&&!on(c,a,b)&&!on(d,a,b),"strong edge crossing")
  }
  stats.strongEdges+=E.length;return{H,E}
 }
 function components(H,U){
  let R=new Set(U),C=[];while(R.size){let x=R.values().next().value;R.delete(x);let q=[x];for(let h=0;h<q.length;h++)for(let y of H[q[h]])if(R.delete(y))q.push(y);C.push(q)}
  return C
 }
 function choose(P,H,V){
  let n=V.length,bound=Math.floor(2*n/3),best=null,bc=null;
  function test(S){
   S=[...new Set(S)];if(!S.length||(best&&S.length>=best.length)||S.length*S.length>8*n)return;
   let T=new Set(S),C=components(H,V.filter(x=>!T.has(x)));if(C.every(c=>c.length<=bound)){best=S;bc=C}
  }
  if(n<=2){test(V.slice(0,1));if(!best)test(V);return{S:best,C:bc}}
  // Many separators are found by real coordinate or graph-distance levels.
  if(n<=30)for(let x of V)test([x]);
  else for(let x of V.filter((_,j)=>j%Math.max(1,Math.floor(n/20))===0))test([x]);
  for(let k=0;k<2;k++){
   let T=V.slice().sort((i,j)=>cmp(P[i][k],P[j][k])||i-j),med=P[T[Math.floor(n/2)]][k];
   test(T.filter(i=>P[i][k]===med));
   for(let cut of [Math.floor(n/3),Math.floor(n/2),Math.ceil(2*n/3)]){
    let A=new Set(T.slice(0,cut)),Z=new Set(T.slice(cut));
    test([...A].filter(i=>[...H[i]].some(j=>Z.has(j))));
    test([...Z].filter(i=>[...H[i]].some(j=>A.has(j))))
   }
  }
  for(let root of V.filter((_,j)=>j%Math.max(1,Math.floor(n/10))===0)){
   let W=new Set(V),Q=[root],D=new Map([[root,0]]);for(let h=0;h<Q.length;h++)for(let x of H[Q[h]])if(W.has(x)&&!D.has(x)){D.set(x,D.get(Q[h])+1);Q.push(x)}
   for(let l=0;l<=D.get(Q.at(-1));l++)test(Q.filter(x=>D.get(x)===l))
  }
  if(!best&&n<=27){let max=Math.floor(Math.sqrt(8*n));
   for(let k=2;k<=max&&!best;k++){function rec(a,i){if(best)return;if(a.length===k){test(a);return}for(let j=i;j<=n-(k-a.length);j++)rec([...a,V[j]],j+1)}rec([],0)}
  }
  if(!best)throw Error("no certified finite separator n="+n);return{S:best,C:bc}
 }
 function hierarchy(P,H){
  let n=P.length,reg=[],home=new Int32Array(n).fill(-1),dep=new Int32Array(n),G=Array.from({length:n},()=>new Set);
  ass(components(H,Array.from({length:n},(_,i)=>i)).length===1,"strong graph disconnected");
  function go(V,parent,depth){
   let {S,C}=choose(P,H,V),id=reg.length,T=new Set(V),B=[...new Set(V.flatMap(x=>[...H[x]].filter(y=>!T.has(y))))],J=[...S,...B];
   ass(S.length*S.length<=8*V.length&&C.every(c=>3*c.length<=2*V.length),"bad separator");
   for(let u of B){ass(home[u]>=0,"boundary not prior");let a=parent;while(a>=0&&a!==home[u])a=reg[a].parent;ass(a===home[u],"not ancestor boundary")}
   let r={id,parent,depth,V,T,S,B,children:[]};reg.push(r);if(parent>=0)reg[parent].children.push(id);stats.regions++;stats.sepLabels+=S.length;stats.boundaryLabels+=B.length;
   for(let i=0;i<B.length;i++)for(let j=i+1;j<B.length;j++){stats.priorBoundaryEdges++;ass(G[B[i]].has(B[j]),"ancestor boundary unpaid")}
   for(let i=0;i<J.length;i++)for(let j=i+1;j<J.length;j++){let a=J[i],b=J[j];if(!G[a].has(b))stats.rootCliqueEdges++;G[a].add(b);G[b].add(a)}
   for(let x of S){ass(home[x]===-1,"assigned twice");home[x]=id;dep[x]=depth}
   for(let W of C)go(W,id,depth+1)
  }
  go(Array.from({length:n},(_,i)=>i),-1,0);
  // Directly control each original edge, cross-domain shortcut confinement, ancestor incidence accounting.
  let depth=Math.max(...dep),und=G.reduce((s,a)=>s+a.size,0)/2;
  for(let i=0;i<n;i++)for(let j of H[i])ass(G[i].has(j),"missing original edge");
  for(let r of reg){
    let BS=new Set(r.B);
    for(let x of r.V)for(let y of G[x]){stats.physicalConfinementChecks++;if(!r.T.has(y))ass(BS.has(y),"exit not old boundary")}
    for(let x of r.S)for(let y of G[x])if(dep[y]<=dep[x])ass(r.S.includes(y)||BS.has(y),"same/up old clique missing");
    for(let x of r.S)for(let y of G[x])if(dep[y]>dep[x]){let t=reg[home[y]],A=new Set(t.S.concat(t.B));ass(t.B.includes(x),"down source not boundary");for(let z of G[y])if(dep[z]<=dep[y])ass(A.has(z),"down successor missing clique")}
  }
  for(let u of reg){
   let U=new Set(u.S),groups=new Map;
   for(let r of reg)if(r.id!==u.id&&r.V.every(x=>u.T.has(x))){
     let h=r.depth-u.depth,b=r.B.filter(x=>U.has(x)).length;stats.strictAncestorPairs++;if(!groups.has(h))groups.set(h,[]);groups.get(h).push(b)
   }
   for(let G0 of groups.values()){stats.boundaryContractionRows++;ass(G0.reduce((s,x)=>s+Math.max(0,x-2),0)<=2*u.S.length,"planar contraction incidence excess")}
  }
  let budget=reg.reduce((s,r)=>s+r.S.length*(r.S.length-1)/2+r.S.length*r.B.length,0);
  ass(und<=budget,"boundary double charge bound");stats.shortcutEdges+=und;
  return{G,home,dep,reg,depth,und,budget}
 }
 function uniqueR(A){let M=new Map;for(let a of A)M.set(a.join("/"),a);return [...M.values()].sort(rc)}
 function slices(A){let C=uniqueR(A);if(!C.length)return[R(0n)];let Q=[su(C[0],R(1n))];for(let i=0;i<C.length;i++){Q.push(C[i]);if(i+1<C.length)Q.push(dv(ad(C[i],C[i+1]),R(2n)))}Q.push(ad(C.at(-1),R(1n)));return Q}
 function allQ(P){
  let L=new Map;
  for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++){
   let u=sub(P[j],P[i]),a=2n*u[0],b=2n*u[1],c=norm(P[j])-norm(P[i]),g=gcd(gcd(a,b),c);[a,b,c]=[a/g,b/g,c/g];if(a<0n||(a===0n&&b<0n))[a,b,c]=[-a,-b,-c];L.set([a,b,c].join(","),[a,b,c])
  }
  let ls=[...L.values()],xs=[];
  for(let [i,[a,b,c]] of ls.entries()){if(!b)xs.push(R(c,a));for(let [u,v,w] of ls.slice(i+1)){let D=a*v-b*u;if(D)xs.push(R(c*v-b*w,D))}}
  let Q=[];
  for(let x of slices(xs)){
   let ys=[];for(let [a,b,c] of ls)if(b)ys.push(R(c*x[1]-a*x[0],b*x[1]));
   for(let y of slices(ys))Q.push([x[0]*y[1],y[0]*x[1],x[1]*y[1]])
  }
  return Q
 }
 let seed=183742,rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed};
 function sampleQ(P){
  let Q=P.map(p=>[p[0],p[1],1n]);for(let i=0;i<100;i++){let a=P[rand()%P.length],b=P[rand()%P.length];Q.push([a[0]+b[0],a[1]+b[1],2n]);Q.push([3n*a[0]+b[0],3n*a[1]+b[1],4n]);Q.push([BigInt(rand()%200-100),BigInt(rand()%200-100),1n])}
  return Q
 }
 function control(P,G,dep,depth,Q,exact=true){
   let n=P.length,maxH=0,localTies=0,localSink=0,witness=null;
   for(let q of Q){
     let D=exact?P.map(p=>q[2]*norm(p)-2n*(p[0]*q[0]+p[1]*q[1])):P.map(()=>BigInt(rand()%n));let order=Array.from({length:n},(_,i)=>i).sort((i,j)=>cmp(D[i],D[j])),min=D[order[0]],H=new Int32Array(n),succ=Array.from({length:n},()=>[]);
     if(exact)stats.queryCells++;else stats.scoreControls++;
     for(let i of order){stats.queryRows++;let best=D[i],J=[];
      for(let v of G[i]){stats.neighborChecks++;if(D[v]<best){best=D[v];J=[v]}else if(D[v]===best&&best<D[i])J.push(v)}
      succ[i]=J;
      if(!J.length){stats.sinks++;localSink++;if(exact)ass(D[i]===min,"bad exact sink");continue}
      if(J.length>1){stats.tiedStates++;localTies++}
      let h=0;for(let v of J){stats.improvingArcs++;ass(D[v]<D[i],"not strict");
       if(dep[v]<dep[i])stats.ascent++;else{if(dep[v]===dep[i])stats.same++;else stats.descent++;
       for(let w of succ[v])ass(dep[w]>dep[v],"not strict deeper after nonascent")}
       h=Math.max(h,H[v]+1)
      }
      H[i]=h;ass(h<=2*depth+1,"hop budget");if(h>maxH){maxH=h;let z=i;witness={q:exact?q.map(String):"score",path:[i]};while(succ[z].length){z=succ[z].reduce((a,b)=>H[a]>=H[b]?a:b);witness.path.push(z)}}
     }
   }
   return{maxH,localTies,localSink,witness}
 }
 function grid(a,b){let P=[];for(let i=0;i<a;i++)for(let j=0;j<b;j++)P.push([BigInt(i),BigInt(j)]);return P}
 function circle(n,center=false){
   let P=[[-1n,0n,1n]];for(let j=0;j<n-1;j++){let a=BigInt(2*j-n+2),b=BigInt(Math.max(1,Math.floor(n/5)));P.push([b*b-a*a,2n*a*b,a*a+b*b])}
   let d=1n;for(let p of P)d=d*p[2]/gcd(d,p[2]);let Q=P.map(p=>[p[0]*(d/p[2]),p[1]*(d/p[2])]);if(center)Q.push([0n,0n]);return Q
 }
 function random(n){let P=[];while(P.length<n){let p=[BigInt(rand()%101-50),BigInt(rand()%101-50)];if(!P.some(q=>q[0]===p[0]&&q[1]===p[1]))P.push(p)}return P}
 let raw=[
  ["line",[[-8,0],[-3,0],[0,0],[2,0],[11,0],[21,0]].map(v),true],
  ["grid3",grid(3,3),true],
  ["circle7",circle(7),true],
  ["wheel9",circle(8,true),true],
  ["random7",random(7),true],
  ["random9",random(9),true],
  ["zigzag",[[0,0],[1,1],[2,0],[3,1],[5,0],[7,1],[15,2],[29,4]].map(v),true],
  ["grid8",grid(8,8),false],
  ["grid11",grid(11,11),false],
  ["wheel24",circle(23,true),false],
  ["random23",random(23),false],
  ["circle31",circle(31),false],
  ["random64",random(64),false]
 ];
 let banks=[];
 for(let [name,P,all] of raw){
   let {H,E}=strong(P),D=hierarchy(P,H),Q=all?allQ(P):sampleQ(P);if(all)stats.allQueryBanks++;
   let geo=control(P,D.G,D.dep,D.depth,Q),arb=control(P,D.G,D.dep,D.depth,Array(40).fill(null),false);
   stats.banks++;stats.sites+=P.length;banks.push({name,n:P.length,all,strong:E.length,shortcuts:D.und,chargeBudget:D.budget,depth:D.depth,queries:Q.length,regions:D.reg.map(r=>[r.id,r.parent,r.V.length,r.S.length,r.B.length]),geo,arb})
 }
 return{stats,banks}
}
console.log(JSON.stringify(main(),null,2));