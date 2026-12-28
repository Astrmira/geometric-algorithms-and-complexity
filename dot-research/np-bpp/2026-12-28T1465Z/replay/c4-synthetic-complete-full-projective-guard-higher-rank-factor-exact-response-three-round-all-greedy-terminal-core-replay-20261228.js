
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
   const V=span(T),H=span([...G,...R.filter(P=>P.filter(x=>G.includes(x)).length===1).flat()]);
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
   if(out.length+local.reduce((s,c)=>s+c.length,0)!==Es.length)throw Error("cost overlap/missing")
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
 function bank(guards){let T=new Set(),R=new Map();function add(P){P=span(P);R.set(P.join(','),P);for(const x of P.filter(x=>x))T.add(x)}
   for(const {G,axes} of guards){for(const a of G.filter(x=>x))for(const b of G.filter(x=>x&&x!==a))add([a,b]);for(const a of axes){let u=G.map(g=>a^g);for(let i=0;i<u.length;i++)for(let j=i+1;j<u.length;j++)add([u[i],u[j]])}}
   return {T:[...T].sort((a,b)=>a-b),R:[...R.values()]}
 }

 let T=[];
 const full=(d)=>{let V=span(Array.from({length:d},(_,i)=>1<<i)),R=new Map();
 for(const a of V.filter(x=>x))for(const b of V.filter(x=>x&&x!==a)){const P=span([a,b]);R.set(P.join(","),P)}
 return {T:V.filter(x=>x),R:[...R.values()]}
 };
 let seed=99991,rand=()=>{seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed>>>8};
 for(let t=0;t<60;t++){
   const n=5,B=full(n),G4=span([1,2,4,8]),G3=span([1,2,4]),G2=span([1,2]);
   let Es=B.R.filter((P,i)=>i%5===0).map(P=>ev(n,Basis(P).map(a=>[a,rand()%2]),false,1+rand()%5));
   // add actual full-projective rank3 and rank4 factors, some hard.
   for(let k=0;k<9;k++){
     let r=3+(k%2),B1=[];while(B1.length<r){let v=1+rand()%31;if(!span(B1).includes(v))B1.push(v)}
     let hard=(k%4===0);Es.push(ev(n,B1.map(a=>[a,rand()%2]),hard,hard?0:1+rand()%7));
   }
   const q=project(n,B.T,B.R,Es,G4);if(!q||q.rank!==4)throw Error('project4');
   const r=project(n,q.T,q.R,q.Es,G3);if(!r||r.rank!==3)throw Error('project3');
   const s=project(n,r.T,r.R,r.Es,G2);if(!s||s.rank!==2)throw Error('project2');
   let min=Math.min(...all(n).filter(a=>feasible(a,Es)).map(a=>cost(a,Es)));
   let fin=Math.min(...all(n).filter(a=>feasible(a,s.Es)).map(a=>cost(a,s.Es)));
   if(min!==fin)throw Error('projective iterated exact minimum');
   iterated++;controls++;
 }
 // Full projective structure and higher-rank guard core, exhaustive structural choices.
 let states=0,trans=0,ends=0,coreComplete=0,coreTrials=[];
 function checkCore(B,r,wanted,label){
  const seen=new Set(),terminal=new Set();
  function walk(T,R){
    let V=span(T),id=V.join(",");if(seen.has(id))return;seen.add(id);states++;checkComplete(T,R);coreComplete++;
    let next=[],allG=new Map([["0",[0]]]),queue=[[0]],planes=new Set(R.map(P=>P.join(",")));
    for(let i=0;i<queue.length;i++){let G=queue[i];if(rank(G)>=r)continue;
      for(const a of T)if(!G.includes(a)){let H=span([...G,a]),key=H.join(",");if(!allG.has(key)){allG.set(key,H);queue.push(H)}}
    }
    for(const G of allG.values())if(G.length>1&&G.filter(x=>x).every(x=>T.includes(x))&&G.filter(x=>x).every(x=>G.filter(y=>y&&y!==x).every(y=>planes.has(span([x,y]).join(","))))){
      let H=span([...G,...R.filter(P=>P.filter(x=>G.includes(x)).length===1).flat()]);if(H.length<V.length)next.push(H);
    }
    for(const a of T.filter(a=>!R.some(P=>P.includes(a))))next.push(span(T.filter(x=>x!==a)));
    if(!next.length){terminal.add(id);ends++;return}
    for(const H of next){trans++;walk(T.filter(x=>H.includes(x)),R.filter(P=>sub(P,H)))}
  }
  walk(B.T,B.R);if(terminal.size!==1||[...terminal][0]!==span(wanted).join(","))throw Error("canonical projective core");
  coreTrials.push({label,r,states:seen.size,rank:rank(wanted)});
 }
 checkCore(full(4),3,[],"PG4 rank3 guard");
 checkCore(full(5),3,[1,2,4,8,16],"PG5 rank3 guard obstruction");
 checkCore(full(5),4,[],"PG5 rank4 guard");
 return {controls,productive,completeChecks,phases,witnesses,components,iterated,states,trans,ends,coreComplete,coreTrials}
}

console.log(JSON.stringify(run()));
