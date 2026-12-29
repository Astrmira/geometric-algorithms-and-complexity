// Exact true 3D ball triple catalogue on four tetrahedral rays.
function* comb(n,k,st=0,a=[]){if(!k){yield a;return}for(let i=st;i<=n-k;i++)yield*comb(n,k-1,i+1,[...a,i])}
function pc(x){let c=0;while(x){x&=x-1;c++}return c}
function mask(a){return a.reduce((s,x)=>s|(1<<x),0)}
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){let t=a%b;a=b;b=t}return a}
function f(a,b=1n){a=BigInt(a);b=BigInt(b);if(!b)throw Error('zero denominator');if(b<0n){a=-a;b=-b}let d=gcd(a,b);return [a/d,b/d]}
function add(a,b){return f(a[0]*b[1]+b[0]*a[1],a[1]*b[1])}
function neg(a){return [-a[0],a[1]]}
function mul(a,b){return f(a[0]*b[0],a[1]*b[1])}
function div(a,b){return f(a[0]*b[1],a[1]*b[0])}
function cmp(a,b){let x=a[0]*b[1]-b[0]*a[1];return x<0n?-1:x>0n?1:0}
function avg(a,b){return div(add(a,b),f(2))}
function str(a){return a[0]+'/'+a[1]}
const I=JSON.parse(require('fs').readFileSync(process.argv[2]||'input.json','utf8')),A=I.rays.map(a=>a.map(BigInt)),V=I.directions.map(a=>a.map(BigInt)),L=A.flatMap((a,i)=>a.map((s,j)=>({i,j,s}))),n=L.length;
if(n!==22||A.length!==4||V.some(v=>v.reduce((s,x)=>s+x*x,0n)!==3n)||V[0].some((_,j)=>V.reduce((s,v)=>s+v[j],0n)))throw Error('ray geometry');
let P=L.map(t=>V[t.i].map(x=>x*t.s)),G=new Set,rejected={nonblock:0,disjoint:0},witness=[],stats={triples:0,strictBalls:0,powerSigns:0,cellSamples:0,allocations:0,subset8:0,subset9:0};
function thresholds(s,b){return div(add(f(s*s),b),f(2n*s))}
function block(T){let lo=0n,hi=null;for(let i=0;i<A.length;i++){let S=T.map(j=>L[j]).filter(t=>t.i===i);if(!S.length)continue;let p=S[0].j,q=S[S.length-1].j,r=A[i];if(q-p+1!==S.length)return {bad:'nonblock'};
if(p){let x=r[p-1]*r[q];if(x>lo)lo=x}if(q+1<r.length){let x=r[p]*r[q+1];if(hi===null||x<hi)hi=x}}
if(hi!==null&&lo>=hi)return {bad:'disjoint'};return {lo,hi}}
for(let T of comb(n,3)){stats.triples++;let b=block(T);if(b.bad){rejected[b.bad]++;continue}let z=mask(T);G.add(z);
let beta=b.hi===null?f(b.lo+1n):f(b.lo+b.hi,2n),a=Array(4).fill(null),sum=f(0),k=0;
for(let i=0;i<4;i++){let yes=[],no=[];for(let j=0;j<n;j++)if(L[j].i===i){let x=thresholds(L[j].s,beta);((z&(1<<j))?yes:no).push(x)}if(!yes.length)continue;let lo=yes.reduce((a,b)=>cmp(a,b)>0?a:b),hi=no.length?no.reduce((a,b)=>cmp(a,b)<0?a:b):null;
if(hi&&cmp(lo,hi)>=0)throw Error('threshold separation');a[i]=hi?avg(lo,hi):add(lo,f(1));if(cmp(a[i],f(0))<=0)throw Error('positive occupied');sum=add(sum,a[i]);k++}
let empty=div(neg(sum),f(4-k));for(let i=0;i<4;i++)if(a[i]===null)a[i]=empty;if(cmp(a.reduce(add,f(0)),f(0)))throw Error('sum');
let c=Array.from({length:3},(_,d)=>mul(f(3,4),a.reduce((s,x,j)=>add(s,mul(x,f(V[j][d]))),f(0)))),r2=add(c.reduce((s,x)=>add(s,mul(x,x)),f(0)),neg(mul(f(3),beta)));if(cmp(r2,f(0))<=0)throw Error('positive radius');
for(let i=0;i<n;i++){let q=P[i].reduce((s,x,d)=>add(s,mul(add(f(x),neg(c[d])),add(f(x),neg(c[d])))),neg(r2));if(!cmp(q,f(0))||((cmp(q,f(0))<0)!==Boolean(z&(1<<i))))throw Error('strict physical sphere');stats.powerSigns++}stats.strictBalls++;witness.push({T,center:c.map(str),radius2:str(r2),beta:str(beta)})
}
// Independent exact threshold-order enumeration over all between-product cells.
let breaks=[...new Set(A.flatMap(r=>[...comb(r.length,2)].map(J=>String(r[J[0]]*r[J[1]]))))].map(BigInt).sort((a,b)=>a<b?-1:a>b?1:0),E=new Set;
let b=[0n,...breaks],cells=b.map((x,i)=>i+1<b.length?f(x+b[i+1],2n):f(x+1n));
for(let beta of cells){stats.cellSamples++;let ord=Array.from({length:4},(_,i)=>L.map((t,j)=>({t,j})).filter(x=>x.t.i===i).sort((a,b)=>cmp(thresholds(a.t.s,beta),thresholds(b.t.s,beta))).map(x=>x.j));
for(let i=0;i<=Math.min(3,ord[0].length);i++)for(let j=0;j<=Math.min(3-i,ord[1].length);j++)for(let k=0;k<=Math.min(3-i-j,ord[2].length);k++){let l=3-i-j-k;if(l>ord[3].length)continue;stats.allocations++;E.add(mask([...ord[0].slice(0,i),...ord[1].slice(0,j),...ord[2].slice(0,k),...ord[3].slice(0,l)]))}}
if(E.size!==G.size||[...E].some(t=>!G.has(t)))throw Error('catalogues disagree');
let safe8=[],safe9=0,hist8={},hist9={};
for(let k of [8,9])for(let A of comb(n,k)){let m=mask(A),count=0;for(let T of G)if((m&T)===T)count++;let H=k===8?hist8:hist9;H[count]=(H[count]||0)+1;if(k===8){stats.subset8++;if(!count)safe8.push(m)}else{stats.subset9++;if(!count)safe9++}}
if(G.size!==180||safe9||safe8.length!==559)throw Error('exact extremum');
console.log(JSON.stringify({n,stats,rejected,traceMasks:[...G],safe8,safe9,hist8,hist9,witness},null,2));
