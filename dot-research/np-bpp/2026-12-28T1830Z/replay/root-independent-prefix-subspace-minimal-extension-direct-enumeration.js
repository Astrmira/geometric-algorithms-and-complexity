// Independent finite direct-subspace controls of descending prefix-compatible extension.
let sd=742029;function rnd(n){sd=(Math.imul(sd,1103515245)+12345)>>>0;return sd%n}
function add(a,b,p,n,k=1){let c=0,base=1;for(let i=0;i<n;i++){c+=(((a%p)+k*(b%p))%p)*base;base*=p;a=Math.floor(a/p);b=Math.floor(b/p);}return c;}
function spanPlus(S,x,p,n){let B=new Set();for(let a of S)for(let k=0;k<p;k++)B.add(add(a,x,p,n,k));return B;}
function key(S){return [...S].sort((a,b)=>a-b).join(',')}
function allSpaces(p,n){let A=[new Set([0])],seen=new Set(['0']),v=p**n;for(let i=0;i<A.length;i++){let S=A[i];for(let x=1;x<v;x++){if(S.has(x))continue;let B=spanPlus(S,x,p,n),k=key(B);if(!seen.has(k)){seen.add(k);A.push(B)}}}return A;}
function proj(S,p,i){let m=p**i;return new Set([...S].map(x=>x%m))}
function sub(A,B){for(let x of A)if(!B.has(x))return false;return true}
let out={banks:0,spaceCandidates:0,earlierProjectionInvariants:0,lifts:0,strictNaive:0,by:[]};
for(let [p,n,reps] of [[2,5,30],[2,6,20],[3,4,30]]){let spaces=allSpaces(p,n),stats={p,n,spaces:spaces.length,banks:0};for(let t=0;t<reps;t++){let req={};for(let i=1;i<=n;i++){if(rnd(3)===0)continue;let U=new Set([0]),d=rnd(i+1);for(let a=0;a<d;a++)U=spanPlus(U,rnd(p**i),p,i);req[i]=U;}
let H=new Set([0]);let naive=new Set([0]);for(let i=n;i>=1;i--){const U=req[i]||new Set([0]);for(let x of U){if(!proj(H,p,i).has(x)){let lift=x+p**i*rnd(p**(n-i));H=spanPlus(H,lift,p,n);out.lifts++;}naive=spanPlus(naive,x,p,n)}
for(let l=1;l<=i;l++){let expected=new Set([0]);for(let j=i;j<=n;j++){for(let x of req[j]||[0])expected=spanPlus(expected,x%(p**l),p,l)}if(key(expected)!==key(proj(H,p,l)))throw Error('invariant');out.earlierProjectionInvariants++;}}
let opt=Infinity;for(let S of spaces){out.spaceCandidates++;if(S.size>=opt)continue;if(Object.entries(req).every(([i,U])=>sub(U,proj(S,p,+i))))opt=S.size;}if(opt!==H.size)throw Error('minimum');if(naive.size>opt)out.strictNaive++;out.banks++;stats.banks++;}out.by.push(stats);}

console.log(JSON.stringify(out,null,2));
