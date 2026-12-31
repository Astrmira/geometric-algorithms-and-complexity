"use strict";
const ok=(x,m)=>{if(!x)throw Error(m)},abs=x=>x<0n?-x:x,dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n),norm=a=>dot(a,a),dif=(a,b)=>a.map((x,i)=>x-b[i]);
const d3=A=>A[0][0]*(A[1][1]*A[2][2]-A[1][2]*A[2][1])-A[0][1]*(A[1][0]*A[2][2]-A[1][2]*A[2][0])+A[0][2]*(A[1][0]*A[2][1]-A[1][1]*A[2][0]);
function det(A){if(A.length===1)return A[0][0];if(A.length===3)return d3(A);let s=0n;for(let i=0;i<A.length;i++){let B=A.slice(1).map(r=>r.filter((x,j)=>j!==i));s+=(i%2?-1n:1n)*A[0][i]*det(B)}return s}
function combos(n,k,cb,a=[]){if(!k){cb(a);return}for(let i=a.length?a[a.length-1]+1:0;i<=n-k;i++)combos(n,k-1,cb,[...a,i])}
function sphere(P,ids){let o=P[ids[0]],M=ids.slice(1).map(i=>dif(P[i],o).map(x=>2n*x)),b=ids.slice(1).map(i=>norm(P[i])-norm(o)),D=d3(M);if(D===0n)return null;
 let v=[0,1,2].map(j=>d3(M.map((r,i)=>r.map((x,k)=>k===j?b[i]:x))));
 if(D<0n){D=-D;v=v.map(x=>-x)}let r=norm(o.map((x,i)=>D*x-v[i]));return {v,D,r,ids,power(p){return norm(p.map((x,i)=>D*x-v[i]))-r}}}
function tets(P){let all=[],gp=true;combos(P.length,4,ids=>{let B=sphere(P,ids);if(!B){gp=false;return}B.inc=0;B.support=ids.reduce((mask,i)=>mask|(1<<i),0);
 for(let i=0;i<P.length;i++){let s=B.power(P[i]);if(ids.includes(i)){ok(s===0n,"true circumsphere");}else if(s===0n)gp=false;else if(s<0n)B.inc|=1<<i}all.push(B)});return gp?all:null}
function bits(x){let j=0;while(x){x&=x-1;j++}return j}
function edges(T){let S=new Set();for(let B of T)for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)S.add(B.ids[i]*32+B.ids[j]);return S}

const pair=(a,b)=>Math.min(a,b)*32+Math.max(a,b),maskOf=L=>L.reduce((s,i)=>s|(1<<i),0);
let state=331997;function rng(){state=(Math.imul(state,1664525)+1013904223)>>>0;return state}
const out={stocks:0,actualSubsetGraphs:0,permutationPrefixes:0,permutationOrders:0,trueOldNonBirthChecks:0,trueEverBirthIdentities:0,backwardExpectedBirthIdentities:0,bernoulliPrefixMasks:0,actualPrefixDomination:0,exactConditionalExpectedEnvelope:0};
function permutations(L,cb){if(!L.length){cb([]);return}for(let i=0;i<L.length;i++){let z=L[i];permutations(L.filter((_,j)=>i!==j),q=>cb([z,...q]))}}
for(let bank=0;bank<3;bank++){let n=6+bank,P=null,T=null;do{P=Array.from({length:n},()=>Array.from({length:3},()=>BigInt(rng()%93)-46n));T=tets(P)}while(!T);
 let ids=Array.from({length:n},(_,i)=>i),full=(1<<n)-1,E=[];
 for(let S=0;S<=full;S++){let J=ids.filter(i=>S&(1<<i)),s=J.length;if(s<4){let A=new Set;for(let i=0;i<J.length;i++)for(let j=i+1;j<J.length;j++)A.add(pair(J[i],J[j]));E[S]=A}else E[S]=edges(T.filter(B=>(B.support&S)===B.support&&!(B.inc&S)));out.actualSubsetGraphs++}
 let sums=Array(n+1).fill(0n),counts=Array(n+1).fill(0n);for(let S=0;S<=full;S++){let m=bits(S);sums[m]+=BigInt(E[S].size);counts[m]++}
 function history(ord){let mask=0,ever=new Set,birth=0;for(let x of ord){let next=mask|(1<<x),pre=E[mask],s=E[next];
   for(let e of s){if(Math.floor(e/32)===x||e%32===x){ok(!ever.has(e),"actual new endpoint edge not previously born");birth++;}
    else {ok(pre.has(e),"actual old-old edge never born after insertion");out.trueOldNonBirthChecks++}ever.add(e)}
   mask=next;out.permutationPrefixes++;
  }ok(ever.size===birth,"actual ever-born distinct edges exactly sum of birth degrees");out.trueEverBirthIdentities++;return ever.size;}
 let sumEver=0n,orderCount=0n;permutations(ids,ord=>{sumEver+=BigInt(history(ord));orderCount++;out.permutationOrders++});
 // Exact sum over all uniform orders, clearing each m*binom(n,m) denominator using n! times n!.
 let fact=ids.reduce((s,i)=>s*BigInt(i+1),1n),scale=fact*fact,rhs=0n;
 for(let m=2;m<=n;m++){let den=BigInt(m)*counts[m];ok(scale%den===0n,"exact expectation denominator");rhs+=2n*sums[m]*(scale/den)}
 ok(sumEver*scale===orderCount*rhs,"exact actual backward degree history expectation identity");out.backwardExpectedBirthIdentities++;
 for(let den of [2n,4n,8n]){let Y=0n,F=Array(n+1).fill(0n);for(let S=0;S<=full;S++){
   let weight=(den-1n)**BigInt(n-bits(S)),ord=ids.filter(i=>S&(1<<i)),ever=history(ord);Y+=weight*BigInt(ever);
   for(let j=0;j<=n;j++){let Sj=S&((1<<j)-1),v=E[Sj].size;ok(v<=ever,"actual Bernoulli prefix Delaunay graph bounded by global history");F[j]+=weight*BigInt(v);out.actualPrefixDomination++}
   out.bernoulliPrefixMasks++;
  }
  for(let f of F){ok(f<=Y,"exact conditional prefix expected graph count envelope");out.exactConditionalExpectedEnvelope++}
 }
 out.stocks++;
}
console.log({complete:true,...out});