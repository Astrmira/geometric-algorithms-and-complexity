
// Exact block-selection expectation, conditional expectation deletion,
// and the affine-plane direction-color sharp abstract construction.
function assert(ok,msg){if(!ok)throw Error(msg)}
let seed=739225;function R(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
const key=(a,b)=>a<b?a+":"+b:b+":"+a
function randChain(k){let a=Array.from({length:k},(_,j)=>j).filter(()=>R(7)<4);if(a.length<2)a=[0,k-1];return a.slice(1).map((x,j)=>[a[j],x])}
let counts={banks:0,blocks:0,chainChecks:0,unionSideChecks:0,crossingEdges:0,evaluableTets:0,conditionalSteps:0,conditionalMeanChecks:0,actualBad:0,retained:0,boundChecks:0},banks=[];
for(const M of [3,5,8,12])for(const k of [8,12,18,25,40])for(const L of [1,2,3]){
 let B=1;for(let z=2;z<=k;z++)if(16*M*L*L*z**5<=k**4)B=z;
 let block=Array.from({length:k},(_,a)=>Math.floor(a*B/k)),sizes=Array.from({length:B},(_,j)=>block.filter(x=>x===j).length),mn=Math.min(...sizes),q=Math.floor(k/B);assert(mn===q&&sizes.every(s=>s===q||s===q+1),"blocks")
 const D=BigInt(q*(q+1))**4n, E=new Set();
 for(let i=0;i<M;i++)for(let j=i+1;j<M;j++){let X=[];
  for(let side=0;side<2;side++){let sen=new Set();for(let l=0;l<L;l++){const C=randChain(k),A=C.filter(([a,b])=>block[a]!==block[b]);assert(A.length<=B-1,"chain crosses bound");counts.chainChecks++;for(const [a,b] of A)sen.add(key(a,b))}
    let C=Array.from(sen).map(x=>x.split(":").map(Number));assert(C.length<=L*(B-1),"union crosses");counts.unionSideChecks++;counts.crossingEdges+=C.length;X.push(C)
  }
  for(const [a,b]of X[0])for(const [c,d]of X[1])E.add([i*k+a,i*k+b,j*k+c,j*k+d].join(":"))
 }
 const es=Array.from(E).map(x=>x.split(":").map(Number)),varId=x=>Math.floor(x/k)*B+block[x%k],fixed=Array(M*B).fill(-1);
 function W(){let z=0n;for(const e of es){let den=1n,ok=true;for(const x of e){let v=varId(x);if(fixed[v]!==-1){if(fixed[v]!==x){ok=false;break}}else den*=BigInt(sizes[v%B])}if(ok){assert(D%den===0n,"common den");z+=D/den}}return z}
 let init=W(),w=init;assert(init*BigInt(k)**4n<=D*BigInt(8*M*M*L*L*B**6),"est global bound");counts.boundChecks++;
 if(B>=2)assert(2n*init<=D*BigInt(M*B),"optimal B");
 for(let v=0;v<fixed.length;v++){const owner=Math.floor(v/B),j=v%B,opts=Array.from({length:k},(_,a)=>a).filter(a=>block[a]===j).map(a=>a+owner*k);let sum=0n,best=-1,bw=null;
 for(const a of opts){fixed[v]=a;let z=W();sum+=z;if(bw===null||z<bw){bw=z;best=a}}
 assert(sum===w*BigInt(opts.length),"conditional average");assert(bw<=w,"conditional monotone");fixed[v]=best;w=bw;counts.conditionalSteps++;counts.conditionalMeanChecks++;
 }
 const S=new Set(fixed);assert(S.size===M*B,"picked one/block");let bad=es.filter(e=>e.every(x=>S.has(x)));assert(w===BigInt(bad.length)*D,"exact bad");
 let deletions=0;for(const e of bad)if(e.every(x=>S.has(x))){S.delete(e[0]);deletions++}assert(es.every(e=>!e.every(x=>S.has(x))),"independent");assert(S.size>=M*B-bad.length,"delete bound");
 counts.banks++;counts.blocks+=M*B;counts.evaluableTets+=es.length;counts.actualBad+=bad.length;counts.retained+=S.size;
 banks.push({M,k,L,B,blocks:sizes,E:es.length,expectationNumerator:String(init),denominator:String(D),bad:bad.length,deletions,retained:S.size})
}
// Finite-field affine plane. For each direction, q parallel classes are cliques.
const pol=[0,3,7,11,19,37,67];
function gf(a,b,r){const q=1<<r;let c=0;while(b){if(b&1)c^=a;b>>=1;a<<=1;if(a&q)a^=pol[r]}return c}
let sharp=[]
for(let k=2;k<=8;k++){let K=k*(k-1)/2,r=1;while((1<<r)<K)r++;let q=1<<r,M=q*q,inv=Array(q).fill(0);for(let a=1;a<q;a++){let b=1;while(b<q&&gf(a,b,r)!==1)b++;assert(b<q,"irreducible");inv[a]=b}
 const color=Array.from({length:K},()=>0),cover=new Uint32Array(M*M);let checks=0;
 for(let d=0;d<=q;d++){let cl=Array.from({length:q},()=>[]);for(let x=0;x<q;x++)for(let y=0;y<q;y++)cl[d===q?x:y^gf(d,x,r)].push(x*q+y);
  assert(cl.every(a=>a.length===q),"q cliques");
  for(const C of cl)for(let i=0;i<q;i++)for(let j=i+1;j<q;j++){let a=C[i],b=C[j],dx=Math.floor(a/q)^Math.floor(b/q),dy=(a%q)^(b%q),dir=dx===0?q:gf(dy,inv[dx],r);assert(dir===d,"unique direction");let A=Math.min(a,b),B=Math.max(a,b),z=A*M+B;assert(!cover[z],"pair duplicated");cover[z]=d+1;checks++;color[d%K]++}
 }
 assert(checks===M*(M-1)/2&&color.every(x=>x>=q*q*(q-1)/2),"coverage/count");assert(K<=q,"q>=K")
 sharp.push({k,K,q,M,N:M*k,macroPairs:checks,independenceLower:M,independenceUpper:M+K*q,minColorEdges:Math.min(...color),maxColorEdges:Math.max(...color)})
}
console.log(JSON.stringify({counts,banks,sharp},null,2))
