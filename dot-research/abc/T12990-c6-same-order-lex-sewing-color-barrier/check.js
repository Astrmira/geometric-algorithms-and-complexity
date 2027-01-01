
// Node.js exact integer replay; no packages.
function assert(ok,msg){if(!ok)throw new Error(msg)}
function* comb(n,k,st=0,pre=[]){if(!k){yield pre;return}for(let i=st;i<=n-k;i++)yield*comb(n,k-1,i+1,[...pre,i])}
const abs=x=>x<0n?-x:x,sgn=x=>x<0n?-1:x>0n?1:0
function det(A){
 A=A.map(r=>r.slice()); let s=1n,p=1n,n=A.length
 for(let k=0;k<n-1;k++){let i=k;while(i<n&&A[i][k]===0n)i++;if(i===n)return 0n;
 if(i!==k){[A[i],A[k]]=[A[k],A[i]];s=-s}let q=A[k][k];
 for(i=k+1;i<n;i++){for(let j=k+1;j<n;j++){const v=A[i][j]*q-A[i][k]*A[k][j];assert(v%p===0n,"Bareiss");A[i][j]=v/p}A[i][k]=0n}p=q}
 return s*A[n-1][n-1]
}
const orient=P=>det(P.map(p=>[1n,...p]))
const power=P=>det(P.map(p=>[1n,...p,p.reduce((s,v)=>s+v*v,0n)]))
const edge=(a,b)=>a<b?a+":"+b:b+":"+a
let counts={banks:0,convexBanks:0,interiorBanks:0,prefixGraphs:0,graphEdges:0,lexSigns:0,kSigns:0,hullPrefixes:0,hullFacets:0,facetHit:0,deletedLabels:0,delaunayPrefixes:0,delaunayTets:0,tetHit:0,persistedTets:0,peakBits:0}
function lift(A,signs,useK=false){
 const d=A[0].length,P=[]
 for(let j=0;j<A.length;j++){
 let h=0n,V=[]
 if(j>=d+1){
  h=1n
  for(const I of comb(j,d+1)){
   const a=orient(I.map(i=>A[i]));assert(a!==0n,"base GP")
   const b=orient([...I.map(i=>P[i]),[...A[j],0n]])
   h=h>abs(b)/abs(a)+1n?h:abs(b)/abs(a)+1n
   V.push([I,sgn(a)])
  }
  if(useK&&j>=d+2){
   const old=Array.from(comb(j,d+2)),D=old.map(I=>sgn(orient(I.map(i=>P[i]))))
   while(old.some((I,k)=>D[k]*sgn(power([...I.map(i=>P[i]),[...A[j],BigInt(signs[j])*h]]))!==1)){h*=2n;assert(h.toString(2).length<20000,"height runaway")}
   for(let k=0;k<old.length;k++){assert(D[k]*sgn(power([...old[k].map(i=>P[i]),[...A[j],BigInt(signs[j])*h]]))===1,"K sign");counts.kSigns++}
  }
  h*=BigInt(signs[j])
 }
 P.push([...A[j],h])
 for(const [I,s] of V){assert(sgn(orient([...I.map(i=>P[i]),P[j]]))===s*signs[j],"lex sign");counts.lexSigns++}
 counts.peakBits=Math.max(counts.peakBits,abs(h).toString(2).length)
 }
 return P
}
function hull(P,j=P.length){const d=P[0].length,F=[]
 for(const I of comb(j,d)){let s=0,good=true;const rows=I.map(i=>P[i]);
 for(let v=0;v<j;v++)if(!I.includes(v)){const t=sgn(orient([...rows,P[v]]));assert(t!==0,"GP hull");if(s!==0&&s!==t)good=false;s=t}
 if(good)F.push(I)}
 return F
}
function graph(A){const G=new Set([edge(0,1)]),birth=Array(A.length).fill(0);birth[1]=1
 for(let j=3;j<=A.length;j++){
  for(const [a,b] of hull(A,j)){let e=edge(a,b);if(!G.has(e)){assert(b===j-1,"new old-old edge");birth[b]++;G.add(e)}}
  assert(birth[j-1]<=2,"2 degeneracy");counts.prefixGraphs++
 }
 const c=Array(A.length).fill(-1);for(let j=0;j<A.length;j++){const gone=new Set();for(let i=0;i<j;i++)if(G.has(edge(i,j)))gone.add(c[i]);for(let k=0;k<3;k++)if(!gone.has(k)){c[j]=k;break}assert(c[j]>=0,"3color")}
 for(const e of G){const [a,b]=e.split(":").map(Number);assert(c[a]!==c[b],"bad color")}
 counts.graphEdges+=G.size;return {G,c,birth}
}
function hit(F,G,c){const ix=F.some((a,i)=>F.slice(i+1).some(b=>G.has(edge(a,b))));assert(ix,"facet not hit");assert(new Set(F.map(i=>c[i])).size>=2,"facet mono");}
function checkHulls(P,G,c){const d=P[0].length;
 for(let j=d+1;j<=P.length;j++){const F=hull(P,j),vs=new Set(F.flat());counts.deletedLabels+=j-vs.size;counts.hullPrefixes++;
 for(const x of F){hit(x,G,c);counts.hullFacets++;counts.facetHit++}
 const col=[0,0,0];for(const i of vs)col[c[i]]++;assert(Math.max(...col)>=Math.ceil(vs.size/3),"independence lower");
 }}
function del(P,j){const F=[]
 for(const I of comb(j,4)){const rows=I.map(i=>P[i]),s=sgn(orient(rows));assert(s!==0,"Delaunay GP");let good=true;
 for(let v=0;v<j;v++)if(!I.includes(v)){const t=s*sgn(power([...rows,P[v]]));assert(t!==0,"cosphere");if(t<0)good=false}
 if(good)F.push(I)}
 return F
}
function checkDel(P,G,c){let old=new Set();for(let j=4;j<=P.length;j++){const F=del(P,j),newset=new Set(F.map(I=>I.join(":")));for(const e of old){assert(newset.has(e),"old tetra lost");counts.persistedTets++}
 for(const I of F){hit(I,G,c);counts.delaunayTets++;counts.tetHit++}counts.delaunayPrefixes++;old=newset}}
let seed=674633;function R(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
function perm(A){A=A.slice();for(let i=A.length-1;i>0;i--){const j=R(i+1);[A[i],A[j]]=[A[j],A[i]]}return A}
function planar(n,cvx){
 if(cvx)return perm(Array.from({length:n},(_,i)=>[BigInt(i-5),BigInt((i-5)**2)]))
 const A=[];while(A.length<n){let p=[BigInt(R(91)-45),BigInt(R(91)-45)];if(A.some(x=>String(x)===String(p)))continue;
 if(Array.from(comb(A.length,2)).some(I=>orient([...I.map(i=>A[i]),p])===0n))continue;A.push(p)}return A
}
let banks=[];for(let n=5;n<=12;n++)for(const cvx of [true,false])for(let b=0;b<3;b++){
 let A=planar(n,cvx),{G,c,birth}=graph(A),s=Array.from({length:n},()=>R(2)?1:-1),t=Array.from({length:n},()=>R(2)?1:-1),u=Array.from({length:n},()=>R(2)?1:-1)
 // Make signs genuinely variable, not LCG parity alternation.
 s=s.map((_,i)=>i%3===0?1:R(7)<3?-1:1);t=t.map((_,i)=>R(11)<5?1:-1);u=u.map((_,i)=>R(13)<6?1:-1)
 if(b===0){s.fill(1);t.fill(1)}if(b===1){s.fill(-1);t.fill(1)}
 const P=lift(A,s,true),Q=lift(P,t,false);checkHulls(P,G,c);checkHulls(Q,G,c);checkDel(P,G,c)
 if(n>=6&&b===2){const W=lift(Q,u,false);checkHulls(W,G,c)}
 counts.banks++;if(cvx)counts.convexBanks++;else counts.interiorBanks++;
 const F=hull(Q),vs=new Set(F.flat()),color=[0,0,0];for(let i of vs)color[c[i]]++
 banks.push({n,cvx,b,graphEdges:G.size,maxNew:Math.max(...birth),actualVertices:vs.size,facets:F.length,color,firstLiftDelaunay:del(P,n).length,s:s.join(","),t:t.join(",")})
}
console.log(JSON.stringify({counts,banks},null,2))
