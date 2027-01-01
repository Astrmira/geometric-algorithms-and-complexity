"use strict";
const fs=require("fs"),path=require("path"),crypto=require("crypto"),hash=x=>crypto.createHash("sha256").update(JSON.stringify(x)).digest("hex");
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
const root=process.argv[2]||".";let seen=new Set,ns=0,checks=0,sp=0,qs=0,min4=Infinity,max4=0;for(let g=0;g<6;g++){let bank=JSON.parse(fs.readFileSync(path.join(root,"prefixes-"+g+".json"),"utf8"));for(let b of bank){let r=exact(b.coordinates,false);if(r.n!==15||r.nq!==1365||r.np!==15015||r.traceCount!==b.traceCount||r.holes.length||r.minDet!==b.minDet||r.minPower!==b.minPower||hash(r)!==b.hash)throw Error("exact prefix");let T=new Set(r.witnesses.map(w=>w.labels.reduce((m,i)=>m|(1<<i),0))),safe=0,deg=Array(15).fill(0),c=Array.from({length:15},()=>Array(15).fill(0));for(let w of r.witnesses){let a=w.labels;for(let i of a)deg[i]++;for(let i=0;i<3;i++)for(let j=i+1;j<3;j++)c[a[i]][a[j]]++}for(let a=0;a<15;a++)for(let b=a+1;b<15;b++)for(let c=b+1;c<15;c++)for(let d=c+1;d<15;d++){let m=(1<<a)|(1<<b)|(1<<c)|(1<<d);if([a,b,c,d].every(i=>!T.has(m^(1<<i))))safe++}let sig={degree:deg.sort((a,b)=>a-b),codegree:c.flatMap((r,i)=>r.slice(i+1)).sort((a,b)=>a-b)},key=JSON.stringify(sig);if(safe!==b.safe4||key!==JSON.stringify(b.signature)||seen.has(key))throw Error("signature");seen.add(key);min4=Math.min(min4,safe);max4=Math.max(max4,safe);ns++;qs+=r.nq;sp+=r.np;checks+=3003;}}
console.log("PASS",ns,seen.size,"nonisomorphic, safe4",min4,max4,"quad",qs,"powers",sp,"five coverage",checks);
