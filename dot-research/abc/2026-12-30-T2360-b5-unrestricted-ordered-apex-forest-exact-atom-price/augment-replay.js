'use strict';const assert=require('node:assert/strict'),key=(a,b)=>a<b?a+','+b:b+','+a;let D;const demand=(a,b)=>a!==b&&(!a||!b||D.has(key(a,b)));let S={stocks:0,paid:0,ordinaryBlocks:0,invertedBlocks:0,singleBlocks:0,scaffoldRemoved:0,physicalInsertions:0,rotationDarts:0,projectionChecks:0,bankStocks:0,bankStates:0,maxM:0,census:{},pathExact:0,doubleStarExact:0,threeSpineEndLeafExact:0,matchingBoundChecks:0,sharpConnected:0,sharpMaxK:0,sharpAfterDeletion:0,maxGap:0};
function makeTrees(m,fn){
 if(m===1){fn([]);return;}if(m===2){fn([[0,1]]);return;}
 for(let h=1;h<=m-2;h++){
  let rem=m-h;
  function rec(g,L){if(g===h+1){if(rem!==0)return;let ends=[false,false];for(let [z,o]of L)if(z){if(o===0)ends[0]=true;if(o===h-1)ends[1]=true;}if(h>1&&!ends.every(Boolean))return;
    let order=[],spine=Array.from({length:h},(_,i)=>'s'+i),E=[];
    for(let i=0;i<=h;i++){let[z,o]=L[i];for(let j=0;j<z;j++){let u='l'+i+'_'+j;order.push(u);E.push([u,spine[o]]);}if(i<h)order.push(spine[i]);}
    for(let i=0;i<h-1;i++)E.push([spine[i],spine[i+1]]);
    let map=new Map(order.map((x,i)=>[x,i]));fn(E.map(e=>e.map(x=>map.get(x))));return;}
   for(let z=0;z<=rem;z++){let owners=z?(g===0?[0]:g===h?[h-1]:[g-1,g]):[0];rem-=z;for(let o of owners)rec(g+1,L.concat([[z,o]]));rem+=z;}
  }rec(0,[]);
 }
}

function blocks(V,E){let A=new Map(V.map(a=>[a,[]]));for(let[a,b]of E){A.get(a).push(b);A.get(b).push(a);}if(V.length===2)return [[V,V[0]]];let P=V.filter(a=>A.get(a).length>=2),atoms=[];if(P[0]>V[0])atoms.push([V[0],P[0],P[0]]);for(let i=0;i<P.length-1;i++){let[a,b]=P.slice(i,i+2),z=b===a+1?a:A.get(a).includes(a+1)?a:b;atoms.push([a,b,z]);}if(P.at(-1)<V.at(-1))atoms.push([P.at(-1),V.at(-1),P.at(-1)]);
let R=[];for(let i=0;i<atoms.length;){let[a,b,c]=atoms[i];if(b-a>1){R.push([Array.from({length:b-a+1},(_,j)=>a+j),c]);i++;}else if(i+1<atoms.length&&atoms[i+1][1]-atoms[i+1][0]===1){let d=atoms[i+1][1];assert.equal(b,atoms[i+1][0]);R.push([[a,b,d],b]);i+=2;}else{R.push([[a,b],c]);i++;}}let e=R.flatMap(([B,c])=>B.filter(a=>a!==c).map(a=>key(a,c)));assert.deepEqual(e.sort(),E.map(e=>key(...e)).sort());return R;}
function graph(rim){
 let n=rim.length,F=[rim.slice()],E=new Set(rim.map((a,i)=>key(a,rim[(i+1)%n]))),match=[],comp=[],N=n;
 function add(a,b,M){assert(!E.has(key(a,b)));E.add(key(a,b));(M?match:comp).push([a,b]);}
 function replace(L,...A){let i=F.indexOf(L);assert(i>=0);F.splice(i,1,...A);}
 function pair(L,o){let i=L.indexOf(o);assert(i>=0&&L.lastIndexOf(o)===i);let p=N++,q=N++;add(o,p,false);add(p,q,true);let K=L.slice(0,i).concat([o,p,q,p],L.slice(i));replace(L,K);S.physicalInsertions++;return {p,q,L:K};}
 function parts(L,i,j){if(i>j)[i,j]=[j,i];assert(i!==j);return [L.slice(i,j+1),L.slice(j).concat(L.slice(0,i+1))];}
 function split(L,i,j){let A=parts(L,i,j);assert(A.every(x=>x.length>=3));add(L[i],L[j],false);replace(L,...A);S.physicalInsertions++;return A;}
 function unique(L,a,b){let i=L.indexOf(a),j=L.indexOf(b);assert(i>=0&&j>=0&&i===L.lastIndexOf(a)&&j===L.lastIndexOf(b));return split(L,i,j);}
 function solve(E){ const M=blocks(rim.slice(1),E),K=M.map(B=>[B[0],B[1]]),bounds=[...new Set(M.flatMap(([B])=>[B[0],B.at(-1)]))].sort((a,b)=>a-b);let L=F[0],X=pair(L,0),p=X.p,q=X.q,forceQ=new Set;L=X.L;
  for(let i=0;i<bounds.length;i++){let A=unique(L,q,bounds[i]);if(i+1<bounds.length){L=A.find(F=>F.includes(bounds[i+1]));assert(L);}}
  for(let i=0;i<K.length;i++){
   let [B,C]=M[i],L=F.find(L=>L.includes(q)&&B.every(x=>L.includes(x)));assert(L);
   if(B.length===2){S.singleBlocks++;let[aO,bO]=B;let X=pair(L,bO),b=X.p,a=X.q;forceQ.add(aO);let A=unique(X.L,a,aO),inner=A.find(K=>K.includes(q)&&K.includes(b));assert(inner);let j=inner.indexOf(b),k=inner.indexOf(q);split(inner,j,k);}
   else if(B.length===3&&B[1]===C){S.ordinaryBlocks++;let[aO,M,cO]=B,X=pair(L,aO),b=X.p,a=X.q;forceQ.add(M);L=X.L;let j=L.indexOf(cO),ix=-1;
    for(let h=0;h<L.length;h++)if(L[h]===b){let A=parts(L,h,j),cap=A.find(K=>K.includes(a));if(cap&&cap.includes(M)&&!cap.includes(q)){ix=h;break;}}
    assert(ix>=0);let A=split(L,ix,j),cap=A.find(K=>K.includes(a)),inner=A.find(K=>K.includes(q));assert(cap!==inner&&cap.includes(M));unique(cap,a,M);unique(inner,q,b);}
   else {S.invertedBlocks++;let leaves=B.filter(x=>x!==C);assert(leaves.length>=2&&(C===B[0]||C===B.at(-1)));leaves.forEach(x=>forceQ.add(x));let X=pair(L,leaves[0]),a=X.p,b=X.q;L=X.L;for(let leaf of leaves.slice(1)){let j=L.indexOf(leaf),ix=-1;for(let h=0;h<L.length;h++)if(L[h]===a){let P=parts(L,h,j),inner=P.find(K=>K.includes(b));if(inner&&inner.includes(q)&&inner.includes(C)){ix=h;break;}}assert(ix>=0);let A=split(L,ix,j);L=A.find(K=>K.includes(b));assert(L.includes(q)&&L.includes(C));}let B2=unique(L,q,b),Q=B2.find(K=>K.includes(C)&&K.includes(b));assert(Q);unique(Q,C,b);}
  }
  let keep=comp.filter(([a,b])=>!(a===q&&b<n&&forceQ.has(b)||b===q&&a<n&&forceQ.has(a)));assert(M.flatMap(([B])=>B).filter(a=>!forceQ.has(a)).every(a=>bounds.includes(a)));S.scaffoldRemoved+=comp.length-keep.length;
  return {keep,scaffold:comp.filter(e=>!keep.includes(e))};
 }
 return{get n(){return n},get N(){return N},get t(){return (N-n)/2},rim,F,E,match,comp,solve};
}
function rotations(g,scaffold){
 let F=g.F.concat([g.rim.slice().reverse()]),R=Array.from({length:g.N},()=>new Map()),seen=new Set;
 for(let L of F)for(let i=0;i<L.length;i++){let a=L[i],b=L[(i+1)%L.length],c=L[(i+2)%L.length],k=a+','+b;assert(g.E.has(key(a,b))&&!seen.has(k));seen.add(k);assert(!R[b].has(a));R[b].set(a,c);}
 assert.equal(seen.size,2*g.E.size);assert.equal(g.N-g.E.size+F.length,2);
 let V=R.map(M=>{let a=[...M.keys()][0],u=a,L=[];do{L.push(u);u=M.get(u);assert(u!==undefined&&L.length<=M.size);}while(u!==a);assert.equal(L.length,M.size);return L;});
 for(let[a,b]of scaffold){V[a]=V[a].filter(x=>x!==b);V[b]=V[b].filter(x=>x!==a);}
 seen=new Set;let faces=[];for(let a=0;a<g.N;a++)for(let b of V[a])if(!seen.has(a+','+b)){let u=a,v=b,L=[];do{assert(!seen.has(u+','+v));seen.add(u+','+v);L.push(u);let M=V[v],i=M.indexOf(u);assert(i>=0);[u,v]=[v,M[(i+1)%M.length]];}while(u!==a||v!==b);faces.push(L);}
 assert.equal(g.N-seen.size/2+faces.length,2);let outer=faces.find(L=>L.length===g.n&&L.every(x=>x<g.n));assert(outer);for(let i=0;i<outer.length;i++)assert.equal(outer[(i+1)%outer.length],g.rim[(g.rim.indexOf(outer[i])-1+g.n)%g.n]);S.rotationDarts+=seen.size;return faces;
}
function project(g,comp){
 let {n,N,t}=g,A=Array.from({length:N},()=>[]),mate=p=>n+((p-n)^1);for(let[a,b]of comp){A[a].push(b);A[b].push(a);}
 for(let a=0;a<n;a++){let Q=[],V=new Set;for(let p of A[a])if(!V.has(mate(p))){V.add(mate(p));Q.push(mate(p));}for(let i=0;i<Q.length;i++)for(let p of A[Q[i]])if(p>=n&&!V.has(mate(p))){V.add(mate(p));Q.push(mate(p));}for(let b=a;b<n;b++){assert.equal(A[b].some(p=>V.has(p)),demand(a,b));S.projectionChecks++;}}
 if(t<=11){let W=A.slice(0,n),E=comp.filter(e=>e.every(x=>x>=n)),T=W.map(()=>[]),neg=(s,p)=>((s>>((p-n)>>1))&1)===((p-n)&1);
 for(let s=0;s<1<<t;s++)if(E.every(([a,b])=>neg(s,a)||neg(s,b))){S.bankStates++;for(let a=0;a<n;a++)if(W[a].every(p=>neg(s,p)))T[a].push(s);}assert(T.every(L=>L.length));for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)assert.equal(!T[a].some(s=>T[b].includes(s)),demand(a,b));S.bankStocks++;}
}

function atomAudit(n,N,comp,F,variant=0){
 const key=(a,b)=>a<b?a+','+b:b+','+a, assert=require('node:assert/strict'),mate=p=>n+((p-n)^1),C=Array.from({length:N},()=>[]),phys=new Set,oldA=Array.from({length:n},()=>[]);
 for(let[a,b]of comp){assert(a>=n||b>=n);C[a].push(b);C[b].push(a);phys.add(key(a,b));}
 for(let a=n;a<N;a+=2)phys.add(key(a,a+1));for(let[a,b]of F){oldA[a].push(b);oldA[b].push(a);}
 let seed=(Math.imul(variant+1,2654435761)+n*17+N)>>>0;function shuffle(A){A=A.slice();for(let i=A.length-1;i>0;i--){seed=(Math.imul(seed,1664525)+1013904223)>>>0;let j=seed%(i+1);[A[i],A[j]]=[A[j],A[i]];}return A;}
 if(variant)for(let a=0;a<N;a++)C[a]=shuffle(C[a]);
 function closure(a){let pred=new Map,Q=[];for(let p of C[a]){assert(p>=n&&!pred.has(p));pred.set(p,null);Q.push(p);}for(let i=0;i<Q.length;i++){let p=Q[i];for(let v of C[mate(p)])if(v>=n&&!pred.has(v)){pred.set(v,p);Q.push(v);}}for(let p of Q)assert(!pred.has(mate(p)));return pred;}
 let B=Array.from({length:n},(_,i)=>closure(i));
 function path(a,b){let t=C[b].filter(p=>B[a].has(mate(p)));assert(t.length);let p=mate(variant?t[(variant+b)%t.length]:t[0]),Q=[];while(p!==null){Q.push(p);p=B[a].get(p);assert(p!==undefined);}Q.reverse();let R=[a,...Q.flatMap(x=>[x,mate(x)]),b];assert.equal(new Set(R).size,R.length);for(let i=0;i<R.length-1;i++)assert(phys.has(key(R[i],R[i+1]))&&(i===0||R[i]>=n));return R;}
 const T=Array(n).fill(null);for(let a=1;a<n;a++)T[a]=path(0,a);let pair=p=>Math.floor((p-n)/2),coord=R=>R.filter(p=>p>=n).map(pair),desc=new Map,treeEdges=new Set,treeVertices=new Set,branches=new Map,branchOf=new Map;
 for(let a=1;a<n;a++){let R=T[a],f=R[1];if(!branches.has(f))branches.set(f,[]);branches.get(f).push(a);branchOf.set(a,f);for(let i=0;i<R.length-1;i++){treeEdges.add(key(R[i],R[i+1]));treeVertices.add(R[i]);treeVertices.add(R[i+1]);}for(let k of new Set(coord(R))){if(!desc.has(k))desc.set(k,[]);desc.get(k).push(a);}}
 assert.equal(treeEdges.size+1,treeVertices.size);for(let V of desc.values()){assert.equal(V.length,V.at(-1)-V[0]+1);Audit.descendantIntervals++;}Audit.treeEdges+=treeEdges.size;Audit.rootBranches+=branches.size;
 let comps=[],seen=new Set;for(let a=1;a<n;a++)if(!seen.has(a)){let R=[a];seen.add(a);for(let i=0;i<R.length;i++)for(let v of oldA[R[i]])if(!seen.has(v)){R.push(v);seen.add(v);}R.sort((a,b)=>a-b);assert.equal(R.length,R.at(-1)-R[0]+1);comps.push(R);}
 let longs=[],single=[],numAtoms=0;
 for(let R of comps){if(R.length===1)continue;let A=[];if(R.length===2)A.push([R[0],R[1],R[0]]);else{let P=R.filter(a=>oldA[a].length>=2);if(P[0]>R[0])A.push([R[0],P[0],P[0]]);for(let i=0;i<P.length-1;i++){let[a,b]=P.slice(i,i+2),c=b-a===1?a:oldA[a].includes(a+1)?a:b;A.push([a,b,c]);}if(P.at(-1)<R.at(-1))A.push([P.at(-1),R.at(-1),P.at(-1)]);}numAtoms+=A.length;
  for(let i=0;i<A.length;){let[a,b,c]=A[i];if(b-a>=2){longs.push([a,b,c]);i++;}else{let j=i;while(j<A.length&&A[j][1]-A[j][0]===1)j++;for(let u=i;u<j;u+=2)single.push(A[u].slice(0,2));i=j;}}
 }
 let Lmarks=new Map,Mmarks=new Map,allLong=new Set,lastS=new Set;let potential=P=>Array.from(new Set(coord(P)));
 for(let[a,b,X]of longs){let Y=X===a?b:a,W=a+1+(variant%(b-a-1));assert(W!==X&&W!==Y&&oldA[W].length===1&&oldA[W][0]===X);let P=T[X].slice().reverse(),R=path(Y,X),S=T[W].slice().reverse(),hit=L=>L.findIndex(v=>P.includes(v)),ir=hit(R),is=hit(S);assert(ir>=1&&is>=1);let u=R[ir],v=S[is];assert(P.indexOf(u)<P.indexOf(v));if(u<n)assert.equal(u,X);else assert(B[Y].has(u)&&B[0].has(u));if(v<n)assert.equal(v,0);else assert(B[W].has(v)&&B[X].has(v));
  Audit.longClipChecks++;if(u<n)Audit.oldXHits++;if(v<n)Audit.oldZHits++;if(u>=n&&v>=n)Audit.bothInteriorHits++;
  let I=R.slice(0,ir),J=S.slice(0,is),Z=I.filter(v=>v>=n&&J.includes(v));assert(Z.length);let k=pair(Z[variant%Z.length]),p=n+2*k,q=p+1;if(!B[X].has(p))[p,q]=[q,p];assert(B[X].has(p)&&B[0].has(p)&&B[Y].has(q)&&B[W].has(q));assert(!P.includes(p)&&!P.includes(q)&&desc.has(k)&&desc.get(k).includes(W)&&!desc.get(k).includes(X));assert(desc.get(k).every(v=>(v-X)*(W-X)>0));assert(!Lmarks.has(k));Lmarks.set(k,{X,Y,W,a,b});allLong.add(k);Audit.longMarks++;
 }
 for(let[U,V]of single){let Q=path(U,V),K=potential(Q);for(let k of K){assert(!lastS.has(k));lastS.add(k);if(Lmarks.has(k)){let {X}=Lmarks.get(k);assert(X===U||X===V);assert(!potential(T[U]).includes(k)&&!potential(T[V]).includes(k));Audit.singleLongHits++;assert.fail('signed side confinement violated');}}let free=K.filter(k=>!allLong.has(k));assert(free.length);let k=free[variant%free.length];assert(!Mmarks.has(k));Mmarks.set(k,{U,V,Q});Audit.singleMarks++;}
 let marks=new Map([...Lmarks,...Mmarks]);assert.equal(marks.size,longs.length+single.length);let total=(N-n)/2;assert(marks.size+1<=total);Audit.priceChecks++;Audit.maxP=Math.max(Audit.maxP,marks.size);
 if(C[0].length===1){let k=pair(C[0][0]);assert(!marks.has(k));Audit.singletonChecks++;}
 // Check partial first-branch arrows and the equality-case obstruction on genuine stocks.
 let arrows=new Map,rootMark=new Map;
 for(let[f,R]of branches){let k=pair(f),mark=marks.get(k);if(!mark){Audit.unmarkedFirst++;continue;}let X=mark.X??(B[mark.U].has(f)?mark.U:mark.V);assert(B[X].has(f)&&!R.includes(X));let next=branchOf.get(X);assert(next!==f&&branches.has(next));for(let a of R)assert(oldA[a].includes(X));arrows.set(f,next);rootMark.set(f,{X,k,mark});Audit.markedFirst++;}
 assert(arrows.size<branches.size);Audit.unmarkedRootChecks++;
 for(let f of arrows.keys()){let j=f,L=new Set;while(arrows.has(j)){assert(!L.has(j));L.add(j);j=arrows.get(j);}Audit.arrowsAcyclic++;}
 Audit.stocks++;Audit.maxN=Math.max(Audit.maxN,n);Audit.maxPairs=Math.max(Audit.maxPairs,total);
}
let Audit={stocks:0,arrowsAcyclic:0,unmarkedRootChecks:0,treeEdges:0,rootBranches:0,descendantIntervals:0,longClipChecks:0,oldXHits:0,oldZHits:0,bothInteriorHits:0,longMarks:0,singleLongHits:0,singleMarks:0,priceChecks:0,singletonChecks:0,maxP:0,unmarkedFirst:0,markedFirst:0,twoCycles:0,twoCycleUnmarkedCrossings:0,maxN:0,maxPairs:0};
let Aug={stocks:0,subdivs:0,parallel:0,darts:0,projection:0};
function augment(g,keep,F,face0){let n=g.n,N=g.N,C=keep.slice(),faces=face0.map(L=>L.slice()),rim=g.rim;
 // Subdivide every real comparison once, preserving both oriented face-side occurrences.
 for(let[a,b]of keep){let p=N++,q=N++,hits=0;faces=faces.map(L=>L.flatMap((u,i)=>{let v=L[(i+1)%L.length];if(u===a&&v===b){hits++;return [u,p,q];}if(u===b&&v===a){hits++;return [u,q,p];}return [u];}));assert.equal(hits,2);C.splice(C.findIndex(e=>key(...e)===key(a,b)),1,[a,p],[q,b]);Aug.subdivs++;}
 // Put an independent equivalent comparison chain in parallel with every original-old contact's first new arm, and selected other arms, on one actual face side.
 let pool=C.filter(([a,b],i)=>a<n||b<n||i%7===0);for(let[a,b]of pool){let p=N++,q=N++,i=faces.findIndex(L=>L.some((u,j)=>u===a&&L[(j+1)%L.length]===b));assert(i>=0);let L=faces[i],j=L.findIndex((u,k)=>u===a&&L[(k+1)%L.length]===b);faces[i]=L.slice(0,j+1).concat([p,q],L.slice(j+1));faces.push([a,b,q,p]);C.push([a,p],[q,b]);Aug.parallel++;}
 let edges=new Set(rim.map((u,i)=>key(u,rim[(i+1)%n])));for(let i=n;i<N;i+=2)edges.add(key(i,i+1));for(let[a,b]of C){assert(!edges.has(key(a,b)));edges.add(key(a,b));}let seen=new Set,R=Array.from({length:N},()=>new Map);for(let L of faces)for(let i=0;i<L.length;i++){let a=L[i],b=L[(i+1)%L.length],c=L[(i+2)%L.length],k=a+','+b;assert(edges.has(key(a,b))&&!seen.has(k)&&!R[b].has(a));seen.add(k);R[b].set(a,c);}assert.equal(seen.size,2*edges.size);assert.equal(N-edges.size+faces.length,2);for(let M of R){let first=[...M.keys()][0],u=first,z=0;do{u=M.get(u);assert(u!==undefined&&++z<=M.size);}while(u!==first);assert.equal(z,M.size);}assert(faces.some(L=>L.length===n&&L.every(v=>v<n)));Aug.darts+=seen.size;
 let t=(N-n)/2,old=S.projectionChecks;project({n,N,t},C);Aug.projection+=S.projectionChecks-old;Aug.stocks++;
 for(let v=0;v<4;v++)atomAudit(n,N,C,F,v);
}
function greedyMatch(m,E){let A=Array.from({length:m},()=>[]);for(let[a,b]of E){A[a].push(b);A[b].push(a);}function visit(u,p){let T=A[u].filter(v=>v!==p).map(v=>visit(v,u)),base=T.reduce((s,z)=>s+z[1],0),gain=Math.max(0,...T.map(z=>1+z[0]-z[1]));return [base,base+gain];}return visit(0,-1)[1];}
function run(m,E,sharpK=0){let nu=greedyMatch(m,E);E=E.map(e=>e.map(x=>x+1));D=new Set(E.map(e=>key(...e)));let V=Array.from({length:m},(_,i)=>i+1),g=graph([0,...V]),B=blocks(V,E),{keep,scaffold}=g.solve(E);assert.equal(g.t,B.length+1);assert(g.t<=2*nu+1);S.matchingBoundChecks++;S.maxGap=Math.max(S.maxGap,g.t-(nu+1));if(sharpK){assert.equal(nu,sharpK);assert.equal(g.t,2*sharpK+1);S.sharpConnected++;S.sharpMaxK=Math.max(S.sharpMaxK,sharpK);}let faces=rotations(g,scaffold);project(g,keep);atomAudit(g.n,g.N,keep,E,0);if(m<=12)atomAudit(g.n,g.N,keep,E,1);if(m<=10)augment(g,keep,E,faces);S.stocks++;S.paid+=g.t;S.maxM=Math.max(S.maxM,m);let deg=new Map(V.map(a=>[a,E.filter(e=>e.includes(a)).length])),P=V.filter(a=>deg.get(a)>=2);if(V.every(a=>deg.get(a)<=2)){assert.equal(g.t,Math.floor(m/2)+1);S.pathExact++;}if(P.length===2){let[a,b]=P,l=a-1,k=b-a-1,r=m-b;if(k&&E.some(e=>key(...e)===key(a+1,b)))[l,r]=[r,l];assert.equal(g.t,(k?l>=1:l>=2&&r>=2)?4:3);S.doubleStarExact++;}if(P.length===3&&deg.get(P[1])===2){let[a,b,c]=P;if(b===a+1&&c===b+1){assert.equal(g.t,a-1>=2||m-c>=2?4:3);S.threeSpineEndLeafExact++;}}}
for(let m=2;m<=9;m++){let z=S.stocks;makeTrees(m,E=>run(m,E));S.census[m]=S.stocks-z;}
let seed=1234567;function rand(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n;}
for(let j=0;j<200;j++){let h=1+rand(12),gap=Array(h+1).fill(0).map(()=>rand(8));if(h===1){if(gap[0]+gap[1]<2)gap[0]+=2;}else{gap[0]++;gap[h]++;}let order=[],P=[],E=[],old=0,Z=[];for(let i=0;i<=h;i++){let owner=i===0?0:i===h?h-1:i-1+rand(2);for(let l=0;l<gap[i];l++){Z.push([old++,owner]);}if(i<h)P.push(old++);}for(let[a,b]of Z)E.push([a,P[b]]);for(let i=0;i<h-1;i++)E.push([P[i],P[i+1]]);run(old,E);}
for(let k=1;k<=64;k++){let old=0,E=[],P=[],D=[],all=[];for(let i=0;i<k;i++){let l=2+rand(3),r=1+rand(3),L=Array.from({length:l},()=>old++),c=old++,R=Array.from({length:r},()=>old++);P.push(c);all.push([c,...L,...R]);for(let a of L.concat(R))E.push([c,a]);if(i<k-1)D.push(old++);}for(let i=0;i<k-1;i++)E.push([P[i],D[i]],[D[i],P[i+1]]);let and=E.filter(e=>e.every(a=>!D.includes(a)));assert.equal(and.length,all.reduce((s,A)=>s+A.length-1,0));for(let A of all){assert(A.filter(a=>a<A[0]).length>=2&&A.some(a=>a>A[0]));assert.equal(and.filter(e=>e.every(a=>A.includes(a))).length,A.length-1);S.sharpAfterDeletion++;}run(old,E,k);}
console.log(JSON.stringify({S,Audit,Aug}));