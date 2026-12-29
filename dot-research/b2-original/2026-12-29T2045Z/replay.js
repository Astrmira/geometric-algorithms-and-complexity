const FIX=[{"m":3,"g":3,"A":[[0,0],[1,2],[2,1]]},{"m":11,"target":3,"g":3,"A":[[0,0],[9,2],[1,4]],"attempt":1},{"m":31,"target":4,"g":4,"A":[[0,0],[9,28],[29,14]],"attempt":1},{"m":43,"A":[[0,0],[35,14],[19,10]],"g":5},{"m":101,"target":5,"g":6,"A":[[0,0],[53,68],[59,18]],"attempt":1},{"m":503,"target":6,"g":6,"A":[[0,0],[417,6],[51,44]],"attempt":1},{"m":1019,"target":6,"g":6,"A":[[0,0],[907,918],[713,748]],"attempt":1}];

'use strict';
function chk(v,s){if(!v)throw Error(s);}
function rnd(seed){let k=seed>>>0;return n=>{k=(Math.imul(1664525,k)+1013904223)>>>0;return k%n;};}
function make(f){let {m,A}=f,N=3*m,rows=[];for(let k=0;k<3;k++)for(let i=0;i<m;i++)rows.push([i,m+(i+A[k][0])%m,2*m+(i+A[k][1])%m]);
 let adj=Array.from({length:2*N},()=>[]);for(let j=0;j<N;j++)for(let x of rows[j]){adj[x].push(N+j);adj[N+j].push(x);}
 chk(rows.length===N&&new Set(rows.map(x=>x.join(','))).size===N,'simple rows');chk(adj.every(x=>x.length===3),'3,3 regular');
 let vis=new Uint8Array(2*N),q=[0];vis[0]=1;for(let i=0;i<q.length;i++)for(let v of adj[q[i]])if(!vis[v]){vis[v]=1;q.push(v);}chk(q.length===2*N,'connected');
 let g=Infinity;
 for(let root of [0,m,2*m,3*m,4*m,5*m]){let d=new Int16Array(2*N);d.fill(-1);let p=new Int32Array(2*N);p.fill(-1);let Q=[root];d[root]=0;for(let i=0;i<Q.length;i++){let u=Q[i];if(d[u]>=8)continue;for(let v of adj[u]){if(d[v]<0){d[v]=d[u]+1;p[v]=u;Q.push(v);}else if(p[u]!==v&&p[v]!==u)g=Math.min(g,d[u]+d[v]+1);}}}
 chk(g===2*f.g,'exact girth by translation orbits');
 return{N,m,rows,adj,g:f.g};
}

function bits(N,L){let a=new Uint8Array(N);for(let i of L){chk(!a[i],'distinct known label');a[i]=1;}return a;}
function sum(a){return a.reduce((s,x)=>s+x,0);}
function xorDist(a,b){return a.reduce((s,x,i)=>s+(x!==b[i]),0);}
function connectedFixture(m,A,k,group=2){let G=make({m,A,g:4}),N0=G.N,N=k*N0,rows=[];
 for(let b=0;b<k;b++)for(let row of G.rows)rows.push(row.map(v=>v+b*N0));
 for(let b=0;b<k-1;b++){let a=b*N0+2,c=(b+1)*N0+5;[rows[a][group],rows[c][group]]=[rows[c][group],rows[a][group]];}
 let adj=Array.from({length:2*N},()=>[]);for(let j=0;j<N;j++)for(let v of rows[j]){adj[v].push(N+j);adj[N+j].push(v);}
 chk(adj.every(A=>A.length===3)&&new Set(rows.map(x=>x.join(','))).size===N,'connected fixture regular/simple');
 let Q=[0],vis=new Uint8Array(2*N);vis[0]=1;for(let i=0;i<Q.length;i++)for(let v of adj[Q[i]])if(!vis[v]){vis[v]=1;Q.push(v);}chk(Q.length===2*N,'connected fixture');
 let g=Infinity;for(let root=0;root<2*N;root++){let d=new Int16Array(2*N);d.fill(-1);let p=new Int32Array(2*N);p.fill(-1);let q=[root];d[root]=0;for(let i=0;i<q.length;i++){let u=q[i];if(d[u]>=4)continue;for(let v of adj[u]){if(d[v]<0){d[v]=d[u]+1;p[v]=u;q.push(v);}else if(p[u]!==v&&p[v]!==u)g=Math.min(g,d[u]+d[v]+1);}}}chk(g>=8,'girth>=4');return{N,N0,m,k,rows,adj,g:g/2};}
function groupSet(N0,m,groups){let L=[];for(let b=0;b<groups.length;b++)for(let i=0;i<m;i++)L.push(b*N0+groups[b]*m+i);return bits(N0*groups.length,L);}
function legal(G,X){chk(sum(X)===G.N/3,'known witness weight');for(let r of G.rows)chk(r.reduce((s,u)=>s+X[u],0)===1,'known legal');}
function components(J,V){let seen=new Uint8Array(J.length),out=[];for(let v of V){if(seen[v])continue;let Q=[v];seen[v]=1;for(let i=0;i<Q.length;i++)for(let w of J[Q[i]])if(!seen[w]){seen[w]=1;Q.push(w);}out.push(Q);}return out;}
function triple(G,X,Y,Z){
 [X,Y,Z].forEach(W=>legal(G,W));let N=G.N,major=X.map((x,i)=>(x+Y[i]+Z[i]>=2)?1:0),par=X.map((x,i)=>x^Y[i]^Z[i]),rainbow=0,one0=0,two=0,D=0,vc=Array(8).fill(0);
 for(let i=0;i<N;i++)vc[X[i]+2*Y[i]+4*Z[i]]++;
 let J=Array.from({length:N},()=>[]),Gedges=0,rr=0;
 for(let row of G.rows){let p=row.find(v=>X[v]),q=row.find(v=>Y[v]),r=row.find(v=>Z[v]),k=new Set([p,q,r]).size,mc=row.reduce((s,v)=>s+major[v],0),pc=row.reduce((s,v)=>s+par[v],0);
  if(k===3){rainbow++;chk(mc===0&&pc===3,'rainbow majority/parity');}
  else{chk(mc===1&&pc===1,'nonrainbow counts');if(k===1)one0++;else two++;}
  if((3-mc)%2)D++;
  if(p!==q){chk(!J[p].includes(q),'simple trade');J[p].push(q);J[q].push(p);Gedges++;let a=1-major[p],b=major[q];chk(a>=b,'one-sided cut');chk((a===1&&b===0)===(k===3),'rainbow cut');if(a>b)rr++;}
  else chk(k!==3,'rainbow requires pair differ');
 }
 chk(D===rainbow&&rainbow%3===0&&sum(major)===(N-rainbow)/3&&sum(par)===(N+2*rainbow)/3,'global median formulas');
 for(let i=0;i<3;i++)chk(vc[1<<i]-vc[7^(1<<i)]===rainbow/3,'single/double membership balance');
 const dxy=xorDist(X,Y),dyz=xorDist(Y,Z),dzx=xorDist(Z,X);
 chk(3*(dxy+dyz+dzx)/2===2*two+3*rainbow,'pair overlap rows');
 chk(xorDist(major,X)+xorDist(major,Y)+xorDist(major,Z)===(dxy+dyz+dzx)/2,'median Hamming identity');
 let V=[];for(let i=0;i<N;i++)if(X[i]!==Y[i])V.push(i);
 chk(Gedges===3*dxy/2&&rr===rainbow,'trade edge counts');
 let C=components(J,V),componentRows=0,local=0,zero=0,partial=0,metas=[];
 for(let comp of C){
  chk(comp.every(i=>J[i].length===3),'trade cubic');
  let W=comp.filter(i=>X[i]!==major[i]),Wt=new Set(W),Q=comp.length;
  let cut=W.reduce((u,i)=>u+J[i].filter(j=>!Wt.has(j)).length,0),r1=W.filter(i=>X[i]).length,s1=W.length-r1;
  chk(cut===3*(r1-s1)&&cut%3===0,'component directed cut multiple3');componentRows+=cut;
  if(cut===0){chk(W.length===0||W.length===Q,'zero cut component');zero++;}
  else{
   let minor=W.length<=Q-W.length?W:comp.filter(i=>!Wt.has(i)),st=new Set(minor),K=J.map((A,i)=>st.has(i)?A.filter(j=>st.has(j)):[]),ed=minor.reduce((s,i)=>s+K[i].length,0)/2,cc=components(K,minor).length,beta=ed-minor.length+cc;
   chk(cut===minor.length+2*cc-2*beta,'minority cut cycle-rank');
   let g0=2*Math.ceil(G.g/2);if(minor.length<g0){chk(beta===0&&cut>=minor.length+2*cc,'small minority forest');local++;}
   if(cut<minor.length){
    let r=Math.ceil(G.g/2),h=BigInt(minor.length),num=BigInt(2*minor.length-cut),a=1n,b=1n,T=1n;
    for(let i=1;i<r;i++){a*=num;b*=h;T=T*h+a;}
    chk(h*b>=2n*T,'minority Moore');}
   partial++;metas.push({size:Q,cut,minor:minor.length,components:cc,beta});
  }
 }chk(componentRows===rainbow,'total rainbow decomposition');
 return{N,rainbow,majorWeight:sum(major),pairTradeComponents:C.length,zero,partial,local,rows:N,metas};
}
function family(G,F){
 F.forEach(X=>legal(G,X));let N=G.N,U=Array.from({length:N},(_,i)=>F.some(X=>X[i])),fixed=Array.from({length:N},(_,i)=>F.every(X=>X[i])),V=[];for(let i=0;i<N;i++)if(U[i]&&!fixed[i])V.push(i);
 let J=Array.from({length:N},()=>[]),forced=0;
 for(let row of G.rows){let Q=row.filter(i=>U[i]);chk(Q.length>=1&&Q.length<=2,'known family at most two supported labels per row');if(Q.length===1){chk(fixed[Q[0]],'forced unique support');forced++;}else{let[a,b]=Q;chk(!fixed[a]&&!fixed[b]&&!J[a].includes(b),'variable row pair');J[a].push(b);J[b].push(a);}}
 chk(V.every(i=>J[i].length===3),'varying graph cubic');let C=components(J,V);for(let X of F)for(let c of C){let base=F[0],sw=X[c[0]]!==base[c[0]];chk(c.every(i=>(X[i]!==base[i])===sw),'known family orientation uniform');}
 return{N,known:F.length,forcedRows:forced,varying:V.length,componentSizes:C.map(c=>c.length)};
}
let results=[];
for(let f of FIX){let G=make(f),m=f.m,X=groupSet(G.N,m,[0]),Y=groupSet(G.N,m,[1]),Z=groupSet(G.N,m,[2]);results.push({type:'all-rainbow',...triple(G,X,Y,Z)});}
let G0=connectedFixture(31,[[0,0],[9,28],[29,14]],3,2),F=[];
for(let b of [0,1,2,3,4,5,6,7])F.push(groupSet(G0.N0,G0.m,[b&1,(b>>1)&1,(b>>2)&1]));
for(let T of [[0,1,2],[1,2,4],[0,3,7],[1,6,7],[3,5,6],[3,4,5],[0,7,2],[1,1,7],[0,0,0],[2,3,4],[4,5,7],[1,2,3]])results.push({type:'known component-cube witnesses',...triple(G0,F[T[0]],F[T[1]],F[T[2]])});
let fam=family(G0,F),G1=connectedFixture(31,[[0,0],[9,28],[29,14]],2,1),
 X=groupSet(G1.N0,G1.m,[0,0]),Y=groupSet(G1.N0,G1.m,[1,1]),Z=groupSet(G1.N0,G1.m,[2,0]);
results.push({type:'connected partial rainbow',...triple(G1,X,Y,Z)});results.push({type:'connected permuted witness roles',...triple(G1,X,Z,Y)});results.push({type:'connected permuted witness roles',...triple(G1,Y,Z,X)});
const data={results,family:fam};if(typeof console!=='undefined')console.log(JSON.stringify(data));data;