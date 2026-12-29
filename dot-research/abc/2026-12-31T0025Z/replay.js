'use strict';
const ok=(x,m)=>{if(!x)throw Error(m)},key=(a,b)=>a<b?a+','+b:b+','+a,pc=x=>{let n=0;while(x){n++;x&=x-1}return n};
const eq=(A,B)=>A.size===B.size&&[...A].every(x=>B.has(x));
function makeBlock(kind,root,next){
 let size=kind==='edge'?2:kind==='tri'?3:kind==='pent'?5:kind==='square'?4:kind==='K23'?5:kind==='K24'?6:6;
 const V=[root];for(let k=1;k<size;k++)V.push(next++);
 let U=null,T=null,E=[],cycle=false;
 if(kind==='edge')E=[[V[0],V[1]]];
 else if(kind==='tri'||kind==='pent'){cycle=true;for(let i=0;i<size;i++)E.push([V[i],V[(i+1)%size]])}
 else{const p=kind==='K33'?3:2;U=V.slice(0,p);T=V.slice(p);E=U.flatMap(a=>T.map(b=>[a,b]))}
 return{B:{kind,V,U,T,E,cycle,plane:kind!=='K33'},next}
}
function g(B,M,D){
 if(B.plane&&B.E.every(([a,b])=>D.has(key(a,b))||(M&(1<<a))||(M&(1<<b))))return 0;
 return B.U?1:Infinity;
}
function brute(n,B,D){let best=Infinity,M=0;for(let m=0;m<1<<n;m++){let c=pc(m);if(c>=best)continue;for(const b of B){c+=g(b,m,D);if(c>=best)break}if(c<best){best=c;M=m}}return{cost:best,mask:M}}
function treeDP(n,B,D){
 const I=Array.from({length:n},()=>[]);for(let k=0;k<B.length;k++)for(const v of B[k].V)I[v].push(k);
 ok(I.reduce((s,a)=>s+a.length,0)===n+B.length-1,'not factor incidence tree');
 let oldStates=0,blockStates=0,assignments=0;
 function old(v,p){
  const kids=I[v].filter(k=>k!==p).map(k=>block(k,v));oldStates+=2;
  return [0,1].map(x=>({cost:x+kids.reduce((s,T)=>s+T[x].cost,0),mask:(x?1<<v:0)|kids.reduce((s,T)=>s|T[x].mask,0)}))
 }
 function block(k,v){
  const b=B[k],kids=b.V.filter(a=>a!==v),T=kids.map(a=>old(a,k));blockStates+=2;
  return[0,1].map(x=>{let best=Infinity,ans=0;for(let m=0;m<1<<kids.length;m++){
   assignments++;let M=x?1<<v:0,c=0,mask=0;
   for(let i=0;i<kids.length;i++){const bit=(m>>i)&1;if(bit)M|=1<<kids[i];c+=T[i][bit].cost;mask|=T[i][bit].mask}
   c+=g(b,M,D);if(c<best){best=c;ans=mask}
  }return{cost:best,mask:ans}})
 }
 const R=old(0,-1),ans=R[0].cost<=R[1].cost?R[0]:R[1];return{...ans,oldStates,blockStates,assignments}
}
function sphere(rot){
 let E=0;for(let a=0;a<rot.length;a++){E+=rot[a].length;for(const b of rot[a])ok(rot[b].includes(a),'missing reverse dart')}E/=2;
 let F=0;const seen=new Set;for(let a=0;a<rot.length;a++)for(const b of rot[a]){
  const start=a+','+b;if(seen.has(start))continue;let u=a,v=b;F++;
  do{const k=u+','+v;ok(!seen.has(k),'face duplicate');seen.add(k);const L=rot[v],j=L.indexOf(u),z=L[(j+L.length-1)%L.length];u=v;v=z}while(u!==a||v!==b)
 }return{V:rot.length,E,F,euler:rot.length-E+F}
}
const phys=(n,l)=>l<2*n?l>>1:n+l-2*n;
function physical(n,t,w,rot){
 const e=new Set(w.map(([a,b])=>key(phys(n,a),phys(n,b))));for(let k=0;k<t;k++)e.add(key(n+2*k,n+2*k+1));
 for(let a=0;a<rot.length;a++)for(const b of rot[a])ok(e.has(key(a,b)),'phantom physical rotation wire');
 const F=sphere(rot);ok(F.V===n+2*t&&F.E===e.size&&F.euler===2,'not actual plane gluing');return F;
}
function project(n,t,w){
 const N=2*(n+t),g=Array.from({length:N},()=>[]),E=new Set;
 for(const[a,b]of w){g[a].push(b^1);g[b].push(a^1)}
 for(let a=0;a<n;a++){const Q=[2*a],S=new Set(Q);for(let i=0;i<Q.length;i++)for(const v of g[Q[i]])if(!S.has(v)){S.add(v);Q.push(v)}ok(!S.has(2*a+1),'old self reach');for(let b=a+1;b<n;b++)if(S.has(2*b+1))E.add(key(a,b))}
 return E;
}
function construct(n,B,D,M,cost){
 let t=0,w=[],rot=Array.from({length:n},()=>[]),E=new Set;
 for(const b of B){
  for(const[a,c]of b.E)E.add(key(a,c));const value=g(b,M,D);ok(Number.isFinite(value),'infeasible selected table');
  if(value===1){
   const p=n+2*t,h=2*n+2*t++;rot.push([...b.T,p+1],[...b.U,p]);
   for(const a of b.U){rot[a].push(p+1);w.push([2*a,h+1])}
   for(const a of b.T){rot[a].push(p);w.push([2*a,h])}
  }else{
   for(const e of b.E)w.push(e.map(a=>2*a));
   if(b.kind==='edge'){const[a,c]=b.V;rot[a].push(c);rot[c].push(a)}
   else if(b.cycle){for(let i=0;i<b.V.length;i++)rot[b.V[i]].push(b.V[(i+b.V.length-1)%b.V.length],b.V[(i+1)%b.V.length])}
   else{ok(b.U.length===2,'nonplane biclique residual');rot[b.U[0]].push(...b.T);rot[b.U[1]].push(...[...b.T].reverse());for(const v of b.T)rot[v].push(...b.U)}
  }
 }
 const skeleton=physical(n,t,w,rot);ok(eq(project(n,t,w),E),'glued skeleton changed demands');
 const C=Array.from({length:n},(_,v)=>v).filter(v=>M&(1<<v)),map=new Map(C.map((v,k)=>[v,n+2*(t+k)])),f=v=>map.get(v)??v;
 const R=Array.from({length:n+2*(t+C.length)},()=>[]),out=[];
 for(let a=0;a<rot.length;a++){
  if(map.has(a)){const p=map.get(a),q=p+1;R[p]=[...rot[a].map(f),q];R[q]=[p,a];R[a]=[q];out.push([2*a,2*n+(q-n)])}
  else R[a]=rot[a].map(f)
 }
 for(const e of w)out.push(e.map(l=>l<2*n&&map.has(l>>1)?2*n+map.get(l>>1)-n:l));
 t+=C.length;ok(t===cost,'reconstructed exact cost');
 for(const[a,b]of out)if(a<2*n&&b<2*n)ok(D.has(key(a>>1,b>>1)),'forbidden original direct wire');
 const F=physical(n,t,out,R);ok(eq(project(n,t,out),E),'copy gluing changed H');
 return{cost,E:E.size,oldCopies:C.length,corePairs:t-C.length,skeleton,actual:F}
}
function sharedExample(){
 const B=[];let n=1;for(const k of['square','square','edge','edge']){const R=makeBlock(k,0,n);B.push(R.B);n=R.next}
 const D=new Set,A=treeDP(n,B,D),R=brute(n,B,D);ok(A.cost===3&&R.cost===3,'shared articulation optimum');
 const individually=B.reduce((s,b)=>s+(b.U?1:1),0);ok(individually===4,'wrong independent sum');
 return{n,individually,opt:A.cost,DP:A,reconstruction:construct(n,B,D,A.mask,A.cost)}
}
function randomStocks(){
 let seed=0x1234f00d;const u=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/2**32};
 const kinds=['edge','tri','square','pent','K23','K24','K33'];let stocks=0,totalN=0,totalE=0,totalBlocks=0,bruteMasks=0,oldStates=0,blockStates=0,choices=0,maxN=0,actualEdges=0,oldCopies=0,corePairs=0;
 for(let k=0;k<200;k++){
  let n=1,B=[];const m=1+Math.floor(6*u());
  for(let j=0;j<m;j++){
   const root=Math.floor(n*u());let kind=kinds[Math.floor(u()*kinds.length)];
   let R=makeBlock(kind,root,n);if(R.next>15){R=makeBlock('edge',root,n);if(R.next>15)break}
   B.push(R.B);n=R.next
  }
  const D=new Set;for(const b of B)for(const[a,c]of b.E)if(u()<.35)D.add(key(a,c));
  const A=treeDP(n,B,D),T=brute(n,B,D);ok(A.cost===T.cost&&Number.isFinite(A.cost),'block tree vs brute mismatch');
  const C=construct(n,B,D,A.mask,A.cost);stocks++;totalN+=n;totalE+=C.E;totalBlocks+=B.length;bruteMasks+=1<<n;oldStates+=A.oldStates;blockStates+=A.blockStates;choices+=A.assignments;maxN=Math.max(maxN,n);actualEdges+=C.actual.E;oldCopies+=C.oldCopies;corePairs+=C.corePairs;
 }
 return{stocks,totalN,totalE,totalBlocks,bruteMasks,oldStates,blockStates,choices,maxN,actualEdges,oldCopies,corePairs}
}
function run(){return{shared:sharedExample(),random:randomStocks()}}
if(typeof module!=='undefined'&&require.main===module)console.log(JSON.stringify(run(),null,2));
