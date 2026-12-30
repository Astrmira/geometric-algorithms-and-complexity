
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
 function allowed(a,b){if(a<n&&b<n)return true;if(a<n)return neg(plantOld[a],b);if(b<n)return neg(plantOld[b],a);return plantOld.every(s=>neg(s,a)||neg(s,b));}
 function addPair(j){
  let p=n+2*j,q=p+1,choices=[];
  for(let f=0;f<F.length;f++)for(let i=0;i<F[f].length;i++)for(let a of [p,q])if(allowed(F[f][i],a))choices.push([f,i,a]);
  assert(choices.length);let [f,i,a]=choices[rn(choices.length)],x=F[f][i],b=a===p?q:p;
  F[f]=F[f].slice(0,i).concat([x,a,b,a],F[f].slice(i));match.push([p,q]);comp.push([x,a]);E.add(key(p,q));E.add(key(x,a));
 }
 function addComparison(m){
  let choices=[];for(let f=0;f<F.length;f++){let L=F[f];for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++){
   let a=L[i],b=L[j];if(a===b||E.has(key(a,b))||!allowed(a,b))continue;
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
 let n=P.length-2*t,N=n+2*t,rim=Array.from({length:n},(_,i)=>i),E0=rim.map((a,i)=>[a,rim[(i+1)%n]]).concat(match,comp.filter(([a,b])=>a>=n||b>=n||((a-b+n)%n!==1&&(b-a+n)%n!==1)));segmentCheck(P,E0);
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



const ds={stocks:0,oldRoots:0,directEdges:0,exactColors:0,maxChi:0,tight:0,fixedDeletionChecks:0,sourceChecks:0,independentSourceGroups:0,sourceNontrivial:0,sourceEmpty:0,sourceOddCycles:0,sourceSingletonBip:0,sourceGroupsMixedDirect:0,sourceSpokes:0,chambers:0,chamberColorings:0,chamberPaid:0,mergedWordChecks:0,mergedAdjChecks:0,otherAdjChecks:0,crossChamberNonedgeChecks:0,rotationDarts:0,actualArcContractions:0,parallelEdges:0,sourceColorings:0,fullColorAdjChecks:0,planted:0};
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
  if(spokes.has(a)){assert(leaves.length===1?f===h:f!==h);leafAdd(f,a);leafAdd(h,a);}else{assert.equal(f,h);oldBy.set(a,f);}
 }
 assert.equal(gapFaces.size,leaves.length);for(let f of gapFaces)assert.equal(leafFaces.get(f).size,Math.min(2,leaves.length));
 const incident=Array.from({length:n+2*t},()=>new Set);
 for(let[k,f]of D){let[a,b]=k.split(',').map(Number);incident[a].add(find(f));incident[b].add(find(f));}
 let coordBy=new Map;
 for(let j=0;j<t;j++){let a=n+2*j,b=a+1;if(Q.has(a)){assert(Q.has(b));continue;}
  assert.equal(incident[a].size,1);assert.equal(incident[b].size,1);let f=[...incident[a]][0];assert.equal(f,[...incident[b]][0]);assert(f!==out);coordBy.set(j,f);}
 ds.chambers+=gapFaces.size;return{gapFaces,leafFaces,oldBy,coordBy,find,keep};
}

function Hgraph(n,P,E,hidden=false){
 const D=new Set(E.filter(([a,b])=>a<n&&b<n).map(e=>key(...e))),T=P.words.map(P.mask),H=Array.from({length:n},()=>new Set);
 assert(T.every(v=>v!==0n));for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)if((T[a]&T[b])===0n||(!hidden&&D.has(key(a,b)))){H[a].add(b);H[b].add(a);}return H;
}
function chromatic(H){
 let n=H.length;if(!n)return{k:0,colors:[]};let C=Array(n).fill(-1);
 function avail(a){return new Set([...H[a]].map(v=>C[v]).filter(c=>c>=0));}
 function choose(){let best=-1,sat=-1,deg=-1;for(let i=0;i<n;i++)if(C[i]<0){let a=avail(i).size,d=H[i].size;if(a>sat||a===sat&&d>deg){best=i;sat=a;deg=d;}}return best;}
 let k=0;for(let i=0;i<n;i++){let a=choose(),S=avail(a),c=0;while(S.has(c))c++;C[a]=c;k=Math.max(k,c+1);}let ans=C.slice();C.fill(-1);
 function rec(i,u){if(u>=k)return;if(i===n){k=u;ans=C.slice();return;}let a=choose(),S=avail(a);for(let c=0;c<=u&&c<k-1;c++)if(!S.has(c)){C[a]=c;rec(i+1,Math.max(u,c+1));C[a]=-1;}}
 rec(0,0);assert(ans.every((c,i)=>[...H[i]].every(j=>ans[j]!==c)));return{k,colors:ans};
}
function fixedReduction(g,P,H,h){
 let cond=h===null?P.B:P.B.filter(s=>P.neg(s,h));assert(cond.length);
 let flex=Array.from({length:g.t},(_,i)=>i).filter(j=>cond.some(s=>((s^cond[0])>>j&1)!==0));assert(flex.length<g.t);
 let roots=Array.from({length:g.n},(_,i)=>i),W=new Map(roots.map(a=>[a,P.words[a]])),C=restrict(g,roots,flex,W);
 C.comp.push(...g.comp.filter(([a,b])=>a<g.n&&b<g.n));
 let B0=bank(C.n,C.t,C.comp);sameSet(fullBankProject(cond,flex),new Set(B0.B));
 let K=Hgraph(C.n,B0,C.comp);for(let a=0;a<g.n;a++)sameSet(H[a],K[a]);
 let col=chromatic(K);assert(col.k<=C.t+3);ds.fixedDeletionChecks++;return col;
}
function localArc(g,C,Q,spokes,f,coords){
 const n=g.n,oldF=[...spokes.keys()],isSource=a=>spokes.has(a);
 const origS=Array.from({length:n+2*g.t},()=>new Map());
 for(let L of g.F)for(let i=0;i<L.length;i++)origS[L[(i+1)%L.length]].set(L[i],L[(i+2)%L.length]);
 function keptNext(v,u){let a=origS[v].get(u),steps=0;while(!C.keep.has(key(v,a))){a=origS[v].get(a);assert(++steps<origS[v].size);}return a;}
 let start=-1;
 for(let i=0;i<n;i++){let a=g.rim[i],b=g.rim[(i+1)%n];if(isSource(a)&&C.find(g.D.get(a+','+b))===f){start=i;break;}}
 assert(start>=0);let rimPath=[g.rim[start]],l=start;do{l=(l+1)%n;rimPath.push(g.rim[l]);}while(!isSource(g.rim[l]));
 let roots=rimPath.slice(1,-1),A=rimPath[0],B=rimPath.at(-1);assert(roots.length);
 assert(roots.every(a=>C.oldBy.get(a)===f));assert(C.leafFaces.get(f).has(A)&&C.leafFaces.get(f).has(B));
 let face=[],u=A,v=rimPath[1];do{face.push(u);[u,v]=[v,keptNext(v,u)];}while(u!==A||v!==rimPath[1]);assert(rimPath.every((a,i)=>face[i]===a));
 let insideHidden=new Set(coords.flatMap(j=>[n+2*j,n+2*j+1])),inside=new Set([...roots,...insideHidden]),collapse=new Set([...Q,A,B]),keep=new Map,cmp=[],oldN=roots.length+1,mp=new Map(roots.map((a,i)=>[a,i+1]));for(let a of collapse)mp.set(a,0);
 coords.forEach((j,i)=>{mp.set(n+2*j,oldN+2*i);mp.set(n+2*j+1,oldN+2*i+1);});
 let edges=[];
 function add(a,b,isComp=false){let k=key(a,b);if(!keep.has(k)){assert(g.E.has(k));keep.set(k,edges.length);edges.push({a:mp.get(a),b:mp.get(b),oa:a,ob:b});}
  if(isComp)cmp.push([mp.get(a),mp.get(b)]);}
 let rimIds=[];for(let i=0;i<rimPath.length-1;i++){add(rimPath[i],rimPath[i+1]);rimIds.push(keep.get(key(rimPath[i],rimPath[i+1])));}
 for(let j of coords)add(n+2*j,n+2*j+1);
 for(let[a,b]of g.comp){let aa=inside.has(a),bb=inside.has(b);if(aa&&(bb||collapse.has(b))||bb&&(aa||collapse.has(a)))add(a,b,true);}
 for(let e of edges){assert(e.a!==undefined&&e.b!==undefined&&e.a!==e.b);}
 // Each actual separator-corner's original darts are filtered in the true face sector.
 // Arc order is from B back to A along separator face, with both endpoint corners included.
 let R=Array.from({length:oldN+2*coords.length},()=>[]);R[0].push(rimIds.at(-1));
 for(let i of Array.from({length:face.length-rimPath.length+1},(_,k)=>k+rimPath.length-1).concat(0)){
  let a=face[i],prev=face[(i+face.length-1)%face.length],next=face[(i+1)%face.length];assert(collapse.has(a));
  let v=origS[a].get(prev),steps=0;while(v!==next){let id=keep.get(key(a,v));if(id!==undefined){assert(!rimIds.includes(id));assert(edges[id].a===0||edges[id].b===0);R[0].push(id);}
   v=origS[a].get(v);assert(++steps<origS[a].size);}
 }
 R[0].push(rimIds[0]);
 for(let a of inside){let i=mp.get(a),first=[...origS[a].keys()][0],v=first;do{let id=keep.get(key(a,v));if(id!==undefined)R[i].push(id);v=origS[a].get(v);}while(v!==first);}
 let sum=0;for(let a=0;a<R.length;a++){assert.equal(new Set(R[a]).size,R[a].length);for(let e of R[a])assert(edges[e].a===a||edges[e].b===a);sum+=R[a].length;}assert.equal(sum,2*edges.length);
 const other=(a,e)=>edges[e].a===a?edges[e].b:edges[e].a,seenV=new Set,seenD=new Set;
 function eqCycle(A,B){if(A.length!==B.length)return false;let j=A.indexOf(B[0]);return j>=0&&B.every((a,i)=>a===A[(i+j)%A.length]);}
 const reverseRim=rimIds.slice().reverse().map((e,i)=>((i===0)?0:roots.length-i+1)+','+e);let outer=0;
 for(let a=0;a<R.length;a++)if(!seenV.has(a)){let S=[a];seenV.add(a);for(let v of S)for(let e of R[v]){let w=other(v,e);if(!seenV.has(w)){seenV.add(w);S.push(w);}}
  let faces=0,ec=S.reduce((z,a)=>z+R[a].length,0)/2;
  for(let a of S)for(let e of R[a])if(!seenD.has(a+','+e)){let u=a,d=e,L=[];do{assert(!seenD.has(u+','+d));seenD.add(u+','+d);L.push(u+','+d);let v=other(u,d),A=R[v],j=A.indexOf(d);[u,d]=[v,A[(j+1)%A.length]];}while(u!==a||d!==e);faces++;if(eqCycle(L,reverseRim))outer++;}
  if(!ec)faces=1;assert.equal(S.length-ec+faces,2);
 }
 assert.equal(outer,1);assert.equal(seenD.size,edges.length*2);ds.rotationDarts+=seenD.size;ds.actualArcContractions++;
 let unique=new Map;for(let e of cmp){let k=key(...e);if(unique.has(k))ds.parallelEdges++;else unique.set(k,e);}
 return{n:oldN,t:coords.length,comp:[...unique.values()],roots};
}
function sourceColor(g,P,H,J,id){
 let S=J.classes[id],h=S[0],q=mate(g.n,h),all=Array.from({length:g.n},(_,i)=>i),H0=Hgraph(g.n,P,g.comp,true),F=forceSet(P,all,h,g.n);
 assert(F.every((a,i)=>F.slice(i+1).every(b=>!H0[a].has(b))));ds.independentSourceGroups++;ds.sourceNontrivial+=+(S.length>1);
 if(!F.length){ds.sourceEmpty++;return fixedReduction(g,P,H,q);}
 let trace=P.B.find(s=>F.every(a=>P.words[a].every(v=>P.neg(s,v))));assert(trace!==undefined);let spokes=new Map;
 for(let a of F){let req=P.words[a].find(v=>S.includes(v));assert(req!==undefined);spokes.set(a,req);}
 ds.sourceSpokes+=F.length;let Fset=new Set(F),sub=F.map((a,i)=>new Set(F.map((b,j)=>H[a].has(b)?j:-1).filter(j=>j>=0))),cF=chromatic(sub);assert(cF.k<=3);ds.sourceGroupsMixedDirect+=+(cF.k>1);
 if(S.length===1){
  if(cF.k===3){assert(F.length>=3&&F.length%2===1);let A=g.rim.filter(a=>Fset.has(a));for(let i=0;i<A.length;i++){let a=A[i],b=A[(i+1)%A.length];assert(H[a].has(b));assert.equal([...H[a]].filter(v=>Fset.has(v)).length,2);}
   assert.equal(forceSet(P,all,q,g.n).length,0);ds.sourceOddCycles++;return fixedReduction(g,P,H,h);}
  ds.sourceSingletonBip++;
 }
 const Q=new Set(S.flatMap(a=>[a,mate(g.n,a)])),C=chamberSource(g,Q,spokes),outerRoots=all.filter(a=>!Fset.has(a));
 for(let i=0;i<outerRoots.length;i++)for(let j=i+1;j<outerRoots.length;j++)if(C.oldBy.get(outerRoots[i])!==C.oldBy.get(outerRoots[j])){assert(!H[outerRoots[i]].has(outerRoots[j]));ds.crossChamberNonedgeChecks++;}
 let colors=Array(g.n).fill(-1),max=1;
 for(let f of C.gapFaces){if(!outerRoots.some(a=>C.oldBy.get(a)===f))continue;
  let coords=[...C.coordBy].filter(([j,z])=>z===f).map(([j])=>j),L=localArc(g,C,Q,spokes,f,coords),B=bank(L.n,L.t,L.comp),G=Hgraph(L.n,B,L.comp);
  ds.chamberColorings++;ds.chamberPaid+=L.t;ds.mergedWordChecks++;
  for(let i=0;i<L.roots.length;i++){let a=L.roots[i];if(F.some(b=>H[a].has(b))){assert(G[0].has(i+1));ds.mergedAdjChecks++;}
   for(let j=i+1;j<L.roots.length;j++){assert.equal(H[a].has(L.roots[j]),G[i+1].has(j+1));ds.otherAdjChecks++;}}
  let col=chromatic(G);assert(col.k<=L.t+3);assert(L.t<=g.t-S.length);max=Math.max(max,col.k);
  let vcol=col.colors[0];L.roots.forEach((a,i)=>{let c=col.colors[i+1];colors[a]=c===vcol?0:c===0?vcol:c;});
 }
 F.forEach((a,i)=>colors[a]=cF.colors[i]===0?0:max+cF.colors[i]-1);
 assert(colors.every(c=>c>=0));for(let a=0;a<g.n;a++)for(let b of H[a])if(a<b){assert(colors[a]!==colors[b]);ds.fullColorAdjChecks++;}
 let k=new Set(colors).size;assert(k<=g.t+3);ds.sourceColorings++;return{k,colors};
}
function test(g,planted=false){
 validate(g);if(!planted)for(let i=0;i<g.n;i++)if(rn(4)===0)g.comp.push([g.rim[i],g.rim[(i+1)%g.n]]);
 let P=bank(g.n,g.t,g.comp);assert(P.B.length&&P.words.every(W=>P.mask(W)!==0n));
 let H=Hgraph(g.n,P,g.comp),H0=Hgraph(g.n,P,g.comp,true),col=chromatic(H);assert(col.k<=g.t+3,JSON.stringify({g:{n:g.n,t:g.t,comp:g.comp,F:g.F},chi:col.k}));ds.stocks++;ds.oldRoots+=g.n;ds.directEdges+=g.comp.filter(([a,b])=>a<g.n&&b<g.n).length;ds.exactColors++;ds.maxChi=Math.max(ds.maxChi,col.k);ds.tight+=+(col.k===g.t+3);ds.planted+=+planted;
 if(g.t===0)return;let fixed=Array.from({length:g.t},(_,i)=>i).some(j=>P.B.every(s=>((s^P.B[0])>>j&1)===0));if(fixed){fixedReduction(g,P,H,null);return;}
 const J=implication(g),active=Array.from({length:g.n},(_,i)=>i);let tried=0;
 for(let id of J.sources){let S=J.classes[id],F=forceSet(P,active,S[0],g.n);if(F.every((a,i)=>F.slice(i+1).every(b=>!H0[a].has(b)))){ds.sourceChecks++;tried++;let C=sourceColor(g,P,H,J,id);assert(C.k<=g.t+3&&C.k>=col.k);}}
 assert(tried>0);
}
// Nontrivial source class; common hidden witness for A,B; two different real
// chamber contractions, external class comparisons, source anchor extra edges.
let P=[[-10,10],[0,10],[10,10],[10,-10],[-10,-10],[-2,0],[0,2],[2,0],[0,-2],[0,4],[0,7],[-1,3],[1,3],[-3,-6],[3,-6],[-8,0],[-8,-3]];
test(coordinateStock(6,[[6,7],[8,5],[6,11],[0,5],[2,7],[0,9],[2,9],[1,10],[3,8],[4,8],[3,14],[4,13],[0,15],[4,16],[0,1]],[[5,6],[7,8],[9,10],[11,12],[13,14],[15,16]],P),true);
test(coordinateStock(1,[[0,3],[1,3],[2,3],[0,1],[1,2],[2,0]],[[3,4]],[[-6,6],[6,6],[0,-6],[0,0],[1,-2]]),true);
test(coordinateStock(1,[[0,4],[1,4],[2,5],[3,5],[0,1],[2,3]],[[4,5]],[[-6,6],[6,6],[6,-6],[-6,-6],[0,2],[0,-2]]),true);
assert(ds.sourceNontrivial>=1&&ds.sourceOddCycles>=1&&ds.actualArcContractions>=2);
for(let z=0;z<3000;z++){let n=4+rn(9),t=1+rn(7);test(gen(n,t));}
assert(ds.sourceColorings>0&&ds.sourceSingletonBip>0);
console.log(JSON.stringify({stats:ds,geometry:{actualEdges:stats.actualEdges,actualDarts:stats.actualDarts}}));
