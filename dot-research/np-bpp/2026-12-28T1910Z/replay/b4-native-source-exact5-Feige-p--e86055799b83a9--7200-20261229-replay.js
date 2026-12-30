
"use strict";
function source(t){const n=6*t,m=10*t,C=[];for(let i=0;i<n;i++)C.push([[i,1],[(i+1)%n,0],[(i+2)%n,0]]);for(let k=0;k<t;k++){const b=6*k;C.push([[b,1],[b+1,1],[b+2,1]]);for(const [j,x,y]of [[3,0,4],[4,1,5],[5,2,3]])C.push([[b+j,1],[b+x,0],[b+y,0]]);}
 if(C.length!==m||C.some(c=>new Set(c.map(p=>p[0])).size!==3)||new Set(C.map(c=>c.map(p=>p.join(":")).sort().join(","))).size!==m)throw Error("proper source");
 const signs=Array.from({length:n},()=>[0,0]),adj=Array.from({length:n},()=>new Set());for(const c of C)for(const [v,s]of c){signs[v][s]++;for(const [w]of c)adj[v].add(w);}if(signs.some(v=>v[0]!==3||v[1]!==2))throw Error("exact5 signs");
 const seen=new Set([0]),stack=[0];while(stack.length){for(const j of adj[stack.pop()])if(!seen.has(j)){seen.add(j);stack.push(j);}}if(seen.size!==n)throw Error("connected source");return {n,m,C,t};
}
const bits=(m,n)=>Array.from({length:n},(_,j)=>m>>j&1),unsat=(S,x)=>S.C.filter(c=>!c.some(([v,s])=>x[v]===s)).length;
function RNG(seed){let s=seed>>>0;return k=>{const lim=0x100000000-(0x100000000%k);while(true){s^=s<<13;s^=s>>>17;s^=s<<5;s>>>=0;if(s<lim)return s%k;}};}
const pop=x=>{let n=0;while(x){x&=x-1;n++;}return n;},par=x=>pop(x)&1;
function gfBasis(A,n){const B=[];for(let v of A){for(const b of B){const p=31-Math.clz32(b);if(v>>p&1)v^=b;}if(v){const p=31-Math.clz32(v);for(let i=0;i<B.length;i++)if(B[i]>>p&1)B[i]^=v;B.push(v);B.sort((a,b)=>b-a);}}return B;}
function affineDiag(t){const S=source(t),{n,m,C}=S,all=Array.from({length:1<<n},(_,i)=>i),U=all.map(a=>unsat(S,bits(a,n)));if(U.reduce((s,v)=>s+v,0)!==m*all.length/8)throw Error("uniform source mean");
 for(let a of all){const f=Array.from({length:n},(_,i)=>i).filter(i=>i%6<3&&a>>i&1).length;if(U[a]<Math.max(0,t-f)||U[a]<Math.max(0,t-pop(a)))throw Error("disjoint positive majority bound");}
 const threshold=Math.floor(m/20),global=U.filter(v=>v<=threshold).length,formulaBound=Math.exp(-2*Math.pow(m/8-threshold,2)/(25*n));if(global/all.length>formulaBound+1e-12)throw Error("source tail diagnostic");
 const cases=[];if(t===1)for(let h=1;h<1<<n;h++)for(let v=0;v<2;v++)cases.push({H:[h],rhs:[v]});else{const rng=RNG(0x3a100+n);for(let k=1;k<=3;k++)for(let u=0;u<12;u++){let H=[];while(H.length<k){const h=1+rng((1<<n)-1);if(gfBasis([...H,h],n).length>H.length)H.push(h);}cases.push({H,rhs:H.map(()=>rng(2))});}}
 let marginalChecks=0,sliceWords=0,nearBounds=0,meanChecks=0;
 for(const {H,rhs}of cases){const B=gfBasis(H,n),k=B.length;if(k!==H.length)throw Error("pins rank");const P=B.map(v=>31-Math.clz32(v)),hs=[];for(let a=1;a<1<<k;a++)hs.push(B.reduce((s,v,j)=>a>>j&1?s^v:s,0));if(hs.some(v=>!P.some(p=>v>>p&1)))throw Error("info set projection");const sl=all.filter(a=>H.every((h,j)=>par(a&h)===rhs[j]));if(sl.length!==(1<<(n-k)))throw Error("affine size");sliceWords+=sl.length;let affected=0;
  for(const c of C){const mask=c.reduce((s,[p])=>s|1<<p,0),bad=hs.some(h=>(h&~mask)===0);if(bad){affected++;if(!c.some(([v])=>P.includes(v)))throw Error("information set hit");}else{const T=Array(8).fill(0);for(const a of sl)T[c.reduce((s,[v],j)=>s|((a>>v&1)<<j),0)]++;if(T.some(v=>v!==sl.length/8))throw Error("unaffected uniform projection");marginalChecks++;}}
  if(affected>5*k)throw Error("occurrence bound");if(sl.reduce((s,a)=>s+U[a],0)*8<sl.length*Math.max(0,m-5*k))throw Error("affine mean bound");meanChecks++;
  const q=sl.filter(a=>U[a]<=threshold).length;if(q>global||q/sl.length>Math.min(1,(1<<k)*formulaBound)+1e-12)throw Error("affine tail bound");nearBounds++;}
 return {t,n,m,allAssignments:all.length,threshold,globalNear:global,formulaBound,affineSlices:cases.length,sliceWords,marginalChecks,meanChecks,nearBounds,majorityU:U[0],allOneU:U[all.length-1]};
}
function compile(S){
 const {n,m,C}=S,mat=()=>V++,rows=[],occ=[],byVar=Array.from({length:n},()=>[]),selected=[],info=[];let V=0;
 function zg(){const z=mat(),p=mat(),r=mat(),s=mat(),t=mat(),R=[rows.length,rows.length+1,rows.length+2];rows.push([p,r,z],[p,r,s],[z,s,t]);return {z,p,r,s,t,R};}
 for(let c=0;c<m;c++){const L=[];for(const [v,s]of C[c]){const a=mat(),b=mat(),g=zg(),g2=zg(),h=mat(),l=mat(),p={v,s,a,b,g,g2,h,l,c,comp:rows.length};rows.push([a,b,g.z]);L.push(p);byVar[v].push(p);occ.push(p);}selected.push(L);}
 for(const L of byVar)for(let j=0;j<L.length;j++){const o=L[j],t=L[(j+1)%L.length];o.link=rows.length;rows.push([o.a,t.b,o.g2.z]);}
 for(const o of occ){o.imp=rows.length;rows.push([o.h,o.s?o.b:o.a,o.l]);}
 const CR=[];for(let c=0;c<m;c++){CR.push(rows.length);rows.push(selected[c].map(o=>o.h));}
 if(V!==42*m||rows.length!==28*m)throw Error("partial counts");
 const deg=Array(V).fill(0);for(const row of rows)for(const v of row)deg[v]++;if(deg.some(x=>x<1||x>3)||new Set(rows.map(a=>a.slice().sort((x,y)=>x-y).join(","))).size!==rows.length||rows.some(a=>new Set(a).size!==3))throw Error("partial proper/degree");
 const oldRows=rows.length,fullRows=[];for(let c=0;c<3;c++)for(const row of rows)fullRows.push(row.map(v=>c*V+v));
 let N=3*V;const pairs=[],Hcomp=new Map();for(let v=0;v<V;v++)for(let j=deg[v];j<3;j++){const u=N++,w=N++,R=fullRows.length;for(let c=0;c<3;c++)fullRows.push([c*V+v,u,w]);pairs.push({v,u,w,R});if(!Hcomp.has(v))Hcomp.set(v,[]);Hcomp.get(v).push(R);}
 if(N!==210*m||fullRows.length!==N||new Set(fullRows.map(a=>a.slice().sort((x,y)=>x-y).join(","))).size!==N||fullRows.some(a=>new Set(a).size!==3))throw Error("full counts");
 const owned=Array.from({length:N},()=>[]);for(let i=0;i<N;i++)for(const v of fullRows[i])owned[v].push(i);if(owned.some(L=>L.length!==3))throw Error("full degree");
 const seen=new Set([0]),st=[0];while(st.length){const r=st.pop();for(const v of fullRows[r])for(const q of owned[v])if(!seen.has(q)){seen.add(q);st.push(q);}}if(seen.size!==N)throw Error("full connected");
 for(const o of occ)if(owned[o.h].length!==3||Hcomp.get(o.h)?.length!==1||!owned[o.h].includes(o.imp)||!owned[o.h].includes(CR[o.c])||!owned[o.h].includes(Hcomp.get(o.h)[0]))throw Error("chosen h deletion owners");
 function partial(x){const b=Array(V).fill(0);for(const o of occ){b[o.a]=x[o.v];b[o.b]=1-x[o.v];for(const g of [o.g,o.g2]){b[g.z]=0;b[g.p]=0;b[g.r]=1;b[g.s]=0;b[g.t]=1;}}
  const hbad=[];for(const L of selected){let h=L.findIndex(o=>x[o.v]===o.s),bad=h<0;if(bad)h=0;for(let j=0;j<L.length;j++){const o=L[j],a=j===h?1:0,neg=o.s?b[o.b]:b[o.a];b[o.h]=a;b[o.l]=Math.max(0,1-a-neg);}if(bad)hbad.push(L[h].h);}
  return {b,hbad};}
 function decode(z,c){const q=byVar.map(L=>z[c*V+L[0].a]);let bad=0;for(let j=0;j<oldRows;j++)if(rows[j].reduce((s,v)=>s+z[c*V+v],0)!==1)bad++;if(unsat(S,q)>5*bad)throw Error("all-word partial decoder");return {q,bad};}
 function full(x){
  const {b,hbad}=partial(x),u=unsat(S,x);if(hbad.length!==u||rows.filter(row=>row.reduce((s,v)=>s+b[v],0)!==1).length!==u)throw Error("partial canonical");
  const v=Array(N).fill(0);for(let c=0;c<3;c++)for(let j=0;j<V;j++)v[c*V+j]=b[j];for(const o of pairs){v[o.u]=1-b[o.v];v[o.w]=0;}
  let W=v.reduce((s,x)=>s+x,0),B=fullRows.filter(row=>row.reduce((s,j)=>s+v[j],0)!==1).length,D=fullRows.filter(row=>row.reduce((s,j)=>s+v[j],0)%2===0).length;
  if(W!==N/3+u||B!==3*u||D!==3*u)throw Error("initial source backfill");
  const T=v.slice();for(const h of hbad){if(!T[h])throw Error("targeted selected h");T[h]=0;}
  const W2=T.reduce((s,v)=>s+v,0),D2=fullRows.filter(row=>row.reduce((s,j)=>s+T[j],0)%2===0).length,B2=fullRows.filter(row=>row.reduce((s,j)=>s+T[j],0)!==1).length;
  if(W2!==N/3||D2!==4*u||B2!==4*u)throw Error("targeted legal identity");
  for(let c=0;c<3;c++)if(decode(T,c).q.some((v,i)=>v!==x[i]))throw Error("parent decode after trim");
  return {u,W:W2,D:D2,B:B2,word:T};
 }
 return {N,V,oldRows,fullRows,full,decode};
}
function nonlinearChart(S){const U=S.C.filter(c=>c.every(([v,s])=>s===1)),owner=new Map();for(let i=0;i<U.length;i++)for(const [v]of U[i]){if(owner.has(v))throw Error("disjoint minority demand");owner.set(v,i);}let checks=0,maxArity=0;for(const c of S.C){const I=[...new Set(c.map(([v])=>owner.get(v)).filter(v=>v!==undefined))],A=I.reduce((s,j)=>s.flatMap(p=>[0,1,2].map(k=>[...p,k])),[[]]);maxArity=Math.max(maxArity,I.length);for(const mode of A){const x=v=>owner.has(v)?Number(U[owner.get(v)][mode[I.indexOf(owner.get(v))]][0]===v):0;if(!c.some(([v,s])=>x(v)===s))throw Error("nonlinear product clause");checks++;}}const x=Array.from({length:S.n},(_,v)=>owner.has(v)&&U[owner.get(v)][0][0]===v?1:0);if(unsat(S,x))throw Error("nonlinear witness");return {groups:U.length,count:String(3n**BigInt(U.length)),checks,maxArity,x};}
function run(t){
 const S=source(t),C=compile(S),n=S.n,rng=RNG(0x832700+t),samples=[];
 const tryA=(label,x)=>{const a=C.full(x);const f=x.reduce((s,v)=>s+v,0),fA=x.reduce((s,v,i)=>s+(i%6<3?v:0),0);if(a.u<Math.max(0,t-fA))throw Error("majority disjoint clause bound");samples.push({label,flips:f,Aflips:fA,U:a.u,W:a.W,D:a.D,B:a.B});};
 tryA("majority",Array(n).fill(0));tryA("allone",Array(n).fill(1));const nonlinear=nonlinearChart(S);tryA("nonlinear-acquired-product",nonlinear.x);if(samples[samples.length-1].D!==0)throw Error("product actual witness");
 for(let j=0;j<8;j++)tryA("rare1/n",Array.from({length:n},()=>Number(rng(n)===0)));
 for(let j=0;j<8;j++)tryA("bias1/12",Array.from({length:n},()=>Number(rng(12)===0)));
 for(let j=0;j<4;j++)tryA("uniform",Array.from({length:n},()=>rng(2)));
 let randomDecoderChecks=0,legalChecks=0;
 for(let j=0;j<8;j++){const a=Array.from({length:C.N},()=>rng(2));let W=a.reduce((s,x)=>s+x,0);for(let v=0;v<C.N&&W>C.N/3;v++)if(a[v]){W--;a[v]=0;}
   let B=C.fullRows.filter(row=>row.reduce((s,v)=>s+a[v],0)!==1).length,D=C.fullRows.filter(row=>row.reduce((s,v)=>s+a[v],0)%2===0).length;if(2*B>3*D||W>C.N/3)throw Error("legal decoder parity");for(let c=0;c<3;c++){const d=C.decode(a,c);if(unsat(S,d.q)>5*d.bad)throw Error("decoder check");randomDecoderChecks++;}legalChecks++;}
 let liftChecks=0;if(t===1){for(let L of [2,3]){const a=C.full(Array(n).fill(0)),b=C.full(Array(n).fill(1)),phys=[];for(const row of C.fullRows){const P=row.map(()=>{const p=Array.from({length:L},(_,i)=>i);for(let j=L-1;j>0;j--){const k=rng(j+1);[p[j],p[k]]=[p[k],p[j]];}return p;});for(let k=0;k<L;k++)phys.push(row.map((v,j)=>L*v+P[j][k]));}const deg=Array(C.N*L).fill(0);for(const row of phys)for(const v of row)deg[v]++;if(deg.some(v=>v!==3)||phys.length!==C.N*L)throw Error("lift proper");for(const d of [a,b]){const x=d.word.flatMap(v=>Array(L).fill(v)),D=phys.filter(row=>row.reduce((s,i)=>s+x[i],0)%2===0).length,W=x.reduce((s,v)=>s+v,0);if(D!==L*d.D||W!==L*d.W)throw Error("type repeated identity");liftChecks++;}}}
 return {t,n,m:S.m,N:C.N,partialVars:C.V,partialRows:C.oldRows,sourceSamples:samples,nonlinear:{groups:nonlinear.groups,count:nonlinear.count,checks:nonlinear.checks,maxArity:nonlinear.maxArity},physicalCanonicalChecks:samples.length,randomDecoderChecks,legalChecks,repeatLiftChecks:liftChecks};
}
return {affine:[affineDiag(1),affineDiag(2)],compiler:[run(1),run(2),run(8),run(32)]};