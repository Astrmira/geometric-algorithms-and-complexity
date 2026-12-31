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

const out={hierarchies:0,actualTreeNodes:0,actualLeaves:0,actualSphereQueries:0,actualBallLeafSigns:0,actualPartialChildChecks:0,maxObservedPartialChildren:0,actualRepresentativePatternChecks:0,actualExactHierarchyDecompositions:0,actualWholeChildPieces:0,maxObservedParentPieces:0,actualFullChildPatternDistinctCounts:[]};
let state=117832;function rng(){state=(Math.imul(state,1664525)+1013904223)>>>0;return state}
const vals=[-3n,-2n,-1n,0n,1n,2n,3n].map(t=>[t,t*t,t**3n]),D=1n<<150n,DD=D*D;
for(let bank=0;bank<2;bank++){
 let levels=bank===0?2:3,scales=bank===0?[D,1n]:[DD,D,1n],nodes=[],leaves=[];
 function build(x,l,parent=null){
  let v={x,l,parent,children:[],ids:[],id:nodes.length};nodes.push(v);
  if(l===levels){v.leaf=leaves.length;v.ids=[v.leaf];leaves.push(x);return v}
  let arity= l===0?6:l===1?5:4,perm=Array.from({length:7},(_,i)=>i);for(let i=6;i>0;i--){let j=rng()%(i+1);[perm[i],perm[j]]=[perm[j],perm[i]]}
  for(let i=0;i<arity;i++){let z=vals[perm[i]].map((q,j)=>x[j]+q*scales[l]),c=build(z,l+1,v);v.children.push(c);v.ids.push(...c.ids)}return v;
 }
 let root=build([0n,0n,0n],0);out.actualTreeNodes+=nodes.length;out.actualLeaves+=leaves.length;
 let I=nodes.filter(v=>v.children.length),queries=[];
 for(let v of I){let A=v.children.map(c=>c.x);combos(A.length,4,ids=>{let B=sphere(A,ids);ok(B,"true GP child-center support tetrahedron");queries.push({inside(p){return B.power(p)<0n}})})}
 for(let trial=0;trial<30;trial++){let ref=leaves[rng()%leaves.length],s=scales[rng()%levels],c=ref.map(x=>x+(BigInt(rng()%7)-3n)*s),rs=(1n+BigInt(rng()%9))*s;queries.push({inside(p){return norm(dif(p,c))<rs*rs}})}
 let patterns=I.map(()=>new Set());
 for(let q of queries){let hit=leaves.map(p=>{out.actualBallLeafSigns++;return q.inside(p)}),total=hit.filter(Boolean).length,pieces=[],actual=new Set();
  for(let j=0;j<I.length;j++){let v=I[j],full=[],partial=[],representative=[];
   for(let k=0;k<v.children.length;k++){let c=v.children[k],n=c.ids.filter(i=>hit[i]).length;if(n===c.ids.length)full.push(k);else if(n>0)partial.push(k);if(hit[c.ids[0]])representative.push(k)}
   ok(partial.length<=4,"actual true ball cuts at most four tiny child clusters");out.actualPartialChildChecks++;out.maxObservedPartialChildren=Math.max(out.maxObservedPartialChildren,partial.length);
   let diff=representative.filter(k=>!full.includes(k));ok(diff.every(k=>partial.includes(k))&&full.every(k=>representative.includes(k)),"actual full-child pattern differs only on partial reps");out.actualRepresentativePatternChecks++;patterns[j].add(full.join(","));
  }
  function visit(v){if(!v.children.length){if(hit[v.leaf])actual.add(v.leaf);return}let own=[];
   for(let c of v.children){let n=c.ids.filter(i=>hit[i]).length;if(n===c.ids.length){own.push(c.id);for(let i of c.ids){ok(!actual.has(i),"actual maximal full subtree disjoint");actual.add(i)}}else if(n>0)visit(c)}
   if(own.length)pieces.push({parent:v.id,own})
  }
  if(total===leaves.length){for(let i=0;i<total;i++)actual.add(i)}else visit(root);
  ok(actual.size===total&&[...actual].every(i=>hit[i]),"actual maximal full-child decomposition exactly covers trace");
  out.actualExactHierarchyDecompositions++;out.actualWholeChildPieces+=pieces.length;out.maxObservedParentPieces=Math.max(out.maxObservedParentPieces,pieces.length);out.actualSphereQueries++;
 }
 out.actualFullChildPatternDistinctCounts.push(patterns.reduce((s,x)=>s+x.size,0));out.hierarchies++;
}
console.log({complete:true,...out});