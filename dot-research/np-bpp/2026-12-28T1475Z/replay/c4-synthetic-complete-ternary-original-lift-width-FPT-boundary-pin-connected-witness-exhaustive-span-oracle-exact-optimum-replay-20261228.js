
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
 let seed=541724,rand=()=>{seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed>>>8};
 let controls=[
  construct([[1,2,4]],3),construct([[1,2,4,8]],4),
  construct([[1,2,4],[2,8,16]],5),
  construct([[1,2,4],[2,8],[4,16]],5),
  construct([[1,2],[4,8]],4)
 ],T=[];
 for(let z=0;z<controls.length;z++){
   let B=controls[z];if(!complete(B))throw Error("incomplete source");
   for(let variant=0;variant<3;variant++){
     let Es=B.R.map(P=>{let hard=variant===2&&rand()%7===0,basis=Basis(P);return event(basis,basis.map(a=>rand()%2),hard?0:1+rand()%4,hard)});
     if(variant===1){let A=Basis(B.T.slice(0,Math.min(6,B.T.length)));Es.push(event(A,A.map(a=>rand()%2),3))}
     for(let k=0;k<=2;k++)for(let b=0;b<=4;b++){
       const good=allH(B,k).filter(H=>graph(B,Es,H).comps.every(C=>C.w<=b));oracle++;
       const H=solve(B,Es,b,k,good);
       if(Boolean(H)!==Boolean(good.length))throw Error("acquisition incomplete/false");
       if(H){success++;checkWeight(B,Es,H,b)}else fail++;
     }
   }
 }
 // Strict lift-vs-quotient witness in full PG4 with H rank3.
 const B=construct([[1,2,4,8]],4),H=span([1,2,4]),G=graph(B,[],H);if(G.comps.length!==1||G.comps[0].w!==4||rank([...G.comps[0].C,...H])-rank(H)!==1)throw Error("distinct width");
 return {controls:controls.length*3,oracle,nodes,wit,survival,success,fail,optChecks,localChecks,strict:{quotientRank:1,liftWidth:4}}
}

console.log(JSON.stringify(run()));
