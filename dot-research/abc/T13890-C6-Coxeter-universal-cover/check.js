
"use strict";
function ck(x,s=""){if(!x)throw Error(s)}
const n=7,m=3,root="0123456";function can(p){let i=p.indexOf(0),q=p.slice(i).concat(p.slice(0,i)),r=[0].concat(q.slice(1).reverse()),a=q.join(""),b=r.join("");return a<b?a:b}
function stars(key){let p=[...key].map(Number);return p.map((a,i)=>({a,b:p[(i+1)%n],U:(1<<a)|(1<<p[(i+1)%n])|(1<<p[(i+m+1)%n])}))}
function step(key,U){let s=stars(key).find(t=>t.U===U);ck(s,"legal step");let p=[...key].map(Number),a=p.indexOf(s.a),b=p.indexOf(s.b);[p[a],p[b]]=[p[b],p[a]];return can(p)}
function walk(key,w){for(let U of w)key=step(key,U);return key}
function normal(w){
 let q=[];for(let a of w){let j=q.length-1;while(j>=0&&!(q[j]&a))j--;if(j>=0&&q[j]===a)q.splice(j,1);else q.push(a)}
 let out=[];while(q.length){let best=-1;for(let i=0;i<q.length;i++)if(q.slice(0,i).every((a,j)=>!(a&q[i]))&&(best<0||q[i]<q[best]))best=i;ck(best>=0);out.push(q[best]);q.splice(best,1)}
 return out
}
let dd=new Map(),examples=[],census=[],checks=0,countsByEndpoint={};function dfs(key,w,depth){let z=normal(w),k=z.join(",");if(dd.has(k))ck(dd.get(k)===key,"same Coxeter word same endpoint");else{dd.set(k,key);ck(walk(root,z)===key,"canonical reduced legal");checks++;examples.push({key,z});countsByEndpoint[key]=(countsByEndpoint[key]||0)+1}
 census[depth]=(census[depth]||0)+1;if(depth<6)for(let t of stars(key))dfs(step(key,t.U),[...w,t.U],depth+1)}
dfs(root,[],0);
let maxLength=0,distTests=0;for(let i=0;i<examples.length;i+=Math.max(1,Math.floor(examples.length/90))){let a=examples[i];for(let j=0;j<examples.length;j+=Math.max(1,Math.floor(examples.length/37))){let b=examples[j],z=normal(a.z.slice().reverse().concat(b.z));ck(walk(a.key,z)===b.key,"canonical shortest Coxeter path legal");distTests++;maxLength=Math.max(maxLength,z.length)}}
let id=[0,1,2,3,4,5,6],rho=id.map(i=>(i+2)%n),h=id.map(i=>(3-i+n)%n),s=id.map(i=>i===0?1:i===1?0:i),comp=(a,b)=>b.map(x=>a[x]),g=comp(s,h);
function order(a){let p=id,d=0;do{p=comp(a,p);d++}while(p.some((x,i)=>x!==i));return d}
function even(p){let v=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(p[i]>p[j])v^=1;return v===0}
let group=[id],seen=new Set([id.join()]);for(let i=0;i<group.length;i++)for(let a of [rho,g]){let b=comp(a,group[i]),k=b.join();if(!seen.has(k)){seen.add(k);group.push(b)}}ck(group.length===2520&&group.every(even));ck(order(rho)===7&&order(g)===4&&order(comp(rho,g))===2);
let Q=[root],D=new Map([[root,{parent:null,U:null,d:0}]]),odd;
for(let h=0;h<Q.length;h++){let a=Q[h],d=D.get(a).d;for(let t of stars(a)){let b=step(a,t.U);if(!D.has(b)){D.set(b,{parent:a,U:t.U,d:d+1});Q.push(b)}else if((D.get(b).d-d)%2===0){let L=d+D.get(b).d+1;if(!odd||L<odd.L)odd={L,a,b,U:t.U}}}}
function path(k){let q=[];while(k!==root){let v=D.get(k);q.push(v.U);k=v.parent}return q.reverse()}let ow=path(odd.a).concat([odd.U],path(odd.b).reverse()),oz=normal(ow);ck(walk(root,ow)===root&&ow.length===9&&oz.length===9,"nontrivial odd surface loop");
console.log(JSON.stringify({pathCensus:census,uniqueCoxeterElements:dd.size,uniqueEndpoints:Object.keys(countsByEndpoint).length,mostClassesAtOneEndpoint:Math.max(...Object.values(countsByEndpoint)),canonicalChecks:checks,convexityPathChecks:distTests,maxReducedLength:maxLength,oddLoop:{length:ow.length,word:ow,reduced:oz},surfaceAutomorphisms:{rho,g,orders:[order(rho),order(g),order(comp(rho,g))],generatedOrder:group.length}},null,2));
