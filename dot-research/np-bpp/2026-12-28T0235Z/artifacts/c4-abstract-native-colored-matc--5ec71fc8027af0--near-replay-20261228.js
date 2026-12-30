// Genuine native cubic active-row colored matching response menus, weighted convex color slot flow and legal trim.
// Exact small forced-B K33 interaction plus larger fixed-gap-NO low-girth torus control; actual row-only derived H comps given verified Z partition.
"use strict";
const A={L:2,E:[[0,2],[0,2],[0,3],[1,2],[1,3],[1,3]],C:[0,0,1,2,1,2],active:[0,1,2],private:[]},
BGood={L:3,E:[[0,4],[0,5],[0,5],[1,3],[1,4],[1,5],[2,3],[2,3],[2,4]],C:[0,0,1,0,2,2,3,4,2],active:[1,3,4],private:[0,2]},
BForced={L:3,E:[[0,4],[0,5],[0,5],[1,3],[1,4],[1,5],[2,3],[2,3],[2,4]],C:[0,0,1,1,2,3,0,4,1],active:[2,3,4],private:[0,1]};
function comb(L,k){let out=[];function rec(i,V){if(V.length===k){out.push(V);return;}for(let j=i;j<L.length-(k-V.length)+1;j++)rec(j+1,[...V,L[j]]);}rec(0,[]);return out;}
const pop=x=>{let p=0;while(x){p+=x&1;x>>>=1;}return p;};
function make(kind,m){let t=kind==="small"?3:m*m,inter=[],aport=Array.from({length:t},()=>[]),bport=Array.from({length:t},()=>[]),id=(i,j)=>(i+m)%m*m+(j+m)%m;
 if(kind==="small"){for(let a=0;a<t;a++)for(let b=0;b<t;b++){let e=inter.length;inter.push([a,b]);aport[a].push(e);bport[b].push(e);} }
 else for(let i=0;i<m;i++)for(let j=0;j<m;j++){let a=id(i,j);for(let b of [a,id(i-1,j),id(i,j-1)]){let e=inter.length;inter.push([a,b]);aport[a].push(e);bport[b].push(e);}}
 let pos=10*t,rows=Array.from({length:15*t},()=>[]),mat=0;const add=(G,base,cmap)=>{for(let i=0;i<G.E.length;i++){let[a,b]=G.E[i],z=pos+cmap[G.C[i]];if(z<pos||z>=rows.length)throw Error("color");rows[base+a].push(mat);rows[base+b].push(mat);rows[z].push(mat++);}};
 for(let a=0;a<t;a++)add(A,4*a,aport[a]);
 for(let b=0;b<t;b++){let force=kind==="large"||b<2,ids=bport[b].slice(),G=force?BForced:BGood;if(force){let aim=kind==="small"?0:(Math.floor(b/m)%2===0?b:id(Math.floor(b/m)+1,b%m)),chosen=ids.findIndex(e=>inter[e][0]===aim);if(chosen<0)throw Error("aim");[ids[0],ids[chosen]]=[ids[chosen],ids[0]];}
 let cmap=[];G.active.forEach((c,j)=>cmap[c]=ids[j]);G.private.forEach((c,j)=>cmap[c]=3*t+2*b+j);add(G,4*t+6*b,cmap);}
 if(mat!==15*t||rows.length!==mat||rows.some(R=>R.length!==3||new Set(R).size!==3)||new Set(rows.map(R=>R.slice().sort((a,b)=>a-b).join())).size!==rows.length)throw Error("proper simple");
 return {rows,pos,t,inter};}
function parse({rows,pos}){let N=rows.length,inc=Array.from({length:N},()=>[]);rows.forEach((R,v)=>R.forEach(e=>inc[e].push(v)));if(inc.some(L=>L.length!==3||new Set(L).size!==3||L.filter(r=>r>=pos).length!==1))throw Error("verified partition");
 let edge=inc.map(L=>({uv:L.filter(r=>r<pos),color:L.find(r=>r>=pos)})),adj=Array.from({length:pos},()=>[]);edge.forEach(({uv:[u,v]},i)=>{adj[u].push([v,i]);adj[v].push([u,i]);});let cc=Array(pos).fill(-1),side=Array(pos).fill(-1),blocks=[];
 for(let i=0;i<pos;i++)if(cc[i]<0){let Q=[i],idx=blocks.length,es=new Set;cc[i]=idx;side[i]=0;for(let j=0;j<Q.length;j++){let u=Q[j];for(let[v,e]of adj[u]){es.add(e);if(cc[v]<0){cc[v]=idx;side[v]=1^side[u];Q.push(v);}else if(cc[v]!==idx||side[v]===side[u])throw Error("bipartite");}}blocks.push({vertices:Q,edges:[...es].sort((a,b)=>a-b)});}
 let parts=Array.from({length:N-pos},()=>new Set);edge.forEach(({uv,color})=>parts[color-pos].add(cc[uv[0]]));let shared=parts.flatMap((s,i)=>s.size>1?[i+pos]:[]),privateLabels=parts.flatMap((s,i)=>s.size===1?[i+pos]:[]);
 for(let b of blocks){let colors=[...new Set(b.edges.map(i=>edge[i].color))].sort((a,b)=>a-b);b.bound=colors.filter(c=>parts[c-pos].size>1);b.priv=colors.filter(c=>parts[c-pos].size===1);b.k=b.vertices.length/2-b.priv.length;b.PM=comb(b.edges,b.vertices.length/2).filter(I=>new Set(I.flatMap(i=>edge[i].uv)).size===b.vertices.length);b.menu=new Map;
 for(let I of b.PM){let ct=new Map;I.forEach(i=>ct.set(edge[i].color,(ct.get(edge[i].color)||0)+1));if(!b.priv.every(c=>ct.get(c)===1)||!b.bound.every(c=>(ct.get(c)||0)<=1))continue;let x=b.bound.reduce((s,c,j)=>s+((ct.get(c)||0)<<j),0);if(pop(x)!==b.k)throw Error("rank");b.menu.set(x,I);}
 if(!b.menu.size)throw Error("empty");let R=[...b.menu.keys()];for(let x of R)for(let y of R)for(let i=0;i<b.bound.length;i++)if((x>>i&1)&&!(y>>i&1)){if(!b.bound.some((_,j)=>(y>>j&1)&&!(x>>j&1)&&b.menu.has(x^(1<<i)^(1<<j))))throw Error("exchange");}
 b.allowed=b.bound.filter((_,j)=>R.some(x=>x>>j&1));let uni=comb(b.allowed,b.k).every(L=>b.menu.has(L.reduce((s,c)=>s|(1<<b.bound.indexOf(c)),0)));if(!uni)throw Error("flow requires local uniform");}
 let cleanChecks=0,cleanAccepted=0;for(let b of blocks)for(let mask=0;mask<(1<<b.edges.length);mask++){let I=b.edges.filter((_,j)=>mask>>j&1),S=new Set(I);cleanChecks++;let ok=b.vertices.every(v=>rows[v].filter(e=>S.has(e)).length===1)&&b.priv.every(c=>rows[c].filter(e=>S.has(e)).length===1);if(ok){cleanAccepted++;let C=new Map;I.forEach(i=>C.set(edge[i].color,(C.get(edge[i].color)||0)+1));if(b.bound.every(c=>(C.get(c)||0)<=1)){let x=b.bound.reduce((s,c,j)=>s+((C.get(c)||0)<<j),0);if(!b.menu.has(x))throw Error("clean response");}else throw Error("expected all clean responses distinct in carrier");}}let seen=new Set([0]),Q=[0];for(let h=0;h<Q.length;h++)for(let e of rows[Q[h]])for(let v of inc[e])if(!seen.has(v)){seen.add(v);Q.push(v);}if(seen.size!==N)throw Error("connected");
 return {blocks,parts,shared,privateLabels,inc,edge,cc,cleanChecks,cleanAccepted};}
function flowSolve(P){let b=P.blocks.length,C=P.shared.length,N=2+b+C,src=0,sink=N-1,adj=Array.from({length:N},()=>[]),links=[];
 function add(u,v,cap,cost){let a={v,cap,cost,rev:adj[v].length,initial:cap},d={v:u,cap:0,cost:-cost,rev:adj[u].length,initial:0};adj[u].push(a);adj[v].push(d);return a;}
 let K=0;for(let i=0;i<b;i++){let B=P.blocks[i];add(src,1+i,B.k,0);K+=B.k;for(let c of B.allowed){let e=add(1+i,1+b+P.shared.indexOf(c),1,0);links.push({i,c,e});}}
 for(let i=0;i<C;i++)for(let cost of [-1,1,1])add(1+b+i,sink,1,cost);
 let total=0,flow=0,maxPath=0;while(flow<K){let d=Array(N).fill(Infinity),pv=Array(N).fill(null);d[src]=0;for(let rep=0;rep<N-1;rep++){let changed=false;for(let u=0;u<N;u++)if(Number.isFinite(d[u]))for(let j=0;j<adj[u].length;j++){let e=adj[u][j];if(e.cap&&d[e.v]>d[u]+e.cost){d[e.v]=d[u]+e.cost;pv[e.v]=[u,j];changed=true;}}if(!changed)break;}
 if(!Number.isFinite(d[sink]))throw Error("flow");let len=0;for(let v=sink;v!==src;){let[u,j]=pv[v],e=adj[u][j];e.cap--;adj[v][e.rev].cap++;v=u;if(++len>N)throw Error("path");}total+=d[sink];flow++;maxPath=Math.max(maxPath,len);}
 let mask=Array(b).fill(0);for(let{i,c,e}of links)if(e.cap===0)mask[i]|=1<<P.blocks[i].bound.indexOf(c);
 let chosen=mask.flatMap((x,i)=>{let I=P.blocks[i].menu.get(x);if(!I)throw Error("menu backfill");return I;});return {F:total+C,chosen,mask,flow,maxPath};}
function verify(kind,m){let G=make(kind,m),P=parse(G),R=flowSolve(P),S=new Set(R.chosen),N=G.rows.length;if(S.size!==N/3||G.rows.slice(0,G.pos).some(row=>row.filter(e=>S.has(e)).length!==1))throw Error("active");
 let c=G.rows.slice(G.pos).map(row=>row.filter(e=>S.has(e)).length),F=c.reduce((s,v)=>s+Math.abs(v-1),0),excess=c.reduce((s,v)=>s+Math.max(0,v-1),0);if(F!==R.F||F!==2*excess)throw Error("cost");
 for(let row of G.rows.slice(G.pos)){let M=row.filter(e=>S.has(e));for(let i=1;i<M.length;i++)S.delete(M[i]);}
 let counts=G.rows.map(row=>row.filter(e=>S.has(e)).length),D=counts.filter(x=>x===0).length;if(counts.some(x=>x>1)||D!==3*excess||S.size!==N/3-excess)throw Error("trim");
 // Clean-component conflict certificate from actual parsed menu incidence.
 let collisions=[];for(let i=0;i<P.blocks.length;i++){let b=P.blocks[i];if(b.k!==2||b.menu.size!==3||b.priv.length!==0)continue;let forced=[];
 for(let c of b.bound){let j=[...P.parts[c-G.pos]].find(v=>v!==i),B=P.blocks[j];if(B.menu.size===1&&B.k===1&&B.allowed[0]===c)forced.push(j);}
 if(forced.length>=2)collisions.push([i,...forced.slice(0,2)]);}
 let touched=new Set,lower=0;for(let L of collisions){if(L.every(i=>!touched.has(i))){L.forEach(i=>touched.add(i));lower++;}}
 let brute=null;if(kind==="small"){let all=0,accepted=0,min=Infinity,minAcc=Infinity,exact=0;function dfs(h,I){if(h===P.blocks.length){all++;let S=new Set(I),ct=G.rows.slice(G.pos).map(row=>row.filter(e=>S.has(e)).length),f=ct.reduce((s,k)=>s+Math.abs(k-1),0);min=Math.min(min,f);exact+=f===0?1:0;let ok=P.blocks.every(B=>{let T=B.edges.filter(e=>S.has(e)),C=new Map;T.forEach(e=>C.set(P.edge[e].color,(C.get(P.edge[e].color)||0)+1));return B.priv.every(c=>C.get(c)===1)&&B.bound.every(c=>(C.get(c)||0)<=1);});if(ok){accepted++;minAcc=Math.min(minAcc,f);}return;}for(let J of P.blocks[h].PM)dfs(h+1,[...I,...J]);}dfs(0,[]);if(min!==F||minAcc!==F||exact)throw Error("brute");brute={all,accepted,min,minAcc,exact};}
 let expected=kind==="small"?1:G.t/2;if(excess!==expected||lower!==expected)throw Error("strict");
 return {kind,m,N,positiveRows:G.pos,zeroRows:N-G.pos,components:P.blocks.length,privateColors:P.privateLabels.length,sharedColors:P.shared.length,menus:P.blocks.map(B=>B.menu.size),localMatchings:P.blocks.map(B=>B.PM.length),flow:R.flow,maxPath:R.maxPath,F,excess,D,finalSelected:S.size,allWordNonexactLower:lower,allLegalParityDefectLower:Math.ceil(2*lower/3),disjointCleanConflictTriples:lower,cleanChecks:P.cleanChecks,cleanAccepted:P.cleanAccepted,brute,allRowsChecked:N};}
console.log(JSON.stringify({small:verify("small",0),large:verify("large",4)},null,2));
