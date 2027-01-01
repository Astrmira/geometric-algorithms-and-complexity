"use strict";
const fs=require("fs"),crypto=require("crypto");
const M=function marginExact(Ps){
 const P=Ps.map(p=>p.map(BigInt)),n=P.length,dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0n),sub=(a,b)=>a.map((v,i)=>v-b[i]),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],det4=(p,q,r,s)=>dot(sub(q,p),cross(sub(r,p),sub(s,p))),h=P.map(p=>dot(p,p)),det=new Map(),best=new Map(),block=new Map(),T=[],C=[];
 for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)for(let c=b+1;c<n;c++){T.push((1<<a)|(1<<b)|(1<<c));for(let d=c+1;d<n;d++){let m=(1<<a)|(1<<b)|(1<<c)|(1<<d),v=det4(P[a],P[b],P[c],P[d]);if(!v)throw Error("affine GP");det.set(m,v)}}
 for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)for(let c=b+1;c<n;c++)for(let d=c+1;d<n;d++)for(let e=d+1;e<n;e++){
  let ids=[a,b,c,d,e],m=ids.reduce((s,i)=>s|(1<<i),0),l=ids.map((i,j)=>det.get(m^(1<<i))*(j%2?-1n:1n)),L=dot(l,ids.map(i=>h[i])),A=0,B=0,S=0n;if(!L)throw Error("sphere GP");
  if(l.reduce((s,v)=>s+v,0n)!==0n||[0,1,2].some(k=>dot(l,ids.map(i=>P[i][k]))!==0n))throw Error("affine circuit");
  for(let j=0;j<5;j++)if(l[j]>0n){A|=1<<ids[j];S+=l[j]}else B|=1<<ids[j];
  let ci=C.length;C.push({ids,l,L,S,A,B});let out=[];for(let i=0;i<n;i++)if(!(m&(1<<i)))out.push(i);
  for(let [aa,bb,v] of [[A,B,L],[B,A,-L]]){
   let s=ids.filter(i=>aa&(1<<i)).length;
   let put=t=>{let prev=best.get(t);if(!prev||v*prev.S>prev.v*S)best.set(t,{v,S,ci});if(v>0n)block.set(t,(block.get(t)||0)+1)};
   if(s===3)put(aa);else if(s===2)for(let i of out)put(aa|(1<<i));else if(s===1)for(let i=0;i<out.length;i++)for(let j=i+1;j<out.length;j++)put(aa|(1<<out[i])|(1<<out[j]));
  }
 }
 let rows=[],positive=0,negative=0,unbounded=0;
 for(let m of T){let z=best.get(m);if(!z){unbounded++;rows.push({mask:m,gap:"-infinity"});continue}
  let {v,S,ci}=z,ids=C[ci].ids,a=ids[0],base=P[a],r=ids.slice(1,4).map(i=>sub(P[i],base)),co=[cross(r[1],r[2]),cross(r[2],r[0]),cross(r[0],r[1])],d0=dot(r[0],co[0]),sg=d0>0n?1n:-1n,D=d0*sg*S,sel=ids.map(i=>m&(1<<i)?1n:0n),H=r.map((p,i)=>S*dot(p,p)-v*(sel[i+1]-sel[0])),N=[0,1,2].map(k=>sg*dot(H,co.map(p=>p[k])));
  let R=P.map(p=>{let w=sub(p,base);return D*dot(w,w)-dot(N,w)}),max=null,min=null;
  for(let i=0;i<n;i++)if(m&(1<<i)){if(max===null||R[i]>max)max=R[i]}else if(min===null||R[i]<min)min=R[i];
  if((max-min)*S!==v*D)throw Error("primal dual mismatch");
  if(ids.some(i=>R[i]!==((m&(1<<i))?max:min)))throw Error("complementary slackness");
  if(v>0n)positive++;else if(v<0n)negative++;else throw Error("zero");
  rows.push({mask:m,gap:[String(v),String(S)],blockers:block.get(m)||0,support:ids,origin:a,D:String(D),N:N.map(String),max:String(max),min:String(min)})
 }
 let holes=[];
 for(let c of C){let m=c.ids.reduce((s,i)=>s|(1<<i),0),hit=false;for(let i=0;i<5;i++)for(let j=i+1;j<5;j++){let t=m^(1<<c.ids[i])^(1<<c.ids[j]);if(!(block.get(t)>0))hit=true;}if(!hit)holes.push(m)}
 return{n,quad:det.size,circuit:C.length,positive,negative,unbounded,holes,rows};
};
const E=function exact(Ps,makeWitness=true){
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
const b=JSON.parse(fs.readFileSync(process.argv[2]||"controls.json","utf8"));
let checks=0;for(const x of b){const r=M(x.coordinates),v=E(x.coordinates,false),e=x.expected,h=crypto.createHash("sha256").update(JSON.stringify(r)).digest("hex");if(h!==e.hash||r.positive!==e.positive||r.negative!==e.negative||r.unbounded!==e.unbounded||r.holes.length!==e.holes||r.quad!==e.quad||r.circuit!==e.circuit)throw Error("exact result hash "+x.name);const ts=new Set(v.witnesses.map(w=>w.labels.reduce((m,i)=>m|(1<<i),0)));for(const q of r.rows){if((q.gap==="-infinity"||BigInt(q.gap[0])<0n)!==ts.has(q.mask))throw Error("independent census "+x.name);if(q.gap!=="-infinity")checks++;}if(r.holes.length!==v.holes.length)throw Error("hole count");if(x.name==="historical-13"){let row=new Map(r.rows.map(q=>[q.mask,q]));for(let m of r.holes){let ids=Array.from({length:16},(_,i)=>i).filter(i=>m&(1<<i));for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)if(row.get(m^(1<<ids[i])^(1<<ids[j])).blockers<2)throw Error("historical blocker min");}}console.log(x.name,h,r.positive,r.negative,r.unbounded,r.holes.length);}
console.log("PASS",b.length,"stocks",checks,"finite primal-dual equalities");
