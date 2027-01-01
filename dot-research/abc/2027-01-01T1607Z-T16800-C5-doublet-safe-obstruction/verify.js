"use strict";
const fs=require("fs");
const pathCatalog=function pathCatalog(Ps,Vs){
 const P=Ps.map(p=>p.map(BigInt)),V=Vs.map(p=>p.map(BigInt)),n=P.length,dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n),sub=(a,b)=>a.map((x,i)=>x-b[i]),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],frac=(a,b)=>b<0n?[-a,-b]:[a,b],cmp=(a,b)=>a[0]*b[1]<b[0]*a[1]?-1:a[0]*b[1]>b[0]*a[1]?1:0,mid=(a,b)=>!a?(b?[b[0]-b[1],b[1]]:[0n,1n]):!b?[a[0]+a[1],a[1]]:[a[0]*b[1]+b[0]*a[1],2n*a[1]*b[1]],rows=[],pred=[];
 for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)for(let c=b+1;c<n;c++){
  let ids=[a,b,c],p=P[a],r=sub(P[b],p),s=sub(P[c],p),N=cross(r,s),D=dot(N,N),M=cross(s,N).map((x,i)=>x*dot(r,r)+cross(N,r)[i]*dot(s,s));if(!D)throw Error("collinear");let lo=null,hi=null;
  for(let i=0;i<n;i++)if(!ids.includes(i)){let q=sub(P[i],p),A=D*dot(q,q)-dot(M,q),B=dot(N,q);if(!B)throw Error("parent affine GP");let t=frac(A,B);if(B>0n){if(!hi||cmp(t,hi)<0)hi=t}else{if(!lo||cmp(t,lo)>0)lo=t}}
  if(lo&&hi&&cmp(lo,hi)>=0){rows.push({ids,patterns:[],bounds:[lo.map(String),hi.map(String)]});continue}
  let L=ids.map(i=>{let A=dot(sub(P[i],p).map((x,j)=>2n*D*x-M[j]),V[i]),B=dot(N,V[i]);if(!B)throw Error("nongeneric slope");let f=frac(A,B);if(lo&&cmp(f,lo)===0||hi&&cmp(f,hi)===0)throw Error("root at endpoint");return{A,B,f}});
  if(L.some((x,i)=>L.some((y,j)=>i<j&&cmp(x.f,y.f)===0)))throw Error("root collision");
  let roots=L.map(x=>x.f).filter(x=>(!lo||cmp(lo,x)<0)&&(!hi||cmp(x,hi)<0)).sort(cmp),K=[lo,...roots,hi],patterns=[];
  for(let j=0;j<K.length-1;j++){let t=mid(K[j],K[j+1]),m=0;for(let i=0;i<3;i++)if(L[i].A*t[1]-L[i].B*t[0]<0n)m|=1<<i;patterns.push(m);let labels=ids.map((a,i)=>2*a+((m>>i)&1));pred.push(labels.reduce((s,i)=>s|(1<<i),0))}
  rows.push({ids,patterns,bounds:[lo?.map(String)||null,hi?.map(String)||null],roots:roots.map(x=>x.map(String))});
 }
 let sparse=[];for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)for(let c=b+1;c<n;c++)for(let d=c+1;d<n;d++)for(let e=d+1;e<n;e++){let S=[a,b,c,d,e],m=S.reduce((s,i)=>s|(1<<i),0),tr=rows.filter(r=>r.patterns.length&&r.ids.every(i=>m&(1<<i)));if(tr.length>3)continue;if(tr.length===3&&tr[0].ids.filter(i=>tr[1].ids.includes(i)&&tr[2].ids.includes(i)).length!==2)continue;let safe=[];for(let q=0;q<32;q++){let labs=S.map((i,j)=>2*i+((q>>j)&1)),mask=labs.reduce((s,i)=>s|(1<<i),0);if(!pred.some(t=>(t&mask)===t))safe.push(labs)}if(!safe.length)throw Error("path cover");sparse.push({parents:S,triangles:tr.map(r=>r.ids),safe});}
 return{rows,pred:pred.sort((a,b)=>a-b),sparse};
};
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
function classify(){let perms=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]],ps=new Set;for(let s=0;s<8;s++)for(let a of perms){let x=s,m=1<<x;for(let j of a){x^=1<<j;m|=1<<x}ps.add(m)}let P=[...ps],trip=[];for(let a=0;a<5;a++)for(let b=a+1;b<5;b++)for(let c=b+1;c<5;c++)trip.push([a,b,c]);const cyl=(T,m,n=5)=>{let x=0n;for(let s=0;s<(1<<n);s++){let a=T.reduce((q,i,j)=>q|(((s>>i)&1)<<j),0);if(m&(1<<a))x|=1n<<BigInt(s)}return x};let cs=trip.map(t=>P.map(p=>cyl(t,p))),all=(1n<<32n)-1n,pc=0,star=0,classes=new Map,example=[];for(let i=0;i<10;i++)for(let j=i+1;j<10;j++)for(let a of cs[i])for(let b of cs[j]){if((a|b)===all)throw Error("two");pc++}for(let i=0;i<10;i++)for(let j=i+1;j<10;j++)for(let k=j+1;k<10;k++){let A=trip[i],B=trip[j],C=trip[k],int=(a,b)=>a.filter(x=>b.includes(x)).length,key=[int(A,B),int(A,C),int(B,C)].sort().join("")+":"+A.filter(x=>B.includes(x)&&C.includes(x)).length,success=0;for(let a of cs[i])for(let b of cs[j])for(let c of cs[k])if((a|b|c)===all)success++;let row=classes.get(key)||{families:0,successFamilies:0,totalCovers:0};row.families++;if(success)row.successFamilies++;row.totalCovers+=success;classes.set(key,row);if(!success)example.push([A,B,C]);if(key==="222:2"){if(success)throw Error("star");star+=24**3}}return{paths:P,classes:[...classes],pc,star,fail:example}}
const b=JSON.parse(fs.readFileSync(process.argv[2]||"controls.json","utf8"));if(JSON.stringify(classify())!==JSON.stringify(b.combinatorial))throw Error("class");let ct=0,ss=0,st=0;for(const a of b.stocks){const p=exact(a.P,false);if(p.deg||p.near)throw Error("parent GP");const r=pathCatalog(a.P,a.V),children=a.P.flatMap((p,i)=>[-1,1].map(s=>p.map((v,d)=>v*a.scale+s*a.V[i][d]))),x=exact(children,false);if(x.deg||x.near||x.traceCount!==a.childTraceCount||x.holes.length!==a.childHoles||r.pred.length!==a.pred||r.rows.filter(q=>q.patterns.length).length!==a.parentPaths)throw Error("physical");const real=x.witnesses.filter(w=>new Set(w.labels.map(i=>i>>1)).size===3).map(w=>w.labels.reduce((s,i)=>s|(1<<i),0)).sort((a,b)=>a-b);if(real.join(",")!==r.pred.join(","))throw Error("exact path mismatch");const safe=new Set(x.holes.map(q=>q.join(",")));for(let q of r.sparse){ss++;if(q.triangles.length===3)st++;for(let t of q.safe){if(!safe.has(t.join(",")))throw Error("safe mismatch");ct++}}const sparse=r.sparse.map(x=>({parents:x.parents,triangles:x.triangles,safe:x.safe.length,first:x.safe[0]}));if(JSON.stringify(sparse)!==JSON.stringify(a.sparse))throw Error("sparse");}console.log("PASS",b.stocks.length,"sparse sets",ss,"common edge",st,"safe assignments",ct);
