
'use strict';
const assert=require('node:assert/strict'),key=(a,b)=>a<b?a+','+b:b+','+a;
function reach(G,x){let Q=[x],S=new Set(Q);for(let u of Q)for(let v of G[u])if(!S.has(v)){S.add(v);Q.push(v);}return S;}
const stats={stocks:0,activeOld:0,privatePairs:0,oldPairs:0,physicalEdges:0,rotationDarts:0,faces:0,forcedMatchingEdges:0,nonemptyMissingBlocks:0};
function build(color,a,first,last){
 const n=color.length,N=2*n;
 assert.equal(color[a],0);
 const L=Array.from({length:n-1},(_,i)=>(a+i+1)%n),B=L.filter(i=>color[i]===1);
 assert(first>=0&&last>=first&&last<B.length);
 const missing=new Set(B.slice(first,last+1)),lo=L.indexOf(B[first]),hi=L.indexOf(B[last]);
 const rot=Array.from({length:2*N},()=>[]),E=new Set,W=[],target=new Set,inside=Array.from({length:N},()=>[]),outside=inside.map(()=>[]);
 function edge(a,b){let e=key(a,b);assert(!E.has(e));E.add(e);}
 function wire(a,b){W.push([a,b]);}
 for(let i=0;i<N;i++){let j=(i+1)%N;edge(i,j);wire(2*i,2*j);target.add(key(i,j));edge(i,N+i);rot[N+i]=[i];}
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(color[i]!==color[j]&&!(i===a&&missing.has(j)||j===a&&missing.has(i)))target.add(key(2*i,2*j));
 let t=0;
 for(let f of[0,1]){
  let h=L.length,q0=t,start=rot.length;t+=h;for(let j=0;j<2*h;j++)rot.push([]);
  const addIndex=f===0?hi+1:lo-1,targetPole=addIndex<0||addIndex>=h?-1:2*addIndex+f;
  for(let j=0;j<2*h;j++){let u=start+j;
   if(j+1<2*h){edge(u,u+1);if(j%2===1)wire(2*(N+q0)+j,2*(N+q0)+j+1);}
   const old=L[j>>1],input=(j%2)===f,fan=input===(color[old]===0)?[2*old]:[];
   for(let v of fan){edge(u,v);wire(2*v,2*(N+q0)+j);(f===0?inside:outside)[v].push(u);}
   let R=[...(j+1<2*h?[u+1]:[]),...(j>0?[u-1]:[]),...fan];
   if(j===targetPole){let v=2*a;edge(u,v);wire(2*v,2*(N+q0)+j);(f===0?inside:outside)[v].push(u);assert(j>0&&j+1<2*h);R.splice(1,0,v);}
   rot[u]=f===0?R:R.slice().reverse();
  }
 }
 for(let i=0;i<N;i++)rot[i]=[(i+1)%N,...inside[i],(i+N-1)%N,N+i,...outside[i]];
 const V=rot.length,seen=new Set;let F=0,m=0;
 for(let i=0;i<V;i++){assert.equal(new Set(rot[i]).size,rot[i].length);m+=rot[i].length;for(let j of rot[i])assert(E.has(key(i,j))&&rot[j].includes(i));}assert.equal(m,2*E.size);
 for(let i=0;i<V;i++)for(let j of rot[i]){let a=i,b=j;if(seen.has(a+','+b))continue;F++;do{assert(!seen.has(a+','+b));seen.add(a+','+b);let R=rot[b],k=R.indexOf(a);[a,b]=[b,R[(k+R.length-1)%R.length]];}while(a!==i||b!==j);}
 assert.equal(seen.size,m);assert.equal(V-E.size+F,2);
 const G=Array.from({length:2*(N+t)},()=>[]);for(let[u,v] of W){G[u].push(v^1);G[v].push(u^1);}
 let actual=new Set;for(let i=0;i<N;i++){let R=reach(G,2*i);assert(!R.has(2*i+1));for(let j=i+1;j<N;j++)if(R.has(2*j+1))actual.add(key(i,j));}assert.deepEqual(actual,target);
 let alive=Array(V).fill(true),P=rot.map(x=>new Set(x)),k=0;while(k<V/2){let u=P.findIndex((x,i)=>alive[i]&&x.size===1);assert(u>=0);let v=[...P[u]][0];assert(alive[v]);for(let w of P[u])P[w].delete(u);for(let w of P[v])P[w].delete(v);P[u].clear();P[v].clear();alive[u]=alive[v]=false;k++;}assert(alive.every(x=>!x));
 stats.stocks++;stats.activeOld+=n;stats.privatePairs+=t;stats.oldPairs+=N*(N-1)/2;stats.physicalEdges+=E.size;stats.rotationDarts+=m;stats.faces+=F;stats.forcedMatchingEdges+=k;if(last>first)stats.nonemptyMissingBlocks++;
}
for(let n=2;n<=10;n++)for(let s=1;s+1<1<<n;s++){const color=Array.from({length:n},(_,i)=>s>>i&1);if(color[0]!==0)continue;for(let a=0;a<n;a++)if(color[a]===0){let B=color.filter(x=>x===1).length;for(let k=0;k<B;k++)build(color,a,k,k);}}
for(let r=2;r<=10;r++){let C=[];for(let d=0;d<2*r;d++)for(let j=0;j<1+(d%3);j++)C.push(d%2);let A=C.map((v,i)=>i).filter(i=>C[i]===0);for(let i=0;i<A.length;i+=2){let b=C.filter(x=>x===1).length;for(let k=0;k<b;k+=3)for(let l=k;l<b;l+=3)if(l>k||r<4)build(C,A[i],k,l);}}
console.log(JSON.stringify(stats));
