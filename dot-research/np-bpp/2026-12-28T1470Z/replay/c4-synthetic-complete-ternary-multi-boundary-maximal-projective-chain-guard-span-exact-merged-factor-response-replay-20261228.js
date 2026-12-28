
// Pure complete structural multi-boundary quotient controls. No raw.
function run(){
 const dot=(a,b)=>{let x=a&b,t=0;while(x){x&=x-1;t^=1}return t}
 const span=xs=>{let S=new Set([0]);for(const x of xs)for(const y of [...S])S.add(x^y);return [...S].sort((a,b)=>a-b)}
 const Basis=xs=>{let b=[],S=[0];for(const x of xs)if(!S.includes(x)){b.push(x);S=span(b)}return b}
 const rank=xs=>Basis(xs).length,sub=(A,B)=>A.every(x=>B.includes(x)),all=n=>Array.from({length:1<<n},(_,i)=>i),key=(a,S)=>S.map(x=>dot(a,x)).join('')
 const hit=(a,E)=>E.lit.every(([x,y])=>dot(a,x)==y),feasible=(a,Es)=>Es.every(E=>!E.hard||!hit(a,E)),cost=(a,Es)=>Es.reduce((s,E)=>s+(!E.hard&&hit(a,E)?E.w:0),0)
 function ev(lit,hard,w){return {P:span(lit.map(e=>e[0])),lit,hard,w}}
 function relationRank(T,R){let piv=new Map();for(const P of R){let x=0n;for(const a of P.filter(x=>x)){let j=T.indexOf(a);if(j<0)throw Error("absent label");x^=1n<<BigInt(j)}
   while(x){let j=x.toString(2).length-1,s=piv.get(j);if(s===undefined){piv.set(j,x);break}x^=s}
 }return piv.size}
 function checkComplete(T,R){if(relationRank(T,R)!==T.length-rank(T))throw Error("incomplete")}
 function construct(m,k){
   let Ts=new Set(),Rs=new Map(),U=[],axes=[],n=m+1+m*k,H=span(Array.from({length:m+1},(_,i)=>1<<i))
   for(let i=0;i<m;i++){
     const Q=Array.from({length:k},(_,j)=>1<<(m+1+i*k+j));axes.push(Q);
     const W=span([1<<i,1<<(i+1),...Q]);U.push(W);
     for(let a of W.filter(x=>x)){Ts.add(a);for(let b of W.filter(x=>x&&x!==a)){const P=span([a,b]);Rs.set(P.join(","),P)}}
   }
   return {m,k,n,T:[...Ts].sort((a,b)=>a-b),R:[...Rs.values()],U,axes,H}
 }
 function acquire(B){
   const T=new Set(B.T),planes=new Set(B.R.map(P=>P.join(","))),queue=[[0]],seen=new Set(["0"]),nonmax=new Set();
   for(let i=0;i<queue.length;i++)for(let a of T)if(!queue[i].includes(a)){
     const F=span([...queue[i],a]),id=F.join(",");
     if(rank(F)>B.k+2)continue;
     if(F.every(x=>!x||T.has(x))&&F.filter(x=>x).every(x=>F.filter(y=>y&&y!==x).every(y=>planes.has(span([x,y]).join(","))))){
       nonmax.add(queue[i].join(","));if(!seen.has(id)){seen.add(id);queue.push(F)}
     }
   }
   const M=queue.filter(G=>G.length>1&&!nonmax.has(G.join(",")));
   if(M.length!==B.U.length||!M.every(P=>B.U.some(Q=>P.join(",")==Q.join(","))))throw Error("max flat mismatch");
   const H=span(B.T.filter(a=>M.filter(P=>P.includes(a)).length>=2));
   const expected=span(Array.from({length:B.m-1},(_,i)=>1<<(i+1)));if(H.join(",")!=expected.join(","))throw Error("wrong shared H")
   return {H,M,all:queue.length-1}
 }
 function joinGraph(vertices,edges){
   const d=new Map(vertices.map(a=>[a,[]]));for(const E of edges)for(let a of E)for(let b of E)if(a!==b)d.get(a).push(b)
   let comps=[],seen=new Set();for(let a of vertices)if(!seen.has(a)){let q=[a];seen.add(a);for(let i=0;i<q.length;i++)for(let b of d.get(q[i]))if(!seen.has(b)){seen.add(b);q.push(b)}comps.push(q)}
   return comps
 }
 function repr(B,v){for(let x of all(B.length)){let y=0;for(let j=0;j<B.length;j++)if(x>>j&1)y^=B[j];if(y==v)return x}throw Error("bad repr")}
 let tests=0,components=0,guardChecks=0,phaseChecks=0,witnesses=0,merges=0,complete=0,acquired=0;
 function project(B,Es,H){
   const V=span(B.T),Tout=B.T.filter(a=>!H.includes(a)),Tin=B.T.filter(a=>H.includes(a)),Rin=B.R.filter(P=>sub(P,H)),Rout=B.R.filter(P=>!sub(P,H));
   checkComplete(B.T,B.R);checkComplete(Tin,Rin);complete+=2;
   const CG=joinGraph(Tout,Rout.map(P=>P.filter(a=>!H.includes(a))));
   const J=CG.map(C=>span(Rout.filter(P=>P.some(a=>C.includes(a))).flatMap(P=>P.filter(a=>H.includes(a)))));
   let projectionRankSum=0;
   for(let i=0;i<CG.length;i++){
     const A=span(CG[i]),K=A.filter(a=>H.includes(a));if(K.join(",")!==J[i].join(","))throw Error("J intersection identity")
     projectionRankSum+=rank(A)-rank(J[i]);guardChecks++;
   }
   if(projectionRankSum!==rank(V)-rank(H))throw Error("quotient direct sum")
   let outside=Es.filter(E=>!sub(E.P,H)),untouched=Es.filter(E=>sub(E.P,H)),supports=outside.map(E=>Basis(B.T.filter(a=>E.P.includes(a))));
   if(supports.some((A,i)=>rank(A)!==rank(outside[i].P)))throw Error("factor not generated");
   const ids=Array.from({length:CG.length},(_,i)=>i),touch=supports.map(A=>ids.filter(i=>A.some(a=>CG[i].includes(a))));
   const groups=joinGraph(ids,touch);if(groups.length<CG.length)merges++;
   const blocks=[];
   for(const Q of groups){
     const F=outside.filter((E,i)=>touch[i].some(j=>Q.includes(j))),outsideLabels=Q.flatMap(j=>CG[j]),insideLabels=supports.filter((A,i)=>touch[i].some(j=>Q.includes(j))).flatMap(A=>A.filter(a=>H.includes(a)));
     const G=span([...Q.flatMap(j=>J[j]),...insideLabels]),A=span([...G,...outsideLabels]),K=A.filter(a=>H.includes(a));
     if(G.join(",")!==K.join(","))throw Error("merged J");
     const gB=Basis(G),B1=Basis([...gB,...A]),zB=B1.slice(gB.length),basis=B1;
     if(F.some(E=>!sub(E.P,A)))throw Error("factor outside block")
     const reps=F.map(E=>({hard:E.hard,w:E.w,lit:E.lit.map(([v,b])=>[repr(basis,v),b])}));
     const table=[];
     for(const p of all(gB.length)){
       let best=Infinity,ybest=0;for(const y of all(zB.length)){let z=p+(y<<gB.length);if(feasible(z,reps)){let c=cost(z,reps);if(c<best){best=c;ybest=y}}}
       table.push({best,y:ybest});
     }
     blocks.push({G,gB,zB,F,table});components++;
   }
   if(untouched.length+blocks.reduce((s,b)=>s+b.F.length,0)!==Es.length)throw Error("duplicate factor")
   const globalB=[...Basis(H),...blocks.flatMap(b=>b.zB)];if(globalB.length!==rank(V)||rank(globalB)!==rank(V))throw Error("global split");
   // Direct exhaustive exact minimum per H phase.
   const Hb=Basis(H),direct=new Map();
   for(const a of all(B.n))if(feasible(a,Es)){const k=key(a,Hb),c=cost(a,Es);if(!direct.has(k)||direct.get(k)>c)direct.set(k,c)}
   const phaseRep=[...new Map(all(B.n).map(a=>[key(a,Hb),a])).values()]
   for(const a of phaseRep){
     let c=feasible(a,untouched)?cost(a,untouched):Infinity,ys=[];
     for(const b of blocks){let p=0;for(let i=0;i<b.gB.length;i++)if(dot(a,b.gB[i]))p|=1<<i;const v=b.table[p];c+=v.best;ys.push(v.y)}
     const truth=direct.get(key(a,Hb))??Infinity;if(c!==truth)throw Error("exact boundary min");phaseChecks++;
     if(c<Infinity){
       const z=all(B.n).find(q=>key(q,Hb)===key(a,Hb)&&blocks.every((b,i)=>b.zB.every((v,j)=>dot(q,v)==(ys[i]>>j&1))));
       if(z===undefined||!feasible(z,Es)||cost(z,Es)!==c)throw Error("actual minimizing backfill");witnesses++;
     }
   }
   const nonProductive= (B.k<=2?(()=>{let cnt=0;for(let a of B.T)for(let b of (B.k==1?[a]:B.T.filter(x=>x>=a))){const G=span([a,b]);if(rank(G)>B.k)continue;
      const bound=span([...G,...B.R.filter(P=>P.filter(x=>G.includes(x)).length===1).flat()]);if(rank(bound)<rank(V))throw Error("small guard productive");cnt++}return cnt})():0);
   return {rank:rank(V),Hrank:rank(H),blocks:blocks.map(b=>[b.zB.length,b.gB.length]),nonProductive}
 }
 let seed=8339,rand=()=>{seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed>>>8},T=[];
 for(const [m,k] of [[2,1],[3,1],[2,2],[3,2]]){
   const B=construct(m,k),A=acquire(B);acquired++;
   for(let t=0;t<3;t++){
     let Es=B.R.map((P,i)=>{let hard=t===2&&rand()%19===0;return ev(Basis(P).map(a=>[a,rand()%2]),hard,hard?0:1+rand()%3)})
     if(t===1)Es.push(ev([[B.axes[0][0],0],[B.axes[1][0],1]],false,5)); // cross factor merges two blocks.
     const r=project(B,Es,A.H);tests++;if(t<2)T.push({m,k,maxFlat:A.M.length,projective:A.all,case:t,...r})
   }
 }
 return {tests,components,guardChecks,phaseChecks,witnesses,merges,complete,acquired,T}
}

console.log(JSON.stringify(run()));
