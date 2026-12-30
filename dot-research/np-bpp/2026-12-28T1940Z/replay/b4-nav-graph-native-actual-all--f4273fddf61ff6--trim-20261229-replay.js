// Standalone exact native cluster and selector replay.
const r=(()=>{

"use strict";const assert=(b,m="assert")=>{if(!b)throw Error(m)};const pc=x=>{let n=0;for(;x;x&=x-1)n++;return n};
let seed=0xb4c32529;function rng(){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return seed>>>0}
function cubic(R){
 let n=R.length,deg=Array(n).fill(0),keys=new Set();for(let r of R){if(r.length!==3||new Set(r).size!==3)return false;let k=r.slice().sort((a,b)=>a-b).join(",");if(keys.has(k))return false;keys.add(k);for(let v of r){if(v<0||v>=n)return false;deg[v]++}}
 if(deg.some(d=>d!==3))return false;let seen=new Set([0]);for(let i=0;i<n;i++)for(let r of R)if(r.some(v=>seen.has(v)))for(let v of r)seen.add(v);return seen.size===n
}
function analyze(R,selFull){
 assert(cubic(R),"proper connected cubic");let n=R.length,rows=R.map(r=>r.reduce((s,v)=>s|(1<<v),0)),V=Array(n).fill(0);
 for(let i=0;i<n;i++)for(let v of R[i])V[v]|=1<<i;assert(V.every(a=>pc(a)===3),"degree");
 const E=S=>rows.reduce((s,r)=>s+Math.abs(pc(S&r)-1),0),D=S=>rows.filter(r=>pc(S&r)%2===0).length;
 const privateCount=(S,v)=>{let u=0;for(let i=0;i<n;i++)if((V[v]>>>i&1)&&pc(rows[i]&S)===1)u++;return u};
 const stable=S=>{for(let v=0;v<n;v++)if((S>>>v&1)&&privateCount(S,v)<2)return false;return true};
 let cand=[],keys=new Set(),type=[0,0,0];
 function add(S,shared){
   let used=0,k=pc(S),ok=true;for(let v=0;v<n;v++)if(S>>>v&1){let W=V[v];if(shared>=0){assert(W>>>shared&1,"shared");W&=~(1<<shared)}if(used&W)ok=false;used|=W}
   if(!ok)return;if(shared>=0)used|=1<<shared;
   assert(!keys.has(S),"unique cluster");keys.add(S);assert(pc(used)===2*k+1,"cluster size");let b=2*pc(used)-3*k;assert(b===k+2,"benefit");
   cand.push({S,R:used,b,k});type[k-1]++
 }
 for(let v=0;v<n;v++)add(1<<v,-1);
 for(let i=0;i<n;i++){let L=R[i];for(let a=0;a<3;a++)for(let b=a+1;b<3;b++)add((1<<L[a])|(1<<L[b]),i);add(rows[i],i)}
 assert(cand.length<=5*n,"candidate bound");
 let maxDeg=0;for(let a of cand){let d=cand.filter(b=>b!==a&&(a.R&b.R)).length;maxDeg=Math.max(maxDeg,d)}assert(maxDeg<=203,"conflict degree");
 let all=Array(2*n+1).fill(0n),st=Array(2*n+1).fill(0n),gas=Array(2*n+1).fill(0n),fiber=new Int32Array(1<<n),removed=0,trims=0,minE=Infinity,minSt=Infinity,minD=Infinity,maxE=0,terminal=0;
 for(let S=0;S<(1<<n);S++){
   let e=E(S);all[e]++;minE=Math.min(minE,e);maxE=Math.max(maxE,e);
   if(stable(S)){st[e]++;minSt=Math.min(minSt,e);terminal++}
   if(pc(S)<=n/3)minD=Math.min(minD,D(S));
   let A=S,old=e;while(true){let v=-1;for(let i=0;i<n;i++)if((A>>>i&1)&&privateCount(A,i)<=1){v=i;break}if(v<0)break;
     let u=privateCount(A,v);A&=~(1<<v);let now=E(A);assert(now===old-3+2*u&&now<old,"prune identity");old=now;removed++
   }
   assert(stable(A)&&E(A)<=e,"terminal");fiber[A]++;
   let T=S,p=e;while(pc(T)>n/3){let rr=rows.find(r=>pc(r&T)>=2);assert(rr!==undefined,"overfull");let v=0;while(!((rr&T)>>>v&1))v++;T&=~(1<<v);let z=E(T);assert(z<=p+1,"trim step");p=z;trims++}
   assert(pc(T)<=n/3&&3*D(T)<=4*e,"legal trim bound")
 }
 assert(minSt===minE,"minimum");let fam=0,seen=new Set();
 function rec(free,S,b){
   if(!free){assert(!seen.has(S)&&stable(S)&&E(S)===n-b,"gas config");seen.add(S);gas[n-b]++;fam++;return}
   let i=0;while(!(free>>>i&1))i++;
   rec(free&~(1<<i),S,b);
   for(let a of cand)if((a.R>>>i&1)&&(a.R&free)===a.R){assert(!(S&a.S),"disjoint labels");rec(free&~a.R,S|a.S,b+a.b)}
 }
 rec((1<<n)-1,0,0);assert(fam===terminal&&gas.every((a,i)=>a===st[i]),"exact gas histogram");
 let num=(h,q)=>h.reduce((s,a,i)=>s+a*q**BigInt(2*n-i),0n),qs=[1n,2n,3n,17n],parts=qs.map(q=>{let a=num(all,q),b=num(gas,q);assert(b<=a&&a<=2n**BigInt(n)*b,"partition");return {q:String(q),all:String(a),cluster:String(b)}});
 let selector=null;
 if(selFull){
   let H=Array(2*n+1).fill(0n),counts=Array(n).fill(0),minM=Infinity,L=0;
   function dfs(i){
     if(i===n){let m=counts.reduce((s,c)=>s+Math.min(c,3-c),0),S=counts.reduce((s,c,v)=>s+(c>=2?(1<<v):0),0);assert(E(S)<=m,"row majority");H[m]++;minM=Math.min(minM,m);L++;return}
     for(let v of R[i]){counts[v]++;dfs(i+1);counts[v]--}
   }
   dfs(0);assert(minM===minE,"joint min");selector={checked:L,minM,parts:qs.map(q=>{let a=num(all,q),b=num(H,q);assert(a<=2n**BigInt(n)*b&&b<=3n**BigInt(n)*a,"selector compare");return {q:String(q),mixed:String(b)}})}
 }
 let pairs=new Set(),lin=true;for(let r of R)for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){let k=[r[i],r[j]].sort((a,b)=>a-b).join(",");if(pairs.has(k))lin=false;pairs.add(k)}
 if(lin)assert(cand.length===5*n,"all candidates");
 return {n,linear:lin,type,candidates:cand.length,maxDeg,assignments:1<<n,removed,trims,minE,minD,maxE,terminal,maxFiber:fiber.reduce((a,b)=>Math.max(a,b),0),families:fam,parts,selector}
}
function cyclic(n,a,b){return Array.from({length:n},(_,i)=>[i,(i+a)%n,(i+b)%n])}
function latin(){let R=[];for(let a=0;a<3;a++)R.push([0,1,2].map(b=>3*a+b));for(let b=0;b<3;b++)R.push([0,1,2].map(a=>3*a+b));for(let c=0;c<3;c++)R.push([0,1,2].map(a=>3*a+(c-a+3)%3));return R}
function random(n){let R;do{let p=[];for(let h=0;h<3;h++){let a=Array.from({length:n},(_,i)=>i);for(let i=n-1;i>0;i--){let j=rng()%(i+1);[a[i],a[j]]=[a[j],a[i]]}p.push(a)}R=Array.from({length:n},(_,i)=>p.map(a=>a[i]))}while(!cubic(R));return R}
let fixed=[["cyclic6",cyclic(6,1,3),true],["cyclic9",cyclic(9,1,3),true],["cyclic12",cyclic(12,1,4),true],["cyclic15",cyclic(15,1,4),false],["latin9",latin(),true]].map(([name,R,b])=>({name,...analyze(R,b)}));
let randomResults=[];for(let [n,k] of [[6,24],[9,24],[12,8]])for(let i=0;i<k;i++)randomResults.push({i,...analyze(random(n),n<=9)});
let A=fixed.concat(randomResults),sum=k=>A.reduce((s,a)=>s+(a[k]||0),0);
return {fixed,randomSummary:{count:randomResults.length,minE:randomResults.map(a=>a.minE),linear:randomResults.filter(a=>a.linear).length,types:[0,1,2].map(i=>randomResults.reduce((s,a)=>s+a.type[i],0))},totals:{count:A.length,assignments:sum("assignments"),terminal:sum("terminal"),families:sum("families"),removed:sum("removed"),trims:sum("trims"),selectors:A.reduce((s,a)=>s+(a.selector?.checked||0),0),maxDegree:Math.max(...A.map(a=>a.maxDeg)),yes:A.filter(a=>a.minE===0).length,no:A.filter(a=>a.minE>0).length},randomResults};

})();
const result={fixed:r.fixed,totals:r.totals,randomSummary:r.randomSummary};
console.log(JSON.stringify(result,null,2));
