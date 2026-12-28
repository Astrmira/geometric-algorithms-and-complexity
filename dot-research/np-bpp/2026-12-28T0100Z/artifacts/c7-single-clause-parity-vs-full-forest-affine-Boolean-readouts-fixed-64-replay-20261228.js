#!/usr/bin/env node
"use strict";
const menu=[],full=[];
for(let bits=0;bits<8;bits++){
 const a=[bits&1,(bits>>1)&1,(bits>>2)&1];
 const elig=a.map((v,i)=>v?i:-1).filter(i=>i>=0);
 for(const i of elig){
   const p=[1,...a,i===0?1:0,i===1?1:0];
   full.push(p);if((3-a.reduce((s,x)=>s+x,0))%2===0)menu.push(p);
 }
}
function det(A){
 if(!A.length)return 1;
 return A[0].reduce((s,a,j)=>s+(j%2?-1:1)*a*det(A.slice(1).map(r=>r.filter((_,k)=>k!==j))),0);
}
const A=menu,delta=det(A),n=A.length,extra=[],valid=[];
for(let m=0;m<64;m++){
 const b=Array.from({length:6},(_,i)=>(m>>i)&1);
 const num=Array.from({length:6},(_,j)=>det(A.map((r,i)=>r.map((x,k)=>k===j?b[i]:x))));
 if(num.some(x=>x%delta))continue;
 const f=num.map(x=>x/delta);
 if(A.some((r,i)=>r.reduce((s,x,j)=>s+x*f[j],0)!==b[i]))throw Error("Cramer");
 valid.push(f);
 if(full.some(row=>{const z=row.reduce((s,x,j)=>s+x*f[j],0);return z!==0&&z!==1;}))
   extra.push(f);
}
console.log(JSON.stringify({det:delta,menu,integerAffineBoolean:valid.length,extra},null,2));
if(Math.abs(delta)!==2||valid.length!==32||extra.length!==12)throw Error("unexpected");
