// Exact weighted/soft local-law dual-tight certificate + signed matroid rounding, actual unweighted proper OR3.
// K4 fixed genuine positive-optimum control, blind raw costs, exact finite primal/dual witness, nontrivial augmentation.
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

const E=[[0,1],[0,2],[0,3],[1,2],[1,3],[2,3]],pPlant=[1,2,3,4,5,6],rPlant=[2,1,2,1],ports=Array.from({length:4},()=>[]);E.forEach(([u,v],e)=>{ports[u].push(e);ports[v].push(e);});
let rows=[],nv=6,copyCount=0;
for(let v=0;v<4;v++){let L=ports[v],g=L.reduce((s,e,j)=>s+(E[e][1]===v?1<<j:0),0),K=1+L.filter(e=>E[e][1]===v).reduce((s,e)=>s+pPlant[e],0);
 for(let x=0;x<8;x++){let cost=K+L.reduce((s,e,j)=>s+(E[e][0]===v?1:-1)*pPlant[e]*(x>>j&1),0)+5*Number(pop(x^g)!==rPlant[v]);if(cost<1)throw Error("nonpositive");let lit=L.map((e,j)=>x>>j&1?-(e+1):e+1);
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
for(let v=0;v<B.length;v++){let G=B[v];G.T=[...new Set(words.map(w=>w.patterns[v]))];if(!isBase(G.T.map(x=>x^G.g),3)||recognize(Array.from({length:8},(_,i)=>i),3))throw Error("tight/full");}
// Recover a relative price vector from exact tight profile differences, no planted price use.
let adjP=Array.from({length:7},()=>[]);for(let G of B)for(let x of G.T)for(let y of G.T){let z=x^G.g,w=y^G.g;if(pop(z^w)!==2)continue;let i=0,j=0;while(!(z>>i&1)||w>>i&1)i++;while(!(w>>j&1)||z>>j&1)j++;let e=G.scope[i],f=G.scope[j],d=G.C[x]-G.C[y];adjP[e].push([f,-d]);adjP[f].push([e,d]);}
let price=Array(7).fill(null);price[1]=0;let Q=[1];for(let h=0;h<Q.length;h++)for(let[f,d]of adjP[Q[h]]){let z=price[Q[h]]+d;if(price[f]===null){price[f]=z;Q.push(f);}else if(price[f]!==z)throw Error("price difference");}if(Q.length!==6)throw Error("price connected");
let lo=-Infinity,hi=Infinity;for(let G of B){let b=G.T[0],base=G.C[b]-G.scope.reduce((s,e,j)=>s+G.sgn[j]*price[e]*(b>>j&1),0);for(let x=0;x<8;x++){let s=G.C[x]-G.scope.reduce((s,e,j)=>s+G.sgn[j]*price[e]*(x>>j&1),0)-base,k=pop(x^G.g)-pop(b^G.g);if(G.T.includes(x)){if(s!==0||k!==0)throw Error("tight equation");}else if(k>0)hi=Math.min(hi,s/k);else if(k<0)lo=Math.max(lo,s/k);else if(s<=0)throw Error("strict");}}
if(!Number.isFinite(lo)||!Number.isFinite(hi)||!(lo<hi))throw Error("dual interval");let shift=(lo+hi)/2,den=4,pnum=price.map(x=>x===null?null:Math.round((x+shift)*den));if(pnum.slice(1).some((x,i)=>x/den!==price[i+1]+shift))throw Error("exact price");
let dual=0,minSlack=Infinity,slacks=0;for(let G of B){let b=G.T[0],mu=den*G.C[b]-G.scope.reduce((s,e,j)=>s+G.sgn[j]*pnum[e]*(b>>j&1),0);dual+=mu;let T=[];for(let x=0;x<8;x++){let s=den*G.C[x]-G.scope.reduce((s,e,j)=>s+G.sgn[j]*pnum[e]*(x>>j&1),0)-mu;if(s<0)throw Error("dual inequality");if(s===0)T.push(x);else minSlack=Math.min(minSlack,s);slacks++;}if(T.join()!==G.T.slice().sort((a,b)=>a-b).join())throw Error("canonical face");G.T=T;}
if(dual!==den*best)throw Error("duality");
// Verify fractional primal mixture over all optimal physical words supports every tight profile.
for(let[e,L]of endpoints){let counts=L.map(a=>words.reduce((s,w)=>s+(w.patterns[a.v]>>a.j&1),0));if(counts[0]!==counts[1])throw Error("primal equality");}
for(let v=0;v<B.length;v++)if(B[v].T.some(x=>!words.some(w=>w.patterns[v]===x)))throw Error("universal support");
// Blind complete local signable-base and global compatible gauge.
let offset=0;for(let G of B){G.rec=recognize(G.T,3);if(!G.rec)throw Error("recognition");G.c=offset;offset+=G.rec.nC;}
let ex=[];for(let[e,L]of endpoints){let [a,b]=L,A=B[a.v],C=B[b.v];ex.push([A.c+A.rec.components[a.j],C.c+C.rec.components[b.j],1^(A.rec.g>>a.j&1)^(C.rec.g>>b.j&1)]);}
let Gsol=xorSolve(offset,ex);if(!Gsol)throw Error("global gauge");let grounds=[],eids=new Map([...endpoints.keys()].map((e,i)=>[e,i]));
for(let v=0;v<4;v++){let G=B[v];G.G=G.rec.g;for(let j=0;j<3;j++)if(Gsol.x[G.c+G.rec.components[j]])G.G^=1<<j;let M=G.T.map(x=>x^G.G);if(!isBase(M,3))throw Error("dualization");G.ind=Array.from({length:8},(_,x)=>M.some(y=>(x&y)===x));for(let j=0;j<3;j++)grounds.push({v,j,e:eids.get(G.scope[j]),label:G.scope[j]});}
let I=Array(grounds.length).fill(false),mask=Array(4).fill(0),owner=Array(6).fill(-1),paths=[];
function recalc(){mask.fill(0);owner.fill(-1);grounds.forEach((a,i)=>{if(I[i]){if(owner[a.e]>=0)throw Error("partition");owner[a.e]=i;mask[a.v]|=1<<a.j;}});if(B.some((G,v)=>!G.ind[mask[v]]))throw Error("matroid");}
while(true){let prev=Array(12).fill(-2),q=[];for(let i=0;i<12;i++)if(!I[i]&&owner[grounds[i].e]<0){prev[i]=-1;q.push(i);}
 let end=-1;for(let h=0;h<q.length&&end<0;h++){let i=q[h],a=grounds[i];if(!I[i]){if(B[a.v].ind[mask[a.v]|1<<a.j]){end=i;break;}for(let j=0;j<12;j++)if(I[j]&&prev[j]===-2){let b=grounds[j],z=mask[a.v]|1<<a.j;if(a.v===b.v)z^=1<<b.j;if(B[a.v].ind[z]){prev[j]=i;q.push(j);}}}else for(let j=0;j<12;j++)if(!I[j]&&prev[j]===-2&&(owner[grounds[j].e]<0||owner[grounds[j].e]===i)){prev[j]=i;q.push(j);}}
 if(end<0)break;let path=[];for(let i=end;i>=0;i=prev[i]){I[i]=!I[i];path.push(i);}paths.push(path.reverse());recalc();
}
if(paths.length!==6||Math.max(...paths.map(p=>p.length))<3)throw Error("nontrivial aug");let bit=Array(nv+1).fill(-1);grounds.forEach((a,i)=>{let z=Number(I[i])^(B[a.v].G>>a.j&1);if(bit[a.label]>=0&&bit[a.label]!==z)throw Error("alias");bit[a.label]=z;});
for(let{Q,priv}of gadgets){let best=4,sol=0;for(let z=0;z<4;z++){priv.forEach((v,j)=>bit[v]=z>>j&1);let bad=Q.filter(i=>!rows[i].some(l=>Boolean(bit[Math.abs(l)])===(l>0))).length;if(bad<best){best=bad;sol=z;}}priv.forEach((v,j)=>bit[v]=sol>>j&1);}
let actual=rows.filter(R=>!R.some(l=>Boolean(bit[Math.abs(l)])===(l>0))).length;if(actual!==best||bit.slice(1).some(x=>x<0))throw Error("backfill");
console.log(JSON.stringify({ordinary:{rows:rows.length,variables:nv,gadgets:copyCount,visible:vis.size,visibleOccurrence:[...vis].map(v=>occ[v].length),localTruthAssignments:localAssignments},certificate:{best,optimalWords:words.map(w=>w.x),tightMenus:B.map(G=>G.T),canonicalAllTightSupported:true,recoveredPrice:pnum.slice(1).map(x=>x/den),strictInterval:[lo,hi],dual:dual/den,minSlack:minSlack/den,slacks,duality:dual===best*den},round:{paths,word:bit.slice(1,7).join(""),actualBad:actual,checks:rows.length}},null,2));
