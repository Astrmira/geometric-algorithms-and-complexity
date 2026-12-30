
'use strict';
const assert=require('node:assert/strict');
let seed=0xcf032a5d;function rn(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)%n;}
const key=(a,b)=>a<b?a+','+b:b+','+a;
const S={words:0,stocks:0,pathDualStocks:0,branchDualStocks:0,noCorrection:0,regions:0,emptyDegreeTwo:0,mandatoryLeaves:0,steiner:0,treeEdges:0,abstractDarts:0,rotationDarts:0,projectionChecks:0,bankChecks:0,expandedStocks:0,expandedOlds:0,expandedPaid:0,expandedLongRuns:0,freeLongEnds:0,expandedDarts:0,expandedProjectionChecks:0,maxExpandedN:0,maxDegree:0,maxBranchCorrection:0,splitLongProxy:0,unsplitLongLeaf:0,localControls:0,chosenCuts:0,baseRegions:0,baseLocalPairs:0,oppositeGateMatches:0,detourPairs:0,detourRegions:0,localDemandChecks:0,localConflictPaths:0,localizedPaths:0,outsidePrefix:0,outsideSuffix:0,bothOutside:0,localNonedges:0,assignmentChecks:0,maxRouteVertices:0,splitSubsetRemoved:0,unCutLong:0,strictBound:0,allLeafLongFamilies:0,eligibleTrees:0,eligibleContractions:0,eligiblePositiveLoss:0};
function stock(C,sizes){
 let n=C.length,k=1+Math.max(...C),count=Array.from({length:k},(_,i)=>C.filter(x=>x===i).length),chords=count.flatMap((m,c)=>m===2?[[C.indexOf(c),C.lastIndexOf(c)]]:[]);
 let faces=[Array.from({length:n},(_,i)=>i)];for(let[a,b]of chords){let i=faces.findIndex(F=>F.includes(a)&&F.includes(b));assert(i>=0);let F=faces[i],j=F.indexOf(a),l=F.indexOf(b);if(j>l)[j,l]=[l,j];let X=F.slice(j,l+1),Y=F.slice(l).concat(F.slice(0,j+1));assert(X.length>=3&&Y.length>=3);faces.splice(i,1,X,Y);}
 assert.equal(faces.length,chords.length+1);let A=new Map,side=new Map,next=n+k,steiner=0,expected=0,regionDegrees=[],ends=new Set;
 function addOne(M,a,L){assert(!M.has(a));M.set(a,L);}
 for(let f=0;f<faces.length;f++){
  let F=faces[f],marks=[],d=0,L=0;for(let i=0;i<F.length;i++){let a=F[i],b=F[(i+1)%F.length],c=C[a];if(count[c]===1){marks.push({v:n+c,old:a,required:sizes[a]>1});L+=+(sizes[a]>1);}else if(C[b]===c){marks.push({v:n+c,port:true,from:a,to:b,required:true});d++;}}
  assert(marks.length>=2);assert.equal(new Set(marks.map(x=>x.v)).size,marks.length);
  regionDegrees.push(d);S.regions++;S.maxDegree=Math.max(S.maxDegree,d);S.emptyDegreeTwo+=+(marks.length===2&&d===2);S.mandatoryLeaves+=d+L;expected+=Math.max(0,d+L-2);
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
 project(n,t,comp,C);let g={n,N,t,rim,match,comp};let old=S.expandedPaid;const ex=expand(g,RR,C,sizes,ends);
 let lsplit=sizes.filter((s,i)=>s>1&&count[C[i]]===2).length;assert.equal(S.expandedPaid-old,t+lsplit);S.splitLongProxy+=lsplit;S.unsplitLongLeaf+=sizes.filter((s,i)=>s>1&&count[C[i]]===1).length;
 S.stocks++;S.noCorrection+=+(steiner===0&&lsplit===0);S.pathDualStocks+=+regionDegrees.every(d=>d<=2);S.branchDualStocks+=+regionDegrees.some(d=>d>=3);S.maxBranchCorrection=Math.max(S.maxBranchCorrection,steiner);control(ex);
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
 S.expandedStocks++;S.expandedOlds+=oldN;S.expandedPaid+=newT;S.expandedLongRuns+=sizes.filter((x,i)=>x>1&&!ends.has(i)).length;S.expandedDarts+=D.size;S.maxExpandedN=Math.max(S.maxExpandedN,oldN);project(oldN,newT,comp,labels,true);return {n:oldN,t:newT,N,R:RR,match,comp,C:labels};

}

function words(n){
 const memo=new Map;
 function pairings(m){if(m===0)return[[]];if(memo.has(m))return memo.get(m);let R=[];for(let A of pairings(m-1))R.push([-1,...A.map(x=>x<0?-1:x+1)]);
 for(let j=1;j<m;j++)for(let A of pairings(j-1))for(let B of pairings(m-j-1))R.push([j,...A.map(x=>x<0?-1:x+1),0,...B.map(x=>x<0?-1:x+j+1)]);memo.set(m,R);return R;}
 return pairings(n).filter(P=>P.every((x,i)=>x<0||((x-i+n)%n!==1&&(i-x+n)%n!==1))).map(P=>{let C=Array(n).fill(-1),k=0;for(let i=0;i<n;i++)if(C[i]===-1){C[i]=k;if(P[i]>=0)C[P[i]]=k;k++;}return C;}).filter(C=>Math.max(...C)>=2);
}

function facesOf(g){
 let D=new Map,F=[];for(let a=0;a<g.N;a++)for(let b of g.R[a])if(!D.has(a+','+b)){let u=a,v=b,L=[];do{assert(!D.has(u+','+v));D.set(u+','+v,F.length);L.push(u);let A=g.R[v],i=A.indexOf(u);assert(i>=0);[u,v]=[v,A[(i+1)%A.length]];}while(u!==a||v!==b);F.push(L);}
 const ext=F.findIndex(L=>L.length===g.n&&L.every(x=>x<g.n));assert(ext>=0);assert.equal(g.N-D.size/2+F.length,2);return {D,F,ext};
}
function regions(g,G){
 let I=facesOf(g),{D,F,ext}=I,cut=new Set;for(let[a,p]of G)cut.add(key(a,p));
 let U=F.map((_,i)=>i);const find=a=>{while(a!==U[a])a=U[a];return a;},join=(a,b)=>{a=find(a);b=find(b);if(a!==b)U[b]=a;};
 for(let[a,b]of g.match.concat(g.comp))if(!cut.has(key(a,b))){let x=D.get(a+','+b),y=D.get(b+','+a);assert(x!==ext&&y!==ext);join(x,y);}
 const reg=(a,b)=>find(D.get(a+','+b)),oppReg=(a,b)=>find(D.get(b+','+a));for(let[a,p]of G)assert.notEqual(reg(a,p),oppReg(a,p));
 let M=g.match.map(([a,b])=>{assert.equal(reg(a,b),oppReg(a,b));return reg(a,b);});
 // Extract actual cut-face boundaries from the inherited rotations (only rim and crosscut spokes).
 let rim=new Set(Array.from({length:g.n},(_,i)=>key(i,(i+1)%g.n))),R=g.R.map((L,a)=>L.filter(b=>rim.has(key(a,b))||cut.has(key(a,b)))),seen=new Set,groups=new Map;
 for(let a=0;a<g.N;a++)for(let b of R[a])if(!seen.has(a+','+b)){let u=a,v=b,L=[],rr=reg(a,b);do{assert(!seen.has(u+','+v));seen.add(u+','+v);L.push(u);assert.equal(reg(u,v),rr);let A=R[v],i=A.indexOf(u);assert(i>=0);[u,v]=[v,A[(i+1)%A.length]];}while(u!==a||v!==b);
  if(rr===find(ext))continue;assert(!groups.has(rr));assert.equal(new Set(L).size,L.length);let old=L.filter(x=>x<g.n&&g.keep.has(x)),cnt=new Map;for(let a of old)cnt.set(g.C[a],1+(cnt.get(g.C[a])||0));let d=0;for(let[c,f]of cnt)if(f===2){d++;let x=old.indexOf(g.C.indexOf(c));assert(x>=0);let y=old.indexOf(g.C.lastIndexOf(c));assert(y>=0);assert((x-y+old.length)%old.length===1||(y-x+old.length)%old.length===1);}
  groups.set(rr,{old,d,k:cnt.size,boundary:L});
 }
 assert.equal(groups.size,G.size/2+1);let paid=0,localK=0,localD=0,lower=0;for(let [r,X]of groups){X.paid=M.filter(x=>x===r).length;paid+=X.paid;X.lower=X.k-1+Math.max(0,X.d-2);lower+=X.lower;assert(X.paid>=X.lower);localK+=X.k;localD+=X.d;}
 assert.equal(paid,g.t);assert.equal(localD,G.size+g.unCutLong);assert.equal(localK-groups.size,1+Math.max(...g.C)-1); // sum(k_F-1)=k-1
 return {D,F,ext,reg,groups,M,lower,cut};
}
function comparatorAdj(g,comp){let A=Array.from({length:g.N},()=>[]);for(let[a,b]of comp){A[a].push(b);A[b].push(a);}return A;}
function route(g,A,a,b,start=-1,end=-1){
 let mate=p=>g.n+((p-g.n)^1),Q=[],V=new Set;
 for(let p of A[a])if(p>=g.n&&(start<0||p===start)){let q=mate(p);if(!V.has(q)){V.add(q);Q.push([a,p,q]);}}
 for(let i=0;i<Q.length;i++){let L=Q[i],u=L.at(-1);if(A[u].includes(b)&&(end<0||u===end))return L.concat(b);for(let p of A[u])if(p>=g.n){let q=mate(p);if(!V.has(q)){V.add(q);Q.push(L.concat(p,q));}}}return null;
}
function checkPath(g,L,compSet){
 assert(L&&L.length>=4&&L.length%2===0);assert(L[0]<g.n&&L.at(-1)<g.n);let C=new Set;for(let i=0;i<L.length-1;i++){let a=L[i],b=L[i+1];if(i%2===1){assert(a>=g.n&&b===g.n+((a-g.n)^1));let c=(a-g.n)>>1;assert(!C.has(c));C.add(c);}else assert(compSet.has(key(a,b)));}
 assert.equal(new Set(L).size,L.length);
}
function addDetour(g,G,a,p){
 let I=regions(g,G),r=I.M[(p-g.n)>>1],x=I.D.get(a+','+p),y=I.D.get(p+','+a),u=a,v=p;assert.notEqual(I.reg(a,p),I.reg(p,a));if(I.reg(a,p)===r){[u,v]=[v,u];x=y;}
 assert.notEqual(I.reg(u,v),r);let L=I.F[x],j=L.findIndex((z,i)=>z===u&&L[(i+1)%L.length]===v);assert(j>=0);let prev=L[(j+L.length-1)%L.length],rr=g.N,ss=rr+1;let U=u===a?rr:ss,V=v===a?rr:ss;
 let ra=g.R[u],rb=g.R[v],i=ra.indexOf(prev),h=rb.indexOf(u);assert(i>=0&&h>=0);ra.splice(i+1,0,U);rb.splice(h+1,0,V);
 g.R.push([a,ss],[rr,p]);g.match.push([rr,ss]);g.comp.push([a,rr],[ss,p]);g.t++;g.N+=2;S.detourPairs++;return[rr,ss];
}

function control(g){
 let roots=new Map;for(let a=0;a<g.n;a++){let c=g.C[a];if(!roots.has(c))roots.set(c,[]);roots.get(c).push(a);}let G=new Map,used=new Set,adj0=comparatorAdj(g,g.comp);g.keep=new Set(Array.from({length:g.n},(_,i)=>i));g.unCutLong=0;let allCuts=true,split=[];
 for(let[c,R]of roots)if(R.length>1){assert.equal(R.length,2);let[a,b]=R,isSplit=(b-a+g.n)%g.n!==1&&(a-b+g.n)%g.n!==1;
  if(!isSplit){g.unCutLong++;S.unCutLong++;continue;}split.push([a,b]);if(rn(3)===0){g.keep.delete(b);S.splitSubsetRemoved++;allCuts=false;continue;}
  let common=adj0[a].filter(p=>p>=g.n&&adj0[b].includes(p)&&!used.has(p));assert(common.length);let p=common[rn(common.length)];used.add(p);G.set(a,p);G.set(b,p);}
 S.localControls++;S.chosenCuts+=G.size/2;
 let base=regions(g,G);S.baseRegions+=base.groups.size;S.baseLocalPairs+=g.t;assert(base.lower<=g.t);if(allCuts)assert.equal(base.lower,g.t);S.strictBound+=+(base.lower<g.t);for(let[a,b]of g.match)S.oppositeGateMatches+=+(used.has(a)&&used.has(b));
 let det=new Map,oldComp=g.comp.slice(),oldN=g.N,oldT=g.t; // Base routes found before adding proxy detours.
 for(let[a,p]of G)det.set(a,addDetour(g,G,a,p));
 let I=regions(g,G),A=comparatorAdj(g,g.comp),A0=comparatorAdj(g,oldComp),Eset=new Set(g.comp.map(e=>key(...e)));S.detourRegions+=I.groups.size;assert.equal(I.lower,base.lower);
 // Exact global projection after adding all detours.
 for(let a=0;a<g.n;a++)for(let b=a+1;b<g.n;b++)assert.equal(!!route(g,A,a,b),g.C[a]!==g.C[b]);
 const mate=p=>g.n+((p-g.n)^1),allowed=(r,v)=>v<g.n?I.groups.get(r).old.includes(v):I.M[(v-g.n)>>1]===r;
 for(let[r,X]of I.groups){let E=g.comp.filter(([a,b])=>allowed(r,a)&&allowed(r,b)&&(I.reg(a,b)===r||I.reg(b,a)===r)),localAdj=comparatorAdj(g,E),localSet=new Set(E.map(e=>key(...e)));
  S.assignmentChecks+=X.paid;
  for(let j=0;j<X.old.length;j++)for(let i=j+1;i<X.old.length;i++){let a=X.old[j],b=X.old[i],demand=g.C[a]!==g.C[b],L=route(g,localAdj,a,b);assert.equal(!!L,demand);S.localDemandChecks++;if(!demand){S.localNonedges++;continue;}checkPath(g,L,localSet);S.localConflictPaths++;
   let ways=new Map;for(let start of [-1,...G.has(a)?[G.get(a)]:[]])for(let end of [-1,...G.has(b)?[G.get(b)]:[]]){let Q=route(g,A0,a,b,start,end);if(Q)ways.set(Q.join(','),Q);}
   assert(ways.size);for(let Q of ways.values()){
    let LL=Q.slice();if(G.has(a)&&LL[1]===G.get(a)){let[z,w]=det.get(a);LL=[a,z,w,...LL.slice(1)];}if(G.has(b)&&LL.at(-2)===G.get(b)){let[z,w]=det.get(b);LL=LL.slice(0,-1).concat(w,z,b);}
    checkPath(g,LL,Eset);S.maxRouteVertices=Math.max(S.maxRouteVertices,LL.length);let PR=[];for(let x=1;x<LL.length-1;x+=2)PR.push(I.M[(LL[x]-g.n)>>1]);let f=PR.indexOf(r),l=PR.lastIndexOf(r);assert(f>=0&&l>=f&&PR.slice(f,l+1).every(x=>x===r));let pref=f>0,suff=l<PR.length-1;
    if(pref){assert(G.has(a)&&LL[1+2*f]===G.get(a));S.outsidePrefix++;}if(suff){assert(G.has(b)&&LL[2+2*l]===G.get(b));S.outsideSuffix++;}S.bothOutside+=+(pref&&suff);
    let short=[a,...LL.slice(1+2*f,3+2*l),b];checkPath(g,short,localSet);for(let x=1;x<short.length-1;x+=2)assert.equal(I.M[(short[x]-g.n)>>1],r);S.localizedPaths++;
   }
  }
 }
 assert.equal(g.t,oldT+G.size);assert.equal(g.N,oldN+2*G.size);
}

function eligibleTree(n,E){
 let A=Array.from({length:n},()=>[]);for(let[a,b]of E){A[a].push(b);A[b].push(a);}let d=A.map(L=>L.length),B=d.reduce((a,b)=>a+Math.max(0,b-2),0);if(!B)return;S.eligibleTrees++;
 let caps=new Set(E.flatMap(([a,b],i)=>(d[a]===1||d[b]===1)&&rn(2)===0?[i]:[])),H=new Set(E.flatMap((e,i)=>!caps.has(i)&&rn(3)===0?[i]:[])),lengths=[];
 for(let a=0;a<n;a++)if(d[a]===1){let prev=-1,u=a,path=[];while(d[u]<3){let v=A[u].find(x=>x!==prev);assert(v!==undefined);let i=E.findIndex(e=>key(...e)===key(u,v));assert(i>=0);path.push(i);[prev,u]=[u,v];}if(!path.some(i=>caps.has(i)))lengths.push(path.filter(i=>!H.has(i)).length);}
 lengths.sort((a,b)=>a-b);
 for(let mask=0;mask<1<<E.length;mask++)if(![...caps].some(i=>mask>>i&1)&&[...H].every(i=>mask>>i&1)){S.eligibleContractions++;let P=Array.from({length:n},(_,i)=>i),find=a=>{while(a!==P[a])a=P[a];return a;},s=0;for(let i=0;i<E.length;i++)if(mask>>i&1){let[a,b]=E[i];P[find(a)]=find(b);s++;}
  let Z=Array(n).fill(0);for(let[a,b]of E)if(find(a)!==find(b)){Z[find(a)]++;Z[find(b)]++;}let Bp=Z.reduce((a,b)=>a+Math.max(0,b-2),0),loss=B-Bp;assert(loss<=lengths.length);assert(H.size+lengths.slice(0,loss).reduce((a,b)=>a+b,0)<=s);S.eligiblePositiveLoss+=+(loss>0);
 }
}
function prufer(n,P=[]){if(P.length===n-2){let d=Array(n).fill(1),E=[];for(let x of P)d[x]++;for(let x of P){let a=d.indexOf(1);E.push([a,x]);d[a]--;d[x]--;}let R=d.flatMap((y,i)=>y===1?[i]:[]);E.push(R);eligibleTree(n,E);return;}for(let x=0;x<n;x++)prufer(n,P.concat(x));}
for(let n=3;n<=10;n++)for(let C of words(n)){
 S.words++;let count=C.map(c=>C.filter(z=>z===c).length);stock(C,C.map(()=>1));stock(C,C.map((c,i)=>count[i]===1&&rn(2)===0?2:1));
}
for(let ell=3;ell<=8;ell++)for(let r=1;r<=2;r++){let c=0,C=[],L=[];for(let a=0;a<ell;a++){let W=Array.from({length:r},()=>c++),singleton=c++;L.push(singleton);C.push(...W,singleton,...W.slice().reverse());}let old=S.treeEdges;stock(C,C.map(c=>L.includes(c)?2:1));assert.equal(S.treeEdges-old,ell*r+2*ell-3);S.allLeafLongFamilies++;}
for(let n=3;n<=7;n++)prufer(n);
assert(S.unCutLong&&S.splitSubsetRemoved&&S.strictBound&&S.outsidePrefix&&S.outsideSuffix&&S.bothOutside&&S.eligiblePositiveLoss);console.log(JSON.stringify(S));
