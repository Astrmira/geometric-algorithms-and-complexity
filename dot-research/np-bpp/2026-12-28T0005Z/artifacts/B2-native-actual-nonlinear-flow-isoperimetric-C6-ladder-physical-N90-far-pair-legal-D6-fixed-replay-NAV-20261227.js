// NAV fixed C6 circular-ladder actual cubic flow carrier, one far-pair legal D6.
function main(){
 const l=6,n=2*l,edges=[];
 for(let i=0;i<l;i++)edges.push([i,(i+1)%l],[l+i,l+(i+1)%l],[i,l+i]);
 const m=edges.length,N=5*m,part=v=>((v%l)+(v>=l?1:0))%2;
 let adj=Array.from({length:n},()=>[]);for(let [i,[a,b]]of edges.entries()){if(part(a)===part(b))throw Error('bip');adj[a].push([b,i]);adj[b].push([a,i]);}
 if(adj.some(a=>a.length!==3))throw Error('deg');
 let gammaNum=Infinity,gammaDen=1,cutchecks=0;for(let S=1;S<(1<<n)-1;S++){let k=0;for(let i=0;i<n;i++)k+=(S>>i)&1;if(k>n/2)continue;let c=edges.filter(([a,b])=>((S>>a)&1)!==((S>>b)&1)).length;cutchecks++;if(c*gammaDen<gammaNum*k){gammaNum=c;gammaDen=k}}
 function bfs(st,target=null,flow=null,cap=null){let seen=Array(n).fill(-1),pe=Array(n).fill(-1),queue=[st];seen[st]=st;for(let u of queue){if(u===target)break;for(let [v,i]of adj[u]){let sign=part(u)===0?1:-1;if(seen[v]<0&&(!flow||sign*flow[i]<cap)){seen[v]=u;pe[v]=i;queue.push(v);}}}return{seen,pe};}
 function path(st,goal,b){let out=[];for(let v=goal;v!==st;v=b.seen[v]){if(b.seen[v]<0)throw Error('no path');out.push({from:b.seen[v],to:v,e:b.pe[v]})}return out.reverse();}
 const u=0,B=bfs(u);let v=-1,best=-1;for(let j=0;j<n;j++)if(part(j)!==part(u)){let len=path(u,j,B).length;if(len>best){best=len;v=j}}
 let mates=Array(n).fill(-1),mateEdge=Array(n).fill(-1);
 function aug(a,seen){for(let [b,i]of adj[a])if(b!==v&&!seen.has(b)){seen.add(b);if(mates[b]<0||aug(mates[b],seen)){mates[b]=a;mateEdge[b]=i;return true}}return false}
 for(let a=0;a<n;a++)if(part(a)===0&&a!==u)if(!aug(a,new Set))throw Error('Hall');
 let phase=Array(m).fill(0);for(let b=0;b<n;b++)if(mateEdge[b]>=0)phase[mateEdge[b]]=1;
 let counts=adj.map(L=>L.reduce((a,[v,i])=>a+phase[i],0));for(let i=0;i<n;i++)if(counts[i]!==((i===u||i===v)?0:1))throw Error('matching');
 const rows=[];for(let c=0;c<3;c++)for(let a=0;a<n;a++)rows.push(adj[a].map(([_,e])=>c*m+e));
 for(let i=0;i<m;i++)for(let c=0;c<3;c++)rows.push([c*m+i,3*m+2*i,3*m+2*i+1]);
 let occ=Array.from({length:N},()=>[]),keys=new Set;for(let [j,row]of rows.entries()){if(row.length!==3||new Set(row).size!==3)throw Error('proper');let k=[...row].sort((a,b)=>a-b).join(',');if(keys.has(k))throw Error('repeat');keys.add(k);for(let z of row)occ[z].push(j)}if(occ.some(a=>a.length!==3)||rows.length!==N)throw Error('raw deg');
 let seen=new Set([0]),Q=[0];for(let j of Q)for(let z of rows[j])for(let h of occ[z])if(!seen.has(h)){seen.add(h);Q.push(h)}if(seen.size!==N)throw Error('raw connected');
 function full(z){let w=[];for(let c=0;c<3;c++)w.push(...z);for(let i=0;i<m;i++)w.push(1-z[i],0);return w}
 const initial=full(phase),initialCounts=rows.map(r=>r.reduce((a,i)=>a+initial[i],0)),W=initial.reduce((a,b)=>a+b,0),D=initialCounts.filter(v=>v%2===0).length;
 if(W!==N/3-2||D!==6||initialCounts.filter(x=>x!==1).length!==6)throw Error('legal');
 let f=Array(m).fill(0),r=counts.map((v,j)=>(part(j)===0?1:-1)*(v-1)),s=r.map(v=>-v),R=Math.max(...s.map(Math.abs)),cap=Math.ceil(2*R*gammaDen/gammaNum),P=path(u,v,bfs(u,v,f,cap));
 for(let {from,e}of P)f[e]+=part(from)===0?1:-1;
 const div=adj.map((L,j)=>L.reduce((a,[v,i])=>a+(part(j)===0?1:-1)*f[i],0));
 if(div.some((x,j)=>x!==s[j])||f.some(x=>Math.abs(x)>cap))throw Error('correction');
 const output=full(phase.map((x,i)=>x+f[i])),outputCounts=rows.map(r=>r.reduce((a,i)=>a+output[i],0));
 if(outputCounts.some(x=>x!==1))throw Error('integer exact');
 const distanceSq=output.reduce((a,x,i)=>a+(x-initial[i])**2,0);
 if(distanceSq!==4*best||P.length!==best)throw Error('distance');
 return{G:{n,m,edges,part:Array.from({length:n},(_,i)=>part(i)),gamma:[gammaNum,gammaDen],cutchecks},raw:{N,rows,initial,initialCounts,output,outputCounts,W,D},missing:{u,v,distance:best,phase,path:P,cap,s,f,distanceSq,lower:4*best}};
}
if(typeof module!=='undefined'&&require.main===module)console.log(JSON.stringify(main(),null,2));
