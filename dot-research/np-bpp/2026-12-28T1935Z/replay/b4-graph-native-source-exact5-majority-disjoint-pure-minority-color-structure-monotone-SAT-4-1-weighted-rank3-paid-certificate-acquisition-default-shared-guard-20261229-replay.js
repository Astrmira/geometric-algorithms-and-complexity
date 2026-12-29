// Standalone fixed source certificate replay; Node.js, no dependencies.
const r=(()=>{

"use strict";const assert=(b,m="assert")=>{if(!b)throw Error(m)};
let seed=0x4b5ca129;function rng(){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return seed>>>0}
function orient(n,C){
 let deg=Array(n).fill(0),ones=Array(n).fill(0),keys=new Set();
 for(let c of C){assert(c.length===3&&new Set(c.map(a=>a[0])).size===3,"proper");let k=c.map(a=>a.join(":")).sort().join(",");assert(!keys.has(k),"duplicates");keys.add(k);for(let [v,b] of c){deg[v]++;ones[v]+=b}}
 assert(C.length*3===5*n&&deg.every(a=>a===5),"exact5");let d=ones.map(a=>a>=3?1:0);
 let P=C.map(c=>c.filter(([v,b])=>b!==d[v]).map(a=>a[0])),M=C.map(c=>c.filter(([v,b])=>b===d[v]).map(a=>a[0]));
 let N=[],Mix=[],Pos=[],I=Array.from({length:n},()=>[]);
 for(let j=0;j<C.length;j++){if(!M[j].length){for(let v of P[j])I[v].push(N.length);N.push(j)}else if(!P[j].length)Pos.push(j);else Mix.push(j)}
 assert(I.every(a=>a.length<=2),"minority cap");
 return {n,C,d,P,M,N,Mix,Pos,I}
}
function formula(o){
 let {N,Mix,I,M}=o,H=[],conf=0,types=[0,0,0,0];
 function add(v){v=[...new Set(v)].sort((a,b)=>a-b);assert(v.length>=1&&v.length<=3,"bounded hit");H.push(v)}
 for(let a of I)if(a.length===2){add(a);conf++}
 let start=H.length,per=[];
 for(let i=0;i<Mix.length;i++){
   let C=Mix[i],J=M[C],y=N.length+i,k=H.length;
   if(J.length===1){types[0]++;for(let D of I[J[0]])add([D,y])}
   else {
     let a=I[J[0]],b=I[J[1]],c=a.filter(x=>b.includes(x));assert(J.length===2,"mixed");
     if(!c.length){types[1]++;for(let D of a)for(let E of b)add([D,E,y])}
     else if(c.length===1){types[2]++;let A=a.find(x=>x!==c[0]),B=b.find(x=>x!==c[0]);if(A!==undefined&&B!==undefined){assert(A!==B,"unique common");add([A,B,y])}}
     else {assert(c.length===2,"2 common");types[3]++}
   }
   per.push([k,H.length])
 }
 return {H,conf,start,per,types}
}
function assess(o,f,z,check=true){
 let {N,Mix,I,M,P}=o;
 if(I.some(a=>a.length===2&&a.every(j=>!z[j])))return null;
 let owner=Array(o.n).fill(-1),Q=[];
 for(let i=0;i<N.length;i++)if(!z[i]){Q.push(i);for(let v of P[N[i]]){assert(owner[v]===-1,"disjoint");owner[v]=i}}
 let y=Mix.map(C=>{let a=M[C].map(v=>owner[v]);return a.some(x=>x<0)||(a.length===2&&a[0]===a[1])?0:1});
 let a=z.concat(y);if(check){assert(f.H.every(L=>L.some(j=>a[j])),"certificate CNF");
   for(let i=0;i<Mix.length;i++){let q=N.length+i,[l,r]=f.per[i];let aa=a.slice();aa[q]=0;assert(f.H.slice(l,r).every(L=>L.some(j=>aa[j]))===(y[i]===0),"safe iff CNF")}
 }
 return {Q,owner,y,a,pay:a.reduce((s,b)=>s+b,0)}
}
function solveGuard(o,s){
 let {n,C,d,N,P,M,Pos}=o,F=Array(n).fill(0),nodes=0;
 // Exhaustive DFS only for fixed finite controls; literature backend not implemented.
 const bad=()=>Pos.some(j=>M[j].every(v=>F[v]));
 function dfs(i){nodes++;if(bad())return false;if(i===s.Q.length)return true;let L=P[N[s.Q[i]]];for(let v of L){F[v]=1;if(dfs(i+1))return true;F[v]=0}return false}
 assert(dfs(0),"guard DFS fixed control");
 let x=F.map((b,i)=>b^d[i]),viol=[];
 for(let j=0;j<C.length;j++)if(C[j].every(([v,b])=>x[v]!==b))viol.push(j);
 let paid=new Set();for(let i=0;i<N.length;i++)if(s.a[i])paid.add(N[i]);for(let i=0;i<o.Mix.length;i++)if(s.y[i])paid.add(o.Mix[i]);
 assert(viol.every(j=>paid.has(j))&&viol.length<=s.pay,"actual source");
 return {U:viol.length,nodes,checks:C.length}
}
function exactZ(o,f,weighted){
 let w=weighted?Array.from({length:o.N.length+o.Mix.length},(_,i)=>1+i%5):Array(o.N.length+o.Mix.length).fill(1);
 let best=Infinity,s=null,checked=0;
 for(let b=0;b<(1<<o.N.length);b++){
   let z=Array.from({length:o.N.length},(_,i)=>b>>>i&1),a=assess(o,f,z);if(!a)continue;checked++;
   let cost=a.a.reduce((x,v,i)=>x+v*w[i],0);if(cost<best){best=cost;s=a}
 }
 let opt=Infinity,visited=0,sel=Array(w.length).fill(0);
 function hit(cost){visited++;if(cost>=opt)return;let L=f.H.find(L=>!L.some(i=>sel[i]));if(!L){opt=cost;return}for(let i of L){sel[i]=1;hit(cost+w[i]);sel[i]=0}}
 hit(0);assert(opt===best,"hitting optimum");
 let out=solveGuard(o,s);
 return {best,checked,visited,pay:s.pay,...out}
}
function ring(b,modify=false){
 let n=6*b,C=[];
 for(let i=0;i<n;i++)C.push([[i,1],[(i+1)%n,0],[(i+2)%n,0]]);
 for(let k=0;k<n;k+=6)C.push([[k,1],[k+1,1],[k+2,1]],[[k+3,1],[k,0],[k+4,0]],[[k+4,1],[k+1,0],[k+5,0]],[[k+5,1],[k+2,0],[k+3,0]]);
 if(modify)for(let k=0;k<n;k+=6){C[k+1][1][1]=C[k+1][2][1]=1;C[k+2][0][1]=C[k+3][0][1]=0}
 return C
}
function monotone(g,random){
 let n=3*g,C=[];for(let i=0;i<g;i++)C.push([0,1,2].map(a=>[3*i+a,0]));
 let keys=new Set();
 for(let t=0;t<4;t++){
   let L;
   if(!random){L=Array.from({length:g},(_,i)=>[3*i,3*((i+t)%g)+1,3*((i+2*t)%g)+2])}
   else {
     let k;do{let p=Array.from({length:n},(_,i)=>i);for(let i=n-1;i>0;i--){let j=rng()%(i+1);[p[i],p[j]]=[p[j],p[i]]}L=Array.from({length:g},(_,i)=>p.slice(3*i,3*i+3));k=L.map(a=>a.slice().sort((a,b)=>a-b).join(","))}while(k.some(x=>keys.has(x)))
   }
   for(let a of L){keys.add(a.slice().sort((a,b)=>a-b).join(","));C.push(a.map(v=>[v,1]))}
 }
 return C
}
let fixed=[],rand=[],mono=[];
for(let b of [1,2,3,8,32])for(let mod of [false,true]){
 let o=orient(6*b,ring(b,mod)),f=formula(o);
 // A rows occur after ring clauses; keep A, drop the added C1's if present.
 let z=o.N.map(j=>j<6*b?1:0),s=assess(o,f,z);assert(s&&s.pay===(mod?b:0),"ring bound");
 // disjoint conflict per block implies certificate optimum b, 0 if no conflicts.
 let g=solveGuard(o,s),ex=b<=3?exactZ(o,f,false):null;assert(!ex||ex.best===s.pay,"ring exhaustive");
 let alternateU=null;if(mod){let x=Array(o.n).fill(0);for(let k=0;k<o.n;k+=6)x[k+1]=1;alternateU=o.C.filter(c=>c.every(([v,b])=>x[v]!==b)).length;assert(alternateU===0,"strict exact alternative")}
 fixed.push({b,modify:mod,alternateU,n:o.n,m:o.C.length,pureMinor:o.N.length,pureMajor:o.Pos.length,mixed:o.Mix.length,types:f.types,constraints:f.H.length,certificate:s.pay,baselinePay:o.Mix.length+(mod?b:0),...g,exact:ex})
}
for(let k=0;k<80;k++){
 let b=k<64?1:2,C=ring(b,false),used=new Set();
 C=C.map(c=>{let z,key;do{z=c.map(([v])=>[v,rng()&1]);key=z.map(a=>a.join(":")).sort().join(",")}while(used.has(key));used.add(key);return z});
 let o=orient(6*b,C),f=formula(o),u=exactZ(o,f,false),w=exactZ(o,f,true);
 rand.push({n:o.n,pureMinor:o.N.length,mix:o.Mix.length,types:f.types,unit:u,weighted:w})
}
for(let g of [5,8,16]){let o=orient(3*g,monotone(g,false)),f=formula(o),s=assess(o,f,Array(o.N.length).fill(0));assert(s&&s.pay===0,"mono pure");mono.push({g,random:false,...solveGuard(o,s)})}
for(let i=0;i<48;i++){let g=[4,6,8][i%3],o=orient(3*g,monotone(g,true)),f=formula(o),s=assess(o,f,Array(o.N.length).fill(0));assert(s&&s.pay===0,"mono random");mono.push({g,random:true,...solveGuard(o,s)})}
let sets=[[]];for(let i=0;i<4;i++){sets.push([i]);for(let j=i+1;j<4;j++)sets.push([i,j])}
let abstractSafety=0,abstractTypes=[0,0,0];for(let a of sets)for(let b of sets)for(let m=0;m<16;m++){
 let z=Array.from({length:4},(_,i)=>m>>>i&1);if([a,b].some(L=>L.length===2&&L.every(i=>!z[i])))continue;
 let A=a.find(i=>!z[i]),B=b.find(i=>!z[i]),safe=A===undefined||B===undefined||A===B,c=a.filter(i=>b.includes(i));let rhs;
 if(!c.length)rhs=a.every(i=>b.every(j=>z[i]||z[j]));
 else if(c.length===1){let u=a.find(i=>i!==c[0]),v=b.find(i=>i!==c[0]);rhs=u===undefined||v===undefined||!!z[u]||!!z[v]}
 else rhs=true;
 assert(!!rhs===safe,"abstract exhaustive safety");abstractSafety++;abstractTypes[c.length]++
}
return {abstractSafety,abstractTypes,fixed,random:{count:rand.length,types:[0,1,2,3].map(i=>rand.reduce((s,a)=>s+a.types[i],0)),unitStates:rand.reduce((s,a)=>s+a.unit.checked,0),weightedStates:rand.reduce((s,a)=>s+a.weighted.checked,0),unitBranch:rand.reduce((s,a)=>s+a.unit.visited,0),weightedBranch:rand.reduce((s,a)=>s+a.weighted.visited,0),maxU:Math.max(...rand.map(a=>Math.max(a.unit.U,a.weighted.U))),rowChecks:rand.reduce((s,a)=>s+a.unit.checks+a.weighted.checks,0),zeroPay:rand.filter(a=>a.unit.best===0).length},monotone:{count:mono.length,nodes:mono.reduce((s,a)=>s+a.nodes,0),maxNodes:Math.max(...mono.map(a=>a.nodes)),rowChecks:mono.reduce((s,a)=>s+a.checks,0),allU0:mono.every(a=>a.U===0)},mono};

})();
console.log(JSON.stringify(r,null,2));
