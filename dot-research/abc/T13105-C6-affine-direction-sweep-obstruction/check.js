
// Exact controls for the finite-field direction / low-switch sweep obstruction.
function assert(ok,msg){if(!ok)throw Error(msg)}
let seed=658783;function R(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
function perm(n){let A=Array.from({length:n},(_,i)=>i);for(let i=n-1;i>0;i--){let j=R(i+1);[A[i],A[j]]=[A[j],A[i]]}return A}
const pol=[0,3,7,11,19,37,67]
function gf(a,b,r){const q=1<<r;let c=0;while(b){if(b&1)c^=a;b>>=1;a<<=1;if(a&q)a^=pol[r]}return c}
let counts={fieldOrders:0,blocks:0,centerBlocks:0,longOccurrences:0,sameColorPairs:0,distinctColors:0,moreThanFour:0,fieldChecks:0,kineticBanks:0,pairSamples:0,kineticSigns:0,observedSwitches:0,switchBounds:0},field=[]
for(let r=3;r<=6;r++){let q=1<<r,M=q*q,inv=Array(q).fill(0);for(let a=1;a<q;a++){let b=1;while(b<q&&gf(a,b,r)!==1)b++;assert(b<q,"inverse");inv[a]=b}
 const mul=Array.from({length:q},(_,a)=>Array.from({length:q},(_,b)=>gf(a,b,r)));
 let k=3;while((k+1)*k/2<=q)k++;const K=k*(k-1)/2,h=Math.ceil(k/4),P=(k-h)*(k-h+1)/2,B=Math.min(64,q);
 assert(K<=q&&q<2*K&&P>=q/8,"palette sizes");
 for(let b=0;b<3;b++){const A=b===0?Array.from({length:M},(_,i)=>i):perm(M);let sumBad=0,minBad=M,blockNum=0;
 for(let a=0;a+B<=M;a+=B){const J=A.slice(a,a+B),set=new Set(J);let occ=0,repeat=0,distinct=0,bad=0,inside=0;
 for(let i=0;i<M;i++){let hist=new Uint16Array(P),z=0;
 for(const j of J)if(i!==j){let dx=Math.floor(i/q)^Math.floor(j/q),dy=(i%q)^(j%q),d=dx===0?q:mul[dy][inv[dx]];if(d<P){if(set.has(i)){inside++;continue}if(!hist[d])z++;repeat+=hist[d]++;occ++}}
 if(!set.has(i)){distinct+=z;if(z>4)bad++}}
 assert(occ===B*P*(q-1)-inside,"occurrence exact");assert(repeat<=B*(B-1)/2*(q-2),"repeat bound");assert(distinct>=occ-repeat,"rep to distinct");assert(distinct<=4*M+B*bad,"bad lower")
 counts.blocks++;counts.centerBlocks+=M-B;counts.longOccurrences+=occ;counts.sameColorPairs+=repeat;counts.distinctColors+=distinct;counts.moreThanFour+=bad;counts.fieldChecks+=4;minBad=Math.min(minBad,bad);sumBad+=bad;blockNum++
 }field.push({q,k,K,P,B,order:b,blocks:blockNum,minBad,observedBad:sumBad});counts.fieldOrders++}
}
// n_ij(half-angle t) scaled to (4,4t,t^2-1,-2t).
// For rational samples v=j/7 the h_b(v) all use common denom 49.
for(let k=4;k<=25;k++)for(let trial=0;trial<8;trial++){
 const w=Array.from({length:k},()=>Array.from({length:4},()=>R(101)-50));
 const pairs=[];for(let a=0;a<k-1;a++)for(let b=a+1;b<k;b++)pairs.push([a,b]);let prev=Array(pairs.length).fill(null),sw=Array(pairs.length).fill(0)
 for(let j=-100;j<=100;j++){
  let h=w.map(p=>4*49*p[0]+4*7*j*p[1]+(j*j-49)*p[2]-2*7*j*p[3]),active=0,span=0;
  for(let l=0;l<pairs.length;l++){const [a,b]=pairs[l];let edge=true;for(let c=0;c<k;c++)if(c!==a&&c!==b){let s=(b-a)*(h[c]-h[a])-(c-a)*(h[b]-h[a]);counts.kineticSigns++;if(s>=0){edge=false;break}}
   if(edge){active++;span+=b-a}if(prev[l]!==null&&prev[l]!==edge)sw[l]++;prev[l]=edge;counts.pairSamples++}
  assert(active<=k-1&&span<=k-1,"chain span")
 }
 assert(sw.every(s=>s<=4*(k-2)),"pair switch bound");counts.observedSwitches+=sw.reduce((a,b)=>a+b,0);counts.switchBounds+=sw.length;counts.kineticBanks++
}
let large=[];for(const k of [64n,128n,1024n,10000n,100000n,1000000n]){let K=k*(k-1n)/2n,q=2n;while(q<K)q*=2n;let P=(k-(k+3n)/4n)*(k-(k+3n)/4n+1n)/2n,M=q*q,B=128n;
 const d=B*P*(q-1n)-B*B-B*(B-1n)/2n*(q-2n);
 if(q>=2048n)assert(d>=8n*M,"asymptotic block bound");
 const badIncLower=(M/B)*((d>4n*M?(d-4n*M):0n)/B),switchUpper=M*4n*(k-2n)*P;
 large.push({k:String(k),q:String(q),P:String(P),M:String(M),distinctLowerPerFullBlock:String(d),forcedChangesLower:String(badIncLower),sweepChangesUpper:String(switchUpper),contradiction:badIncLower>switchUpper})
}
assert(large.at(-1).contradiction,"eventual")
console.log(JSON.stringify({counts,field,large},null,2))
