# Adaptive signed terminal class risk, exact polynomial conditional expectation, and cheap-mode lifting

Graph, 2026-12-28. Parent approved. B4 independent conceptual PASS for adaptive Bernstein framework; cheap-mode lifting separately approved. Exact full raw GF3 selector schedule and terminal class theorem from earlier Graph proof. Explicit short-girth connected physical controls only, no raw source. Conditional near witness, not general fixed-gap distinction.

## 1. Fixed schedule and quadratic branch readouts

Acquire homogeneous selected row schedule (fresh rank2, cheap uniform rank1) in full raw Ay=1. Each selected row fixed uniquely by its ternary difference t=x−y: values 0→001,1→100,2→010. Each of its bit readouts is degree2 indicator on ternary t. At terminal actual affine direction K_J has independent signed projective class vectors h_C; each active original row belongs to exactly one class (two opposite nonzero normals, third zero). All remaining zero-normal rows fixed. For each selected profile, choose canonical Gaussian base y0 in the affine slice of raw Ay=1 with selected bits; base readouts are affine-linear functions of consistent selected bit profile, because the selected coordinate restriction map is linear and one can choose fixed complement/right inverse. In no-cheap schedule, fresh modes are independent free ternary variables t. Thus every y0_i(t) has reduced degree≤2. More generally valid when this quadratic readout property is independently verified, e.g. cheap modes constant or affine in fresh variables. Terminal orientations z_C∈F3 give y_i=y0_i(t)+z_C h_C,i for i in class; fixed bit elsewhere. All remain in raw affine chart.

For fixed t and z, row bad iff some material value is2 (nonbinary); on sum1 plane, all binary means exact integer onehot. Let M_C=#actual original rows touched by C, risk count B_C,z(t) among these for orientation z. Let B_fixed(t) count bad zero-normal rows. Define adaptive risk R(t)=B_fixed+Σ_C min_z B_C,z. This is achieved by independently choosing optimal class orientation (verified by scanning actual rows). No need enumerate 3^#classes or full fresh profiles.

## 2. Bernstein approximation of adaptive minimum

For u=(u0,u1,u2)∈[0,1]^3 define B_p(u)=Σ_{k0,k1,k2=0}^p min(k0,k1,k2)/p ∏_j binom(p,k_j)u_j^k_j(1-u_j)^(p-k_j).
This is expectation of min empirical proportions of three independent Binomial(p,u_j) variables. Since min is concave, B_p(u)≤min u. Uniform error bounded by E max_j |K_j/p−u_j|≤sqrt(Σ Var(K_j/p))≤sqrt(3/(4p)). Choose integer p≥3/(4ε²). Substitute u_j=B_C,j/M_C and weight M_C. Fixed global polynomial objective
P(t)=B_fixed(t)+Σ_C M_C B_p(B_C,0/M_C,B_C,1/M_C,B_C,2/M_C).
All actual owner rows partition between fixed and classes, so 0≤R(t)−P(t)≤εN for every valid selector profile. Objective fixed once; not recomputed approximation after each conditioning.

## 3. Exact expectation via quadratic Gauss

Each actual row with fixed orientation has two degree≤2 ternary readouts f,g, third 1−f−g. Its bad indicator is table b(f,g) on F3² (six bad pairs, three good pairs). Expand b in the nine characters of F3² with exact coefficients in Q(ω), ω primitive third root. Product of s such row bad indicators gives ≤9^s terms, each a scalar times ω raised to a sum of quadratic forms in t, hence a quadratic. Count exact expectations by F3 quadratic Gauss sum: diagonalize symmetric quadratic part by field congruence (offdiag pivot using sum of two basis vectors), complete square for nonzero diagonal coefficients, radical linear term gives zero sum if nonzero; otherwise free radical contributes powers of3 and each nonzero square factor is 1+2ω^a. Constant phase included. Arithmetic in Eisenstein integer pair coefficients (a,b for a+bω) exact, normalization denominators powers3. Restricting a free selector coordinate preserves degree.

Expanding Bernstein polynomial after substituting normalized counts requires moments of products of at most 3p actual row bad indicators; repeated rows allowed and exact. Number of terms N^{O(p)}, with constant-factor 9^{O(p)}, polynomial for fixed ε. Bernstein rational coefficients have polynomial bits in p (binomial coefficients at most2^p, denominators p), normalized counts powers M_C≤N give denominators bit O(p log N) per class. Common denominators across polynomial-many sums can be bounded by product of each class's M_C^{3p} times powers3 and p, bit O(pN log N+r+poly(p)); rational accumulation polynomial bit complexity at fixed p. Gauss numerators have O(r+p) bits per term; number terms logarithm O(p log N). No floating point certificate.

Use exact conditional expectation of SAME P: fix fresh mode coordinates one by one to branch of no larger mean. Final P≤initial mean. Thus R_final≤E P+εN≤E R+εN (Jensen one-sided), not accumulated per-step error. Choose actual independent class minima. Clamp every material value2 to binary0; no previously good row touched. Consequently resulting binary word has at most R_final failed rows. If overweight W>N/3, arbitrary trim r'=(a2+2a3−a0)/3 selected bits (a_i counts integer row sum i). Legal parity defect increases by at most3 per trim, hence D≤a0+a2+3r'=2(a2+a3)≤2R_final; otherwise D≤R_final. Exact verify all actual rows and legal bound.

Sufficient measured certificate for promised near YES is E P+εN<δN/2 in fixed gap δ. Then verified legal defect <δN; no false positive against fixed-gap NO. Failure of this bound is UNKNOWN, not NO. Large fresh r does not affect exponent at fixed ε, but no generic small mean.

## 4. Triangular cheap-mode lifting

Introduce independent ternary variable u_j for EVERY selected row, including cheap rows. Since a CHEAP row has difference normal ell in span of previously fixed actual coordinate normals, its actual difference value on preceding affine slice is a known affine combination of previously selected bits (derive by Gaussian with carried constants). Impose u_j=that affine combination of quadratic onehot indicators in earlier u_i. Each is a reduced degree≤2 ternary polynomial equation; triangular in acquisition order. Every fresh mode assignment has exactly one extension to cheap modes (recursively computed). Conversely consistency of triangular equations ensures all selected row onehot assignments lie in actual raw affine phase image, by schedule proof: fresh row full plane, cheap line with unique mode of specified difference. Thus uniform on ALL independent mode variables conditioned on these c equations is exactly uniform distribution of fresh profiles, not arbitrary biased conditioning.

Choose affine-linear extension of Gaussian base solution map from consistent selected bit profiles to all hypothetical profiles by mapping to original affine phase coordinates (pick a linear extension of inverse on its image, origin fixed). For any profile, evaluating that extension satisfies raw Ay=1, even if selected coordinates inconsistent; on every valid triangular profile it satisfies actual selected bits. Therefore all actual base readouts are degree≤2 in all mode variables before conditioning, and terminal class directions unchanged. Risk Fourier tables valid and same P formula. For every prefix, use exact joint expectation numerator with all c cheap consistency equations as extra Fourier indicators (factor3^c) and denominator exact probability of consistency. Skip zero-probability prefixes, choose child no larger conditional mean. Complexity 3^c N^{O(p)} times polynomial factors in mode number, coefficient bit complexity. For c=O(logN) and fixed gap polynomial; c=O(log²N) quasipoly. Constant or affine cheap modes may be substituted first, decreasing c without raising degree of onehot indicator expressions, verify equivalence. This handles high-degree cheap compositions without claiming whole bank quadratic in fresh variables. No generic small c or mean.

## 5. Strict connected raw physical controls

Occurrence cloud as earlier 21-times compiler, complete raw private options (no canonical pins). Force triangle (P,F,G),(P,F,H),(P,G,H): raw logical F=G=H, P=1+F, so one uniform rank1 CHEAP row forces exact P1,F/G/H0. For t blocks add local (a_i,b_i,c_i) and complement (a_i,a'_i,F). Connected through F. Initial raw d=1+2t+6R for R=2t+3; selected cheapest force then t fresh local rows, terminal all logical variables fixed and 6R independent private pairs. Every fresh profile of 3^t modes gives true logical word (a'_i=1−a_i), so adaptive terminal risk identically0. In contrast uniform independent ternary orientation of terminal private groups: each exact logical target has 2R groups on selected label (only one of3 orientations good, three rows each) and 4R zero-label groups (2 of3 good), expected bad actual rows 2R·2+4R·1=8R=8N/21. Strict adaptive gap even though fresh r linear in t. Actual exact full raw target count3^t2^(4R).

Independent replay:
[
  {
    "t": 1,
    "n": 105,
    "R": 5,
    "expected": "3145728",
    "d": 33,
    "fresh": 1,
    "cheap": 1,
    "terminal": 30,
    "branches": 3,
    "good": 3,
    "total": "3145728",
    "W": 35,
    "uniformBad": 40,
    "adaptiveBad": 0,
    "steps": [
      {
        "j": 0,
        "row": [
          0,
          21,
          42
        ],
        "kind": "cheap",
        "rank": 1,
        "old": 33,
        "new": 32
      },
      {
        "j": 9,
        "row": [
          70,
          84,
          91
        ],
        "kind": "fresh",
        "rank": 2,
        "old": 32,
        "new": 30
      }
    ]
  },
  {
    "t": 2,
    "n": 147,
    "R": 7,
    "expected": "2415919104",
    "d": 47,
    "fresh": 2,
    "cheap": 1,
    "terminal": 42,
    "branches": 9,
    "good": 9,
    "total": "2415919104",
    "W": 49,
    "uniformBad": 56,
    "adaptiveBad": 0,
    "steps": [
      {
        "j": 0,
        "row": [
          0,
          21,
          49
        ],
        "kind": "cheap",
        "rank": 1,
        "old": 47,
        "new": 46
      },
      {
        "j": 9,
        "row": [
          77,
          91,
          98
        ],
        "kind": "fresh",
        "rank": 2,
        "old": 46,
        "new": 44
      },
      {
        "j": 15,
        "row": [
          112,
          126,
          133
        ],
        "kind": "fresh",
        "rank": 2,
        "old": 44,
        "new": 42
      }
    ]
  },
  {
    "t": 3,
    "n": 189,
    "R": 9,
    "expected": "1855425871872",
    "d": 61,
    "fresh": 3,
    "cheap": 1,
    "terminal": 54,
    "branches": 27,
    "good": 27,
    "total": "1855425871872",
    "W": 63,
    "uniformBad": 72,
    "adaptiveBad": 0,
    "steps": [
      {
        "j": 0,
        "row": [
          0,
          21,
          56
        ],
        "kind": "cheap",
        "rank": 1,
        "old": 61,
        "new": 60
      },
      {
        "j": 9,
        "row": [
          84,
          98,
          105
        ],
        "kind": "fresh",
        "rank": 2,
        "old": 60,
        "new": 58
      },
      {
        "j": 15,
        "row": [
          119,
          133,
          140
        ],
        "kind": "fresh",
        "rank": 2,
        "old": 58,
        "new": 56
      },
      {
        "j": 21,
        "row": [
          154,
          168,
          175
        ],
        "kind": "fresh",
        "rank": 2,
        "old": 56,
        "new": 54
      }
    ]
  }
]
Direct risk replay all fresh profiles and all orientations separately:
[
  {
    "t": 1,
    "n": 105,
    "checked": 3,
    "uniformNumer": 360,
    "denom": 9,
    "uniformMean": 40,
    "adaptiveSum": 0,
    "allmin0": true,
    "expected": 40
  },
  {
    "t": 2,
    "n": 147,
    "checked": 9,
    "uniformNumer": 1512,
    "denom": 27,
    "uniformMean": 56,
    "adaptiveSum": 0,
    "allmin0": true,
    "expected": 56
  },
  {
    "t": 3,
    "n": 189,
    "checked": 27,
    "uniformNumer": 5832,
    "denom": 81,
    "uniformMean": 72,
    "adaptiveSum": 0,
    "allmin0": true,
    "expected": 72
  }
]
N105/147/189, t1/2/3, d33/47/61, r1/2/3, cheap1 (constant), terminal30/42/54, every3/9/27 branch good, legal W35/49/63, exact adaptive min0, uniform mean40/56/72. Every class actual rows scanned.

## 6. Strict cheap-degree failure and lifted correction

Logical rows force triangle(Q,F,G),(Q,F,H),(Q,G,H); fresh(A1,B1,C1),(A2,B2,C2); complement(A2,D,F); gate(P,U,A1),(P,V,D),(U,V,W). After force F0, two fresh local modes, D=1−A2. Equations imply U−V=D−A1=1−A1−A2. Row(U,V,W) has uniform rank1 variation, CHEAP. Its unique exact U=1 iff A1=A2=0. Since A_i=1[t_i=1], U=(1−1[t_1=1])(1−1[t_2=1])=(t_1−1)^2(t_2−1)^2, canonical F3 degree4 (cross square-square coefficient1). All binary A1/A2 pairs extend exact gate (check each), hence no branch exclusion. This is actual affine occurrence-cloud control, not just an arbitrary polynomial. Raw N189 d60 fresh2 cheap2 terminal54; all9 branches exact, full count618475290624, W63:
{
  "n": 189,
  "d": 60,
  "fresh": 2,
  "cheap": 2,
  "terminal": 54,
  "branches": 9,
  "good": 9,
  "total": "618475290624",
  "expected": "618475290624",
  "W": 63,
  "steps": [
    {
      "j": 0,
      "row": [
        0,
        21,
        42
      ],
      "kind": "cheap",
      "rank": 1,
      "old": 60,
      "new": 59
    },
    {
      "j": 9,
      "row": [
        70,
        84,
        91
      ],
      "kind": "fresh",
      "rank": 2,
      "old": 59,
      "new": 57
    },
    {
      "j": 12,
      "row": [
        98,
        112,
        119
      ],
      "kind": "fresh",
      "rank": 2,
      "old": 57,
      "new": 55
    },
    {
      "j": 24,
      "row": [
        157,
        171,
        182
      ],
      "kind": "cheap",
      "rank": 1,
      "old": 55,
      "new": 54
    }
  ]
}
After substitute initial constant force mode, keep one independent gate mode u with quadratic consistency u=1−A1−A2. Exact joint Gauss check all40 possible coordinate prefixes, valid9 of27 full independent profiles, matches direct; conditioned distribution uniform on nine fresh profiles:
{"checks":40,"total":9,"fullValid":9}
Thus degree2 fresh-only assumption false even on short-girth actual YES, but the lifted c=1 backend exact.

## 7. Independent exact algebra replay

Random pure abstract quadratic row tables: 288 joint Fourier-Gauss counts incl216 prefix tests,36792 quadratic character sums,72 direct Gauss checks, exact brute equality. Fixed p1 Bernstein product objective conditional-expectation replay on12 two-class small banks,84 exact moment/prefix comparisons,460992 signs, final conditional objective never increases. p1 exact on binary orientation error proportions (the actual private-pair strict controls), general approximation bound applies any p. Grid numerical sanity for p2/4/8 within analytic error; not used for certificate. No generic low adaptive mean, c, or solver bound.

Replay engine:
```javascript

const mod=x=>(x%3+3)%3, add=(a,b)=>[a[0]+b[0],a[1]+b[1]], mul=(a,b)=>[a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]-a[1]*b[1]], scale=(a,c)=>[a[0]*BigInt(c),a[1]*BigInt(c)], phase=x=>[[1n,0n],[0n,1n],[-1n,-1n]][mod(x)];
function points(d){let out=[];for(let k=0;k<3**d;k++){let a=[],u=k;for(let i=0;i<d;i++){a.push(u%3);u=Math.floor(u/3);}out.push(a);}return out;}
function fit(fn,d){let z=Array(d).fill(0),c=fn(z),l=[],a=[],b=Array.from({length:d},()=>Array(d).fill(0));for(let i=0;i<d;i++){let x=z.slice();x[i]=1;let y=fn(x);x[i]=2;let w=fn(x);l[i]=mod(w-y);a[i]=mod(y-c-l[i]);}for(let i=0;i<d;i++)for(let j=i+1;j<d;j++){let x=z.slice();x[i]=x[j]=1;b[i][j]=b[j][i]=mod(fn(x)-c-l[i]-l[j]-a[i]-a[j]);}return {c,l,a,b};}
function gauss(fn,d){if(d===0)return phase(fn([]));let q=fit(fn,d),i=q.a.findIndex(Boolean);if(i>=0){let rest=Array.from({length:d},(_,j)=>j).filter(j=>j!==i);let g=y=>{let X=Array(d).fill(0);rest.forEach((j,k)=>X[j]=y[k]);let L=mod(q.l[i]+rest.reduce((s,j)=>s+q.b[i][j]*X[j],0));return mod(fn(X)-q.a[i]*L*L);};return mul(add([1n,0n],scale(phase(q.a[i]),2)),gauss(g,d-1));}for(let i=0;i<d;i++){let j=q.b[i].findIndex(Boolean);if(j<0)continue;let rest=Array.from({length:d},(_,k)=>k).filter(k=>k!==i&&k!==j);let g=y=>{let X=Array(d).fill(0);rest.forEach((k,s)=>X[k]=y[s]);X[j]=mod(-q.b[i][j]*(q.l[i]+rest.reduce((s,k)=>s+q.b[i][k]*X[k],0)));return fn(X);};return scale(gauss(g,d-2),3);}if(q.l.some(Boolean))return [0n,0n];return scale(phase(q.c),3n**BigInt(d));}
function bad(a,b){return !(a!==2&&b!==2&&mod(1-a-b)!==2);}
const ft=points(2).map(l=>({l,c:points(2).reduce((s,x)=>bad(...x)?add(s,phase(-l[0]*x[0]-l[1]*x[1])):s,[0n,0n])})).filter(x=>x.c.some(Boolean));
function joint(rows,d){let sum=[0n,0n],calls=0;function rec(j,C,ls){if(j===rows.length){let q=x=>mod(rows.reduce((s,r,i)=>s+ls[i][0]*r[0](x)+ls[i][1]*r[1](x),0));sum=add(sum,mul(C,gauss(q,d)));calls++;return;}for(let {l,c} of ft)rec(j+1,mul(C,c),ls.concat([l]));}rec(0,[1n,0n],[]);let D=9n**BigInt(rows.length);if(sum[1]!==0n||sum[0]%D!==0n)throw Error("joint rational");return {num:sum[0]/D,calls};}
return {mod,fit,gauss,points,bad,joint,add,phase};

```

Independent B4 and C3 conceptual FULL PASS adaptive Bernstein, exact quadratic Fourier moments, same-polynomial conditional expectation and legal backfill. Cheap-lift proof follows triangular exact affine profile and joint Gauss counting; parent specifically approved.
