// Pure graph recursion checks with the hidden feasible 0/1 metric (not an LP optimizer).
function adjacency(n,E){let A=Array.from({length:n},()=>[]);for(const [u,v] of E){A[u].push(v);A[v].push(u)}return A}
function make(n,t,type){let bags=[],bt=[],anc=[],H=[];
 if(type==="path"){
  for(let i=0;i<n-t;i++){bags.push(Array.from({length:t+1},(_,j)=>i+j));if(i)bt.push([i-1,i])}
  anc=Array.from({length:n},(_,i)=>Math.min(i,n-t-1));
  for(let i=0;i<n;i++)for(let j=i+1;j<=Math.min(n-1,i+t);j++)H.push([i,j,10]);
 }else{
  bags=[[0]];anc=[0];for(let i=1;i<n;i++){let p=Math.floor((i-1)/2);bags.push([p,i]);anc.push(i);bt.push([p,i]);H.push([p,i,10])}
 }
 const seen=new Set(H.map(([a,b])=>[a,b].sort((a,b)=>a-b).join(","))),F=[];
 for(let i=0;i<n;i++)for(let step of [11,23]){const j=(i+step)%n,k=[i,j].sort((a,b)=>a-b);if(i!==j&&!seen.has(k.join(","))){seen.add(k.join(","));F.push([k[0],k[1],1])}}
 return {n,t,bags,bt,anc,H,F};
}
function verifyTD(n,E,bags,tree){const A=adjacency(bags.length,tree);
 for(let v=0;v<n;v++){const ids=bags.map((B,i)=>B.includes(v)?i:-1).filter(i=>i>=0);if(!ids.length)throw Error("vertex not covered");const S=new Set(ids),Q=[ids[0]],seen=new Set(Q);
 for(let i=0;i<Q.length;i++)for(const w of A[Q[i]])if(S.has(w)&&!seen.has(w)){seen.add(w);Q.push(w)}
 if(seen.size!==ids.length)throw Error("running intersection")}
 for(const [u,v] of E)if(!bags.some(b=>b.includes(u)&&b.includes(v)))throw Error("edge not covered");
 return Math.max(...bags.map(b=>b.length))-1;
}
function centroid(S,anc,A){const W=new Array(A.length).fill(0);for(const v of S)W[anc[v]]++;
 for(let b=0;b<A.length;b++){let ok=true;
 for(const a of A[b]){const Q=[a],seen=new Set([a,b]);for(let i=0;i<Q.length;i++)for(const x of A[Q[i]])if(!seen.has(x)){seen.add(x);Q.push(x)}
 if(Q.reduce((z,i)=>z+W[i],0)>S.size/2){ok=false;break}}
 if(ok)return b;}throw Error("no centroid")}
let out={stocks:3,nodes:0,metricSpacingChecks:0,boundaryBalanceNodes:0,boundaryLocalChecks:0,hiddenChargeDepthChecks:0,edgeCoverChecks:0,cases:[]};
for(const S of [make(90,2,"path"),make(100,1,"tree"),make(150,3,"path")]){
 const {n,t,bags,bt,anc,H,F}=S,a=t+1;verifyTD(n,H,bags,bt);
 const full=H.concat(F),HA=adjacency(n,H),BA=adjacency(bags.length,bt),eta=F.reduce((z,e)=>z+e[2],0),paid=new Set(),outB=[],outE=[],depthCharge=new Map();let maxDepth=0;
 function split(U,B){const W=new Set([...U,...B]),S0=new Set(bags[centroid(U,anc,BA)].filter(v=>W.has(v)));
 if(B.size>=8*a){for(const v of bags[centroid(B,anc,BA)])if(W.has(v))S0.add(v)}
 if(S0.size>2*a)throw Error("separator size");const U0=new Set([...U].filter(v=>!S0.has(v))),B0=new Set([...B].filter(v=>!S0.has(v))),rem=new Set([...U0,...B0]),parts=[];
 while(rem.size){let p=[...rem][0],Q=[p];rem.delete(p);for(let i=0;i<Q.length;i++)for(const v of HA[Q[i]])if(rem.has(v)){rem.delete(v);Q.push(v)}parts.push(new Set(Q));}
 for(const P of parts){const u=[...P].filter(v=>U0.has(v)).length,b=[...P].filter(v=>B0.has(v)).length;
 if(u*3>2*U0.size||u*5>4*U.size)throw Error("U spreading/shrink");
 if(B.size>=8*a&&(b*3>2*B0.size||b*5>4*B.size))throw Error("B spreading/shrink");
 out.metricSpacingChecks++;
 }return {S0,parts,U0,B0}}
 function recurse(U,B,depth,parent){out.nodes++;maxDepth=Math.max(depth,maxDepth);if(B.size>10*a||[...U].some(v=>B.has(v)))throw Error("boundary invariant");
 const W=new Set([...U,...B]);
 for(let e=0;e<full.length;e++)if(!paid.has(e)){const [u,v]=full[e];if(U.has(u)&&!W.has(v)||U.has(v)&&!W.has(u))throw Error("active edge invariant")}
 let node=outB.length;if(parent!==null)outE.push([parent,node]);
 if(U.size<=8*a){outB.push([...W]);return}
 if(B.size>=8*a)out.boundaryBalanceNodes++;
 const {S0,parts,U0,B0}=split(U,B);outB.push([...new Set([...B,...S0])]);
 let ch=0;
 for(let e=0;e<full.length;e++)if(!paid.has(e)){const [u,v,w]=full[e];if(W.has(u)&&W.has(v)&&(U.has(u)||U.has(v))){
 if(e>=H.length)ch+=w;
 if(!S0.has(u)&&!S0.has(v)){let x=parts.findIndex(P=>P.has(u)),y=parts.findIndex(P=>P.has(v));if(x!==y){if(e<H.length)throw Error("hidden metric cut retained edge");paid.add(e)}}
 }}
 depthCharge.set(depth,(depthCharge.get(depth)||0)+ch);
 for(const P of parts){const Ui=new Set([...P].filter(v=>U0.has(v)));if(!Ui.size)continue;const Bi=new Set([...P].filter(v=>B0.has(v)));for(const v of S0)Bi.add(v);
 if(Ui.size*5>4*U.size||Bi.size>10*a)throw Error("child bounds");recurse(Ui,Bi,depth+1,node)}
 }
 recurse(new Set(Array.from({length:n},(_,i)=>i)),new Set(),0,null);
 for(const x of depthCharge.values()){if(x>2*eta)throw Error("depth charge");out.hiddenChargeDepthChecks++}
 const kept=full.filter((_,i)=>!paid.has(i));const width=verifyTD(n,kept,outB,outE);out.edgeCoverChecks+=kept.length;if(width>18*a-1)throw Error("width");
 // Additional actual local weighted-separator test with a large initial B (not root algorithm).
 const Btest=new Set(Array.from({length:n},(_,v)=>v).filter(v=>v%3===0)),Utest=new Set(Array.from({length:n},(_,v)=>v).filter(v=>!Btest.has(v)));
 if(Btest.size>=8*a&&Utest.size>8*a){const Z=split(Utest,Btest);for(const P of Z.parts){let b=[...P].filter(v=>Z.B0.has(v)).length;if(b*5>4*Btest.size)throw Error("local B");out.boundaryLocalChecks++}}
 out.cases.push({n,t,hiddenEdges:H.length,paidComparator:eta,paid:[...paid].reduce((z,i)=>z+full[i][2],0),width,maxDepth,treeNodes:outB.length,maxDepthCharge:Math.max(0,...depthCharge.values())});
}
console.log(JSON.stringify(out));
// Verified output:
// {"stocks":3,"nodes":33,"metricSpacingChecks":40,"boundaryBalanceNodes":0,"boundaryLocalChecks":7,"hiddenChargeDepthChecks":7,"edgeCoverChecks":889,"cases":[{"n":90,"t":2,"hiddenEdges":177,"paidComparator":180,"paid":117,"width":26,"maxDepth":2,"treeNodes":7,"maxDepthCharge":180},{"n":100,"t":1,"hiddenEdges":99,"paidComparator":196,"paid":184,"width":16,"maxDepth":2,"treeNodes":11,"maxDepthCharge":196},{"n":150,"t":3,"hiddenEdges":444,"paidComparator":300,"paid":206,"width":24,"maxDepth":3,"treeNodes":15,"maxDepthCharge":300}]}
