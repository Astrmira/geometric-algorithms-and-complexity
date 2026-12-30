
// Pure complete represented ternary banks. No physical input.
function run(){
 const dot=(a,b)=>{let x=a&b,t=0;while(x){x&=x-1;t^=1}return t}
 const span=xs=>{let S=new Set([0]);for(const x of xs)for(const y of [...S])S.add(x^y);return [...S].sort((a,b)=>a-b)}
 const Basis=xs=>{let b=[],S=[0];for(const x of xs)if(!S.includes(x)){b.push(x);S=span(b)}return b}
 const rank=xs=>Basis(xs).length,sub=(A,B)=>A.every(x=>B.includes(x))
 const all=n=>Array.from({length:1<<n},(_,i)=>i)
 const key=(a,S)=>S.map(x=>dot(a,x)).join('')
 const hit=(a,E)=>E.lit.every(([x,y])=>dot(a,x)==y)
 const feasible=(a,Es)=>Es.every(E=>!E.hard||!hit(a,E))
 const cost=(a,Es)=>Es.reduce((s,E)=>s+(!E.hard&&hit(a,E)?E.w:0),0)
 const ev=(n,lit,hard,w)=>{
   const P=span(lit.map(e=>e[0])),a=all(n).find(a=>lit.every(([x,y])=>dot(a,x)==y));if(a===undefined)return null
   return {P,lit,values:P.map(x=>dot(a,x)),hard,w}
 }
 const relationRank=(T,planes)=>{
   // BigInt bit elimination supports full dictionary.
   let piv=new Map();for(const P of planes){let x=0n;for(const a of P.filter(x=>x)){let j=T.indexOf(a);if(j<0)throw Error("absent label");x^=1n<<BigInt(j)}
     while(x){let j=x.toString(2).length-1,s=piv.get(j);if(s===undefined){piv.set(j,x);break}x^=s}
   }return piv.size
 };
 const checkComplete=(T,R)=>{if(relationRank(T,R)!==T.length-rank(T))throw Error("incomplete")}
 let controls=0,productive=0,completeChecks=0,phases=0,witnesses=0,iterated=0,components=0;
 function project(n,T,R,Es,G){
   checkComplete(T,R);completeChecks++;
   const V=span(T);
   const TG=T.filter(x=>G.includes(x)),RG=R.filter(P=>sub(P,G));
   checkComplete(TG,RG);completeChecks++;
   if(rank(TG)!==rank(G))throw Error("guard not actual generated");
   for(const E of Es)if(rank(T.filter(x=>E.P.includes(x)))!==rank(E.P))throw Error("factor not actual generated");
   const H=span([...G,...R.filter(P=>P.filter(x=>G.includes(x)).length===1).flat(),...Es.filter(E=>rank([...E.P,...G])-rank(G)>=2).flatMap(E=>E.P)]);
   if(H.length===V.length)return null;productive++;
   const Tin=T.filter(x=>H.includes(x)),Tout=T.filter(x=>!H.includes(x)),ret=R.filter(P=>sub(P,H)),aff=R.filter(P=>!sub(P,H));
   const nbr=new Map(Tout.map(x=>[x,[]]));
   for(const P of aff){const v=P.filter(x=>x&&!H.includes(x)),g=P.find(x=>x&&H.includes(x));
     if(v.length!==2||!G.includes(g)||(v[0]^v[1])!==g)throw Error("affected triple");
     nbr.get(v[0]).push(v[1]);nbr.get(v[1]).push(v[0]);
   }
   const Seen=new Set(),C=[];
   for(const a of Tout)if(!Seen.has(a)){let q=[a];Seen.add(a);for(let i=0;i<q.length;i++)for(const y of nbr.get(q[i]))if(!Seen.has(y)){Seen.add(y);q.push(y)}
     if(q.length>G.length||!q.every(v=>G.includes(v^a)))throw Error("coset");C.push(q);components++;
   }
   if(rank([...Basis(H),...C.map(c=>c[0])])!==rank(V)||C.length!==rank(V)-rank(H))throw Error("axes");
   // Partition factor owners.
   const out=Es.filter(E=>sub(E.P,H)),local=C.map(c=>Es.filter(E=>!sub(E.P,H)&&E.P.filter(x=>!H.includes(x)).some(x=>c.includes(x))));
   if(out.length+local.reduce((s,c)=>s+c.length,0)!==Es.length)throw Error("cost overlap/missing");
   for(const E of Es.filter(E=>!sub(E.P,H)))if(rank([...E.P,...G])-rank(G)!==1||!sub(E.P.filter(x=>H.includes(x)),G))throw Error("nonlocal factor");
   const gp=[...new Map(all(n).map(a=>[key(a,G),a])).values()],respons=[];
   for(const p of gp){
     let total=0,hard=false,ts=[];
     for(let j=0;j<C.length;j++){
       const a=C[j][0],opts=[];
       for(let y=0;y<=1;y++){
         // one test functional on G + anchor, extend arbitrarily; cost depends only on this.
         const q=all(n).find(q=>key(q,G)===key(p,G)&&dot(q,a)===y);
         if(q===undefined)throw Error("missing comp phase")
         if(feasible(q,local[j]))opts.push([cost(q,local[j]),y]);
       }
       if(!opts.length){hard=true;break}
       opts.sort((x,y)=>x[0]-y[0]);total+=opts[0][0];ts.push(opts[0][1]);
     }
     if(hard||total){const E=ev(n,Basis(G).map(g=>[g,dot(p,g)]),hard,hard?0:total);out.push(E)}
     respons.push({p:key(p,G),hard,total,ts});
   }
   const P=all(n).filter(a=>feasible(a,Es));
   for(const a of [...new Map(all(n).map(a=>[key(a,H),a])).values()]){
     const old=P.filter(x=>key(x,H)===key(a,H)),min=old.length?Math.min(...old.map(x=>cost(x,Es))):Infinity;
     const res=feasible(a,out)?cost(a,out):Infinity;if(min!==res)throw Error("minimum mismatch");phases++;
     if(res<Infinity){const r=respons.find(p=>p.p===key(a,G)),q=all(n).find(q=>key(q,H)===key(a,H)&&C.every((c,i)=>dot(q,c[0])===r.ts[i]));
       if(q===undefined||!feasible(q,Es)||cost(q,Es)!==res)throw Error("bad exact backfill");witnesses++;
     }
   }
   checkComplete(Tin,ret);completeChecks++;
   return {T:Tin,R:ret,Es:out,rank:rank(H),response:respons,components:C.length}
 }

 function make(Gblocks,axes){
  const G=span(Gblocks.flat()),L=new Set(),T=new Set(),R=new Map();
  function add(P){P=span(P);R.set(P.join(","),P);for(const a of P.filter(x=>x))T.add(a)}
  for(const b of Gblocks){const P=span(b);for(const u of P.filter(x=>x))L.add(u);add(P)}
  for(const a of axes){const C=G.map(g=>g^a);for(const u of C)for(const v of C)if(u<v&&L.has(u^v))add([u,v])}
  return {G,L,T:[...T].sort((a,b)=>a-b),R:[...R.values()]}
 }
 function checkProjective(B){
  const V=span(B.T),T=new Set(B.T),planes=new Set(B.R.map(P=>P.join(","))),queue=[[0]],seen=new Set(["0"]);let prod=0,max=0,num=0;
  for(let i=0;i<queue.length;i++){const G=queue[i];for(const a of T)if(!G.includes(a)){
    const H=span([...G,a]),key=H.join(",");
    if(!seen.has(key)&&H.every(x=>!x||T.has(x))&&H.filter(x=>x).every(x=>H.filter(y=>y&&y!==x).every(y=>planes.has(span([x,y]).join(","))))){seen.add(key);queue.push(H)}
  }}
  for(const G of queue)if(G.length>1){num++;max=Math.max(max,rank(G));const H=span([...G,...B.R.filter(P=>P.filter(x=>G.includes(x)).length===1).flat()]);
   if(H.length<V.length)prod++;
  }return {num,max,prod}
 }
 let summary=[];
 for(let m=1;m<=3;m++){
   const n=4+m,B=make([[1,2],[4,8]],Array.from({length:m},(_,i)=>1<<(4+i))),P=checkProjective(B);
   if(P.prod)throw Error("productive projective found");
   const Es=B.R.map(P=>ev(n,Basis(P).map(a=>[a,0]),false,1));
   const r=project(n,B.T,B.R,Es,B.G);if(!r||r.rank!==4||r.components!==m)throw Error("nonprojective strict")
   let obj=[...new Map(all(n).map(a=>[key(a,B.G),a])).values()].map(a=>cost(a,r.Es)).sort((a,b)=>a-b);
   const expected=[2,...Array(9).fill(8*m),...Array(6).fill(16*m+1)];
   if(obj.join(",")!==expected.join(","))throw Error("strict response");
   summary.push({m,...P,rank:n,min:obj[0],response:obj});controls++;
 }
 let seed=70933,rand=()=>{seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed>>>8}
 for(let p=0;p<24;p++){
   const n=7,B=make([[1,2],[4,8]],[16,32,64]);
   const Es=B.R.map(P=>{const H=p>=12&&rand()%23===0;return ev(n,Basis(P).map(a=>[a,rand()%2]),H,H?0:1+rand()%5)});
   // Factor spans two quotient axes: both axes MUST be kept in the boundary.
   Es.push(ev(n,[16,32].map(a=>[a,rand()%2]),false,6));
   // Nonprojective local rank3/4 factors attached solely to third quotient axis.
   Es.push(ev(n,[64,1,4].map(a=>[a,rand()%2]),false,7));
   Es.push(ev(n,[64,2,4,8].map(a=>[a,rand()%2]),false,8));
   const r=project(n,B.T,B.R,Es,B.G);if(!r||r.rank!==6||r.components!==1)throw Error("factor aware H");
   controls++;
 }
 return {controls,productive,completeChecks,phases,witnesses,components,summary}
}

console.log(JSON.stringify(run()));
