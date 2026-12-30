
'use strict';
const assert=require('node:assert/strict'),key=(a,b)=>a<b?a+','+b:b+','+a;
const S={stocks:0,maxM:0,paid:0,physicalInsertions:0,rotationDarts:0,projectionChecks:0,bankStocks:0,explicitBankStates:0,evenLastChambers:0,twoOddChambers:0,sharedSignCases:0,arrowTests:0,arrowPermutations:0,arrowSurvivors:0,oddTerminalChecks:0,twoPairBanks:0,twoPairExactStocks:0,twoPairCrosscuts:0};
function demanded(a,b){return a!==b&&(a===0||b===0||Math.abs(a-b)===1);}
function graph(n){
 let rim=Array.from({length:n},(_,i)=>i),F=[rim.slice()],E=new Set(rim.map((a,i)=>key(a,rim[(i+1)%n]))),match=[],comp=[],N=n;
 function add(a,b,M){assert(!E.has(key(a,b)));E.add(key(a,b));(M?match:comp).push([a,b]);}
 function put(L,...A){let i=F.indexOf(L);assert(i>=0);F.splice(i,1,...A);}
 function pair(L,o){
  let i=L.indexOf(o);assert(i>=0&&L.lastIndexOf(o)===i);let p=N++,q=N++;add(o,p,false);add(p,q,true);
  let K=L.slice(0,i).concat([o,p,q,p],L.slice(i));put(L,K);S.physicalInsertions++;return {p,q,L:K};
 }
 function splitParts(L,i,j){if(i>j)[i,j]=[j,i];assert(i!==j);return [L.slice(i,j+1),L.slice(j).concat(L.slice(0,i+1))];}
 function split(L,i,j){let A=splitParts(L,i,j);assert(A.every(x=>x.length>=3));add(L[i],L[j],false);put(L,...A);S.physicalInsertions++;return A;}
 function unique(L,a,b){let i=L.indexOf(a),j=L.indexOf(b);assert(i>=0&&j>=0&&i===L.lastIndexOf(a)&&j===L.lastIndexOf(b));return split(L,i,j);}
 function solve(m){
  let L=F[0],X=pair(L,0),p=X.p,q=X.q;L=X.L;
  for(let i=1;i<=m;i+=2){let A=unique(L,q,i);if(i+2<=m){L=A.find(K=>K.includes(i+2));assert(L);}}
  for(let i=2;i<=m;i+=2){let left=i-1,right=i+1<=m?i+1:-1;let L=F.find(K=>K.includes(q)&&K.includes(left)&&K.includes(i)&&(right<0||K.includes(right)));assert(L);
   if(right>=0){let X=pair(L,left),b=X.p,a=X.q;L=X.L;let j=L.indexOf(right),ix=-1;
    for(let h=0;h<L.length;h++)if(L[h]===b){let A=splitParts(L,h,j),cap=A.find(K=>K.includes(a));if(cap&&cap.includes(i)&&!cap.includes(q)){ix=h;break;}}
    assert(ix>=0);let A=split(L,ix,j),cap=A.find(K=>K.includes(a)),inner=A.find(K=>K.includes(q));assert(cap!==inner&&cap.includes(i));unique(cap,a,i);unique(inner,q,b);S.twoOddChambers++;
   }else{let X=pair(L,left),b=X.p,a=X.q;L=X.L;let A=unique(L,a,i),inner=A.find(K=>K.includes(q)&&K.includes(b));assert(inner);let r=inner.indexOf(q),j=inner.indexOf(b);assert(r>=0&&j>=0);split(inner,r,j);S.evenLastChambers++;}
  }
 }
 return{get n(){return n},get N(){return N},get t(){return (N-n)/2},rim,F,E,match,comp,solve};
}
function rotation(g){
 let F=g.F.concat([g.rim.slice().reverse()]),R=Array.from({length:g.N},()=>new Map()),seen=new Set;
 for(let L of F){assert(L.length>=3);for(let i=0;i<L.length;i++){let a=L[i],b=L[(i+1)%L.length],c=L[(i+2)%L.length],k=a+','+b;assert(g.E.has(key(a,b))&&!seen.has(k));seen.add(k);assert(!R[b].has(a));R[b].set(a,c);}}
 assert.equal(seen.size,2*g.E.size);assert.equal(g.N-g.E.size+F.length,2);for(let M of R){let a=[...M.keys()][0],u=a,L=[];assert(a!==undefined);do{L.push(u);u=M.get(u);assert(u!==undefined&&L.length<=M.size);}while(u!==a);assert.equal(L.length,M.size);}S.rotationDarts+=seen.size;
}
function project(g){
 let {n,N,t,comp}=g,adj=Array.from({length:N},()=>[]),mate=p=>n+((p-n)^1);for(let[a,b]of comp){adj[a].push(b);adj[b].push(a);}
 for(let a=0;a<n;a++){let Q=[],V=new Set;for(let p of adj[a])if(!V.has(mate(p))){V.add(mate(p));Q.push(mate(p));}
  for(let i=0;i<Q.length;i++)for(let p of adj[Q[i]])if(p>=n&&!V.has(mate(p))){V.add(mate(p));Q.push(mate(p));}
  for(let b=a;b<n;b++){assert.equal(adj[b].some(p=>V.has(p)),demanded(a,b));S.projectionChecks++;}
 }
 if(t<=11){let W=adj.slice(0,n),E=comp.filter(e=>e.every(x=>x>=n)),T=W.map(()=>[]),neg=(s,p)=>((s>>((p-n)>>1))&1)===((p-n)&1);
  for(let s=0;s<1<<t;s++)if(E.every(([a,b])=>neg(s,a)||neg(s,b))){S.explicitBankStates++;for(let a=0;a<n;a++)if(W[a].every(p=>neg(s,p)))T[a].push(s);}
  assert(T.every(L=>L.length));for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)assert.equal(!T[a].some(s=>T[b].includes(s)),demanded(a,b));S.bankStocks++;
 }
}
for(let m=1;m<=128;m++){let g;if(m===1){g={n:2,N:4,t:1,comp:[[0,2],[1,3]]};S.rotationDarts+=6;}else{g=graph(m+1);g.solve(m);rotation(g);}assert.equal(g.t,Math.floor(m/2)+1);project(g);S.stocks++;S.maxM=m;S.paid+=g.t;}
for(let a of [0,1])for(let c of [0,1]){let b=a^1,d=c^1;let cross=[a!==c,a!==d,b!==c,b!==d].filter(Boolean).length;assert.equal(cross,2);S.sharedSignCases++;}
for(let r=1;r<=40;r++){
 let indeg=Array(r).fill(0),x=Array(r),local=0;function go(j){S.arrowTests++;if(j===r){assert(indeg.every(d=>d===1));S.arrowPermutations++;for(let i=0;i<r-1;i++)if(!(x[i]===i+1||x[i+1]===i))return;local++;S.arrowSurvivors++;return;}
  for(let v of [j-1,j+1])if(v>=0&&v<r&&!indeg[v]){x[j]=v;indeg[v]++;go(j+1);indeg[v]--;}
 }go(0);assert.equal(local,r===2?1:0);
}
// Last unmatched path vertex must force the opposite sign of the last even, so apex must force the even's sign.
for(let even of [0,1])for(let unmatched of [0,1])for(let apex of [0,1]){if(unmatched===even||apex===unmatched)continue;assert.equal(apex,even);S.oddTerminalChecks++;}
// Independent t=2 complete sign-bank test for the five-vertex fan with the two fixed matching paths.
function small(){
 const W=[[0],[1],[2],[3],[0,2],[0,3],[1,2],[1,3]],E=[[0,2],[0,3],[1,2],[1,3]],neg=(s,p)=>((s>>(p>>1))&1)===(p&1);
 for(let mask=0;mask<16;mask++){S.twoPairBanks++;let B=[0,1,2,3].filter(s=>E.every(([p,q],i)=>!(mask>>i&1)||neg(s,p)||neg(s,q)));
  for(let z of W)for(let p2 of [[1],[1,3]])for(let p3 of [[2],[0,2]]){let words=[z,[0],p2,p3,[3]],T=words.map(w=>B.filter(m=>w.every(p=>neg(m,p))));if(T.some(x=>!x.length))continue;
   let ok=true;for(let a=0;a<5;a++)for(let b=a+1;b<5;b++)if((!T[a].some(s=>T[b].includes(s)))!==demanded(a,b))ok=false;
   if(!ok)continue;S.twoPairExactStocks++;assert(p2.includes(3)&&p3.includes(0)); // actual singleton-pole crosscuts P1--h1--P3, P2--q2--P4
   let contacts=new Set(words.flatMap((w,a)=>w.map(p=>key(a,5+p)))),paths=[[1,5,3],[2,8,4]];assert.equal(new Set(paths.flat()).size,6);
   for(let L of paths)for(let i=0;i<L.length-1;i++)assert(contacts.has(key(L[i],L[i+1])));S.twoPairCrosscuts++;
  }
 }
}
small();assert(S.twoPairExactStocks&&S.arrowSurvivors===1);console.log(JSON.stringify(S));
