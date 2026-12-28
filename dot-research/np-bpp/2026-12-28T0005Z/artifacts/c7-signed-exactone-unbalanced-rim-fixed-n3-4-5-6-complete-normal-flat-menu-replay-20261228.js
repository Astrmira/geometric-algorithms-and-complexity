#!/usr/bin/env node
"use strict";
const results=[];
for(const n of [3,4,5,6]){
 const p=1000003, mod=x=>((x%p)+p)%p;
 const pow=(a,b)=>{let r=1;while(b){if(b&1)r=r*a%p;a=a*a%p;b=Math.floor(b/2)}return r};
 const units=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j?1:0));
 const edges=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>j===i?1:j===(i+1)%n?(i===n-1?1:-1):0));
 const V=[...units,...edges].map(v=>v.map(mod));
 // All integer minors ≤6^3=216<p; rational/modular ranks and closures agree.
 function rref(rows){
   const A=rows.map(r=>[...r]);let r=0;
   for(let j=0;j<n;j++){
     let k=r;while(k<A.length&&!A[k][j])k++;if(k===A.length)continue;
     [A[r],A[k]]=[A[k],A[r]];
     const inv=pow(A[r][j],p-2);A[r]=A[r].map(x=>x*inv%p);
     for(let i=0;i<A.length;i++)if(i!==r&&A[i][j]){
       const x=A[i][j];A[i]=A[i].map((a,t)=>mod(a-x*A[r][t]));
     }
     r++;
   }
   return A.slice(0,r);
 }
 const flats=new Map();
 for(let mask=0;mask<(1<<(2*n));mask++){
   const R=rref(V.filter((_,i)=>(mask>>i)&1));
   const key=JSON.stringify(R);if(!flats.has(key))flats.set(key,R);
 }
 let counts=Array(n+1).fill(0),stable=0,failed=[];
 for(const R of flats.values()){
  const r=R.length;counts[r]++;
  const C=V.map((v,i)=>rref([...R,v]).length===r?i:-1).filter(i=>i>=0);
  if(r===n)continue;
  const A=C.filter(i=>i<n),Aset=new Set(A);
  const Es=C.filter(i=>i>=n).map(i=>i-n);
  const inside=Es.filter(i=>Aset.has(i)&&Aset.has((i+1)%n));
  const outside=Es.filter(i=>!Aset.has(i)&&!Aset.has((i+1)%n));
  if(inside.length+outside.length!==Es.length)throw Error("crossing");
  const J=[...A,...outside.map(i=>i+n)];
  if(J.length!==r||rref(J.map(i=>V[i])).length!==r)throw Error("basis rank");
  let menu=[];
  for(let mask=0;mask<(1<<r);mask++){
    const x=Array(n).fill(null),u=Array(n).fill(null);
    J.forEach((id,j)=>{if(id<n)x[id]=(mask>>j)&1;else u[id-n]=(mask>>j)&1;});
    let ok=true;
    for(const i of inside){
      const a=x[i]+(i===n-1?1:-1)*x[(i+1)%n];
      if(a!==0&&a!==1){ok=false;break;}
    }
    if(!ok)continue;
    // Actual independent integer path-potential extension, root0 per unanchored component.
    for(let root=0;root<n;root++)if(x[root]===null){
      x[root]=0;let change=true;
      while(change){change=false;
        for(const i of outside){
          const j=(i+1)%n,s=i===n-1?1:-1;
          if(x[i]!==null&&x[j]===null){x[j]=(u[i]-x[i])*s;change=true;}
          else if(x[i]===null&&x[j]!==null){x[i]=u[i]-s*x[j];change=true;}
        }
      }
    }
    for(const i of outside)if(x[i]+(i===n-1?1:-1)*x[(i+1)%n]!==u[i])throw Error("extension");
    menu.push(mask);
  }
  const ms=new Set(menu);
  if(!menu.length||!Array.from({length:r},(_,j)=>menu.some(m=>ms.has(m^(1<<j)))).every(Boolean))
    failed.push({r,C,J,menu});
  else stable++;
 }
 let fullMenu=[];
 for(let mask=0;mask<(1<<n);mask++){
   const bits=Array.from({length:n},(_,i)=>(mask>>i)&1);
   if(edges.every(row=>{const z=row.reduce((s,a,i)=>s+a*bits[i],0);return z===0||z===1}))
     fullMenu.push(bits.join(""));
 }
 results.push({n,counts,properStable:stable,failed,fullMenu});
}
console.log(JSON.stringify(results,null,2));
const expected=[[1,6,9,1],[1,8,20,16,1],[1,10,35,50,25,1],[1,12,54,112,105,36,1]];
for(let j=0;j<results.length;j++){
 const r=results[j];
 if(JSON.stringify(r.counts)!==JSON.stringify(expected[j])||r.failed.length||
    r.fullMenu.join(",")!==Array.from({length:r.n},(_,k)=>"1".repeat(k)+"0".repeat(r.n-k)).join(","))
   throw Error("unexpected fixed replay");
}
