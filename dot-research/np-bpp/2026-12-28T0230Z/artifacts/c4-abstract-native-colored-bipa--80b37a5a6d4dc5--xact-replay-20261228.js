// Exact all-simple-cycle color-transfer condition versus augmented incidence maximal minors/TU normalization.
// Genuine proper cubic (low-girth) connected analytic native family using two verified multigraph blocks.
"use strict";
const A={name:"A",L:2,E:[[0,2],[0,2],[0,3],[1,2],[1,3],[1,3]],C:[0,0,1,2,1,2],active:[0,1,2],private:[]},
B={name:"B",L:3,E:[[0,4],[0,5],[0,5],[1,3],[1,4],[1,5],[2,3],[2,3],[2,4]],C:[0,0,1,0,2,2,3,4,2],active:[1,3,4],private:[0,2]},
Bad={name:"B forced variant",L:3,E:[[0,4],[0,5],[0,5],[1,3],[1,4],[1,5],[2,3],[2,3],[2,4]],C:[0,0,1,1,2,3,0,4,1],active:[2,3,4],private:[0,1]};
function comb(n,k){let out=[];function rec(i,V){if(V.length===k){out.push(V);return;}for(let j=i;j<n-(k-V.length)+1;j++)rec(j+1,[...V,j]);}rec(0,[]);return out;}
function det(M){const n=M.length;if(!n)return 1n;let X=M.map(r=>r.map(BigInt)),den=1n,s=1n;for(let j=0;j<n-1;j++){let p=j;while(p<n&&!X[p][j])p++;if(p===n)return 0n;if(p!==j){[X[p],X[j]]=[X[j],X[p]];s=-s;}let v=X[j][j];for(let i=j+1;i<n;i++)for(let k=j+1;k<n;k++){let q=X[i][k]*v-X[i][j]*X[j][k];if(q%den)throw Error("Bareiss");X[i][k]=q/den;}den=v;for(let i=j+1;i<n;i++)X[i][j]=0n;}return s*X[n-1][n-1];}
const abs=x=>x<0n?-x:x;
function cycles(G){let {E,L}=G,n=2*L,adj=Array.from({length:n},()=>[]);E.forEach(([u,v],i)=>{adj[u].push([v,i]);adj[v].push([u,i]);});let out=[],seen=new Set;
 for(let root=0;root<n;root++){function dfs(u,V,P,used){for(let[v,e]of adj[u]){if(used>>e&1)continue;let s=u<L?1:-1;if(v===root&&P.length>=1){let Q=[...P,[e,s]],key=used|1<<e;if(!seen.has(key)){seen.add(key);out.push(Q);}}else if(v>=root&&!V.includes(v))dfs(v,[...V,v],[...P,[e,s]],used|1<<e);}}dfs(root,[root],[],0);}return out;}
function PM(G){return comb(G.E.length,G.L).filter(I=>new Set(I.flatMap(i=>G.E[i])).size===2*G.L);}
function count(G,I){let q=Math.max(...G.C)+1,c=Array(q).fill(0);I.forEach(i=>c[G.C[i]]++);return c;}
function analyze(G){let C=cycles(G),q=Math.max(...G.C)+1,cc=C.map(P=>{let d=Array(q).fill(0);for(let[i,s]of P)d[G.C[i]]+=s;return d;}),root=cc.every(d=>d.reduce((s,x)=>s+Math.abs(x),0)<=2),tests=[];
 let D=Array.from({length:2*G.L-1},(_,v)=>G.E.map(([a,b])=>a===v?-1:b===v?1:0)),r=D.length;
 for(let S of [...comb(q,1),...comb(q,2)]){let w=G.C.map(c=>S.includes(c)?1:0),X=[...D,w],m=0n,basis=null,bdet=0n;
  for(let J of comb(G.E.length,r+1)){let d=det(X.map(row=>J.map(i=>row[i])));if(abs(d)>m)m=abs(d);if(!basis&&d){basis=J;bdet=d;}}
  let actual=Math.max(0,...cc.map(d=>Math.abs(S.reduce((s,i)=>s+d[i],0))));if(BigInt(actual)!==m)throw Error("maximal minor cycle gain");
  let tu=null,subchecks=0;if(basis&&abs(bdet)===1n){let U=Array.from({length:r+1},(_,i)=>X[0].map((_,j)=>{let K=basis.slice();K[i]=j;return det(X.map(row=>K.map(k=>row[k])))/bdet;}));tu=true;for(let k=1;k<=r+1;k++)for(let R of comb(r+1,k))for(let J of comb(G.E.length,k)){subchecks++;if(abs(det(R.map(i=>J.map(j=>U[i][j]))))>1n)tu=false;}if(tu!==(m<=1n))throw Error("TU");}
  tests.push({S,actual,basisDet:String(bdet),tu,subchecks});}
 if(root!==tests.every(x=>x.actual<=1))throw Error("root criterion");
 let P=PM(G),menu=new Set;for(let I of P){let c=count(G,I);if(G.private.every(j=>c[j]===1)&&G.active.every(j=>c[j]<=1))menu.add(G.active.reduce((s,j,h)=>s+(c[j]<<h),0));}
 return {name:G.name,cycles:C.length,cycleDeltas:cc,root,perfectMatchings:P.length,menu:[...menu].sort((a,b)=>a-b),tests};}
let blocks=[A,B,Bad].map(analyze);
const m=3,t=m*m,inter=[],aport=Array.from({length:t},()=>[]),bport=Array.from({length:t},()=>[]),id=(i,j)=>(i+m)%m*m+(j+m)%m;
for(let i=0;i<m;i++)for(let j=0;j<m;j++){let u=id(i,j);for(let v of [u,id(i-1,j),id(i,j-1)]){let k=inter.length;inter.push([u,v]);aport[u].push(k);bport[v].push(k);}}
let pos=10*t,colors=5*t,rows=Array.from({length:pos+colors},()=>[]),chosen=[],mat=0;const addBlock=(G,base,cmap,choice)=>{let P=PM(G),I=P.find(I=>{let c=count(G,I);return G.private.every(j=>c[j]===1)&&G.active.every((j,h)=>c[j]===(choice>>h&1));});if(!I)throw Error("local response");
 for(let i=0;i<G.E.length;i++){let[a,b]=G.E[i],z=pos+cmap[G.C[i]];rows[base+a].push(mat);rows[base+b].push(mat);rows[z].push(mat);if(I.includes(i))chosen.push(mat);mat++;}};
for(let u=0;u<t;u++){let ids=aport[u],omit=ids.findIndex(e=>inter[e][0]===inter[e][1]);addBlock(A,4*u,ids,7^(1<<omit));}
for(let v=0;v<t;v++){let ids=bport[v],use=ids.findIndex(e=>inter[e][0]===inter[e][1]),cmap=[];B.active.forEach((c,j)=>cmap[c]=ids[j]);B.private.forEach((c,j)=>cmap[c]=3*t+2*v+j);addBlock(B,4*t+6*v,cmap,1<<use);}
if(mat!==15*t||rows.length!==mat||rows.some(R=>R.length!==3||new Set(R).size!==3)||new Set(rows.map(R=>R.slice().sort((a,b)=>a-b).join())).size!==mat)throw Error("native proper/simple");
let incid=Array.from({length:mat},()=>[]);rows.forEach((R,r)=>R.forEach(i=>incid[i].push(r)));if(incid.some(L=>L.length!==3||L.filter(r=>r>=pos).length!==1))throw Error("degree/partition");let seen=new Set([0]),Q=[0];for(let h=0;h<Q.length;h++)for(let i of rows[Q[h]])for(let r of incid[i])if(!seen.has(r)){seen.add(r);Q.push(r);}if(seen.size!==mat)throw Error("connected");let S=new Set(chosen);if(S.size!==mat/3||rows.some(R=>R.filter(i=>S.has(i)).length!==1))throw Error("exact target");
let cg=Array.from({length:3*t},()=>[]);for(let L of [...aport,...bport])for(let a of L)for(let b of L)if(a!==b)cg[a].push(b);let sc=new Set([0]),Qc=[0];for(let h=0;h<Qc.length;h++)for(let j of cg[Qc[h]])if(!sc.has(j)){sc.add(j);Qc.push(j);}if(sc.size!==3*t)throw Error("active rank");
console.log(JSON.stringify({blocks,family:{m,t,materials:mat,rows:rows.length,positiveRows:pos,colorRows:colors,activeColors:3*t,activeVariationRank:3*t-1,connected:true,properDistinct:true,selected:S.size,exactRowChecks:rows.length}},null,2));
