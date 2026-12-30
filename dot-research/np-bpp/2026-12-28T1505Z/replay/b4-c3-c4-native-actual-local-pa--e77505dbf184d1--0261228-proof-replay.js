"use strict";
function mod(x,p){return ((x%p)+p)%p}
function rr(A,n,p=3){A=A.map(a=>a.slice().map(x=>mod(x,p)));let r=0,piv=[];for(let j=0;j<n&&r<A.length;j++){let i=r;while(i<A.length&&!A[i][j])i++;if(i===A.length)continue;[A[r],A[i]]=[A[i],A[r]];let inv=1;while(mod(inv*A[r][j],p)!==1)inv++;for(let k=j;k<A[r].length;k++)A[r][k]=mod(A[r][k]*inv,p);for(let h=0;h<A.length;h++)if(h!==r&&A[h][j]){let a=A[h][j];for(let k=j;k<A[h].length;k++)A[h][k]=mod(A[h][k]-a*A[r][k],p)}piv.push(j);r++}return{rows:A.slice(0,r),all:A,piv,r,n,p}}
function red(v,A){v=v.slice();for(let i=0;i<A.r;i++){let j=A.piv[i],a=v[j];if(a)for(let k=j;k<A.n;k++)v[k]=mod(v[k]-a*A.rows[i][k],A.p)}return v}
function nullspace(A,n,p=3){let R=rr(A,n,p),free=Array.from({length:n},(_,i)=>i).filter(i=>!R.piv.includes(i));return free.map(j=>{let v=Array(n).fill(0);v[j]=1;R.piv.forEach((i,k)=>v[i]=mod(-R.rows[k][j],p));return v})}
function prod(a,b){let z=[];for(let i=0;i<a.length;i++)for(let j=i;j<a.length;j++)z.push(mod(i===j?a[i]*b[i]:a[i]*b[j]+a[j]*b[i],3));return z}
function projective(v){let a=v.find(x=>x);if(!a)return null;return v.map(x=>mod(x*a,3)).join("")}
function run(m,n){
 const d=m+n-2,vars=[],V=new Map,rows=[],blocks=[];
 const C=k=>Array(d+1).fill(0).map((_,i)=>i===0?k:0);
 const add=(x,y,p)=>x.map((v,i)=>mod(v+y[i],p)),sub=(x,y,p)=>x.map((v,i)=>mod(v-y[i],p));
 function own(name,x2,x3){if(V.has(name))throw Error("duplicate");let id=vars.length;V.set(name,id);vars.push({name,f2:x2,f3:x3,occ:[]});return id}
 function constant(name,b){return own(name,C(b),C(b))}
 function row(...a){if(a.some(x=>x===undefined)||new Set(a).size!==3)throw Error("logical row");rows.push(a)}
 let F=constant("F",1),Z=constant("Z",0),A=constant("forceA",0),B=constant("forceB",0),C0=constant("forceC",0),Z2=constant("forceZ",0);
 row(F,A,B);row(F,A,C0);row(F,B,C0);row(F,Z,Z2);
 let offs=0;
 for(let [block,size] of [[0,m],[1,n]]){
  let xs=[],ss=[Z],bars=[null];
  for(let i=0;i<size;i++){
   let f2=C(i===size-1?1:0),f3=C(i===size-1?1:0);
   if(i<size-1)f2[offs+i+1]=f3[offs+i+1]=1;else for(let j=0;j<size-1;j++){f2[offs+j+1]=1;f3[offs+j+1]=2}
   xs.push(own("x"+block+"_"+i,f2,f3));
  }
  let acc2=C(0),acc3=C(0);
  for(let i=0;i<size;i++){
   acc2=add(acc2,vars[xs[i]].f2,2);acc3=add(acc3,vars[xs[i]].f3,3);
   let si=i===size-1?F:own("s"+block+"_"+(i+1),acc2.slice(),acc3.slice());
   let bar=own("sb"+block+"_"+(i+1),sub(C(1),acc2,2),sub(C(1),acc3,3));
   ss.push(si);bars.push(bar);row(ss[i],xs[i],bar);row(si,bar,Z);
  }
  for(let i=0;i<size;i++)for(let j=i+1;j<size;j++){
   let p2=add(vars[xs[i]].f2,vars[xs[j]].f2,2),p3=add(vars[xs[i]].f3,vars[xs[j]].f3,3);
   let p=own("p"+block+"_"+i+"_"+j,p2,p3),not=own("pb"+block+"_"+i+"_"+j,sub(C(1),p2,2),sub(C(1),p3,3));row(xs[i],xs[j],not);row(p,not,Z);
  }
  blocks.push(xs);offs+=size-1;
 }
 let M=rows.length;
 if(M!==m*m+m+n*n+n+4)throw Error("logical count");
 for(let r of rows)for(let p of [2,3]){let sum=C(0);for(let v of r)sum=add(sum,vars[v]["f"+p],p);if(sum.some((x,i)=>x!==(i===0?1:0)))throw Error("logical affine")}
 for(let p of [2,3]){
  let affineRows=rows.map(r=>Array.from({length:vars.length},(_,i)=>r.includes(i)?1:0).concat([1]));
  for(let v of [F,Z,A,B,C0,Z2]){let a=Array(vars.length+1).fill(0);a[v]=1;a[vars.length]=vars[v]["f"+p][0];affineRows.push(a)}
  let R=rr(affineRows,vars.length,p);if(R.all.slice(R.r).some(r=>r[vars.length])||vars.length-R.r!==d)throw Error("logical rank "+p);
 }
 let mat=[],pr=[],cloud=[];
 for(let logical of rows)for(let copy=0;copy<3;copy++){
  let r=[];for(let v of logical){let j=mat.length;mat.push({f2:vars[v].f2,f3:vars[v].f3,logical:v,kind:"clone"});vars[v].occ.push(j);r.push(j)}pr.push(r)
 }
 for(let v=0;v<vars.length;v++){
  let O=vars[v].occ,k=O.length/3;if(k<1||!Number.isInteger(k))throw Error("occurrence");
  for(let side=0;side<2;side++)for(let j=0;j<k;j++){
   let T=side?[O[3*j],O[3*((j+1)%k)+1],O[3*((j+1)%k)+2]]:O.slice(3*j,3*j+3);
   let a=mat.length,b=a+1;mat.push({f2:C(0),f3:C(0),logical:v,kind:"private0"},{f2:sub(C(1),vars[v].f2,2),f3:sub(C(1),vars[v].f3,3),logical:v,kind:"privateMate"});cloud.push([a,b,T]);for(let t of T)pr.push([t,a,b])
  }
 }
 let N=mat.length,deg=Array(N).fill(0);
 if(N!==21*M||pr.length!==N)throw Error("N");for(let r of pr){r.forEach(v=>deg[v]++);for(let p of [2,3]){let sum=C(0);for(let v of r)sum=add(sum,mat[v]["f"+p],p);if(sum.some((x,i)=>x!==(i===0?1:0)))throw Error("physical affine")}}
 if(deg.some(v=>v!==3)||new Set(pr.map(r=>r.slice().sort((a,b)=>a-b).join())).size!==N)throw Error("proper");
 let adj=Array.from({length:N*2},()=>[]);pr.forEach((r,i)=>r.forEach(v=>{adj[v].push(N+i);adj[N+i].push(v)}));let seen=new Set([0]),queue=[0];for(let v of queue)for(let u of adj[v])if(!seen.has(u)){seen.add(u);queue.push(u)}if(seen.size!==2*N)throw Error("disconnected");
 let T=new Map([[0,C(1)]]);
 function freq(f2){let t=0;for(let i=0;i<d;i++)if(f2[i+1])t|=1<<i;return t}
 for(let r of mat){let t=freq(r.f2),sgn=r.f2[0]?2:1,f=r.f3.map((v,i)=>mod(sgn*((i===0?1:0)-2*v),3));
  if(T.has(t)&&T.get(t).join()!==f.join())throw Error("alias");T.set(t,f)}
 let ts=[...T.keys()].sort((a,b)=>a-b),aff=Array.from({length:d+1},(_,i)=>ts.map(t=>T.get(t)[i])),R0=nullspace(aff,ts.length),R=rr(R0,ts.length),q=ts.length-R.r;
 if(q!==d+1)throw Error("q");
 let free=Array.from({length:ts.length},(_,i)=>i).filter(i=>!R.piv.includes(i)),qt=ts.map((_,i)=>{let a=Array(ts.length).fill(0);a[i]=1;let r=red(a,R);return free.map(j=>r[j])}),qi=new Map(ts.map((t,i)=>[t,qt[i]]));
 let D=q*(q+1)/2,reps=new Map,coll=[];
 for(let i=0;i<ts.length;i++)for(let j=i;j<ts.length;j++){let s=ts[i]^ts[j],z=prod(qt[i],qt[j]);if(reps.has(s))coll.push(z.map((v,k)=>mod(v-reps.get(s)[k],3)));else reps.set(s,z)}
 let Cmat=rr(coll,D),sig=new Map([...reps].map(([t,z])=>[t,red(z,Cmat)])),actual=rr(ts.map(t=>sig.get(t)),D),keys=[...sig.values()].map(projective);
 if(actual.r!==q||keys.some(x=>x===null)||new Set(keys).size!==keys.length)throw Error("stable");
 let unit=qi.get(0),Iprod=u=>red(prod(unit,u),Cmat);
 function packetCheck(U){
  let images=rr(U.rows.map(Iprod),D);if(images.r!==U.r)throw Error("injective");
  for(let i=0;i<U.r;i++)for(let j=i;j<U.r;j++)if(red(red(prod(U.rows[i],U.rows[j]),Cmat),images).some(v=>v))return false;return true
 }
 function preimage(v){
  let A=Array.from({length:D},(_,i)=>Array.from({length:q},(_,j)=>Iprod(Array.from({length:q},(_,k)=>j===k?1:0))[i]).concat([v[i]]));
  let r=rr(A,q);if(r.all.slice(r.r).some(a=>a[q]))return null;if(r.r!==q)throw Error("not injective");
  let z=Array(q).fill(0);r.piv.forEach((j,i)=>z[j]=r.rows[i][q]);return z
 }
 function close(seed){
  let U=rr([unit,...seed],q);
  for(;;){let extra=[];
   for(let i=0;i<U.r;i++)for(let j=i;j<U.r;j++){let z=red(prod(U.rows[i],U.rows[j]),Cmat),u=preimage(z);if(!u)return null;extra.push(u)}
   let V=rr([...U.rows,...extra],q);if(V.r===U.r)return U;U=V;
 }}
 let packets=[];
 for(let t of ts)if(t){let U=close([qi.get(t)]);if(!U)throw Error("pair square");for(let v of ts){let W=close([...U.rows,qi.get(v)]);if(W)U=W;}
  if(!packetCheck(U))throw Error("packet");let key=U.rows.map(a=>a.join()).join(";");if(!packets.some(p=>p.key===key))packets.push({key,U})
 }
 let ranks=packets.map(p=>p.U.r).sort((a,b)=>a-b);
 if(packets.length!==2||ranks.join()!==[m,n].sort((a,b)=>a-b).join())throw Error("greedy closure");
 let all=rr(packets.flatMap(p=>p.U.rows),q).r,overlap=ranks.reduce((a,b)=>a+b,0)-all,delta=ranks.reduce((a,b)=>a+b,0)-overlap-all;
 if(all!==q||overlap!==1||delta!==0||ts.some(t=>!packets.some(p=>red(qi.get(t),p.U).every(v=>!v))))throw Error("glue");
 let H=[];for(let j=0;j<q;j++)for(let k=0;k<D;k++){
  let v=Array.from({length:q},(_,i)=>red(red(prod(Array.from({length:q},(_,l)=>i===l?1:0),Array.from({length:q},(_,l)=>j===l?1:0)),Cmat),actual)[k]);if(v.some(x=>x))H.push(v);
 }
 let mult=nullspace(H,q).length;if(mult!==1)throw Error("global M");
 let actualRowChecks=0,weights=new Set,phaseCount=0;
 for(let i=0;i<m;i++)for(let j=0;j<n;j++){
  let x=Array(d).fill(0);if(i<m-1)x[i]=1;if(j<n-1)x[m-1+j]=1;
  let y=mat.map(a=>mod(a.f2[0]+x.reduce((s,v,k)=>s+v*a.f2[k+1],0),2));weights.add(y.reduce((s,v)=>s+v,0));
  for(let r of pr){if(r.reduce((s,v)=>s+y[v],0)!==1)throw Error("target");actualRowChecks++}phaseCount++;
 }
 if(weights.size!==1||!weights.has(N/3))throw Error("W");
 return{m,n,logicalRows:M,logicalVars:vars.length,N,canonicalPhaseD:d,actualNormalCount:ts.length,singletonRank:q,collisionRank:Cmat.r,frequencyCount:sig.size,globalMultiplierDim:mult,greedyPackets:ranks,overlap,delta,canonicalTargets:phaseCount,actualRowChecks,W:N/3,connected:seen.size===2*N};
}
let result={cases:[run(3,3),run(4,3)],status:"PASS"};
console.log(JSON.stringify(result,null,2));
