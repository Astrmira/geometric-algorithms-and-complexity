'use strict';const assert=require('assert/strict'),crypto=require('crypto'),fs=require('fs');let cand,certs;
// Run with candidate native JSON and the ordered certificate-part JSON files.
if(process.argv[1]==='embedded'){cand=INPUT_CANDIDATES;certs=INPUT_CERTIFICATES;}else{cand=JSON.parse(fs.readFileSync(process.argv[1],'utf8')).candidates;certs=process.argv.slice(2).flatMap(p=>JSON.parse(fs.readFileSync(p,'utf8')));}
const t=7,n=14,K=10,pairs=[];for(let i=0;i<t;i++)for(let j=i+1;j<t;j++)pairs.push([i,j]);let EP=[];for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)EP.push([a,b]);let idx=new Map(EP.map(([a,b],i)=>[a+','+b,i])),bit=(a,b)=>1n<<BigInt(idx.get(Math.min(a,b)+','+Math.max(a,b)));let M=0n;for(let a=0;a<n;a+=2)M|=bit(a,a^1);
let CMap=new Map(certs);assert.equal(CMap.size,certs.length);let used=new Set,stats={banks:0,baseCert:0,packings:0,graphs:0,K5:0,K33:0,mandatory:0,combNodes:0,branchSets:0,branchEdges:0};function pop(x){let c=0;while(x){x&=x-1n;c++;}return c;}
let L=Array.from({length:n},(_,a)=>{let z=0n;for(let r=0;r<1<<t;r++)if((r>>(a>>1)&1)===(a&1))z|=1n<<BigInt(r);return z;});
function verify(E){let key=E.toString(16),C=CMap.get(key);assert(C);assert(!used.has(key));used.add(key);stats.graphs++;stats[C.kind]++;let V=C.kind==='K5'?C.X:C.X.concat(C.Y),want=C.kind==='K5'?5:6;assert.equal(V.length,want);let occupied=0;let A=Array(n).fill(0);for(let i=0;i<EP.length;i++)if(E>>BigInt(i)&1n){let[a,b]=EP[i];A[a]|=1<<b;A[b]|=1<<a;}
for(let U of V){assert(U>0&&U<1<<n);assert(!(U&occupied));occupied|=U;let first=31-Math.clz32(U&-U),Q=[first],S=1<<first;for(let i=0;i<Q.length;i++)for(let j=0;j<n;j++)if(U>>j&1&&A[Q[i]]>>j&1&&!(S>>j&1)){S|=1<<j;Q.push(j);}assert.equal(S,U);stats.branchSets++;}
for(let i=0;i<V.length;i++)for(let j=i+1;j<V.length;j++)if(C.kind==='K5'||i<3&&j>=3){let ok=false;for(let a=0;a<n;a++)if(V[i]>>a&1&&A[a]&V[j])ok=true;assert(ok);stats.branchEdges++;}}
function bank(m,c){let U=Array.from({length:t},(_,i)=>1<<i),D=U.slice();for(let i=0;i<pairs.length;i++)if(m>>i&1){let[a,b]=pairs[i];U[a]|=1<<b;D[b]|=1<<a;}let F=pairs.filter(([a,b])=>!(D[a]&D[b])).filter((_,i)=>c>>i&1),f=(a,b)=>F.some(([x,y])=>x===Math.min(a,b)&&y===Math.max(a,b));
let B=0n;for(let r=0;r<128;r++)if(U.every((u,i)=>!(r>>i&1)||(r&u)===u)&&F.every(([a,b])=>!(r>>a&1&&r>>b&1)))B|=1n<<BigInt(r);
// Derive mandatory comparator set independently directly from poset covers and upward-maximal incompatible pairs.
let E=M,clauses=[];for(let i=0;i<t;i++)for(let j=0;j<t;j++)if(i!==j&&U[i]>>j&1&&!U.some((_,k)=>k!==i&&k!==j&&(U[i]>>k&1)&&(U[k]>>j&1))){E|=bit(2*i,2*j+1);clauses.push([2*i,2*j+1]);}
for(let[a,b]of F){if(U.some((_,k)=>k!==a&&(U[a]>>k&1)&&f(k,b)))continue;if(U.some((_,k)=>k!==b&&(U[b]>>k&1)&&f(a,k)))continue;E|=bit(2*a,2*b);clauses.push([2*a,2*b]);}
let Y=clauses.reduce((s,[a,b])=>s&(L[a]|L[b]),(1n<<128n)-1n);assert.equal(Y,B);stats.mandatory+=clauses.length;return{B,E};}
for(let[m,c]of cand){stats.banks++;let{B,E}=bank(m,c),key=E.toString(16);if(CMap.has(key)){verify(E);stats.baseCert++;continue;}
let S=L.map(x=>x&B),W=[];for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)if((a>>1)!==(b>>1)){let X=S[a]&S[b];if(X&&X!==S[a]&&X!==S[b]&&pop(X)<=pop(B)-K+1)W.push([X,bit(a,b)]);}
function rec(i,S,k,G){stats.combNodes++;if(k===0){stats.packings++;verify(G);return;}if(pop(S)<k||W.length-i<k)return;for(let j=i;j<W.length;j++){let[X,h]=W[j];if((S&X)===X)rec(j+1,S^X,k-1,G|h);}}
rec(0,B,K,E);}
assert.equal(used.size,CMap.size);assert.equal(stats.packings,2692);assert.equal(stats.baseCert,371);let digest=crypto.createHash('sha256').update(JSON.stringify(certs)).digest('hex');console.log(JSON.stringify({...stats,certDigest:digest}));