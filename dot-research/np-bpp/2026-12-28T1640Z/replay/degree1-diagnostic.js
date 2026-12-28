function test(input,D,maxSamples){
const {n,rows,seed}=input;
let counts=Array.from({length:n},()=>[0,0]),scopes=new Set;for(const r of rows){if(r.length!==3||new Set(r.map(x=>x[0])).size!==3)throw Error("improper");let w=r.map(x=>x[0]).sort((a,b)=>a-b).join();if(scopes.has(w))throw Error("duplicate scope");scopes.add(w);for(let[v,s]of r)counts[v][s]++}
if(counts.some(x=>x[0]+x[1]!==5||Math.min(...x)>2))throw Error("degree");
const gauge=counts.map(x=>x[0]<x[1]?0:1);
const roots=[],child=[],horn=[],negative=[];
for(const row of rows){const p=[],m=[];for(let[v,s]of row)(s===gauge[v]?p:m).push(v);if(p.length===3)roots.push(p);else if(p.length===2)child.push([m[0],p[0],p[1]]);else if(p.length===1)horn.push([m[0],m[1],p[0]]);else negative.push(m);}
const sizes=[...roots.map(()=>3),...child.map(()=>2)];let keys=[];for(let i=0;i<sizes.length;i++)for(let j=1;j<sizes[i];j++)keys.push([i,j]);let ids=Array.from({length:sizes.length},()=>[]);keys.forEach(([i,j],k)=>ids[i][j]=k);
let M=1+keys.length,pair=Array.from({length:keys.length},()=>[]);if(D>=2)for(let i=0;i<keys.length;i++)for(let j=i+1;j<keys.length;j++)if(keys[i][0]!==keys[j][0])pair[i][j]=M++;
if(M>20000) return {D,M,skipped:"predeclared dimension cap"};
const mask=Array.from({length:M},(_,i)=>1n<<BigInt(i)),basis=Array(M).fill(0n);
let s=(seed^0xa9821e33^D*0x9e3779b9)>>>0;
function rng(){s^=s<<13;s^=s>>>17;s^=s<<5;return s>>>0;}
function mode(k){let u;const bound=Math.floor(4294967296/k)*k;do{u=rng()}while(u>=bound);return u%k;}
function activate(p){let x=new Uint8Array(n);for(let i=0;i<roots.length;i++)x[roots[i][p[i]]]=1;let changed=true, rounds=0;while(changed){changed=false;for(let i=0;i<child.length;i++){let [a,b,c]=child[i],v=p[roots.length+i]?c:b;if(x[a]&&!x[v]){x[v]=1;changed=true}}for(let [a,b,c] of horn)if(x[a]&&x[b]&&!x[c]){x[c]=1;changed=true}if(++rounds>n+1)throw Error("closure");}let q=0;for(let[a,b,c]of negative)if(x[a]&&x[b]&&x[c])q++;
let direct=0;for(const r of rows)if(r.every(([v,sign])=>x[v]!==Number(sign===gauge[v])))direct++;if(direct!==q)throw Error("actual row mismatch");return q}
function vector(p){let z=1n,active=[];for(let i=0;i<p.length;i++)if(p[i]){let id=ids[i][p[i]];z|=mask[1+id];active.push(id);}if(D>=2)for(let a=0;a<active.length;a++)for(let b=a+1;b<active.length;b++)z|=mask[pair[active[a]][active[b]]];return z}
let rank=0,bad=0,good=0,verifiedSamples=0,minQ=1e9,maxQ=0,updates=[];
for(let t=0;t<maxSamples;t++){let p=sizes.map(mode),q=activate(p);verifiedSamples++;minQ=Math.min(minQ,q);maxQ=Math.max(maxQ,q);if(q===0){good++;continue}bad++;
let v=vector(p);for(let j=M-1;j>=0;j--)if(v&mask[j]){if(basis[j])v^=basis[j];else{basis[j]=v;rank++;updates.push({t:t+1,p,q,pivot:j});break}}if(rank===M)break}
return {seed,n,m:rows.length,D,roots:roots.length,child:child.length,horn:horn.length,negative:negative.length,M,maxSamples,samples:verifiedSamples,good,bad,minQ,maxQ,rank,fullRank:rank===M,updates};
}

if(typeof require!=='undefined'){const f=require('fs');const src=JSON.parse(f.readFileSync(process.argv[2],'utf8')).sources;const out=src.map(s=>test(s,1,5000));console.log(JSON.stringify(out));}
