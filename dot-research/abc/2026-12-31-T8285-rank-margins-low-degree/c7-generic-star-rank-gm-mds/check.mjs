// Independent arithmetic replay of generic comparison-star rank via Lovett GM-MDS.
const PRIME=1000003;
const mod=x=>(x%PRIME+PRIME)%PRIME;
function pow(x,k){let r=1;x=mod(x);while(k){if(k&1)r=mod(r*x);x=mod(x*x);k>>=1}return r}
const inv=x=>pow(x,PRIME-2);
function rank(A,N){A=A.map(r=>r.map(mod));let R=0;for(let c=0;c<N&&R<A.length;c++){let j=R;while(j<A.length&&A[j][c]===0)j++;if(j===A.length)continue;
[A[R],A[j]]=[A[j],A[R]];let u=inv(A[R][c]);for(let v=c;v<N;v++)A[R][v]=mod(A[R][v]*u);for(let j=R+1;j<A.length;j++){let w=A[j][c];if(w)for(let v=c;v<N;v++)A[j][v]=mod(A[j][v]-w*A[R][v]);}R++;}return R}
function pc(x){let c=0;while(x){x&=x-1;c++}return c}
function list(x){let S=[];for(let a=0;x;x>>>=1,a++)if(x&1)S.push(a);return S}
const partsCache={};
function parts(n){if(partsCache[n])return partsCache[n];let P=[];function rec(a,B){if(a===n){P.push(B.slice());return}for(let i=0;i<B.length;i++){B[i]|=1<<a;rec(a+1,B);B[i]^=1<<a}B.push(1<<a);rec(a+1,B);B.pop()}rec(0,[]);return partsCache[n]=P}
function partitionRank(n,k,stars){let best=n*k;for(const P of parts(n)){let v=k*(n-P.length);for(const S of stars){let r=0;for(const B of P)if(S&B)r++;v+=r-1}best=Math.min(best,v)}return best}
function rows(n,k,stars,times){const A=[];for(let i=0;i<stars.length;i++){const S=list(stars[i]), p=Array.from({length:k},(_,j)=>pow(times[i],j));for(let j=1;j<S.length;j++){const row=Array(n*k).fill(0);for(let h=0;h<k;h++){row[S[0]*k+h]=p[h];row[S[j]*k+h]=-p[h]}A.push(row)}}return A}
function kernelRank(n,k,stars,times){const M=stars.length;let Q=0,U=0,A=[];for(let a=0;a<n;a++){const I=[],Z=[];for(let i=0;i<M;i++)((stars[i]&(1<<a))?I:Z).push(i);U+=Math.min(k,I.length);if(I.length<=k)continue;
let p=[1];for(const z of Z){let np=Array(p.length+1).fill(0);for(let j=0;j<p.length;j++){np[j]=mod(np[j]-p[j]*mod(times[z]));np[j+1]=mod(np[j+1]+p[j]);}p=np}
for(let j=0;j<I.length-k;j++){const r=Array(M-k).fill(0);for(let h=0;h<p.length;h++)r[h+j]=p[h];A.push(r)}}
Q=rank(A,Math.max(M-k,0));return U-M+Q}
let state=0x168eae31;function rnd(n){state=(Math.imul(state,1664525)+1013904223)>>>0;return state%n}
function randomTimes(M){let S=new Set();while(S.size<M)S.add(1+rnd(PRIME-1));return Array.from(S).sort((a,b)=>a-b)}
let tests=0, refinements=0, rankCalls=0, assertions=0, maxRows=0, partitions=0, sparse=0;const histogram={};
function ck(b,m){assertions++;if(!b)throw Error(m)}
function check(n,k,stars){let target=partitionRank(n,k,stars),hit=false;partitions+=parts(n).length;for(let j=0;j<5;j++){const t=randomTimes(stars.length),A=rows(n,k,stars,t),r=rank(A,n*k);maxRows=Math.max(maxRows,A.length);rankCalls++;
ck(r<=target,"partition upper");ck(kernelRank(n,k,stars,t)===r,"Vandermonde kernel identity");
if(r===target){hit=true;refinements+=j;break}}ck(hit,"no full generic witness "+JSON.stringify({n,k,stars,target}));tests++;histogram[n+":"+k]=(histogram[n+":"+k]||0)+1;if(target<Math.min(k*(n-1),stars.reduce((s,E)=>s+pc(E)-1,0)))sparse++}
for(let n=1;n<=3;n++)for(let M=0;M<=5;M++){function rec(a,S){if(S.length===M){for(let k=1;k<=4;k++)check(n,k,S);return}for(let i=a;i<(1<<n);i++){S.push(i);rec(i,S);S.pop()}}rec(1,[])}
for(let n=4;n<=8;n++)for(let j=0;j<150;j++){const M=rnd(14),k=1+rnd(5),S=[];for(let i=0;i<M;i++)S.push(1+rnd((1<<n)-1));check(n,k,S)}
// Independent support of all edges of K8 with the time assigned at the intersection of actual distinct affine scores.
function gcd(a,b){while(b){let z=a%b;a=b;b=z}return a}
let E=[];const n=8,k=4,B=16;let L=1;for(let j=1;j<n;j++)L=L*(j/gcd(L,j));
for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)E.push([(B**b-B**a)*(L/(b-a)),(1<<a)|(1<<b),a,b]);
E.sort((a,b)=>a[0]-b[0]);const tt=E.map(x=>x[0]),S=E.map(x=>x[1]);ck(new Set(tt).size===tt.length,"actual clocks distinct");let A=rows(n,k,S,tt);
for(const e of E)ck(e[0]*(e[3]-e[2])===L*(B**e[3]-B**e[2]),"actual affine equality");
const target=partitionRank(n,k,S), actual=rank(A,n*k);
ck(target===28,"generic complete graph");ck(actual<target,"rank drops");ck(kernelRank(n,k,S,tt)===actual,"kernel drop check");check(n,k,S);
console.log(JSON.stringify({tests,rankCalls,refinements,assertions,maxRows,partitions,sparse,histogram,exceptional:{n,k,stars:S,times:tt,denominator:L,actualRankModPrime:actual,genericRank:target}}));
