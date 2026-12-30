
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
 function witness(G,C,Es,b){
   let large=C.cs.map(i=>G.circuits[i]).find(D=>D.length>b+1);
   if(large)return {L:span(large),circs:[large],S:large,large:true}
   let seen=new Set(),ci=new Set(),fi=new Set(),q=[],L=[0];
   function addlabel(a){if(!seen.has(a)){seen.add(a);q.push(a)}L=span([...L,a])}
   addlabel(C.C[0]);if(rank(L)>b)return {L,circs:[],S:q,large:false}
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
 function greedy(T,Es,H,HH,b){
   let k=rank(HH),r0=inter(H,HH),old=rank(H);if(!sub(H,HH))incompatible++;
   if(rank(T.filter(a=>HH.includes(a)))<rank(HH))virtualHidden++;
   let Gstar=quotient(T,Es,HH),num=0; if(Gstar.blocks.some(C=>C.w>b))throw Error("bad hidden");
   while(true){
     let G=quotient(T,Es,H),C=G.blocks.find(C=>C.w>b);
     if(!C){if(rank(H)>old+(2*b+1)*(k-r0)||num>k-r0)throw Error("rank cap");runs++;rankBound++;return H}
     if(b===0){const a=C.C[0],Q=span([...H,a]);if(!HH.includes(a))throw Error("b0");H=Q;num++;steps++;continue}
     const W=witness(G,C,Es,b),H1=span([...H,...W.L]),gain=inter(H1,HH)-inter(H,HH),cost=rank(H1)-rank(H);
     if(gain<=0||cost>(2*b+1)*gain)throw Error("no amortized gain");
     if(W.large){large++;
       const D=W.circs[0],groups=new Map();for(const a of D){const i=Gstar.blocks.findIndex(C=>C.C.includes(a)),id=i<0?"k"+a:"c"+i;if(!groups.has(id))groups.set(id,[]);groups.get(id).push(a)}
       const g=groups.size;if(g<2||gain<g-1||cost>2*b*(g-1))throw Error("large circuit comparison")
       for(const S of groups.values()){let t=S.reduce((s,a)=>s^a,0);if(!span([...H,...HH]).includes(t))throw Error("block-decomposed projection");}
     }else {small++;if(rank(W.L)>2*b+1)throw Error("small witness cap")}
     if(gain>1)multi++;steps++;num++;H=H1;
   }
 }
 function exact(T,Es,H,b,n){
   const G=quotient(T,Es,H),inside=Es.filter(E=>sub(E.P,H)),blocks=[];
   for(let C of G.blocks){
     const J=C.A.filter(a=>H.includes(a)),jb=Basis(J),B1=Basis([...jb,...C.A]),zb=B1.slice(jb.length);
     if(B1.length!==C.w||C.w>b)throw Error("lift width")
     const F=C.fs.map(i=>Es[i]),reps=F.map(E=>({w:E.w,hard:E.hard,lit:E.lit.map(([a,z])=>[repr(B1,a),z])}));
     const tab=[];for(let p of all(jb.length)){let best=Infinity,y=0;for(let q of all(zb.length)){let z=p+(q<<jb.length);if(feasible(z,reps)&&cost(z,reps)<best){best=cost(z,reps);y=q}}tab.push({best,y})}
     blocks.push({jb,zb,tab});
   }
   const U=[...Basis(H),...blocks.flatMap(C=>C.zb)];if(U.length!==rank(T)||rank(U)!==rank(T))throw Error("actual quotient split")
   let min=Infinity,best=null;
   for(let a of [...new Map(all(n).map(a=>[key(a,H),a])).values()]){
     let c=feasible(a,inside)?cost(a,inside):Infinity,ys=[];
     for(let block of blocks){let p=0;for(let i=0;i<block.jb.length;i++)if(dot(a,block.jb[i]))p|=1<<i;let t=block.tab[p];c+=t.best;ys.push(t.y)}
     if(c<min){min=c;best={a,ys}}
     local++;
   }
   const truth=Math.min(...all(n).filter(a=>feasible(a,Es)).map(a=>cost(a,Es)));if(min!==truth)throw Error("bad exact projected optimum");
   if(best){const x=all(n).find(x=>key(x,H)===key(best.a,H)&&blocks.every((B,i)=>B.zb.every((z,j)=>dot(x,z)==(best.ys[i]>>j&1))));
     if(x===undefined||!feasible(x,Es)||cost(x,Es)!==min)throw Error("bad witness")}
   exactOpts++;
 }
 function allH(n,k){let Q=[[0]],seen=new Set(["0"]);for(let i=0;i<Q.length;i++)if(rank(Q[i])<k)for(let a=1;a<(1<<n);a++){let H=span([...Q[i],a]),id=H.join(",");if(!seen.has(id)){seen.add(id);Q.push(H)}}return Q}
 let seed=731094,rand=()=>{seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed>>>8};
 let controls=[
   {n:3,T:[1,2,4,7]},
   {n:4,T:[1,2,4,8,15]},
   {n:5,T:[1,2,4,8,16,31]},
   {n:5,T:[1,2,4,8,16,3,12,27]},
   {n:4,T:[1,2,4,8,3,6,10,13]},
   {n:4,T:[1,2,4,8,7,9,11,12]}
 ];
 // Guaranteed large circuit split into three pair groups, hidden rank2 nonzero sums.
 const T0=[1,2,4,8,16,31],HH0=span([1^2,4^8]);
 const es0=T0.map(a=>event([a],[0],1));
 if(quotient(T0,es0,HH0).blocks.some(C=>C.w>2))throw Error("strict circuit comparator");
 greedy(T0,es0,[0],HH0,2);
 for(const {n,T} of controls){
   let tri=0;for(let a of T)for(let b of T)if(a<b&&T.includes(a^b))tri++;
   if(!tri)noTernary++;
   for(let variant=0;variant<4;variant++){
     let Es=T.map(a=>event([a],[rand()%2],1+rand()%5,variant==3&&rand()%9==0));
     if(variant>=1)for(let u=0;u<2;u++){let B=Basis([T[rand()%T.length],T[rand()%T.length],T[rand()%T.length]]);Es.push(event(B,B.map(a=>rand()%2),1+rand()%5,false))}
     const HHs=allH(n,2);
     for(let b=0;b<=3;b++)for(const HH of HHs.filter((_,i)=>i%3==0)){
       if(quotient(T,Es,HH).blocks.every(C=>C.w<=b)){
         for(const H of [[0],span([T[rand()%T.length]])]){
           const Q=greedy(T,Es,H,HH,b);if((rand()%4)==0)exact(T,Es,Q,b,n)
         }
       }
     }
   }
 }
 return {runs,incompatible,steps,large,small,multi,rankBound,virtualHidden,local,exactOpts,noTernary}
}

console.log(JSON.stringify(run()));
