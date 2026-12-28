
// Pure complete ternary lift-width acquisition checks; no physical input.
function run(){
 const dot=(a,b)=>{let x=a&b,t=0;while(x){x&=x-1;t^=1}return t}
 const span=xs=>{let S=new Set([0]);for(const x of xs)for(const y of [...S])S.add(x^y);return [...S].sort((a,b)=>a-b)}
 const Basis=xs=>{let b=[],S=[0];for(const x of xs)if(!S.includes(x)){b.push(x);S=span(b)}return b}
 const rank=xs=>Basis(xs).length,sub=(A,B)=>A.every(x=>B.includes(x)),all=n=>Array.from({length:1<<n},(_,i)=>i),key=(a,S)=>S.map(x=>dot(a,x)).join('')
 function event(B,vals,w,hard=false){return {B,P:span(B),lit:B.map((a,i)=>[a,vals[i]]),w,hard}}
 const hit=(a,E)=>E.lit.every(([x,y])=>dot(a,x)==y),feasible=(a,Es)=>Es.every(E=>!E.hard||!hit(a,E)),cost=(a,Es)=>Es.reduce((s,E)=>s+(!E.hard&&hit(a,E)?E.w:0),0)
 function construct(Us,n){
   let T=new Set(),R=new Map();for(const B of Us){const U=span(B);for(let a of U.filter(x=>x)){T.add(a);for(let b of U.filter(x=>x&&x!==a)){const P=span([a,b]);R.set(P.join(","),P)}}}
   return {n,T:[...T].sort((a,b)=>a-b),R:[...R.values()]}
 }
 function complete(B){let piv=new Map();for(const P of B.R){let x=0n;for(let a of P.filter(x=>x))x^=1n<<BigInt(B.T.indexOf(a));while(x){let j=x.toString(2).length-1,s=piv.get(j);if(s===undefined){piv.set(j,x);break}x^=s}}
   return piv.size===B.T.length-rank(B.T)}
 function graph(B,Es,H){
   const T=B.T.filter(a=>!H.includes(a)),adj=new Map(T.map(a=>[a,[]])),factors=new Map(T.map(a=>[a,[]]));
   function add(E){for(let a of E)for(let b of E)if(a!==b)adj.get(a).push(b)}
   for(const P of B.R)add(P.filter(a=>a&&!H.includes(a)));
   for(let i=0;i<Es.length;i++){let E=Es[i].B.filter(a=>!H.includes(a));add(E);for(let a of E)factors.get(a).push(i)}
   let comps=[],seen=new Set();
   for(let a of T)if(!seen.has(a)){let q=[a];seen.add(a);for(let i=0;i<q.length;i++)for(let b of adj.get(q[i]))if(!seen.has(b)){seen.add(b);q.push(b)}
      const fs=[...new Set(q.flatMap(a=>factors.get(a)))],w=rank([...q,...fs.flatMap(i=>Es[i].B)]);comps.push({C:q,fs,w})}
   return {comps,adj,factors}
 }
 let nodes=0,wit=0,survival=0,success=0,fail=0,oracle=0,optChecks=0,localChecks=0;
 function witness(B,Es,H,G,C,b,anchor=C.C[0]){
   let q=[anchor],seen=new Set([anchor]),S=[],V=[0],checked=new Set();
   function add(a){V=span([...V,a]);return Math.log2(V.length)>b}
   for(let i=0;i<q.length;i++){
     let a=q[i];S.push(a);if(add(a))return S;
     for(let f of G.factors.get(a))if(!checked.has(f)){checked.add(f);for(let n of Es[f].B)if(add(n))return S}
     for(let a1 of G.adj.get(a))if(!seen.has(a1)){seen.add(a1);q.push(a1)}
   }
   throw Error("no actual witness on bad block")
 }
 function solve(B,Es,b,k,allGood){
   const seen=new Set();
   function dfs(H){
     let id=H.join(",");if(seen.has(id))return null;seen.add(id);nodes++;
     let G=graph(B,Es,H),C=G.comps.find(C=>C.w>b);
     if(!C)return H;
     if(rank(H)===k)return null;
     let S=witness(B,Es,H,G,C,b);wit++;
     if(S.length>2**(b+1)-1||S.some(a=>H.includes(a)))throw Error("witness bound");
     for(let HH of allGood.filter(HH=>sub(H,HH))){if(!S.some(a=>HH.includes(a)))throw Error("survival failed");survival++}
     for(let a of S){let h=span([...H,a]),r=dfs(h);if(r)return r}
     return null
   }return dfs([0])
 }
 function allH(B,k){
   let Q=[[0]],seen=new Set(["0"]);for(let i=0;i<Q.length;i++)if(rank(Q[i])<k)for(let a of B.T){let H=span([...Q[i],a]),id=H.join(",");if(!seen.has(id)){seen.add(id);Q.push(H)}}
   return Q
 }
 function repr(B,v){for(let x of all(B.length)){let y=0;for(let j=0;j<B.length;j++)if(x>>j&1)y^=B[j];if(y==v)return x}throw Error("bad repr")}
 function checkWeight(B,Es,H,b){
   const G=graph(B,Es,H),inside=Es.filter(E=>sub(E.P,H)),blocks=[];
   for(let C of G.comps){
     const A=span([...C.C,...C.fs.flatMap(i=>Es[i].B)]),J=A.filter(a=>H.includes(a)),jb=Basis(J),B1=Basis([...jb,...A]),zb=B1.slice(jb.length);
     if(B1.length!==C.w||C.w>b)throw Error("lift width")
     const F=C.fs.map(i=>Es[i]),g=F.map(E=>({w:E.w,hard:E.hard,lit:E.lit.map(([a,z])=>[repr(B1,a),z])}));
     const tab=[];for(let p of all(jb.length)){let best=Infinity,y=0;for(let q of all(zb.length)){let z=p+(q<<jb.length);if(feasible(z,g)&&cost(z,g)<best){best=cost(z,g);y=q}}tab.push({best,y})}
     blocks.push({jb,zb,tab});
   }
   const U=[...Basis(H),...blocks.flatMap(B=>B.zb)];if(rank(U)!==rank(B.T)||U.length!==rank(B.T))throw Error("bad private split")
   let min=Infinity,best=null;
   for(let a of [...new Map(all(B.n).map(a=>[key(a,H),a])).values()]){
     let c=feasible(a,inside)?cost(a,inside):Infinity,ys=[];
     for(let block of blocks){let p=0;for(let i=0;i<block.jb.length;i++)if(dot(a,block.jb[i]))p|=1<<i;let t=block.tab[p];c+=t.best;ys.push(t.y)}
     if(c<min){min=c;best={a,ys}}
     localChecks++;
   }
   let actual=Math.min(...all(B.n).filter(a=>feasible(a,Es)).map(a=>cost(a,Es)));if(min!==actual)throw Error("bad optimum")
   if(best){let x=all(B.n).find(x=>key(x,H)===key(best.a,H)&&blocks.every((B,i)=>B.zb.every((z,j)=>dot(x,z)==(best.ys[i]>>j&1))));
     if(x===undefined||!feasible(x,Es)||cost(x,Es)!==min)throw Error("bad exact word")}
   optChecks++;
 }

 let seed=621375,rand=()=>{seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed>>>8};
 let controls=[
  construct([[1,2,4]],3),construct([[1,2,4,8]],4),
  construct([[1,2,4],[2,8,16]],5),
  construct([[1,2,4],[2,8],[4,16]],5),
  construct([[1,2],[4,8]],4)
 ];
 const intersection=(A,B)=>rank(A)+rank(B)-rank([...A,...B]);
 let exactRuns=0,incompatible=0,gains=0,softRuns=0,softSteps=0,softGood=0,softBad=0,softActive=0,softBound=0,softChecks=0;
 function greedy(B,Es,H,HH,b){
   const old=rank(H),k=rank(HH),initialIntersection=intersection(H,HH);let steps=0;
   if(!sub(H,HH))incompatible++;
   while(true){
     const G=graph(B,Es,H),C=G.comps.find(C=>C.w>b);
     if(!C){if(steps>k-initialIntersection||rank(H)>old+(b+1)*steps)throw Error("greedy bicriteria bound");exactRuns++;return H}
     const S=witness(B,Es,H,G,C,b),H1=span([...H,...S]);
     if(!S.some(a=>HH.includes(a))||intersection(H1,HH)<=intersection(H,HH)||rank(H1)-rank(H)>b+1)throw Error("greedy intersection");
     H=H1;gains++;steps++;if(steps>k+1)throw Error("greedy no progress")
   }
 }
 function paid(B,Es,G,b){let z=new Set();for(const C of G.comps)if(C.w>b)C.fs.forEach(i=>z.add(i));let mass=[...z].reduce((s,i)=>s+Es[i].w,0);return {z,mass}}
 function soft(B,Es,H,HH,b){
   const hidden=paid(B,Es,graph(B,Es,HH),b),eta=hidden.mass,old=rank(H);let steps=0,good=0,prev=Infinity,active=false;
   while(true){
     const G=graph(B,Es,H),p=paid(B,Es,G,b);
     if(p.mass>prev)throw Error("soft mass not monotone");prev=p.mass;
     if(p.mass<=2*eta){
       if(rank(H)>old+(b+1)*steps)throw Error("soft rank bound");
       let retained=Es.filter((_,i)=>!p.z.has(i)),best=Math.min(...all(B.n).map(a=>cost(a,retained)));
       if(best!==0)throw Error("fixture not zero");
       let x=all(B.n).find(a=>cost(a,retained)===0);
       if(cost(x,Es)>2*eta)throw Error("paid upper");
       softRuns++;if(active)softActive++;softBound++;return
     }
     active=true;
     if(steps>=rank(B.T)+3)throw Error("soft cap not reached"); // every actual addition increases rank, cap only for small oracle.
     let goodMass=[...p.z].filter(i=>!hidden.z.has(i)).reduce((s,i)=>s+Es[i].w,0);if(goodMass*2<=p.mass)throw Error("good mass");
     let r=rand()%p.mass,owner=-1;for(const i of p.z){if(r<Es[i].w){owner=i;break}r-=Es[i].w}
     if(owner<0)throw Error("sampling");
     let C=G.comps.find(C=>C.fs.includes(owner)),anchor=Es[owner].B.find(a=>!H.includes(a)),S=witness(B,Es,H,G,C,b,anchor),H1=span([...H,...S]);
     if(!hidden.z.has(owner)){softGood++;good++;if(!S.some(a=>HH.includes(a))||intersection(H1,HH)<=intersection(H,HH))throw Error("soft good gain")}
     else softBad++;
     if(rank(H1)<=rank(H)||rank(H1)-rank(H)>b+1)throw Error("soft rank progress")
     H=H1;softSteps++;steps++;softChecks++;
   }
 }
 for(const B of controls){
   if(!complete(B))throw Error("bad structure");
   for(let variant=0;variant<3;variant++){
     let t=rand()%(1<<B.n);
     let Es=B.R.map((P,i)=>{let A=Basis(P),vals=A.map(a=>dot(t,a));vals[rand()%vals.length]^=1;return event(A,vals,1+rand()%8,false)});
     if(variant===1){let A=Basis(B.T.slice(0,Math.min(6,B.T.length))),vals=A.map(a=>dot(t,a));vals[0]^=1;Es.push(event(A,vals,9))}
     const choices=allH(B,2),starts=allH(B,1);
     for(let b=1;b<=3;b++)for(const HH of choices){
       const good=graph(B,Es,HH).comps.every(C=>C.w<=b);
       if(good)for(const H of starts)greedy(B,Es,H,HH,b);
       // Sample actual soft trial on fixed sparse subset of compatible/incompatible starts.
       if((rand()%3)==0)for(const H of starts.slice(0,3))soft(B,Es,H,HH,b);
     }
   }
 }
 const P=construct([[1,2,4],[8,16,32],[64,128,256]],9),HH=span([1,2,4,8,16,32]); if(!complete(P))throw Error('soft disjoint completeness');
 for(let j=0;j<48;j++){let t=rand()%512,Es=P.R.map(R=>{let A=Basis(R),vals=A.map(a=>dot(t,a));vals[rand()%vals.length]^=1;return event(A,vals,A.every(a=>HH.includes(a))?2:1,false)});soft(P,Es,j%2?span([64]):[0],HH,2)}
 return {exactRuns,incompatible,gains,softRuns,softSteps,softGood,softBad,softActive,softBound,softChecks}
}

console.log(JSON.stringify(run()));
