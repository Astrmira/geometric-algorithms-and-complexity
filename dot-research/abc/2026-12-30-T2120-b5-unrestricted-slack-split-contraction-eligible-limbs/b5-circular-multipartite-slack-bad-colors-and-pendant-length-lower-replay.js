
'use strict';
const assert=require('node:assert/strict');
let seed=0xcf032a5d;function rn(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)%n;}
const key=(a,b)=>a<b?a+','+b:b+','+a;
const S={words:0,stocks:0,pathDualStocks:0,branchDualStocks:0,noCorrection:0,regions:0,emptyDegreeTwo:0,mandatoryLeaves:0,steiner:0,treeEdges:0,abstractDarts:0,rotationDarts:0,projectionChecks:0,bankChecks:0,expandedStocks:0,expandedOlds:0,expandedPaid:0,expandedLongRuns:0,freeLongEnds:0,expandedDarts:0,expandedProjectionChecks:0,maxExpandedN:0,maxDegree:0,maxBranchCorrection:0,splitLongProxy:0,unsplitLongLeaf:0,peelStocks:0,peelStages:0,removedFixed:0,partialStages:0,emptyStages:0,extraFixedWhole:0,finalOne:0,finalTwo:0,finalMany:0,badColors:0,goodPoles:0,forcedBadLongSplit:0,peelAssignmentChecks:0,maxSlack:0,labeledTrees:0,contractedTrees:0,branchTrees:0,lossChecks:0,positiveLoss:0,pendantChecks:0,twoPairBanks:0,noCommonStocks:0,forcedCycles:0,exactSubdividedStars:0,maxStarN:0,maxStarT:0};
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
 project(n,t,comp,C);let g={n,N,t,rim,match,comp};let old=S.expandedPaid;let ex=expand(g,RR,C,sizes,ends);if(ex.t<=10)peelControl(ex);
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
 S.expandedStocks++;S.expandedOlds+=oldN;S.expandedPaid+=newT;S.expandedLongRuns+=sizes.filter((x,i)=>x>1&&!ends.has(i)).length;S.expandedDarts+=D.size;S.maxExpandedN=Math.max(S.maxExpandedN,oldN);project(oldN,newT,comp,labels,true);return {n:oldN,t:newT,N,R:RR,match,comp,C:labels};

}

function words(n){
 const memo=new Map;
 function pairings(m){if(m===0)return[[]];if(memo.has(m))return memo.get(m);let R=[];for(let A of pairings(m-1))R.push([-1,...A.map(x=>x<0?-1:x+1)]);
 for(let j=1;j<m;j++)for(let A of pairings(j-1))for(let B of pairings(m-j-1))R.push([j,...A.map(x=>x<0?-1:x+1),0,...B.map(x=>x<0?-1:x+j+1)]);memo.set(m,R);return R;}
 return pairings(n).filter(P=>P.every((x,i)=>x<0||((x-i+n)%n!==1&&(i-x+n)%n!==1))).map(P=>{let C=Array(n).fill(-1),k=0;for(let i=0;i<n;i++)if(C[i]===-1){C[i]=k;if(P[i]>=0)C[P[i]]=k;k++;}return C;}).filter(C=>Math.max(...C)>=2);
}

function chordData(C){
 let by=new Map;for(let a=0;a<C.length;a++){let c=C[a];if(!by.has(c))by.set(c,[]);by.get(c).push(a);}let chords=[],must=new Set;
 for(let[c,R]of by)if(R.length>1){let runs=R.filter(i=>C[(i+C.length-1)%C.length]!==c);assert(runs.length===1||runs.length===2);let[a,b]=runs.length===2?runs:[runs[0],(runs[0]+1)%C.length];if(a>b)[a,b]=[b,a];chords.push({a,b,c});if(runs.length===2&&R.length>2)must.add(c);}
 function branch(bad=new Set){let F=[Array.from({length:C.length},(_,i)=>i)];for(let{a,b,c}of chords)if(!bad.has(c)){let i=F.findIndex(L=>L.includes(a)&&L.includes(b));assert(i>=0);let L=F[i],x=L.indexOf(a),y=L.indexOf(b);if(x>y)[x,y]=[y,x];F.splice(i,1,L.slice(x,y+1),L.slice(y).concat(L.slice(0,x+1)));}
  let selected=chords.filter(x=>!bad.has(x.c)),d=F.map(L=>selected.filter(({a,b})=>L.some((x,i)=>x===a&&L[(i+1)%L.length]===b||x===b&&L[(i+1)%L.length]===a)).length);assert.equal(d.reduce((a,b)=>a+b,0),2*selected.length);return d.reduce((a,b)=>a+Math.max(0,b-2),0);
 }return {B:branch(),must,branch};
}
function peelControl(g){
 let k=1+Math.max(...g.C),s=g.t-k+1;assert(s>=0);S.peelStocks++;S.maxSlack=Math.max(S.maxSlack,s);
 const W=Array.from({length:g.n},()=>[]),E=[];for(let[a,b]of g.comp)if(a<g.n)W[a].push(b-g.n);else if(b<g.n)W[b].push(a-g.n);else E.push([a-g.n,b-g.n]);
 let neg=(m,p)=>((m>>(p>>1))&1)===(p&1),bank=Array.from({length:1<<g.t},(_,i)=>i).filter(m=>E.every(([p,q])=>neg(m,p)||neg(m,q))),active=Array.from({length:g.t},(_,i)=>i),alive=Array.from({length:g.n},(_,i)=>i),bad=new Set,good=new Map;
 function fixed(B){return active.filter(j=>B.every(m=>neg(m,2*j))||B.every(m=>neg(m,2*j+1)));}
 active=active.filter(j=>!fixed(bank).includes(j));let slack=active.length-k+1;assert(slack>=0);let credits=s-slack;
 const traces=()=>alive.map(a=>bank.filter(m=>W[a].every(p=>neg(m,p))));
 function audit(T){assert(T.every(L=>L.length));for(let i=0;i<alive.length;i++)for(let j=i+1;j<alive.length;j++){assert.equal(T[i].some(m=>T[j].includes(m)),g.C[alive[i]]===g.C[alive[j]]);S.peelAssignmentChecks++;}}
 while(k>2){
  let T=traces();audit(T);let opts=[];for(let j of active)for(let h of [2*j,2*j+1]){let F=alive.filter((a,i)=>T[i].every(m=>neg(m,h)));if(new Set(F.map(a=>g.C[a])).size<=1)opts.push({h,F});}
  assert(opts.length);let{h,F}=opts[rn(opts.length)],B=bank.filter(m=>neg(m,h^1)),R=fixed(B);assert(B.length&&R.length>=1);let r=R.length,c=F.length?g.C[F[0]]:-1,delta=+(F.length>0&&alive.filter(a=>g.C[a]===c).length===F.length);
  if(c<0)S.emptyStages++;else if(!delta){S.partialStages++;bad.add(c);}else if(r>1){S.extraFixedWhole++;bad.add(c);}else if(!bad.has(c)){assert(F.every(a=>W[a].includes(h)));good.set(c,h);}
  credits+=r-delta;slack-=r-delta;S.peelStages++;S.removedFixed+=r;bank=B;active=active.filter(j=>!R.includes(j));alive=alive.filter(a=>!F.includes(a));k-=delta;assert.equal(active.length-k+1,slack);assert(slack>=0&&bad.size<=credits);
 }
 let T=traces();audit(T);let colors=[...new Set(alive.map(a=>g.C[a]))],common=c=>active.flatMap(j=>[2*j,2*j+1]).filter(p=>alive.filter(a=>g.C[a]===c).every(a=>W[a].includes(p)));
 if(active.length===1){S.finalOne++;for(let c of colors)if(!bad.has(c)){let L=common(c);assert.equal(L.length,1);good.set(c,L[0]);}}
 else if(active.length===2){S.finalTwo++;let c=colors.find(c=>common(c).length);assert(c!==undefined);if(!bad.has(c))good.set(c,common(c)[0]);bad.add(colors.find(x=>x!==c));}
 else {S.finalMany++;for(let c of colors)bad.add(c);}
 assert(bad.size<=s&&good.size+bad.size===1+Math.max(...g.C));assert.equal(new Set(good.values()).size,good.size);for(let[c,p]of good)for(let a=0;a<g.n;a++)if(g.C[a]===c)assert(W[a].includes(p));
 let K=chordData(g.C);assert([...K.must].every(c=>bad.has(c)));S.forcedBadLongSplit+=K.must.size;assert(s>=K.branch(bad));assert(s>=Math.ceil(K.B/2));S.badColors+=bad.size;S.goodPoles+=good.size;
}
function treeCheck(n,edges,allMasks=true){
 S.labeledTrees++;let adj=Array.from({length:n},()=>[]);for(let[a,b]of edges){adj[a].push(b);adj[b].push(a);}let deg=adj.map(L=>L.length),B=deg.reduce((z,d)=>z+Math.max(0,d-2),0),lengths=[];if(B){S.branchTrees++;for(let a=0;a<n;a++)if(deg[a]===1){let prev=-1,u=a,l=0;while(deg[u]<3){let v=adj[u].find(x=>x!==prev);assert(v!==undefined);[prev,u]=[u,v];l++;}lengths.push(l);}lengths.sort((a,b)=>a-b);}
 let masks=allMasks?Array.from({length:1<<edges.length},(_,i)=>i):Array.from({length:100},()=>rn(1<<edges.length));
 for(let D of masks){S.contractedTrees++;let P=Array.from({length:n},(_,i)=>i),find=a=>{while(a!==P[a])a=P[a];return a;},s=0;
  for(let j=0;j<edges.length;j++)if(D>>j&1){let[a,b]=edges[j],x=find(a),y=find(b);assert(x!==y);P[y]=x;s++;}
  let C=new Map;for(let a=0;a<n;a++){let x=find(a);if(!C.has(x))C.set(x,{l:0,b:0,d:0});let Z=C.get(x);Z.l+=+(deg[a]===1);Z.b+=Math.max(0,deg[a]-2);}
  for(let[a,b]of edges){let x=find(a),y=find(b);if(x!==y){C.get(x).d++;C.get(y).d++;}}
  let Bp=0,J=0;for(let Z of C.values()){if(n>1)assert.equal(Z.d,2+Z.b-Z.l);Bp+=Math.max(0,Z.d-2);J+=Math.min(Z.b,Z.l);}
  assert.equal(B-Bp,J);assert(J<=s);S.lossChecks++;S.positiveLoss+=+(J>0);if(B){assert(lengths.slice(0,J).reduce((a,b)=>a+b,0)<=s);S.pendantChecks++;}
 }
}
function prufer(n,P=[]){if(P.length===n-2){let d=Array(n).fill(1),E=[];for(let x of P)d[x]++;for(let x of P){let a=d.indexOf(1);E.push([a,x]);d[a]--;d[x]--;}let R=d.flatMap((y,i)=>y===1?[i]:[]);assert.equal(R.length,2);E.push(R);treeCheck(n,E);return;}for(let x=0;x<n;x++)prufer(n,P.concat(x));}
function twoPairCheck(){
 let W=[];for(let p=0;p<4;p++)W.push([p]);for(let p=0;p<2;p++)for(let q=2;q<4;q++)W.push([p,q]);
 let E=[];for(let p=0;p<2;p++)for(let q=2;q<4;q++)E.push([p,q]);let neg=(s,p)=>((s>>(p>>1))&1)===(p&1);
 for(let mask=0;mask<16;mask++){S.twoPairBanks++;let D=E.filter((e,i)=>mask>>i&1),B=[0,1,2,3].filter(s=>D.every(([p,q])=>neg(s,p)||neg(s,q))),opts=W.map(w=>({w,T:B.filter(s=>w.every(p=>neg(s,p)))})).filter(x=>x.T.length);
  for(let a of opts)for(let b of opts)if(!a.w.some(p=>b.w.includes(p))&&a.T.some(s=>b.T.includes(s)))for(let c of opts)for(let d of opts)if(!c.w.some(p=>d.w.includes(p))&&c.T.some(s=>d.T.includes(s))&&[a,b].every(x=>[c,d].every(y=>!x.T.some(s=>y.T.includes(s))))){
   S.noCommonStocks++;assert([a,b,c,d].every(x=>x.w.length===1));let p=a.w[0],r=b.w[0];assert.equal(new Set([p,r,c.w[0],d.w[0]]).size,4);assert(D.some(e=>key(...e)===key(p^1,r))&&D.some(e=>key(...e)===key(r^1,p)));S.forcedCycles++;
  }
 }
}
for(let n=3;n<=9;n++)for(let C of words(n)){S.words++;stock(C,C.map(()=>1));stock(C,C.map(()=>rn(3)===0?2+rn(2):1));}
peelControl({n:7,t:3,N:13,C:[0,0,1,1,0,0,2],comp:[[0,7],[1,7],[2,11],[3,11],[4,9],[5,9],[6,8],[6,10],[6,12],[12,8],[12,10]]});
for(let n=2;n<=7;n++)prufer(n);
twoPairCheck();
// Concrete subdivided stars, all split runs singleton, one singleton per leaf region.
for(let ell=3;ell<=8;ell++)for(let r=ell-2;r<=ell;r++){let c=0,C=[];for(let a=0;a<ell;a++){let L=Array.from({length:r},()=>c++),singleton=c++;C.push(...L,singleton,...L.slice().reverse());}let old=S.treeEdges;stock(C,C.map(()=>1));assert.equal(S.treeEdges-old,ell*r+2*ell-3);S.exactSubdividedStars++;S.maxStarN=Math.max(S.maxStarN,C.length);S.maxStarT=Math.max(S.maxStarT,S.treeEdges-old);}
assert(S.partialStages&&S.finalTwo&&S.noCommonStocks&&S.positiveLoss&&S.exactSubdividedStars);console.log(JSON.stringify(S));
