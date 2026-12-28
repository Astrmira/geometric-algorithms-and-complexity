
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
   let large=C.cs.map(i=>G.circuits[i]).find(D=>D.length>b+1);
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
 let runs=0,incompatible=0,steps=0,large=0,small=0,multi=0,rankBound=0,virtualHidden=0,local=0,exactOpts=0,noTernary=0;

 const paid=(G,Es,b)=>{let z=new Set();G.blocks.filter(C=>C.w>b).forEach(C=>C.fs.forEach(i=>z.add(i)));return {z,mass:[...z].reduce((s,i)=>s+Es[i].w,0)}}
 let softRuns=0,largeSteps=0,largeMixed=0,largeBadOnly=0,smallSteps=0,goodSmall=0,badSmall=0,gainChecks=0,monotone=0,positiveB=0,active=0;
 let seed=142353,rand=()=>{seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed>>>8};
 function soft(T,Es,H,HH,b,n){
   const hidden=quotient(T,Es,HH),pstar=paid(hidden,Es,b),eta=pstar.mass,K=span([...HH,...hidden.blocks.filter(C=>C.w>b).flatMap(C=>C.C)]),kk=rank(HH),B=rank(K)-kk;
   if(B>0)positiveB++;
   let H0=H,largeCost=0,smallCost=0,largeI=0,largeK=0,smallN=0,prev=Infinity,steps=0,wasActive=false;
   while(true){
     const G=quotient(T,Es,H),p=paid(G,Es,b);
     if(p.mass>prev)throw Error("nonmonotone actual quotient mass");if(prev<Infinity)monotone++;prev=p.mass;
     if(p.mass<=2*eta){
       if(rank(H)-rank(H0)>largeCost+smallCost||largeCost>2*b*kk+rank(K)||smallCost>(2*b+1)*smallN)throw Error("amortized totals")
       let retained=Es.filter((_,i)=>!p.z.has(i)),x=all(n).find(x=>cost(x,retained)===0);if(x===undefined||cost(x,Es)>p.mass)throw Error("paid actual objective")
       if(wasActive)active++;softRuns++;return
     }
     wasActive=true;steps++;if(steps>n+1)throw Error("rank progression");
     const D=G.circuits.find(D=>D.length>b+1);
     if(D){
       const H1=span([...H,...D]),c=rank(H1)-rank(H),gain=inter(H1,HH)-inter(H,HH),gainK=inter(H1,K)-inter(H,K);
       if(c!==D.length-1||c>gainK+2*b*gain)throw Error("large exceptional rank charge");
       const E=D.filter(a=>K.includes(a));if(E.length===D.length)largeBadOnly++;else if(E.length)largeMixed++;
       largeSteps++;gainChecks++;largeCost+=c;largeI+=gain;largeK+=gainK;H=H1;continue
     }
     const goodMass=[...p.z].filter(i=>!pstar.z.has(i)).reduce((s,i)=>s+Es[i].w,0);if(goodMass*2<=p.mass)throw Error("sample mass")
     let r=rand()%p.mass,id=-1;for(let i of p.z){if(r<Es[i].w){id=i;break}r-=Es[i].w}
     const C=G.blocks.find(C=>C.fs.includes(id)),anchor=Es[id].B.find(a=>!H.includes(a)),W=witness(G,C,Es,b,anchor),H1=span([...H,...W.L]),c=rank(H1)-rank(H),gain=inter(H1,HH)-inter(H,HH);
     if(W.large||c<=0||c>2*b+1)throw Error("small anchor")
     if(!pstar.z.has(id)){if(gain<=0)throw Error("good owner no gain");goodSmall++}else badSmall++;
     smallSteps++;smallN++;smallCost+=c;H=H1;
   }
 }
 function allH(n,k){let Q=[[0]],seen=new Set(["0"]);for(let i=0;i<Q.length;i++)if(rank(Q[i])<k)for(let a=1;a<(1<<n);a++){let H=span([...Q[i],a]),id=H.join(",");if(!seen.has(id)){seen.add(id);Q.push(H)}}return Q}
 let controls=[
 {n:4,T:[1,2,4,8,15]}, {n:5,T:[1,2,4,8,16,31]},
 {n:5,T:[1,2,4,8,16,3,12,27]},{n:4,T:[1,2,4,8,3,6,10,13]}
 ];
 for(const {n,T} of controls)for(let p=0;p<6;p++){
   let t=rand()%(1<<n),Es=T.map(a=>event([a],[1^dot(t,a)],1+rand()%9));
   for(let u=0;u<2;u++){let A=Basis([T[rand()%T.length],T[rand()%T.length],T[rand()%T.length]]),vals=A.map(a=>dot(t,a));vals[0]^=1;Es.push(event(A,vals,1+rand()%4))}
   for(let b=1;b<=3;b++)for(const HH of allH(n,2).filter((_,i)=>i%6===0))soft(T,Es,p%2?[0,T[0]]:[0],HH,b,n)
 }
 // Explicit mixed large circuit: one good pair of original labels, one large exceptional component.
 // D={basis e1..e7, sum all}, hidden H*=span(e1+e2), D good pair e1,e2; all others quotient one bad circuit.
 let n=7,T=all(3).slice(1).map((_,i)=>1<<i);T.push(127);let HH=span([1^2]);
 for(let j=0;j<32;j++){let t=rand()%128,Es=T.map(a=>event([a],[1^dot(t,a)],a===1||a===2?10:1));soft(T,Es,j%2?span([4]):[0],HH,2,n)}
 // Separate small-circuit blocks, weighted gap forces sampled good/bad cases.
 n=9;T=all(10).filter(a=>a&&((a<8)||(a%8===0&&a<64)||(a%64===0)));
 // The actual code uses explicit three rank3 PG dicts (avoid extraneous labels).
 T=[...all(3).slice(1),...all(3).slice(1).map(a=>a<<3),...all(3).slice(1).map(a=>a<<6)];HH=span([1,2,4,8,16,32]);
 for(let j=0;j<48;j++){let t=rand()%512,Es=T.map(a=>event([a],[1^dot(t,a)],a<64?2:1));soft(T,Es,j%2?span([64]):[0],HH,2,n)}
 T=[1,2,4,3,6,8,16,32,24,48,64,128,256,192,384];HH=span([1,2,4,8,16,32]); for(let j=0;j<48;j++){let t=rand()%512,Es=T.map(a=>event([a],[1^dot(t,a)],a<64?2:1));soft(T,Es,j%2?span([64]):[0],HH,2,n)}
 return {softRuns,largeSteps,largeMixed,largeBadOnly,smallSteps,goodSmall,badSmall,gainChecks,monotone,positiveB,active}
}

console.log(JSON.stringify(run()));
