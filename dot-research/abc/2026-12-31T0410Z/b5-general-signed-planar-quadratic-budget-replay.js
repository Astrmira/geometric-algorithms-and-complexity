'use strict';
const assert=require('node:assert/strict');
let seed=0x918ad234;function rand(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n;}
function shuffle(a){for(let i=a.length-1;i>0;i--){const j=rand(i+1);[a[i],a[j]]=[a[j],a[i]];}return a;}
let stats={stocks:0,productiveStocks:0,physicalSegmentPairs:0,initialPairs:0,oldDemands:0,matchedContractions:0,sccContractions:0,equalContractions:0,starContractions:0,redundantDeletes:0,productivityDeletes:0,parallelDeletes:0,loopDeletes:0,oldReachChecks:0,survivingCoreComponents:0,coreVertices:0,coreEdges:0,triangleFaces:0,otherFaces:0,faceDartChecks:0,faceIdentityChecks:0,directedPaths:0,hiddenVisits:0,restoredPairs:0,restoredReachChecks:0,rotationChecks:0,boundaryChecks:0,fullCopyReachChecks:0,fullCopyRotationChecks:0,fullCopyBoundaryChecks:0,directResidualEdges:0};
function ori(a,b,c){return (b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);}
function on(a,b,p){return ori(a,b,p)===0&&Math.min(a[0],b[0])<=p[0]&&p[0]<=Math.max(a[0],b[0])&&Math.min(a[1],b[1])<=p[1]&&p[1]<=Math.max(a[1],b[1]);}
function cross(P,e,f){const [a,b]=e,[c,d]=f;if(e.some(x=>f.includes(x))){const u=e.find(x=>f.includes(x)),v=e.find(x=>x!==u),w=f.find(x=>x!==u);return v===w||on(P[u],P[v],P[w])||on(P[u],P[w],P[v]);}
 const o=[ori(P[a],P[b],P[c]),ori(P[a],P[b],P[d]),ori(P[c],P[d],P[a]),ori(P[c],P[d],P[b])];
 return Math.sign(o[0])*Math.sign(o[1])<0&&Math.sign(o[2])*Math.sign(o[3])<0||on(P[a],P[b],P[c])||on(P[a],P[b],P[d])||on(P[c],P[d],P[a])||on(P[c],P[d],P[b]);
}
function vcmp(v,w,o=[1,0]){const C=(a,b)=>a[0]*b[1]-a[1]*b[0],D=(a,b)=>a[0]*b[0]+a[1]*b[1],half=x=>C(o,x)>0||C(o,x)===0&&D(o,x)>=0?0:1;const h=half(v)-half(w);return h||-Math.sign(C(v,w));}
function canAdd(P,E,e){for(let k=0;k<P.length;k++)if(!e.includes(k)&&on(P[e[0]],P[e[1]],P[k]))return false;return E.every(f=>!cross(P,e,f));}
function plane(P,E){for(let i=0;i<E.length;i++){for(let k=0;k<P.length;k++)if(!E[i].includes(k))assert(!on(P[E[i][0]],P[E[i][1]],P[k]));for(let j=0;j<i;j++){stats.physicalSegmentPairs++;assert(!cross(P,E[i],E[j]));}}}
function reach(A,s){let R=new Set([s]),Q=[s];for(let u of Q)for(let v of A[u])if(!R.has(v)){R.add(v);Q.push(v);}return R;}

class Net{
 constructor(t,n,P,physical,boundary){
  this.t=t;this.n=n;this.P=P;this.V=P.map((_,i)=>({old:i>=2*t?i-2*t:-1,active:true,rot:[]}));
  this.E=physical.map(([u,v])=>({u,v,su:u<2*t?u%2:0,sv:v<2*t?v%2:0,active:true,match:u<2*t&&v<2*t&&(u>>1)===(v>>1),aux:false}));
  this.E.forEach((e,i)=>{this.V[e.u].rot.push(i);this.V[e.v].rot.push(i);});
  for(let u=0;u<P.length;u++)this.V[u].rot.sort((a,b)=>vcmp(this.vec(u,a),this.vec(u,b)));
  this.boundary=boundary;if(boundary){
   let nold=n,O=boundary.order,out=[],inc=[];
   for(let k=0;k<nold;k++){
    let a=2*t+O[k],b=2*t+O[(k+1)%nold],d=this.V.length;this.V.push({old:-2,active:true,rot:[]});
    let f=this.E.length;this.E.push({u:a,v:d,su:0,sv:0,active:true,aux:true},{u:d,v:b,su:0,sv:0,active:true,aux:true});out[a]=f;inc[b]=f+1;this.V[d].rot=[f,f+1];
   }
   for(let i=0;i<nold;i++){let u=2*t+i,o=boundary.outward(i);this.V[u].rot.sort((a,b)=>vcmp(this.vec(u,a),this.vec(u,b),o));this.V[u].rot=[out[u],...this.V[u].rot,inc[u]];}
   this.boundStart=[2*t+O[0],out[2*t+O[0]]];
  }
  for(let q=0;q<t;q++){let k=this.E.findIndex(e=>e.active&&e.match&&e.u===2*q&&e.v===2*q+1);assert(k>=0);this.contract(k,2*q,0,'matchedContractions');}
  this.clean();
 }
 vec(u,e){const v=this.other(u,e);return [this.P[v][0]-this.P[u][0],this.P[v][1]-this.P[u][1]];}
 other(u,i){const e=this.E[i];assert(e.u===u||e.v===u);return e.u===u?e.v:e.u;}
 sign(u,i){const e=this.E[i];return e.u===u?e.su:e.sv;}
 del(i,stat){const e=this.E[i];if(!e.active)return;e.active=false;this.V[e.u].rot=this.V[e.u].rot.filter(k=>k!==i);this.V[e.v].rot=this.V[e.v].rot.filter(k=>k!==i);if(stat)stats[stat]++;}
 contract(i,keep,flip,stat){
  const e=this.E[i],drop=this.other(keep,i);assert(!e.aux&&keep!==drop&&this.V[keep].active&&this.V[drop].active);
  assert(this.V[drop].old<0&&this.V[drop].old!==-2);const cut=(R)=>{let j=R.indexOf(i);assert(j>=0);return R.slice(j+1).concat(R.slice(0,j));};
  const R=cut(this.V[keep].rot).concat(cut(this.V[drop].rot));e.active=false;
  for(let k of this.V[drop].rot)if(k!==i){const x=this.E[k];if(x.u===drop){x.u=keep;x.su^=flip;}if(x.v===drop){x.v=keep;x.sv^=flip;}}
  this.V[keep].rot=R;this.V[drop].rot=[];this.V[drop].active=false;stats[stat]++;
 }
 clean(){
  const seen=new Map();for(let i=0;i<this.E.length;i++){let e=this.E[i];if(!e.active||e.aux)continue;
   if(e.u===e.v){assert(e.su!==e.sv,'non-tautological loop');this.del(i,'loopDeletes');continue;}
   if(this.V[e.u].old>=0)assert.equal(e.su,0);if(this.V[e.v].old>=0)assert.equal(e.sv,0);
   const a=e.u<e.v?e.u:e.v,b=e.u<e.v?e.v:e.u,s=e.u<e.v?e.su:e.sv,t=e.u<e.v?e.sv:e.su,key=[a,b,s,t].join();
   if(seen.has(key))this.del(i,'parallelDeletes');else seen.set(key,i);
  }
 }
 lit(skip=-1){
  const A=Array.from({length:2*this.V.length},()=>[]),R=A.map(()=>[]),arcs=[];
  for(let i=0;i<this.E.length;i++){let e=this.E[i];if(i===skip||!e.active||e.aux||e.match)continue;let u=2*e.u+e.su,v=2*e.v+e.sv;
   for(let [a,b] of [[u,v^1],[v,u^1]]){A[a].push(b);R[b].push(a);arcs.push([a,b,i]);}
  }return {A,R,arcs};
 }
 olds(){return this.V.flatMap((v,i)=>v.active&&v.old>=0?[i]:[]).sort((a,b)=>this.V[a].old-this.V[b].old);}
 reach(A,u){let S=new Set([u]),Q=[u];for(let v of Q)for(let w of A[v])if(!S.has(w)){S.add(w);Q.push(w);}return S;}
 info(L=this.lit()){
  let O=this.olds(),A=Array(L.A.length).fill(0n),R=Array(L.A.length).fill(0n),bad=[],H=[];
  for(let i=0;i<O.length;i++){let u=2*O[i],P=this.reach(L.A,u);if(P.has(u^1))bad.push(i);for(let v of P)A[v]|=1n<<BigInt(i);let Q=this.reach(L.R,u^1);for(let v of Q)R[v]|=1n<<BigInt(i);for(let j=i+1;j<O.length;j++)if(P.has(2*O[j]+1))H.push([i,j]);}
  return {L,O,A,B:R,H,bad};
 }
 check(H){let I=this.info();assert.deepEqual(I.H,H);assert.equal(I.bad.length,0);stats.oldReachChecks++;return I;}
 productive(H){
  const I=this.info();for(let [u,v,i] of I.L.arcs)if(this.E[i].active&&(!I.A[u]||!I.B[v]))this.del(i,'productivityDeletes');
  for(let v=0;v<this.V.length;v++)if(this.V[v].active&&this.V[v].old===-1&&!this.V[v].rot.length)this.V[v].active=false;
  if(H)this.check(H);
 }
 scc(I){
  const {A,R}=I.L,seen=Array(A.length).fill(false),order=[];function dfs(u){seen[u]=true;for(let v of A[u])if(!seen[v])dfs(v);order.push(u);}
  for(let u=0;u<A.length;u++)if(!seen[u])dfs(u);let id=Array(A.length).fill(-1),r=0;
  function dfs2(u){id[u]=r;for(let v of R[u])if(id[v]<0)dfs2(v);}
  for(let u of order.reverse())if(id[u]<0){dfs2(u);r++;}return id;
 }
 reduce(H){
  while(true){
   let I=this.check(H),sid=this.scc(I);
   let picked=null;
   for(let [u,v,e] of I.L.arcs){let a=u>>1,b=v>>1;if(this.V[a].old!==-1||this.V[b].old!==-1)continue;assert(a!==b);
    if(sid[u]===sid[v]){picked=[e,a,(u&1)^(v&1),'sccContractions'];break;}
   }
   if(!picked)for(let [u,v,e] of I.L.arcs){let a=u>>1,b=v>>1;if(this.V[a].old!==-1||this.V[b].old!==-1)continue;
    if(I.A[u]===I.A[v]||I.B[u]===I.B[v]){picked=[e,a,(u&1)^(v&1),'equalContractions'];break;}
   }
   if(!picked)break;this.contract(...picked);this.clean();
  }
  this.deleteRedundant(H);
  while(true){
   const I=this.check(H);let pick=null;
   for(let u=0;u<this.V.length&&!pick;u++)if(this.V[u].active&&this.V[u].old===-1){for(let s=0;s<2;s++){
    const A=I.A[2*u+s];assert(A>0n);if(A&(A-1n))continue;
    let inc=I.L.arcs.filter(([a,b])=>b===2*u+s);assert.equal(inc.length,1);let [a,b,e]=inc[0],old=a>>1;assert(this.V[old].old>=0&&(a&1)===0);assert.equal(this.V[u].rot.filter(k=>this.sign(u,k)===(s^1)).length,1);
    pick={u,s,e,old};break;
   }}
   if(!pick)break;const {u,s,e,old}=pick;
   this.contract(e,old,s,'starContractions');this.clean();
   let J=this.check(H);for(let v=0;v<this.V.length;v++)if(this.V[v].active&&this.V[v].old===-1){assert.equal(I.A[2*v],J.A[2*v]);assert.equal(I.A[2*v+1],J.A[2*v+1]);}
  }
  this.deleteRedundant(H);
  for(let v=0;v<this.V.length;v++)if(this.V[v].active&&this.V[v].old===-1&&!this.V[v].rot.length)this.V[v].active=false;
  if(this.boundary){let [u,i]=this.boundStart,start=this.boundStart,S=new Set();do{assert(this.E[i].aux);assert(!S.has(u+'/'+i));S.add(u+'/'+i);let v=this.other(u,i),r=this.V[v].rot,k=r.indexOf(i);assert(k>=0);[u,i]=[v,r[(k+1)%r.length]];}while(u!==start[0]||i!==start[1]);assert.equal(S.size,2*this.n);stats.boundaryChecks++;}
  this.fullH=H;this.fullRot=this.V.map(v=>v.rot.slice());this.directIds=this.E.flatMap((e,i)=>e.active&&!e.aux&&this.V[e.u].old>=0&&this.V[e.v].old>=0?[i]:[]);this.auxIds=this.E.flatMap((e,i)=>e.active&&e.aux?[i]:[]);stats.directResidualEdges+=this.directIds.length;
  // Strip auxiliary and direct old-old edges to expose the genuine core.
  for(let i=0;i<this.E.length;i++){let e=this.E[i];if(e.active&&(e.aux||this.V[e.u].old>=0&&this.V[e.v].old>=0))this.del(i);}
 }
 deleteRedundant(H){
  for(let i=0;i<this.E.length;i++){const e=this.E[i];if(!e.active||e.aux)continue;const L=this.lit(i),a=2*e.u+e.su,b=2*e.v+e.sv;
   if(this.reach(L.A,a).has(b^1)&&this.reach(L.A,b).has(a^1)){this.del(i,'redundantDeletes');this.check(H);}
  }
 }
 count(){
  let I=this.info(),sid=this.scc(I);for(let [u,v] of I.L.arcs){assert.notEqual(sid[u],sid[v]);if(this.V[u>>1].old===-1&&this.V[v>>1].old===-1){assert(I.A[u]!==I.A[v]&&I.B[u]!==I.B[v]);}}
  const seen=new Set(),D=new Set(),comps=[];
  for(let x=0;x<this.V.length;x++)if(this.V[x].active&&this.V[x].rot.length&&!seen.has(x)){
   const Q=[x];seen.add(x);for(let u of Q)for(let e of this.V[u].rot){let v=this.other(u,e);if(!seen.has(v)){seen.add(v);Q.push(v);}}
   comps.push(Q);
  }
  let totalBound=0,totalH=0,totalPaid=0;
  for(let Q of comps){
   let l=Q.filter(v=>this.V[v].old>=0).length,h=Q.length-l,e=Q.reduce((s,v)=>s+this.V[v].rot.length,0)/2;
   assert(h>0&&l>=4);stats.survivingCoreComponents++;stats.coreVertices+=h;stats.coreEdges+=e;
   let F=[],sumA=0;
   for(let v of Q){
    const r=this.V[v].rot;
    if(this.V[v].old<0){
     const A=I.A[2*v],B=I.B[2*v];assert(A&(A-1n));assert(B&(B-1n));assert.equal(A&B,0n);
     assert(I.L.A[2*v].length>=2&&I.L.R[2*v].length>=2&&I.L.A[2*v+1].length>=2&&I.L.R[2*v+1].length>=2);
     let a=0;for(let i=0;i<r.length;i++)a+=Number(this.sign(v,r[i])!==this.sign(v,r[(i+1)%r.length]));assert(a>=2&&a%2===0);sumA+=a-2;
    }
    for(let k of r){const key=v+'/'+k;if(D.has(key))continue;
     const start=[v,k],verts=[];let u=v,ed=k,s=0,len=0;
     do{assert(!D.has(u+'/'+ed));D.add(u+'/'+ed);stats.faceDartChecks++;let w=this.other(u,ed),rr=this.V[w].rot,j=rr.indexOf(ed),f=rr[(j+1)%rr.length];s+=Number(this.sign(w,ed)===this.sign(w,f));len++;verts.push(w);[u,ed]=[w,f];}while(u!==start[0]||ed!==start[1]);
     assert(len>=3&&s>=2);if(len===3){assert.equal(s,3);stats.triangleFaces++;}else stats.otherFaces++;F.push({len,s,verts});
    }
   }
   assert.equal(l+h-e+F.length,2);const T=F.filter(f=>f.len===3).length,sumS=F.reduce((v,f)=>v+f.s-2,0);
   assert.equal(sumA+sumS,2*l-4);stats.faceIdentityChecks++;
   assert(T<=2*l-4&&2*e-4*h<=4*l-8+T);
   if(this.boundary){const outer=F.find(f=>Q.every(v=>this.V[v].old<0||f.verts.includes(v)));assert(outer&&outer.len>=2*l&&outer.s>=l);assert(T<=l-2&&2*e-4*h<=2*l-4+T);}
   const VS=new Set(Q),arcs=I.L.arcs.filter(([u,v])=>VS.has(u>>1)&&VS.has(v>>1));const inE=new Map(),outE=new Map();arcs.forEach(([u,v],i)=>{if(!inE.has(v))inE.set(v,[]);if(!outE.has(u))outE.set(u,[]);inE.get(v).push(i);outE.get(u).push(i);});
   const next=Array(arcs.length).fill(-1),prev=next.slice();for(let v of Q)if(this.V[v].old<0)for(let s=0;s<2;s++){
    const a=inE.get(2*v+s)||[],b=outE.get(2*v+s)||[];for(let k=0;k<Math.min(a.length,b.length);k++){next[a[k]]=b[k];prev[b[k]]=a[k];}
   }
   let P=0,visits=0,seenArcs=new Set();for(let a=0;a<arcs.length;a++)if(prev[a]<0){
    P++;let L=[arcs[a][0]],b=a;while(b>=0){assert(!seenArcs.has(b));seenArcs.add(b);L.push(arcs[b][1]);b=next[b];}
    let k=L.filter(x=>this.V[x>>1].old<0).length;assert(k<=l-3);visits+=k;
   }
   assert.equal(seenArcs.size,arcs.length);assert(P<=2*e-4*h&&visits>=4*h&&visits<=P*(l-3));stats.directedPaths+=P;stats.hiddenVisits+=visits;
   const phi=Math.max((l-2)**2,1.5*(l-2)*(l-3)),paid=h+sumA/2;
   assert(paid<=phi/(this.boundary?2:1)+1e-9);totalPaid+=paid;totalH+=h;
  }
  if(this.n>=4)assert(totalPaid<=Math.max((this.n-2)**2,1.5*(this.n-2)*(this.n-3))/(this.boundary?2:1)+1e-9);
  stats.restoredPairs+=totalPaid;
  // Restore each signed incidence run as a real pole and each consecutive
  // positive/negative pair as a matched coordinate in a local equality cycle.
  let Vnew=[],Enew=[],map=new Map(),edgePorts=new Map(),rotData=[];
  function node(old){Vnew.push({old,rot:[]});return Vnew.length-1;}
  function add(u,su,v,sv,match=false){let e=Enew.length;Enew.push({u,v,su,sv,match});return e;}
  for(let u=0;u<this.V.length;u++)if(this.V[u].active&&this.V[u].rot.length){
   if(this.V[u].old>=0){let v=node(this.V[u].old);map.set(u,v);for(let e of this.V[u].rot)edgePorts.set(u+'/'+e,v);rotData.push({u,v,old:true});}
   else if(this.V[u].old===-1){
    let R=this.V[u].rot.slice(),i=R.findIndex((e,k)=>this.sign(u,e)!==this.sign(u,R[(k+R.length-1)%R.length]));assert(i>=0);R=R.slice(i).concat(R.slice(0,i));let B=[];for(let e of R){if(!B.length||this.sign(u,e)!==this.sign(u,B[B.length-1][0]))B.push([]);B[B.length-1].push(e);}
    assert(B.length%2===0);let Q=B.map(()=>node(-1)),cycle=[];
    for(let k=0;k<B.length;k++)for(let e of B[k])edgePorts.set(u+'/'+e,Q[k]);
    for(let k=0;k<B.length;k++){let z=(k+1)%B.length;if(B.length===2&&k===1)break;cycle.push(add(Q[k],this.sign(u,B[k][0]),Q[z],this.sign(u,B[z][0]),k%2===0));}
    rotData.push({u,B,Q,cycle,old:false});
   }
  }
  const edgeMap=new Map();for(let i=0;i<this.E.length;i++){let e=this.E[i];if(!e.active)continue;let a=edgePorts.get(e.u+'/'+i),b=edgePorts.get(e.v+'/'+i);assert(a!==undefined&&b!==undefined);edgeMap.set(i,add(a,e.su,b,e.sv));}
  for(let r of rotData){
   if(r.old)Vnew[r.v].rot=this.V[r.u].rot.map(e=>edgeMap.get(e));
   else {const {Q,B,cycle}=r;for(let i=0;i<Q.length;i++){const ext=B[i].map(e=>edgeMap.get(e));Vnew[Q[i]].rot=Q.length===2?[cycle[0],...ext]:[cycle[i],cycle[(i+Q.length-1)%Q.length],...ext];}}
  }
  // The explicit sign-cycle graph is still a signed network in which both
  // poles of each paid pair must be understood as one opposite coordinate.
  // Define a variable id for every matching pair and a sign at its two poles.
  const pid=Array(Vnew.length).fill(-1),ps=pid.slice();let nt=0;
  for(let e of Enew)if(e.match){assert(pid[e.u]<0&&pid[e.v]<0&&e.su!==e.sv);pid[e.u]=pid[e.v]=nt++;ps[e.u]=e.su;ps[e.v]=e.sv;}
  assert.equal(nt,totalPaid);let oldNew=new Map();for(let v=0;v<Vnew.length;v++)if(Vnew[v].old>=0){pid[v]=nt+Vnew[v].old;ps[v]=0;oldNew.set(Vnew[v].old,v);}
  const A=Array.from({length:2*(nt+this.n)},()=>[]);for(let e of Enew)if(!e.match){let u=2*pid[e.u]+ps[e.u],v=2*pid[e.v]+ps[e.v];A[u].push(v^1);A[v].push(u^1);}
  let H=[];for(let i=0;i<this.n;i++){let R=this.reach(A,2*(nt+i));assert(!R.has(2*(nt+i)+1));for(let j=i+1;j<this.n;j++)if(R.has(2*(nt+j)+1))H.push([i,j]);}
  assert.deepEqual(H,I.H);stats.restoredReachChecks++;
  // Check exact planar rotation Euler counts of every restored physical component.
  const Z=new Set(),DD=new Set();for(let i=0;i<Vnew.length;i++)if(!Z.has(i)){
   let Q=[i];Z.add(i);function other(u,e){return Enew[e].u===u?Enew[e].v:Enew[e].u;}
   for(let u of Q)for(let e of Vnew[u].rot){let v=other(u,e);if(!Z.has(v)){Z.add(v);Q.push(v);}}
   let e=Q.reduce((s,u)=>s+Vnew[u].rot.length,0)/2,f=e===0?1:0;for(let v of Q)for(let k of Vnew[v].rot){if(DD.has(v+'/'+k))continue;f++;let u=v,ed=k;do{assert(!DD.has(u+'/'+ed));DD.add(u+'/'+ed);let w=other(u,ed),R=Vnew[w].rot,j=R.indexOf(ed);[u,ed]=[w,R[(j+1)%R.length]];}while(u!==v||ed!==k);}
   assert.equal(Q.length-e+f,2,JSON.stringify({Q,e,f,Vnew,Enew}));stats.rotationChecks++;
  }
  // Restore the recorded direct skeleton edges and marked boundary cycle,
  // then perform the physical old-copy operation at every old root.
  const oldMap=new Map(),dummyMap=new Map();
  for(let u=0;u<this.V.length;u++)if(this.V[u].active&&this.V[u].old>=0){
   let v=oldNew.get(this.V[u].old);if(v===undefined)v=node(this.V[u].old);oldMap.set(u,v);
  }
  for(let e of this.directIds){
   const x=this.E[e];edgeMap.set(e,add(oldMap.get(x.u),0,oldMap.get(x.v),0));
   const u=nt+this.V[x.u].old,v=nt+this.V[x.v].old;A[2*u].push(2*v+1);A[2*v].push(2*u+1);
  }
  function mapRoot(u){if(oldMap.has(u))return oldMap.get(u);if(!dummyMap.has(u))dummyMap.set(u,node(-2));return dummyMap.get(u);}
  const auxNew=new Set();for(let e of this.auxIds){let x=this.E[e],f=add(mapRoot(x.u),0,mapRoot(x.v),0);edgeMap.set(e,f);auxNew.add(f);}
  for(let [u,v] of [...oldMap,...dummyMap])Vnew[v].rot=this.fullRot[u].filter(e=>edgeMap.has(e)).map(e=>edgeMap.get(e));
  // Copy the signed logical junctions and attach new old endpoints.
  const AA=A.map(x=>x.slice());for(let i=0;i<2*this.n;i++)AA.push([]);
  for(let i=0;i<this.n;i++){AA[2*(nt+this.n+i)].push(2*(nt+i));AA[2*(nt+i)+1].push(2*(nt+this.n+i)+1);}
  let HH=[];for(let i=0;i<this.n;i++){let R=this.reach(AA,2*(nt+this.n+i));assert(!R.has(2*(nt+this.n+i)+1));for(let j=i+1;j<this.n;j++)if(R.has(2*(nt+this.n+j)+1))HH.push([i,j]);}
  assert.deepEqual(HH,this.fullH);stats.fullCopyReachChecks++;
  // Transfer each entire actual old fan onto a new positive copy pole.
  // The auxiliary boundary arcs stay at the actual old root.
  for(let [u,v] of oldMap){
   const fan=Vnew[v].rot.filter(e=>!auxNew.has(e)),boundary=Vnew[v].rot.filter(e=>auxNew.has(e));
   let orderFan=fan;
   if(boundary.length){assert.equal(boundary.length,2);let R=Vnew[v].rot,starter=R.findIndex((e,i)=>auxNew.has(e)&&!auxNew.has(R[(i+1)%R.length]));
    if(starter>=0){orderFan=[];for(let k=1;k<R.length;k++){let e=R[(starter+k)%R.length];if(auxNew.has(e))break;orderFan.push(e);}assert.equal(orderFan.length,fan.length);}
   }
   const neg=node(-1),pos=node(-1);
   for(let e of fan){let x=Enew[e];if(x.u===v)x.u=pos;else {assert.equal(x.v,v);x.v=pos;}}
   const contact=add(v,0,neg,1),match=add(neg,1,pos,0,true);
   Vnew[neg].rot=[contact,match];Vnew[pos].rot=[match,...orderFan];
   if(boundary.length){let R=Vnew[v].rot;let out=R.find(e=>auxNew.has(e)&&this.E[[...edgeMap.keys()].find(k=>edgeMap.get(k)===e)].u===u);
    if(out===undefined)out=boundary[0];let inc=boundary.find(e=>e!==out);Vnew[v].rot=[out,contact,inc];
   }else Vnew[v].rot=[contact];
  }
  // No non-aux direct old edge now remains, and every whole rotation is plane.
  for(let i=0;i<Enew.length;i++)if(!auxNew.has(i)){let e=Enew[i];assert(Vnew[e.u].old<0||Vnew[e.v].old<0);}
  const VV=new Set(),FD=new Set();for(let i=0;i<Vnew.length;i++)if(!VV.has(i)){
   let Q=[i];VV.add(i);function oth(u,e){return Enew[e].u===u?Enew[e].v:Enew[e].u;}
   for(let u of Q)for(let e of Vnew[u].rot){let v=oth(u,e);if(!VV.has(v)){VV.add(v);Q.push(v);}}
   let ec=Q.reduce((s,u)=>s+Vnew[u].rot.length,0)/2,fc=ec===0?1:0;
   for(let a of Q)for(let b of Vnew[a].rot){if(FD.has(a+'/'+b))continue;fc++;let u=a,e=b;do{assert(!FD.has(u+'/'+e));FD.add(u+'/'+e);let v=oth(u,e),R=Vnew[v].rot,j=R.indexOf(e);assert(j>=0);[u,e]=[v,R[(j+1)%R.length]];}while(u!==a||e!==b);}
   assert.equal(Q.length-ec+fc,2);stats.fullCopyRotationChecks++;
  }
  if(this.boundary){let u0=oldMap.get(this.boundStart[0]),e0=edgeMap.get(this.boundStart[1]),u=u0,e=e0,S=new Set();do{assert(auxNew.has(e));assert(!S.has(u+'/'+e));S.add(u+'/'+e);let v=Enew[e].u===u?Enew[e].v:Enew[e].u,R=Vnew[v].rot,j=R.indexOf(e);[u,e]=[v,R[(j+1)%R.length]];}while(u!==u0||e!==e0);assert.equal(S.size,2*this.n);stats.fullCopyBoundaryChecks++;}
  return {core:totalPaid,temporary:totalH};
 }
}
function run(t,n,P,E,boundary,label){
 plane(P,E);const N=new Net(t,n,P,E,boundary),I=N.info();if(I.bad.length)return null;
 stats.stocks++;stats.initialPairs+=t;stats.oldDemands+=I.H.length;if(I.H.length)stats.productiveStocks++;
 N.productive(I.H);N.reduce(I.H);const r=N.count();return {label,t,n,m:I.H.length,...r};
}
const rows=[];
function triple(a,b,c){const t=3,P=[[0,20],[0,40],[-20,-10],[-40,-20],[20,-10],[40,-20]],E=[[0,1],[2,3],[4,5],[0,2],[2,4],[0,4]];
 for(let i=0;i<a;i++){P.push([i*2-a+1,100]);E.push([1,P.length-1]);}
 for(let i=0;i<b;i++){P.push([-100,-30-i*2]);E.push([3,P.length-1]);}
 for(let i=0;i<c;i++){P.push([100,-30-i*2]);E.push([5,P.length-1]);}
 const n=a+b+c,order=[...Array.from({length:a},(_,i)=>a-1-i),...Array.from({length:b},(_,i)=>a+i),...Array.from({length:c},(_,i)=>a+b+c-1-i)];
 return run(t,n,P,E,{order,outward:i=>i<a?[0,1]:i<a+b?[-1,0]:[1,0]},'selector-triangle');
}
for(let a=2;a<=5;a++)rows.push(triple(a,a+1,a+2));
function freeClique(t){
 const k=t-1,P=[],E=[];for(let i=0;i<2*k;i++)P.push([100*i,0]);for(let i=0;i<k;i++){E.push([2*i,2*i+1]);if(i+1<k)E.push([2*i+1,2*i+2]);}
 P.push([-200,200],[-200,-200]);E.push([2*k,2*k+1]);
 for(let side of [1,-1])for(let i=0;i<t;i++){
  let x=i===0?-50:i===t-1?200*k-50:200*i-50;P.push([x,side*100]);let p=P.length-1;
  if(i===0)E.push([0,p]);else if(i===t-1)E.push([2*k-1,p]);else E.push([2*i-1,p],[2*i,p]);E.push([2*k+(side===1?0:1),p]);
 }
 return run(t,2*t,P,E,null,'free-extremal-clique');
}
for(let t=2;t<=10;t++)rows.push(freeClique(t));

function equalityRing(t,n){
 const R=100000,P=[],E=[];for(let i=0;i<2*t;i++)P.push([Math.round(R*Math.cos(2*Math.PI*i/(2*t))),Math.round(R*Math.sin(2*Math.PI*i/(2*t)))]);
 for(let q=0;q<t;q++){E.push([2*q,2*q+1]);E.push([2*q+1,2*((q+1)%t)]);}
 for(let i=0;i<n;i++){let p=2*Math.floor(i*t/n)+(i%2);P.push([2*P[p][0],2*P[p][1]]);E.push([p,2*t+i]);}
 return run(t,n,P,E,{order:Array.from({length:n},(_,i)=>i),outward:i=>P[2*t+i]},'alternating-equality-ring');
}
for(let t of [6,12,30,80])rows.push(equalityRing(t,6));
function redundantTriangle(){
 const t=3,P=[[-50,0],[-30,0],[-5,-30],[5,-30],[30,0],[50,0]],E=[[0,1],[2,3],[4,5],[1,2],[3,4],[1,4]];
 // CCW boundary sequence: left-top, left-bottom, bottom-left, bottom-right,
 // right-bottom, right-top, top-right, top-left.
 const O=[[-100,10],[-100,-10],[-10,-100],[10,-100],[100,-10],[100,10],[30,100],[-30,100]],W=[0,0,2,3,5,5,4,1];
 for(let i=0;i<O.length;i++){P.push(O[i]);E.push([W[i],2*t+i]);}
 const n=O.length,outs=[[-1,0],[-1,0],[0,-1],[0,-1],[1,0],[1,0],[0,1],[0,1]];
 return run(t,n,P,E,{order:Array.from({length:n},(_,i)=>i),outward:i=>outs[i]},'two-break-redundant-triangle');
}
rows.push(redundantTriangle());
function grid(k){
 const t=k*k,P=[],E=[];function q(x,y){return y*k+x;}
 for(let y=0;y<k;y++)for(let x=0;x<k;x++){P.push([100*x-10,100*y-10],[100*x+10,100*y+10]);E.push([2*q(x,y),2*q(x,y)+1]);}
 for(let y=0;y<k;y++)for(let x=0;x<k;x++){
  if(x+1<k)E.push([2*q(x,y)+1,2*q(x+1,y)]);
  if(y+1<k)E.push([2*q(x,y)+1,2*q(x,y+1)]);
 }
 const O=[],W=[],out=[];
 for(let y=k-1;y>=0;y--){O.push([-80,100*y]);W.push(2*q(0,y));out.push([-1,0]);}
 for(let x=0;x<k;x++){O.push([100*x,-80]);W.push(2*q(x,0));out.push([0,-1]);}
 for(let y=0;y<k;y++){O.push([100*(k-1)+80,100*y]);W.push(2*q(k-1,y)+1);out.push([1,0]);}
 for(let x=k-1;x>=0;x--){O.push([100*x,100*(k-1)+80]);W.push(2*q(x,k-1)+1);out.push([0,1]);}
 for(let i=0;i<O.length;i++){P.push(O[i]);E.push([W[i],2*t+i]);}
 return run(t,O.length,P,E,{order:Array.from({length:O.length},(_,i)=>i),outward:i=>out[i]},'planar-nonstar-grid');
}
for(let k=2;k<=8;k++)rows.push(grid(k));
function subdividedChain(t){
 const P=[],E=[];for(let j=0;j<2*t;j++)P.push([100*j,0]);for(let q=0;q<t;q++){E.push([2*q,2*q+1]);if(q+1<t)E.push([2*q+1,2*q+2]);}
 // Two old leaves at either endpoint make every chain coordinate nonstar,
 // with the same predecessor and successor sets until equal-A/B contraction.
 P.push([-100,100],[-100,-100],[200*t,100],[200*t,-100]);
 E.push([0,2*t],[0,2*t+1],[2*t-1,2*t+2],[2*t-1,2*t+3]);
 return run(t,4,P,E,{order:[0,1,3,2],outward:i=>i<2?[-1,0]:[1,0]},'long-equal-bank-chain');
}
for(let t of [2,5,20,60])rows.push(subdividedChain(t));

const oct=[[-1000,-500],[-500,-1000],[500,-1000],[1000,-500],[1000,500],[500,1000],[-500,1000],[-1000,500]];
for(let rep=0;rep<500;rep++){
 const t=1+rand(8),P0=[...oct],M=[];let good=true;
 for(let q=0;q<t;q++){let ok=false;for(let k=0;k<100;k++){let a=[rand(1199)-599,rand(1199)-599],b=[rand(1199)-599,rand(1199)-599];if(a[0]===b[0]&&a[1]===b[1]||P0.some(p=>p[0]===a[0]&&p[1]===a[1]||p[0]===b[0]&&p[1]===b[1]))continue;const e=[P0.length,P0.length+1],S=[...P0,a,b];if(!canAdd(S,M,e)||M.some(([u,v])=>on(S[u],S[v],a)||on(S[u],S[v],b)))continue;P0.push(a,b);M.push(e);ok=true;break;}if(!ok){good=false;break;}}
 if(!good)continue;const P=[...P0.slice(8),...oct],E=M.map(e=>e.map(x=>x-8)),cand=[];for(let p=0;p<2*t;p++){for(let q=p+1;q<2*t;q++)if((p>>1)!==(q>>1))cand.push([p,q]);for(let i=0;i<8;i++)cand.push([p,2*t+i]);}
 for(let e of shuffle(cand))if(rand(100)<70&&canAdd(P,E,e))E.push(e);
 // Keep only feasible individual words by direct Boolean evaluation.
 const states=[];for(let s=0;s<1<<t;s++)if(E.every(([u,v])=>u>=2*t||v>=2*t||(u>>1)===(v>>1)||((s>>(u>>1))&1)!==u%2||((s>>(v>>1))&1)!==v%2))states.push(s);
 const keep=Array.from({length:8},(_,i)=>i).filter(i=>states.some(s=>E.every(([u,v])=>v!==2*t+i&&u!==2*t+i||((s>>((u===2*t+i?v:u)>>1))&1)!==(u===2*t+i?v:u)%2)));
 if(keep.length<2)continue;const rename=x=>x<2*t?x:2*t+keep.indexOf(x-2*t),EE=E.filter(e=>e.every(x=>x<2*t||keep.includes(x-2*t))).map(e=>e.map(rename)),PP=[...P.slice(0,2*t),...keep.map(i=>P[2*t+i])];
 run(t,keep.length,PP,EE,{order:keep.map((_,i)=>i),outward:i=>PP[2*t+i]},'random');
}
console.log(JSON.stringify({stats,rows},null,2));
