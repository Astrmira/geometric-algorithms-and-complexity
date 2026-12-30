
'use strict';
const assert=require('node:assert/strict');
let seed=0xcf032a5d;function rn(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)%n;}
const key=(a,b)=>a<b?a+','+b:b+','+a;
const S={words:0,stocks:0,pathDualStocks:0,branchDualStocks:0,noCorrection:0,regions:0,emptyDegreeTwo:0,mandatoryLeaves:0,steiner:0,treeEdges:0,abstractDarts:0,rotationDarts:0,projectionChecks:0,bankChecks:0,expandedStocks:0,expandedOlds:0,expandedPaid:0,expandedLongRuns:0,freeLongEnds:0,expandedDarts:0,expandedProjectionChecks:0,maxExpandedN:0,maxDegree:0,maxBranchCorrection:0,splitLongProxy:0,unsplitLongLeaf:0,singletonApexChecks:0,ordinaryB0:0,tightApexSaves:0,tightApexPenalty:0,contiguousL0:0,contiguousL1:0,contiguousPenalty:0,allLeafLongApexFamilies:0,smallBankStocks:0,smallFiveStocks:0,smallFourStocks:0,smallFiveAccepts:0,smallFourAccepts:0,smallPhysicalRejects:0,smallPhysicalAccepts:0,smallFaceNodes:0};
function stock(C,sizes,apex){assert(sizes[apex]===1&&C.filter(x=>x===C[apex]).length===1);
 let n=C.length,k=1+Math.max(...C),count=Array.from({length:k},(_,i)=>C.filter(x=>x===i).length),chords=count.flatMap((m,c)=>m===2?[[C.indexOf(c),C.lastIndexOf(c)]]:[]);
 let faces=[Array.from({length:n},(_,i)=>i)];for(let[a,b]of chords){let i=faces.findIndex(F=>F.includes(a)&&F.includes(b));assert(i>=0);let F=faces[i],j=F.indexOf(a),l=F.indexOf(b);if(j>l)[j,l]=[l,j];let X=F.slice(j,l+1),Y=F.slice(l).concat(F.slice(0,j+1));assert(X.length>=3&&Y.length>=3);faces.splice(i,1,X,Y);}
 assert.equal(faces.length,chords.length+1);let A=new Map,side=new Map,next=n+k,steiner=0,expected=0,regionDegrees=[],ends=new Set,ordinaryB=0,apexRegion=-1;
 function addOne(M,a,L){assert(!M.has(a));M.set(a,L);}
 for(let f=0;f<faces.length;f++){
  let F=faces[f],marks=[],d=0,L=0;for(let i=0;i<F.length;i++){let a=F[i],b=F[(i+1)%F.length],c=C[a];if(count[c]===1){marks.push({v:n+c,old:a,required:sizes[a]>1||a===apex});L+=+(sizes[a]>1);}else if(C[b]===c){marks.push({v:n+c,port:true,from:a,to:b,required:true});d++;}}
  assert(marks.length>=2);assert.equal(new Set(marks.map(x=>x.v)).size,marks.length);
  regionDegrees.push(d);S.regions++;S.maxDegree=Math.max(S.maxDegree,d);S.emptyDegreeTwo+=+(marks.length===2&&d===2);S.mandatoryLeaves+=d+L;ordinaryB+=Math.max(0,d+L-2);if(F.includes(apex))apexRegion=f;expected+=Math.max(0,d+L+ +(F.includes(apex))-2);
  let mandatory=marks.filter(x=>x.required);for(let M of marks)if(mandatory.length<2&&!M.required){M.required=true;mandatory.push(M);}
  let leaves=marks.filter(x=>x.required),q=leaves.length,loc=new Map;
  const v=x=>x.v, old=x=>x.old, set=(u,R)=>addOne(loc,u,R);
  function between(X,Y){let i=marks.indexOf(X),j=marks.indexOf(Y),G=[];for(let h=(i+1)%marks.length;h!==j;h=(h+1)%marks.length){assert(!marks[h].required);G.push(marks[h]);}return G;}
  function optional(M,prev,post,forward=true){assert(!M.port&&M.old!==undefined);set(v(M),forward?[prev,old(M),post]:[prev,post,old(M)]);set(old(M),[v(M)]);}
  function leaf(M,neighbor){if(M.port)set(v(M),[neighbor]);else{set(v(M),[neighbor,old(M)]);set(old(M),[v(M)]);ends.add(M.old);}}
  if(q===2){let[a,b]=leaves,G=between(a,b),H=between(b,a).reverse(),P=[a,...G,...H,b];leaf(a,v(P[1]));leaf(b,v(P.at(-2)));for(let i=1;i<P.length-1;i++)optional(P[i],v(P[i-1]),v(P[i+1]),G.includes(P[i]));}
  else {
   let I=Array.from({length:q-2},()=>next++);steiner+=I.length;
   if(q===3)set(I[0],leaves.map(v));
   else for(let j=0;j<I.length;j++)if(j===0)set(I[j],[v(leaves[0]),v(leaves[1]),I[j+1]]);else if(j===I.length-1)set(I[j],[I[j-1],v(leaves[q-2]),v(leaves[q-1])]);else set(I[j],[I[j-1],v(leaves[j+1]),I[j+1]]);
   for(let j=0;j<q;j++){let M=leaves[j],B=q===3?I[0]:j<2?I[0]:j>=q-2?I.at(-1):I[j-1],G=between(leaves[(j+q-1)%q],M),P=[...G,M];let R=loc.get(B),ix=R.indexOf(v(M));assert(ix>=0);R[ix]=v(P[0]);leaf(M,G.length?v(G.at(-1)):B);for(let i=0;i<G.length;i++)optional(G[i],i?v(G[i-1]):B,v(P[i+1]));}
  }
  for(let [u,R]of loc){let M=marks.find(x=>v(x)===u);if(M&&M.port){assert.equal(R.length,1);if(!side.has(u))side.set(u,[]);side.get(u).push({...M,neighbor:R[0],region:f});}else addOne(A,u,R);}
 }
 for(let [a,b]of chords){let u=n+C[a],Q=side.get(u);assert.equal(Q.length,2);let F=Q.find(x=>x.from===b&&x.to===a),G=Q.find(x=>x.from===a&&x.to===b);assert(F&&G);addOne(A,u,[a,F.neighbor,b,G.neighbor]);addOne(A,a,[u]);addOne(A,b,[u]);}
 assert.equal(steiner,expected);assert.equal(A.size,next);let edges=[];for(let[u,R]of A)for(let v of R){assert(A.get(v).includes(u));if(u<v)edges.push([u,v]);}
 assert.equal(edges.length,next-1);
 function contour(R,first,second){let u=first,v=second,result=[],D=new Set;do{let k=u+','+v;assert(!D.has(k));D.add(k);result.push(u);let L=R.get(v),i=L.indexOf(u);assert(i>=0);[u,v]=[v,L[(i+1)%L.length]];}while(u!==first||v!==second);return {result,D};}
 let D=contour(A,0,A.get(0)[0]);assert.equal(D.D.size,2*edges.length);assert.deepEqual(D.result.filter(x=>x<n),Array.from({length:n},(_,i)=>i));S.abstractDarts+=D.D.size;
 const M=edges.filter(([a,b])=>a>=n&&b>=n),pole=new Map,match=[],comp=[],R0=new Map;let t=M.length,N=n+2*t;
 for(let i=0;i<M.length;i++){let[a,b]=M[i],p=n+2*i,q=p+1;pole.set(a+','+b,p);pole.set(b+','+a,q);match.push([p,q]);}
 assert.equal(t,k+steiner-1);S.steiner+=steiner;S.treeEdges+=t;
 for(let[u,R]of A)if(u>=n){
  let B=R.map(v=>v<n?v:pole.get(u+','+v)),h=B.filter(v=>v>=n),m=h.length;
  assert(m>=1&&m<=3);let ext=p=>n+((p-n)^1);
  if(m===1){assert(B.length===2);let o=B.find(x=>x<n),p=h[0];comp.push([o,p]);addOne(R0,o,[p]);addOne(R0,p,[ext(p),o]);}
  else{assert(B.length===3||B.length===4);for(let j=0;j<B.length;j++){let x=B[j],y=B[(j+1)%B.length];assert(x>=n||y>=n);comp.push([x,y]);}
   if(B.length===4){assert.equal(h.length,2);comp.push(h.slice());}
   for(let j=0;j<B.length;j++){let x=B[j],prev=B[(j+B.length-1)%B.length],post=B[(j+1)%B.length];if(x<n)addOne(R0,x,[post,prev]);else addOne(R0,x,[ext(x),post,...B.length===4?[h.find(y=>y!==x)]:[],prev]);}
  }
 }
 let EE=new Set;for(let[a,b]of match.concat(comp)){assert(!EE.has(key(a,b)));EE.add(key(a,b));assert(R0.get(a).includes(b)&&R0.get(b).includes(a));}
 D=contour(R0,0,R0.get(0)[0]);let extOlds=D.result.filter(x=>x<n);assert.equal(extOlds.length,n);let j=extOlds.indexOf(0);assert.deepEqual(extOlds.slice(j).concat(extOlds.slice(0,j)),Array.from({length:n},(_,i)=>i));
 let rim=Array.from({length:n},(_,i)=>i);for(let i=0;i<n;i++){let p=(i+n-1)%n,q=(i+1)%n;R0.get(i).push(p,q);EE.add(key(i,q));}
 // Reverse all rotations to match the standard expansion's exterior orientation.
 let RR=Array.from({length:N},(_,i)=>R0.get(i).slice().reverse()),seen=new Set,F0=[];
 for(let i=0;i<N;i++)for(let j of RR[i])if(!seen.has(i+','+j)){let u=i,v=j,P=[];do{assert(!seen.has(u+','+v));seen.add(u+','+v);P.push(u);let L=RR[v],h=L.indexOf(u);assert(h>=0);[u,v]=[v,L[(h+1)%L.length]];}while(u!==i||v!==j);F0.push(P);}
 assert.equal(seen.size,2*EE.size);assert.equal(N-EE.size+F0.length,2);let out=F0.find(P=>P.length===n&&P.every(x=>x<n));assert(out);for(let i=0;i<n;i++)assert.equal(out[(i+1)%n],(out[i]+n-1)%n);S.rotationDarts+=seen.size;
 project(n,t,comp,C);let g={n,N,t,rim,match,comp};let old=S.expandedPaid;let ex=expand(g,RR,C,sizes,ends);let aa=sizes.slice(0,apex).reduce((a,b)=>a+b,0);assert.equal(ex.comp.filter(e=>e.includes(aa)).length,1);S.singletonApexChecks++;if(ordinaryB===0){S.ordinaryB0++;if(expected===0)S.tightApexSaves++;else{assert.equal(expected,1);S.tightApexPenalty++;}}if(chords.length===0){let L=sizes.filter(x=>x>1).length;assert.equal(expected,Math.max(0,L-1));if(L===0)S.contiguousL0++;else if(L===1)S.contiguousL1++;else S.contiguousPenalty++;}
 let lsplit=sizes.filter((s,i)=>s>1&&count[C[i]]===2).length;assert.equal(S.expandedPaid-old,t+lsplit);S.splitLongProxy+=lsplit;S.unsplitLongLeaf+=sizes.filter((s,i)=>s>1&&count[C[i]]===1).length;
 S.stocks++;S.noCorrection+=+(steiner===0&&lsplit===0);S.pathDualStocks+=+regionDegrees.every(d=>d<=2);S.branchDualStocks+=+regionDegrees.some(d=>d>=3);S.maxBranchCorrection=Math.max(S.maxBranchCorrection,steiner);
}
function project(n,t,E,C,exp=false){
 let N=n+2*t,G=Array.from({length:N},()=>[]),mate=a=>n+((a-n)^1);
 for(let[a,b]of E){if(b>=n)G[a].push(mate(b));if(a>=n)G[b].push(mate(a));}
 let H=new Set;for(let a=0;a<n;a++){let Q=[a],V=new Set(Q);for(let u of Q)for(let v of G[u])if(!V.has(v)){V.add(v);Q.push(v);}for(let[x,y]of E){if(x<n&&V.has(y))H.add(key(a,x));if(y<n&&V.has(x))H.add(key(a,y));}}
 for(let a=0;a<n;a++)for(let b=a;b<n;b++){assert.equal(H.has(key(a,b)),C[a]!==C[b],JSON.stringify({n,t,C,a,b}));if(exp)S.expandedProjectionChecks++;else S.projectionChecks++;}
 if(t<=7&&!exp){let W=Array.from({length:n},()=>[]),D=[];for(let[a,b]of E){if(a<n)W[a].push(b);else if(b<n)W[b].push(a);else D.push([a,b]);}
  let neg=(s,p)=>((s>>((p-n)>>1))&1)===((p-n)&1),T=W.map(()=>0n),k=0;
  for(let s=0;s<1<<t;s++)if(D.every(([a,b])=>neg(s,a)||neg(s,b))){for(let a=0;a<n;a++)if(W[a].every(p=>neg(s,p)))T[a]|=1n<<BigInt(k);k++;}
  assert(T.every(x=>x!==0n));for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)assert.equal((T[a]&T[b])===0n,C[a]!==C[b]);S.bankChecks++;
 }
}
function expand(g,R,C,sizes,ends){
 const oldN=sizes.reduce((a,b)=>a+b,0),newT=g.t+sizes.filter((x,i)=>x>1&&!ends.has(i)).length,N=oldN+2*newT,mp=new Map,roots=[],mateOf=new Map,labels=[],free=new Set;let start=0,next=oldN+2*g.t;
 for(let a=0;a<g.n;a++){let L=Array.from({length:sizes[a]},()=>start++);roots.push(L);labels.push(...L.map(()=>C[a]));if(L.length===1)mp.set(a,L[0]);else if(ends.has(a)){free.add(a);mp.set(a,L[0]);}else{mp.set(a,next);mateOf.set(a,next+1);next+=2;}}
 assert.equal(next,N);for(let j=0;j<2*g.t;j++)mp.set(g.n+j,oldN+j);
 const rim=Array.from({length:oldN},(_,i)=>i),match=g.match.map(e=>e.map(a=>mp.get(a))),comp=g.comp.flatMap(([a,b])=>free.has(a)?roots[a].map(r=>[r,mp.get(b)]):free.has(b)?roots[b].map(r=>[mp.get(a),r]):[[mp.get(a),mp.get(b)]]),RR=Array.from({length:N},()=>[]);
 for(let a=0;a<g.n;a++){
  let L=roots[a],p=mp.get(a),u=mateOf.get(a),prev=(a+g.n-1)%g.n,next=(a+1)%g.n,ix=R[a].indexOf(prev);assert(ix>=0);
  let fan=R[a].slice(ix+1).concat(R[a].slice(0,ix)).filter(v=>v!==next).map(v=>mp.get(v));
  if(L.length===1){let r=L[0];RR[r]=[(r+oldN-1)%oldN,...fan,(r+1)%oldN];}
  else if(free.has(a)){assert.equal(fan.length,1);for(let r of L)RR[r]=[(r+oldN-1)%oldN,fan[0],(r+1)%oldN];S.freeLongEnds++;}
  else{RR[p]=[u,...fan];RR[u]=[p,...L.slice().reverse()];match.push([p,u]);for(let r of L){RR[r]=[(r+oldN-1)%oldN,u,(r+1)%oldN];comp.push([r,u]);}}
 }
 for(let a=g.n;a<g.N;a++)RR[mp.get(a)]=R[a].flatMap(v=>free.has(v)?roots[v].slice().reverse():[mp.get(v)]);
 let E=new Set(rim.map((a,i)=>key(a,rim[(i+1)%oldN])));for(let e of match.concat(comp)){let k=key(...e);assert(!E.has(k));E.add(k);}
 let D=new Set,faces=[],sum=0;for(let a=0;a<N;a++){assert(new Set(RR[a]).size===RR[a].length);for(let b of RR[a])assert(E.has(key(a,b))&&RR[b].includes(a));sum+=RR[a].length;}assert.equal(sum,2*E.size);
 for(let a=0;a<N;a++)for(let b of RR[a])if(!D.has(a+','+b)){let u=a,v=b,L=[];do{assert(!D.has(u+','+v));D.add(u+','+v);L.push(u);let A=RR[v],i=A.indexOf(u);[u,v]=[v,A[(i+1)%A.length]];}while(u!==a||v!==b);faces.push(L);}
 assert.equal(N-E.size+faces.length,2);assert.equal(D.size,2*E.size);let exterior=faces.find(L=>L.length===oldN&&L.every(x=>x<oldN));assert(exterior);for(let i=0;i<exterior.length;i++)assert.equal(exterior[(i+1)%exterior.length],(exterior[i]+oldN-1)%oldN);
 S.expandedStocks++;S.expandedOlds+=oldN;S.expandedPaid+=newT;S.expandedLongRuns+=sizes.filter((x,i)=>x>1&&!ends.has(i)).length;S.expandedDarts+=D.size;S.maxExpandedN=Math.max(S.maxExpandedN,oldN);project(oldN,newT,comp,labels,true);return {n:oldN,N,t:newT,comp,match,C:labels};

}

function words(n){
 const memo=new Map;
 function pairings(m){if(m===0)return[[]];if(memo.has(m))return memo.get(m);let R=[];for(let A of pairings(m-1))R.push([-1,...A.map(x=>x<0?-1:x+1)]);
 for(let j=1;j<m;j++)for(let A of pairings(j-1))for(let B of pairings(m-j-1))R.push([j,...A.map(x=>x<0?-1:x+1),0,...B.map(x=>x<0?-1:x+j+1)]);memo.set(m,R);return R;}
 return pairings(n).filter(P=>P.every((x,i)=>x<0||((x-i+n)%n!==1&&(i-x+n)%n!==1))).map(P=>{let C=Array(n).fill(-1),k=0;for(let i=0;i<n;i++)if(C[i]===-1){C[i]=k;if(P[i]>=0)C[P[i]]=k;k++;}return C;}).filter(C=>Math.max(...C)>=2);
}

for(let k=3;k<=9;k++)for(let mask=0;mask<1<<(k-1);mask++){let C=Array.from({length:k},(_,i)=>i),sizes=C.map((c,i)=>i&&mask>>(i-1)&1?2:1);stock(C,sizes,0);}
for(let n=3;n<=10;n++)for(let C of words(n)){S.words++;let count=C.map(c=>C.filter(x=>x===c).length);for(let a=0;a<n;a++)if(count[a]===1){let sizes=C.map((c,i)=>i!==a&&count[i]===1&&rn(2)===0?2:1);stock(C,sizes,a);}}
for(let ell=3;ell<=8;ell++)for(let r=1;r<=2;r++){
 let c=0,C=[],L=[];for(let a=0;a<ell;a++){let P=Array.from({length:r},()=>c++),long=c++;L.push(long);C.push(...P,long,...P.slice().reverse());}let apex=C.length;C.push(c++);stock(C,C.map(x=>L.includes(x)?2:1),apex);S.allLeafLongApexFamilies++;
}
// Independent two-pair bank and disk oracle for the strict local K_(1,2,2) singleton penalty, plus K_(1,1,2) positive.
function small(C){
 let n=C.length,E0=[[0,2],[0,3],[1,2],[1,3]],W=[[0],[1],[2],[3],[0,2],[0,3],[1,2],[1,3]],neg=(s,p)=>((s>>(p>>1))&1)===(p&1);
 function plane(edges){let seen=new Set(Array.from({length:n},(_,i)=>i)),R=edges.slice(),A=[];while(true){let i=R.findIndex(([a,b])=>seen.has(a)!==seen.has(b));if(i<0)break;let[a,b]=R.splice(i,1)[0];if(!seen.has(a))[a,b]=[b,a];seen.add(b);A.push([a,b]);}if(!R.every(e=>e.every(a=>seen.has(a))))return false;
  function nv(i,F){S.smallFaceNodes++;if(i===A.length)return oe(F,R);let[a,b]=A[i];for(let j=0;j<F.length;j++){let L=F[j];for(let r=0;r<L.length;r++)if(L[r]===a){let Q=F.slice();Q[j]=L.slice(0,r).concat([a,b],L.slice(r));if(nv(i+1,Q))return true;}}return false;}
  function places(F,a,b){let R=[];for(let j=0;j<F.length;j++){let L=F[j];for(let i=0;i<L.length;i++)if(L[i]===a)for(let z=0;z<L.length;z++)if(L[z]===b){let[u,v]=i<z?[i,z]:[z,i];if(v-u>=2&&L.length-v+u>=2)R.push([j,u,v]);}}return R;}
  function oe(F,R){S.smallFaceNodes++;if(!R.length)return true;let i=-1,best=null;for(let j=0;j<R.length;j++){let P=places(F,...R[j]);if(!P.length)return false;if(!best||P.length<best.length){i=j;best=P;}}let Q=R.slice();Q.splice(i,1);for(let[j,u,v]of best){let L=F[j],A=F.slice();A.splice(j,1,L.slice(u,v+1),L.slice(v).concat(L.slice(0,u+1)));if(oe(A,Q))return true;}return false;}
  return nv(0,[Array.from({length:n},(_,i)=>i)]);
 }
 for(let mask=0;mask<16;mask++){let D=E0.filter((e,i)=>mask>>i&1),B=[0,1,2,3].filter(s=>D.every(([p,q])=>neg(s,p)||neg(s,q))),O=W.map(w=>({w,T:B.filter(s=>w.every(p=>neg(s,p)))})).filter(x=>x.T.length),Z=O.find(x=>x.w.length===1&&x.w[0]===0);if(!Z)continue;let A=[Z];
  function rec(i){if(i===n){S.smallBankStocks++;if(n===5)S.smallFiveStocks++;else S.smallFourStocks++;let edges=[[n,n+1],[n+2,n+3],...D.map(e=>e.map(p=>p+n))];for(let a=0;a<n;a++)for(let p of A[a].w)edges.push([a,n+p]);let ok=plane(edges);if(n===5){assert(!ok);S.smallFiveAccepts+=+ok;}else S.smallFourAccepts+=+ok;if(ok)S.smallPhysicalAccepts++;else S.smallPhysicalRejects++;return;}
   for(let x of O)if(A.every((y,j)=>!!x.T.some(s=>y.T.includes(s))===(C[i]===C[j]))){A.push(x);rec(i+1);A.pop();}}
  rec(1);
 }
}
small([0,1,1,2,2]);small([0,1,2,2]);
assert(S.tightApexPenalty&&S.tightApexSaves&&S.contiguousPenalty&&S.allLeafLongApexFamilies&&S.smallPhysicalAccepts);console.log(JSON.stringify(S));
