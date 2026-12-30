
'use strict';
const assert=require('node:assert/strict');
let seed=0x92d719b7;
function rn(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return (seed>>>0)%n;}
function sh(a){for(let i=a.length-1;i>0;i--){let j=rn(i+1);[a[i],a[j]]=[a[j],a[i]];}return a;}
const key=(a,b)=>a<b?a+','+b:b+','+a;
const stats={randomStocks:0,actualEdges:0,actualDarts:0,hiddenBanks:0,nonemptyWords:0,cliqueStocks:0,cliques:0,largeCliques:0,maxOldClique:0,rawContacts:0,deletedContacts:0,minContacts:0,minDegreeTests:0,relativeEssentialTests:0,literalIntervalTests:0,poleCapacityTests:0,oneContactWords:0,overloadTrees:0,overload21:0,overload22:0,overloadInNoSingletonClique:0,actualChambers:0,treeRootChamberChecks:0,physicalPairChamberChecks:0,groupDiskChecks:0,groupDemandChecks:0,emptyOtherChamberChecks:0,singletonDeleteChecks:0,plantStocks:0,plant21:0,plant22:0,lowerStocks:0,lowerOlds:0,lowerSegmentChecks:0,lowerConflictChecks:0,lowerBankChecks:0};
function insideFaceIndex(F,a,b){
 const ans=[];for(let f=0;f<F.length;f++){let L=F[f],A=[],B=[];for(let i=0;i<L.length;i++){if(L[i]===a)A.push(i);if(L[i]===b)B.push(i);}for(let i of A)for(let j of B)ans.push([f,Math.min(i,j),Math.max(i,j)]);}
 return ans;
}
function gen(n,t){
 const rim=Array.from({length:n},(_,i)=>i),F=[rim.slice()],comp=[],match=[],E=new Set(rim.map((a,i)=>key(a,rim[(i+1)%n]))),plant=rn(1<<t);
 const neg=(s,a)=>((s>>((a-n)>>1))&1)===((a-n)&1),plantOld=Array.from({length:n},()=>rn(1<<t));
 function allowed(a,b){if(a<n&&b<n)return false;if(a<n)return neg(plantOld[a],b);if(b<n)return neg(plantOld[b],a);return plantOld.every(s=>neg(s,a)||neg(s,b));}
 function addPair(j){
  let p=n+2*j,q=p+1,choices=[];
  for(let f=0;f<F.length;f++)for(let i=0;i<F[f].length;i++)for(let a of [p,q])if(allowed(F[f][i],a))choices.push([f,i,a]);
  assert(choices.length);let [f,i,a]=choices[rn(choices.length)],x=F[f][i],b=a===p?q:p;
  F[f]=F[f].slice(0,i).concat([x,a,b,a],F[f].slice(i));match.push([p,q]);comp.push([x,a]);E.add(key(p,q));E.add(key(x,a));
 }
 function addComparison(m){
  let choices=[];for(let f=0;f<F.length;f++){let L=F[f];for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++){
   let a=L[i],b=L[j];if(a===b||a<n&&b<n||E.has(key(a,b))||!allowed(a,b))continue;
   if(m===1&&a>=n&&b>=n)continue;if(m===2&&(a<n||b<n))continue;choices.push([f,i,j]);}}
  if(!choices.length)return false;let [f,i,j]=choices[rn(choices.length)],L=F[f],a=L[i],b=L[j];F.splice(f,1,L.slice(i,j+1),L.slice(j).concat(L.slice(0,i+1)));E.add(key(a,b));comp.push([a,b]);return true;
 }
 for(let j=0;j<t;j++){addPair(j);for(let k=0;k<rn(4);k++)addComparison(rn(3));}
 for(let z=0;z<3*(n+t);z++)if(!addComparison(z%5?1:0)&&!addComparison(0))break;
 return {n,t,F:F.concat([rim.slice().reverse()]),outer:F.length,rim,comp,match,E,plant};
}
function validate(g){
 const {n,t,F,E,rim,outer}=g,N=n+2*t,D=new Map,R=Array.from({length:N},()=>new Map());
 for(let f=0;f<F.length;f++){let L=F[f];assert(L.length>=3);for(let i=0;i<L.length;i++){let a=L[i],b=L[(i+1)%L.length],c=L[(i+2)%L.length],k=a+','+b;assert(E.has(key(a,b)));assert(!D.has(k));D.set(k,f);assert(!R[b].has(a));R[b].set(a,c);}}
 assert.equal(D.size,2*E.size);assert.equal(N-E.size+F.length,2);assert.equal(F[outer].length,n);
 assert(F[outer].every(x=>x<n));
 for(let a=0;a<N;a++){assert(R[a].size>0);let x=[...R[a].keys()][0],v=x,count=0;do{v=R[a].get(v);assert(v!==undefined);count++;assert(count<=R[a].size);}while(v!==x);assert.equal(count,R[a].size);}
 for(let i=0;i<n;i++)assert(E.has(key(rim[i],rim[(i+1)%n])));
 g.D=D;stats.actualEdges+=E.size;stats.actualDarts+=D.size;
}
function bank(n,t,comp){
 const hidden=comp.filter(([a,b])=>a>=n&&b>=n),words=Array.from({length:n},()=>[]);
 for(let[a,b] of comp){if(a<n&&b>=n)words[a].push(b);if(b<n&&a>=n)words[b].push(a);}
 const neg=(s,a)=>((s>>((a-n)>>1))&1)===((a-n)&1),B=[];
 for(let s=0;s<1<<t;s++)if(hidden.every(([a,b])=>neg(s,a)||neg(s,b)))B.push(s);
 const C=new Map;
 function mask(W){let k=W.slice().sort((a,b)=>a-b).join(',');if(C.has(k))return C.get(k);let z=0n;for(let j=0;j<B.length;j++)if(W.every(a=>neg(B[j],a)))z|=1n<<BigInt(j);C.set(k,z);return z;}
 return{B,words,mask,neg};
}
function exactClique(n,t,comp){
 let P=bank(n,t,comp);assert(P.B.length);let T=P.words.map(P.mask);
 assert(T.every(x=>x!==0n));for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)assert((T[a]&T[b])===0n);
 return T;
}
function projectionByReach(n,t,comp){
 const N=n+2*t,G=Array.from({length:N},()=>[]),mate=x=>n+((x-n)^1);
 for(let[a,b]of comp){if(b>=n)G[a].push(mate(b));if(a>=n)G[b].push(mate(a));}
 const conflicts=new Set;
 for(let a=0;a<n;a++){let Q=[a],S=new Set(Q);for(let u of Q)for(let v of G[u])if(!S.has(v)){S.add(v);Q.push(v);}for(let[x,y]of comp){if(x<n&&S.has(y))conflicts.add(key(a,x));if(y<n&&S.has(x))conflicts.add(key(a,y));}}
 return conflicts;
}
function restrict(g,roots,coords,W){
 const n=roots.length,mp=new Map(roots.map((a,i)=>[a,i]));coords.forEach((j,i)=>{mp.set(g.n+2*j,n+2*i);mp.set(g.n+2*j+1,n+2*i+1);});
 let comp=g.comp.filter(([a,b])=>a>=g.n&&b>=g.n&&mp.has(a)&&mp.has(b)).map(e=>e.map(x=>mp.get(x)));
 roots.forEach(a=>{for(let h of W.get(a))if(mp.has(h))comp.push([mp.get(a),mp.get(h)]);});
 return{n,t:coords.length,comp};
}
function checkSubClique(B){assert(B.t+1>=B.n);exactClique(B.n,B.t,B.comp);let R=projectionByReach(B.n,B.t,B.comp);assert.equal(R.size,B.n*(B.n-1)/2);stats.groupDiskChecks++;stats.groupDemandChecks+=R.size;}
function chamber(g,p,q,A,B,Croots){
 const {n,t,E,D,F,outer,rim}=g,leaves=[A,B,...Croots],keep=new Set(rim.map((a,i)=>key(a,rim[(i+1)%n])));
 keep.add(key(p,q));keep.add(key(A,p));keep.add(key(B,p));for(let a of Croots)keep.add(key(a,q));
 for(let k of keep)assert(E.has(k));
 let pa=F.map((_,i)=>i);function find(i){while(pa[i]!==i){pa[i]=pa[pa[i]];i=pa[i];}return i;}
 for(let k of E)if(!keep.has(k)){let[a,b]=k.split(',').map(Number),f=D.get(a+','+b),h=D.get(b+','+a);pa[find(f)]=find(h);}
 let out=find(outer),inner=new Set;for(let f=0;f<F.length;f++)if(f!==outer){let v=find(f);assert(v!==out);inner.add(v);}assert.equal(inner.size,leaves.length);
 const leafFaces=new Map,coordBy=new Map,oldBy=new Map;
 for(let f of inner)leafFaces.set(f,new Set);
 for(let i=0;i<n;i++){
  let a=rim[i],next=rim[(i+1)%n],prev=rim[(i+n-1)%n],f=find(D.get(a+','+next)),h=find(D.get(prev+','+a));
  assert(f!==out&&h!==out);
  if(leaves.includes(a)){assert(f!==h);leafFaces.get(f).add(a);leafFaces.get(h).add(a);}
  else{assert.equal(f,h);oldBy.set(a,f);}
 }
 for(let A of leafFaces.values())assert.equal(A.size,2);
 const incident=Array.from({length:n+2*t},()=>new Set);
 for(let [k,f] of D){let[a,b]=k.split(',').map(Number);incident[a].add(find(f));incident[b].add(find(f));}
 for(let a=0;a<n;a++)if(!leaves.includes(a)){let others=[...incident[a]].filter(v=>v!==out);assert.equal(others.length,1);assert.equal(others[0],oldBy.get(a));stats.treeRootChamberChecks++;}
 for(let j=0;j<t;j++){let a=n+2*j,b=a+1;if(a===p||a===q)continue;assert.equal(incident[a].size,1);assert.equal(incident[b].size,1);let f=[...incident[a]][0];assert.equal(f,[...incident[b]][0]);assert(f!==out);coordBy.set(j,f);stats.physicalPairChamberChecks++;}
 stats.actualChambers+=inner.size;
 return{inner,leafFaces,coordBy,oldBy};
}
function testOverload(g,roots,W,P,contacts,j,singletons,planted){
 let p=g.n+2*j,q=p+1,A=contacts.get(p)||[],B=contacts.get(q)||[];
 if(A.length<B.length){[A,B]=[B,A];[p,q]=[q,p];}
 assert.equal(A.length,2);assert(B.length===1||B.length===2);
 let C=chamber(g,p,q,A[0],A[1],B),Up=roots.filter(a=>P.mask(W.get(a).concat(p))!==0n),Uq=roots.filter(a=>P.mask(W.get(a).concat(q))!==0n);
 assert(Up.every(a=>!Uq.includes(a)));assert.equal(Up.length+Uq.length,roots.length);
 assert(A.every(a=>Up.includes(a)));assert(B.every(a=>Uq.includes(a)));
 let Fp=[...C.inner].filter(f=>A.every(a=>C.leafFaces.get(f).has(a)));assert.equal(Fp.length,1);Fp=Fp[0];
 let Qs=[...C.inner].filter(f=>B.every(a=>C.leafFaces.get(f).has(a)));
 let nonanchor=Uq.filter(a=>!B.includes(a));if(nonanchor.length){Qs=Qs.filter(f=>nonanchor.every(a=>C.oldBy.get(a)===f));assert.equal(Qs.length,1);}
 assert(Qs.length>=1);let Fq=Qs[0];assert(Fp!==Fq);
 assert(Up.filter(a=>!A.includes(a)).every(a=>C.oldBy.get(a)===Fp));
 for(let a of roots)if(!A.includes(a)&&!B.includes(a)){assert([Fp,Fq].includes(C.oldBy.get(a)));stats.emptyOtherChamberChecks++;}
 let tp=[...C.coordBy].filter(([_,f])=>f===Fp).map(([i])=>i),tq=[...C.coordBy].filter(([_,f])=>f===Fq).map(([i])=>i);
 assert(tp.every(i=>!tq.includes(i)));assert(tp.length+tq.length<=g.t-1);
 checkSubClique(restrict(g,Up,tp,W));checkSubClique(restrict(g,Uq,tq,W));
 stats.overloadTrees++;stats.overload21+=+(B.length===1);stats.overload22+=+(B.length===2);stats.overloadInNoSingletonClique+=+!singletons;
 if(planted){stats.plant21+=+(B.length===1);stats.plant22+=+(B.length===2);}
}
function testClique(g,P,roots,planted=false){
 stats.cliques++;stats.largeCliques+=+(roots.length>=3);stats.maxOldClique=Math.max(stats.maxOldClique,roots.length);assert(roots.length<=g.t+1,JSON.stringify({n:g.n,t:g.t,roots,comp:g.comp}));
 let W=new Map(roots.map(a=>[a,P.words[a].slice()])),T=new Map(roots.map(a=>[a,P.mask(W.get(a))]));
 stats.rawContacts+=[...W.values()].reduce((s,A)=>s+A.length,0);
 for(;;){let changed=false;for(let a of sh(roots.slice()))for(let h of sh(W.get(a).slice())){let w=W.get(a).filter(x=>x!==h),z=P.mask(w);if(roots.every(b=>a===b||(z&T.get(b))===0n)){W.set(a,w);T.set(a,z);changed=true;stats.deletedContacts++;}}
  if(!changed)break;
 }
 let contacts=new Map,singletons=0;
 for(let a of roots){let w=W.get(a);assert(w.length>=1&&w.length<=2);stats.minDegreeTests++;stats.minContacts+=w.length;if(w.length===1){singletons++;stats.oneContactWords++;}
  for(let h of w){let z=P.mask(w.filter(x=>x!==h));assert(roots.some(b=>a!==b&&(z&T.get(b))!==0n));stats.relativeEssentialTests++;
   if(!contacts.has(h))contacts.set(h,[]);contacts.get(h).push(a);
   let compatible=roots.filter(b=>P.mask(W.get(b).concat(h))!==0n);assert(compatible.includes(a));assert(compatible.length<roots.length);
   let l=roots.indexOf(a),seq=roots.slice(l+1).concat(roots.slice(0,l)).map(b=>compatible.includes(b));
   let blocks=seq.reduce((z,v,i)=>z+ +(v&&(i===0||!seq[i-1])),0);assert(blocks<=1);stats.literalIntervalTests++;
  }
 }
 for(let[a,L]of contacts){assert(L.length<=2);stats.poleCapacityTests++;}
 for(let j=0;j<g.t;j++){let p=g.n+2*j,q=p+1,d=(contacts.get(p)||[]).length+(contacts.get(q)||[]).length;if(d>=3)testOverload(g,roots,W,P,contacts,j,singletons,planted);}
 if(singletons){
  let a=roots.find(a=>W.get(a).length===1),p=W.get(a)[0],j=(p-g.n)>>1,remain=roots.filter(b=>b!==a),coords=Array.from({length:g.t},(_,i)=>i).filter(i=>i!==j);
  checkSubClique(restrict(g,remain,coords,W));stats.singletonDeleteChecks++;
 }
 if(planted)assert(!singletons);
}
function testStock(g,planted=false){
 validate(g);if(planted)stats.plantStocks++;else stats.randomStocks++;
 let P=bank(g.n,g.t,g.comp);assert(P.B.length);stats.hiddenBanks++;let T=P.words.map(P.mask);stats.nonemptyWords+=T.filter(x=>x!==0n).length;let count=0;
 if(planted){assert(T.every(v=>v!==0n));for(let i=0;i<g.n;i++)for(let j=i+1;j<g.n;j++)assert((T[i]&T[j])===0n);testClique(g,P,Array.from({length:g.n},(_,i)=>i),true);return;}
 // All cliques of size at least two in the full trace conflict graph, in boundary order.
 function rec(A,start){for(let a=start;a<g.n;a++)if(T[a]!==0n&&A.every(b=>(T[a]&T[b])===0n)){let X=A.concat(a);if(X.length>=2){testClique(g,P,X);count++;}rec(X,a+1);}}
 rec([],0);stats.cliqueStocks+=+(count>0);
}
function orient(a,b,c){return(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);}
function on(a,b,c){return orient(a,b,c)===0&&Math.min(a[0],b[0])<=c[0]&&c[0]<=Math.max(a[0],b[0])&&Math.min(a[1],b[1])<=c[1]&&c[1]<=Math.max(a[1],b[1]);}
function intersects(P,e,f){let[a,b]=e.map(v=>P[v]),[c,d]=f.map(v=>P[v]);let A=orient(a,b,c),B=orient(a,b,d),C=orient(c,d,a),D=orient(c,d,b);return A*B<0&&C*D<0||on(a,b,c)||on(a,b,d)||on(c,d,a)||on(c,d,b);}
function segmentCheck(P,E){let q=0;for(let i=0;i<E.length;i++)for(let j=0;j<i;j++){let a=E[i],b=E[j];if(a.some(v=>b.includes(v))){let x=a.find(v=>b.includes(v)),u=a.find(v=>v!==x),v=b.find(v=>v!==x);assert(!on(P[x],P[u],P[v])&&!on(P[x],P[v],P[u]));}
 else assert(!intersects(P,a,b),JSON.stringify({P,a,b}));q++;}return q;}
function coordinateStock(t,comp,match,P){
 let n=P.length-2*t,N=n+2*t,rim=Array.from({length:n},(_,i)=>i),E0=rim.map((a,i)=>[a,rim[(i+1)%n]]).concat(match,comp);segmentCheck(P,E0);
 let E=new Set(E0.map(e=>key(...e))),R=Array.from({length:N},()=>[]);assert.equal(E.size,E0.length);
 for(let[a,b]of E0){R[a].push(b);R[b].push(a);}
 function half(dx,dy){return +(dy<0||dy===0&&dx<0);}
 for(let a=0;a<N;a++)R[a].sort((b,c)=>{let u=P[b].map((v,i)=>v-P[a][i]),v=P[c].map((v,i)=>v-P[a][i]);return half(...u)-half(...v)||-(u[0]*v[1]-u[1]*v[0]);});
 let F=[],seen=new Set,outer=-1;
 for(let a=0;a<N;a++)for(let b of R[a])if(!seen.has(a+','+b)){let u=a,v=b,L=[];do{assert(!seen.has(u+','+v));seen.add(u+','+v);L.push(u);let A=R[v],i=A.indexOf(u);[u,v]=[v,A[(i+1)%A.length]];}while(u!==a||v!==b);
  if(L.length===n&&L.every(a=>a<n)){outer=F.length;}F.push(L);}
 assert(outer>=0);
 // validate expects each inward rim dart to follow rim[]; orient from its actual interior face.
 let L=F[outer];let rr=L.slice().reverse();
 return{n,t,F,outer,rim:rr,comp,match,E};
}


const coverStats={stocks:0,activeRoots:0,sourceSCCs:0,nontrivialSourceSCCs:0,sourceConflicting:0,nontrivialSourceConflicting:0,sourceCoreVertices:0,sourceSpokes:0,chambers:0,chosenChamberRoots:0,chamberCoordinates:0,conditionalFixed:0,conditionalFlexible:0,conditionalBankEquality:0,conditionalTraceEquality:0,exactForcedSetChecks:0,nonemptyGlobalForces:0,globalForceRootChecks:0,forceSourceMembershipChecks:0,sourceConflictDemandChecks:0,sourceCrosscutPairs:0,sinkGapChecks:0,leafPeelSteps:0,leafNonemptyGroup:0,leafEmptyGroup:0,leafIndependenceChecks:0,leafFixedDeletion:0,leafLiftedModels:0,leafProjectionChecks:0,coveredOlds:0,tightCovers:0,coverMax:0,exactMinCoverChecks:0,planted:0,polyStocks:0,polyRounds:0,polyReachDarts:0,polyOldForceChecks:0,polyPairChecks:0,polyGreedySignChoices:0,polyConditionCoords:0,polyFixedRemoved:0,polyModels:0};
const mate=(n,a)=>n+((a-n)^1);
function implication(g){
 let N=g.n+2*g.t,A=Array.from({length:N},()=>[]);
 for(let[a,b]of g.comp)if(a>=g.n&&b>=g.n){A[mate(g.n,a)].push(b);A[mate(g.n,b)].push(a);}
 let reach=Array.from({length:N},()=>null);for(let a=g.n;a<N;a++){let S=new Set([a]),Q=[a];for(let u of Q)for(let v of A[u])if(!S.has(v)){S.add(v);Q.push(v);}reach[a]=S;}
 function path(a,b){if(!reach[a].has(b))return null;let Q=[a],pre=new Map([[a,null]]);for(let u of Q){if(u===b)break;for(let v of A[u])if(!pre.has(v)){pre.set(v,u);Q.push(v);}}let L=[];for(let u=b;u!==null;u=pre.get(u))L.push(u);return L.reverse();}
 let by=new Map,classes=[];for(let a=g.n;a<N;a++)if(!by.has(a)){let L=[...reach[a]].filter(b=>reach[b].has(a)),id=classes.length;classes.push(L);L.forEach(v=>by.set(v,id));}
 let sources=new Set(classes.map((_,i)=>i)),sinks=new Set(sources);for(let[a,L]of A.entries())if(a>=g.n)for(let b of L)if(by.get(a)!==by.get(b)){sources.delete(by.get(b));sinks.delete(by.get(a));}
 return{A,reach,path,classes,by,sources,sinks};
}
function fullBankProject(B,coords){return new Set(B.map(s=>coords.reduce((z,j,i)=>z|((s>>j&1)<<i),0)));}
function forceSet(P,old,h,n){let q=mate(n,h);return old.filter(a=>P.mask(P.words[a].concat(q))===0n);}
function sameSet(A,B){assert(A.size===B.size&&[...A].every(v=>B.has(v)),JSON.stringify({A:[...A],B:[...B]}));}
function chamberSource(g,Q,spokes){
 const {n,t,E,D,F,outer,rim}=g,leaves=[...spokes.keys()],keep=new Set(rim.map((a,i)=>key(a,rim[(i+1)%n])));
 for(let k of E){let[a,b]=k.split(',').map(Number);if(Q.has(a)&&Q.has(b))keep.add(k);}for(let[a,b]of spokes)keep.add(key(a,b));
 for(let k of keep)assert(E.has(k));
 let pa=F.map((_,i)=>i);function find(i){while(pa[i]!==i){pa[i]=pa[pa[i]];i=pa[i];}return i;}
 for(let k of E)if(!keep.has(k)){let[a,b]=k.split(',').map(Number),f=D.get(a+','+b),h=D.get(b+','+a);pa[find(f)]=find(h);}
 const out=find(outer),gapFaces=new Set,leafFaces=new Map,oldBy=new Map;
 function leafAdd(f,a){if(!leafFaces.has(f))leafFaces.set(f,new Set);leafFaces.get(f).add(a);}
 for(let i=0;i<n;i++){
  let a=rim[i],next=rim[(i+1)%n],prev=rim[(i+n-1)%n],f=find(D.get(a+','+next)),h=find(D.get(prev+','+a));
  assert(f!==out&&h!==out);gapFaces.add(f);gapFaces.add(h);
  if(spokes.has(a)){assert(f!==h);leafAdd(f,a);leafAdd(h,a);}else{assert.equal(f,h);oldBy.set(a,f);}
 }
 assert.equal(gapFaces.size,leaves.length);for(let f of gapFaces)assert.equal(leafFaces.get(f).size,2);
 const incident=Array.from({length:n+2*t},()=>new Set);
 for(let[k,f]of D){let[a,b]=k.split(',').map(Number);incident[a].add(find(f));incident[b].add(find(f));}
 let coordBy=new Map;
 for(let j=0;j<t;j++){let a=n+2*j,b=a+1;if(Q.has(a)){assert(Q.has(b));continue;}
  assert.equal(incident[a].size,1);assert.equal(incident[b].size,1);let f=[...incident[a]][0];assert.equal(f,[...incident[b]][0]);assert(f!==out);coordBy.set(j,f);}
 coverStats.chambers+=gapFaces.size;return{gapFaces,leafFaces,oldBy,coordBy};
}
function extract(g,P,active,J,S){
 let h=S[0],qh=mate(g.n,h),id=J.by.get(h),bar=J.by.get(qh);assert(J.sinks.has(bar));assert(id!==bar);
 let classCoords=new Set(S.map(a=>(a-g.n)>>1)),Q=new Set(S.flatMap(a=>[a,mate(g.n,a)]));assert.equal(Q.size,classCoords.size*2);assert.equal(S.length,classCoords.size);
 for(let[a,b]of g.comp)if(a>=g.n&&b>=g.n&&Q.has(a)!==Q.has(b)){let u=Q.has(a)?a:b;assert(!S.includes(u));}
 const F=forceSet(P,active,h,g.n),spokes=new Map;
 for(let a of active){let req=P.words[a].find(v=>S.includes(v));assert.equal(req!==undefined,F.includes(a));if(F.includes(a)){spokes.set(a,req);coverStats.forceSourceMembershipChecks++;}}
 let pair=null;for(let a of F)for(let b of F)if(a<b&&(P.mask(P.words[a])&P.mask(P.words[b]))===0n)pair=pair||[a,b];if(!pair)return;
 coverStats.sourceConflicting++;coverStats.nontrivialSourceConflicting+=+(S.length>1);
 let [A,B]=pair,route=null;
 for(let a of P.words[A])for(let b of P.words[B])if(!route){let L=J.path(a,mate(g.n,b));if(L)route=L;}
 assert(route);let V=route.map(a=>(a-g.n)>>1);assert.equal(V.length,new Set(V).size);assert(V.every(j=>!classCoords.has(j)));
 let C=chamberSource(g,Q,spokes),f=C.coordBy.get(V[0]);assert(C.gapFaces.has(f)&&V.every(j=>C.coordBy.get(j)===f));assert(C.leafFaces.get(f).has(A)&&C.leafFaces.get(f).has(B));
 let roots=active.filter(a=>a===A||a===B||C.oldBy.get(a)===f),coords=[...C.coordBy].filter(([j,x])=>x===f).map(([j])=>j);
 let cond=P.B.filter(s=>P.neg(s,h));assert(cond.length&&cond.length<P.B.length);
 roots.forEach(a=>{assert(P.mask(P.words[a].concat(h))!==0n);if(a!==A&&a!==B)coverStats.sinkGapChecks++;});
 let flex=coords.filter(j=>cond.some(s=>((s^cond[0])>>j&1)!==0));assert(V.every(j=>flex.includes(j)));assert(flex.length>0);
 coverStats.sourceCoreVertices+=Q.size;coverStats.sourceSpokes+=spokes.size;coverStats.chosenChamberRoots+=roots.length;coverStats.chamberCoordinates+=coords.length;coverStats.conditionalFixed+=coords.length-flex.length;coverStats.conditionalFlexible+=flex.length;
 let W=new Map(roots.map(a=>[a,P.words[a]])),B0=restrict(g,roots,flex,W),P0=bank(B0.n,B0.t,B0.comp);
 sameSet(fullBankProject(cond,flex),new Set(P0.B));coverStats.conditionalBankEquality++;
 for(let i=0;i<roots.length;i++){
  let a=roots[i],orig=cond.filter(s=>P.words[a].every(v=>P.neg(s,v))),here=P0.B.filter(s=>P0.words[i].every(v=>P0.neg(s,v)));sameSet(fullBankProject(orig,flex),new Set(here));assert(here.length);coverStats.conditionalTraceEquality++;
  for(let j=i+1;j<roots.length;j++){let b=roots[j],origConf=(P.mask(P.words[a])&P.mask(P.words[b]))===0n,localConf=(P0.mask(P0.words[i])&P0.mask(P0.words[j]))===0n;assert.equal(origConf,localConf);coverStats.sourceConflictDemandChecks++;}
 }
 for(let i=0;i<flex.length;i++)for(let bit=0;bit<2;bit++){
  let s=g.n+2*flex[i]+bit,L=forceSet(P,active,s,g.n),z=roots.length+2*i+bit,U=forceSet(P0,roots.map((_,i)=>i),z,roots.length).map(i=>roots[i]);sameSet(new Set(L),new Set(U));coverStats.exactForcedSetChecks++;coverStats.nonemptyGlobalForces+=+(L.length>0);coverStats.globalForceRootChecks+=L.length;
 }
 coverStats.sourceCrosscutPairs+=V.length;
}
function peel(n,t,E){
 let P=bank(n,t,E),active=Array.from({length:n},(_,i)=>i);assert(P.B.length&&P.words.every(W=>P.mask(W)!==0n));
 if(n===0)return[];
 if(t===0)return[0];let chosen=null,L;
 for(let a=n;a<n+2*t;a++){
  let F=forceSet(P,active,a,n);if(F.every((u,i)=>F.slice(i+1).every(v=>(P.mask(P.words[u])&P.mask(P.words[v]))!==0n))){chosen=a;L=F;break;}
 }
 assert(chosen!==null,JSON.stringify({n,t,E}));
 coverStats.leafPeelSteps++;coverStats.leafNonemptyGroup+=+(L.length>0);coverStats.leafEmptyGroup+=+(L.length===0);coverStats.leafIndependenceChecks+=L.length*(L.length-1)/2;
 let result=[];if(L.length){let s=P.B.find(s=>L.every(a=>P.words[a].every(h=>P.neg(s,h))));assert(s!==undefined);result.push(s);}
 let rem=active.filter(a=>!L.includes(a));if(rem.length){
  let opposite=mate(n,chosen),cond=P.B.filter(s=>P.neg(s,opposite));assert(cond.length);let flex=Array.from({length:t},(_,i)=>i).filter(j=>cond.some(s=>((s^cond[0])>>j&1)!==0));assert(!flex.includes((chosen-n)>>1));coverStats.leafFixedDeletion+=t-flex.length;
  let W=new Map(active.map(a=>[a,P.words[a]])),G=restrict({n,t,comp:E},rem,flex,W),Q=bank(G.n,G.t,G.comp);
  sameSet(fullBankProject(cond,flex),new Set(Q.B));
  for(let i=0;i<rem.length;i++)for(let j=i+1;j<rem.length;j++){assert.equal((P.mask(P.words[rem[i]])&P.mask(P.words[rem[j]]))===0n,(Q.mask(Q.words[i])&Q.mask(Q.words[j]))===0n);coverStats.leafProjectionChecks++;}
  for(let s of peel(G.n,G.t,G.comp)){let lift=cond[0];flex.forEach((bit,i)=>{let v=s>>i&1;lift=(lift&~(1<<bit))|(v<<bit);});assert(cond.includes(lift));result.push(lift);coverStats.leafLiftedModels++;}
 }
 assert(result.length<=t+1);assert(active.every(a=>result.some(s=>P.words[a].every(h=>P.neg(s,h)))));return result;
}


function auditPoly(n,t,E,C,H,W,models=null){
 const oracle=bank(n,t,E),Ts=oracle.words.map(oracle.mask);assert(oracle.B.length);
 if(models===null){
  for(let a=0;a<n;a++)for(let h=n;h<n+2*t;h++){assert.equal(C[a].has(h),oracle.mask(W[a].concat(mate(n,h)))===0n);coverStats.polyOldForceChecks++;}
  for(let a=0;a<n;a++)for(let b=a+1;b<n;b++){assert.equal(H[a].has(b),(Ts[a]&Ts[b])===0n);coverStats.polyPairChecks++;}
 }else{
  assert(models.every(x=>oracle.B.includes(x)));for(let i=0;i<n;i++)assert(models.some(x=>W[i].every(h=>oracle.neg(x,h))));
 }
}

function polyCover(n,t,E){
 if(!n)return [];
 let N=n+2*t,A=Array.from({length:N},()=>[]),W=Array.from({length:n},()=>[]);
 for(let[a,b]of E){if(a<n){assert(b>=n);W[a].push(b);}else if(b<n)W[b].push(a);else{A[mate(n,a)].push(b);A[mate(n,b)].push(a);}}
 let R=Array.from({length:N},()=>null);
 for(let a=n;a<N;a++){let S=new Set([a]),Q=[a];for(let u of Q)for(let v of A[u]){coverStats.polyReachDarts++;if(!S.has(v)){S.add(v);Q.push(v);}}R[a]=S;}
 let fixed=new Set;for(let a=n;a<N;a++){assert(!(R[a].has(mate(n,a))&&R[mate(n,a)].has(a)));if(R[mate(n,a)].has(a))fixed.add(a);}
 const consistent=S=>[...S].every(a=>!S.has(mate(n,a)));
 function close(U){let S=new Set(fixed);for(let a of U)for(let v of R[a])S.add(v);return S;}
 let C=W.map(close);assert(C.every(consistent));
 const intersectConflict=(S,T)=>[...S].some(a=>T.has(mate(n,a)));
 let H=Array.from({length:n},()=>new Set);for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)if(intersectConflict(C[a],C[b])){H[a].add(b);H[b].add(a);}
 // INDEPENDENT oracle of the just-computed polynomial forced sets and old conflict relation.
 // This check uses exponential small native banks, but the algorithm above and below never reads it.
 auditPoly(n,t,E,C,H,W);
 // The polynomial constructor starts here with only R, C, H, W, fixed and actual comparisons.
 if(!t)return[0];coverStats.polyRounds++;
 let h=null,F=null;for(let a=n;a<N;a++){let L=C.map((S,i)=>S.has(a)?i:-1).filter(i=>i>=0);if(L.every((u,i)=>L.slice(i+1).every(v=>!H[u].has(v)))){h=a;F=L;break;}}
 assert(h!==null);let models=[];
 function model(U){let S=close(U);assert(consistent(S));for(let a=n;a<N;a+=2)if(!S.has(a)&&!S.has(a+1)){let T=new Set([...S,...R[a]]);coverStats.polyGreedySignChoices++;if(consistent(T))S=T;else{S=new Set([...S,...R[a+1]]);assert(consistent(S));}}
  assert.equal(S.size,t);let x=0;for(let j=0;j<t;j++)if(S.has(n+2*j+1))x|=1<<j;return x;}
 if(F.length)models.push(model(F.flatMap(a=>W[a])));
 let Fset=new Set(F),rem=Array.from({length:n},(_,i)=>i).filter(a=>!Fset.has(a));
 if(rem.length){
  let U=close([mate(n,h)]);assert(consistent(U));let flex=Array.from({length:t},(_,i)=>i).filter(j=>!U.has(n+2*j)&&!U.has(n+2*j+1));
  assert(flex.length<t);coverStats.polyConditionCoords+=flex.length;coverStats.polyFixedRemoved+=t-flex.length;
  let WW=new Map(W.map((L,i)=>[i,L])),G=restrict({n,t,comp:E},rem,flex,WW);
  let Y=polyCover(G.n,G.t,G.comp),base=0;for(let j=0;j<t;j++)if(U.has(n+2*j+1))base|=1<<j;
  for(let z of Y){let x=base;flex.forEach((j,i)=>{if(z>>i&1)x|=1<<j;});models.push(x);}
 }
 assert(models.length<=t+1);
 // Independent final witness check; not used to make the decisions.
 auditPoly(n,t,E,C,H,W,models);
 return models;
}

function exactMin(P,A){
 if(!A.length)return 0;let T=P.words.map(P.mask),C=[...new Set(P.B.map((_,i)=>A.reduce((m,a,j)=>m|((T[a]>>BigInt(i)&1n)?1<<j:0),0)))].filter(m=>m);
 C=C.filter((a,i)=>!C.some((b,j)=>i!==j&&(a&b)===a));let full=(1<<A.length)-1,dp=new Int16Array(1<<A.length);dp.fill(-1);dp[0]=0;
 function solve(m){if(dp[m]>=0)return dp[m];let opts=null;for(let j=0;j<A.length;j++)if(m>>j&1){let L=C.filter(a=>a>>j&1);if(opts===null||L.length<opts.length)opts=L;}let z=99;for(let a of opts)z=Math.min(z,1+solve(m&~a));dp[m]=z;return z;}
 return solve(full);
}
function test(g,plant=false){
 validate(g);let P=bank(g.n,g.t,g.comp),active=Array.from({length:g.n},(_,i)=>i).filter(a=>P.mask(P.words[a])!==0n);assert(P.B.length);if(!active.length)return;
 coverStats.stocks++;coverStats.activeRoots+=active.length;coverStats.planted+=+plant;
 let J=implication(g);for(let id of J.sources){let S=J.classes[id],h=S[0];if(P.B.some(s=>P.neg(s,h))&&P.B.some(s=>!P.neg(s,h))){coverStats.sourceSCCs++;coverStats.nontrivialSourceSCCs+=+(S.length>1);extract(g,P,active,J,S);}}
 let W=new Map(active.map(a=>[a,P.words[a]])),G=restrict(g,active,Array.from({length:g.t},(_,i)=>i),W),models=peel(G.n,G.t,G.comp);assert(models.length<=g.t+1);
 let poly=polyCover(G.n,G.t,G.comp);coverStats.polyStocks++;coverStats.polyModels+=poly.length;assert(poly.length<=g.t+1);let chi=exactMin(P,active);assert(chi<=poly.length);assert(chi<=models.length&&chi<=g.t+1);coverStats.exactMinCoverChecks++;coverStats.coveredOlds+=active.length;coverStats.tightCovers+=+(chi===g.t+1);coverStats.coverMax=Math.max(coverStats.coverMax,models.length);
}
// A two-pair actual source SCC, a nontrivial conditional fixed local pair,
// a flexible chamber path, an extra gap root and outside anchor requirements.
let P=[[-10,10],[0,10],[10,10],[10,-10],[-10,-10],[-2,0],[0,2],[2,0],[0,-2],[-3,5],[3,5],[0,7],[1,8],[-1,3],[1,3],[-3,-6],[3,-6],[-8,0],[-8,-3]];
test(coordinateStock(7,[[6,7],[8,5],[6,13],[0,5],[2,7],[0,9],[2,10],[1,11],[3,8],[4,8],[3,16],[4,15],[0,17],[4,18]],[[5,6],[7,8],[9,10],[11,12],[13,14],[15,16],[17,18]],P),true);
assert(coverStats.nontrivialSourceConflicting>=1&&coverStats.conditionalFixed>=1&&coverStats.exactForcedSetChecks>=2);
for(let z=0;z<6000;z++){let n=4+rn(11),t=1+rn(8);test(gen(n,t));}
assert(coverStats.sourceConflicting>0&&coverStats.leafPeelSteps>0);
console.log(JSON.stringify({coverStats,geometry:{actualEdges:stats.actualEdges,actualDarts:stats.actualDarts}}));
