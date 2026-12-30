'use strict';
const assert=require('node:assert/strict');
let seed=0x918ad234;function rand(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n;}
function shuffle(a){for(let i=a.length-1;i>0;i--){const j=rand(i+1);[a[i],a[j]]=[a[j],a[i]];}return a;}
let stats={stocks:0,productiveStocks:0,physicalSegmentPairs:0,initialPairs:0,oldDemands:0,matchedContractions:0,sccContractions:0,equalContractions:0,starContractions:0,redundantDeletes:0,productivityDeletes:0,parallelDeletes:0,loopDeletes:0,oldReachChecks:0,survivingCoreComponents:0,coreVertices:0,coreEdges:0,triangleFaces:0,otherFaces:0,faceDartChecks:0,faceIdentityChecks:0,directedPaths:0,hiddenVisits:0,restoredPairs:0,restoredReachChecks:0,rotationChecks:0,boundaryChecks:0,fullCopyReachChecks:0,fullCopyRotationChecks:0,fullCopyBoundaryChecks:0,directResidualEdges:0,selectiveCopies:0,selectiveCoverChecks:0};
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
  let I=this.info(),sid=this.scc(I),paidCheck=undefined;for(let [u,v] of I.L.arcs){assert.notEqual(sid[u],sid[v]);if(this.V[u>>1].old===-1&&this.V[v>>1].old===-1){assert(I.A[u]!==I.A[v]&&I.B[u]!==I.B[v]);}}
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
  if(paidCheck!==undefined)assert.equal(paidCheck,totalPaid);stats.restoredPairs+=totalPaid;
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
  // Copy only a verified cover, not every old. This keeps the original
  // exact boundary order and all old roots, without a run-kernel expansion.
  let Kmask=(1n<<BigInt(this.n))-1n;
  if(this.testCoverMasks?.length)Kmask=this.testCoverMasks[0];
  else if(this.n<=12){let best=this.n+1;for(let q=0;q<1<<this.n;q++){let k=indices(BigInt(q),this.n).length;if(k<best&&this.fullH.every(([a,b])=>q>>a&1||q>>b&1)){best=k;Kmask=BigInt(q);}}}
  assert(this.forbidEdges.every(([a,b])=>Kmask>>BigInt(a)&1n||Kmask>>BigInt(b)&1n));
  const Klist=indices(Kmask,this.n),newOld=Array.from({length:this.n},(_,i)=>nt+i);
  const AA=A.map(x=>x.slice());for(let i=0;i<2*Klist.length;i++)AA.push([]);
  for(let j=0;j<Klist.length;j++){let i=Klist[j],p=nt+this.n+j;newOld[i]=p;AA[2*p].push(2*(nt+i));AA[2*(nt+i)+1].push(2*p+1);}
  let HH=[];for(let i=0;i<this.n;i++){let R=this.reach(AA,2*newOld[i]);assert(!R.has(2*newOld[i]+1));for(let j=i+1;j<this.n;j++)if(R.has(2*newOld[j]+1))HH.push([i,j]);}
  assert.deepEqual(HH,this.fullH);stats.fullCopyReachChecks++;stats.selectiveCopies+=Klist.length;stats.selectiveCoverChecks++;
  // Transfer each selected actual old fan onto a new positive copy pole.
  // The auxiliary boundary arcs stay at the actual old root.
  for(let [u,v] of oldMap){if(!(Kmask>>BigInt(this.V[u].old)&1n))continue;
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
  for(let i=0;i<Enew.length;i++)if(!auxNew.has(i)){let e=Enew[i];assert(Vnew[e.u].old<0||Vnew[e.v].old<0||!this.forbidKeys.has(key(Vnew[e.u].old,Vnew[e.v].old)));}
  const VV=new Set(),FD=new Set();for(let i=0;i<Vnew.length;i++)if(!VV.has(i)){
   let Q=[i];VV.add(i);function oth(u,e){return Enew[e].u===u?Enew[e].v:Enew[e].u;}
   for(let u of Q)for(let e of Vnew[u].rot){let v=oth(u,e);if(!VV.has(v)){VV.add(v);Q.push(v);}}
   let ec=Q.reduce((s,u)=>s+Vnew[u].rot.length,0)/2,fc=ec===0?1:0;
   for(let a of Q)for(let b of Vnew[a].rot){if(FD.has(a+'/'+b))continue;fc++;let u=a,e=b;do{assert(!FD.has(u+'/'+e));FD.add(u+'/'+e);let v=oth(u,e),R=Vnew[v].rot,j=R.indexOf(e);assert(j>=0);[u,e]=[v,R[(j+1)%R.length]];}while(u!==a||e!==b);}
   assert.equal(Q.length-ec+fc,2);stats.fullCopyRotationChecks++;
  }
  if(this.boundary){let u0=oldMap.get(this.boundStart[0]),e0=edgeMap.get(this.boundStart[1]),u=u0,e=e0,S=new Set();do{assert(auxNew.has(e));assert(!S.has(u+'/'+e));S.add(u+'/'+e);let v=Enew[e].u===u?Enew[e].v:Enew[e].u,R=Vnew[v].rot,j=R.indexOf(e);[u,e]=[v,R[(j+1)%R.length]];}while(u!==u0||e!==e0);assert.equal(S.size,2*this.n);stats.fullCopyBoundaryChecks++;}
  const np=nt+Klist.length,pm=new Map;for(let [v,x] of oldMap)pm.set(x,this.V[v].old);let qn=0;for(let e of Enew)if(e.match){assert(e.su!==e.sv&&!pm.has(e.u)&&!pm.has(e.v));pm.set(e.u,this.n+2*qn+e.su);pm.set(e.v,this.n+2*qn+e.sv);qn++;}assert.equal(qn,np);
 const rl=Array.from({length:this.n+2*np},()=>[]),Wl=[],lit=u=>pm.get(u)<this.n?2*pm.get(u):this.n+pm.get(u);
 for(let [u,v] of pm){let L=Vnew[u].rot;if(v<this.n){let k=L.findIndex((e,i)=>auxNew.has(e)&&!auxNew.has(L[(i+1)%L.length]));let Q=[];if(k>=0)for(let j=1;j<L.length;j++){let e=L[(k+j)%L.length];if(auxNew.has(e))break;Q.push(e);}L=Q;}
  rl[v]=L.map(i=>{let e=Enew[i];return pm.get(e.u===u?e.v:e.u);});}
 for(let i=0;i<Enew.length;i++){let e=Enew[i];if(!e.match&&!auxNew.has(i))Wl.push([lit(e.u),lit(e.v)]);}
 sphere(this.n,np,Wl,rl);
 return {core:totalPaid,temporary:totalH,stock:{n:this.n,t:np,W:Wl,rot:rl}};
 }
}
const ok=(x,m)=>{if(!x)throw Error(m)};
const key=(a,b)=>a<b?a+','+b:b+','+a;
const Eset=E=>new Set(E.map(e=>key(...e)));
const eq=(A,B)=>A.size===B.size&&[...A].every(x=>B.has(x));
const pop32=x=>{x=x>>>0;x-=x>>>1&0x55555555;x=(x&0x33333333)+(x>>>2&0x33333333);return ((x+(x>>>4)&0x0f0f0f0f)*0x01010101)>>>24};
const between=(a,b,c,n)=>{const d=(b-a+n)%n,e=(c-a+n)%n;return 0<d&&d<e};
function crosses(e,f,n){const [a,b]=e,[c,d]=f;return new Set([...e,...f]).size===4&&between(a,c,b,n)!==between(a,d,b,n)}
const dist=(a,b,n)=>(b-a+n)%n;
const canonical=(m,n)=>{const full=(1<<n)-1;let best=m;for(let b of[m,full^m])for(let r=0;r<2;r++){if(r){let x=0;for(let j=0;j<n;j++)if(b&(1<<j))x|=1<<(n-1-j);b=x}for(let i=0;i<n;i++){best=Math.min(best,b);b=((b<<1)&full)|(b>>(n-1))}}return best===m};
function phys(n,l){return l<2*n?l>>1:l-n}
function project(n,t,W){
 const N=2*(n+t),adj=Array.from({length:N},()=>[]),pred=Array.from({length:N},()=>new Set),E=new Set;
 for(const[a,b]of W){adj[a].push(b^1);adj[b].push(a^1)}
 for(let a=0;a<n;a++){const Q=[2*a],S=new Set(Q);for(let i=0;i<Q.length;i++)for(const b of adj[Q[i]])if(!S.has(b)){S.add(b);Q.push(b)}ok(!S.has(2*a+1),'self conflict');for(const l of S)pred[l].add(a);for(let b=a+1;b<n;b++)if(S.has(2*b+1))E.add(key(a,b))}
 return{E,pred};
}
function sphere(n,t,W,rot){
 const N=n+2*t,R=rot.map(a=>[...a]),E=Eset(W.map(e=>e.map(l=>phys(n,l))));for(let k=0;k<t;k++)E.add(key(n+2*k,n+2*k+1));
 for(let i=0;i<n;i++){const next=N+i,prev=N+(i+n-1)%n;R[i]=[next,...R[i],prev];R.push([i,(i+1)%n]);E.add(key(i,next));E.add(key((i+1)%n,next))}
 let m=0;for(let a=0;a<R.length;a++){ok(new Set(R[a]).size===R[a].length,'repeated neighbor');m+=R[a].length;for(const b of R[a])ok(E.has(key(a,b))&&R[b].includes(a),'bad physical incidence')}m/=2;
 const Q=[0],vis=new Set(Q);for(let j=0;j<Q.length;j++)for(const v of R[Q[j]])if(!vis.has(v)){vis.add(v);Q.push(v)}
 ok(vis.size===R.length,'disconnected augmented graph');
 const seen=new Set;let F=0,outer=0;
 for(let a=0;a<R.length;a++)for(const b of R[a]){const start=a+','+b;if(seen.has(start))continue;let u=a,v=b,len=0,dummy=0,hidden=0;F++;
  do{const k=u+','+v;ok(!seen.has(k),'repeated face dart');seen.add(k);len++;if(v>=N)dummy++;if(v>=n&&v<N)hidden++;const L=R[v],j=L.indexOf(u),z=L[(j+L.length-1)%L.length];u=v;v=z}while(u!==a||v!==b);
  if(dummy===n&&hidden===0&&len===2*n)outer++;
 }
 ok(m===E.size&&seen.size===2*m&&R.length-m+F===2&&outer>=1,'nonplane augmented rotation '+JSON.stringify({n,t,V:R.length,m,F,rot,R}));
 return{physicalEdges:m-2*n,faces:F};
}
const Geo=(()=>{const assert=require('node:assert/strict');let stats={physicalSegmentPairs:0,frameSegmentPairs:0};function ori(a,b,c){return (b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);}
function on(a,b,p){return ori(a,b,p)===0&&Math.min(a[0],b[0])<=p[0]&&p[0]<=Math.max(a[0],b[0])&&Math.min(a[1],b[1])<=p[1]&&p[1]<=Math.max(a[1],b[1]);}
function cross(P,e,f){let [a,b]=e,[c,d]=f;if(e.some(x=>f.includes(x))){let u=e.find(x=>f.includes(x)),v=e.find(x=>x!==u),w=f.find(x=>x!==u);return v===w||on(P[u],P[v],P[w])||on(P[u],P[w],P[v]);}let o=[ori(P[a],P[b],P[c]),ori(P[a],P[b],P[d]),ori(P[c],P[d],P[a]),ori(P[c],P[d],P[b])];return o[0]*o[1]<0&&o[2]*o[3]<0||on(P[a],P[b],P[c])||on(P[a],P[b],P[d])||on(P[c],P[d],P[a])||on(P[c],P[d],P[b]);}
function checkPlane(P,E,frame=false){for(let i=0;i<E.length;i++){for(let j=0;j<i;j++){if(frame)stats.frameSegmentPairs++;else stats.physicalSegmentPairs++;assert(!cross(P,E[i],E[j]));}for(let k=0;k<P.length;k++)if(!E[i].includes(k))assert(!on(P[E[i][0]],P[E[i][1]],P[k]));}}

return{checkPlane,stats};})();

function makeGrid(m,L){
 const n=m+L.length,old=[],C=[],I=new Map,W=[],E=[],P=[];
 for(let i=1;i<=m;i++)old.push([100*i+30,-(100*(m+1-i)+30)]);
 for(let[l,r]of L)old.push([100*l-30,-(100*(m+1-r)-30)]);P.push(...old);
 for(let l=1;l<=m;l++)for(let r=l;r<=m;r++)if(L.some(([a,b])=>a<=l&&r<=b)){
  let q=C.length;C.push([l,r]);I.set(key(l,r),q);let y=100*(m+1-r),x=100*l;P.push([x+5,-(y+5)],[x-5,-(y-5)]);E.push([n+2*q,n+2*q+1]);
 }
 const t=C.length,lit=(l,r)=>2*(n+I.get(key(l,r))),wire=(a,b)=>{W.push([a,b]);E.push([phys(n,a),phys(n,b)]);};
 for(let[l,r]of C){let q=lit(l,r);if(l===r)wire(q,2*(l-1));else{wire(q,lit(l+1,r)^1);wire(q,lit(l,r-1)^1);}}
 for(let i=0;i<L.length;i++)wire(2*(m+i),lit(...L[i])^1);
 Geo.checkPlane(P,E);
 const R=Array.from({length:P.length},()=>[]);for(let[a,b]of E){R[a].push(b);R[b].push(a);}
 function cmp(v,w){const h=x=>x[1]>0||x[1]===0&&x[0]>=0?0:1;return h(v)-h(w)||Math.sign(v[1]*w[0]-v[0]*w[1]);}
 for(let x=0;x<R.length;x++)R[x].sort((a,b)=>cmp([P[a][0]-P[x][0],P[a][1]-P[x][1]],[P[b][0]-P[x][0],P[b][1]-P[x][1]]));
 return{m,n,t,C,I,W,R};
}

function indices(mask,n){return Array.from({length:n},(_,i)=>i).filter(i=>!!(mask>>BigInt(i)&1n));}
const pc=x=>{let c=0;for(;x;x&=x-1)c++;return c;};
function dup(G,L,counts){
 const m=G.m,n0=G.n,t=G.t;let map=[],n=m+counts.reduce((a,b)=>a+b,0),pos=0,rows=[];
 for(let i=0;i<m;i++)map[i]=[pos++];for(let i=0;i<L.length;i++){map[m+i]=[];for(let j=0;j<counts[i];j++){map[m+i].push(pos++);rows.push(L[i]);}}
 for(let i=n0;i<n0+2*t;i++)map[i]=[pos++];
 assert.equal(pos,n+2*t);let W=[],rot=Array.from({length:pos},()=>[]);
 function lm(l){if(l<2*n0)return map[l>>1].map(v=>2*v);return[map[l-n0][0]+n];}
 for(let[a,b]of G.W)for(let x of lm(a))for(let y of lm(b))W.push([x,y]);
 for(let a=0;a<G.R.length;a++)for(let x of map[a])rot[x]=G.R[a].flatMap(v=>map[v]);
 sphere(n,t,W,rot);return{n,t,W,rot,rows};
}
function normalize(D){
 const{n,t,W,rot}=D,N=Object.create(Net.prototype);N.n=n;N.t=t;N.V=rot.map((_,i)=>({old:i<n?i:-1,active:true,rot:[]}));N.P=[];N.E=[];
 const ph=l=>l<2*n?l>>1:l-n,idx=new Map;
 for(let i=0;i<t;i++){let a=n+2*i,b=a+1;idx.set(key(a,b),N.E.length);N.E.push({u:a,v:b,su:0,sv:1,active:true,match:true,aux:false});}
 for(let[u,v]of W){let a=ph(u),b=ph(v);assert(!idx.has(key(a,b)));idx.set(key(a,b),N.E.length);N.E.push({u:a,v:b,su:u&1,sv:v&1,active:true,match:false,aux:false});}
 for(let i=0;i<rot.length;i++)N.V[i].rot=rot[i].map(j=>{assert(idx.has(key(i,j)));return idx.get(key(i,j));});
 const out=[],inc=[];for(let i=0;i<n;i++){let a=i,b=(i+1)%n,d=N.V.length;N.V.push({old:-2,active:true,rot:[]});let f=N.E.length;N.E.push({u:a,v:d,su:0,sv:0,active:true,aux:true},{u:d,v:b,su:0,sv:0,active:true,aux:true});out[a]=f;inc[b]=f+1;N.V[d].rot=[f,f+1];}
 for(let i=0;i<n;i++)N.V[i].rot=[out[i],...N.V[i].rot,inc[i]];
 N.boundary={order:Array.from({length:n},(_,i)=>i)};N.boundStart=[0,out[0]];
 for(let i=0;i<t;i++)N.contract(i,n+2*i,0,'matchedContractions');N.clean();
 let I=N.info();assert(!I.bad.length);N.productive(I.H);N.reduce(I.H);return N;
}
const Cstats={stocks:0,duplicateStocks:0,concepts:0,nonstar:0,rawPairs:0,residualEdges:0,forcedMeetings:0,permissionCases:0,matchingChecks:0,oldPairs:0,actualPaid:0,maxPaid:0};
function conceptData(m,L){
 const masks=L.map(([l,r])=>((1<<r)-1)^((1<<(l-1))-1)),C=new Map;
 for(let a=1;a<1<<m;a++){let Q=masks.flatMap((x,i)=>(x&a)===a?[i]:[]);if(!Q.length)continue;let A=Q.reduce((a,i)=>a&masks[i],(1<<m)-1),B=Q.reduce((a,i)=>a|1n<<BigInt(i+m),0n);C.set(String(A)+';'+String(B),{A:BigInt(A),B});}
 const nonstar=[...C.values()].filter(({A,B})=>!!(A&(A-1n))&&!!(B&(B-1n)));Cstats.concepts+=C.size;Cstats.nonstar+=nonstar.length;
 const E=[],F=[];for(let i=0;i<m;i++)for(let j=0;j<L.length;j++)if(masks[j]>>i&1){let edge=[i,m+j];E.push(edge);
  let bc=nonstar.some(({A,B})=>A>>BigInt(i)&1n&&B>>BigInt(m+j)&1n),C4=masks.some((mask,k)=>k!==j&&mask>>i&1&&pc(mask&masks[j])>=2);assert.equal(bc,C4);if(!bc)F.push(edge);}
 // Independent extremal-pair lower certificates: their physical chords cross;
 // any bank containing the four extremes is contained in this concept.
 const nn=m+L.length;for(let {A,B} of nonstar){let aa=indices(A,nn),bb=indices(B,nn);assert(crosses([aa[0],bb[0]],[aa.at(-1),bb.at(-1)],nn));
  const Ac=masks[bb[0]-m]&masks[bb.at(-1)-m],Bc=masks.reduce((M,x,j)=>x>>aa[0]&1&&x>>aa.at(-1)&1?M|1n<<BigInt(j+m):M,0n);assert.equal(A,BigInt(Ac));assert.equal(B,Bc);Cstats.forcedMeetings++;}
 return{nonstar,E,F};
}
function minCover(m,n,F){
 let G=Array.from({length:m},()=>[]),mt=Array(n).fill(-1);for(let[a,b]of F)G[a].push(b);
 function aug(a,S){for(let b of G[a])if(!S.has(b)){S.add(b);if(mt[b]<0||aug(mt[b],S)){mt[b]=a;return true;}}return false;}
 let M=0;for(let i=0;i<m;i++)if(aug(i,new Set))M++;
 let mat=Array(m).fill(-1);for(let b=m;b<n;b++)if(mt[b]>=0)mat[mt[b]]=b;
 let L=new Set(Array.from({length:m},(_,i)=>i).filter(i=>mat[i]<0)),Q=[...L],R=new Set;for(let a of Q)for(let b of G[a])if(mat[a]!==b&&!R.has(b)){R.add(b);if(mt[b]>=0&&!L.has(mt[b])){L.add(mt[b]);Q.push(mt[b]);}}
 let K=0n;for(let i=0;i<m;i++)if(!L.has(i))K|=1n<<BigInt(i);for(let b of R)K|=1n<<BigInt(b);assert.equal(indices(K,n).length,M);assert(F.every(([a,b])=>K>>BigInt(a)&1n||K>>BigInt(b)&1n));
 let best=n+1;for(let z=0;z<1<<m;z++){let Z=new Set;for(let[a,b]of F)if(!(z>>a&1))Z.add(b);best=Math.min(best,pc(z)+Z.size);}assert.equal(best,M);Cstats.matchingChecks++;return{K,M};
}
function check(m,L,G,counts){
 const D=dup(G,L,counts),n=D.n,N=normalize(D),I=N.info(),X=conceptData(m,D.rows),nonstar=X.nonstar;
 let core=new Set;for(let v=0;v<N.V.length;v++)if(N.V[v].active&&N.V[v].old===-1){let A=I.A[2*v],B=I.B[2*v];if(A>>BigInt(m))[A,B]=[B,A];assert(nonstar.some(q=>q.A===A&&q.B===B));let key=String(A)+';'+String(B);assert(!core.has(key));core.add(key);}
 assert.equal(core.size,nonstar.length);
 let F=N.directIds.map(e=>[N.V[N.E[e].u].old,N.V[N.E[e].v].old].sort((a,b)=>a-b));assert(eq(Eset(F),Eset(X.F)));
 assert(eq(Eset(N.fullH),Eset(X.E)));Cstats.stocks++;if(counts.some(x=>x>1))Cstats.duplicateStocks++;Cstats.rawPairs+=G.t;Cstats.residualEdges+=F.length;Cstats.oldPairs+=n*(n-1)/2;
 for(let mode=0;mode<3;mode++){let U=F.filter(([a,b])=>mode===0||mode===2&&(a*7+b*3)%2===0),M=minCover(m,n,U);N.forbidEdges=U;N.forbidKeys=Eset(U);N.testCoverMasks=[M.K];let q=N.count();assert.equal(q.core,nonstar.length);assert.equal(q.temporary,nonstar.length);let cost=q.core+M.M;Cstats.permissionCases++;Cstats.actualPaid+=cost;Cstats.maxPaid=Math.max(Cstats.maxPaid,cost);}
}

const ts={stocks:0,trackFaces:0,localConcepts:0,localResidualVC:0,oldPairs:0,physicalEdges:0,faceDarts:0,paid:0,cofacialChecks:0,oldTerminals:0};
function localStock(m,n,mode){let L=[];for(let i=0;i<n;i++){if(mode===0)L.push([1,m]);else if(mode===1)L.push([1,Math.max(1,m-i)]);else if(mode===2)L.push([i===n-1?1:Math.max(1,m-i),m]);else{let q=Math.round((m-1)*(n-1-i)/(n-1))+1,b=i===0?m:Math.round((m-1)*(n-i)/(n-1))+1;L.push([q,b]);}}
 // If short n skips a column, enlarge intervals to bridge any hole.
 let active=new Set;for(let[l,r]of L)for(let i=l;i<=r;i++)active.add(i);assert.equal(active.size,m);
 let U=[],counts=[];for(let x of L){if(U.length&&U.at(-1)[0]===x[0]&&U.at(-1)[1]===x[1])counts[counts.length-1]++;else{U.push(x);counts.push(1);}}
 let G=makeGrid(m,U),D=dup(G,U,counts),N=normalize(D),X=conceptData(m,L),F=X.F,M=minCover(m,m+n,F);
 N.forbidEdges=F;N.forbidKeys=Eset(F);N.testCoverMasks=[M.K];let out=N.count();assert.equal(out.stock.t,X.nonstar.length+M.M);ts.localConcepts+=X.nonstar.length;ts.localResidualVC+=M.M;return{...out.stock,H:X.E};
}
let seed2=0x9a7b35,rand2=n=>(seed2=(Math.imul(seed2,1664525)+1013904223)>>>0)%n;
function global(r,z){
 let V=2,paths=[],act=[];for(let i=0;i<r;i++){let n=2+rand2(4),P=[0],A=[];for(let j=0;j<n;j++){P.push(V++);A.push(V);P.push(V++);}P.push(V++);P.push(1);paths.push(P);act.push(A);ts.oldTerminals+=n;}
 let O=Array.from({length:r},(_,i)=>i);for(let i=r-1;i>0;i--){let j=rand2(i+1);[O[i],O[j]]=[O[j],O[i]];}
 let faces=[],local=[];
 for(let i=0;i<r;i++){let a=O[i],b=O[(i+1)%r],F=paths[a].concat(paths[b].slice(1,-1).reverse());faces.push(F);
  if((i+z)%4===0)continue;let L=act[a].concat(act[b].slice().reverse()),G=localStock(act[a].length,act[b].length,(i+z)%4);local.push({...G,F,olds:L});ts.trackFaces++;}
 let oldN=V,edgeSet=new Set,arcs=new Set,adj=Array.from({length:V},()=>[]),P=adj.map(()=>new Map());
 for(let F of faces)for(let i=0;i<F.length;i++){let a=F[i],v=F[(i+1)%F.length],q=F[(i+2)%F.length];assert(!arcs.has(a+','+v));arcs.add(a+','+v);if(!edgeSet.has(key(a,v))){edgeSet.add(key(a,v));adj[a].push(v);adj[v].push(a);}assert(!P[v].has(q));P[v].set(q,a);}
 assert.equal(arcs.size,2*edgeSet.size);assert.equal(V-edgeSet.size+faces.length,2);
 let target=new Set(edgeSet);for(let D of local)for(let[a,b]of D.H){let x=D.olds[a],y=D.olds[b],F=faces.filter(Q=>Q.includes(x)&&Q.includes(y));assert.deepEqual(F,[D.F]);target.add(key(x,y));ts.cofacialChecks++;}
 let R=adj.map((L,i)=>{let Q=[L[0]],u=L[0];while(true){let v=P[i].get(u);assert(v!==undefined);if(v===Q[0])break;Q.push(v);u=v;}assert(Q.length===L.length&&new Set(Q).size===L.length);return Q;});
 const W2=[...edgeSet].map(e=>e.split(',').map(x=>2*Number(x))),allE=new Set(edgeSet),nb=e=>{assert(!allE.has(key(...e)));allE.add(key(...e));};
 function insert(old,F,fan){let j=F.indexOf(old),prev=F[(j+F.length-1)%F.length],next=F[(j+1)%F.length],rr=R[old],k=rr.indexOf(next);assert(rr[(k+1)%rr.length]===prev);rr.splice(k+1,0,...fan);}
 let total=0;
 for(let D of local){let q=oldN+2*total,nn=D.olds.length,map=a=>a<nn?D.olds[a]:q+a-nn,lit=a=>a<2*nn?2*D.olds[a>>1]:q+oldN+a-2*nn;
  for(let j=0;j<D.t;j++)nb([q+2*j,q+2*j+1]);for(let[a,b]of D.W){let h=x=>x<2*nn?D.olds[x>>1]:q+x-2*nn;nb([h(a),h(b)]);W2.push([lit(a),lit(b)]);}
  for(let a=0;a<nn;a++)insert(D.olds[a],D.F,D.rot[a].map(map));for(let a=nn;a<nn+2*D.t;a++)R.push(D.rot[a].map(map));total+=D.t;
 }
 for(let i=0;i<oldN;i++){let q=R.length;nb([i,q]);R[i].push(q);R.push([i]);}
 let darts=new Set,F=0,sum=0;for(let a=0;a<R.length;a++){assert.equal(new Set(R[a]).size,R[a].length);sum+=R[a].length;for(let b of R[a])assert(allE.has(key(a,b))&&R[b].includes(a));}assert.equal(sum,2*allE.size);
 for(let a=0;a<R.length;a++)for(let b of R[a]){if(darts.has(a+','+b))continue;let u=a,v=b;F++;do{assert(!darts.has(u+','+v));darts.add(u+','+v);let L=R[v],i=L.indexOf(u);[u,v]=[v,L[(i+L.length-1)%L.length]];}while(u!==a||v!==b);}
 assert.equal(R.length-allE.size+F,2);assert.equal(darts.size,sum);assert(eq(project(oldN,total,W2).E,target));ts.stocks++;ts.oldPairs+=oldN*(oldN-1)/2;ts.physicalEdges+=allE.size;ts.faceDarts+=sum;ts.paid+=total;
}
for(let r=3;r<=10;r++)for(let z=0;z<8;z++)global(r,z);
console.log(JSON.stringify({ts,Cstats,stats,geometry:Geo.stats}));
