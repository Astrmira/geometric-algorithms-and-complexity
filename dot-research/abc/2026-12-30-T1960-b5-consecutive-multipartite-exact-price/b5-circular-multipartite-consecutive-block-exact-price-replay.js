
'use strict';
const assert=require('node:assert/strict');
let seed=0x25c0b84d;function rn(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)%n;}
const key=(a,b)=>a<b?a+','+b:b+','+a;
const S={stocks:0,masks:0,endpointChoices:0,baseOlds:0,basePaid:0,physicalInsertions:0,rotationDarts:0,projectionChecks:0,bankChecks:0,expandedStocks:0,expandedOlds:0,expandedPaid:0,expandedLongRuns:0,freeLongEnds:0,expandedDarts:0,expandedProjectionChecks:0,maxExpandedN:0,twoSeparatedEnds:0,lowerCliqueChecks:0};
function graph(n){
 let rim=Array.from({length:n},(_,i)=>i),F=[rim.slice()],E=new Set(rim.map((a,i)=>key(a,rim[(i+1)%n]))),match=[],comp=[],N=n,dummyColor=10000;
 function addEdge(a,b,M=false){assert(!E.has(key(a,b)));E.add(key(a,b));(M?match:comp).push([a,b]);}
 function replace(L,...Ls){let i=F.indexOf(L);assert(i>=0);F.splice(i,1,...Ls);}
 function pair(L,a){
  let ix=L.indexOf(a);assert(ix>=0&&L.lastIndexOf(a)===ix);let p=N++,q=N++;addEdge(p,q,true);addEdge(a,p);
  let K=L.slice(0,ix).concat([a,p,q,p],L.slice(ix));replace(L,K);S.physicalInsertions++;return{L:K,p,q};
 }
 function split(L,i,j){if(i>j)[i,j]=[j,i];assert(i!==j);let a=L[i],b=L[j];assert(a!==b);addEdge(a,b);
  let A=L.slice(i,j+1),B=L.slice(j).concat(L.slice(0,i+1));assert(A.length>=3&&B.length>=3);replace(L,A,B);S.physicalInsertions++;return[A,B];}
 function splitUnique(L,a,b){let i=L.indexOf(a),j=L.indexOf(b);assert(i>=0&&j>=0&&L.lastIndexOf(a)===i&&L.lastIndexOf(b)===j);return split(L,i,j);}
 function activeOrder(L,A){let B=L.filter(a=>A.has(a));assert.equal(B.length,A.size);assert.equal(new Set(B).size,B.length);return B;}
 function base(L,R){
  S.baseNodes++;if(R.length<=1)return;
  let a=[],b=[],u=R[0];for(let j=0;j<R.length-1;j++){let X=pair(L,u);L=X.L;a.push(X.p);b.push(X.q);u=X.q;}
  let sides=splitUnique(L,b.at(-1),R.at(-1));if(R.length===2)return;
  L=sides.find(K=>R.slice(1,-1).every(a=>K.includes(a)));assert(L);
  for(let i=1;i<R.length-1;i++){
   let F=splitUnique(L,R[i],b[i-1]);let K=F.find(F=>F.includes(a[i]));assert(K);
   let P=splitUnique(K,R[i],a[i]);if(i<R.length-2){L=P.find(F=>F.includes(R[i+1])&&F.includes(b[i]));assert(L);}
  }
 }
 function solve(L,A){
  let order=activeOrder(L,A),by=new Map;for(let a of order){let c=A.get(a);if(!by.has(c))by.set(c,[]);by.get(c).push(a);}
  assert([...by.values()].every(X=>X.length<=2));let rep=[...by.values()].find(X=>X.length===2);
  if(!rep){base(L,order);return;}
  S.splitNodes++;let [A1,A2]=rep,idx=order.indexOf(A1),rot=order.slice(idx).concat(order.slice(0,idx)),j=rot.indexOf(A2),left=rot.slice(1,j),right=rot.slice(j+1);
  assert(left.length&&right.length);let LL=new Set(left.map(a=>A.get(a)));assert(right.every(a=>!LL.has(A.get(a))));
  let X=pair(L,A1),p=X.p,q=X.q;L=X.L;
  let ix=L.findIndex((a,i)=>a===p&&L[(i+L.length-1)%L.length]===q);assert(ix>=0);
  let [U,V]=split(L,ix,L.indexOf(A2)),FR=[U,V].find(K=>K.includes(q)),FL=FR===U?V:U;assert(left.every(a=>FL.includes(a))&&right.every(a=>FR.includes(a)));
  let Y=pair(FL,A1),z=Y.p,w=Y.q;FL=Y.L;
  ix=FL.findIndex((a,i)=>a===z&&FL[(i+1)%FL.length]===w);assert(ix>=0);
  [U,V]=split(FL,ix,FL.indexOf(A2));let Fleft=[U,V].find(K=>K.includes(w)),center=Fleft===U?V:U;assert(left.every(a=>Fleft.includes(a)));assert(center.includes(p)&&center.includes(z));
  splitUnique(center,p,z);
  let Lmap=new Map(left.map(a=>[a,A.get(a)])),Rmap=new Map(right.map(a=>[a,A.get(a)]));Lmap.set(w,dummyColor++);Rmap.set(q,dummyColor++);
  solve(Fleft,Lmap);solve(FR,Rmap);
 }

 function chain(A,Z){
  let L=F[0],ix=rim.indexOf(A),order=rim.slice(ix).concat(rim.slice(0,ix)),j=order.indexOf(Z);assert(j>=1);
  let first=order.slice(1,j),second=order.slice(j+1).reverse(),R=[A,...first,...second,Z],a=[],b=[],u=A;
  for(let h=0;h<n-1;h++){let X=pair(L,u);L=X.L;a.push(X.p);b.push(X.q);u=X.q;}
  let sides=splitUnique(L,b.at(-1),Z);
  function ears(list,start){
   if(!list.length)return;let L=sides.find(F=>list.every(r=>F.includes(r)));assert(L);
   for(let k=0;k<list.length;k++){let i=start+k,r=list[k],D=splitUnique(L,r,b[i-1]),Q=D.find(F=>F.includes(a[i]));assert(Q);
    let K=splitUnique(Q,r,a[i]);if(k<list.length-1){L=K.find(F=>F.includes(list[k+1])&&F.includes(b[i]));assert(L);}}
  }
  ears(first,1);ears(second,first.length+1);
 }
 return{chain,get n(){return n},get N(){return N},get t(){return (N-n)/2},rim,F,E,match,comp,solve};
}
function rotation(g){
 let F=g.F.concat([g.rim.slice().reverse()]),R=Array.from({length:g.N},()=>new Map()),seen=new Set;
 for(let L of F){assert(L.length>=3);for(let i=0;i<L.length;i++){let a=L[i],b=L[(i+1)%L.length],c=L[(i+2)%L.length],k=a+','+b;assert(g.E.has(key(a,b))&&!seen.has(k));seen.add(k);assert(!R[b].has(a));R[b].set(a,c);}}
 assert.equal(seen.size,2*g.E.size);assert.equal(g.N-g.E.size+F.length,2);
 const loops=R.map(M=>{let a=[...M.keys()][0],u=a,L=[];assert(a!==undefined);do{L.push(u);u=M.get(u);assert(u!==undefined&&L.length<=M.size);}while(u!==a);assert.equal(L.length,M.size);return L;});
 S.rotationDarts+=seen.size;return loops;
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
 S.expandedStocks++;S.expandedOlds+=oldN;S.expandedPaid+=newT;S.expandedLongRuns+=sizes.filter((x,i)=>x>1&&!ends.has(i)).length;S.expandedDarts+=D.size;S.maxExpandedN=Math.max(S.maxExpandedN,oldN);project(oldN,newT,comp,labels,true);
 // Auxiliary induced clique by selecting at most two old roots per original contiguous block and adding direct rim pair.
 let sel=roots.flatMap(L=>L.slice(0,2)),Q=new Map(sel.map((a,i)=>[a,i]));for(let v=oldN;v<N;v++)Q.set(v,sel.length+v-oldN);let E0=comp.filter(e=>e.every(a=>Q.has(a))).map(e=>e.map(a=>Q.get(a)));for(let L of roots)if(L.length>1)E0.push([Q.get(L[0]),Q.get(L[1])]);
 project(sel.length,newT,E0,Array.from({length:sel.length},(_,i)=>i),true);S.lowerCliqueChecks++;
}

for(let k=3;k<=9;k++)for(let mask=0;mask<1<<k;mask++){
 S.masks++;let long=Array.from({length:k},(_,i)=>i).filter(i=>mask>>i&1),choices=[];
 if(long.length>=2){for(let a of long)for(let b of long)if(a<b)choices.push([a,b]);}
 else if(long.length===1){for(let a=0;a<k;a++)if(a!==long[0])choices.push([long[0],a]);}
 else choices.push([0,k-1]);
 for(let [A,Z]of choices){
  let C=Array.from({length:k},(_,i)=>i),sizes=C.map(a=>(mask>>a&1)?2+rn(3):1),g=graph(k);g.chain(A,Z);assert.equal(g.t,k-1);let R=rotation(g);project(k,g.t,g.comp,C);
  S.stocks++;S.endpointChoices++;S.baseOlds+=k;S.basePaid+=g.t;S.twoSeparatedEnds+=+(Math.abs(A-Z)>1&&Math.abs(A-Z)<k-1&&long.includes(A)&&long.includes(Z));
  let before=S.expandedPaid;expand(g,R,C,sizes,new Set([A,Z]));assert.equal(S.expandedPaid-before,k-1+Math.max(0,long.length-2));
 }
}
assert(S.twoSeparatedEnds>0);console.log(JSON.stringify(S));
