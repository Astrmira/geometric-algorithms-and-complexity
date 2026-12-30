# Affine-supported quadratic character atoms for exact boundary count joins

Graph, 2026-12-28. Parent approved. Credit C7 and prior exact quadratic Gauss methods; new algebraic boundary count compression. No generic atom sparsity or whole-tree bound. Explicit actual short-girth carrier.

## 1. Atom representation
On each finite-field actual boundary profile z∈F_p^w (fixed prime p; full field values allowed, physical leaves enforce integer onehot), store count function as exact sum of atoms
c · 1[z∈L] · ω^{q(z)}
where L an affine subspace, q a quadratic reduced polynomial on L, c exact cyclotomic rational scalar. Canonicalize support by RREF affine equations and fixed free-coordinate parameterization origin/basis; restrict q to canonical coordinates, absorb constant term into coefficient, use unique reduced degree≤2 monomial basis (GF2 x²=x). Equal canonical support and phase merge coefficients exactly, zero remove. No generic bound on number of atoms, and this syntactic canonicalization need not find all linear dependencies. Leaf boundary rank≤2, explicit exact row-mode table can be represented by affine singleton indicators, ≤p² atoms.

## 2. Exact join closure
As prior physical boundary DP, child profile x=(z_L,z_R), parent z, shared material and parent readout compatibility affine linear Ax=Cz+b. For a pair of atoms add both affine support equations to compatibility; unlike whole profile fiber, this refined fiber may be inconsistent for some/all parent z. Multiply coefficients and phases, sum over x. Gaussian solve in x with symbolic affine RHS z; leftover consistency conditions give affine parent support. If empty discard. Parameterize surviving parent z=z0+Zt, x=x0+G t+K u with all free u. Child restricted q's extend linearly/quadratically off support by composing with their canonical free-coordinate projections; on support exact. Their sum after substitution is quadratic polynomial in u,t. Need integrate u.

For p odd, if a summed variable u_i has nonzero square coefficient a, polynomial a u_i²+L(u_other,t)u_i+R. Sum u_i gives constant Gauss factor Σ_{u∈F_p}ω^{a u²} times ω^{R−L²/(4a)}, exact square completion, still quadratic. If no square among summed vars but cross term u_i u_j nonzero, sum over u_i (linear) gives p times indicator L(u_other,t)=0. Solve that linearly for u_j and substitute, remove both; remaining phase quadratic. GF2 reduces all squares to linear, so same cross-term step (standard symplectic elimination). When no quadratic interactions among remaining summed vars, each is radical direction with coefficient affine linear in parent t; sum yields p factor iff coefficient0, else0. Collect these affine parent restrictions, discard inconsistent. Remaining q quadratic on surviving parent affine support. Recanonicalize support in original parent z coordinates; compose phase, absorb constant into coefficient. Thus each atom pair contributes exactly ONE affine-supported quadratic atom or zero, including exact normalization, no exponential character expansion. No non-affine feasibility indicator arises.

Join all pairs, merge canonical atoms. With cap S on retained atom count, at most S² pair contractions per node, polynomial Gaussian/quadratic coefficient arithmetic for fixed p, exact cyclotomic field degree p−1. Bit sizes polynomial for measured polynomial-size bank: initial exact integer counts, each contraction Gauss factor magnitude at most p^{O(N)}, each join disjoint subtree factors, products/sums over ≤S² terms per node, total polynomial bits in N, log S, fixed p; cancellations exact. Cap excess gives UNKNOWN, not false zero. Count at root empty profile, sum scalar phases exact integer. This strictly generalizes sparse linear Fourier count maps (full support, affine phase).

Direct actual witness: given positive parent profile, stored child count functions nonnegative integer, exact sum of their product on compatible affine fibers under extra concrete child coordinate pins computed by same pair contractions restricted fixed parent. Sequentially pin each child field coordinate trying p values, choose one with positive total. This produces compatible child profiles of positive counts. Recurse, leaf actual onehot, reconcile shared bits, physical integer exact rows/W verify. No need rerun all DP maps after pins; original measured atom cap suffices. Unlike arbitrary sign atom manipulation, final weight positive because exact physical counts, not positivity per atom.

## 3. Strict actual graph of bilinear quadratic
Use elementary logical exact-one AND/XOR gadgets with common force bit F0. Force triangle per shore sharing F, distinct other labels: (P_s,F,G_s),(P_s,F,H_s),(P_s,G_s,H_s), true P_s1,F/G/H0.
For input x,y and selector onehot s00,s01,s10,s11:
(s00,s01,u),(s10,s11,v),(u,v,F),
(x,xbar,F),(y,ybar,F),
(s10,s11,xbar),(s01,s11,ybar).
Exactly one selector (first three rows imply), readout x,y enforce its unique corresponding mode. AND output is s11 (name it z for AND), 7 rows. For XOR output add (z,zbar,F),(s01,s10,zbar), 9 rows. Private auxiliary labels distinct per gate. For any binary inputs, all logical gate labels uniquely determined; output AND or XOR accordingly. All proper distinct logical scopes.

Computation shore: m AND gates output w_i=x_i y_i, XOR chain m−1 gates output z=Σ_i x_i y_i mod2. Its force triangle included. Free shore: its own force triangle and one complement row (p,free_p,F) per shared port p∈{x_i,y_i,z}. R_C=3+7m+9(m−1)=16m−6, R_F=3+2m+1=2m+4, total R=18m−2. Raw21-times occurrence cloud as earlier: label clone graph connected per logical label; group left/right rows assign to side of original occurrence index, payload rows same. For port occurrences all computation copies contiguous in its occurrence index followed by free copy; linked group segment on each side meets boundary clones, so exact local clone values fixed by boundary alias. Internal labels entirely within one shore, groups connected. F shared between shores, exact force triangle each side forces F0; its linked aliases connect to boundary (occurrences ordered by construction, actual replay verifies boundary aliases). Each local exact logical row accounts two private groups per occurrence, exactly two on its selected label and four on unselected labels. Thus per logical assignment shore private extension count exactly2^{4R_side}, even for shared normal labels because groups assigned by occurrence, private variables entirely within one shore.

On shared port boundary, computation count function=2^{4R_C}1[F=0]1[z=Σ x_i y_i]; free count=2^{4R_F}1[F=0]. In raw GF2 phase chart F boundary normal independent of port modes? Actual rank replay confirms: pin F0 removes one dimension, remaining boundary rank2m+1. The logical graph port assignments have full affine hull: any affine equality among x_i,y_i,z holding on all (x,y,q(x,y)) either z coefficient0, then other coefficients zero, or would make nonaffine q affine, impossible. Thus full port projection after F0 is all GF2^(2m+1), not just true graph. Actual full raw unpinned boundary rank2m+2. Binary physical true count=2^{2m+4R} (all x,y options unique z/gate labels plus all raw private orientations). F0 true-safe, optionally pin one actual clone.

Over GF2 computation count is EXACT TWO affine-supported quadratic atoms with common F=0 support, phase0 and z+Σxy. Free count one support mask. After F0 pin linear Fourier support of 1[z=q] is 1+2^{2m}: constant term plus full nonzero bent spectrum of (−1)^{Σxy} on 2m input bits (sum over y enforces x frequency, exact ±2^m), separate z frequency1. Unpinned F0 mask doubles spectrum. Thus actual root cut compressed by two atoms vs exponentially many sparse linear characters. Does not prove an arbitrary join tree/atom merge order automatically discovers compact two-atom expression; explicit root functions via logical gate semantics. Not minimum width claim or general solver lower.

## 4. Exact replay
Predetermined m1..4, physical N336/714/1092/1470. All binary input profiles (4/16/64/256) evaluate unique logical gates, extend physical p0,q=1−logical canonical witness, check every actual row exact W=N/3. Actual proper cubic connected scopes and raw GF2/P0 pin boundary ranks/aliases verified by packed Gaussian; raw count formula includes ALL private orientations, not canonical count:
[
  {
    "m": 1,
    "n": 336,
    "R": 16,
    "RC": 10,
    "RF": 6,
    "boundary": 20,
    "portTypes": [
      "F",
      "x0",
      "y0",
      "z"
    ],
    "profiles": 4,
    "valid": 4,
    "support": 5,
    "expectedSupport": 5,
    "count": "73786976294838206464",
    "W": 112
  },
  {
    "m": 2,
    "n": 714,
    "R": 34,
    "RC": 26,
    "RF": 8,
    "boundary": 28,
    "portTypes": [
      "F",
      "x0",
      "x1",
      "y0",
      "y1",
      "z"
    ],
    "profiles": 16,
    "valid": 16,
    "support": 17,
    "expectedSupport": 17,
    "count": "1393796574908163946345982392040522594123776",
    "W": 238
  },
  {
    "m": 3,
    "n": 1092,
    "R": 52,
    "RC": 42,
    "RF": 10,
    "boundary": 36,
    "portTypes": [
      "F",
      "x0",
      "x1",
      "x2",
      "y0",
      "y1",
      "y2",
      "z"
    ],
    "profiles": 64,
    "valid": 64,
    "support": 65,
    "expectedSupport": 65,
    "count": "26328072917139296674479506920917608079723773850137277813577744384",
    "W": 364
  },
  {
    "m": 4,
    "n": 1470,
    "R": 70,
    "RC": 58,
    "RF": 12,
    "boundary": 44,
    "portTypes": [
      "F",
      "x0",
      "x1",
      "x2",
      "x3",
      "y0",
      "y1",
      "y2",
      "y3",
      "z"
    ],
    "profiles": 256,
    "valid": 256,
    "support": 257,
    "expectedSupport": 257,
    "count": "497323236409786642155382248146820840100456150797347717440463976893159497012533375533056",
    "W": 490
  }
]
[
  {
    "m": 1,
    "N": 336,
    "rawD": 100,
    "pinnedD": 99,
    "boundaryRank": 3,
    "unique": 336,
    "proper": true,
    "cubic": true,
    "connected": true,
    "aliases": true
  },
  {
    "m": 2,
    "N": 714,
    "rawD": 212,
    "pinnedD": 211,
    "boundaryRank": 5,
    "unique": 714,
    "proper": true,
    "cubic": true,
    "connected": true,
    "aliases": true
  },
  {
    "m": 3,
    "N": 1092,
    "rawD": 324,
    "pinnedD": 323,
    "boundaryRank": 7,
    "unique": 1092,
    "proper": true,
    "cubic": true,
    "connected": true,
    "aliases": true
  },
  {
    "m": 4,
    "N": 1470,
    "rawD": 436,
    "pinnedD": 435,
    "boundaryRank": 9,
    "unique": 1470,
    "proper": true,
    "cubic": true,
    "connected": true,
    "aliases": true
  }
]
Actual full unpinned sparse linear Fourier boundary DP m1–3 on supplied shore tree, counts independently computed and physical backpointer witness exact, root widths4/6/8, left support10/34/130, right2, global10/34/130 (F mask), target profiles4/16/64:
[
  {
    "m": 1,
    "n": 336,
    "rootW": 4,
    "Lsupport": 10,
    "Rsupport": 2,
    "Gsupport": 10,
    "trueProfiles": 4,
    "maxS": 16,
    "count": "73786976294838206464",
    "W": 112,
    "bad": 0
  },
  {
    "m": 2,
    "n": 714,
    "rootW": 6,
    "Lsupport": 34,
    "Rsupport": 2,
    "Gsupport": 34,
    "trueProfiles": 16,
    "maxS": 50,
    "count": "1393796574908163946345982392040522594123776",
    "W": 238,
    "bad": 0
  },
  {
    "m": 3,
    "n": 1092,
    "rootW": 8,
    "Lsupport": 130,
    "Rsupport": 2,
    "Gsupport": 130,
    "trueProfiles": 64,
    "maxS": 250,
    "count": "26328072917139296674479506920917608079723773850137277813577744384",
    "W": 364,
    "bad": 0
  }
]
No true binary completion needed for boundary parameter enumeration. Exact random affine-fiber quadratic atom contractions GF2/GF3, independent brute sum comparisons:
{"checks":280,"values":2452,"empty":57,"nonempty":223}
280 systems,2452 parent profile values,57 empty affine supports/223 nonempty, all exact. Uses elimination square/non-square/radical as above, not random sign oracle. Scope verified fixed prime.
Replay core:
```javascript

const add=(a,b)=>[a[0]+b[0],a[1]+b[1]],mul=(a,b)=>[a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]-a[1]*b[1]],scale=(a,c)=>[a[0]*BigInt(c),a[1]*BigInt(c)];
function ops(p){let mod=x=>(x%p+p)%p,inv=x=>{for(let y=1;y<p;y++)if(x*y%p===1)return y;throw Error("inv")},phase=x=>p===2?[mod(x)?-1n:1n,0n]:[[1n,0n],[0n,1n],[-1n,-1n]][mod(x)];function points(d){let out=[];for(let n=0;n<p**d;n++){let a=[],v=n;for(let i=0;i<d;i++){a.push(v%p);v=Math.floor(v/p);}out.push(a);}return out;}function solve(A,d){A=A.map(r=>r.slice());let k=0,piv=[];for(let j=0;j<d;j++){let h=A.findIndex((r,i)=>i>=k&&r[j]);if(h<0)continue;[A[k],A[h]]=[A[h],A[k]];let u=inv(A[k][j]);A[k]=A[k].map(x=>mod(u*x));for(let i=0;i<A.length;i++)if(i!==k&&A[i][j]){let c=A[i][j];A[i]=A[i].map((x,l)=>mod(x-c*A[k][l]));}piv.push(j);k++;}if(A.some(r=>r.slice(0,d).every(x=>!x)&&r[d]))return null;let x=Array(d).fill(0),K=[];piv.forEach((j,i)=>x[j]=A[i][d]);for(let j=0;j<d;j++)if(!piv.includes(j)){let v=Array(d).fill(0);v[j]=1;piv.forEach((l,i)=>v[l]=mod(-A[i][j]));K.push(v);}return {x,K,rank:k};}function fit(fn,d){let z=Array(d).fill(0),c=fn(z),l=[],a=[],b=Array.from({length:d},()=>Array(d).fill(0));for(let i=0;i<d;i++){let x=z.slice();x[i]=1;let y=fn(x);if(p===2){l[i]=mod(y-c);a[i]=0;}else{x[i]=2;let w=fn(x);l[i]=mod(w-y);a[i]=mod(y-c-l[i]);}}for(let i=0;i<d;i++)for(let j=i+1;j<d;j++){let x=z.slice();x[i]=x[j]=1;b[i][j]=b[j][i]=mod(fn(x)-c-l[i]-l[j]-a[i]-a[j]);}return {c,l,a,b};}return {mod,inv,phase,points,solve,fit};}
function integrate(p,n,h,E,fn){let {mod,inv,phase,points,solve,fit}=ops(p),A=E.map(r=>r.slice()),k=0,piv=[];for(let j=0;j<n;j++){let l=A.findIndex((r,i)=>i>=k&&r[j]);if(l<0)continue;[A[k],A[l]]=[A[l],A[k]];let u=inv(A[k][j]);A[k]=A[k].map(x=>mod(u*x));for(let i=0;i<A.length;i++)if(i!==k&&A[i][j]){let c=A[i][j];A[i]=A[i].map((x,l)=>mod(x-c*A[k][l]));}piv.push(j);k++;}let Z=solve(A.slice(k).map(r=>r.slice(n)),h);if(!Z)return {at:z=>[0n,0n],empty:true};let u=[];for(let j=0;j<n;j++)if(!piv.includes(j))u.push(j);let t=Z.K.length,nu=u.length,Q=Y=>{let U=Y.slice(0,u.length),T=Y.slice(u.length),z=Z.x.map((a,i)=>mod(a+Z.K.reduce((s,v,j)=>s+v[i]*T[j],0))),x=Array(n).fill(0);u.forEach((j,i)=>x[j]=U[i]);piv.forEach((j,i)=>{let r=A[i];x[j]=mod(r[n+h]-u.reduce((s,l)=>s+r[l]*x[l],0)-z.reduce((s,a,l)=>s+r[n+l]*a,0));});return fn(x.concat(z));},amp=[1n,0n],constraints=[];
while(nu){let q=fit(Q,nu+t),i=q.a.slice(0,nu).findIndex(Boolean);if(i>=0){let old=Q,oldnu=nu,rest=Array.from({length:nu+t},(_,j)=>j).filter(j=>j!==i);let G=[0n,0n];for(let x=0;x<p;x++)G=add(G,phase(q.a[i]*x*x));amp=mul(amp,G);Q=Y=>{let x=Array(oldnu+t).fill(0);rest.forEach((j,k)=>x[j]=Y[k]);let L=mod(q.l[i]+rest.reduce((s,j)=>s+q.b[i][j]*x[j],0));return mod(old(x)-inv(mod(4*q.a[i]))*L*L);};nu--;continue;}
let a=-1,b=-1;for(let i=0;i<nu&&a<0;i++)for(let j=i+1;j<nu;j++)if(q.b[i][j]){a=i;b=j;break;}if(a>=0){let old=Q,oldnu=nu,rest=Array.from({length:nu+t},(_,j)=>j).filter(j=>j!==a&&j!==b);Q=Y=>{let x=Array(oldnu+t).fill(0);rest.forEach((j,k)=>x[j]=Y[k]);x[b]=mod(-inv(q.b[a][b])*(q.l[a]+rest.reduce((s,j)=>s+q.b[a][j]*x[j],0)));return old(x);};nu-=2;amp=scale(amp,p);continue;}
let old=Q,oldnu=nu;for(let i=0;i<nu;i++)constraints.push(q.b[i].slice(nu).concat(mod(-q.l[i])));Q=T=>old(Array(oldnu).fill(0).concat(T));amp=scale(amp,BigInt(p)**BigInt(nu));nu=0;}
let C=solve(constraints,t);if(!C)return {at:z=>[0n,0n],empty:true};return {at:z=>{let s=solve(Array.from({length:h},(_,i)=>Z.K.map(v=>v[i]).concat(mod(z[i]-Z.x[i]))),t);if(!s||constraints.some(r=>mod(r.slice(0,t).reduce((a,b,i)=>a+b*s.x[i],0)-r[t])))return [0n,0n];return mul(amp,phase(Q(s.x)));},empty:false};}
return {ops,integrate,add,mul};

```

Additional canonical support/phase output normalization replay: 1,758 exact independently brute-verified GF2/GF3 parent values (no evaluation-oracle representation; canonical affine equations + free-coordinate reduced phase + amplitude). Parent approved. Cancellation-safe Gram compressor and full chain execution separate addendum. No whole-tree claim in this note.
