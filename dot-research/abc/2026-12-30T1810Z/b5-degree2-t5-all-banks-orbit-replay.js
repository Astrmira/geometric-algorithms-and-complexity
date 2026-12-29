"use strict";
const enumResult=(()=>{"use strict";
const t=5,N=32,ALL=0xffffffff,masks=[];for(let p=0;p<2*t;p++){let m=0;for(let x=0;x<N;x++)if(((x>>(p>>1))&1)===(p&1))m|=1<<x;masks.push(m>>>0);}
let clauses=[];for(let a=0;a<2*t;a++)for(let b=a+1;b<2*t;b++)if((a>>1)!==(b>>1))clauses.push({a,b,forbid:(masks[a]&masks[b])>>>0});
function pop(x){x>>>=0;let n=0;while(x){x=(x&(x-1))>>>0;n++;}return n;}
let seen=new Set([ALL]),stack=[ALL],hist=Array(33).fill(0),edges=0,t0=Date.now();
while(stack.length){let B=stack.pop();hist[pop(B)]++;for(let c of clauses){let X=(B&~c.forbid)>>>0;edges++;if(X===B||seen.has(X)||pop(X)<8||masks.some(m=>(X&m)===0))continue;seen.add(X);stack.push(X);}if(seen.size>3000000)return {cutoff:true,seen:seen.size,hist,edges,ms:Date.now()-t0};}
return {cutoff:false,seen:seen.size,hist,edges,ms:Date.now()-t0,banks:[...seen]};
})();
if(enumResult.cutoff)throw Error("bank enumeration cutoff");
const packingResult=((banks)=>{"use strict";
const t=5,N=32,masks=[];for(let p=0;p<2*t;p++){let m=0;for(let x=0;x<N;x++)if(((x>>(p>>1))&1)===(p&1))m|=1<<x;masks.push(m>>>0);}let pairs=[];for(let a=0;a<2*t;a++)for(let b=a+1;b<2*t;b++)if((a>>1)!==(b>>1))pairs.push([a,b]);
function pop(x){x>>>=0;let n=0;while(x){x=(x&(x-1))>>>0;n++;}return n;}
let candidates=[],stats={banks:0,minSizePruned:0,searchNodes:0,banks8:0,banks9:0,banks10:0},t0=Date.now();
for(let B of banks){stats.banks++;let words=[],seen=new Set();for(let[a,b]of pairs){let m=(B&masks[a]&masks[b])>>>0;if(!m||m===((B&masks[a])>>>0)||m===((B&masks[b])>>>0)||seen.has(m))continue;seen.add(m);words.push({a,b,m,n:pop(m)});}words.sort((a,b)=>a.n-b.n||a.a-b.a||a.b-b.b);let N=pop(B);if(words.length<8||words.slice(0,8).reduce((a,b)=>a+b.n,0)>N){stats.minSizePruned++;continue;}
 function rec(C,k,X,L){stats.searchNodes++;if(k===0)return L;if(C.length<k)return null;if(C.slice(0,k).reduce((s,i)=>s+words[i].n,0)>N-pop(X))return null;for(let j=0;j<=C.length-k;j++){let i=C[j],w=words[i];if(X&w.m)throw Error("candidate conflict");let D=C.slice(j+1).filter(z=>!(words[z].m&w.m)),z=rec(D,k-1,(X|w.m)>>>0,L.concat(i));if(z)return z;}return null;}
 let C=words.map((_,i)=>i),z=rec(C,8,0,[]);if(z){stats.banks8++;let w=rec(C,9,0,[]);if(w){stats.banks9++;let u=rec(C,10,0,[]);if(u)stats.banks10++;}candidates.push({B,n:N,W:(w||z).map(i=>words[i])});}
}
return {stats,ms:Date.now()-t0,candidates};
})(enumResult.banks);
const forms=[];for(let f=0;f<5;f++)for(let code=0;code<16;code++){let sources=[],j=0;for(let i=0;i<5;i++)if(i!==f)sources.push(2*i+((code>>j++)&1));let B=0;for(let y=0;y<32;y++){if(sources.filter(l=>((y>>(l>>1))&1)===(l&1)).length<=1)B=(B|(1<<y))>>>0;}forms.push({B,selector:f,sources});}
const by=new Map(forms.map(q=>[q.B,q]));if(by.size!==80||packingResult.candidates.length!==80||packingResult.candidates.some(x=>!by.has(x.B))||packingResult.stats.banks9||packingResult.stats.banks10)throw Error("bank orbit mismatch");
let audit=0;for(let c of packingResult.candidates){let z=by.get(c.B),canon=new Set(z.sources.flatMap(h=>[h+":"+2*z.selector,h+":"+(2*z.selector+1)].map(s=>s.split(":").map(Number).sort((a,b)=>a-b).join(":"))));if(c.W.length!==8||c.W.some(w=>!canon.has([w.a,w.b].sort((a,b)=>a-b).join(":"))||w.n!==1))throw Error("support mismatch");let masks=[];for(let a=0;a<10;a++){let m=0;for(let y=0;y<32;y++)if(((y>>(a>>1))&1)===(a&1))m=(m|(1<<y))>>>0;masks.push(m);}for(let a=0;a<10;a++)for(let b=a+1;b<10;b++)if((a>>1)!==(b>>1)){let m=(c.B&masks[a]&masks[b])>>>0;if(!m||m===((c.B&masks[a])>>>0)||m===((c.B&masks[b])>>>0))continue;let n=0,r=m;while(r){r=(r&(r-1))>>>0;n++;}if(n<4&&!canon.has([a,b].join(":")))throw Error("noncanonical short trace");audit++;}}
const {banks,ms,...enumSummary}=enumResult,{ms:packMs,...packSummary}=packingResult;console.log(JSON.stringify({enumSummary,packSummary,forms,audit}));
