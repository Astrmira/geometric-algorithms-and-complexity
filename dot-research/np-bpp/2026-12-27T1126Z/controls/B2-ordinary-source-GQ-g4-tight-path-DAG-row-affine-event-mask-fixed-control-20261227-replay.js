// Usage: node replay.js <public GQ raw.json> <public GQ initial result.json>
const fs=require("fs");const raw=JSON.parse(fs.readFileSync(process.argv[2],"utf8")),w=JSON.parse(fs.readFileSync(process.argv[3],"utf8")).word;
function analyze(raw,w){
 const n=raw.n,m=raw.m,rows=raw.rows,adj=Array.from({length:n},()=>[]),bad=[];
 function ok(x,s){if(!x)throw Error(s)}
 for(let r=0;r<m;r++){let g=false;for(const [v,b] of rows[r])if(w[v]===b){adj[v].push(r);g=true}if(!g)bad.push(r)}
 const M=Array(n).fill(-1),R=Array(m).fill(-1),dist=Array(n);let size=0;
 function bfs(){let q=[],a=false;for(let u=0;u<n;u++)if(M[u]<0){dist[u]=0;q.push(u)}else dist[u]=-1;for(let h=0;h<q.length;h++)for(let r of adj[q[h]]){let v=R[r];if(v<0)a=true;else if(dist[v]<0){dist[v]=dist[q[h]]+1;q.push(v)}}return a}
 function dfs(u){for(let r of adj[u]){let v=R[r];if(v<0||(dist[v]===dist[u]+1&&dfs(v))){M[u]=r;R[r]=u;return true}}dist[u]=-1;return false}
 while(bfs())for(let u=0;u<n;u++)if(M[u]<0&&dfs(u))size++;
 ok(size===n,"canonical GQ word");
 function rank(A){
  if(!A.length)return 0;
  A=A.map(r=>r.map(BigInt));let i=0,prev=1n;
  for(let j=0;j<A[0].length&&i<A.length;j++){
   let k=i;while(k<A.length&&A[k][j]===0n)k++;if(k===A.length)continue;
   [A[k],A[i]]=[A[i],A[k]];const p=A[i][j];
   for(let a=i+1;a<A.length;a++){const v=A[a][j];for(let b=j+1;b<A[a].length;b++){const z=A[a][b]*p-v*A[i][b];ok(z%prev===0n,"Bareiss exact");A[a][b]=z/prev}A[a][j]=0n}
   prev=p;i++;
  }return i;
 }
 const K=n+1,A=rows.map((r,i)=>r.filter(([v])=>M[v]!==i).map(([v,b])=>({from:i,to:M[v],v,flip:w[v]===b?0:1,c:K*(w[v]===b?0:1)+1})));
 const inv=new Set(M),summ=[];
 for(const start of bad){
  const d=Array(m).fill(Infinity),done=Array(m).fill(false);d[start]=0;
  for(let it=0;it<m;it++){let u=-1;for(let j=0;j<m;j++)if(!done[j]&&(u<0||d[j]<d[u]))u=j;if(u<0||d[u]===Infinity)break;done[u]=true;for(const e of A[u])if(d[u]+e.c<d[e.to])d[e.to]=d[u]+e.c}
  const sink=m,edges=[],out=Array.from({length:m+1},()=>[]),order=Array.from({length:m},(_,i)=>i).filter(i=>d[i]<Infinity).sort((a,b)=>d[a]-d[b]||a-b);
  function add(e){e.id=edges.length;edges.push(e);out[e.from].push(e)}
  for(const r of order){for(const e of A[r])if(d[e.to]===d[r]+e.c)add({...e,exit:false});if(inv.has(r))add({from:r,to:sink,exit:true,flip:0,v:-1})}
  order.push(sink);
  const pc=Array(m+1).fill(0n);pc[start]=1n;for(const r of order)for(const e of out[r])pc[e.to]+=pc[r];
  const lists=[];
  for(let r=0;r<m;r++){
   const vars=rows[r].map(x=>x[0]),matched=inv.has(r),zbit=matched?8:0;
   const states=Array.from({length:m+1},()=>new Map()),E=edges.length;
   states[start].set(0,Array(E).fill(0));const eq=[],rhs=[];
   for(const u of order)for(const [mask,P] of states[u])for(const e of out[u]){
    let q=mask;if(e.exit){if(matched&&e.from===r)q|=8;}
    else if(e.flip){const pos=vars.indexOf(e.v);if(pos>=0)q|=1<<pos}
    const x=P.slice();x[e.id]++;
    if(!states[e.to].has(q))states[e.to].set(q,x);else{
     const p=states[e.to].get(q);const z=[0,...x.map((v,i)=>v-p[i])];
     if(z.some(x=>x)){eq.push(z);rhs.push(0)}
    }
   }
   let values=new Set();
   for(const [mask,P] of states[sink]){
    let v=rows[r].every(([u,b],i)=>(w[u]^((mask>>i)&1))!==b)?1:0;
    if(matched&&!(mask&8))v=0;
    values.add(v);eq.push([1,...P]);rhs.push(v);
   }
   ok(values.size>0,"paths");
   const a=rank(eq),b=rank(eq.map((x,i)=>[...x,rhs[i]]));
   lists.push({row:r,constant:values.size===1,affine:a===b,rank:a,augRank:b,states:states.reduce((s,x)=>s+x.size,0)})
  }
  summ.push({start,reachable:order.length-2,edges:edges.length,paths:pc[sink].toString(),affine:lists.filter(x=>x.affine).length,nonconstant:lists.filter(x=>!x.constant).length,nonconstantAffine:lists.filter(x=>!x.constant&&x.affine).length,nonlinear:lists.filter(x=>!x.affine).map(x=>x.row),lists});
 }
 return {n,m,bad,matching:M,summary:summ};
}
console.log(JSON.stringify(analyze(raw,w)));
