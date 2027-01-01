
"use strict";
const {cutData,height,sat,formula}=require("./cut-interval.js");
const assert=(x,m)=>{if(!x)throw Error(m)};
function dpHeight(D,witness=false){
 const {n,M,L,R,E,u,v}=D,seq=[L.filter(x=>M[x][v]),L.filter(x=>M[x][u]),R.filter(x=>M[x][v]),R.filter(x=>M[x][u])],len=seq.map(a=>a.length),N=len.map(x=>x+1);
 let stride=[N[1]*N[2]*N[3],N[2]*N[3],N[3],1],size=N.reduce((a,b)=>a*b,1),states=Array(size),good=new Uint8Array(size),dist=new Int32Array(size),prev=new Int32Array(size);dist.fill(1e9);prev.fill(-2);
 const enc=s=>s.reduce((a,b,i)=>a+b*stride[i],0),dec=i=>stride.map((r,k)=>Math.floor(i/r)%N[k]),ap=Array(n).fill(null),bp=Array(n).fill(null);
 for(let k of [0,1,2,3])for(let j=0;j<len[k];j++)(k%2?bp:ap)[seq[k][j]]=[k,j+1];
 const active=(s,x)=>(!bp[x]||s[bp[x][0]]>=bp[x][1])&&(!ap[x]||s[ap[x][0]]<ap[x][1]);
 for(let i=0;i<size;i++){let s=dec(i);states[i]=s;good[i]=+E.every(({x,y})=>!(active(s,x)&&active(s,y)))}
 let full=enc(len);if(!good[0]||!good[full])return {height:null,states:size,transitions:0,witness:null};
 // For each newly placed alpha range, strict predecessor lower-endpoint prefix thresholds.
 function ranges(k){
  let req=seq[k].map(y=>{let q=[0,0];for(let x of L.concat(R))if(!M[x][y]&&bp[x]){let [z,j]=bp[x];q[(z-1)>>1]=Math.max(q[(z-1)>>1],j)}return q});
  let tab=Array.from({length:req.length+1},()=>Array(req.length+1));
  for(let i=0;i<=req.length;i++){let a=0,b=0;tab[i][i]=[0,0];for(let j=i+1;j<=req.length;j++){a=Math.max(a,req[j-1][0]);b=Math.max(b,req[j-1][1]);tab[i][j]=[a,b]}}
  return tab
 }
 const R0=ranges(0),R2=ranges(2);
 // Level 0 may place only lower endpoints, any prefixes. No upper here.
 for(let b0=0;b0<=len[1];b0++)for(let b1=0;b1<=len[3];b1++){
  let i=enc([0,b0,0,b1]);if(good[i]){dist[i]=0;prev[i]=-1}
 }
 let best=1e9,bestState=-1,transitions=0;
 for(let i=0;i<size;i++){
  if(dist[i]>=best||!good[i])continue;
  let s=states[i];
  // Final level r+1: all finite lowers already placed; place all remaining uppers together.
  if(s[1]===len[1]&&s[3]===len[3]){best=dist[i];bestState=i;continue}
  for(let a0=s[0];a0<=len[0];a0++)for(let a1=s[2];a1<=len[2];a1++){
   let p=R0[s[0]][a0],q=R2[s[2]][a1];
   if(s[1]<Math.max(p[0],q[0])||s[3]<Math.max(p[1],q[1]))continue;
   for(let b0=s[1];b0<=len[1];b0++)for(let b1=s[3];b1<=len[3];b1++){
    let j=enc([a0,b0,a1,b1]);if(j===i||!good[j])continue;transitions++;
    if(dist[i]+1<dist[j]){dist[j]=dist[i]+1;prev[j]=i}
   }
  }
 }
 if(bestState<0)return {height:null,states:size,transitions,witness:null};
 let path=[];for(let i=bestState;i>=0;i=prev[i])path.push(states[i]);path.reverse();assert(path.length===best+1,"DP backpointer length");
 let al=Array(n).fill(best+2),be=Array(n).fill(-1);
 for(let i=0;i<path.length;i++){let s=i?path[i-1]:[0,0,0,0],t=path[i];for(let k=0;k<4;k++)for(let j=s[k];j<t[k];j++)(k%2?be:al)[seq[k][j]]=i;}
 let s=path.at(-1);for(let k of [0,2])for(let j=s[k];j<len[k];j++)al[seq[k][j]]=best+1;
 for(let x of L.concat(R))for(let y of L.concat(R))if(!M[x][y])assert(be[x]<al[y],"DP strict overlap");
 let X=E.map(({x,y})=>{let a=al[x]<=be[y],b=al[y]<=be[x];assert(a!==b,"DP distinct cross orientation");return a?0:1});
 let W=height(D,X);assert(W&&W.height===best,"DP minimal orientation height");
 return{height:best,states:size,transitions,witness:witness?{al,be,X,path}:null}
}

function dpHeightFast(D,witness=false){
 const {n,M,L,R,E,u,v}=D,seq=[L.filter(x=>M[x][v]),L.filter(x=>M[x][u]),R.filter(x=>M[x][v]),R.filter(x=>M[x][u])],len=seq.map(a=>a.length),p=len[1],q=len[3],width=q+1,size=(p+1)*width;
 let ap=Array(n).fill(null),bp=Array(n).fill(null);
 for(let k=0;k<4;k++)for(let j=0;j<len[k];j++)(k%2?bp:ap)[seq[k][j]]=[k>>1,j+1];
 // Cumulative maximal strict lower prerequisites per finite upper prefix.
 const req=[0,2].map(k=>{let R=[[0,0]],a=0,b=0;for(let y of seq[k]){for(let x of L.concat(D.R))if(!M[x][y]&&bp[x]){let [z,j]=bp[x];if(z===0)a=Math.max(a,j);else b=Math.max(b,j)}
    R.push([a,b])}return R});
 function f(s,t){return req.map(A=>{let k=0;while(k+1<A.length&&A[k+1][0]<=s&&A[k+1][1]<=t)k++;return k})}
 // uppers a,b placed; derive threshold table for new lower counts i,j.
 function threshold(a,b){
  let W=Array(p+1).fill(q+1),A=[a,b];
  const unfinished=x=>!ap[x]||ap[x][1]>A[ap[x][0]];
  for(let {x,y}of E)if(unfinished(x)&&unfinished(y)){
   let i=bp[x]?bp[x][1]:0,j=bp[y]?bp[y][1]:0;W[i]=Math.min(W[i],j)
  }
  for(let i=1;i<=p;i++)W[i]=Math.min(W[i],W[i-1]);return W
 }
 let start=threshold(0,0),finish=threshold(len[0],len[2]),dist=new Int32Array(size),prev=new Int32Array(size);dist.fill(1e9);prev.fill(-2);
 if(start[0]===0||q>=finish[p])return{height:null,states:size,transitions:0,witness:null};
 for(let i=0;i<=p;i++)for(let j=0;j<=q;j++)if(j<start[i]){dist[i*width+j]=0;prev[i*width+j]=-1}
 let transitions=0;
 for(let i=0;i<=p;i++)for(let j=0;j<=q;j++){
  let id=i*width+j;if(dist[id]>=1e9)continue;
  let [a,b]=f(i,j),W=threshold(a,b);
  for(let k=i;k<=p;k++)for(let l=j;l<=q&&l<W[k];l++){
   let to=k*width+l;if(to===id)continue;transitions++;
   if(dist[id]+1<dist[to]){dist[to]=dist[id]+1;prev[to]=id}
  }
 }
 let end=p*width+q,best=dist[end];if(best>=1e9)return{height:null,states:size,transitions,witness:null};
 let path=[];for(let id=end;id>=0;id=prev[id])path.push([Math.floor(id/width),id%width]);path.reverse();assert(path.length===best+1,"fast backpointer");
 let al=Array(n).fill(best+2),be=Array(n).fill(-1),oldB=[0,0],oldA=[0,0];
 for(let time=0;time<path.length;time++){
  let B=path[time],A=time===0?[0,0]:f(oldB[0],oldB[1]);
  for(let c=0;c<2;c++){for(let i=oldB[c];i<B[c];i++)be[seq[2*c+1][i]]=time;for(let i=oldA[c];i<A[c];i++)al[seq[2*c][i]]=time}
  oldB=B;oldA=A
 }
 for(let c=0;c<2;c++)for(let i=oldA[c];i<len[2*c];i++)al[seq[2*c][i]]=best+1;
 for(let x of L.concat(R))for(let y of L.concat(R))if(!M[x][y])assert(be[x]<al[y],"fast strict overlap");
 let X=E.map(({x,y})=>{let a=al[x]<=be[y],b=al[y]<=be[x];assert(a!==b,"fast orient");return a?0:1});
 let W=height(D,X);assert(W&&W.height===best,"fast witness height");
 return{height:best,states:size,transitions,witness:witness?{al,be,X,path}:null}
}
function run(mode="default"){
 let rr=0x7be1299a;function R(n){rr^=rr<<13;rr^=rr>>>17;rr^=rr<<5;return(rr>>>0)%n}
 let st={graphs:0,cuts:0,assignments:0,feasible:0,states:0,transitions:0,fastStates:0,fastTransitions:0,heightSum:0,maxHeight:0},examples=[];
 for(let q=0;q<(mode==="small"?160:2000);q++){
  let n=3+R(6),H=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(R(100)<20+R(65))H.push([i,j]);st.graphs++;
  for(let[u,v]of H){
   let D=cutData(n,H,u,v),P=dpHeight(D),F=dpHeightFast(D),best=null;st.cuts++;st.states+=P.states;st.transitions+=P.transitions;st.fastStates+=F.states;st.fastTransitions+=F.transitions;assert(P.height===F.height,'fast DP vs four-prefix DP');
   for(let z=0;z<2**D.E.length;z++){let X=D.E.map((_,i)=>z>>i&1),Q=height(D,X);st.assignments++;if(Q&&(best===null||Q.height<best))best=Q.height}
   assert(P.height===best,"DP vs exhaustive orientations weighted DAG");
   assert((P.height!==null)===(sat(D.E.length,formula(D))!==null),"DP vs orientation SAT");
   if(best!==null){st.feasible++;st.heightSum+=best;if(best>st.maxHeight){st.maxHeight=best;examples.push({n,H,u,v,best,DP:dpHeight(D,true),fast:dpHeightFast(D,true)})}}
  }
 }
 let sharp=[];
 for(let k of [1,2,3,5,10,20,40]){
  let n=2*k+2,u=0,v=k+1,L=Array.from({length:k},(_,i)=>i+1),Y=Array.from({length:k},(_,i)=>2*k+1-i),H=[[u,v],...L.map(x=>[x,v]),...Y.map(y=>[u,y])];for(let i=0;i<k;i++)for(let j=i;j<k;j++)H.push([L[i],Y[j]]);
  let D=cutData(n,H,u,v),Q=dpHeight(D),F=dpHeightFast(D);assert(Q.height===k&&F.height===k,"sharp DP");sharp.push({k,...Q,fast:F})
 }
 return{st,sharp,examples}
}
if(typeof module!=="undefined"&&require.main===module)console.log(JSON.stringify(run(process.argv[2]||"default")));
module.exports={dpHeight,dpHeightFast,run};
