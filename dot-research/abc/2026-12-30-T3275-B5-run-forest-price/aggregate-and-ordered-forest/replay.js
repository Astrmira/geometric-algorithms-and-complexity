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
 assert.equal(g.N-seen.size/2+faces.length,2);let outer=faces.find(L=>L.length===g.n&&L.every(x=>x<g.n));assert(outer);for(let i=0;i<outer.length;i++)assert.equal(outer[(i+1)%outer.length],g.rim[(g.rim.indexOf(outer[i])-1+g.n)%g.n]);S.rotationDarts+=seen.size;return V;
}

let seed=552104;function rand(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return(seed>>>6)%n;}
let T={stocks:0,components:0,nonstarComponents:0,old:0,paid:0,atom:0,maxN:0,maxPrice:0,darts:0,faces:0,projection:0,force:0,dedicated:0,aggregateRuns:0,fullAggregate:0,prefixes:0,prefixDarts:0,contractedVertices:0,contractedDarts:0,contractedProjection:0,representative:0,splitStarExample:null,aggregateForce:0,duplicates:0,example:null};
const pair=(a,b)=>a<b?[a,b]:[b,a];
function checkRot(E,R,N){let D=new Map(E.map(e=>[key(e[0],e[1]),e[2]]));assert.equal(D.size,E.length);let seen=new Set,F=0;for(let a=0;a<N;a++)for(let b of R[a]){assert(R[b].includes(a)&&D.has(key(a,b)));let start=a+','+b;if(seen.has(start))continue;let u=a,v=b;F++;do{let k=u+','+v;assert(!seen.has(k));seen.add(k);let L=R[v],j=L.indexOf(u);[u,v]=[v,L[(j+1)%L.length]];}while(u+','+v!==start);}assert.equal(seen.size,2*E.length);assert.equal(N-E.length+F,2);return{darts:seen.size,F};}
function force(n,E,N){let base=2*n,mat=p=>base+((p-base)^1),C=Array.from({length:N},()=>[]);for(let[a,b,t]of E)if(t==='C'){C[a].push(b);C[b].push(a);}let U=[],pred=[];for(let a=0;a<n;a++){let L=C[a].slice(),P=new Map(L.map(p=>[p,null]));for(let i=0;i<L.length;i++)for(let q of C[mat(L[i])])if(q>=base&&!P.has(q)){P.set(q,L[i]);L.push(q);}assert(!L.some(q=>P.has(mat(q))));U.push(new Set(L));pred.push(P);}return{U,pred,C,mat};}
function aggregate(n,E,R,N,run,i,H,col,allForce,has,charge){
 let {U,pred,C,mat}=allForce,base=2*n,L=Array.from({length:n},(_,a)=>a).filter(a=>run[a]===i),DS=new Set(H.flatMap(p=>[p,p+1])),opp=Array.from({length:n},(_,a)=>a).filter(a=>col[a]!==i%2),outside=Array.from({length:n},(_,a)=>a).filter(a=>run[a]!==i);
 let DSF=new Set(opp.flatMap(a=>[...U[a]].filter(p=>DS.has(p))));assert([...DSF].every(p=>!DSF.has(mat(p))));let outsideVertices=new Set(outside),treeCandidates=new Set,entrance=new Set,keep=new Set,tree=new Set,seen=new Set;
 // Whole complementary marked rim arc, leaving its two end frame vertices as the new local boundary neighbors.
 for(let a=0;a<n;a++){let b=(a+1)%n,f=n+a;if(outsideVertices.has(a)&&outsideVertices.has(b)){outsideVertices.add(f);treeCandidates.add(key(a,f));treeCandidates.add(key(f,b));tree.add(key(a,f));tree.add(key(f,b));}else if(run[a]===i||run[b]===i){keep.add(key(a,f));keep.add(key(f,b));}}
 // Collect actual old force prefix paths before first dedicated literal.
 for(let b of opp)for(let p of U[b])if(DS.has(p)){let P=[],q=p,Q=pred[b];while(q!==null){P.push(q);q=Q.get(q);assert(q!==undefined);}P.reverse();let j=P.findIndex(q=>DS.has(q));assert(j>=0&&P.slice(j).every(q=>DS.has(q)));let prev=b;for(let k=0;k<j;k++){let q=P[k];assert(!DS.has(q));outsideVertices.add(q);outsideVertices.add(mat(q));treeCandidates.add(key(prev,q));treeCandidates.add(key(q,mat(q)));prev=mat(q);T.prefixDarts+=2;}entrance.add(key(prev,P[j]));T.prefixes++;}
 // Retained internal pair and U contacts; no U--outside comparator.
 for(let[a,b,t]of E)if((DS.has(a)&&DS.has(b))||(DS.has(a)&&b<n&&run[b]===i)||(DS.has(b)&&a<n&&run[a]===i))keep.add(key(a,b));
 let selected=[...outsideVertices].filter(p=>p<base);assert(selected.length);let Q=selected.slice();seen=new Set(Q);for(let k=0;k<Q.length;k++)for(let q of R[Q[k]])if(outsideVertices.has(q)&&treeCandidates.has(key(Q[k],q))&&!seen.has(q)){seen.add(q);Q.push(q);tree.add(key(Q[k],q));}assert.equal(seen.size,outsideVertices.size);assert.equal(tree.size,seen.size-1);
 for(let k of entrance)keep.add(k);
 // Extract the exterior-port order of the actual outside spanning tree.
 let ports=[],first=tree.values().next().value;
 if(first){let [a,b]=first.split(',').map(Number),u=a,v=b,darts=0;do{let Z=R[v],j=Z.indexOf(u),k=(j+1)%Z.length;while(!tree.has(key(v,Z[k]))){let w=Z[k];if(keep.has(key(v,w)))ports.push([v,w]);k=(k+1)%Z.length;assert(k!==j||tree.has(key(v,Z[k])));}let w=Z[k];[u,v]=[v,w];darts++;assert(darts<=2*tree.size);}while(u!==a||v!==b);assert.equal(darts,2*tree.size);}else{let a=Q[0];for(let b of R[a])if(keep.has(key(a,b)))ports.push([a,b]);}
 let portCount=0;for(let[a,b,t]of E){let aa=outsideVertices.has(a),bb=outsideVertices.has(b);if(keep.has(key(a,b))&&aa!==bb)portCount++;}assert.equal(ports.length,portCount);
 // Rebuild local physical signed inventory after contracting tree into Z=0.
 let n1=L.length+1,B=2*n1,mp=new Map(L.map((a,j)=>[a,j+1]));
 // Old run frame vertices survive after contraction. Remap in order Z, U_0,...,U_last.
 let firstOld=L[0],lastOld=L.at(-1),prev=n+(firstOld+n-1)%n;
 mp.set(prev,n1);for(let j=0;j<L.length;j++)mp.set(n+L[j],n1+j+1);
 for(let [j,p]of H.entries()){mp.set(p,B+2*j);mp.set(p+1,B+2*j+1);}let map=a=>outsideVertices.has(a)?0:mp.get(a),N1=B+2*H.length,E1=[],used=new Set,kept=new Set;
 for(let[a,b,t]of E){let k=key(a,b);if(!keep.has(k))continue;let x=map(a),y=map(b);if(x===y)continue;assert(x!==undefined&&y!==undefined);let z=key(x,y);if(used.has(z)){T.duplicates++;continue;}used.add(z);kept.add(k);E1.push([x,y,t]);}
 let R1=Array.from({length:N1},()=>[]);R1[0]=ports.filter(([a,b])=>kept.has(key(a,b))).map(([a,b])=>map(b));for(let[a,x]of mp)R1[x]=R[a].filter(b=>kept.has(key(a,b))).map(b=>map(b));
 let rot=checkRot(E1,R1,N1);T.contractedDarts+=rot.darts;T.contractedVertices+=outsideVertices.size;let {U:U1,mat:m1}=force(n1,E1,N1);
 for(let p of DS){assert.equal(U1[0].has(map(p)),DSF.has(p));T.aggregateForce++;for(let a of L){assert.equal(U1[map(a)].has(map(p)),U[a].has(p));T.aggregateForce++;}}
 let conflict=(a,b)=>[...U1[a]].some(p=>U1[b].has(m1(p)));
 for(let a of L){assert.equal(conflict(0,map(a)),[...U[a]].some(p=>DS.has(p)&&DSF.has(mat(p))));T.contractedProjection++;}
 for(let a of L)for(let b of L)if(a<b){assert.equal(conflict(map(a),map(b)),has(a,b));T.contractedProjection++;}
 if(L.some(a=>!conflict(0,map(a))))T.representative++;else {assert(H.length>=charge+1);T.fullAggregate++;}T.aggregateRuns++;
}
function stock(W,auditAll=true){
 let n=0,col=[],run=[],F=new Set,components=[],rr=W.length,r=rr/2;
 for(let i=0;i<rr;i++)for(let c of W[i]){let o=n,m=c.m;for(let j=0;j<m;j++){col[n]=i%2;run[n++]=i;}for(let[a,b]of c.E)F.add(key(o+a,o+b));components.push({...c,o,i});T.components++;if(m>=4&&new Set(c.E.flatMap(e=>e)).size>=4){let d=Array(m).fill(0);for(let[a,b]of c.E){d[a]++;d[b]++;}if(d.filter(x=>x>=2).length>=2)T.nonstarComponents++;}}
 let base=2*n,next=base+2*r,R=Array.from({length:base},()=>[]),E=[],port=Array.from({length:2*r},()=>[]),ded=Array.from({length:2*r},()=>[]),charges=Array(2*r).fill(0),add=(a,b,t)=>E.push([a,b,t]);
 for(let a=0;a<n;a++){add(a,n+a,'F');add(n+a,(a+1)%n,'F');R[n+a]=[(a+1)%n,a];}
 for(let i=0;i<2*r;i++){let p=base+i,q=base+(i+1)%(2*r);add(p,q,i%2?'C':'M');}
 for(let c of components){let {m,o,i}=c,p=base+i;if(m===1){add(o,p,'C');R[o]=[n+o,p,n+(o+n-1)%n];port[i].push(o);continue;}if(c.full){assert.equal(m,2);let u=o,v=o+1,a=next,b=a+1,h=a+2,k=a+3;next+=4;T.atom++;charges[i]++;add(a,b,'M');add(h,k,'M');add(u,a,'C');add(b,h,'C');add(k,v,'C');add(b,p,'C');add(h,p,'C');R[u]=[n+u,a,n+(u+n-1)%n];R[v]=[n+v,k,n+(v+n-1)%n];R[a]=[u,b];R[b]=[h,p,a];R[h]=[p,b,k];R[k]=[h,v];port[i].push(b,h);ded[i].push(a,h);continue;}let old=Array.from({length:m+1},(_,j)=>j),g=graph(old),G=c.E.map(([a,b])=>[a+1,b+1]),res=g.solve(G),V=rotations(g,res.scaffold).map(L=>L.slice().reverse()),p0=g.n,q0=p0+1;
  let p_i=blocks(old.slice(1),G).length;assert.equal(g.t,p_i+1);T.atom+=p_i;charges[i]+=p_i;let map=x=>x===q0?p:x<g.n?o+x-1:next+x-g.n-2;for(let[a,b]of g.match)if(a!==p0){assert.equal(a%2,b%2^1);add(map(a),map(b),'M');ded[i].push(map(a));}
  for(let[a,b]of res.keep){if(a===0||b===0){assert.equal(key(a,b),key(0,p0));continue;}assert(a!==p0&&b!==p0);add(map(a),map(b),'C');}
  for(let a=1;a<g.n;a++){let L=V[a],s=L.indexOf((a+1)%g.n);assert(s>=0);L=L.slice(s).concat(L.slice(0,s));assert.equal(L.at(-1),(a+g.n-1)%g.n);R[map(a)]=[n+map(a),...L.slice(1,-1).map(map),n+(map(a)+n-1)%n];}
  for(let a=g.n+2;a<g.N;a++)R[map(a)]=V[a].map(map);
  let L=V[q0],k=L.indexOf(p0);assert(k>=0);port[i].push(...L.slice(k+1).concat(L.slice(0,k)).map(map));next+=2*p_i;
 }
 for(let i=0;i<2*r;i++)R[base+i]=[base+(i+2*r-1)%(2*r),...port[i],base+(i+1)%(2*r)];
 let rot=checkRot(E,R,next);T.darts+=rot.darts;T.faces+=rot.F;let all=force(n,E,next),{U,mat}=all,has=(a,b)=>a!==b&&(col[a]!==col[b]||F.has(key(a,b)));
 for(let a=0;a<n;a++){T.force+=U[a].size;for(let p=base;p<base+2*r;p++)assert.equal(U[a].has(p),(p-base)%2===col[a]);}
 for(let a=0;a<n;a++)for(let b=a+1;b<n;b++){assert.equal([...U[a]].some(p=>U[b].has(mat(p))),has(a,b));T.projection++;}
 for(let i=0;i<2*r;i++)for(let p of ded[i]){let A=Array.from({length:n},(_,a)=>a).filter(a=>run[a]===i&&U[a].has(p)),B=Array.from({length:n},(_,a)=>a).filter(a=>run[a]===i&&U[a].has(mat(p)));assert(A.length&&B.length&&A.every(a=>B.every(b=>F.has(key(a,b)))));let SA=Array.from({length:n},(_,a)=>a).filter(a=>col[a]!==i%2&&U[a].has(p)),SB=Array.from({length:n},(_,a)=>a).filter(a=>col[a]!==i%2&&U[a].has(mat(p)));assert(!SA.length||!SB.length);T.dedicated++;}
 if(auditAll)for(let i=0;i<2*r;i++)aggregate(n,E,R,next,run,i,ded[i],col,all,has,charges[i]);
 T.stocks++;T.old+=n;T.paid+=(next-base)/2;T.maxN=Math.max(T.maxN,n);T.maxPrice=Math.max(T.maxPrice,(next-base)/2);
 if(!T.splitStarExample&&components.length===4&&components.every(c=>c.m===5&&c.E.length===4&&c.E.every(e=>e.includes(2))))T.splitStarExample={n,r,charges,price:(next-base)/2,F:[...F],matches:E.filter(e=>e[2]==='M'),comparators:E.filter(e=>e[2]==='C'),Rot:R};if(!T.example&&ded.every(L=>L.length>=2)){T.example={n,r,F:[...F],ded,price:(next-base)/2,comparators:E.filter(e=>e[2]==='C'),matches:E.filter(e=>e[2]==='M')};}
}
let bank={};for(let m=1;m<=9;m++){let seen=new Set,L=[];makeTrees(m,E=>{let k=E.map(e=>key(...e)).sort().join(';');if(!seen.has(k)){seen.add(k);L.push({m,E});}});bank[m]=L;}
let W0=Array.from({length:4},()=>[{m:5,E:[[0,1],[1,2],[2,3],[3,4]]}]);stock(W0,true);stock(Array.from({length:4},()=>[{m:5,E:[[0,2],[1,2],[2,3],[2,4]]}]),true);
for(let r=2;r<=8;r++)for(let j=0;j<120;j++){let W=Array.from({length:2*r},()=>Array.from({length:1+rand(3)},()=>{let m=1+rand(9);return bank[m][rand(bank[m].length)];}));stock(W,j<20);}
for(let r=2;r<=8;r++)for(let j=0;j<40;j++){let W=Array.from({length:2*r},()=>[{m:2,E:[[0,1]],full:rand(2)===1}]);stock(W,true);}console.log(JSON.stringify({T,bank:Object.fromEntries(Object.entries(bank).map(([m,L])=>[m,L.length])),local:S}));
