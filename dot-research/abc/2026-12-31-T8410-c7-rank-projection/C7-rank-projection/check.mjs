import fs from "node:fs";
const D=JSON.parse(fs.readFileSync(process.argv[2]||"data.json","utf8"));
let memo=new Map();function f(p,u){if(!u){if(!p.length)return 0;let k=0,m=-1;for(let i=p.length-1;i>=0;i--)if(p[i]>m){m=p[i];k++}return 2*p.length-1-k}
let key=u+":"+p.join(",");if(memo.has(key))return memo.get(key);let best=1+f(p.concat(p.length),u-1);for(let i=0;i<p.length-1;i++){let x=p[i],D=p.slice(i+1).filter(y=>y<x),q=p.filter((y,j)=>j!==i&&!D.includes(y)).concat(x).map(y=>y-D.filter(z=>z<y).length);best=Math.max(best,1+f(q,u))}memo.set(key,best);return best}

const lam=[0,1,4,8,12,17,22,27,32,37,42,47,53,58,64,69,75,81,86,92,98,104,109,115,121,127,133,139,144,150,156,163];let asserts=0,words=0,cuts=0,thresholds=0,groups=0,mergeBridges=0,exactDP=0;
function ck(b,m){asserts++;if(!b)throw Error(m)}
function ds(W,n){for(let a=0;a<n;a++)for(let b=a+1;b<n;b++){let p=-1,r=0;for(let x of W)if(x===a||x===b){if(x!==p)r++;p=x}if(r>4)return false}return true}
function compressed(A){return A.filter((x,i)=>!i||A[i-1]!==x)}
function check(W,n,allrank){let first=Array(n).fill(-1),last=Array(n).fill(-1);for(let i=0;i<W.length;i++){let x=W[i];if(first[x]<0)first[x]=i;last[x]=i}
 ck(first.every((t,i)=>i===0||t>first[i-1]),"canonical order");
 if(allrank)for(let a=0;a<n;a++)for(let b=a;b<n;b++){let idx=[];for(let i=0;i<W.length;i++)if(a<=W[i]&&W[i]<=b)idx.push(i);let seen=new Set();for(let j=1;j<idx.length;j++)if(W[idx[j]]===W[idx[j-1]]){let l=idx[j-1],r=idx[j];ck(r>l+1,"nonempty gap");let y=W[l+1];ck(y<a||y>b,"outside group");let p=y<a?last[y]:first[y];ck(l<p&&p<r,"earlier last/later first in projection bridge");ck(!seen.has(y),"distinct outside endpoint token");seen.add(y);mergeBridges++}ck(idx.length-compressed(idx.map(i=>W[i])).length<=n-(b-a+1),"global rank interval projection bound");groups++}
 for(let cut=0;cut<=W.length;cut++){let A=[],U=[];for(let x=0;x<n;x++){if(first[x]>=cut)U.push(x);else if(last[x]>=cut)A.push(x)}let r=A.length,u=U.length;
 for(let j=0;j<=r;j++){let E=A.slice(0,j),F=A.slice(j),B=new Set([...F,...U]),idx=[];for(let i=cut;i<W.length;i++)if(B.has(W[i]))idx.push(i);
 let gapIDs=new Set(),merge=0;for(let h=1;h<idx.length;h++)if(W[idx[h]]===W[idx[h-1]]){let l=idx[h-1],rr=idx[h],y=W[l+1];ck(E.includes(y)&&last[y]>l&&last[y]<rr,"bridge charges active earlier final");ck(!gapIDs.has(y),"unique last token per restricted suffix");gapIDs.add(y);merge++}
 ck(merge<=E.length,"suffix projection count");
 let PQ=compressed(W.slice(0,cut).filter(x=>F.includes(x))),Q=compressed(idx.map(i=>W[i]));let seam=PQ.length&&Q.length&&PQ.at(-1)===Q[0]?1:0;
 let nonleaf=F.filter(x=>F.some(y=>y>x&&Math.max(...W.slice(0,cut).flatMap((z,i)=>z===y?[i]:[-1]))<Math.max(...W.slice(0,cut).flatMap((z,i)=>z===x?[i]:[-1])))).length;
 ck(PQ.length>=F.length+nonleaf,"minimal laminar prefix");
 ck(PQ.length+Q.length-seam<=lam[F.length+u],"abstract projected bound");
 ck(idx.length<=lam[F.length+u]-F.length-nonleaf+E.length+(F.length?1:0),"cheap suffix quota bound");
 if(F.length+u<=10){let lastPrefix=F.map(x=>W.lastIndexOf(x,cut-1)),p=F.map((x,i)=>i).sort((a,b)=>lastPrefix[a]-lastPrefix[b]),mx=f(p,u);ck(Q.length-seam<=mx,"exact survivor continuation");ck(idx.length<=mx+E.length+(F.length?1:0),"exact survivor suffix quota");exactDP++}
 thresholds++}
 cuts++}words++}
for(let n=1;n<=4;n++){let W=[];function gen(used){if(used===n)check(W,n,true);for(let x=0;x<=Math.min(used,n-1);x++)if(x!==W.at(-1)){W.push(x);if(ds(W,n))gen(used+(x===used?1:0));W.pop()}}gen(0)}
let W=Array.from(D.word162,c=>c.charCodeAt(0)-65);check(W,31,true);
console.log(JSON.stringify({asserts,words,cuts,thresholds,groups,mergeBridges,exactDP,memo:memo.size}));
