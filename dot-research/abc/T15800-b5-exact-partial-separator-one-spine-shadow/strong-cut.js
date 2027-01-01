
"use strict";
const assert=(x,m)=>{if(!x)throw Error(m)};
function cutData(n,H,u,v){
 assert(u<v,"ordered endpoints");
 const M=Array.from({length:n},()=>new Uint8Array(n));for(let[a,b]of H)M[a][b]=M[b][a]=1;
 assert(M[u][v],"separator demand");
 const L=Array.from({length:v-u-1},(_,i)=>u+i+1),R=[...Array.from({length:u},(_,i)=>u-i-1),...Array.from({length:n-v-1},(_,i)=>n-i-1)];
 // R runs from u backwards around the circle to v, same u->v orientation as L.
 let E=[],id=new Map;
 for(let i=0;i<L.length;i++)for(let j=0;j<R.length;j++)if(M[L[i]][R[j]]){let k=E.length;id.set(i+","+j,k);E.push({i,j,x:L[i],y:R[j],allowed:[!!M[L[i]][v]&&!!M[R[j]][u],!!M[R[j]][v]&&!!M[L[i]][u]]})}
 return {n,H,u,v,M,L,R,E,id}
}
function formula(D){
 let {M,L,R,E,id,u,v}=D,C=[],forbid=(a,b)=>C.push([a^1,b^1]),force=a=>C.push([a,a]),imp=(a,b)=>C.push([a^1,b]);
 for(let k=0;k<E.length;k++){
  let e=E[k],{i,j,x,y,allowed}=e;
  for(let s=0;s<2;s++)if(!allowed[s])force(2*k+(s^1));
  // L->R monotone: earlier finite A_L, later finite B_R.
  for(let i0=0;i0<i;i0++)if(M[L[i0]][v]){
   let g=id.get(i0+","+j);if(g===undefined)force(2*k+1);else imp(2*k,2*g)
  }
  for(let j0=j+1;j0<R.length;j0++)if(M[R[j0]][u]){
   let g=id.get(i+","+j0);if(g===undefined)force(2*k+1);else imp(2*k,2*g)
  }
  // R->L monotone: earlier finite A_R, later finite B_L.
  for(let j0=0;j0<j;j0++)if(M[R[j0]][v]){
   let g=id.get(i+","+j0);if(g===undefined)force(2*k);else imp(2*k+1,2*g+1)
  }
  for(let i0=i+1;i0<L.length;i0++)if(M[L[i0]][u]){
   let g=id.get(i0+","+j);if(g===undefined)force(2*k);else imp(2*k+1,2*g+1)
  }
 }
 for(let i=0;i<E.length;i++)for(let j=0;j<E.length;j++){
  let a=E[i],b=E[j]; // a.x -> a.y, b.y -> b.x
  if(!M[b.x][a.x]&&!M[a.y][b.y])forbid(2*i,2*j+1);
 }
 return C;
}
function sat(n,C){
 let A=Array.from({length:2*n},()=>[]),B=A.map(()=>[]);
 const edge=(a,b)=>{A[a].push(b);B[b].push(a)};
 for(let[a,b]of C){edge(a^1,b);edge(b^1,a)}
 let seen=new Set(),order=[];function dfs(v){if(seen.has(v))return;seen.add(v);for(let w of A[v])dfs(w);order.push(v)}
 for(let i=0;i<2*n;i++)dfs(i);let comp=Array(2*n).fill(-1),p=0;
 function dfs2(v){if(comp[v]>=0)return;comp[v]=p;for(let w of B[v])dfs2(w)}
 for(let v of order.reverse())if(comp[v]<0){dfs2(v);p++}
 if(Array.from({length:n},(_,i)=>i).some(i=>comp[2*i]===comp[2*i+1]))return null;
 let X=Array.from({length:n},(_,i)=>comp[2*i]>comp[2*i+1]?0:1);
 assert(C.every(([a,b])=>X[a>>1]===(a&1)||X[b>>1]===(b&1)),"assignment");
 return X
}
// Independent endpoint-DAG oracle: no staircase clauses or cycle-shortening logic.
function endpoints(D,X){
 const {n,M,L,R,E,u,v,id}=D,V=Array.from({length:2*n},()=>[]),active=new Set;
 const a=x=>2*x,b=x=>2*x+1,add=(p,q)=>{if(active.has(p)&&active.has(q))V[p].push(q)};
 for(let x of L.concat(R)){if(M[x][v])active.add(a(x));if(M[x][u])active.add(b(x));}
 for(let k=0;k<E.length;k++)if(!E[k].allowed[X[k]])return null;
 for(let side of [L,R]){
  for(let k of [a,b]){let Z=side.map(k).filter(x=>active.has(x));for(let i=1;i<Z.length;i++)add(Z[i-1],Z[i])}
  for(let x of side)for(let y of side)if(!M[x][y])add(b(x),a(y))
 }
 for(let i=0;i<L.length;i++)for(let j=0;j<R.length;j++){
  let x=L[i],y=R[j],k=id.get(i+","+j);
  if(k!==undefined&&X[k]===0)add(a(x),b(y));else add(b(y),a(x));
  if(k!==undefined&&X[k]===1)add(a(y),b(x));else add(b(x),a(y));
 }
 let deg=Array(2*n).fill(0);for(let x of active)for(let y of V[x])deg[y]++;
 let Q=[...active].filter(x=>!deg[x]),rank=Array(2*n).fill(-1);
 for(let i=0;i<Q.length;i++){rank[Q[i]]=i+1;for(let y of V[Q[i]])if(!--deg[y])Q.push(y)}
 if(Q.length!==active.size)return null;
 let I=Array(n).fill(null);for(let x of L.concat(R))I[x]=[rank[b(x)]<0?0:rank[b(x)],rank[a(x)]<0?2*n+1:rank[a(x)]];
 assert(L.concat(R).every(x=>I[x][0]<I[x][1]),"nonempty");
 for(let x of L.concat(R))for(let y of L.concat(R))if(!M[x][y])assert(I[x][0]<I[y][1]&&I[y][0]<I[x][1],"overlap nondemand");
 for(let k=0;k<E.length;k++){let {x,y}=E[k];assert(X[k]===0?I[x][1]<I[y][0]:I[y][1]<I[x][0],"cross orient")}
 return I
}

function height(D,X){
 const {n,M,L,R,E,u,v,id}=D,V=Array.from({length:2*n+2},()=>[]),active=new Set([2*n,2*n+1]),start=2*n,end=2*n+1;
 const a=x=>2*x,b=x=>2*x+1,add=(p,q,w)=>{if(active.has(p)&&active.has(q))V[p].push([q,w])};
 for(let x of L.concat(R)){if(M[x][v])active.add(a(x));if(M[x][u])active.add(b(x))}
 for(let i=0;i<E.length;i++)if(!E[i].allowed[X[i]])return null;
 add(start,end,1);for(let x of L.concat(R)){add(start,a(x),1);add(start,b(x),0);add(a(x),end,0);add(b(x),end,1)}
 for(let side of [L,R]){
  for(let k of [a,b]){let Z=side.map(k).filter(x=>active.has(x));for(let i=1;i<Z.length;i++)add(Z[i-1],Z[i],0)}
  for(let x of side)for(let y of side)if(!M[x][y])add(b(x),a(y),1)
 }
 for(let i=0;i<L.length;i++)for(let j=0;j<R.length;j++){
  let x=L[i],y=R[j],k=id.get(i+","+j);
  if(k!==undefined&&X[k]===0)add(a(x),b(y),0);else add(b(y),a(x),1);
  if(k!==undefined&&X[k]===1)add(a(y),b(x),0);else add(b(x),a(y),1);
 }
 let deg=Array(V.length).fill(0),Z=Array(V.length).fill(0);for(let x of active)for(let [y,w]of V[x])deg[y]++;
 let Q=[...active].filter(x=>!deg[x]);for(let i=0;i<Q.length;i++)for(let[y,w]of V[Q[i]]){Z[y]=Math.max(Z[y],Z[Q[i]]+w);if(!--deg[y])Q.push(y)}
 if(Q.length!==active.size)return null;
 return {height:Z[end]-1,positions:Z};
}
function sharp(k){
 let n=2*k+2,u=0,v=k+1,edges=[[u,v]],L=Array.from({length:k},(_,i)=>i+1),R=Array.from({length:k},(_,i)=>2*k+1-i);
 for(let x of L)edges.push([x,v]);for(let y of R)edges.push([u,y]);for(let i=0;i<k;i++)for(let j=i;j<k;j++)edges.push([L[i],R[j]]);
 let D=cutData(n,edges,u,v),C=formula(D),X=sat(D.E.length,C),Z=height(D,X);
 assert(X&&X.every(x=>x===0)&&Z.height===k,"sharp cut height");
 return {k,n,edges:edges.length,height:Z.height};
}
function run(mode="default"){
 let rr=0x123abc45;function R(n){rr^=rr<<13;rr^=rr>>>17;rr^=rr<<5;return(rr>>>0)%n}
 let st={graphs:0,cuts:0,yes:0,no:0,assignments:0,oracleYes:0,localPass:0,cutRejectedLocalPass:0},ex=null;
 for(let q=0;q<(mode==="small"?150:1800);q++){
  let n=4+R(5),H=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(R(100)<25+R(55))H.push([i,j]);st.graphs++;
  let M=new Set(H.map(e=>e.join(","))),has=(a,b)=>M.has(Math.min(a,b)+","+Math.max(a,b));
  const crosses=(a,b,c,d)=>a!==c&&a!==d&&b!==c&&b!==d&&((a<c&&c<b)!==(a<d&&d<b));
  let local=true;for(let[a,b]of H)for(let[c,d]of H)if(crosses(a,b,c,d)&&!((has(a,c)&&has(b,d))||(has(a,d)&&has(b,c))))local=false;
  st.localPass+=+local;let reject=false;
  for(let[u,v]of H){
   let D=cutData(n,H,u,v),C=formula(D),X=sat(D.E.length,C);st.cuts++;st.yes+=+(X!==null);st.no+=+(X===null);reject||=X===null;
   if(X!==null)assert(endpoints(D,X),"sat oracle");
   let y=0;for(let z=0;z<2**D.E.length;z++){
    let X=D.E.map((_,i)=>z>>i&1),s=C.every(([a,b])=>X[a>>1]===(a&1)||X[b>>1]===(b&1)),t=!!endpoints(D,X);
    st.assignments++;st.oracleYes+=+t;y+=+t;assert(s===t,"orientation oracle disagreement");assert(t===(height(D,X)!==null),"weighted height feasibility");
   }assert((X!==null)===(y>0),"existence oracle");
   if(local&&X===null&&!ex)ex={n,H,cut:[u,v],E:D.E,C}
  }
  if(local&&reject)st.cutRejectedLocalPass++;
 }
 return{st,ex,sharp:[1,2,3,5,10,20,40].map(sharp)}
}

function strongFormula(D){
 const {M,L,R,E,id,u,v}=D,C=formula(D),force=a=>C.push([a,a]),imp=(a,b)=>C.push([a^1,b]);
 let impossible=false,merges=0,groups=[];
 function side(V){
  let A=V.filter(x=>M[x][v]),B=V.filter(x=>M[x][u]),ufA=A.map((_,i)=>i),ufB=B.map((_,i)=>i);
  function find(U,i){while(U[i]!==i){U[i]=U[U[i]];i=U[i]}return i}
  function mergeRange(U,S,x,y){let i=S.indexOf(x),j=S.indexOf(y);assert(i>=0&&j>=i,"tie endpoints");for(let k=i+1;k<=j;k++){let a=find(U,i),b=find(U,k);if(a!==b){U[b]=a;merges++}}}
  for(let i=0;i<V.length;i++)for(let j=i+1;j<V.length;j++){
   let x=V[i],y=V[j];
   if(!M[x][y]&&M[x][v]&&M[y][u]){
    if(!M[y][v]||!M[x][u]){impossible=true;continue}
    mergeRange(ufA,A,x,y);mergeRange(ufB,B,x,y)
   }
  }
  let ga=new Map,gb=new Map;for(let i=0;i<A.length;i++){let j=find(ufA,i),W=ga.get(j)||[];W.push(A[i]);ga.set(j,W)}for(let i=0;i<B.length;i++){let j=find(ufB,i),W=gb.get(j)||[];W.push(B[i]);gb.set(j,W)}
  return {A:[...ga.values()],B:[...gb.values()]}
 }
 let l=side(L),r=side(R);
 function eqChoices(V,W,forward,left){
  // V tied alpha group for forward outgoing or tied beta group for incoming; W opposite roots
  for(let y of W){
   let ids=V.map(x=>left?id.get(L.indexOf(x)+","+R.indexOf(y)):id.get(L.indexOf(y)+","+R.indexOf(x)));
   let bit=+(forward!==left),P=ids.filter(x=>x!==undefined);
   if(P.length!==ids.length){for(let k of P)force(2*k+(bit^1));continue}
   // All must choose the tied orientation together (equivalence).
   for(let i=1;i<P.length;i++){imp(2*P[0]+bit,2*P[i]+bit);imp(2*P[i]+bit,2*P[0]+bit)}
  }
 }
 for(let V of l.A)if(V.length>1)eqChoices(V,R,true,true);
 for(let V of l.B)if(V.length>1)eqChoices(V,R,false,true);
 for(let V of r.A)if(V.length>1)eqChoices(V,L,true,false);
 for(let V of r.B)if(V.length>1)eqChoices(V,L,false,false);
 return{C,impossible,merges,groups:{l,r}}
}
function strongEndpoint(D,X,S){
 if(S.impossible)return false;
 const {M,L,R,E,n,u,v}=D,{l,r}=S.groups,seq=[l.A,l.B,r.A,r.B],a=Array(n).fill(-1),b=Array(n).fill(-1),V=[];
 for(let k=0;k<4;k++)for(let G of seq[k]){let j=V.length;V.push([]);for(let x of G)(k%2?b:a)[x]=j}
 const add=(x,y)=>{if(x>=0&&y>=0)V[x].push(y)};
 for(let k=0;k<4;k++)for(let i=1;i<seq[k].length;i++)add((k%2?b:a)[seq[k][i-1][0]],(k%2?b:a)[seq[k][i][0]]);
 for(let x of L.concat(R))for(let y of L.concat(R))if(!M[x][y])add(b[x],a[y]);
 for(let k=0;k<E.length;k++)if(!E[k].allowed[X[k]])return false;
 for(let i=0;i<L.length;i++)for(let j=0;j<R.length;j++){
  let x=L[i],y=R[j],k=D.id.get(i+","+j);
  if(k!==undefined&&X[k]===0)add(a[x],b[y]);else add(b[y],a[x]);
  if(k!==undefined&&X[k]===1)add(a[y],b[x]);else add(b[x],a[y]);
 }
 let deg=Array(V.length).fill(0);for(let O of V)for(let y of O)deg[y]++;let Q=deg.map((v,i)=>v===0?i:-1).filter(i=>i>=0);for(let i=0;i<Q.length;i++)for(let y of V[Q[i]])if(!--deg[y])Q.push(y);
 return Q.length===V.length;
}
function runStrong(mode="default"){
 let rr=0x1794ac43;function R(n){rr^=rr<<13;rr^=rr>>>17;rr^=rr<<5;return(rr>>>0)%n}
 let st={stocks:0,cuts:0,weakYes:0,strongYes:0,impossibleMasks:0,merges:0,assignments:0,oracleYes:0,locallyPass:0,strongRejectLocalPass:0},ex=null;
 for(let z=0;z<(mode==="small"?160:2200);z++){
  let n=4+R(5),H=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(R(100)<25+R(55))H.push([i,j]);st.stocks++;
  let M=new Set(H.map(e=>e.join(","))),has=(a,b)=>M.has(Math.min(a,b)+","+Math.max(a,b)),cross=(a,b,c,d)=>a!==c&&a!==d&&b!==c&&b!==d&&((a<c&&c<b)!==(a<d&&d<b)),J=true;
  for(let[a,b]of H)for(let[c,d]of H)if(cross(a,b,c,d)&&!((has(a,c)&&has(b,d))||(has(a,d)&&has(b,c))))J=false;
  st.locallyPass+=+J;
  let reject=false;
  for(let[u,v]of H){
   let D=cutData(n,H,u,v),S=strongFormula(D),weak=sat(D.E.length,formula(D))!==null,strong=!S.impossible&&sat(D.E.length,S.C)!==null;
   st.cuts++;st.merges+=S.merges;st.impossibleMasks+=+S.impossible;st.weakYes+=+weak;st.strongYes+=+strong;reject||=!strong;
   let y=0;for(let k=0;k<2**D.E.length;k++){let X=D.E.map((_,i)=>k>>i&1),a=!S.impossible&&S.C.every(([a,b])=>X[a>>1]===(a&1)||X[b>>1]===(b&1)),b=strongEndpoint(D,X,S);assert(a===b,"strong formula vs tied endpoint graph");y+=+b;st.assignments++;st.oracleYes+=+b;}
   assert(strong===(y>0),"strong solution");
   if(J&&weak&&!strong&&!ex)ex={n,H,cut:[u,v],S}
  }if(J&&reject)st.strongRejectLocalPass++
 }
 return{st,ex}
}
if(typeof module!=="undefined"&&require.main===module)console.log(JSON.stringify(runStrong(process.argv[2]||"default")));
module.exports={cutData,formula,sat,strongFormula,strongEndpoint,runStrong};
