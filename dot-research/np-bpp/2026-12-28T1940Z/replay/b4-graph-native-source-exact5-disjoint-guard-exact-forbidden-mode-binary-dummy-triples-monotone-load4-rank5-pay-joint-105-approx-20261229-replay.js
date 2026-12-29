// Standalone exact fixed guard-certificate acquisition and verification.
const r=(()=>{

"use strict";const assert=(b,m="assert")=>{if(!b)throw Error(m)};
let seed=0x4b520529;function rng(){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return seed>>>0}
function orient(n,C){let deg=Array(n).fill(0),p=Array(n).fill(0),keys=new Set();
 for(let c of C){assert(c.length===3&&new Set(c.map(x=>x[0])).size===3,"proper");let k=c.map(x=>x.join(":")).sort().join(",");assert(!keys.has(k),"dup");keys.add(k);for(let [v,b] of c){deg[v]++;p[v]+=b}}
 assert(deg.every(d=>d===5)&&3*C.length===5*n,"degree");
 let d=p.map(x=>x>=3?1:0),N=[],I=Array.from({length:n},()=>[]),P=[],M=[],inc=Array.from({length:n},()=>[]);
 for(let j=0;j<C.length;j++){let a=[],b=[];for(let [v,s] of C[j]){(s===d[v]?b:a).push(v);inc[v].push(j)}P.push(a);M.push(b);if(!b.length){N.push(j);for(let v of a)I[v].push(j)}}
 assert(I.every(a=>a.length<=2),"minority cap");return{n,C,d,N,I,P,M,inc}
}
function owners(o,Q){let own=Array(o.n).fill(-1);for(let q of Q)for(let v of o.P[q]){if(own[v]>=0)return null;own[v]=q}return own}
function acquire(o,Q){
 let own=owners(o,Q);assert(own,"disjoint Q");
 let Qset=new Set(Q),mandatory=new Set(),loads=Array.from({length:o.n},()=>new Map()),trans=[],next=o.n,tuples=[0,0,0,0],profiles=0;
 for(let j=0;j<o.C.length;j++){
   if(Qset.has(j))continue;
   if(o.N.includes(j)){mandatory.add(j);continue}
   let by=new Map(),safe=false;
   for(let [v,s] of o.C[j]){
     let q=own[v];
     if(q<0){if(o.d[v]===s){safe=true;break}continue}
     let a=by.has(q)?by.get(q):o.P[q].slice();
     a=a.filter(g=>(o.d[v]^(g===v?1:0))!==s);if(!a.length){safe=true;break}by.set(q,a)
   }
   if(safe)continue;
   let keys=[...by.keys()],L=keys.map(q=>by.get(q)),k=keys.length;tuples[k]++;if(k<2){mandatory.add(j);continue}
   let forbidden=[];
   function rec(i,a){if(i===L.length){forbidden.push(a.slice());return}for(let v of L[i]){a.push(v);rec(i+1,a);a.pop()}}rec(0,[]);
   let trip=[],dummy=[];
   for(let a of forbidden){
     if(k===3)trip.push(a);
     else {let g=[next++,next++,next++];dummy.push(g);for(let v of g)trip.push(a.concat(v))}
   }
   for(let L of trip){assert(L.length===3&&new Set(L).size===3,"translated proper");for(let v of L)if(v<o.n)loads[v].set(j,(loads[v].get(j)||0)+1)}
   // Local complete original-guard profile test, with first guard for every dummy group.
   let dummySel=new Set(dummy.map(g=>g[0]));
   function test(i,a){if(i===keys.length){
       let F=new Set(a),orig=o.C[j].every(([v,s])=>(o.d[v]^(F.has(v)?1:0))!==s);
       let bad=trip.some(L=>L.every(v=>F.has(v)||dummySel.has(v)));
       assert(orig===bad,"local translation equivalence");profiles++;return
     }for(let v of o.P[keys[i]]){a.push(v);test(i+1,a);a.pop()}}
   test(0,[]);trans.push({j,trip,dummy,k});
 }
 let H=[],maxLoad=0,modeLists=0,maxScope=0;
 for(let j of mandatory)H.push([j]);
 for(let v=0;v<o.n;v++)if(own[v]>=0){
   let A=[...loads[v].entries()];assert(A.length<=15,"mode scope");modeLists++;maxScope=Math.max(maxScope,A.length);
   maxLoad=Math.max(maxLoad,A.reduce((s,a)=>s+a[1],0));
   // Enumerate overload witnesses of size at most 5, stop at first crossing.
   function dfs(i,L,sum){if(sum>4){if(L.every(a=>sum-a[1]<=4))H.push(L.map(a=>a[0]));return}if(L.length===5)return;for(let k=i;k<A.length;k++){L.push(A[k]);dfs(k+1,L,sum+A[k][1]);L.pop()}}
   dfs(0,[],0)
 }
 return {own,Q,Qset,mandatory,loads,H,trans,tuples,profiles,maxLoad,modeLists,maxScope,next}
}
function valid(a,pay){if([...a.mandatory].some(j=>!pay.has(j)))return false;
 for(let L of a.loads){let s=0;for(let [j,w] of L)if(!pay.has(j))s+=w;if(s>4)return false}return true}
function hit(a,o){let best=Infinity,p=null,sel=new Set(),nodes=0;
 function rec(){nodes++;if(sel.size>=best)return;let L=a.H.find(L=>!L.some(j=>sel.has(j)));if(!L){best=sel.size;p=new Set(sel);return}for(let j of L){sel.add(j);rec();sel.delete(j)}}
 rec();assert(p&&valid(a,p),"hit valid");return {best,p,nodes}
}
function exhaustivePay(a){let U=[...new Set(a.H.flat())],nodes=0,best=Infinity;if(U.length>18)return null;
 for(let s=0;s<(1<<U.length);s++){let pay=new Set(U.filter((x,i)=>s>>>i&1));let v=valid(a,pay),w=a.H.every(L=>L.some(j=>pay.has(j)));assert(v===w,"overload exact exhaustive");nodes++;if(v)best=Math.min(best,pay.size)}
 return {best,nodes}
}
function guard(o,a,pay){
 assert(valid(a,pay),"guard cap");let F=new Set(),nodes=0,ret=o.C.map((_,j)=>j).filter(j=>!pay.has(j));
 // Direct independent DFS on fixed controls only, not literature algorithm implementation.
 function dfs(i){nodes++;if(i===a.Q.length){return ret.every(j=>o.C[j].some(([v,s])=>(o.d[v]^(F.has(v)?1:0))===s))}
  for(let v of o.P[a.Q[i]]){F.add(v);if(dfs(i+1))return true;F.delete(v)}return false}
 assert(dfs(0),"guard feasible fixed");
 let selected=new Set(F),positive=0,loads=Array(a.next).fill(0),dummy=0;
 for(let t of a.trans)if(!pay.has(t.j)){
   for(let g of t.dummy){selected.add(g[0]);dummy++}
   for(let L of t.trip){assert(!L.every(v=>selected.has(v)),"translated clause");for(let v of L)loads[v]++;positive++}
 }
 assert(loads.every(x=>x<=4),"all translated loads");
 let bad=o.C.map((c,j)=>c.every(([v,b])=>(o.d[v]^(F.has(v)?1:0))!==b)?j:-1).filter(j=>j>=0);
 assert(bad.every(j=>pay.has(j)),"original source output");return {U:bad.length,nodes,positive,dummy,checks:o.C.length,maxPositive:Math.max(...loads)}
}
function greedyQ(o){let used=new Set();for(let I of o.I)if(I.length===2&&!used.has(I[0])&&!used.has(I[1])){used.add(I[0]);used.add(I[1])}return o.N.filter(j=>!used.has(j))}
function oldCost(o,Q){
 let own=owners(o,Q);if(!own)return Infinity;
 let z=new Set(Q),cost=o.N.length-Q.length;
 for(let j=0;j<o.C.length;j++)if(o.P[j].length&&o.M[j].length){let a=o.M[j].map(v=>own[v]);if(!(a.some(i=>i<0)||(a.length===2&&a[0]===a[1])))cost++}
 return cost
}
function joint(o){
 let B=Infinity,Qstar=null,Pstar=null,old=Infinity,Qchecks=0,payChecks=0,hitNodes=0;
 assert(o.N.length<=16,"joint finite scope");
 for(let s=0;s<(1<<o.N.length);s++){let Q=o.N.filter((j,i)=>s>>>i&1);if(!owners(o,Q))continue;
   Qchecks++;let a=acquire(o,Q),p=hit(a,o),ex=exhaustivePay(a);if(ex){assert(ex.best===p.best,"pay optimum");payChecks+=ex.nodes}
   hitNodes+=p.nodes;old=Math.min(old,oldCost(o,Q));
   if(p.best<B){B=p.best;Qstar=Q;Pstar=p.p}
 }
 let Q0=greedyQ(o),a=acquire(o,Q0),p=hit(a,o);assert(o.N.length-Q0.length<=2*B,"cover approx");
 let A=Q0.filter(j=>!Qstar.includes(j)),D=Qstar.filter(j=>!Q0.includes(j)),pay=new Set([...o.N.filter(j=>!Q0.includes(j)),...[...Pstar].filter(j=>!Q0.includes(j))]);
 assert(A.length<=B&&D.length<=2*B,"difference");
 for(let j of A)for(let v of o.P[j])for(let c of o.inc[v])if(c!==j&&!Q0.includes(c))pay.add(c);
 for(let j of D)for(let v of o.P[j])for(let c of o.inc[v])if(c!==j&&o.P[c].includes(v)&&!Q0.includes(c))pay.add(c);
 assert(pay.size<=21*B&&valid(a,pay)&&p.best<=pay.size,"joint witness load");
 return{B,old,Qchecks,payChecks,hitNodes,Q0:Q0.length,Qstar:Qstar.length,added:A.length,dropped:D.length,constructed:pay.size,fixedOpt:p.best,...guard(o,a,p.p)}
}
function ring(b,mode){
 let n=6*b,C=[];for(let i=0;i<n;i++)C.push([[i,1],[(i+1)%n,0],[(i+2)%n,0]]);
 for(let k=0;k<n;k+=6)C.push([[k,1],[k+1,1],[k+2,1]],[[k+3,1],[k,0],[k+4,0]],[[k+4,1],[k+1,0],[k+5,0]],[[k+5,1],[k+2,0],[k+3,0]]);
 if(mode==="overlap")for(let k=0;k<n;k+=6){C[k+1][1][1]=C[k+1][2][1]=1;C[k+2][0][1]=C[k+3][0][1]=0}
 if(mode==="binary"){assert(b%2===0);for(let k=0;k<b;k+=2){let a=6*k,d=6*(k+1),t=C[a][2];C[a][2]=C[d][2];C[d][2]=t}}
 if(mode==="ternary"){assert(b%3===0);for(let k=0;k<b;k+=3)for(let i=0;i<3;i++){C[6*(k+i)][1]=[6*(k+(i+1)%3)+1,0];C[6*(k+i)][2]=[6*(k+(i+2)%3)+2,0]}}
 return C
}
function mono(g,flip){let C=[];for(let i=0;i<g;i++)C.push([0,1,2].map(a=>[3*i+a,0]));for(let t=0;t<4;t++)for(let i=0;i<g;i++)C.push([[3*i,1],[3*((i+t)%g)+1,1],[3*((i+2*t)%g)+2,1]]);if(flip){C[2*g][0][1]=0;C[4*g-1][0][1]=0}return C}
let fixed=[];
for(let [mode,sizes] of [["binary",[2,4,8,32]],["ternary",[3,6,9,30]],["overlap",[1,2,3,8]]])for(let b of sizes){
 let o=orient(6*b,ring(b,mode)),Q=o.N.filter(j=>j>=6*b),a=acquire(o,Q),p=hit(a,o),g=guard(o,a,p.p),expected=mode==="overlap"?b:0;
 assert(p.best===expected,"fixed extended");let j=o.N.length<=9?joint(o):null;
 if(j&&mode==="binary")assert(j.B===0&&j.old===b/2,"strict binary");
 if(j&&mode==="ternary")assert(j.B===0&&j.old===2*b/3,"strict ternary");
 fixed.push({mode,b,n:o.n,m:o.C.length,Q:Q.length,oldFixed:oldCost(o,Q),extended:p.best,tuples:a.tuples,profiles:a.profiles,maxLoad:a.maxLoad,H:a.H.length,...g,joint:j})
}
let cap=[];
for(let g of [5,8,16]){let o=orient(3*g,mono(g,true)),a=acquire(o,o.N),p=hit(a,o);assert(p.best===1&&a.maxLoad>4,"overload strict");let ex=exhaustivePay(a);if(ex)assert(ex.best===p.best,"capacity exact");cap.push({g,maxLoad:a.maxLoad,H:a.H.length,certificate:p.best,ex,...guard(o,a,p.p)})}
let random=[];
for(let k=0;k<80;k++){let b=k<64?1:2,C=ring(b,"base"),seen=new Set();C=C.map(c=>{let z,key;do{z=c.map(([v])=>[v,rng()&1]);key=z.map(a=>a.join(":")).sort().join(",")}while(seen.has(key));seen.add(key);return z});let o=orient(6*b,C),J=joint(o);random.push(J)}
return {fixed,cap,random:{count:random.length,Qchecks:random.reduce((s,a)=>s+a.Qchecks,0),payChecks:random.reduce((s,a)=>s+a.payChecks,0),hitNodes:random.reduce((s,a)=>s+a.hitNodes,0),added:random.reduce((s,a)=>s+a.added,0),dropped:random.reduce((s,a)=>s+a.dropped,0),Bsum:random.reduce((s,a)=>s+a.B,0),constructed:random.reduce((s,a)=>s+a.constructed,0),fixedOpt:random.reduce((s,a)=>s+a.fixedOpt,0),checks:random.reduce((s,a)=>s+a.checks,0),maxU:Math.max(...random.map(a=>a.U))}};

})();
console.log(JSON.stringify(r,null,2));
