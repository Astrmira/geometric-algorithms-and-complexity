"use strict";
const fs=require("fs");
const exact=function exact(Ps,makeWitness=true){
 const P=Ps.map(p=>p.map(BigInt)),n=P.length,T=new Map(),holes=[],quadDetails=[],counts=[0,0,0,0,0,0],dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n),sub=(a,b)=>a.map((x,i)=>x-b[i]),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],abs=x=>x<0n?-x:x;
 let minDet=null,minPower=null,nq=0,np=0,deg=0,near=0;
 for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)for(let c=b+1;c<n;c++)for(let d=c+1;d<n;d++){
  const ids=[a,b,c,d],base=P[a],r=[b,c,d].map(i=>sub(P[i],base)),co=[cross(r[1],r[2]),cross(r[2],r[0]),cross(r[0],r[1])],d0=dot(r[0],co[0]);
  nq++;if(!d0){deg++;continue}
  const sign=d0>0n?1n:-1n,D=d0*sign,N=[0,1,2].map(k=>sign*r.reduce((s,v,i)=>s+dot(v,v)*co[i][k],0n));
  if(minDet===null||D<minDet)minDet=D;
  const R=[],inside=[],outside=[];
  for(let i=0;i<n;i++){const w=sub(P[i],base);R[i]=D*dot(w,w)-dot(N,w);if(ids.includes(i)) {if(R[i]!==0n)throw Error("Cramer");continue;}np++;if(R[i]===0n)near++;else if(minPower===null||abs(R[i])<minPower)minPower=abs(R[i]);if(R[i]<0n)inside.push(i);else outside.push(i)}
  counts[Math.min(inside.length,5)]++;
  if(inside.length>2)continue;
  for(let m=1;m<15;m++){let I=ids.filter((_,j)=>m&(1<<j));if(I.length+inside.length!==3)continue;
   const L=[...inside,...I].sort((x,y)=>x-y),key=L.join(",");if(T.has(key))continue;
   let row={labels:L,ties:ids,inside};
   if(makeWitness){
    const val=ids.map(i=>I.includes(i)?1n:0n),V=[0,1,2].map(k=>sign*co.reduce((s,v,i)=>s+(val[i+1]-val[0])*v[k],0n));
    let M=1n;
    for(let i=0;i<n;i++)if(!ids.includes(i)){if(!R[i])throw Error("cosphere");const w=sub(P[i],base),bound=(abs(dot(V,w))+D)/abs(R[i])+1n;if(bound>M)M=bound}
    const A=2n*M*D,B=N.map((v,i)=>2n*(M*v+V[i])),C=D*(2n*val[0]-1n),powers=P.map(q=>{let w=sub(q,base);return A*dot(w,w)-dot(B,w)-C;});
    if(powers.some((x,i)=>!x||((x<0n)!==L.includes(i))))throw Error("witness "+key);
    row.witness={origin:a,A:String(A),B:B.map(String),C:String(C),margin:String(powers.reduce((s,x)=>s===null||abs(x)<s?abs(x):s,null))}
   }
   T.set(key,row);
  }
 }
 if(deg||near)return {deg,near,nq,np};
 for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)for(let c=b+1;c<n;c++)for(let d=c+1;d<n;d++)for(let e=d+1;e<n;e++){const S=[a,b,c,d,e];let hit=false;for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)for(let k=j+1;k<5;k++)if(T.has([S[i],S[j],S[k]].join(",")))hit=true;if(!hit)holes.push(S)}
 return {n,nq,np,minDet:String(minDet),minPower:String(minPower),counts,traceCount:T.size,holes,witnesses:[...T.values()].sort((a,b)=>a.labels.join(",").localeCompare(b.labels.join(",")))};
};
const bank=JSON.parse(fs.readFileSync(process.argv[2]||"controls.json","utf8"));
for(const b of bank){let P=b.low,h=b.half;for(let i=0;i<7;i++)if(!(P[i][0]+h[i]<P[i+1][0]+h[i+1]))throw Error("order");for(let i=0;i<8;i++)for(let j=i+1;j<8;j++)for(let k=j+1;k<8;k++)if(!((P[j][1]-P[i][1])*(P[k][2]-P[i][2])-(P[j][2]-P[i][2])*(P[k][1]-P[i][1])))throw Error("projection");const R=exact(P.slice(0,6),false);if(R.deg||R.near||R.witnesses.some(w=>w.labels.join(",")===b.selected.slice(0,3).join(",")))throw Error("pure triple");if(b.selected.slice(3).join(",")!=="14,15")throw Error("selection");const Q=exact(b.perturbed,false);if(Q.deg||Q.near||!Q.holes.some(s=>s.join(",")===b.selected.join(","))||Q.traceCount!==b.traceCount||Q.holes.length!==b.holes||Q.minDet!==b.minDet||Q.minPower!==b.minPower)throw Error("stock mismatch");}
console.log("PASS",bank.length,"physical stocks");
