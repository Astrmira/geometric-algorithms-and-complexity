
"use strict";
function canonicalSide(mask,n){let all=(1<<n)-1,rot=x=>((x<<1)|(x>>(n-1)))&all,rev=x=>{let q=0;for(let i=0;i<n;i++)if(x>>i&1)q|=1<<(n-1-i);return q};let best=mask;for(let k=0;k<2;k++){let q=k?mask^all:mask;for(let i=0;i<n;i++){best=Math.min(best,q,rev(q));q=rot(q);}}return best;}
function solve(n,side,limit=1000000){
 const edge=i=>[i,(i+1)%n],key=(a,b)=>Math.min(a,b)*2*n+Math.max(a,b);
 const allowed=(s,i,b)=>b===0||(side>>i&1)===s;
 let vars=0,F=[new Map(),new Map()],clauses=[],FV=[];
 for(let s=0;s<2;s++)for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let a of [0,1])for(let b of [0,1])if(allowed(s,i,a)&&allowed(s,j,b)){let x=++vars;F[s].set(key(2*i+a,2*j+b),x);FV.push({x,s,i,j,a,b});}
 let f=(s,a,b)=>{if((a>>1)===(b>>1))return 0;return F[s].get(key(a,b))??0;};
 function C(L){L=[...new Set(L.filter(x=>x!==0))];if(L.some(x=>L.includes(-x)))return;clauses.push(L);}
 for(let s=0;s<2;s++){
   // Side-local incompatibility cannot rule out both signs of a distinct variable
   // against one feasible sign; it is closed under concatenation across literal complements.
   for(let i=0;i<n;i++)for(let a of [0,1])for(let j=0;j<n;j++)if(i!==j){
     let x=2*i+a,u=f(s,x,2*j),v=f(s,x,2*j+1);if(u&&v)C([-u,-v]);
     for(let b of [0,1]){let y=2*j+b,p=f(s,x,y);if(!p)continue;for(let k=0;k<n;k++)if(k!==i&&k!==j)for(let c of [0,1]){let z=2*k+c,q=f(s,y^1,z);if(q)C([-p,-q,f(s,x,z)]);}}
   }
   for(let i=0;i<n;i++){let [a,b]=edge(i),q=f(s,2*a+1,2*b+1);if(q)C([-q]);}
   // Alternating actual boundary routes on this disk side must cross.
   for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)for(let c=b+1;c<n;c++)for(let d=c+1;d<n;d++)for(let x of [0,1])for(let y of [0,1])for(let z of [0,1])for(let w of [0,1]){
     let A=2*a+x,B=2*b+y,C0=2*c+z,D=2*d+w,p=f(s,A,C0),q=f(s,B,D);if(!p||!q)continue;
     for(let u of [f(s,A,B),f(s,C0,D)])for(let v of [f(s,A,D),f(s,B,C0)])C([-p,-q,u,v]);
   }
 }
 let opt=Array.from({length:n},()=>[]),bad=0,other=0;
 function pairVars(mask){let A=[];for(let s=0;s<2;s++)for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let v=f(s,2*i+(mask>>i&1),2*j+(mask>>j&1));if(v)A.push(v);}return A;}
 for(let x=0;x<1<<n;x++){let Q=[];for(let i=0;i<n;i++)if((x>>i&1)&&(x>>((i+1)%n)&1))Q.push(i);let P=pairVars(x);
   if(Q.length>=2){C(P);bad++;}else if(Q.length===1){let u=++vars;opt[Q[0]].push([u,x]);for(let p of P)C([-u,-p]);}else other++;
 }
 for(let L of opt)C(L.map(a=>a[0]));
 let nodes=0,model=null,inconclusive=false,types=FV.length,occ=Array.from({length:vars+1},()=>[]);for(let i=0;i<clauses.length;i++)for(let q of clauses[i])occ[Math.abs(q)].push(i);
 function rec(A){
  if(model||inconclusive)return;if(++nodes>limit){inconclusive=true;return;}
  while(true){let change=false;for(let L of clauses){let sat=false,un=0,last=0;for(let q of L){let x=A[Math.abs(q)];if(x===(q>0?1:-1)){sat=true;break;}if(!x){un++;last=q;}}if(sat)continue;if(!un)return;if(un===1){A[Math.abs(last)]=last>0?1:-1;change=true;}}if(!change)break;}
  let score=Array(vars+1).fill(0),all=true;
  for(let L of clauses){if(L.some(q=>A[Math.abs(q)]===(q>0?1:-1)))continue;all=false;let cnt=L.filter(q=>!A[Math.abs(q)]).length;for(let q of L)if(!A[Math.abs(q)])score[Math.abs(q)]+=1/cnt;}
  if(all){model={forbidden:FV.filter(q=>A[q.x]===1),witnesses:opt.map(L=>L.find(([v,x])=>A[v]===1)?.[1])};return;}
  let v=1;for(let i=2;i<=vars;i++)if(score[i]>score[v])v=i;if(!score[v])throw Error("no var");for(let d of (v<=types?[1,-1]:[1,-1])){let B=A.slice();B[v]=d;rec(B);}
 }
 rec(Array(vars+1).fill(0));
 return {n,side,vars,types,clauses:clauses.length,bad,opt:opt.map(L=>L.length),nodes,model,inconclusive};
}
let results=[];for(let n of [4,6,7]){let out=[];for(let x=0;x<1<<n;x++)if(canonicalSide(x,n)===x)out.push(solve(n,x));results.push({n,out});}
if(results.some(q=>q.out.some(a=>a.inconclusive)))throw Error("incomplete local side-mask search");
if(results[2].out.some(a=>a.model))throw Error("C7 side relation survived");
for(let q of results.slice(0,2))if(!q.out.some(a=>a.model))throw Error("even-cycle positive control failed");
console.log(JSON.stringify(results,null,2));
