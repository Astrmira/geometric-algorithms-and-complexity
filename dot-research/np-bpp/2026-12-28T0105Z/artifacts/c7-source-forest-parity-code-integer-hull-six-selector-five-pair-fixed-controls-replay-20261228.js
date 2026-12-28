#!/usr/bin/env node
"use strict";
const sourceCases=[
 {name:"single",n:3,clauses:[[[0,1],[1,1],[2,1]]]},
 {name:"pair_same",n:5,clauses:[[[0,1],[1,1],[2,1]],[[0,1],[3,-1],[4,1]]]},
 {name:"pair_opposite",n:5,clauses:[[[0,1],[1,-1],[2,1]],[[0,-1],[3,1],[4,-1]]]},
 {name:"disjoint_pair",n:6,clauses:[[[0,1],[1,1],[2,-1]],[[3,-1],[4,1],[5,1]]]},
 {name:"chain3",n:7,clauses:[[[0,1],[1,-1],[2,1]],[[2,-1],[3,1],[4,-1]],[[4,1],[5,1],[6,-1]]]},
 {name:"star3",n:7,clauses:[[[0,1],[1,1],[2,-1]],[[0,-1],[3,1],[4,1]],[[0,1],[5,-1],[6,1]]]}
];
const pairCases=[
 {name:"independent_bits",n:2,clauses:[],gadget:1,gates:[["a",0],["a",0,1],["a",1],["p",0],["zero"]]},
 {name:"one_clause_three_selector_gates",n:3,clauses:[[[0,1],[1,-1],[2,1]]],gadget:1,gates:[["h",0,0,1],["h",0,1,1],["h",0,2,1],["s",0,1]]},
 {name:"two_opposite_shared",n:5,clauses:[[[0,1],[1,-1],[2,1]],[[0,-1],[3,1],[4,-1]]],gadget:0,gates:[["h",0,0,1],["s",1,0,1],["a",0]]},
 {name:"three_chain_two_remote_pairs",n:7,clauses:[[[0,1],[1,-1],[2,1]],[[2,-1],[3,1],[4,-1]],[[4,1],[5,1],[6,-1]]],gadget:0,gates:[["h",0,0,1],["s",2,0,1]]},
 {name:"three_star_three_shared_gates",n:7,clauses:[[[0,1],[1,1],[2,-1]],[[0,-1],[3,1],[4,1]],[[0,1],[5,-1],[6,1]]],gadget:0,gates:[["h",0,0,1],["h",1,0,1],["h",2,0,1]]}
];
const sourceOut=[],pairOut=[];
for(const item of sourceCases){
 const {name,n,clauses}=item,m=clauses.length;
 const roots=[],menu=[];
 for(let mask=0;mask<(1<<n);mask++){
  const a=Array.from({length:n},(_,i)=>(mask>>i)&1);
  const elig=clauses.map(c=>c.map(([v,s],i)=>(s===1?a[v]:1-a[v])?i:-1).filter(i=>i>=0));
  if(elig.some(e=>e.length%2!==1))continue;
  roots.push(mask);
  function rec(r,hm){
    if(r===m){menu.push(mask|(hm<<n));return;}
    for(const i of elig[r])rec(r+1,hm|((i===0?1:i===1?2:0)<<(2*r)));
  }
  rec(0,0);
 }
 const origin=roots[0],K=roots.map(x=>x^origin);
 const inter=[];
 for(let v=0;v<n;v++){
  let pair=null;for(const x of K){for(const y of K)if((x&y)===(1<<v)){pair=[x,y];break;}if(pair)break;}
  inter.push(pair!==null);
 }
 const ms=new Set(menu),selunits=[];
 for(let j=0;j<2*m;j++)selunits.push(menu.some(x=>ms.has(x^(1<<(n+j)))));
 if(roots.length!==2**(n-m)||!inter.every(Boolean)||!selunits.every(Boolean))throw Error("hull construction");
 sourceOut.push({name,n,m,rootParityWords:roots.length,actualParitySelectorMenu:menu.length,
   codeIndex:2**m,root2eCertificates:inter.filter(Boolean).length,privateUnitCertificates:selunits.filter(Boolean).length});
}
for(const C of pairCases){
 const {n,clauses,gadget,gates}=C,m=clauses.length,b=n+2*m+gadget,p=gates.length;
 const roots=[],menu=[];
 function gate(tag,a,h,pg){
  const kind=tag[0];if(kind==="zero")return 0;
  let val,com=0;
  if(kind==="a"){val=a[tag[1]];com=tag[2]??0;}
  else if(kind==="p"){val=pg[tag[1]];com=tag[2]??0;}
  else{
   const r=tag[1],i=tag[2],hv=i===2?1-h[2*r]-h[2*r+1]:h[2*r+i];val=hv;
   if(kind==="s"){const [v,sign]=clauses[r][i];val=(sign===1?a[v]:1-a[v])-hv;}com=tag[3]??0;
  }
  return com?1-val:val;
 }
 for(let mask=0;mask<(1<<n);mask++){
  const a=Array.from({length:n},(_,i)=>(mask>>i)&1);
  const elig=clauses.map(c=>c.map(([v,s],i)=>(s===1?a[v]:1-a[v])?i:-1).filter(i=>i>=0));
  if(elig.some(e=>e.length%2!==1))continue;
  roots.push(mask);
  function rec(r,h){
   if(r===m){
    for(let pbits=0;pbits<(1<<gadget);pbits++){
      const pg=Array.from({length:gadget},(_,i)=>(pbits>>i)&1),bbits=[...a,...h,...pg];
      function sr(j,y){
       if(j===p){menu.push([...bbits,...y].reduce((s,x,i)=>s|(x<<i),0));return;}
       sr(j+1,[...y,0]);if(!gate(gates[j],a,h,pg))sr(j+1,[...y,1]);
      }
      sr(0,[]);
    }return;
   }
   for(const i of elig[r])rec(r+1,[...h,i===0?1:0,i===1?1:0]);
  }
  rec(0,[]);
 }
 const ms=new Set(menu),certs=[];
 for(let j=n;j<b+p;j++)certs.push(menu.some(x=>ms.has(x^(1<<j))));
 if(!certs.every(Boolean))throw Error("private coordinate hull");
 pairOut.push({name:C.name,rootParityWords:roots.length,fullParityPairMenu:menu.length,
    privateUnitCertificates:certs.length,failed:certs.filter(x=>!x).length});
}
console.log(JSON.stringify({sourceOut,pairOut},null,2));
