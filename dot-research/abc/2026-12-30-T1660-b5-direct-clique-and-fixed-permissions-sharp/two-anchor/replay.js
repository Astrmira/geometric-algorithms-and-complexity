
'use strict';
const assert=require('node:assert/strict');
let seed=0x92d719b7;
function rn(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return (seed>>>0)%n;}
function sh(a){for(let i=a.length-1;i>0;i--){let j=rn(i+1);[a[i],a[j]]=[a[j],a[i]];}return a;}
const key=(a,b)=>a<b?a+','+b:b+','+a;
const stats={randomStocks:0,actualEdges:0,actualDarts:0,hiddenBanks:0,nonemptyWords:0,cliqueStocks:0,cliques:0,largeCliques:0,maxOldClique:0,rawContacts:0,deletedContacts:0,minContacts:0,minDegreeTests:0,relativeEssentialTests:0,literalIntervalTests:0,poleCapacityTests:0,oneContactWords:0,overloadTrees:0,overload21:0,overload22:0,overloadInNoSingletonClique:0,actualChambers:0,treeRootChamberChecks:0,physicalPairChamberChecks:0,groupDiskChecks:0,groupDemandChecks:0,emptyOtherChamberChecks:0,singletonDeleteChecks:0,plantStocks:0,plant21:0,plant22:0,lowerStocks:0,lowerOlds:0,lowerSegmentChecks:0,lowerConflictChecks:0,lowerBankChecks:0,twoAnchorExact:0,nonanchorQ:0,wideChainPlanted:0,wideChainMax:0};
function insideFaceIndex(F,a,b){
 const ans=[];for(let f=0;f<F.length;f++){let L=F[f],A=[],B=[];for(let i=0;i<L.length;i++){if(L[i]===a)A.push(i);if(L[i]===b)B.push(i);}for(let i of A)for(let j of B)ans.push([f,Math.min(i,j),Math.max(i,j)]);}
 return ans;
}
function gen(n,t){
 const rim=Array.from({length:n},(_,i)=>i),F=[rim.slice()],comp=[],match=[],E=new Set(rim.map((a,i)=>key(a,rim[(i+1)%n]))),plant=rn(1<<t);
 const neg=(s,a)=>((s>>((a-n)>>1))&1)===((a-n)&1);
 function allowed(a,b){return a<n||b<n||neg(plant,a)||neg(plant,b);}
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
 for(let z=0;z<rn(n+t+5);z++)if(!addComparison(rn(3)))addComparison(0);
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
 assert.equal(Up.length,2);if(B.length===2)assert.equal(Uq.length,2);stats.twoAnchorExact++;stats.nonanchorQ+=Uq.length-B.length;assert(Up.every(a=>!Uq.includes(a)));assert.equal(Up.length+Uq.length,roots.length);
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
 if(planted===true)assert(!singletons);
}
function testStock(g,planted=false){
 validate(g);if(planted)stats.plantStocks++;else stats.randomStocks++;
 let P=bank(g.n,g.t,g.comp);assert(P.B.length);stats.hiddenBanks++;let T=P.words.map(P.mask);stats.nonemptyWords+=T.filter(x=>x!==0n).length;let count=0;
 if(planted){assert(T.every(v=>v!==0n));for(let i=0;i<g.n;i++)for(let j=i+1;j<g.n;j++)assert((T[i]&T[j])===0n);testClique(g,P,Array.from({length:g.n},(_,i)=>i),planted);return;}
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
const baseP=[[-10,10],[10,10],[10,-10],[-10,-10],[0,3],[0,-3],[-3,7],[3,7],[-3,-7],[3,-7]];
testStock(coordinateStock(3,[[0,4],[1,4],[2,5],[3,5],[0,6],[1,7],[3,8],[2,9]],[[4,5],[6,7],[8,9]],baseP),true);
testStock(coordinateStock(4,[[0,4],[1,4],[3,5],[0,6],[1,7],[3,8],[2,9],[5,10],[2,11]],[[4,5],[6,7],[8,9],[10,11]],baseP.concat([[3,-5],[6,-8]])),true);
assert(stats.plant21>=1&&stats.plant22>=1);
for(let m=2;m<=12;m++){
 let n=m+2,t=m+1,L=4*m+10,P=Array(n),match=[],comp=[];
 P[0]=[-L,10];P[1]=[L,10];P[2]=[L,-10];P[n-1]=[-L,-10];
 for(let j=0;j<m-2;j++)P[n-2-j]=[-L+4*j+5,-10];
 P.push([0,3],[-L+1,-1],[-3,7],[3,7]);
 match.push([n,n+1],[n+2,n+3]);comp.push([0,n],[1,n],[0,n+2],[1,n+3],[n-1,n+1]);
 for(let j=0;j<m-1;j++){let a=n+4+2*j,b=a+1;P.push([-L+2+4*j,-6],[-L+4+4*j,-6]);match.push([a,b]);
  if(j===0)comp.push([n-1,a],[n+1,a]);if(j===m-2)comp.push([2,b]);
  if(j<m-2)comp.push([b,a+2],[n-2-j,b],[n-2-j,a+2]);
 }
 testStock(coordinateStock(t,comp,match,P),'chain');stats.wideChainPlanted++;stats.wideChainMax=Math.max(stats.wideChainMax,n);
}
assert(stats.nonanchorQ>=50);
for(let z=0;z<3600;z++){let n=3+rn(8),t=1+rn(8);testStock(gen(n,t));}
for(let t=1;t<=64;t++){
 let n=t+1,P=[],match=[],comp=[];
 P.push([-1,4]);for(let j=0;j<t-1;j++)P.push([4*j+3,4]);P.push([4*t-1,4]);
 for(let j=0;j<t;j++){let a=n+2*j,b=a+1;P.push([4*j,0],[4*j+2,0]);match.push([a,b]);if(j===0)comp.push([0,a]);if(j===t-1)comp.push([n-1,b]);if(j<t-1){comp.push([b,a+2],[j+1,b],[j+1,a+2]);}}
 stats.lowerSegmentChecks+=segmentCheck(P,match.concat(comp));assert(P.slice(0,n).every(p=>p[1]===4));assert(P.slice(n).every(p=>p[1]<4));let R=projectionByReach(n,t,comp);assert.equal(R.size,n*(n-1)/2);
 for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)assert(R.has(key(a,b)));stats.lowerConflictChecks+=R.size;
 if(t<=12){exactClique(n,t,comp);stats.lowerBankChecks++;}
 stats.lowerStocks++;stats.lowerOlds+=n;
}
assert(stats.overload21>0&&stats.overload22>0&&stats.singletonDeleteChecks>0);
console.log(JSON.stringify(stats));
