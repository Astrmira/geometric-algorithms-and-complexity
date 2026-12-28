
// Pure arbitrary affine normal dictionary greedy lift-width tests; no ternary assumptions.
function run(){
 const dot=(a,b)=>{let x=a&b,t=0;while(x){x&=x-1;t^=1}return t}
 const span=xs=>{let S=new Set([0]);for(const x of xs)for(const y of [...S])S.add(x^y);return [...S].sort((a,b)=>a-b)}
 const Basis=xs=>{let b=[],S=[0];for(const x of xs)if(!S.includes(x)){b.push(x);S=span(b)}return b}
 const rank=xs=>Basis(xs).length,sub=(A,B)=>A.every(x=>B.includes(x)),all=n=>Array.from({length:1<<n},(_,i)=>i),key=(a,S)=>S.map(x=>dot(a,x)).join('')
 function repr(B,v){for(let x of all(B.length)){let y=0;for(let j=0;j<B.length;j++)if(x>>j&1)y^=B[j];if(y===v)return x}throw Error("bad repr")}
 function event(B,vals,w,hard=false){return {B,P:span(B),lit:B.map((a,i)=>[a,vals[i]]),w,hard}}
 const hit=(a,E)=>E.lit.every(([x,y])=>dot(a,x)==y),feasible=(a,Es)=>Es.every(E=>!E.hard||!hit(a,E)),cost=(a,Es)=>Es.reduce((s,E)=>s+(!E.hard&&hit(a,E)?E.w:0),0)
 function quotient(T,Es,H){
   const T1=T.filter(a=>!H.includes(a)),hb=Basis(H),B=Basis([...hb,...T]),qb=B.slice(hb.length);
   const circuits=[];
   for(let x of T1.filter(x=>!qb.includes(x))){
     let q=repr(B,x)>>hb.length,D=[x,...qb.filter((_,i)=>q>>i&1)];
     if(D.length<2||!H.includes(D.reduce((s,a)=>s^a,0)))throw Error("bad circuit");
     for(let i=1;i<(1<<D.length)-1;i++){let n=D.reduce((s,a,j)=>s^(i>>j&1?a:0),0);if(H.includes(n))throw Error("nonminimal circuit")}
     circuits.push(D)
   }
   const adj=new Map(T1.map(a=>[a,[]])),CI=new Map(T1.map(a=>[a,[]])),FI=new Map(T1.map(a=>[a,[]]));
   function add(D){for(const a of D)for(const b of D)if(a!==b)adj.get(a).push(b)}
   circuits.forEach((D,i)=>{add(D);D.forEach(a=>CI.get(a).push(i))});
   Es.forEach((E,i)=>{let Q=E.B.filter(a=>!H.includes(a));add(Q);Q.forEach(a=>FI.get(a).push(i))})
   let seen=new Set(),blocks=[];
   for(let a of T1)if(!seen.has(a)){let q=[a];seen.add(a);for(let i=0;i<q.length;i++)for(let b of adj.get(q[i]))if(!seen.has(b)){seen.add(b);q.push(b)}
     let cs=[...new Set(q.flatMap(a=>CI.get(a)))],fs=[...new Set(q.flatMap(a=>FI.get(a)))],A=span([...q,...fs.flatMap(i=>Es[i].B)]);
     blocks.push({C:q,cs,fs,A,w:rank(A)})
   }
   return {blocks,circuits,CI,FI}
 }
 const inter=(H,K)=>rank(H)+rank(K)-rank([...H,...K]);
 function witness(G,C,Es,b,anchor=C.C[0]){
   let large=C.cs.map(i=>G.circuits[i]).find(D=>D.length>2*b);
   if(large)return {L:span(large),circs:[large],S:large,large:true}
   let seen=new Set(),ci=new Set(),fi=new Set(),q=[],L=[0];
   function addlabel(a){if(!seen.has(a)){seen.add(a);q.push(a)}L=span([...L,a])}
   addlabel(anchor);if(rank(L)>b)return {L,circs:[],S:q,large:false}
   for(let i=0;i<q.length;i++){
     let a=q[i];
     for(const j of G.CI.get(a))if(!ci.has(j)){
       ci.add(j);for(const v of G.circuits[j])addlabel(v);
       if(rank(L)>b)return {L,circs:[...ci].map(j=>G.circuits[j]),S:q,large:false}
     }
     for(const j of G.FI.get(a))if(!fi.has(j)){
       fi.add(j);for(const v of Es[j].B){
         if(C.C.includes(v))addlabel(v);else L=span([...L,v]);
         if(rank(L)>b)return {L,circs:[...ci].map(j=>G.circuits[j]),S:q,large:false}
       }
     }
   }throw Error("bad comp no witness")
 }
 

 const paid=(G,Es,b)=>{let z=new Set();G.blocks.filter(C=>C.w>b).forEach(C=>C.fs.forEach(i=>z.add(Es[i].id)));return {z,mass:Es.filter(E=>z.has(E.id)).reduce((s,E)=>s+E.w,0)}}
 let seed=645911,rand=()=>{seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296};
 let runs=0,verified=0,rankactions=0,deleteactions=0,gooddeletes=0,baddeletes=0,smallsteps=0,goodsmall=0,badsmall=0,largerounds=0,potentialChecks=0,monotone=0,activeRuns=0,maxPaidRatio=0,maxRankRatio=0;
 function runmix(T0,Es0,HH,b,n,Hstart=[0]){
   const hidden=quotient(T0,Es0,HH),pstar=paid(hidden,Es0,b),eta=pstar.mass,k=rank(HH);
   if(!eta||!k)return;
   const badlabels=new Set(hidden.blocks.filter(C=>C.w>b).flatMap(C=>C.C)),lambda=eta/(b*k),hiddenBadOwners=pstar.z;
   let H=Hstart,T=[...T0],Es=[...Es0],deleted=0,largeRank=0,smallN=0,prev=Infinity,steps=0,active=false,largeCost=0;
   function free(){T=T.filter(a=>Es.some(E=>E.B.includes(a)))}
   free();
   while(true){
     const G=quotient(T,Es,H),p=paid(G,Es,b);
     if(p.mass>prev)throw Error("bad mass monotonic");if(prev<Infinity)monotone++;prev=p.mass;
     if(p.mass<=2*eta){
       const retained=Es.filter(E=>!p.z.has(E.id));let x=all(n).find(x=>cost(x,retained)===0);
       if(x===undefined||cost(x,Es0)>deleted+p.mass)throw Error("true paid bound");
       if(rank(H)>rank(Hstart)+largeRank+(3*b)*smallN)throw Error("rank cost accounting");
       maxPaidRatio=Math.max(maxPaidRatio,deleted/eta);maxRankRatio=Math.max(maxRankRatio,largeRank/(b*k));
       if(active)activeRuns++;runs++;
       if(largeRank<=32*b*k&&deleted<=32*eta&&smallN<=4*k+64)verified++;
       return
     }
     active=true;
     if(steps++>T0.length+n+2)throw Error("nontermination");
     const D=G.circuits.find(D=>D.length>2*b);
     if(D){
       largerounds++;const H1=span([...H,...D]),c=rank(H1)-rank(H),gain=inter(H1,HH)-inter(H,HH),e=D.filter(n=>badlabels.has(n)).length;
       if(c!==D.length-1||b*gain<D.length-e-b||c+D.length>4*(b*gain+e))throw Error("mixed potential inequality");
       const weights=D.map(n=>Es.filter(E=>E.B.includes(n)).reduce((s,E)=>s+E.w,0));
       if(weights.some(w=>w<=0))throw Error("free label not removed")
       for(const n of D.filter(n=>badlabels.has(n)))if(Es.some(E=>E.B.includes(n)&&!hiddenBadOwners.has(E.id)))throw Error("bad label good factor");
       potentialChecks++;
       let Z=weights.reduce((s,w)=>s+1/w,0),prob=1/(1+lambda*Z);
       if(rand()<prob){rankactions++;largeRank+=c;H=H1}
       else{
         deleteactions++;let r=rand()*Z,j=0;while(j+1<D.length&&r>=1/weights[j]){r-=1/weights[j];j++}
         let n0=D[j],removed=Es.filter(E=>E.B.includes(n0)),cost0=removed.reduce((s,E)=>s+E.w,0);
         if(cost0!==weights[j])throw Error("delete union cost");
         if(badlabels.has(n0)){baddeletes++;if(removed.some(E=>!hiddenBadOwners.has(E.id)))throw Error("potential wrong")}
         else gooddeletes++;
         Es=Es.filter(E=>!E.B.includes(n0));T=T.filter(a=>a!==n0);deleted+=cost0;free()
       }
       continue
     }
     smallN++;smallsteps++;let bad=Es.filter(E=>p.z.has(E.id)),massGood=bad.filter(E=>!hiddenBadOwners.has(E.id)).reduce((s,E)=>s+E.w,0);
     if(massGood*2<=p.mass)throw Error("good mass");
     let r=rand()*p.mass,i=0;while(i+1<bad.length&&r>=bad[i].w){r-=bad[i].w;i++}
     const owner=bad[i],idx=Es.indexOf(owner),C=G.blocks.find(C=>C.fs.includes(idx)),anchor=owner.B.find(a=>!H.includes(a)),W=witness(G,C,Es,b,anchor),H1=span([...H,...W.L]),gain=inter(H1,HH)-inter(H,HH);
     if(W.large||rank(W.L)>3*b||rank(H1)<=rank(H))throw Error("small cap");
     if(!hiddenBadOwners.has(owner.id)){goodsmall++;if(gain<=0)throw Error("small good gain")}else badsmall++;
     H=H1
   }
 }
 // Strict mixed large circuit, two high-weight good labels, many paid low-weight bad labels.
 let T=[1,2,4,8,16,32,64,127],n=7,HH=span([3]);
 for(let j=0;j<160;j++){let t=Math.floor(rand()*128),Es=T.map((a,id)=>({...event([a],[1^dot(t,a)],a===1||a===2?20:1),id}));runmix(T,Es,HH,2,n,j%2?span([4]):[0])}
 // All-good large circuit with virtual hidden pair-sum boundary; eta=0 skipped in this mixed rule.
 // Add one unrelated paid block so eta positive.
 T=[1,2,4,8,16,31,32,64,128,224];n=8;HH=span([3,12]);
 for(let j=0;j<80;j++){let t=Math.floor(rand()*256),Es=T.map((a,id)=>({...event([a],[1^dot(t,a)],a<32?5:1),id}));runmix(T,Es,HH,2,n)}
 // Small fundamental circuits only, actual random good/bad owner samples.
 T=[1,2,4,3,6,8,16,32,24,48,64,128,256,192,384];HH=span([1,2,4,8,16,32]);n=9;
 for(let j=0;j<80;j++){let t=Math.floor(rand()*512),Es=T.map((a,id)=>({...event([a],[1^dot(t,a)],a<64?2:1),id}));runmix(T,Es,HH,2,n,j%2?span([64]):[0])}
 function allH(n,k){let Q=[[0]],seen=new Set(["0"]);for(let i=0;i<Q.length;i++)if(rank(Q[i])<k)for(let a=1;a<(1<<n);a++){let H=span([...Q[i],a]),id=H.join(",");if(!seen.has(id)){seen.add(id);Q.push(H)}}return Q}
 for(const X of [{n:4,T:[1,2,4,8,15]},{n:5,T:[1,2,4,8,16,31]},{n:5,T:[1,2,4,8,16,3,12,27]}]){
   for(let j=0;j<8;j++){let t=Math.floor(rand()*(1<<X.n)),Es=X.T.map(a=>event([a],[1^dot(t,a)],1+Math.floor(rand()*7)));
     for(let k=0;k<2;k++){let A=Basis([X.T[Math.floor(rand()*X.T.length)],X.T[Math.floor(rand()*X.T.length)]]),vals=A.map(a=>dot(t,a));vals[0]^=1;Es.push(event(A,vals,1+Math.floor(rand()*5)))}
     Es=Es.map((E,id)=>({...E,id}));
     for(let HH of allH(X.n,2).filter((_,j)=>j%6===1))for(let b=1;b<=2;b++)runmix(X.T,Es,HH,b,X.n)
   }
 }
 return {runs,verified,rankactions,deleteactions,gooddeletes,baddeletes,smallsteps,goodsmall,badsmall,largerounds,potentialChecks,monotone,activeRuns,maxPaidRatio,maxRankRatio}

}

console.log(JSON.stringify(run()));
