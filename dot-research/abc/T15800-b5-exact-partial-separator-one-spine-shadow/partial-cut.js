
"use strict";
const {cutData}=require("./cut-interval.js");
const {shadow}=require("./cut-shadow.js");
const ck=(x,m)=>{if(!x)throw Error(m)};
function groups(D){
 const {L,R,M,u,v}=D;
 function side(V){
  let active=V.filter(x=>M[x][u]||M[x][v]),full=x=>M[x][u]&&M[x][v],U=active.map((_,i)=>i);
  function find(i){while(U[i]!==i){U[i]=U[U[i]];i=U[i]}return i}
  for(let i=0;i<active.length;i++)for(let j=i+1;j<active.length;j++){
   let x=active[i],y=active[j];
   if(!M[x][y]&&M[x][v]&&M[y][u]){
    if(!active.slice(i,j+1).every(full))return null;
    for(let k=i+1;k<=j;k++)U[find(k)]=find(i)
   }
  }
  let G=[];for(let i=0;i<active.length;i++){if(!G.length||find(i)!==find(i-1))G.push([]);G.at(-1).push(active[i])}
  return {A:G.filter(W=>M[W[0]][v]),B:G.filter(W=>M[W[0]][u])}
 }
 let l=side(L),r=side(R);return l&&r?[l.A,l.B,r.A,r.B]:null
}
function solvePartial(D,makeShadow=false){
 const {n,M,L,R,E,u,v}=D,seq=groups(D);if(!seq)return{height:null,reason:"forced full block contains partial mask",states:0,transitions:0};
 const len=seq.map(A=>A.length),p=len[1],q=len[3],width=q+1,size=(p+1)*width,ap=Array(n).fill(null),bp=Array(n).fill(null),order=new Map;
 for(let side of [L,R])for(let i=0;i<side.length;i++)order.set(side[i],i);
 for(let k=0;k<4;k++)for(let j=0;j<len[k];j++)for(let x of seq[k][j])(k%2?bp:ap)[x]=[k>>1,j+1];
 // For a newly placed upper, strict lower prerequisites must be previous, weak lower prereqs current.
 let req=[0,2].map(k=>{
  let T=[[0,0,0,0]],A=[0,0,0,0],side=k===0?L:R;
  for(let W of seq[k]){
   for(let y of W){
    for(let x of L.concat(R))if(!M[x][y]&&bp[x]){let [s,j]=bp[x];A[s]=Math.max(A[s],j)}
    for(let x of side)if(order.get(x)<order.get(y)&&bp[x]){let [s,j]=bp[x];A[2+s]=Math.max(A[2+s],j)}
   }T.push(A.slice())
  }return T
 });
 function f(s,t){return req.map(T=>{let i=0;while(i+1<T.length&&T[i+1][0]<=s[0]&&T[i+1][1]<=s[1]&&T[i+1][2]<=t[0]&&T[i+1][3]<=t[1])i++;return i})}
 function valid(A,B){const active=x=>(!bp[x]||bp[x][1]<=B[bp[x][0]])&&(!ap[x]||ap[x][1]>A[ap[x][0]]);return E.every(({x,y})=>!(active(x)&&active(y)))}
 let dist=new Int32Array(size),prev=new Int32Array(size);dist.fill(1e9);prev.fill(-2);
 if(!valid([0,0],[0,0])||!valid([len[0],len[2]],[p,q]))return{height:null,reason:"sentinel conflict",states:size,transitions:0};
 for(let i=0;i<=p;i++)for(let j=0;j<=q;j++)if(valid([0,0],[i,j])){dist[i*width+j]=0;prev[i*width+j]=-1}
 let transitions=0;
 for(let i=0;i<=p;i++)for(let j=0;j<=q;j++){
  let id=i*width+j;if(dist[id]>=1e9)continue;
  for(let k=i;k<=p;k++)for(let l=j;l<=q;l++){
   let to=k*width+l;if(to===id)continue;
   let A=f([i,j],[k,l]);if(!valid(A,[k,l]))continue;transitions++;
   if(dist[id]+1<dist[to]){dist[to]=dist[id]+1;prev[to]=id}
  }
 }
 let end=p*width+q,best=dist[end];if(best>=1e9)return{height:null,reason:"no prefix path",states:size,transitions};
 let path=[];for(let id=end;id>=0;id=prev[id])path.push([Math.floor(id/width),id%width]);path.reverse();ck(path.length===best+1,"backpointer");
 let al=Array(n).fill(best+2),be=Array(n).fill(-1),oldA=[0,0],oldB=[0,0];
 for(let t=0;t<path.length;t++){
  let B=path[t],A=t?f(oldB,B):[0,0];
  for(let c=0;c<2;c++){
   for(let i=oldB[c];i<B[c];i++)for(let x of seq[2*c+1][i])be[x]=t;
   for(let i=oldA[c];i<A[c];i++)for(let x of seq[2*c][i])al[x]=t
  }oldA=A;oldB=B
 }
 for(let c=0;c<2;c++)for(let i=oldA[c];i<len[2*c];i++)for(let x of seq[2*c][i])al[x]=best+1;
 // Verify stronger certificate directly and actual shadow if requested.
 for(let side of [L,R])for(let i=0;i<side.length;i++)for(let j=i+1;j<side.length;j++){
  let x=side[i],y=side[j];if(bp[x]&&ap[y])ck(be[x]<=al[y],"weak reverse");
  if(!M[x][y]&&ap[x]&&bp[y])for(let k=i;k<=j;k++){
   let z=side[k];if(ap[z]||bp[z])ck(ap[z]&&bp[z]&&al[z]===al[x]&&be[z]===be[y],"forced block")
  }
 }
 for(let x of L.concat(R))for(let y of L.concat(R))if(!M[x][y])ck(be[x]<al[y],"strict overlap");
 for(let x of L)for(let y of R)ck(!!M[x][y]===(al[x]<=be[y]||al[y]<=be[x]),"cross exact");
 let Q=null;if(makeShadow){let a=al.map((z,x)=>ap[x]?z:best+3),b=be;Q=shadow(n,u,v,a,b,best+2);
  ck(Q.H.every(([x,y])=>M[x][y]),"shadow subset permitted");
  let S=new Set(Q.H.map(e=>e.join(","))),has=(x,y)=>S.has(Math.min(x,y)+","+Math.max(x,y));
  for(let x of L.concat(R))ck(has(x,u)===!!M[x][u]&&has(x,v)===!!M[x][v],"shadow masks");
  for(let x of L)for(let y of R)ck(has(x,y)===!!M[x][y],"shadow cross");
 }
 return{height:best,states:size,transitions,al,be,path,shadow:Q};
}
// Independent integer weighted inequality optimizer for each fixed cross choice.
// Zero-weight cycles allowed; strictly positive cycle infeasible.
function orientationHeight(D,X){
 let seq=groups(D);if(!seq)return null;
 const {n,L,R,M,E,u,v,id}=D,a=Array(n).fill(-1),b=Array(n).fill(-1),V=[];
 for(let k=0;k<4;k++)for(let W of seq[k]){let j=V.length;V.push([]);for(let x of W)(k%2?b:a)[x]=j}
 let start=V.length;V.push([]);let end=V.length;V.push([]);
 let A=[];const add=(x,y,w)=>{if(x>=0&&y>=0)A.push([x,y,w])};
 for(let i=0;i<E.length;i++)if(!E[i].allowed[X[i]])return null;
 add(start,end,1);
 for(let x of L.concat(R)){add(start,a[x],1);add(start,b[x],0);add(a[x],end,0);add(b[x],end,1)}
 for(let k=0;k<4;k++)for(let i=1;i<seq[k].length;i++)add((k%2?b:a)[seq[k][i-1][0]],(k%2?b:a)[seq[k][i][0]],0);
 for(let side of [L,R]){
  for(let x of side)for(let y of side)if(!M[x][y])add(b[x],a[y],1);
  for(let i=0;i<side.length;i++)for(let j=i+1;j<side.length;j++)add(b[side[i]],a[side[j]],0)
 }
 for(let i=0;i<L.length;i++)for(let j=0;j<R.length;j++){
  let x=L[i],y=R[j],k=id.get(i+","+j);
  if(k!==undefined&&X[k]===0)add(a[x],b[y],0);else add(b[y],a[x],1);
  if(k!==undefined&&X[k]===1)add(a[y],b[x],0);else add(b[x],a[y],1);
 }
 let Z=Array(V.length).fill(0),changed=false;
 for(let t=0;t<V.length;t++){
  changed=false;for(let[x,y,w]of A)if(Z[y]<Z[x]+w){Z[y]=Z[x]+w;changed=true}
  if(!changed)return Z[end]-1;
 }
 return null
}
function run(mode="default"){
 let rr=0x6571aa3d;function R(n){rr^=rr<<13;rr^=rr>>>17;rr^=rr<<5;return(rr>>>0)%n}
 let st={graphs:0,cuts:0,assignments:0,feasible:0,states:0,transitions:0,shadowPaid:0,shadowEdges:0,removedOptional:0,maxHeight:0},ex=null,rej={};
 for(let z=0;z<(mode==="small"?160:2500);z++){
  let n=3+R(6),H=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(R(100)<20+R(65))H.push([i,j]);st.graphs++;
  for(let[u,v]of H){
   let D=cutData(n,H,u,v),P=solvePartial(D,true),best=null;st.cuts++;st.states+=P.states;st.transitions+=P.transitions;
   for(let k=0;k<2**D.E.length;k++){let X=D.E.map((_,i)=>k>>i&1),h=orientationHeight(D,X);st.assignments++;if(h!==null&&(best===null||h<best))best=h}
   ck(P.height===best,"partial DP vs exhaustive orientation weighted constraints");
   if(best===null){rej[P.reason]=(rej[P.reason]||0)+1;continue}
   st.feasible++;st.shadowPaid+=P.shadow.paid;st.shadowEdges+=P.shadow.H.length;st.removedOptional+=H.length-P.shadow.H.length;
   if(!ex||P.height>st.maxHeight){st.maxHeight=P.height;ex={n,H,u,v,P}}
  }
 }return{st,rej,ex}
}
if(typeof module!=="undefined"&&require.main===module)console.log(JSON.stringify(run(process.argv[2]||"default")));
module.exports={groups,solvePartial,orientationHeight,run};
