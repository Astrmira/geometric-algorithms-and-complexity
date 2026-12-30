// Exact small exposed-edge recognition vs brute dummy-lift matroid bases; generalized soft K4 actual unweighted OR3.
"use strict";
const pop=x=>{let n=0;while(x){n+=x&1;x>>>=1;}return n;};
function isBase(R,a){if(!R.length)return false;const S=new Set(R),r=pop(R[0]);if(R.some(x=>pop(x)!==r)||S.size!==R.length)return false;
 for(const x of R)for(const y of R)for(let i=0;i<a;i++)if((x>>i&1)&&!(y>>i&1)){let ok=false;for(let j=0;j<a;j++)if((y>>j&1)&&!(x>>j&1)&&S.has(x^(1<<i)^(1<<j))){ok=true;break;}if(!ok)return false;}return true;
}
function xorSolve(n,E){let adj=Array.from({length:n},()=>[]),x=Array(n).fill(-1),c=Array(n).fill(-1),nC=0;for(let[u,v,s]of E){adj[u].push([v,s]);adj[v].push([u,s]);}
 for(let i=0;i<n;i++)if(x[i]<0){x[i]=0;c[i]=nC;let q=[i];for(let j=0;j<q.length;j++){let u=q[j];for(let[v,s]of adj[u]){const b=x[u]^s;if(x[v]<0){x[v]=b;c[v]=nC;q.push(v);}else if(x[v]!==b)return null;}}nC++;}
 return {x,c,nC};}
function recognize(R,a){if(!R.length)return null;let E=[];for(let i=0;i<R.length;i++)for(let j=i+1;j<R.length;j++){let d=R[i]^R[j];if(pop(d)!==2)continue;let bits=[];for(let h=0;h<a;h++)if(d>>h&1)bits.push(h);let[u,v]=bits;E.push([u,v,1^(R[i]>>u&1)^(R[i]>>v&1)]);}
 let sol=xorSolve(a,E);if(!sol)return null;let g=sol.x.reduce((s,x,i)=>s+(x<<i),0),B=R.map(x=>x^g);if(!isBase(B,a))return null;return {g,B,components:sol.c,nC:sol.nC,E};}

function fact(n){let r=1;for(let i=2;i<=n;i++)r*=i;return r;}
function trueEdges(R,a){let edges=new Map,M=fact(a),W=Array(a).fill(0);function visit(h){if(h===a){let mx=-Infinity,S=[];for(let x of R){let s=W.reduce((t,w,j)=>t+w*(x>>j&1),0);if(s>mx){mx=s;S=[];}if(s===mx)S.push(x);}if(S.length===2){S.sort((a,b)=>a-b);edges.set(S.join(),S);}return;}for(let i=-M;i<=M;i++){W[h]=i;visit(h+1);}}visit(0);return [...edges.values()];}
function generalized(R,a){if(!R.length)return null;let E=trueEdges(R,a),X=[];for(let[x,y]of E){let d=x^y;if(pop(d)>2)return null;if(pop(d)===2){let q=[];for(let j=0;j<a;j++)if(d>>j&1)q.push(j);X.push([q[0],q[1],1^(x>>q[0]&1)^(x>>q[1]&1)]);}}let s=xorSolve(a,X);if(!s)return null;return {g:s.x.reduce((u,x,j)=>u+(x<<j),0),components:s.c,nC:s.nC,edges:E.length};}
function dummyBases(R,a,g){let B=[];for(let x of R){let z=x^g;for(let y=0;y<(1<<a);y++)if(pop(y)+pop(z)===a)B.push(z|(y<<a));}return B;}
const tiny=[];for(let a=0;a<=3;a++){let Q=1<<a,count=0,allG=0;for(let m=0;m<(1<<Q);m++){let R=Array.from({length:Q},(_,x)=>x).filter(x=>m>>x&1),got=generalized(R,a),valid=[];for(let g=0;g<Q;g++)if(isBase(dummyBases(R,a,g),2*a))valid.push(g);if(Boolean(got)!==Boolean(valid.length))throw Error("recognition");if(got){count++;if(!valid.includes(got.g))throw Error("gauge");for(let g=0;g<Q;g++){let h=g^got.g,ok=true;for(let i=0;i<a;i++)for(let j=i+1;j<a;j++)if(got.components[i]===got.components[j]&&(h>>i&1)!==(h>>j&1))ok=false;if(ok!==valid.includes(g))throw Error("complete all gauges");allG+=ok?1:0;}}}tiny.push({a,relations:1<<Q,signableGeneralized:count,validGauges:allG});}
const E=[[0,1],[0,2],[0,3],[1,2],[1,3],[2,3]],pPlant=[1,2,3,4,5,6],rPlant=[2,2,2,2],ports=Array.from({length:4},()=>[]);E.forEach(([u,v],e)=>{ports[u].push(e);ports[v].push(e);});
let rows=[],nv=6,copyCount=0;
for(let v=0;v<4;v++){let L=ports[v],g=L.reduce((s,e,j)=>s+(E[e][1]===v?1<<j:0),0),K=1+L.filter(e=>E[e][1]===v).reduce((s,e)=>s+pPlant[e],0);
 for(let x=0;x<8;x++){let cost=K+L.reduce((s,e,j)=>s+(E[e][0]===v?1:-1)*pPlant[e]*(x>>j&1),0)+5*Number(pop(x^g)>rPlant[v]);if(cost<1)throw Error("nonpositive");let lit=L.map((e,j)=>x>>j&1?-(e+1):e+1);
 for(let i=0;i<cost;i++){let z=++nv,w=++nv;rows.push([lit[0],lit[1],z],[-z,lit[2],w],[-z,lit[2],-w]);copyCount++;}}
}
let occ=Array.from({length:nv+1},()=>[]);for(let i=0;i<rows.length;i++){if(new Set(rows[i].map(Math.abs)).size!==3)throw Error("proper");for(let l of rows[i])occ[Math.abs(l)].push(i);}
let vis=new Set,adj=Array.from({length:rows.length},()=>[]);for(let v=1;v<=nv;v++){let L=occ[v];if(L.length>3)vis.add(v);else{if(L.length!==2&&L.length!==3)throw Error("degree");for(let i of L)for(let j of L)if(i!==j)adj[i].push(j);}}
let seen=new Set,groups=new Map,gadgets=[],localAssignments=0;
for(let i=0;i<rows.length;i++)if(!seen.has(i)){let Q=[i];seen.add(i);for(let h=0;h<Q.length;h++)for(let j of adj[Q[h]])if(!seen.has(j)){seen.add(j);Q.push(j);}
 if(Q.length!==3)throw Error("gadget");let scope=[...new Set(Q.flatMap(i=>rows[i].map(Math.abs).filter(v=>vis.has(v))))].sort((a,b)=>a-b),priv=[...new Set(Q.flatMap(i=>rows[i].map(Math.abs).filter(v=>!vis.has(v))))].sort((a,b)=>a-b);if(scope.length!==3||priv.length!==2)throw Error("gadget scope");
 let costs=[];for(let x=0;x<8;x++){let best=3;for(let z=0;z<4;z++){let bad=Q.filter(i=>!rows[i].some(l=>{let v=Math.abs(l),b=vis.has(v)?x>>scope.indexOf(v)&1:z>>priv.indexOf(v)&1;return Boolean(b)===(l>0);})).length;best=Math.min(best,bad);localAssignments++;}costs.push(best);}
 if(costs.filter(c=>c===1).length!==1||costs.filter(c=>c===0).length!==7)throw Error("not unit cost gadget");
 let key=scope.join(),G=groups.get(key)||{scope,C:Array(8).fill(0)};for(let x=0;x<8;x++)G.C[x]+=costs[x];groups.set(key,G);gadgets.push({Q,scope,priv});
}
let B=[...groups.values()],endpoints=new Map;if(B.length!==4)throw Error("groups");for(let v=0;v<B.length;v++)for(let j=0;j<3;j++){let e=B[v].scope[j],L=endpoints.get(e)||[];L.push({v,j});endpoints.set(e,L);}
for(let [e,L]of endpoints){if(L.length!==2)throw Error("edge");L[0].sgn=1;L[1].sgn=-1;}
for(let v=0;v<B.length;v++){let G=B[v];G.g=0;G.sgn=[];for(let j=0;j<3;j++){let e=G.scope[j],a=endpoints.get(e).find(x=>x.v===v);G.sgn.push(a.sgn);if(a.sgn<0)G.g^=1<<j;}}
let best=Infinity,words=[],val=[];for(let x=0;x<64;x++){let patterns=B.map(G=>G.scope.reduce((s,e,j)=>s+(x>>(e-1)&1?1<<j:0),0)),c=B.reduce((s,G,v)=>s+G.C[patterns[v]],0);val.push(c);if(c<best){best=c;words=[];}if(c===best)words.push({x,patterns});}
for(let v=0;v<B.length;v++){let G=B[v];G.T=[...new Set(words.map(w=>w.patterns[v]))];if(G.T.length!==7||recognize(G.T,3))throw Error("not strict variable cardinality");}

// Recover each edge price directly from actual optimal-support single-bit changes.
let price=Array(7).fill(null);for(let G of B)for(let x of G.T)for(let y of G.T){let d=x^y;if(pop(d)!==1)continue;let j=0;while(!(d>>j&1))j++;let e=G.scope[j],denom=G.sgn[j]*((x>>j&1)-(y>>j&1)),p=(G.C[x]-G.C[y])/denom;if(price[e]!==null&&price[e]!==p)throw Error("price");price[e]=p;}
if(price.slice(1).some(x=>!Number.isInteger(x)))throw Error("prices");let dual=0,minSlack=Infinity,slacks=0;
for(let G of B){let b=G.T[0],mu=G.C[b]-G.scope.reduce((s,e,j)=>s+G.sgn[j]*price[e]*(b>>j&1),0);dual+=mu;let T=[];for(let x=0;x<8;x++){let s=G.C[x]-G.scope.reduce((s,e,j)=>s+G.sgn[j]*price[e]*(x>>j&1),0)-mu;if(s<0)throw Error("dual");if(s===0)T.push(x);else minSlack=Math.min(minSlack,s);slacks++;}if(T.join()!==G.T.slice().sort((a,b)=>a-b).join())throw Error("canonical");G.T=T;}
if(dual!==best)throw Error("dual exact");for(let v=0;v<B.length;v++)if(B[v].T.some(x=>!words.some(w=>w.patterns[v]===x)))throw Error("universal tight");
for(let[e,L]of endpoints){let counts=L.map(a=>words.reduce((s,w)=>s+(w.patterns[a.v]>>a.j&1),0));if(counts[0]!==counts[1])throw Error("primal");}
let offset=0;for(let G of B){G.rec=generalized(G.T,3);if(!G.rec)throw Error("generalized");G.c=offset;offset+=G.rec.nC;}
let ex=[];for(let[e,L]of endpoints){let[a,b]=L,A=B[a.v],C=B[b.v];ex.push([A.c+A.rec.components[a.j],C.c+C.rec.components[b.j],1^(A.rec.g>>a.j&1)^(C.rec.g>>b.j&1)]);}
let Gsol=xorSolve(offset,ex);if(!Gsol)throw Error("global gauge");let ground=[],eids=new Map([...endpoints.keys()].map((e,i)=>[e,i])),dualDummyChecks=0;
for(let v=0;v<4;v++){let G=B[v];G.G=G.rec.g;for(let j=0;j<3;j++)if(Gsol.x[G.c+G.rec.components[j]])G.G^=1<<j;let R=G.T.map(x=>x^G.G),DB=dummyBases(G.T,3,G.G);if(!isBase(DB,6))throw Error("dummy matroid");
 G.ind=Array.from({length:64},(_,x)=>R.some(y=>(x&7&y)===(x&7)&&3-pop(y)>=pop(x>>3)));for(let x=0;x<64;x++){if(G.ind[x]!==DB.some(y=>(x&y)===x))throw Error("dummy oracle");dualDummyChecks++;}
 for(let j=0;j<3;j++)ground.push({v,j,e:eids.get(G.scope[j]),label:G.scope[j]});for(let j=3;j<6;j++)ground.push({v,j,e:6,label:null});}
let N=ground.length,cap=[1,1,1,1,1,1,6],I=Array(N).fill(false),mask=Array(4).fill(0),count=Array(7).fill(0),paths=[];
function recalc(){mask.fill(0);count.fill(0);ground.forEach((a,i)=>{if(I[i]){count[a.e]++;mask[a.v]|=1<<a.j;}});if(count.some((x,i)=>x>cap[i])||B.some((G,v)=>!G.ind[mask[v]]))throw Error("independent");}
while(true){let prev=Array(N).fill(-2),q=[];for(let i=0;i<N;i++)if(!I[i]&&count[ground[i].e]<cap[ground[i].e]){prev[i]=-1;q.push(i);}
 let end=-1;for(let h=0;h<q.length&&end<0;h++){let i=q[h],a=ground[i];if(!I[i]){if(B[a.v].ind[mask[a.v]|1<<a.j]){end=i;break;}for(let j=0;j<N;j++)if(I[j]&&prev[j]===-2){let b=ground[j],z=mask[a.v]|1<<a.j;if(a.v===b.v)z^=1<<b.j;if(B[a.v].ind[z]){prev[j]=i;q.push(j);}}}else for(let j=0;j<N;j++)if(!I[j]&&prev[j]===-2&&(count[ground[j].e]<cap[ground[j].e]||ground[j].e===a.e)){prev[j]=i;q.push(j);}}
 if(end<0)break;let path=[];for(let i=end;i>=0;i=prev[i]){I[i]=!I[i];path.push(i);}paths.push(path.reverse());recalc();
}
if(paths.length!==12)throw Error("common base");let bit=Array(nv+1).fill(-1);ground.forEach((a,i)=>{if(a.label===null)return;let z=Number(I[i])^(B[a.v].G>>a.j&1);if(bit[a.label]>=0&&bit[a.label]!==z)throw Error("alias");bit[a.label]=z;});
for(let{Q,priv}of gadgets){let best=4,sol=0;for(let z=0;z<4;z++){priv.forEach((v,j)=>bit[v]=z>>j&1);let bad=Q.filter(i=>!rows[i].some(l=>Boolean(bit[Math.abs(l)])===(l>0))).length;if(bad<best){best=bad;sol=z;}}priv.forEach((v,j)=>bit[v]=sol>>j&1);}
let actual=rows.filter(R=>!R.some(l=>Boolean(bit[Math.abs(l)])===(l>0))).length;if(actual!==best||bit.slice(1).some(x=>x<0))throw Error("backfill");
console.log(JSON.stringify({tiny,ordinary:{rows:rows.length,variables:nv,gadgets:copyCount,visible:vis.size,localTruthAssignments:localAssignments},certificate:{best,optimalWords:words.length,tightMenus:B.map(G=>G.T),localEdgeCounts:B.map(G=>G.rec.edges),canonicalAllTightSupported:true,recoveredPrice:price.slice(1),dual,minSlack,slacks},round:{paths,dummyOracleChecks:dualDummyChecks,selectedDummies:count[6],localRealCounts:mask.map(x=>pop(x&7)),word:bit.slice(1,7).join(""),actualBad:actual,checks:rows.length}},null,2));
