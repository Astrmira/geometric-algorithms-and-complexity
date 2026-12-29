
const assert=p=>{if(!p)throw Error("assert")};
function pop(n){let k=0;while(n){n&=n-1;k++}return k}
const perm=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]];
function bnk(d,labels,kind){let N=1<<d,D=Array(N).fill(0);for(let t=1;t<N;t++)for(let s=0;s<N;s++)D[t]+=labels[s]!==labels[s^t]?1:0;
 // Independent squared Walsh spectra of each feature indicator.
 let spec=Array(N).fill(0n);for(let a of new Set(labels)){let f=labels.map(x=>x===a?1:0);for(let h=1;h<N;h*=2)for(let b=0;b<N;b+=2*h)for(let j=b;j<b+h;j++){let x=f[j],y=f[j+h];f[j]=x+y;f[j+h]=x-y}for(let j=0;j<N;j++)spec[j]+=BigInt(f[j]*f[j])}
 assert(spec.reduce((a,b)=>a+b,0n)===BigInt(N*N));let tri=[],signs={positive:0,negative:0,zero:0},controls=0,tripleCoef=0n,crossCoef=0n;
 let scales=Array.from({length:d},(_,i)=>BigInt(1+(i*7+3)%5));
 function defect(s,flips){let a=s,c=0;for(let f of flips){let b=a^f;c+=labels[a]!==labels[b]?1:0;a=b}return c-(labels[a]!==labels[s]?1:0)}
 for(let i=0;i<d;i++){let a=1<<i;crossCoef-=scales[i]**3n*BigInt(D[a]);for(let j=i+1;j<d;j++)for(let k=j+1;k<d;k++){let bits=[a,1<<j,1<<k],T=bits.reduce((a,b)=>a|b,0),dif=D[T]-D[bits[0]|bits[1]]-D[bits[0]|bits[2]]-D[bits[1]|bits[2]]+D[bits[0]]+D[bits[1]]+D[bits[2]],res=0;
  // Direct localized rank-three residual, rank-two fans freeze the third coordinate.
  for(let s=0;s<N;s++)for(let p of perm){let R=defect(s,p.map(j=>bits[j]));for(let f=0;f<3;f++)for(let g=f+1;g<3;g++)R-=defect(s,[bits[p[f]],bits[p[g]]]);res+=R;controls++;signs[R>0?"positive":R<0?"negative":"zero"]++}
  assert(res===-6*dif);
  let sum=0n;for(let j=0;j<N;j++)if((j&T)===T)sum+=spec[j];assert(BigInt(dif*N)===8n*sum);
  tripleCoef+=scales[i]*scales[j]*scales[k]*BigInt(dif);tri.push({i,j,k,dif,res});
 }}
 // Independently expand exact Bernoulli flip polynomial at p_i=s_i x:
 // coefficient of x^3, ignoring cubic of arctan for now.
 let poly3=0n;for(let S=1;S<N;S++){let k=pop(S);if(k>3)continue;let p=1n;for(let i=0;i<d;i++)if(S>>i&1)p*=scales[i];let rem=3-k,add=0n;for(let T=0;T<N;T++)if((T&S)===0&&pop(T)===rem){let a=1n;for(let i=0;i<d;i++)if(T>>i&1)a*=scales[i];add+=a}poly3+=BigInt(D[S])*p*add*(rem%2?-1n:1n)}
 assert(poly3===tripleCoef);
 return {d,kind,N,triples:tri.length,controls,signs,crossCoefNumerator:String(crossCoef),tripleCoefNumerator:String(tripleCoef),small:d<=3?tri:undefined};
}
let R={banks:[]},seed=1220197;function rnd(){seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/2**32}
for(let d=3;d<=8;d++){let N=1<<d,S=Array.from({length:N},(_,s)=>s);
 let B=[["unique",S],["parity",S.map(s=>pop(s)%2)],["coord0",S.map(s=>s&1)],["majority",S.map(s=>pop(s)>d/2?1:0)],["count",S.map(pop)],["first1",S.map(s=>s?Math.log2(s&-s)+1:0)],["or",S.map(s=>!!s)]];
 for(let r=0;r<8;r++)B.push(["random"+r,S.map(s=>Math.floor(rnd()*(2+r%4)))]);
 for(let [k,a] of B)R.banks.push(bnk(d,a,k));
}
R.totals={banks:R.banks.length,triples:R.banks.reduce((s,r)=>s+r.triples,0),rank3Controls:R.banks.reduce((s,r)=>s+r.controls,0),positive:R.banks.reduce((s,r)=>s+r.signs.positive,0),negative:R.banks.reduce((s,r)=>s+r.signs.negative,0),zero:R.banks.reduce((s,r)=>s+r.signs.zero,0)};
if(typeof module!=="undefined"&&module.exports)console.log(JSON.stringify(R,null,2));else{store("codim3Result",R);text(R.totals)}
