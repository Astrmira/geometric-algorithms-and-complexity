// Exhaustive combinatorial replay of sparse-C4 free-square elimination and reversal.
// This checks the combinatorial premises, not a floating PL embedding.
const A=(x,msg)=>{if(!x)throw Error(msg)};
const ek=(a,b)=>a<b?a+","+b:b+","+a;
function has(mask,m,a,b){return (mask>>>(a*m+b))&1}
function squares(mask,m){let S=[];for(let a=0;a<m;a++)for(let c=a+1;c<m;c++)for(let b=0;b<m;b++)for(let d=b+1;d<m;d++)if(has(mask,m,a,b)&&has(mask,m,a,d)&&has(mask,m,c,b)&&has(mask,m,c,d))S.push([a*m+b,a*m+d,c*m+d,c*m+b]);return S}
function sides(S){return S.map((x,i)=>ek(x,S[(i+1)%4]))}
function uf(n){const p=Array.from({length:n},(_,i)=>i);function f(x){while(p[x]!==x){p[x]=p[p[x]];x=p[x]}return x}return(x,y)=>{x=f(x);y=f(y);if(x===y)return false;p[x]=y;return true}}
function badRoot(mask,m,a,b){const j=uf(2*m);for(let c=0;c<m;c++)if(c!==a&&has(mask,m,c,b))for(let d=0;d<m;d++)if(d!==b&&has(mask,m,a,d)&&has(mask,m,c,d))if(!j(c,m+d))return true;return false}
let graphs=0,deletedRoots=0,rootSquares=0,pairIntersections=0,stageForests=0,stageLinkEdges=0,collapses=0,reverseAttachments=0,reverseSides=0,terminalEdges=0,nonempty=0;
function checkForest(S,alive,m){
 const F=Array.from({length:m*m},()=>uf(m*m));
 for(let a=0;a<S.length;a++)if(alive[a]){
  const T=S[a];
  for(let i=0;i<4;i++){A(F[T[i]](T[(i+3)%4],T[(i+1)%4]),"current link forest");stageLinkEdges++}
 }
 stageForests++;
}
for(const m of [3,4])for(let mask=0;mask<(1<<(m*m));mask++){
 graphs++;
 let keep=mask;
 for(let a=0;a<m;a++)for(let b=0;b<m;b++)if(has(mask,m,a,b)&&badRoot(mask,m,a,b)){keep&=~(1<<(a*m+b));deletedRoots++}
 const S=squares(keep,m);
 rootSquares+=S.length;if(S.length)nonempty++;
 for(let i=0;i<S.length;i++)for(let j=i+1;j<S.length;j++){
  let q=S[i].filter(x=>S[j].includes(x));A(q.length<=2,"distinct rectangles share at most two labels");
  if(q.length===2){A(sides(S[i]).includes(ek(...q))&&sides(S[j]).includes(ek(...q)),"two shared labels form side");pairIntersections++}
 }
 const counts=new Map(),initial=new Set();
 for(const T of S)for(const e of sides(T)){counts.set(e,(counts.get(e)||0)+1);initial.add(e)}
 const edges=new Set(initial),alive=Array(S.length).fill(true),steps=[];
 checkForest(S,alive,m);
 while(steps.length<S.length){
   let found=false;
   for(let i=0;i<S.length&&!found;i++)if(alive[i]){
     const es=sides(S[i]);for(let j=0;j<4;j++)if(counts.get(es[j])===1){
       A(edges.has(es[j]),"free side exists");
       steps.push([i,j]);alive[i]=false;edges.delete(es[j]);
       for(const e of es)counts.set(e,counts.get(e)-1);
       checkForest(S,alive,m);collapses++;found=true;break;
     }
   }
   A(found,"free square at every nonempty stage");
 }
 terminalEdges+=edges.size;
 for(let k=steps.length-1;k>=0;k--){
   const [i,j]=steps[k],T=S[i],es=sides(T);
   A(!edges.has(es[j])&&new Set(T).size===4,"new edge absent and path simple");
   for(let l=0;l<4;l++)if(l!==j){A(edges.has(es[l]),"three attachment sides already embedded");reverseSides++}
   edges.add(es[j]);alive[i]=true;
   for(const e of es)counts.set(e,counts.get(e)+1);
   checkForest(S,alive,m);reverseAttachments++;
 }
 A(edges.size===initial.size&&Array.from(initial).every(e=>edges.has(e))&&alive.every(Boolean),"reverse exactly recovers original square complex");
}
console.log(JSON.stringify({graphs,deletedRoots,rootSquares,pairIntersections,nonempty,stageForests,stageLinkEdges,collapses,reverseAttachments,reverseSides,terminalEdges},null,2));
