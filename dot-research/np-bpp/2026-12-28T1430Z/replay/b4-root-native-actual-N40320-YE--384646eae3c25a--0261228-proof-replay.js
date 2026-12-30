"use strict";
const data=INPUT;let V=[...new Set(data.types.map(x=>x[0]).filter(x=>BigInt(x)!==0n))].map(BigInt).sort((a,b)=>a<b?-1:a>b?1:0),U=V.filter(x=>!(x&(x-1n))),d=U.length;if(d!==data.rank)throw Error("rank");
let idx=V.map(x=>U.map((y,i)=>x&y?i:-1).filter(i=>i>=0));for(let j=0;j<V.length;j++)if(idx[j].reduce((x,i)=>x^U[i],0n)!==V[j])throw Error("basis");
let p=Array.from({length:d},(_,i)=>i),find=i=>p[i]===i?i:(p[i]=find(p[i]));for(let a of idx)for(let i of a.slice(1))p[find(i)]=find(a[0]);
let groups=new Map();for(let i=0;i<d;i++){let k=find(i);if(!groups.has(k))groups.set(k,{axes:[],labels:[]});groups.get(k).axes.push(i)}for(let j=0;j<V.length;j++)groups.get(find(idx[j][0])).labels.push(j);
const bits=(x,r)=>{let a=[];for(let i=0;i<r;i++)if(x>>i&1)a.push(i);return a},parity=x=>{let n=0;for(;x;x&=x-1)n^=1;return n};
const CAP=2000000;
function graphSearch(A,r){
 let n=A.length,k=n-r;if(r===0)return{status:"GRAPHIC",vertices:1,edges:A.map(()=>[0,0]),states:0,method:"all loops"};
 // A basis first, [I|R]
 if(A.slice(0,r).some((x,j)=>x!==(1<<j)))throw Error("bad basis");
 let S=A.slice(r).map((x,k)=>({i:k+r,s:bits(x,r)})).filter(z=>z.s.length>0).sort((a,b)=>a.s.length-b.s.length||a.i-b.i),states=0,dead=new Set(),cap=false;
 function merge(P,a,b){let x=P[a],y=P[b];if(x===y)return P;let lo=Math.min(x,y),hi=Math.max(x,y);return P.map(t=>t===hi?lo:t)}
 function full(P){let Q=P.slice();for(let i=0;i<r;i++)Q=merge(Q,2*i,2*i+1);return Q}
 function analyze(P,s,F){
  let adj=new Map();for(let i of s){let a=P[2*i],b=P[2*i+1];if(a===b)throw Error("loop basis");if(!adj.has(a))adj.set(a,[]);if(!adj.has(b))adj.set(b,[]);adj.get(a).push(b);adj.get(b).push(a);if(adj.get(a).length>2||adj.get(b).length>2)return null}
  let seen=new Set(),parts=[],fs=new Set();for(let x of adj.keys())if(!seen.has(x)){let stack=[x],end=[];seen.add(x);while(stack.length){let y=stack.pop(),a=adj.get(y);if(a.length===1)end.push(y);for(let z of a)if(!seen.has(z)){seen.add(z);stack.push(z)}}if(end.length!==2)throw Error("cycle basis forest");let f=F[x];if(fs.has(f))return null;fs.add(f);parts.push(end.sort((a,b)=>a-b))}
  return parts.sort((a,b)=>a[0]-b[0])
 }
 function solve(P,i){
  if(++states>CAP){cap=true;return null}if(i===S.length)return P;let key=i+"|"+P.join(",");if(dead.has(key))return null;let F=full(P),parts=analyze(P,S[i].s,F);if(!parts){dead.add(key);return null}if(parts.length===1)return solve(P,i+1);
  // future impossible under current forest can never be fixed
  for(let j=i+1;j<S.length;j++)if(!analyze(P,S[j].s,F)){dead.add(key);return null}
  let q=parts.length;
  function glue(Q,used,last,first,count){
   if(++states>CAP){cap=true;return null}
   if(count===q){let F=full(Q);for(let j=i+1;j<S.length;j++)if(!analyze(Q,S[j].s,F))return null;return solve(Q,i+1)}
   for(let j=0;j<q;j++)if(!(used>>j&1)){
    if(count===q-1&&count>0&&first>j)continue; // reversal symmetry
    for(let e=0;e<2;e++){let a=parts[j][e],b=parts[j][1-e],Qp=count?merge(Q,last,a):Q;let R=glue(Qp,used|1<<j,b,count?first:j,count+1);if(R)return R;if(cap)return null}
   }return null
  }
  let R=glue(P,0,-1,-1,0);if(!R&&!cap)dead.add(key);return R
 }
 let P;
 if(S.every(z=>z.s.length<=2)){P=Array.from({length:2*r},(_,i)=>i);for(let j=1;j<r;j++)P=merge(P,0,2*j);states=0}
 else P=solve(Array.from({length:2*r},(_,i)=>i),0);
 if(!P)return {status:cap?"UNKNOWN_CAP":"NOT_GRAPHIC",states,memo:dead.size,method:"complete labelled tree-path search"};
 let F=full(P);while(new Set(F).size>1){let j=F.findIndex(x=>x!==F[0]);P=merge(P,0,j);F=full(P)}
 let verts=[...new Set(P)].sort((a,b)=>a-b),vi=new Map(verts.map((x,i)=>[x,i])),E=Array.from({length:r},(_,i)=>[vi.get(P[2*i]),vi.get(P[2*i+1])]);
 if(verts.length!==r+1)throw Error("tree vertices");
 for(let j=r;j<n;j++){let s=bits(A[j],r);if(!s.length){E.push([0,0]);continue}let D=analyze(P,s,F);if(!D||D.length!==1)throw Error("path not realized");E.push(D[0].map(x=>vi.get(x)))}
 for(let j=0;j<n;j++){let b=0;for(let i of bits(A[j],r)){let [u,v]=E[i];b^=(1<<u)^(1<<v)}let [u,v]=E[j];if(b!==((1<<u)^(1<<v)))throw Error("incidence equality")}
 return {status:"GRAPHIC",vertices:verts.length,edges:E,states,memo:dead.size,method:S.every(z=>z.s.length<=2)?"star construction":"exact labelled tree-path search"}
}
function suppress(G){let E=G.edges.map((x,j)=>[x[0],x[1],[j]]),active=new Set(Array.from({length:G.vertices},(_,i)=>i)),trace=[];while(true){let incidence=new Map([...active].map(i=>[i,[]]));E.forEach(([u,v],j)=>{incidence.get(u).push(j);incidence.get(v).push(j)});let v=[...active].find(i=>incidence.get(i).length===2&&incidence.get(i)[0]!==incidence.get(i)[1]);if(v===undefined)break;let [a,b]=incidence.get(v),A=E[a],B=E[b],u=A[0]===v?A[1]:A[0],w=B[0]===v?B[1]:B[0];trace.push({v,neighbours:[u,w],paths:[A[2],B[2]]});E=E.filter((_,j)=>j!==a&&j!==b);E.push([u,w,A[2].concat(B[2])]);active.delete(v)}return{coreVertices:[...active],coreEdges:E,trace,planarByThreeVertexCore:active.size<=3}}
function planarRotation(G,core){
 let N=G.edges.length,V=G.vertices,ce=core.coreEdges,cv=new Set(core.coreVertices),rots=Array.from({length:V},()=>[]),dmap=Array(2*ce.length).fill(-1),cr=Array.from({length:V},()=>[]);
 function endDarts(v,ids){let a=[];for(let j of ids){let [u,w]=G.edges[j];if(u===v)a.push(2*j);if(w===v)a.push(2*j+1)}return a.sort((a,b)=>a-b)}
 for(let j=0;j<ce.length;j++){let [u,v,ids]=ce[j],a=endDarts(u,ids),b=endDarts(v,ids);if(u===v){if(a.length!==2)throw Error("core loop endpoints");dmap[2*j]=a[0];dmap[2*j+1]=a[1]}else{if(a.length!==1||b.length!==1)throw Error("core path endpoints");dmap[2*j]=a[0];dmap[2*j+1]=b[0]}cr[u].push([v,j,2*j]);cr[v].push([u,j,2*j+1])}
 for(let v of cv){let groups=new Map(),loops=[];for(let [w,j,b] of cr[v]){if(w===v)loops.push([j,b]);else{if(!groups.has(w))groups.set(w,[]);groups.get(w).push([j,b])}}
  for(let w of [...groups.keys()].sort((a,b)=>a-b)){let x=groups.get(w).sort((a,b)=>v<w?a[0]-b[0]:b[0]-a[0]);rots[v].push(...x.map(z=>dmap[z[1]]))}
  loops.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);rots[v].push(...loops.map(z=>dmap[z[1]]))
 }
 for(let v=0;v<V;v++)if(!cv.has(v)){let a=endDarts(v,Array.from({length:N},(_,i)=>i));if(a.length!==2)throw Error("subdivision degree");rots[v]=a}
 let seen=new Set(),R=Array(2*N).fill(-1);for(let v=0;v<V;v++)for(let j=0;j<rots[v].length;j++){let d=rots[v][j];if(seen.has(d)||G.edges[d>>1][d&1]!==v)throw Error("rotation dart");seen.add(d);R[d]=rots[v][(j+1)%rots[v].length]}
 if(seen.size!==2*N)throw Error("rotation missing dart");
 let face=Array(2*N).fill(-1),faces=[];for(let d=0;d<2*N;d++)if(face[d]<0){let a=[],x=d;do{if(face[x]>=0)throw Error("face collision");face[x]=faces.length;a.push(x);x=R[x^1]}while(x!==d);faces.push(a)}
 let chi=V-N+faces.length;if(chi!==2)throw Error("rotation not planar "+chi);
 let dual={vertices:faces.length,edges:Array.from({length:N},(_,j)=>[face[2*j],face[2*j+1]])};
 return {rotation:rots,faces,chi,dual}
}
function bruteCycleHist(G,W){let n=G.edges.length,ww=W.reduce((s,a)=>s+a[0],0),b=0,prev=0,H=new Map;let masks=G.edges.map(([u,v])=>(1<<u)^(1<<v));for(let t=0;t<2**n;t++){let g=t^(t>>1);if(t){let j=31-Math.clz32(g^prev);b^=masks[j];ww+=(g>>j&1)?W[j][1]-W[j][0]:W[j][0]-W[j][1]}prev=g;if(!b)H.set(ww,(H.get(ww)||0)+1)}return [...H.entries()].sort((a,b)=>a[0]-b[0])}
let labelWeights=new Map();for(let [hx,b,m] of data.types){let key=String(BigInt(hx));if(!labelWeights.has(key))labelWeights.set(key,[0,0]);let a=labelWeights.get(key);a[0]+=b*m;a[1]+=(1-b)*m;}let constant=labelWeights.get("0")[0],totalMin=constant,totalCnt=1n,offsetAll=data.types.reduce((s,[x,b,m])=>s+b*m,0),out=[];
function histMap(a){let h=new Map();for(let x of a)h.set(x,(h.get(x)||0)+1);return [...h.entries()].sort((a,b)=>a[0]-b[0])}
function equalHist(a,b){return JSON.stringify(a)===JSON.stringify(b)}
let globalHist=new Map([[constant,1n]]);
for(let G of [...groups.values()].sort((a,b)=>a.axes[0]-b.axes[0])){
 let r=G.axes.length,axes=G.axes,uu=axes.map(i=>V.indexOf(U[i])),ex=G.labels.filter(j=>!uu.includes(j)),labs=[...uu,...ex],n=labs.length,k=n-r;
 let A=labs.map(j=>idx[j].reduce((x,i)=>x^(1<<axes.indexOf(i)),0)),D0=Array.from({length:r},(_,j)=>A.slice(r).reduce((x,v,i)=>x|((v>>j&1)<<i),0)).concat(Array.from({length:k},(_,j)=>1<<j)),D=D0.slice(r).concat(D0.slice(0,r)),dl=labs.slice(r).concat(labs.slice(0,r));
 let g=graphSearch(A,r),cg=graphSearch(D,k),w=labs.map(j=>labelWeights.get(String(V[j]))),values=[];
 for(let t=0;t<1<<r;t++)values.push(A.reduce((s,x,j)=>s+w[j][parity(t&x)],0));let H=histMap(values),m=H[0][0],cnt=H[0][1];totalMin+=m;totalCnt*=BigInt(cnt);
 // compare exact weight distribution in graph model, when recognized
 let gmatch=null,cmatch=null,core=null,rot=null,topoMatch=null;
 if(g.status==="GRAPHIC"){let vals=[];for(let t=0;t<1<<(g.vertices-1);t++){let val=0;for(let j=0;j<n;j++){let [u,v]=g.edges[j],a=u?((t>>(u-1))&1):0,b=v?((t>>(v-1))&1):0;val+=w[j][a^b]}vals.push(val)}gmatch=equalHist(histMap(vals),H);if(!gmatch)throw Error("primal cut count");core=suppress(g);if(core.planarByThreeVertexCore){rot=planarRotation(g,core);let Dg=rot.dual;let b=Array.from({length:r},(_,i)=>Dg.edges.reduce((acc,[u,v],j)=>((A[j]>>i)&1)?acc^(1<<u)^(1<<v):acc,0));if(b.some(x=>x!==0))throw Error("topological dual code");topoMatch=equalHist(bruteCycleHist(Dg,w),H);if(!topoMatch)throw Error("topological dual cycle count")}}
 if(cg.status==="GRAPHIC"){let W=dl.map(l=>labelWeights.get(String(V[l]))),vals=[];for(let t=0;t<1<<r;t++){let b=0,val=0;for(let j=k;j<n;j++)if(t>>(j-k)&1)b^=D[j];for(let j=0;j<k;j++)val+=W[j][b>>j&1];for(let j=k;j<n;j++)val+=W[j][t>>(j-k)&1];vals.push(val)}cmatch=equalHist(histMap(vals),H)&&equalHist(bruteCycleHist(cg,W),H);if(!cmatch)throw Error("dual cycle count")}
 let next=new Map();for(let [a,b] of globalHist)for(let [c,e] of H)next.set(a+c,(next.get(a+c)||0n)+b*BigInt(e));globalHist=next;
 out.push({minAxis:"0x"+U[axes[0]].toString(16),r,n,labels:labs.map(j=>"0x"+V[j].toString(16)),graphic:g,cographic:cg,dualLabels:dl.map(j=>"0x"+V[j].toString(16)),min:m,minCount:cnt,distinctWeights:H.length,hist:H,graphicCountMatch:gmatch,cographicCountMatch:cmatch,primalPlanarCore:core,planarRotation:rot,topologicalDualCountMatch:topoMatch})
}
if([...globalHist.values()].reduce((s,x)=>s+x,0n)!==1n<<BigInt(d))throw Error("global count");let globalMin=Math.min(...globalHist.keys()),targetWeight=13440,target=globalHist.get(targetWeight)||0n;if(globalMin!==totalMin||globalHist.get(globalMin)!==totalCnt)throw Error("min product");
let summary={};for(let x of out){let key=x.r+"/"+x.n+"/"+x.graphic.status+"/"+x.cographic.status;let a=summary[key]??={count:0,maxPrimalStates:0,maxDualStates:0};a.count++;a.maxPrimalStates=Math.max(a.maxPrimalStates,x.graphic.states);a.maxDualStates=Math.max(a.maxDualStates,x.cographic.states)}
let result={scope:"same one root-derived rank296 type dictionary, actual multiplicities, no raw",rank:d,constantWeight:constant,componentCount:out.length,summary,globalMin,targetWeight,targetCount:String(target),allMinCount:String(totalCnt),allOddWords:String(1n<<BigInt(d)),distinctWeights:globalHist.size,globalWeightSpectrum:[...globalHist.entries()].sort((a,b)=>a[0]-b[0]).map(([w,c])=>[w,String(c)]),components:out};
let cols=["r","n","labels","graphicStatus","graphicVertices","graphicEdges","graphicStates","cographicStatus","dualVertices","dualEdges","dualStates","dualLabelOrder","min","minCount","hist","graphicCountMatch","cographicCountMatch","primalPlanarCore","planarRotation","topologicalDualCountMatch"];let rows=result.components.map(c=>[c.r,c.n,c.labels,c.graphic.status,c.graphic.vertices,c.graphic.edges,c.graphic.states,c.cographic.status,c.cographic.vertices,c.cographic.edges,c.cographic.states,c.dualLabels.map(x=>c.labels.indexOf(x)),c.min,c.minCount,c.hist,c.graphicCountMatch,c.cographicCountMatch,c.primalPlanarCore,c.planarRotation,c.topologicalDualCountMatch]);JSON.stringify({...result,components:undefined,componentColumns:cols,componentRows:rows})