# Exact degree-two support vanishing kernel from count atom moments

Graph, 2026-12-28. Parent approved. Extends exact positive support affine hull and quadratic atom Gram compressor; credit C7 support-kernel/degree and Gauss adjacency. Explicit actual GF2 gate carriers, no raw source. Measured atom expression and kernel rank only, no generic recognition guarantee.

## 1. Exact support-weighted moment oracle and kernel acquisition
Let f be a verified nonnegative count function on full finite prime-field profile space, represented by measured affine-supported quadratic character atom list. If f zero, exact total mass zero detects. Otherwise first acquire exact affine hull of its positive support via previous restricted mass and witness theorem, use canonical coordinates on hull A. All moments below restrict to A (outside support zero). Let M be dimension of reduced degree≤2 polynomial coefficient space on A (O(w²), GF2 square equals linear, odd prime exponents≤2). Want full linear subspace V={q: q(x)=0 whenever f(x)>0}, not just one certificate.

For any candidate q, exact weighted mass of support violating q=0:
Σ f − Σ f·1[q=0]; use 1[q=0]=(1/p)Σ_{λ∈F_p}ω^{λ q}. Multiplying atom phase by λq remains quadratic, affine support same; exact Gauss. Nonnegative real rational, zero iff q vanishes on all positive support. Over GF2 mass=(Σ f−Σ f(-1)^q)/2. For positive violation, find actual witness x with f(x)>0 and q(x)≠0 by sequentially fixing concrete coordinates, testing exact restricted violating mass, choose positive. No unverified proof of binary extension; if f actual subtree/global count, its stored exact backfill yields physical assignment.

Maintain candidate coefficient kernel K cut by actual witness evaluation vectors, and certified vanishing subspace V0 initially0. Choose any basis vector q of K outside span V0 (linear Gaussian). If violating mass0 add to V0. Else add positive violating witness monomial evaluation row; q removed, dimK strictly drops; certified V0 survives. Each query increases dimV0 or decreases dimK, initial gap M, so at most M queries before equality. At termination K=V0 exact full quadratic vanishing kernel. Number prefix tests ≤M times polynomial w,p; exact Gauss sign count measured, no degree>2 query claimed. General p fixed arithmetic; no generic small kernel.

If k=dim exact kernel, use basis q_j. True support contained common zero set, but need not equal it; f amplitude may vary. Pick any actual positive witness value C. Form candidate g=C·1_A∏_{j=1}^k1[q_j=0], expanded into at most p^k affine-supported quadratic atoms. Verify Σ|f−g|²=0 EXACT by pair affine support intersections and quadratic Gauss, as prior Gram theorem. Only if equal replace count expression. If not equal, keep original or UNKNOWN cap. No sample-only or algebraic-variety false inference. Kernel coefficient acquisition polynomial in measured atom list; candidate expansion exponential in measured k. This is true form recognition for a particular support, not universal quadratic representation.

## 2. Strict actual multi-quadratic graph carrier

For k independent blocks (k2,3 controls), each two pairs x_{j,0},y_{j,0},x_{j,1},y_{j,1} and output z_j = x_{j,0}y_{j,0}+x_{j,1}y_{j,1} over GF2. Use actual deterministic 7-row AND,9-row XOR logical exact-one gates from earlier proof, two AND then XOR per block (23 logical rows). Shared F0 force triangle each of computation and free shores. Free shore one complement row per shared port (5k ports). Total logical R=28k+6; physical 21-times occurrence cloud standard, all groups assigned side of their occurrence, proper distinct cubic connected. Actual gate truth unique and per-shore private extensions constant2^{4R_side}. Pin F0 actual true-safe. Port projection rank d=5k full after pin (proved exact replay; also graph affine hull below). Computation count constant C times predicate all k equations; free shore constant. Raw total exact2^{4k+4R}. Support normalized f0=indicator of graph, actual count multiple C; weighted mass acquisition insensitive positive constant factor. Atom expression for replay obtained from verified graph semantics, expansion product of defining indicators, not blind arbitrary structure acquisition. Kernel acquisition treats it as exact count moment oracle, reconstructs equations mechanically without supplying the kernel.

### Exact ideal dimension
Graph affine hull full: if affine combination of port bits vanishes on all inputs, substitute z_i=q_i(input block), each nonzero z coefficient would produce its own disjoint rank4 quadratic monomials, cannot cancel affine terms or other blocks. So all coefficients zero.

For arbitrary degree2 polynomial P in inputs and z, separate:
P=A(inputs)+Σ_i z_i(L_i(inputs)+c_i)+Σ_{i<j} d_ij z_i z_j,
with A quadratic, L_i homogeneous linear. Substitute exact z_i=q_i (sum of two disjoint variable pairs in block i). Highest reduced degree4 monomial using a pair from i and pair from j appears uniquely in d_ij q_i q_j, cannot cancel with any other block pair or lower terms. Thus all d_ij=0. Degree3 monomial with two variables of a q_i pair and one outside own block uniquely tracks outside coefficient of L_i; no other block term has same two-in-one/one-out pattern. Thus L_i has no outside variables. For coefficient of any own-block variable r, choose the other disjoint pair in same block; monomial r·pair uniquely identifies that coefficient (pairs disjoint, no alternative pair can be contained in same triple). Hence all L_i=0. Remaining equality A+Σ c_i q_i=0 implies A exactly that sum in canonical Boolean reduced polynomial basis. Therefore full degree2 support-vanishing kernel is EXACTLY k-dimensional span of z_i+q_i. No affine vanishing. This avoids generic quadratic graph ideal assumptions and requires ≥2 disjoint pairs per block (one-pair graph has extra within-block relations).

## 3. Exact mechanical kernel replay and actual backfill
Use normalized graph count expression f0=2^{-k}Σ_{λ∈F2^k}(-1)^{Σ λ_i(z_i+q_i)}. Exact positive mass queries over arbitrary coordinate prefixes by GF2 quadratic Gauss (efficient pair elimination with linear tails; 200 independent random pure Gauss brute checks). Choose coefficient-kernel basis outside certified span; no source defining equation labels supplied as candidate q, only full degree2 monomial basis and actual count moment oracle. Every violating witness linearly independent in evaluation row space, strict progress. At most M queries exact. Final dimension verified equals k. Expand recovered basis zeros, Gram norm with original expression zero exact; recovered support equation basis spans same by independent rank check. All support witnesses reconstructed to deterministic actual gate assignments and physical clone/private p0 fills, actual integer rows verify; raw count formula includes all private fills. 
Replay:
[
  {
    "k": 2,
    "d": 10,
    "M": 56,
    "queries": 56,
    "gauss": 4772,
    "prefixes": 540,
    "witnesses": 54,
    "ideal": 2,
    "mass": "256",
    "gram": "0",
    "sampleWitnesses": [
      [
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0
      ],
      [
        1,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0
      ],
      [
        0,
        1,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0
      ]
    ]
  },
  {
    "k": 3,
    "d": 15,
    "M": 121,
    "queries": 121,
    "gauss": 30264,
    "prefixes": 1770,
    "witnesses": 118,
    "ideal": 3,
    "mass": "4096",
    "gram": "0",
    "sampleWitnesses": [
      [
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0
      ],
      [
        1,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0
      ],
      [
        0,
        1,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0
      ]
    ]
  }
]
Actual physical rank/port projection/backfill:
[
  {
    "k": 2,
    "N": 1302,
    "R": 62,
    "d": 387,
    "pinnedD": 386,
    "boundaryRank": 10,
    "witnesses": 54,
    "W": 434,
    "count": "115792089237316195423570985008687907853269984665640564039457584007913129639936"
  },
  {
    "k": 3,
    "N": 1890,
    "R": 90,
    "d": 562,
    "pinnedD": 561,
    "boundaryRank": 15,
    "witnesses": 118,
    "W": 630,
    "count": "9619630419041620901435312524449124464130795720328478190417063819395928166869436184427311097384012607618805661696"
  }
]
k2/3: d10/15, M56/121, queries56/121, witness54/118 and ideal2/3, Gauss signs4772/30264, prefix540/1770, normalized mass256/4096, exact Gram0. N1302/1890 actual proper connected compiler, raw GF2 d387/562, F0 pinned d386/561, boundary rank10/15, all54/118 recovered positive profile witnesses verified against every original physical row, W434/630 respectively. Raw full exact counts2^256/2^372. Candidate4/8 atoms, beyond two-atom single quad compressor, no whole-tree automatic atom acquisition claimed. Scope actual root expression derived from verified logical gate semantics and prior atom joins, not arbitrary raw profile parser.

No generic low k/atom size, no degree>2 Gauss oracle, no NP containment proof.

Independent degree2 ideal dimension and actual witness readback complete; exact pair elimination validated on 200 extra random small Gauss inputs. Parent approved. No degree>2 mass closure inferred.
