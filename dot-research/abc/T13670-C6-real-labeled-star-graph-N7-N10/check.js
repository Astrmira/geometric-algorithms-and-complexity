// Usage: node check.js neighborlyN_4inscribed.txt
const fs=require("fs"),crypto=require("crypto");
if(!process.argv[2])throw Error("pass one unmodified Firsching source text file");
const raw=fs.readFileSync(process.argv[2]), sha=crypto.createHash("sha1").update(Buffer.from("blob "+raw.length+"\0")).update(raw).digest("hex");
const approved=["4f9d47ae9b09a9f0369f4872a8b293db6287818c","c070b77d60422feb085008756c1a780e945932f9","be0a680cb1535d534515dcaeb10564420fff2075","edd23e79293c9fede2fa52a2e6d144c7900769bb"];if(!approved.includes(sha))throw Error("unexpected source Git blob SHA "+sha);
const DATA=raw.toString("utf8").trim().split("\n").filter(Boolean);

"use strict";
function ck(x,s=""){if(!x)throw Error(s)}
const pc=x=>{let s=0;while(x){s++;x&=x-1}return s};
function ids(x){let a=[];for(let j=0;x;x>>>=1,j++)if(x&1)a.push(j);return a}
function sub(m,k){let a=[];for(let t=m;t;t=(t-1)&m)if(pc(t)===k)a.push(t);return a}
function det(A){let a=A.map(r=>r.map(BigInt)),n=a.length,sg=1n,prev=1n;for(let i=0;i<n-1;i++){let j=i;while(j<n&&!a[j][i])j++;if(j===n)return 0n;if(j!==i){[a[i],a[j]]=[a[j],a[i]];sg=-sg}let p=a[i][i];for(let j=i+1;j<n;j++)for(let k=i+1;k<n;k++)a[j][k]=(a[j][k]*p-a[j][i]*a[i][k])/prev;for(let j=i+1;j<n;j++)a[j][i]=0n;prev=p}return sg*a[n-1][n-1]}
function abs(x){return x<0n?-x:x}
function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a}
function parse(s){const a=[...s.matchAll(s.includes("(")?/\(([^()]*)\)/g:/\[([^\[\]]*)\]/g)].map(m=>m[1].split(",").map(x=>{let q=x.trim().split("/");return [BigInt(q[0]),q.length>1?BigInt(q[1]):1n]}));return a.map(row=>{let L=row.reduce((s,[a,b])=>s/gcd(s,b)*b,1n);return [L,...row.map(([a,b])=>a*(L/b))]})}
function orderSign(chi,F,i,j){let a=chi[F|(1<<i)|(1<<j)],p=pc(F&~((1<<(i+1))-1))+pc((F|(1<<i))&~((1<<(j+1))-1));return p%2?-a:a}
function check(H){ck(H.length>=7&&H.every(p=>p.length===5&&p[0]**2n===p.slice(1).reduce((s,x)=>s+x*x,0n)),"actual rational sphere format");let n=H.length,N=(1<<n)-1,d=4,chi=new Int8Array(N+1),F=[],E=[];
 for(let K of sub(N,5)){let z=det(ids(K).map(i=>H[i]));ck(z!==0n,"actual GP");chi[K]=z>0n?1:-1}
 for(let K of sub(N,4)){let s=0,ok=true;for(let i of ids(N^K)){let a=chi[K|(1<<i)]*(pc(K&~((1<<(i+1))-1))%2?-1:1);if(s&&s!==a){ok=false;break}s=a}if(ok)F.push(K)}
 ck(F.length===n*(n-3)/2&&sub(N,2).every(A=>F.some(K=>(K&A)===A)),"neighborly");
 let valid=[],minLink=F.reduce((s,K)=>s,0);
 for(let L of F){let out=ids(N^L),S=ids(L),ref=0,good=true;
  for(let i=0;i<out.length;i++)for(let j=i+1;j<out.length;j++){let g=0;for(let k=0;k<S.length;k++){let s=orderSign(chi,L^(1<<S[k]),out[i],out[j]);if(s>0)g|=1<<k}
    // determinant parity for each coordinate is fixed; only comparisons modulo reversal matter
    let key=Math.min(g,15^g);if(!ref)ref=key+1;else if(ref!==key+1)good=false
  }
  if(good)valid.push(L)
 }
 return {F,valid,chi:Array.from(chi)}
}

const n=parse(DATA[0]).length;ck(([0,0,0,0,0,0,0,1,3,23,431])[n]===DATA.length,"complete source count");const N=(1<<n)-1,allBases=sub(N,5),allFacets=sub(N,4);
function facetList(chi){let F=[];for(let K of allFacets){let s=0,ok=true;for(let i of ids(N^K)){let a=chi[K|(1<<i)]*(pc(K&~((1<<(i+1))-1))%2?-1:1);if(s&&s!==a){ok=false;break}s=a}if(ok)F.push(K)}return F}
function inv(F){let deg=new Int8Array(N+1),vertices=[];for(let K of F)for(let A=K;A;A=(A-1)&K)deg[A]++;
 for(let i=0;i<n;i++){let h=Array(9).fill(0);for(let j=0;j<n;j++)if(i!==j)h[deg[(1<<i)|(1<<j)]]++;vertices.push(h.join(","))}
 let key=vertices.slice().sort().join(";");return {key,vertices,deg};
}
function permMask(B,p){return ids(B).reduce((s,j)=>s|(1<<p[j]),0)}
function iso(X,Y){if(X.key!==Y.key)return null;let p=Array(n).fill(-1),used=0;
 function dfs(k){if(k===n)return true;let best=null,allowed=[];for(let i=0;i<n;i++)if(p[i]<0){let A=[];for(let j=0;j<n;j++)if(!(used&(1<<j))&&X.vertices[i]===Y.vertices[j]){
   let ok=true;
   for(let q=0;q<n&&ok;q++)if(p[q]>=0){if(X.deg[(1<<i)|(1<<q)]!==Y.deg[(1<<j)|(1<<p[q])])ok=false;
     for(let r=q+1;r<n&&ok;r++)if(p[r]>=0){let B=(1<<i)|(1<<q)|(1<<r),C=(1<<j)|(1<<p[q])|(1<<p[r]);if(X.deg[B]!==Y.deg[C])ok=false;
       for(let t=r+1;t<n&&ok;t++)if(p[t]>=0&&X.deg[B|(1<<t)]!==Y.deg[C|(1<<p[t])])ok=false;
     }
   }
   if(ok)A.push(j);
 }
 if(!A.length)return false;if(best===null||A.length<allowed.length){best=i;allowed=A}
 }
 for(let j of allowed){p[best]=j;used|=1<<j;if(dfs(k+1))return true;used^=1<<j;p[best]=-1}
 return false
 }
 return dfs(0)?p.slice():null
}

function automorphisms(X){
 let p=Array(n).fill(-1),used=0,ans=[];
 function dfs(k){if(k===n){ans.push(p.slice());return}let best=null,allowed=[];for(let i=0;i<n;i++)if(p[i]<0){let A=[];for(let j=0;j<n;j++)if(!(used&(1<<j))&&X.vertices[i]===X.vertices[j]){
   let ok=true;
   for(let q=0;q<n&&ok;q++)if(p[q]>=0){if(X.deg[(1<<i)|(1<<q)]!==X.deg[(1<<j)|(1<<p[q])])ok=false;
     for(let r=q+1;r<n&&ok;r++)if(p[r]>=0){let B=(1<<i)|(1<<q)|(1<<r),C=(1<<j)|(1<<p[q])|(1<<p[r]);if(X.deg[B]!==X.deg[C])ok=false;
       for(let t=r+1;t<n&&ok;t++)if(p[t]>=0&&X.deg[B|(1<<t)]!==X.deg[C|(1<<p[t])])ok=false;
     }
   }
   if(ok)A.push(j);
 }
 if(!A.length)return;if(best===null||A.length<allowed.length){best=i;allowed=A}
 }
 for(let j of allowed){p[best]=j;used|=1<<j;dfs(k+1);used^=1<<j;p[best]=-1}
 }
 dfs(0);return ans
}
function matchChi(a,b,p){
 let s=0;for(let K of allBases){let q=ids(K).map(i=>p[i]),par=0;for(let i=0;i<q.length;i++)for(let j=i+1;j<q.length;j++)if(q[i]>q[j])par^=1;let z=a[K]*b[permMask(K,p)]*(par?-1:1);if(!s)s=z;else ck(z===s,"rigid actual chirotope match")}
}
let banks=DATA.map(line=>{let a=check(parse(line));return {id:Number(line.split(":")[0]),F:a.F,valid:a.valid,chi:a.chi,...inv(a.F)}}),groups=new Map;
for(let i=0;i<banks.length;i++){let b=banks[i];if(!groups.has(b.key))groups.set(b.key,[]);groups.get(b.key).push(i)}
let edges=[],adj=banks.map(()=>new Set),counts={starMoves:0,isoAttempts:0,unmatched:0,loops:0,buckets:groups.size,maxBucket:Math.max(...Array.from(groups.values(),g=>g.length)),distinctSourceChecks:0};
for(let g of groups.values())for(let a=0;a<g.length;a++)for(let b=a+1;b<g.length;b++){counts.distinctSourceChecks++;ck(!iso(banks[g[a]],banks[g[b]]),"source representatives must be distinct")}
for(let i=0;i<banks.length;i++){let b=banks[i];for(let L of b.valid){let chi=b.chi.slice();for(let K of allBases)if((K&L)===L)chi[K]*=-1;let F=facetList(chi),X=inv(F),cand=groups.get(X.key)||[],found=null,p=null;counts.starMoves++;
 for(let j of cand){counts.isoAttempts++;p=iso(X,banks[j]);if(p){found=j;break}}
 if(found===null){counts.unmatched++;edges.push({i:b.id,L:ids(L),unmatched:true});continue}
 matchChi(chi,banks[found].chi,p);
 adj[i].add(found);adj[found].add(i);if(i===found)counts.loops++;
 edges.push({i:b.id,L:ids(L),j:banks[found].id,p})
}}
let components=[],seen=new Set;
for(let i=0;i<banks.length;i++)if(!seen.has(i)){let C=[],stack=[i];while(stack.length){let j=stack.pop();if(seen.has(j))continue;seen.add(j);C.push(banks[j].id);stack.push(...adj[j])}components.push(C.sort((a,b)=>a-b))}

components.sort((a,b)=>b.length-a.length);
const id=Array.from({length:n},(_,i)=>i),invP=p=>{let a=[];p.forEach((x,i)=>a[x]=i);return a},comp=(a,b)=>b.map(x=>a[x]),key=p=>p.join(","),isId=p=>p.every((x,i)=>x===i);
let transportAdj=new Map;
for(let e of edges)if(!e.unmatched){if(!transportAdj.has(e.i))transportAdj.set(e.i,[]);if(!transportAdj.has(e.j))transportAdj.set(e.j,[]);transportAdj.get(e.i).push([e.j,e.p]);transportAdj.get(e.j).push([e.i,invP(e.p)])}
const root=banks[0].id,T=new Map([[root,id]]),Q=[root];for(let k=0;k<Q.length;k++){let i=Q[k];for(let [j,p] of transportAdj.get(i)||[])if(!T.has(j)){T.set(j,comp(p,T.get(i)));Q.push(j)}}
let gens=new Map;
for(let e of edges)if(!e.unmatched&&T.has(e.i)&&T.has(e.j)){let p=comp(invP(T.get(e.j)),comp(e.p,T.get(e.i)));if(!isId(p)&&!gens.has(key(p)))gens.set(key(p),{p,edge:e})}
function order(G){let a=G.map(x=>x.slice()),O=1,orbit=[];for(let b=0;b<n;b++){let tt=new Map([[b,id]]),q=[b];for(let k=0;k<q.length;k++){let x=q[k];for(let g of a){let y=g[x];if(!tt.has(y)){tt.set(y,comp(g,tt.get(x)));q.push(y)}}}O*=q.length;orbit.push(q.length);let next=new Map;for(let x of q)for(let g of a){let h=comp(invP(tt.get(g[x])),comp(g,tt.get(x)));if(!isId(h))next.set(key(h),h)}a=Array.from(next.values())}return {O,orbit}}

let aut=automorphisms(banks[0]);for(let p of aut){matchChi(banks[0].chi,banks[0].chi,p);if(!isId(p)&&!gens.has(key(p)))gens.set(key(p),{p,edge:{automorphism:root,p}})}
let list=Array.from(gens.values()),factorial=id.reduce((s,i)=>s*(i+1),1),group=null;
for(let k=1;k<=list.length;){let gen=list.slice(0,k),r=order(gen.map(x=>x.p));group={selected:gen.length,order:r.O,orbit:r.orbit,permutations:gen.map(x=>x.p),generatorEdges:gen.map(x=>x.edge),distinct:gens.size,treeNodes:T.size};if(r.O===factorial||k===list.length)break;k=Math.min(list.length,2*k)}
let hist={};for(let b of banks)hist[b.valid.length]=(hist[b.valid.length]||0)+1;
console.log(JSON.stringify({n,banks:banks.length,counts,components:components.map(x=>x.length),hist,rootAutomorphisms:aut.length,group,fullLabeledConnected:components.length===1&&counts.unmatched===0&&!!group&&group.order===factorial},null,2));

