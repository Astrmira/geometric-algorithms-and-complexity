/* Optional independent K3,3 certificate discovery from the sorted contact supports in the four certificate shards.
   Run node b5-six-pair-clique-minor-search.js beside b5-six-pair-clique-minor-certificates-1.json through -4.json. */
const pop32=n=>{n=n-((n>>>1)&0x55555555);n=(n&0x33333333)+((n>>>2)&0x33333333);return (((n+(n>>>4))&0x0f0f0f0f)*0x01010101)>>>24};
function cert(supports){
 const N=6+supports.length,oldE=Array.from({length:N},()=>0);
 for(let i=0;i<supports.length;i++)for(let j=0;j<6;j++)if((supports[i]>>j)&1){oldE[j]|=1<<(6+i);oldE[6+i]|=1<<j}
 const branches=Array.from({length:6},(_,i)=>1<<i);
 for(let i=0;i<supports.length;i++){
  let s=supports[i],d=pop32(s);
  if(d===1||d===2)branches[31-Math.clz32(s&-s)]|=1<<(6+i);
  else if(d>=3)branches.push(1<<(6+i));
 }
 const n=branches.length;let edges=Array(n).fill(0);
 function adjacent(a,b){let q=a;while(q){let bit=q&-q,i=31-Math.clz32(bit);q^=bit;if(oldE[i]&b)return true}return false}
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(adjacent(branches[i],branches[j])){edges[i]|=1<<j;edges[j]|=1<<i}
 let visited=0,memo=new Set();
 function sub(E,A){
  let n=A.length,all=(1<<n)-1;
  // K3,3 (extra edges on either side and elsewhere ignored).
  for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++){
   let T=(E[i]&E[j]&E[k])&~((1<<i)|(1<<j)|(1<<k));
   if(pop32(T)>=3){let B=[];for(let b=0;b<n;b++)if(T&(1<<b))B.push(A[b]);return {kind:"K33",parts:[A[i],A[j],A[k],...B.slice(0,3)]}}
  }
  function clique(cand,need,picked){
   if(need===0)return {kind:"K5",parts:picked};
   while(pop32(cand)>=need){let b=cand&-cand,i=31-Math.clz32(b);cand^=b;let out=clique(cand&E[i],need-1,picked.concat(A[i]));if(out)return out}
   return null
  }
  return clique(all,5,[])
 }
 function smaller(E,A,i,j){ // remove i; if j>=0 contract into j.
  let n=A.length,B=A.slice(),F=E.slice(),z=A[i];
  if(j>=0){B[j]|=z;F[j]|=F[i];for(let k=0;k<n;k++)if(F[k]&(1<<i))F[k]|=1<<j}
  B.splice(i,1);F.splice(i,1);F=F.map((f,k)=>((f&((1<<i)-1))|((f>>>(i+1))<<i))&~(1<<k));
  return [F,B]
 }
 function rec(E,A){
  visited++;
  let q=sub(E,A);if(q)return q;
  if(A.length<=5)return null;
  let key=E.join(',');if(memo.has(key))return null;memo.add(key);
  // Only edge contractions are needed: disconnected unused vertices may be omitted
  // in the eventual subgraph check. Vertex deletion only shrinks the same search.
  let x=[];
  for(let i=0;i<A.length;i++)for(let j=i+1;j<A.length;j++)if(E[i]&(1<<j))x.push([i,j,pop32(E[i]|E[j])]);
  x.sort((a,b)=>b[2]-a[2]);
  for(let [i,j] of x){let q=rec(...smaller(E,A,i,j));if(q)return q}
  return null
 }
 let out=rec(edges,branches);
 if(!out)return {out:null,visited,n,edges};
 let used=0;for(const b of out.parts){if(!b||(used&b))throw Error('overlap');used|=b;
   let R=b&-b,pre;do{pre=R;for(let i=0;i<N;i++)if(R&(1<<i))R|=oldE[i]&b}while(R!==pre);if(R!==b)throw Error('disconnected')
 }
 for(let i=0;i<out.parts.length;i++)for(let j=i+1;j<out.parts.length;j++)if(out.kind==='K5'||i<3&&j>=3)if(!adjacent(out.parts[i],out.parts[j]))throw Error('missing minor edge');
 return {out,visited,n}
}
const D=[1,2,3,4].flatMap(i=>JSON.parse(require('node:fs').readFileSync(__dirname+'/b5-six-pair-clique-minor-certificates-'+i+'.json','utf8')));
let states=0;
for(const rec of D){let q=cert(rec.support.split(',').map(Number));if(!q.out||q.out.kind!=='K33')throw Error('failed certificate');states+=q.visited}
console.log(JSON.stringify({certified:D.length,states},null,2));