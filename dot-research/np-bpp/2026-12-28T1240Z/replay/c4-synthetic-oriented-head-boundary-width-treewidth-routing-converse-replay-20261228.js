// Fixed abstract tree-decomposition/head-boundary controls, no logical/physical stocks.
const cases=[
 {bags:[[0,1],[0,2],[0,3],[0,4],[0,5]],tree:[[0,1],[0,2],[0,3],[0,4]],edges:[[0,1],[0,2],[0,3],[0,4],[0,5]]},
 {bags:[[0,1],[1,2],[2,3],[3,4]],tree:[[0,1],[1,2],[2,3]],edges:[[0,1],[1,2],[2,3],[3,4]]},
 {bags:[[0,1,2],[0,2,3],[0,3,4]],tree:[[0,1],[1,2]],edges:[[0,1],[1,2],[2,3],[3,4],[4,0]]},
 {bags:[[0,1,2,3,4]],tree:[],cliques:true},
 {bags:[[0,1,2],[1,2,3],[0,2,4],[2,3,5],[2,4,6]],tree:[[0,1],[0,2],[1,3],[2,4]],cliques:true}
];
function adj(n,E){const A=Array.from({length:n},()=>[]);for(const [u,v] of E){A[u].push(v);A[v].push(u)}return A}
function conn(A,U){const q=[...U].slice(0,1),seen=new Set(q);for(let k=0;k<q.length;k++)for(const v of A[q[k]])if(U.has(v)&&!seen.has(v)){seen.add(v);q.push(v)}return seen.size===U.size}
function verifyTD(bags,edges,T){const A=adj(bags.length,T),vs=new Set(bags.flat());for(const [u,v] of edges)if(!bags.some(B=>B.includes(u)&&B.includes(v)))throw Error("edge cover");
 for(const v of vs){const U=new Set(bags.map((B,i)=>B.includes(v)?i:-1).filter(i=>i>=0));if(!conn(A,U))throw Error("running intersection")}
 return Math.max(...bags.map(x=>x.length))-1}
function expand(bags,tree,h,n){const T=adj(bags.length,tree),E=[],port=new Map(),labels=[];let z=0;
 function node(label=-1){const i=z++;labels[i]=label;return i}function add(u,v){if(u===v)throw Error("loop");E.push([u,v])}
 for(let b=0;b<bags.length;b++){const ports=T[b].map(t=>"b"+t);for(let v=0;v<n;v++)if(h[v]===b)ports.push("v"+v);const p=ports.length,pn=[];
 if(p<=3){const x=node();for(let i=0;i<p;i++)pn.push(x)}
 else {const path=Array.from({length:p-2},()=>node());for(let i=1;i<path.length;i++)add(path[i-1],path[i]);pn.push(path[0],path[0],...path.slice(1,-1),path[path.length-1],path[path.length-1]);}
 if(pn.length!==p)throw Error("ports");for(let i=0;i<p;i++)port.set(b+":"+ports[i],pn[i]);
 }
 for(const [a,b] of tree)add(port.get(a+":b"+b),port.get(b+":b"+a));
 for(let v=0;v<n;v++){const leaf=node(v);add(port.get(h[v]+":v"+v),leaf)}
 // Reduce nonlabelled leaves/degree2 for explicit branch tree.
 let A=Array.from({length:z},()=>new Set());for(const [u,v] of E){A[u].add(v);A[v].add(u)}let changed=true;
 while(changed){changed=false;for(let i=0;i<z;i++)if(labels[i]<0&&(A[i].size===1||A[i].size===2)){const ns=[...A[i]];for(const j of ns)A[j].delete(i);A[i].clear();if(ns.length===2){A[ns[0]].add(ns[1]);A[ns[1]].add(ns[0])}changed=true}}
 const live=labels.map((_,i)=>i).filter(i=>A[i].size>0),rem=new Map(live.map((i,k)=>[i,k]));const EE=[];for(const i of live)for(const j of A[i])if(i<j)EE.push([rem.get(i),rem.get(j)]);return {E:EE,labels:live.map(i=>labels[i]),A:adj(live.length,EE)};
}
function cuts(B){return B.E.map(([a,b])=>{const seen=new Set([a]),q=[a];for(let i=0;i<q.length;i++)for(const x of B.A[q[i]])if(!(q[i]===a&&x===b)&&!seen.has(x)){seen.add(x);q.push(x)}return new Set(q.map(i=>B.labels[i]).filter(x=>x>=0))})}
function heads(S,edges){return new Set(edges.filter(([v,u])=>S.has(v)!==S.has(u)).map(([v,u])=>u))}
let summary={graphs:cases.length,forwardCuts:0,targetPathChecks:0,converseOrientations:0,converseBags:0,cases:[]};
for(const C of cases){const {bags,tree}=C,n=1+Math.max(...bags.flat()),A=adj(bags.length,tree);let edges=C.edges;
 if(C.cliques){const S=new Set();for(const B of bags)for(let i=0;i<B.length;i++)for(let j=i+1;j<B.length;j++)S.add([B[i],B[j]].sort((a,b)=>a-b).join(","));edges=[...S].map(x=>x.split(",").map(Number))}
 const t=verifyTD(bags,edges,tree),depth=new Array(bags.length).fill(-1),par=new Array(bags.length).fill(-1),q=[0];depth[0]=0;for(let i=0;i<q.length;i++)for(const a of A[q[i]])if(depth[a]<0){depth[a]=depth[q[i]]+1;par[a]=q[i];q.push(a)}
 const h=Array.from({length:n},(_,v)=>bags.map((B,i)=>B.includes(v)?i:-1).filter(i=>i>=0).sort((a,b)=>depth[a]-depth[b])[0]);
 const oriented=edges.map(([u,v])=>depth[h[u]]<depth[h[v]]||depth[h[u]]===depth[h[v]]&&u<v?[v,u]:[u,v]);
 for(const [v,u] of oriented){let b=h[v];while(true){if(!bags[b].includes(u))throw Error("target absent path");summary.targetPathChecks++;if(b===h[u])break;if(b===0)throw Error("anchors incomparable");b=par[b]}}
 const B=expand(bags,tree,h,n),S=cuts(B);let w=0;
 for(const X of S){let H=heads(X,oriented);if(H.size>t+1||!bags.some(B=>[...H].every(u=>B.includes(u))))throw Error("forward width");w=Math.max(w,H.size);summary.forwardCuts++}
 if(edges.length>15)throw Error("test bound");
 let worst=0,low=n;
 for(let mask=0;mask<1<<edges.length;mask++){let D=edges.map((e,j)=>(mask>>j)&1?e.slice().reverse():e),H=S.map(X=>heads(X,D)),b=Math.max(0,...H.map(h=>h.size)),Bs=B.labels.map((v,i)=>{const u=new Set(v>=0?[v]:[]);B.E.forEach((e,j)=>{if(e.includes(i))for(const x of H[j])u.add(x)});return [...u]});
 const wt=verifyTD(Bs,edges,B.E);if(wt>Math.max(3*b-1,b))throw Error("reverse width");summary.converseOrientations++;summary.converseBags+=Bs.length;worst=Math.max(worst,b);low=Math.min(low,b);
 }
 summary.cases.push({n,edges:edges.length,t,forwardHeadWidth:w,minOrientationWidthOnFixedTree:low,maxOrientationWidthOnFixedTree:worst});
}
console.log(JSON.stringify(summary));
// Verified output:
// {"graphs":5,"forwardCuts":41,"targetPathChecks":56,"converseOrientations":3152,"converseBags":33472,"cases":[{"n":6,"edges":5,"t":1,"forwardHeadWidth":1,"minOrientationWidthOnFixedTree":1,"maxOrientationWidthOnFixedTree":5},{"n":5,"edges":4,"t":1,"forwardHeadWidth":2,"minOrientationWidthOnFixedTree":2,"maxOrientationWidthOnFixedTree":2},{"n":5,"edges":5,"t":2,"forwardHeadWidth":2,"minOrientationWidthOnFixedTree":2,"maxOrientationWidthOnFixedTree":2},{"n":5,"edges":10,"t":4,"forwardHeadWidth":4,"minOrientationWidthOnFixedTree":4,"maxOrientationWidthOnFixedTree":5},{"n":7,"edges":11,"t":2,"forwardHeadWidth":3,"minOrientationWidthOnFixedTree":3,"maxOrientationWidthOnFixedTree":7}]}
