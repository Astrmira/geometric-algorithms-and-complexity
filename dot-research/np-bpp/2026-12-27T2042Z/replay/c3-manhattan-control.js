// Independent actual Manhattan directed-grid owner truth enumeration, terminal weights integrated.
function run(){const out=[];for(let t of [2,4]){const n=t*t,adj=[];let freeTerm=0;for(let r=0;r<t;r++)for(let c=0;c<t;c++){let d=[],cc=c+(r%2===0?1:-1),rr=r+(c%2===0?-1:1);if(cc>=0&&cc<t)d.push(r*t+cc);if(rr>=0&&rr<t)d.push(rr*t+c);freeTerm+=2-d.length;adj.push(d)}
let Z=0,cornerMass=Array(4).fill(0);const corners=[0,t-1,(t-1)*t,n-1];function reachable(start,rev){let seen=new Set([start]),q=[start];while(q.length){let u=q.pop(),a=rev?adj.map((x,i)=>x.includes(u)?i:-1).filter(x=>x>=0):adj[u];for(const v of a)if(!seen.has(v)){seen.add(v);q.push(v)}}return seen.size}
for(let w=0;w<2**n;w++){let wt=1;for(let i=0;i<n;i++){let k=2-adj[i].length,o=adj[i].reduce((s,j)=>s+(((w>>i)^(w>>j))&1),0);wt*=k===0?o:(2**k)*o+k*(2**(k-1));if(!wt)break}Z+=wt;for(let a=0;a<4;a++)if(corners.filter((v,i)=>i!==a).every(v=>!((w>>v)&1)))cornerMass[a]+=wt}
out.push({t,n,freeTerm,Z,cornerMass,forward:reachable(0,false),reverse:reachable(0,true)})}return {out,scope:"semantic owner truth sums with free terminal spin integration, no raw balanced completion"};
}
run()
