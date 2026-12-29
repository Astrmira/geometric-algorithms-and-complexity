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
function sample(n,k,rr){let A=Array.from({length:n},(_,i)=>i);for(let i=0;i<k;i++){let j=i+rr(n-i);[A[i],A[j]]=[A[j],A[i]];}return A.slice(0,k);}
function moore(s,D,c,g){let r=Math.ceil(g/2),w=D-c;if(w>=s)return false;
 let den=BigInt(s),num=BigInt(2*s-w),P=1n,Q=1n,T=1n;
 // T/den^(r-1) = sum_{i=0}^{r-1}(num/den)^i.
 for(let i=1;i<r;i++){P*=num;Q*=den;T=T*den+P;}
 chk(BigInt(s)*Q>=T,'irregular Moore inequality');
 return true;
}
function study(G,removed,added){let{N,m,rows,adj,g}=G,s=removed.length;chk(s===added.length&&s>0,'equal positive trade size');
 let mark=new Uint8Array(N),newX=new Uint8Array(N);for(let i=0;i<m;i++)newX[i]=1;
 for(let i of removed){chk(i<m&&!mark[i],'distinct removed');mark[i]=1;newX[i]=0;}
 for(let i of added){chk(i>=m&&i<N&&!mark[i],'distinct added');mark[i]=1;newX[i]=1;}
 chk(newX.reduce((s,x)=>s+x,0)===m,'balanced');
 let a=0,b=0,c=0,d=0,e=0,z=0,D=0,q=0;let UF=new Int32Array(N);UF.fill(-1);for(let v=0;v<N;v++)if(mark[v])UF[v]=v;let comps=2*s;
 function find(v){while(UF[v]!==v){UF[v]=UF[UF[v]];v=UF[v];}return v;}
 function union(u,v){u=find(u);v=find(v);if(u!==v){UF[v]=u;comps--;}}
 let J=Array.from({length:N},()=>[]);for(let row of rows){chk(row[0]<m&&row[1]>=m&&row[2]>=m,'given legal X');
  let r=mark[row[0]],k=mark[row[1]]+mark[row[2]],v=newX[row[0]]+newX[row[1]]+newX[row[2]];
  chk(v===1-r+k,'local count');if((3-v)%2===1)D++;
  if(r+k){q++;let U=row.filter(x=>mark[x]);for(let j=1;j<U.length;j++)union(U[0],U[j]);}
  if(r===1&&k===0)a++;else if(r===1&&k===2)b++;else if(r===0&&k===1)c++;else if(r===0&&k===2)d++;else if(r===1&&k===1){e++;let x=row[0],y=mark[row[1]]?row[1]:row[2];chk(!J[x].includes(y),'simple trade edge');J[x].push(y);J[y].push(x);}else z++;
 }
 chk(a===b+c+2*d&&D===a+b+c&&D===2*(b+c+d),'class identities');
 chk(e===3*s-D+c&&q===3*s+c+d,'good and touched');
 let beta=4*s-q+comps;chk(beta>=0&&D===2*(s+comps-beta+b),'support cycle-rank identity');
 chk(J.every((A,i)=>A.length<=3&&A.every(j=>(i<m)!==(j<m))),'trade bipartite degree');
 let girthChecks=0;
 // Leading finite graph check: no good-trade cycle shorter than 2 ceil(g/2).
 // This is local graph geometry, not searching for any solution.
 const minG=2*Math.ceil(g/2);
 for(let i=0;i<N;i++)if(J[i].length){let dist=new Int16Array(N);dist.fill(-1);let par=new Int32Array(N);par.fill(-1);let Q=[i];dist[i]=0;for(let k=0;k<Q.length;k++){let u=Q[k];if(dist[u]>=minG/2)continue;for(let v of J[u]){if(dist[v]<0){dist[v]=dist[u]+1;par[v]=u;Q.push(v);}else if(par[v]!==u&&par[u]!==v)chk(dist[u]+dist[v]+1>=minG,'trade girth');}}girthChecks++;}
 let mw=moore(s,D,c,g);if(2*s<g)chk(beta===0&&D>=2*s+2,'local sharp lower');if(D===0)chk(J.every((U,i)=>!mark[i]||U.length===3)&&s>=2**Math.ceil(g/2)-1,'perfect trade Moore');
 return{D,s,a,b,c,d,e,beta,comps,mw,girthChecks};
}
function path(G,s,start){let{m,N,adj,rows}=G,V=[start],E=[];for(let i=1;i<2*s;i++){
 let u=V.at(-1),row=adj[u].find(x=>!E.length||x!==E.at(-1));chk(row!==undefined,'path continuation row');
 let next=rows[row-N].find(v=>(u<m)!==(v<m));chk(next!==undefined&&!V.includes(next)&&!E.includes(row),'simple alternating path');
 V.push(next);E.push(row);
 }let out=study(G,V.filter(x=>x<m),V.filter(x=>x>=m));chk(out.D===2*s+2&&out.comps===1&&out.beta===0&&out.b===0,'explicit sharp path');
 return out;
}
function trial(f){let G=make(f),rr=rnd(f.m*17),{m,N,g}=G,T={local:0,path:0,perfect:0,near:0,random:0,moore:0,girthChecks:0};
 function add(x,k){T[k]++;if(x.mw)T.moore++;if(2*x.s<g)T.local++;T.girthChecks+=x.girthChecks;}
 let X=Array.from({length:m},(_,i)=>i);
 for(let offset of [m,2*m]){let Y=Array.from({length:m},(_,i)=>offset+i);let q=study(G,X,Y);chk(q.D===0,'named perfect alternate');add(q,'perfect');
  for(let k of [1,Math.max(1,Math.floor(m/20)),Math.max(1,Math.floor(m/10))])for(let t=0;t<5;t++){
    // Predetermined disturbance of a known labeled alternate cover.
    // Type A: put k variables back in X, reducing balanced difference size.
    let back=new Set(sample(m,k,rr)),drop=new Set(sample(m,k,rr)),R=X.filter((_,i)=>!back.has(i)),S=Y.filter((_,i)=>!drop.has(i));
    add(study(G,R,S),'near');
    // Type B: change k alternate-group variables to third group's variables.
    let third=offset===m?2*m:m,S2=Y.filter((_,i)=>!drop.has(i)).concat(sample(m,k,rr).map(x=>third+x));
    add(study(G,X,S2),'near');
  }
 }
 for(let s=1;2*s<g;s++)for(let start of sample(m,Math.min(m,20),rr))add(path(G,s,start),'path');
 for(let s of [...new Set([1,2,3,4,Math.floor(m/8),Math.floor(m/4),Math.floor(m/2),m].filter(x=>x>0&&x<=m))])for(let j=0;j<16;j++){
  let R=sample(m,s,rr),S=sample(2*m,s,rr).map(x=>m+x);add(study(G,R,S),'random');}
 return{m,N,g,A:f.A,...T};
}

function intervalFixture(){
 let f=FIX.find(x=>x.g===4),G=make(f),m=G.m,N0=G.N,k=3,N=k*N0,rows=[];
 for(let b=0;b<k;b++)for(let row of G.rows)rows.push(row.map(v=>v+b*N0));
 // Join the actual incidence graph by swapping third-group incidences.
 // The given X/Y projections and their trade components are unchanged.
 for(let b=0;b<k-1;b++){let a=b*N0+2,c=(b+1)*N0+5;[rows[a][2],rows[c][2]]=[rows[c][2],rows[a][2]];}
 let adj=Array.from({length:2*N},()=>[]);
 for(let r=0;r<N;r++)for(let v of rows[r]){adj[v].push(N+r);adj[N+r].push(v);}
 chk(adj.every(A=>A.length===3)&&new Set(rows.map(x=>x.join(','))).size===N,'component fixture regular/simple');
 let Q=[0],vis=new Uint8Array(2*N);vis[0]=1;for(let i=0;i<Q.length;i++)for(let v of adj[Q[i]])if(!vis[v]){vis[v]=1;Q.push(v);}chk(Q.length===2*N,'component fixture connected');
 let g=Infinity;
 for(let root=0;root<2*N;root++){let d=new Int16Array(2*N);d.fill(-1);let p=new Int32Array(2*N);p.fill(-1);let q=[root];d[root]=0;for(let i=0;i<q.length;i++){let u=q[i];if(d[u]>=f.g)continue;for(let v of adj[u]){if(d[v]<0){d[v]=d[u]+1;p[v]=u;q.push(v);}else if(p[u]!==v&&p[v]!==u)g=Math.min(g,d[u]+d[v]+1);}}}chk(g>=2*f.g,'component fixture girth');
 let J=Array.from({length:N},()=>[]);for(let r of rows){let a=r[0],b=r[1];J[a].push(b);J[b].push(a);}
 let V=new Uint8Array(N),comps=[],which=new Int16Array(N);which.fill(-1);
 for(let i=0;i<N;i++)if(J[i].length&&!V[i]){let q=[i];V[i]=1;for(let x=0;x<q.length;x++)for(let v of J[q[x]])if(!V[v]){V[v]=1;q.push(v);}let z=comps.length;for(let a of q)which[a]=z;comps.push(q.length);}
 chk(comps.length===k&&comps.every(n=>n===2*m),'named independent trade components');
 let rowChecks=0,namedEndpoints=0;
 // Known component-toggle identities only, not search for any unknown cover.
 for(let bits=0;bits<8;bits++){let selected=new Uint8Array(N);for(let b=0;b<k;b++)for(let j=0;j<m;j++){let x=b*N0+j,y=x+m;chk(which[x]===which[y],'same trade component');selected[(bits>>which[x]&1)?y:x]=1;}
  chk(selected.reduce((s,v)=>s+v,0)===k*m,'component weights');
  for(let r of rows){chk(r.reduce((s,i)=>s+selected[i],0)===1,'component toggle legal');rowChecks++;}
  namedEndpoints++;
 }
 return{N,girth:g/2,components:comps,namedEndpoints,rowChecks};
}
const data={fixtures:FIX.map(trial),componentInterval:intervalFixture()};if(typeof console!=='undefined')console.log(JSON.stringify(data));data;