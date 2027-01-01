"use strict";
const fs=require("fs"),crypto=require("crypto");
const cap=function capGapExact(Ps,scale,holes){
 const P=Ps.map(p=>p.map(BigInt)),s=BigInt(scale),dot=(a,b)=>a.reduce((t,v,i)=>t+v*b[i],0n);
 const X=P.map(p=>{let h=dot(p,p),den=s*s+h;return{num:[...p.map(v=>2n*s*v),h-s*s],den}});X.push({num:[0n,0n,0n,1n],den:1n});const n=X.length;
 const diff=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>X[i].num.map((v,k)=>v*X[j].den-X[j].num[k]*X[i].den)));
 const det3=(a,b,c)=>a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0]),normal=R=>[0,1,2,3].map(j=>det3(...R.map(r=>r.filter((_,i)=>i!==j)))*(j%2?-1n:1n));
 const comb=(A,k)=>{let o=[];function r(j,v){if(v.length===k){o.push(v);return}for(let i=j;i<=A.length-k+v.length;i++)r(i+1,[...v,A[i]])}r(0,[]);return o};
 let targets=new Set,rows=[],by=new Map;
 for(let H of holes)for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)targets.add(H.filter((_,k)=>k!==i&&k!==j).reduce((m,i)=>m|(1<<i),0));
 for(let m of [...targets].sort((a,b)=>a-b)){
  let I=Array.from({length:n},(_,i)=>i).filter(i=>m&(1<<i)),J=Array.from({length:n},(_,i)=>i).filter(i=>!(m&(1<<i))),best=null,normals=0,valid=0,deg=0;
  for(let a=1;a<=I.length;a++)for(let A of comb(I,a))for(let B of comb(J,5-a)){
   let W=[...A.slice(1).map(i=>diff[i][A[0]]),...B.slice(1).map(i=>diff[i][B[0]])],U=normal(W),norm2=dot(U,U);normals++;if(!norm2){deg++;continue}
   for(let sign of [1n,-1n]){
    if(I.some(i=>sign*dot(U,diff[i][A[0]])<0n)||J.some(i=>sign*dot(U,diff[i][B[0]])>0n))continue;
    valid++;let num=sign*dot(U,diff[A[0]][B[0]]),den=X[A[0]].den*X[B[0]].den;if(num>=0n)throw Error("nonnegative cap gap");
    let p=num*num,q=den*den*norm2;if(!best||p*best.q<best.p*q)best={p,q,num,den,norm2,A,B,U:U.map(v=>sign*v)};
   }
  }
  if(!best)throw Error("no facet");let b={mask:m,A:best.A,B:best.B,U:best.U.map(String),num:String(best.num),den:String(best.den),norm2:String(best.norm2),gapSquared:[String(best.p),String(best.q)],normals,valid,deg};rows.push(b);by.set(m,best);
 }
 let safe=[];
 for(let H of holes){let min=null,mask=null;for(let i=0;i<5;i++)for(let j=i+1;j<5;j++){let m=H.filter((_,k)=>k!==i&&k!==j).reduce((m,i)=>m|(1<<i),0),v=by.get(m);if(!min||v.p*min.q<min.p*v.q){min=v;mask=m}}safe.push({labels:H,mask,gapSquared:[String(min.p),String(min.q)]})}
 let best=safe.reduce((a,b)=>BigInt(a.gapSquared[0])*BigInt(b.gapSquared[1])<BigInt(b.gapSquared[0])*BigInt(a.gapSquared[1])?b:a);
 return {n:n-1,targets:targets.size,rows,safe,best};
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
const b=JSON.parse(fs.readFileSync(process.argv[2]||"control.json","utf8"));
const e=E(b.coordinates,false);if(e.traceCount!==207||JSON.stringify(e.holes)!==JSON.stringify(b.holes))throw Error("ordinary census");const r=cap(b.coordinates,b.scale,b.holes);const h=crypto.createHash("sha256").update(JSON.stringify(r)).digest("hex");if(h!==b.resultHash||JSON.stringify(r.safe)!==JSON.stringify(b.safe)||JSON.stringify(r.best)!==JSON.stringify(b.best))throw Error("cap result");let totals={targets:r.targets,normals:r.rows.reduce((s,x)=>s+x.normals,0),valid:r.rows.reduce((s,x)=>s+x.valid,0),deg:r.rows.reduce((s,x)=>s+x.deg,0)};if(JSON.stringify(totals)!==JSON.stringify(b.expected))throw Error("counts");let [p,q]=r.best.gapSquared.map(BigInt);if(!(p*250000n**2n>4n*q*367n**2n&&p*1000000n**2n<4n*q*1469n**2n))throw Error("radius");if(!b.coordinates.every(p=>p.map(BigInt).reduce((s,v)=>s+v*v,0n)*10000n>169n**2n*1000000000n**2n))throw Error("ordinary min norm");if(!(56n*1000000n*250000n<367n*10000n*(1000000n+1687n**2n)))throw Error("Euclidean radius");console.log("PASS",h,totals,"best safe",r.best.labels);
