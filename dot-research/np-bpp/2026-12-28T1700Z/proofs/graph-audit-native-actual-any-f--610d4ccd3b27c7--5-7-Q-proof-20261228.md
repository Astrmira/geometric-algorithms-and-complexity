# Any-field raw row-selector algorithm and real-nullity exponent improvement

Graph, 2026-12-28. Parent approved. Direct extension of exact full raw GF3 selector schedule; no raw source data. Actual proper cubic short-girth synthesized carriers, exact integer physical verification. No generic quasipolynomial conclusion.

## 1. Field-independent row schedule
Let F be any field, 0 and 1 distinct, with effective exact arithmetic (fixed finite field or Q in replay). Raw affine equations Ay=1, physical row triples of distinct actual material IDs. Start with Gaussian consistency check. Homogeneous K_J=ker_F A intersect zero-coordinate equations for every actual material in previously selected rows (and any initial actual-coordinate pins). Row normal functions n_x,n_y,n_z sum0. Thus projected row affine image has rank≤2 and lies in plane x+y+z=1. Integer exact target must have one of three standard basis triples 100,010,001; we test these explicitly, never infer integer exactness merely from field sum (especially char2).

FRESH rank2 row: image is entire affine sum1 plane, all3 onehot triples feasible in current nonempty affine slice. Branch on these exact triples, fix their actual coordinates, rank drop2. CHEAP rank1 row with all3 coordinate normals nonzero: its affine image is a line whose direction has all3 entries nonzero. Difference of any two onehot triples has one zero coordinate, so at most one onehot triple on line. Check all3 by Gaussian; if none reject branch, if unique impose it, rank drop1. No universal existence of cheap mode outside GF3 (where nonzero rank1 triple uniform and each sum1 line has unique mode). Rank1 with zero coordinate has exactly two opposite nonzero normals (otherwise sum nonzero); defer. Rank0 defer. Acquisition uses only homogeneous K_J, independent of branch values; choose qualifying row greedily, intersect K_J with all its coordinate variations zero, repeat. Every actual true target survives one branch at each step; branch slice exactly original affine constraints plus selected bits. Let r fresh, c cheap steps and residual b rank; d=2r+c+b.

## 2. Exact terminal factorization in any field
At terminal every row normals either all zero or (0,n,−n) in some order. Associate each nonzero material normal to its projective line L, choose representative n_L and coefficient ε_i≠0. For each class, vector h_L on physical materials uses coefficients ε_i on that class, zero elsewhere. For every actual row either all zero or two same-class opposite coefficients, so Ah_L=0. Selected/pinned actual material coordinates have zero normal, hence h_L vanishes there, belongs EXACT residual K_J. Quotient normal relationships thus realized by these actual direction vectors, not relaxed abstract assignments. Each connected component of same-class pair graph would separately give such vector; if multiple components, it violates proportional relationship across components, contradiction. Thus class connected; opposite edges give coefficients ±ε_root (possibly coincident signs in char2). Disjoint vectors independent, and every v∈K_J equals sum h_L n_L(v), so these vectors span K_J and #classes=b.

For each actual affine branch choose Gaussian base y0. Remaining y=y0+Σ_L t_L h_L. A class contains some material i with ε_i≠0. To be binary, t_L must equal one of exactly two distinct scalars −y0_i/ε_i,(1−y0_i)/ε_i, even if field infinite. Test these two modes against every actual owner row touched by class; other material in such row either same class or fixed. Zero-normal rows directly checked. Product of class mode counts gives exact branch count and any accepted backfill physical word. Sum over disjoint selected row branches. No enumeration of whole field, no orientation branching across independent classes. Full actual-coordinate-pinned raw chart required; arbitrary added virtual equations may break class vectors, as earlier strict N21 counterexample.

Thus exact time O(3^r poly(N)) for fixed finite fields and Q, r≤floor(d/2), exact physical target count and witness. On Q, original input A integer 0/1 plus unit selected-coordinate equalities and binary RHS. Gaussian rational solutions/kernel bases have polynomial bit complexity (minors by Hadamard O(N log N) bits; exact fraction-free elimination or reduced fractions). Recompute each branch from original matrix+actual pins or original fixed rational phase basis with polynomial-size coefficients; no repeated arbitrary nonlinear rational coordinate growth. Normal rank restrictions and class scalar tests polynomial bit. Count has O(N) bits (≤2^N). Coupled field choice not needed.

For char2 rank1 all3 nonzero impossible over F2 (three 1 sum1); GF2 binary mod-one rows may be all1 so explicit integer onehot testing essential. Basic algorithm works, not odd-field cheap-seed equivalence with difference line. Over extension fields exact arithmetic above works; no claim of favorable parameter. In GF3 all nonzero rank1 sum0 coefficients equal and cheap line always unique onehot, earlier uniform-profile analyses rely specifically on that existence. Other field cheap may reject, so do not transfer GF3 uniform branch mean without conditioning.

## 3. Real-nullity consequence
Use prior proved high-girth real kernel bound d_R=dim_Q ker A=O(N/g) (real rank=rational rank for integer A). This exact algorithm over Q costs 3^{floor(d_R/2)} poly(N)=2^{(log2 3)d_R/2} poly(N), strictly improves exponent constant from previous 2^{d_R} binary free-coordinate enumeration, (log2 3)/2≈0.79248. Still subexponential 2^{O(N/logN)} on logarithmic-girth promise, **not** quasipolynomial. No generic cap on d_R/r. This is a transparent exact constant improvement using physical row planes and terminal pair factorization.

## 4. Exact native controls
Use previously defined 21-times connected proper occurrence cloud: all raw private split modes retained, no canonical pins. Independent count for logical R rows: each true word extends 2^{4R} physical exact words, since 2R groups on selected labels force both private0, 4R groups on unselected labels have two orientations. Controls:
k0 R1 row(a,b,c), logical count3, N21.
k1 R2 (a,b,c),(a,d,e), count5, N42.
k2 R3 (a,b,c),(a,d,e),(b,d,f), count4, N63.
k3 R5 force triangle(P,F,G),(P,F,H),(P,G,H), local(a,b,c), complement(a,aa,F), count3, N105. Force exact P1,F/G/H0. Over odd/Q force rank1 all3 nonzero (coeff P=-2F, others F), unique cheap. Over GF2 P coordinate fixed variation0, no uniform cheap, extra fresh elsewhere.
k4 R9 NO: force(Q,F,G),(Q,F,H),(Q,G,H), half-cycle(a,b,F),(b,c,F),(c,a,F), gate(P,x,a),(P,y,F),(x,y,z). Force onehot Q1,F/G/H0. Half-cycle on F0 impossible binary (three equations a+b=b+c=c+a=1); over odd/Q affine fixes a=b=c=1/2. Gate difference x−y=F−a=−1/2. Gate row normals uniform/nonpair all3 nonzero direction in residual logical space; in Q/GF5/GF7 difference is not 0,±1, so cheap has no onehot and rejects. GF3 −1/2=1, cheap line has onehot, but half-cycle fixed rows reject terminal; GF2 terminal rejects too. Exact count0 logically. This explicitly demonstrates cheap rejection outside GF3, not reliance on guessed field distribution.

Exact physical compiler and field-independent solver replay using GF2,3,5,7 and BigInt rational Q, all counts agree with independent formula/NO. Table (field, d, fresh r, cheap c, terminal b, final exact count, W). No branch computation delegated. Exact raw branch classes and actual row witnesses checked:
[
  {
    "k": 0,
    "field": 2,
    "n": 21,
    "d": 8,
    "r": 1,
    "c": 0,
    "b": 6,
    "branches": 3,
    "good": 3,
    "reject": 0,
    "count": "48",
    "W": 7
  },
  {
    "k": 0,
    "field": 3,
    "n": 21,
    "d": 8,
    "r": 1,
    "c": 0,
    "b": 6,
    "branches": 3,
    "good": 3,
    "reject": 0,
    "count": "48",
    "W": 7
  },
  {
    "k": 0,
    "field": 5,
    "n": 21,
    "d": 8,
    "r": 1,
    "c": 0,
    "b": 6,
    "branches": 3,
    "good": 3,
    "reject": 0,
    "count": "48",
    "W": 7
  },
  {
    "k": 0,
    "field": 7,
    "n": 21,
    "d": 8,
    "r": 1,
    "c": 0,
    "b": 6,
    "branches": 3,
    "good": 3,
    "reject": 0,
    "count": "48",
    "W": 7
  },
  {
    "k": 0,
    "field": "Q",
    "n": 21,
    "d": 8,
    "r": 1,
    "c": 0,
    "b": 6,
    "branches": 3,
    "good": 3,
    "reject": 0,
    "count": "48",
    "W": 7
  },
  {
    "k": 1,
    "field": 2,
    "n": 42,
    "d": 15,
    "r": 2,
    "c": 0,
    "b": 11,
    "branches": 9,
    "good": 8,
    "reject": 0,
    "count": "1280",
    "W": 14
  },
  {
    "k": 1,
    "field": 3,
    "n": 42,
    "d": 15,
    "r": 2,
    "c": 0,
    "b": 11,
    "branches": 9,
    "good": 8,
    "reject": 0,
    "count": "1280",
    "W": 14
  },
  {
    "k": 1,
    "field": 5,
    "n": 42,
    "d": 15,
    "r": 2,
    "c": 0,
    "b": 11,
    "branches": 9,
    "good": 8,
    "reject": 0,
    "count": "1280",
    "W": 14
  },
  {
    "k": 1,
    "field": 7,
    "n": 42,
    "d": 15,
    "r": 2,
    "c": 0,
    "b": 11,
    "branches": 9,
    "good": 8,
    "reject": 0,
    "count": "1280",
    "W": 14
  },
  {
    "k": 1,
    "field": "Q",
    "n": 42,
    "d": 15,
    "r": 2,
    "c": 0,
    "b": 11,
    "branches": 9,
    "good": 8,
    "reject": 0,
    "count": "1280",
    "W": 14
  },
  {
    "k": 2,
    "field": 2,
    "n": 63,
    "d": 21,
    "r": 2,
    "c": 0,
    "b": 17,
    "branches": 9,
    "good": 7,
    "reject": 0,
    "count": "16384",
    "W": 21
  },
  {
    "k": 2,
    "field": 3,
    "n": 63,
    "d": 21,
    "r": 2,
    "c": 0,
    "b": 17,
    "branches": 9,
    "good": 7,
    "reject": 0,
    "count": "16384",
    "W": 21
  },
  {
    "k": 2,
    "field": 5,
    "n": 63,
    "d": 21,
    "r": 2,
    "c": 0,
    "b": 17,
    "branches": 9,
    "good": 7,
    "reject": 0,
    "count": "16384",
    "W": 21
  },
  {
    "k": 2,
    "field": 7,
    "n": 63,
    "d": 21,
    "r": 2,
    "c": 0,
    "b": 17,
    "branches": 9,
    "good": 7,
    "reject": 0,
    "count": "16384",
    "W": 21
  },
  {
    "k": 2,
    "field": "Q",
    "n": 63,
    "d": 21,
    "r": 2,
    "c": 0,
    "b": 17,
    "branches": 9,
    "good": 7,
    "reject": 0,
    "count": "16384",
    "W": 21
  },
  {
    "k": 3,
    "field": 2,
    "n": 105,
    "d": 33,
    "r": 2,
    "c": 0,
    "b": 29,
    "branches": 9,
    "good": 6,
    "reject": 0,
    "count": "3145728",
    "W": 35
  },
  {
    "k": 3,
    "field": 3,
    "n": 105,
    "d": 33,
    "r": 1,
    "c": 1,
    "b": 30,
    "branches": 3,
    "good": 3,
    "reject": 0,
    "count": "3145728",
    "W": 35
  },
  {
    "k": 3,
    "field": 5,
    "n": 105,
    "d": 33,
    "r": 1,
    "c": 1,
    "b": 30,
    "branches": 3,
    "good": 3,
    "reject": 0,
    "count": "3145728",
    "W": 35
  },
  {
    "k": 3,
    "field": 7,
    "n": 105,
    "d": 33,
    "r": 1,
    "c": 1,
    "b": 30,
    "branches": 3,
    "good": 3,
    "reject": 0,
    "count": "3145728",
    "W": 35
  },
  {
    "k": 4,
    "field": 2,
    "n": 189,
    "d": 56,
    "r": 1,
    "c": 0,
    "b": 54,
    "branches": 3,
    "good": 0,
    "reject": 0,
    "count": "0",
    "W": null
  },
  {
    "k": 4,
    "field": 3,
    "n": 189,
    "d": 56,
    "r": 0,
    "c": 2,
    "b": 54,
    "branches": 1,
    "good": 0,
    "reject": 0,
    "count": "0",
    "W": null
  },
  {
    "k": 4,
    "field": 5,
    "n": 189,
    "d": 56,
    "r": 0,
    "c": 2,
    "b": 54,
    "branches": 0,
    "good": 0,
    "reject": 1,
    "count": "0",
    "W": null
  },
  {
    "k": 4,
    "field": 7,
    "n": 189,
    "d": 56,
    "r": 0,
    "c": 2,
    "b": 54,
    "branches": 0,
    "good": 0,
    "reject": 1,
    "count": "0",
    "W": null
  },
  {
    "k": 3,
    "field": "Q",
    "n": 105,
    "d": 33,
    "r": 1,
    "c": 1,
    "b": 30,
    "branches": 3,
    "good": 3,
    "reject": 0,
    "count": "3145728",
    "W": 35
  },
  {
    "k": 4,
    "field": "Q",
    "n": 189,
    "d": 56,
    "r": 0,
    "c": 2,
    "b": 54,
    "branches": 0,
    "good": 0,
    "reject": 1,
    "count": "0",
    "W": null
  }
]
N21/42/63 all fields d8/15/21, r1/2/2, counts48/1280/16384. N105 odd/Q d33 r1,c1,b30 vs GF2 r2,c0,b29, all count3145728 W35. N189 Q/GF5/GF7 raw d56 r0,c2,b54, one cheap rejection before terminal; GF3 count0 with cheap no rejection, GF2 count0. Exact matrix ranks and split choices recorded in solver.

## 5. Scope
Basic all-field schedule only; odd-field nonactual-line seed closure and typed lift extension separate proof. No uniform low r, no fixed-gap NO inference from count0, no universal algorithm lower.

Replay engine:
```javascript

function field(p){if(p){let mod=x=>(x%p+p)%p,inv=x=>{for(let y=1;y<p;y++)if(mod(x*y)===1)return y;throw Error("inv");};return {z:0,o:1,from:mod,add:(a,b)=>mod(a+b),neg:a=>mod(-a),mul:(a,b)=>mod(a*b),inv,zero:a=>a===0,eq:(a,b)=>a===b,key:String};}let gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b){[a,b]=[b,a%b];}return a;},mk=(a,b=1n)=>{if(!a)return [0n,1n];if(b<0n){a=-a;b=-b;}let g=gcd(a,b);return [a/g,b/g];};return {z:mk(0n),o:mk(1n),from:x=>mk(BigInt(x)),add:(a,b)=>mk(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg:a=>[-a[0],a[1]],mul:(a,b)=>mk(a[0]*b[0],a[1]*b[1]),inv:a=>mk(a[1],a[0]),zero:a=>a[0]===0n,eq:(a,b)=>a[0]===b[0]&&a[1]===b[1],key:a=>a.join("/")};}
function algo(rows,n,p){let f=field(p),{z,o,from,add,neg,mul,inv,zero,eq,key}=f,sub=(a,b)=>add(a,neg(b)),dot=(a,b)=>a.reduce((s,x,i)=>add(s,mul(x,b[i])),z);function solve(A,d){A=A.map(r=>r.slice());let k=0,piv=[];for(let j=0;j<d;j++){let h=A.findIndex((r,i)=>i>=k&&!zero(r[j]));if(h<0)continue;[A[k],A[h]]=[A[h],A[k]];let u=inv(A[k][j]);A[k]=A[k].map(x=>mul(u,x));for(let i=0;i<A.length;i++)if(i!==k&&!zero(A[i][j])){let c=A[i][j];A[i]=A[i].map((x,t)=>sub(x,mul(c,A[k][t])));}piv.push(j);k++;}if(A.some(r=>r.slice(0,d).every(zero)&&!zero(r[d])))return null;let x=Array(d).fill(z);piv.forEach((j,i)=>x[j]=A[i][d]);let K=[];for(let j=0;j<d;j++)if(!piv.includes(j)){let v=Array(d).fill(z);v[j]=o;piv.forEach((h,i)=>v[h]=neg(A[i][j]));K.push(v);}return {x,K,rank:k};}
let raw=solve(rows.map(r=>Array.from({length:n+1},(_,i)=>i===n?o:r.includes(i)?o:z)),n);if(!raw)return {inconsistent:true};let d=raw.K.length,origin=raw.x,N=Array.from({length:n},(_,i)=>raw.K.map(v=>v[i])),H=[],K=Array.from({length:d},(_,i)=>Array.from({length:d},(_,j)=>i===j?o:z)),steps=[];for(;;){let pick=null;for(let [j,r] of rows.entries()){let a=r.map(i=>K.map(v=>dot(N[i],v))),rk=solve(a.map(x=>x.concat([z])),K.length).rank;if(rk===1&&a.every(v=>v.some(x=>!zero(x)))){pick={j,r,rank:1};break;}if(rk===2&&!pick)pick={j,r,rank:2};}if(!pick)break;H.push(...pick.r.map(i=>N[i].concat([z])));let old=K.length;K=solve(H,d).K;steps.push({...pick,old,new:K.length});}
let Cmap=new Map(),owner=new Map();for(let i=0;i<n;i++){let a=K.map(v=>dot(N[i],v)),j=a.findIndex(x=>!zero(x));if(j<0)continue;let c=a[j],k=a.map(x=>key(mul(inv(c),x))).join("|");if(!Cmap.has(k))Cmap.set(k,[]);Cmap.get(k).push([i,c]);}let C=[...Cmap.values()];if(C.length!==K.length)throw Error("class");let V=C.map((c,j)=>{let h=Array(n).fill(z);for(let [i,a] of c){h[i]=a;owner.set(i,j);}if(rows.some(r=>!zero(r.reduce((s,i)=>add(s,h[i]),z))))throw Error("kernel");return h;});let own=C.map(()=>[]),fix=[];for(let r of rows){let i=r.find(i=>owner.has(i));if(i===undefined)fix.push(r);else own[owner.get(i)].push(r);}let count=0n,branches=0,good=0,reject=0,W=null;const binary=x=>eq(x,z)||eq(x,o),exact=r=>r.every(binary)&&r.filter(x=>eq(x,o)).length===1;
function rec(j,M,b){let read=i=>add(origin[i],dot(N[i],b.x));if(j===steps.length){branches++;let y=origin.map((x,i)=>read(i));if(fix.some(r=>!exact(r.map(i=>y[i]))))return;let choices=[];for(let c=0;c<C.length;c++){let [i,a]=C[c][0],ts=[mul(neg(y[i]),inv(a)),mul(sub(o,y[i]),inv(a))].filter(t=>own[c].every(r=>exact(r.map(i=>add(y[i],mul(t,V[c][i]))))));if(!ts.length)return;choices.push(ts);}count+=choices.reduce((s,x)=>s*BigInt(x.length),1n);good++;if(W===null){let out=y.map((x,i)=>add(x,owner.has(i)?mul(choices[owner.get(i)][0],V[owner.get(i)][i]):z));if(rows.some(r=>!exact(r.map(i=>out[i]))))throw Error("w");W=out.filter(x=>eq(x,o)).length;}return;}
let s=steps[j],opts=[];for(let k=0;k<3;k++){let b=s.r.map((i,l)=>l===k?o:z),M2=M.concat(s.r.map((i,l)=>N[i].concat([sub(b[l],origin[i])]))),a=solve(M2,d);if(a)opts.push([M2,a]);}if(s.rank===2&&opts.length!==3)throw Error("rank2");if(s.rank===1&&opts.length>1)throw Error("cheap");if(!opts.length)reject++;for(let [M2,a] of opts)rec(j+1,M2,a);}
rec(0,[],solve([],d));return {field:p??"Q",n,d,r:steps.filter(s=>s.rank===2).length,c:steps.filter(s=>s.rank===1).length,b:K.length,branches,good,reject,count:count.toString(),W,steps};}
return {algo};

```

Independent C3 FULL PASS basic all-field row schedule, terminal signed classes, binary scalar two-mode rule, real exponent and cheap rejection scope. Odd-field comparator proof separately audited.
