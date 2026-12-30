"use strict";
function pc(x){let n=0;for(;x;x&=x-1)n++;return n}
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){[a,b]=[b,a%b]}return a}
function R(a,b=1n){a=BigInt(a);b=BigInt(b);if(!b)throw Error("zero denominator");if(b<0n){a=-a;b=-b}let g=gcd(a,b);return [a/g,b/g]}
function add(x,y){return R(x[0]*y[1]+y[0]*x[1],x[1]*y[1])}
function mul(x,y){return R(x[0]*y[0],x[1]*y[1])}
function div(x,y){return R(x[0]*y[1],x[1]*y[0])}
function eq(x,y){return x[0]===y[0]&&x[1]===y[1]}
function H(x){return x[0]+"/"+x[1]}
function grid(k,h){
 let V=(k+1)**2, key=(i,j)=>i*(k+1)+j,faces=[],history=[];
 for(let i=0;i<k;i++)for(let j=0;j<k;j++){
  let f=[key(i,j),key(i+1,j),key(i+1,j+1)],g=[key(i,j),key(i+1,j+1),key(i,j+1)];
  faces.push(g);let disk=[];
  for(let z=0;z<h;z++){disk.push(f);let [a,b,c]=f,d=V++;faces.push([a,b,d],[b,c,d]);f=[c,a,d]}
  faces.push(f);history.push(disk)
 }
 let D=new Map(),edges=[],d=[];
 const eid=(a,b)=>{let ky=a<b?a+","+b:b+","+a;if(!D.has(ky)){D.set(ky,edges.length);edges.push(a<b?[a,b]:[b,a]);d.push(0)}return D.get(ky)};
 let fm=faces.map(f=>{let m=0;for(let j=0;j<3;j++){let e=eid(f[j],f[(j+1)%3]);d[e]++;m|=1<<e}return m});
 let E=edges.length,M=faces.length;if(E>30||M>23)throw Error("fixed control too large");
 let hist=history.map(ds=>ds.map(f=>{let m=0;for(let j=0;j<3;j++){let ky=[f[j],f[(j+1)%3]].sort((a,b)=>a-b).join(",");if(!D.has(ky))throw Error("lost historical boundary");m|=1<<D.get(ky)}return m}));
 let witnesses=new Map(),cur=0;for(let a=0;a<(1<<M);a++){let g=a^(a>>1);if(a){let old=(a-1)^((a-1)>>1),j=31-Math.clz32(g^old);cur^=fm[j]}if(witnesses.has(cur))throw Error("dependent face rows");witnesses.set(cur,g)}
 let histSizes=hist.map(ds=>ds.map(m=>pc(witnesses.get(m))));
 let all=2**E-1,grad=[];let legal=0;for(let a=0;a<2**(V-1);a++){let m=0;for(let e=0;e<E;e++){let [u,v]=edges[e],au=u?((a>>(u-1))&1):0,av=v?((a>>(v-1))&1):0;if(au===av)m|=1<<e}if(!fm.every(r=>pc(r&m)%2))throw Error("odd");let q=fm.filter(r=>pc(r&m)===3).length;if(!q)legal++;grad.push(m)}
 if(new Set(grad).size!==grad.length||grad.length!==2**(E-M))throw Error("gradient completeness");
 let evals=[];for(let Y of [1n,2n]){
  let f0=d.map(j=>(2n*Y)**BigInt(2*j)),f1=d.map(j=>Y**BigInt(3*j)*(1n+Y*Y)**BigInt(2*j));
  let p=0n;for(let m of grad){let t=1n;for(let e=0;e<E;e++)t*=((m>>e)&1)?f1[e]:f0[e];p+=t}
  let z=0n;for(let [c,u] of witnesses){let t=pc(u)%2?-1n:1n;for(let e=0;e<E;e++)t*=f0[e]+(((c>>e)&1)?-f1[e]:f1[e]);z+=t}
  if(z!==p*(1n<<BigInt(M)))throw Error("signed transform");
  evals.push({Y:String(Y),partition:String(p),dualNumerator:String(z)})
 }
 return {k,h,V,E,M,N:21*M,rank:M,logicalPhases:grad.length,logicalExact:legal,historicalWitnessSizes:histSizes,evals}
}
function cm(edges,mask){let b=0;edges.forEach(([u,v],j)=>{if((mask>>j)&1)b^=(1<<u)|(1<<v)});return b}
function cut(edges,s){let m=0;edges.forEach(([u,v],j)=>{if(((s>>u)^(s>>v))&1)m|=1<<j});return m}
function Hf(f){return f.map((_,y)=>f.reduce((s,x,z)=>s+((pc(y&z)%2)?-x:x),0n))}
function prodExt(w,m){return w.reduce((p,row,j)=>p*row[(m>>j)&1],1n)}
function matchSum(n,edges,removed=0){let adj=Array.from({length:n},()=>[]);for(let [u,v,w] of edges){adj[u].push([v,w]);adj[v].push([u,w])}let memo=new Map();function go(m){if(!m)return R(1);if(memo.has(m))return memo.get(m);let s=R(0),u=31-Math.clz32(m&-m);for(let [v,w] of adj[u])if((m>>v)&1)s=add(s,mul(w,go(m^(1<<u)^(1<<v))));memo.set(m,s);return s}return go(((1<<n)-1)^removed)}
function evenGadget(A,B,C,D){let f=[A,0n,0n,B,0n,C,D,0n];A=R(A);let stars=[R(D),R(C),R(B)],t=stars.findIndex(x=>x[0]!==0n),es=[];if(t===-1){if(A[0]===0n)return {n:6,es:[]};return {n:6,es:[[0,3,A],[1,4,R(1)],[2,5,R(1)]]}}for(let i=0;i<3;i++)es.push([i,3,stars[i]]);let jk=[0,1,2].filter(i=>i!==t);es.push([jk[0],jk[1],div(A,stars[t])]);return {n:4,es}}
function gadgetCheck(A,B,C,D){let f=[A,0n,0n,B,0n,C,D,0n],g=evenGadget(A,B,C,D);let a=f.map((x,m)=>{let z=matchSum(g.n,g.es,m);if(!eq(z,R(x)))throw Error("gadget "+m);return H(z)});return {target:f.map(String),actual:a}}
function network(edges,n,unaries,special){
 let incident=Array.from({length:n},()=>[]);edges.forEach(([u,v],j)=>{incident[u].push(j);incident[v].push(j)});
 let N=0,ES=[],terminal=new Map(),pref=R(1),forced=0;for(let v=0;v<n;v++){
  let ds=incident[v].length,g;
  if(ds===3){let f=special.get(v)||[1n,0n,0n,1n,0n,1n,1n,0n];g=evenGadget(f[0],f[3],f[5],f[6])}
  else if(ds===2){g={n:2,es:[[0,1,R(1)]]}}
  else throw Error("degree");
  for(let q=0;q<ds;q++)terminal.set(v+":"+incident[v][q],N+q);
  ES.push(...g.es.map(([u,w,a])=>[N+u,N+w,a]));N+=g.n;
 }
 for(let j=0;j<edges.length;j++){let [u,v]=edges[j],a=terminal.get(u+":"+j),b=terminal.get(v+":"+j),[f0,f1]=unaries[j];if(!f0){if(!f1)return R(0);pref=mul(pref,R(f1));forced|=(1<<a)|(1<<b)}else{pref=mul(pref,R(f0));ES.push([a,b,R(f1,f0)])}}
 return mul(pref,matchSum(N,ES,forced))
}
function mixed(){
 const Tcycle=[[0,1],[1,2],[2,0]],Ecycle=[...Tcycle,[0,3],[1,3],[2,3]],Ecut=[[3,0],[3,1],[3,2],[0,1],[1,2],[2,0]];
 let C=[...Array(64)].map((_,m)=>m).filter(m=>cm(Ecycle,m)===0),S=[...new Set([...Array(16)].map((_,s)=>cut(Ecut,s)))];
 let wg=[[2n,3n],[5n,1n],[7n,4n]],wc=[[3n,2n],[2n,7n],[1n,6n]],msg=(A,w)=>[...Array(8)].map((_,t)=>A.filter(m=>(m&7)===t).reduce((n,m)=>n+prodExt(w,m>>3),0n));
 let G=msg(C,wg),K=msg(S,wc);for(let t=0;t<8;t++)if(G[t]!==G[t^7]||K[t]!==K[t^7])throw Error("non-complement");
 let direct=G.reduce((s,g,t)=>s+g*K[t],0n),h=Hf(G),unary=[...[0,1,2].map(()=>[1n,1n]),...wc.map(Hf)];
 // child factor h(t) on star, not unary on its three edges; local Fourier prefactor |Cut|/2^m=1/8
 let Fcycle=[...Array(64)].map((_,m)=>m).filter(m=>cm(Ecut,m)===0),sum=Fcycle.reduce((s,m)=>s+h[m&7]*prodExt(wc.map(Hf),m>>3),0n);
 if(sum!==8n*direct)throw Error("cut transform");
 let Z=network(Ecut,4,unary,new Map([[3,h]]));if(!eq(Z,R(sum)))throw Error("cut star matching");
 // Graphic reverse root: remove triangle; child boundary b is XOR incidence on ports.
 let f=Array(8).fill(0n);for(let t=0;t<8;t++){f[cm(Tcycle,t)]+=K[t]}
 let Enew=[[0,3],[1,3],[2,3],[0,4],[1,4],[2,4]];
 let rev=network(Enew,5,[...wg,[1n,1n],[1n,1n],[1n,1n]],new Map([[4,f]]));if(!eq(rev,R(direct)))throw Error("graphic face matching");
 let fibers=new Map();for(let c of C)for(let s of S)if((c&7)===(s&7)){let k=(c>>3)+8*(s>>3);fibers.set(k,(fibers.get(k)||0)+1)}
 if(fibers.size!==4||[...fibers.values()].some(n=>n!==2))throw Error("projection multiplicity");
 return {cycleMsg:G.map(String),cutMsg:K.map(String),fourierChild:h.map(String),graphicSyndrome:f.map(String),gluedTuplePartition:String(direct),cutMatchingNumerator:H(Z),graphicMatching:H(rev),externalWords:fibers.size,constantMultiplicity:2,projectedPartition:String(direct/2n)}
}
let result={grids:[[1,0],[1,1],[1,2],[2,1]].map(([k,h])=>grid(k,h)),gadgets:[[3n,5n,0n,2n],[-7n,0n,-3n,11n],[9n,0n,0n,0n],[0n,0n,0n,0n]].map(a=>gadgetCheck(...a)),mixed:mixed()};
JSON.stringify(result,null,2)