'use strict';
// Synthetic full additive GF2^5 relation graph; exact weighted decoder control.
const k=5,n=(1<<k)-1,triples=[],inc=Array.from({length:n+1},()=>[]);
for(let u=1;u<=n;u++)for(let v=u+1;v<=n;v++){const w=u^v;if(w>v){const j=triples.length;triples.push([u,v,w]);for(const z of[u,v,w])inc[z].push(j)}}
const deg=(n-1)/2;if(inc.slice(1).some(a=>a.length!==deg))throw Error("degree");
const s0=4,epsNum=1,epsDen=5,threshold=Math.ceil(deg*(epsDen-2*epsNum)/epsDen);const lambdan=deg-1,lambdad=deg;
if((lambdan*n+(3*lambdad-lambdan)*s0)*(epsDen-epsNum)>lambdad*n*epsDen)throw Error("PSD expansion bound");
const par=x=>{let p=0;for(;x;x&=x-1)p^=1;return p};const trueBits=Array.from({length:n+1},(_,u)=>par(u&21));let cases=0,maxFlips=0;
function check(err){const b=trueBits.slice();for(const u of err)b[u]^=1;let flips=0;while(true){const bad=triples.map(t=>t.reduce((a,u)=>a^b[u],0));if(!bad.some(x=>x))break;const u=Array.from({length:n},(_,i)=>i+1).find(i=>inc[i].reduce((a,j)=>a+bad[j],0)>=threshold);if(u===undefined)throw Error("decoder stuck");const before=bad.reduce((a,b)=>a+b,0);b[u]^=1;const after=triples.reduce((s,t)=>s+t.reduce((a,u)=>a^b[u],0),0);if(after>=before)throw Error("not improving");if(++flips>2*deg)throw Error("too many flips")}if(b.some((x,i)=>x!==trueBits[i]))throw Error("wrong character");cases++;maxFlips=Math.max(maxFlips,flips)}
check([]);for(let i=1;i<=n;i++)check([i]);for(let i=1;i<=n;i++)for(let j=i+1;j<=n;j++)check([i,j]);
const o={n,k,checks:triples.length,uniformDegree:deg,epsilon:epsNum/epsDen,s0,threshold,allErrorSetsSizeAtMost2:cases,maxFlips,exactTargetRecovery:true,allPass:true};if(typeof console!=="undefined")console.log(JSON.stringify(o,null,2));o;
