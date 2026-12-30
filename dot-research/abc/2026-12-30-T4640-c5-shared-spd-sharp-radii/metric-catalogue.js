function metricTraceCatalogue(bank,q0){let q=q0.map(BigInt),P=new Set([...C(16,2)].map(mask)),T=new Set([...C(16,3)].map(mask)),zeros=0;
 function block(f,k){let pc0=pc(f);if(pc0===2){P.delete(f);for(let i=0;i<16;i++)if(!(k>>i&1))T.delete(f|1<<i);}else if(pc0===3)T.delete(f);else assert(pc0>=2,'SPD no forbidden singleton');}
 for(let c of bank.circuits){let v=dot(c.R.map(BigInt),q);if(v>=0n)block(c.f,c.m);if(v<=0n)block(c.m^c.f,c.m);if(!v)zeros++;}
 let safe=[],hist=Array(11).fill(0);for(let K of C(16,5)){let n=[...C(5,3)].filter(J=>T.has(mask(J.map(i=>K[i])))).length;hist[n]++;if(!n)safe.push(mask(K));}
 let original=bank.H.map(H=>H.every(i=>!T.has(bank.targets[i].m)));return {P:[...P].sort((a,b)=>a-b),T:[...T].sort((a,b)=>a-b),safe,hist,zeros,original};
}