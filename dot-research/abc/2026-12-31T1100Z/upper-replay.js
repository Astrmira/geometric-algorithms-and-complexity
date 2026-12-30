
'use strict';
const assert=require('node:assert/strict'),key=(a,b)=>a<b?a+','+b:b+','+a;
function reach(G,x){let Q=[x],S=new Set(Q);for(let u of Q)for(let v of G[u])if(!S.has(v)){S.add(v);Q.push(v);}return S;}
const stats={stocks:0,physicalEdges:0,rotationDarts:0,faces:0,oldPairs:0,forcedMatchingEdges:0,paid:0};
function build(r,k){/* control */
 // k is the original B offset from A_0. Rotate by d so the
 // omitted A is the top-side run and B is the bottom-side run.
 const d=Math.floor(k/2),side=k%2,ma=(r-d)%r,mb=d+side;
 const n=2*r,N=2*n,rot=Array.from({length:2*N},()=>[]),E=new Set,W=[],target=new Set,inside=Array.from({length:N},()=>[]),outside=inside.map(()=>[]);
 const A=i=>4*i,B=i=>4*i+2;
 function edge(a,b){let e=key(a,b);assert(!E.has(e));E.add(e);}
 function wire(a,b){W.push([a,b]);}
 for(let i=0;i<N;i++){let j=(i+1)%N;edge(i,j);wire(2*i,2*j);target.add(key(i,j));edge(i,N+i);rot[N+i]=[i];}
 for(let i=0;i<r;i++)for(let j=0;j<r;j++)if(i!==ma||j!==mb)target.add(key(A(i),B(j)));
 let t=0;
 for(let f of[0,1]){
  let h=f===0?Math.ceil(r/2):Math.floor(r/2);if(!h)continue;let P=[];
  for(let i=0;i<h;i++){const a=(i+1)%r,b=(r-i)%r,l=f===0?i:i+1,c=l,e=(r-l)%r;
   let D={ai:[A(a)],aj:a===b?[]:[A(b)],bi:[B(c)],bj:c===e?[]:[B(e)]};
   if(k===0&&f===0&&i===0)D.aj=[]; // delete A_0 contact, B_0 is its only lost demand
   if(k>0&&f===side&&i===d){assert(D.aj.length===1&&D.bj.length===1&&D.aj[0]===A(ma)&&D.bi[0]===B(mb));let U={ai:[],aj:D.aj,bi:[],bj:D.bj},V={ai:D.ai,aj:[],bi:D.bi,bj:[]};if(f===0)P.push(U,V);else P.push(V,U);}
   else P.push(D);
  }
  let h2=P.length,q0=t;t+=h2;let start=rot.length;for(let i=0;i<2*h2;i++)rot.push([]);
  for(let j=0;j<2*h2;j++){let D=P[j>>1],u=start+j;if(j+1<2*h2){edge(u,u+1);if(j%2===1)wire(2*(N+q0)+j,2*(N+q0)+j+1);}
   let input=(j%2)!==f,bot=input?D.ai:D.bi,top=input?D.aj:D.bj;
   for(let a of [...bot,...top]){edge(u,a);wire(2*a,2*(N+q0)+j);(f===0?inside:outside)[a].push(u);}
   let R=[...(j+1<2*h2?[u+1]:[]),...top,...(j>0?[u-1]:[]),...bot];rot[u]=f===0?R:R.slice().reverse();
  }
 }
 assert.equal(t,r+(k===0?0:1));
 for(let i=0;i<N;i++)rot[i]=[(i+1)%N,...inside[i],(i+N-1)%N,N+i,...outside[i]];
 const V=rot.length,seen=new Set;let F=0,m=0;
 for(let i=0;i<V;i++){assert.equal(new Set(rot[i]).size,rot[i].length);m+=rot[i].length;for(let j of rot[i])assert(E.has(key(i,j))&&rot[j].includes(i));}assert.equal(m,2*E.size);
 for(let i=0;i<V;i++)for(let j of rot[i]){let a=i,b=j;if(seen.has(a+','+b))continue;F++;do{assert(!seen.has(a+','+b));seen.add(a+','+b);let R=rot[b],k=R.indexOf(a);[a,b]=[b,R[(k+R.length-1)%R.length]];}while(a!==i||b!==j);}
 assert.equal(seen.size,m);assert.equal(V-E.size+F,2);
 const G=Array.from({length:2*(N+t)},()=>[]);for(let[u,v] of W){G[u].push(v^1);G[v].push(u^1);}
 let actual=new Set;for(let i=0;i<N;i++){let R=reach(G,2*i);assert(!R.has(2*i+1));for(let j=i+1;j<N;j++)if(R.has(2*j+1))actual.add(key(i,j));}assert.deepEqual(actual,target);
 let alive=Array(V).fill(true),P=rot.map(x=>new Set(x)),q=0;while(q<V/2){let u=P.findIndex((x,i)=>alive[i]&&x.size===1);assert(u>=0);let v=[...P[u]][0];assert(alive[v]);for(let w of P[u])P[w].delete(u);for(let w of P[v])P[w].delete(v);P[u].clear();P[v].clear();alive[u]=alive[v]=false;q++;}assert(alive.every(x=>!x));
 stats.stocks++;stats.physicalEdges+=E.size;stats.rotationDarts+=m;stats.faces+=F;stats.oldPairs+=N*(N-1)/2;stats.forcedMatchingEdges+=q;stats.paid+=t;
}
for(let r=2;r<=40;r++)for(let k=0;k<r-1;k++)build(r,k);
console.log(JSON.stringify(stats));
