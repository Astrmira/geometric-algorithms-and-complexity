// Independently reconstruct the proper square cubic K4 equality/deficit family.
const n=4,edges=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)edges.push([i,j]);let m=edges.length;const rows=[],degs=Array(n+3*m).fill(0);
for(let e=0;e<m;e++){const [u,v]=edges[e];const a=n+3*e,p=a+1,q=a+2;rows.push([u,a,p],[v,a,q]);}
for(const r of rows)for(const i of r)degs[i]++;const l=degs.length,raw=[],groups=[];
for(let c=0;c<3;c++)for(const r of rows)raw.push(r.map(i=>c*l+i));let N=3*l;
for(let w=0;w<l;w++)for(let s=degs[w];s<3;s++){let a=N++,b=N++;groups.push([w,a,b]);for(let c=0;c<3;c++)raw.push([c*l+w,a,b]);}
const ds=Array(N).fill(0);for(const r of raw)for(const i of r)ds[i]++;
if(N!==126||raw.length!==N||ds.some(x=>x!==3)||new Set(raw.map(r=>r.slice().sort((a,b)=>a-b).join(","))).size!==N||raw.some(r=>new Set(r).size!==3))throw Error("physical");
function endpoint(t){let X=Array(N).fill(0);for(let c=0;c<3;c++){for(let i=0;i<n;i++)X[c*l+i]=t;for(let e=0;e<m;e++)X[c*l+n+3*e]=1-t;}for(const [w,a,b] of groups)X[a]=1-X[w];return X;}
const rcount=X=>raw.map(r=>r.reduce((s,i)=>s+X[i],0));const R=[endpoint(0),endpoint(1)];let deletions=0,nonzero=0;
for(const X of R){if(rcount(X).some(x=>x!==1)||X.reduce((a,b)=>a+b,0)!==N/3)throw Error("endpoint");for(let i=0;i<N;i++)if(X[i]){const Y=X.slice();Y[i]=0;const r=rcount(Y);if(r.filter(x=>x===0).length!==3||r.some(x=>x!==0&&x!==1))throw Error("delete");deletions++;if(R[0][i]!==R[1][i])nonzero++;}}
console.log(JSON.stringify({N,rows:raw.length,degree3:true,endpointWeight:N/3,deletions,nonzero}));
