// Independent exact weighted soft-Hall partition identity and actual block carrier.
let sd=20261229;function rnd(n){sd=(Math.imul(sd,1664525)+1013904223)>>>0;return sd%n}
let out={banks:0,pinnedCases:0,assignmentLeaves:0,matchingLeaves:0,physicalPolicies:0,originalClauseChecks:0,chainChecks:0};
for(let k=0;k<100;k++){let n=2+rnd(7),opts=Array.from({length:n},()=>[]),resources=[];function add(u,v){let id=resources.length;resources.push({u,v});opts[u].push({id,w:1+rnd(5)});if(v>=0)opts[v].push({id,w:1+rnd(5)});}for(let z=0;z<3*n;z++){let i=rnd(n),j=rnd(n);if(i!==j&&opts[i].length<3&&opts[j].length<3&&rnd(3))add(i,j)}for(let i=0;i<n;i++){if(!opts[i].length)add(i,-1);if(opts[i].length<3&&rnd(2))add(i,-1);}
for(let trial=0;trial<4;trial++){let pin=Array.from({length:n},(_,i)=>trial&&rnd(4)===0?rnd(opts[i].length):-1),C=Array(n).fill(-1),direct=0n;
function dfs(v,w){if(v===n){let m=0;for(let [id,e]of resources.entries())if(e.v>=0&&C[e.u]===id&&C[e.v]===id)m++;direct+=w*8n**BigInt(n-m);out.assignmentLeaves++;return}for(let i=0;i<opts[v].length;i++)if(pin[v]<0||i===pin[v]){C[v]=opts[v][i].id;dfs(v+1,w*BigInt(opts[v][i].w));}}
dfs(0,1n);
// Force by zeroing other weights; exact original unnormalized matching expansion.
let W=opts.map((a,i)=>a.reduce((s,e,j)=>s+BigInt(pin[i]<0||pin[i]===j?e.w:0),0n)),E=[];for(let [id,e]of resources.entries())if(e.v>=0){let a=opts[e.u].findIndex(o=>o.id===id),b=opts[e.v].findIndex(o=>o.id===id),u=BigInt(pin[e.u]<0||pin[e.u]===a?opts[e.u][a].w:0),v=BigInt(pin[e.v]<0||pin[e.v]===b?opts[e.v][b].w:0);if(u*v)E.push({u:e.u,v:e.v,w:u*v})}
let ie=0n;function rec(j,mask,w,l){if(j===E.length){let a=w*8n**BigInt(n-l)*(-7n)**BigInt(l);for(let i=0;i<n;i++)if(!(mask>>i&1))a*=W[i];ie+=a;out.matchingLeaves++;return}rec(j+1,mask,w,l);let e=E[j],b=(1<<e.u)|(1<<e.v);if(!(mask&b))rec(j+1,mask|b,w*e.w,l+1)}
rec(0,0,1n,0);if(ie!==direct)throw Error('partition');out.pinnedCases++;}out.banks++;}
const rows=["012","034","026","016","145","135","437","246","357","087","158","286","275","378","486"].map((s,i)=>Array.from(s,(x,j)=>[+x,!(i===1&&j===0)]));
function carrier(t){let R=[];for(let b=0;b<t;b++)for(let row of rows)R.push(row.map(([v,s])=>[v+9*b,s]));for(let b=0;b<t-1;b++){let a=b*15+4,bb=(b+1)*15+2,ia=R[a].findIndex(x=>x[0]===9*b+5),ib=R[bb].findIndex(x=>x[0]===9*(b+1)+6);[R[a][ia][0],R[bb][ib][0]]=[R[bb][ib][0],R[a][ia][0]];}
let deg=Array(9*t).fill(0),seen=new Set();for(let row of R){if(new Set(row.map(x=>x[0])).size!==3)throw Error('proper');let k=row.map(x=>x[0]).sort((a,b)=>a-b).join(',');if(seen.has(k))throw Error('duplicate');seen.add(k);for(let [v,s]of row)deg[v]++}if(deg.some(x=>x!==5))throw Error('degree');let d=Array.from({length:9*t+R.length},(_,i)=>i);function F(i){while(i!==d[i])i=d[i];return i}for(let i=0;i<R.length;i++)for(let[v,s]of R[i])d[F(9*t+i)]=F(v);if(new Set(d.map((_,i)=>F(i))).size!==1)throw Error('conn');
let count=t<=3?9**t:256;for(let j=0;j<count;j++){let x=Array(9*t).fill(0),v=j,C=0;for(let b=0;b<t;b++){let a=t<=3?v%9:rnd(9);if(t<=3)v=Math.floor(v/9);let i=a%3,k=Math.floor(a/3),b0=9*b;x[b0]=+(i===0);if(i>0)x[b0+i]=1;if(k>0)x[b0+2+k]=1;for(let z=5;z<=8;z++)x[b0+z]=1;C+=i===0&&k===0?1:0;}
let bad=0;for(let row of R){out.originalClauseChecks++;if(row.every(([v,s])=>!!x[v]!==s))bad++;}if(bad!==C)throw Error('physical risk');out.physicalPolicies++;}out.chainChecks++;}
for(let t of [1,2,3,8,16,32])carrier(t);
function choose(n,k){let z=1n;for(let i=1;i<=k;i++)z=z*BigInt(n-i+1)/BigInt(i);return z}
function tail(n,den,threshold){let num=0n;for(let k=0;k<=Math.floor(n*threshold);k++)num+=choose(n,k)*BigInt(den-1)**BigInt(n-k);let D=BigInt(den)**BigInt(n);return Number(num*1000000000n/D)/1e9}
out.basin=[16,64,256].map(n=>({blocks:n,uniformLe1_20:tail(n,9,.05),softLe1_40:tail(n,65,.025)}));

console.log(JSON.stringify(out,null,2));
