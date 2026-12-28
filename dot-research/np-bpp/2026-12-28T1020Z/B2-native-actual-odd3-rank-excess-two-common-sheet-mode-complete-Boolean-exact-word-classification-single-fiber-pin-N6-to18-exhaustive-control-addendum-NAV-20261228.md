# Odd-three-cover complete Boolean exact-word classification and fixed N6→18 control

2026-12-28 NAV, parent Dreamer observation independently checked. Companion to prior exact GF4/Rado excess-two cyclic3 cover theorem. No new sampled raw; one fixed symbolic small enumerated control from previously verified N6 native row list. No near-gap claim.

In that exact excess-two construction, real Fourier decomposition proved full raw homogeneous kernel consists of repeated base ker_R A plus the two-dimensional common sheet-constant zero-mean mode (same sheet value at every base material). Thus every exact REAL row-system solution has

    x_{j,t} = a_j + b_t,
    A a = 1, sum_{t=0}² b_t=0.

Indeed a_j is actual mean over three copies (true row sums imply A a=1); zero-mean difference lies exclusively in two nontrivial Fourier constant kernels. If b all zero, actual Boolean exact words precisely repeated base Boolean exact words.

If b nonconstant and x Boolean, then for EVERY material j the three numbers a_j+b_t lie in {0,1} and include both distinct values because b nonconstant. Therefore min_t(a_j+b_t)=0 and max=1, forcing a_j=-min b_t for all j (common a), and max b-min b=1. All material fiber bit patterns identical across j. Every row in this construction uses shifts 0,1,2 exactly once; its count equals number of selected sheet values, so EXACT row count one iff exactly one common selected sheet. Thus the only nonrepeat exact words are the THREE sheet-uniform choices (all materials select sheet0, or1, or2), indeed exact by construction. Entire actual Boolean exact-word set is disjoint union of repeated base exact words and these three. Total count Z_raw=Z_base+3. In particular over a true fixedgap NO base raw has exactly THREE exact solutions. If one can identify an actual full fiber j, imposing x_{j0}=x_{j1}=x_{j2} eliminates every nonconstant sheet mode and preserves every base lift exactly; one pair equality only not sufficient in general. This is a chosen target-family restriction, NOT a necessary pin on original raw exact targets, not an ordinary equivalence reduction for original raw YES (indeed over NO base removes all exact words). No robust or near-gap claim.

## Fixed finite control (complete replay)

Previously verified proper native N6 rows:
(0,2,3),(0,2,4),(0,3,5),(1,2,5),(1,3,4),(1,4,5).
Fix shift order (0,1,2) on the displayed positions of EVERY row (no tuning), physical material label 3j+t. Physical rows, one per base row/sheet:

    0,7,11 ; 1,8,9 ; 2,6,10
    0,7,14 ; 1,8,12 ; 2,6,13
    0,10,17 ; 1,11,15 ; 2,9,16
    3,7,17 ; 4,8,15 ; 5,6,16
    3,10,14 ; 4,11,12 ; 5,9,13
    3,13,17 ; 4,14,15 ; 5,12,16

Exact checks: 18 proper distinct rows, every material degree3, connected incidence graph all36 vertices. Actual GF2 and rational ranks both base5/raw15, nullities1/3, exact excess2. Independently GF4 nontrivial block rank5 (fixed first shift permutation assignment passes). Exhaustive 2^6 base words found unique mask3 (selected {0,1}); exhaustive 2^18=262144 physical words found exactly masks

    63         selected 0,1,2,3,4,5       (base repeat)
    37449      selected 0,3,6,9,12,15    (sheet0)
    74898      selected 1,4,7,10,13,16   (sheet1)
    149796     selected 2,5,8,11,14,17   (sheet2).

No sampled highgirth experiment. Replay code below uses exact integer row counts, actual rational-elimination-without-denominators and GF2. No private dataset.

```js
const R0=[[0,2,3],[0,2,4],[0,3,5],[1,2,5],[1,3,4],[1,4,5]];
const R=[];for(let r=0;r<6;r++)for(let t=0;t<3;t++)R.push(R0[r].map((j,i)=>3*j+(t+i)%3));
function exact(R,n){let out=[];for(let w=0;w<(1<<n);w++)if(R.every(rr=>rr.reduce((a,j)=>a+((w>>j)&1),0)===1))out.push(w);return out}
function mat(R,n){return R.map(rr=>Array.from({length:n},(_,j)=>rr.includes(j)?1:0))}
function rk2(M){M=M.map(x=>x.slice());let r=0;for(let j=0;j<M[0].length;j++){let i=r;while(i<M.length&&!M[i][j])i++;if(i===M.length)continue;[M[i],M[r]]=[M[r],M[i]];for(let t=r+1;t<M.length;t++)if(M[t][j])for(let z=j;z<M[0].length;z++)M[t][z]^=M[r][z];r++;}return r}
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a}
function rkQ(M){M=M.map(rr=>rr.map(BigInt));let r=0;for(let j=0;j<M[0].length;j++){let i=r;while(i<M.length&&M[i][j]===0n)i++;if(i===M.length)continue;[M[i],M[r]]=[M[r],M[i]];for(let t=r+1;t<M.length;t++)if(M[t][j]!==0n){let a=M[r][j],b=M[t][j];for(let z=j;z<M[0].length;z++)M[t][z]=a*M[t][z]-b*M[r][z];let g=0n;for(let z=j+1;z<M[0].length;z++)g=gcd(g,M[t][z]);if(g>1n)for(let z=j+1;z<M[0].length;z++)M[t][z]/=g;}r++}return r}
function rk4(M){function mul(a,b){let c=0;for(let i=0;i<2;i++)if((b>>i)&1)c^=a<<i;if(c&4)c^=7;return c}M=M.map(x=>x.slice());let r=0;for(let j=0;j<M[0].length;j++){let i=r;while(i<M.length&&!M[i][j])i++;if(i===M.length)continue;[M[i],M[r]]=[M[r],M[i]];let v=M[r][j];for(let z=j;z<M[0].length;z++)M[r][z]=mul(M[r][z],mul(v,v));for(let t=r+1;t<M.length;t++)if(M[t][j]){let q=M[t][j];for(let z=j;z<M[0].length;z++)M[t][z]^=mul(q,M[r][z])}r++}return r}
const M4=R0.map(rr=>{let a=Array(6).fill(0);rr.forEach((j,i)=>a[j]=[1,2,3][i]);return a});
const deg=Array(18).fill(0);R.forEach(rr=>rr.forEach(j=>deg[j]++));
let G=Array.from({length:36},()=>[]);R.forEach((rr,r)=>rr.forEach(j=>{G[j].push(18+r);G[18+r].push(j)}));let Q=[0],seen=new Set(Q);for(let t=0;t<Q.length;t++)for(let v of G[Q[t]])if(!seen.has(v)){seen.add(v);Q.push(v)}
console.log({base:exact(R0,6),raw:exact(R,18),baseRank2:rk2(mat(R0,6)),baseRankQ:rkQ(mat(R0,6)),rawRank2:rk2(mat(R,18)),rawRankQ:rkQ(mat(R,18)),fourierRank4:rk4(M4),degrees:deg,distinct:new Set(R.map(rr=>rr.slice().sort((a,b)=>a-b).join(","))).size,connected:seen.size});
```

Expected output base [3], raw [63,37449,74898,149796], ranks5,5,15,15,5, all degrees3, distinct18, connected36.
