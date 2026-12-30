# Row-local selectors for piecewise-quadratic adaptive risk, with dense dependence

Complementary application of C7's pure native quadratic-character PRG and positive-basin tilt. Distinct from C7's bounded-arity event sandwich: after conditioning each row on its own few selector coordinates, the remaining native quadratic readouts can depend on arbitrarily many independent modes. Also distinct from our direct global degree-2 substitution certification: global readout degree may be >2. C3 independent conceptual PASS. No generic low selector count or basin, no raw external inputs.

## 1. Local exact certificate

Start the full raw GF3 selected-row schedule with f independent native fresh modes and a certified triangular unique extension through the cheap modes. As before, the original actual affine phase readouts after fixing each independent residual class orientation are explicit functions on the full independent fresh domain, computed by backfill of selected physical row profiles and a raw affine particular response. Either the explicit reduced-polynomial readout bank is supplied/certified, or use a separate exact method to acquire its representation. We do not claim that arbitrary circuits admit polynomial-size ANF.

For every original physical row r, choose a coordinate subset S_r of size ≤k such that for every fixed selector assignment β∈F3^{S_r}, both of its independent affine-chart readout functions (or all three, a stronger sufficient test) reduce to native GF3 quadratics on the remaining fresh coordinates after substitution. Exact check in the function ring, including all branches and coefficients after reducing powers x³=x. Any fixed orientation of its one residual class changes each readout merely by an additive constant, so a certificate on the affine particular response is valid for every orientation. All row relations Ay=1 still hold; two readouts determine the third. A polynomial-size explicit reduced-polynomial bank allows mechanically enumerating all ≤k coordinate sets and all 3^k pattern assignments, testing reduced degree exactly, in N^{O(k)} times a polynomial in the explicit encoding. For constant k this is polynomial. If no qualifying set is found for a row, the backend does not apply. It does not rely on finding one common selector set. A reported union can be linear.

Let F(x,y) be the literal original bad-row table on the affine constraint x+y+z=1, including nonbinary x,y,z as bad. Fourier expansion over F3²: l1 norm ≤3 by Parseval and Cauchy–Schwarz (9 characters, squared norm ≤1). On β, the two readouts are native quadratic functions q_{1β},q_{2β}; extend these to the full fresh domain by ignoring the pinned selector coordinates. The row's actual bad indicator equals
  sum_{β∈F3^{S_r}} 1[z_{S_r}=β] F(q_{1β}(z),q_{2β}(z)).
Exactly one summand is selected on any point, so no approximation. Each affine pin indicator has character expansion l1 norm 1; its product with the row Fourier phases is still a sum of native quadratic phases. Thus the absolute character coefficient mass of this actual row function is at most 3^{k+1}, including after any fixed residual orientation. This bound is a certificate-dependent expansion bound, not a bound on the true Fourier support size.

## 2. Product risk and deterministic sampler

Use earlier independent terminal-class cubic product surrogate H and normalized risk q=H/N. It is a nonnegative sum of at most triple products of actual row indicators with weights summing ≤1 after normalization, fixed bad rows included as singleton product terms. Thus l1 mass of its native quadratic-character expansion is ≤S=3^{3(k+1)}. Even if selector sets across product terms or all rows occupy many fresh coordinates, exponents of products are sums of native quadratics and remain degree≤2. No global selector pinning or enumeration is necessary.

For fixed 0≤a<b<1 and a verified/comparator basin Pr(q≤a)≥γ≥N^{-A}, our prior tilt T=(b−q)(1−q)^K has mean at least γ(b−a)(1−a)^K/2>0 with K=O(log N), and expansion l1≤(b+S)(1+S)^K=poly(N) for constant k. The independent two-small-bias-source quadratic PRG of C7 fools all these phases to sufficiently small inverse-polynomial additive error, so its explicit polynomial-size sample contains q<b. Enumerate that sample and evaluate risk by exact actual backfill without expanding the tilt. Then choose each independent minimizing residual orientation, clamp only nonbinary IDs (all their rows already bad) and legal trim, obtaining D≤2N q^{1/3}, verified on original physical rows. If no acceptable witness, UNKNOWN; the theorem is conditional on the actual basin premise. For fixed k and γ^{-1} quasipolynomial the same bounds give a QP sample. If instead k grows, the acquisition and sample bounds must account for its actual multiplicative effect on the expansion norm; no universal QP for growing k asserted here.

If independent fresh modes are augmented by residual cheap consistency equations rather than an already valid direct backfill, the previous indicator C and its exact valid mass can be included, but this addendum's strict carrier uses only independent fresh coordinates and exact deterministic cheap backfill. The native GF3 qualification matters; arbitrary binary-coded ternary polynomials are not silently included.

## 3. Strict connected actual dense NOR carrier

For t gadgets with two independent fresh onehot modes each, denote the chosen Boolean readouts a_i,b_i (both equal 1 precisely on symbol 1). Add complements of every chosen Boolean readout using common F, fixed by force triangle (S,F,G),(S,F,H),(S,G,H) with S=1,F=G=H=0. Each gadget has a fresh satellite triple (u_i,v_i,w_i) and links (u_i,b'_i,p_i),(v_i,a_i,p_i), where b'_i=1−b_i. Subtraction gives u_i−v_i=a_i+b_i−1 on the raw GF3 chart. Once fresh profiles are pinned, the satellite has one free common shift, hence cheap with uniquely determined onehot selector. Actual selected bits for the cheap extension are
 u_i=a_i b_i,
 v_i=(1−a_i)(1−b_i),
 w_i=a_i XOR b_i,
 p_i=(1−a_i)b_i.
Check all four binary (a_i,b_i) patterns: both link rows and satellite have literal count one in every case. The reduced ANF of u_i has degree4 because a_i=2z_i²+2z_i in its own fresh variable, and likewise b_i in a distinct variable; coefficient of z_i² z'_i² is 1. This already violates our global degree-2 cheap substitution test.

For unbounded additional dependence, add m=2 ceil(log_3 t) fresh onehot blocks with Boolean d_j, complements and raw chain rows (s_{j−1},d_j,s_j), s_0=F=0. Their raw response s_j=1−s_{j−1}−d_j is quadratic in the independent fresh modes, with dense nonzero coefficients in every one of the j distinct chosen-bit variables. Link each gadget through an additional actual logical row (u_i,s_m,D_i), D_i=1−u_i−s_m. This D_i has reduced degree4 and essential support m+2, unbounded with t: its distinct mixed quartic coefficient cannot cancel with the chain sum, and each chain variable's quadratic coefficient is nonzero. Pin only the first gadget selector z_i, not the whole chain: u_i,v_i,w_i,p_i become quadratic functions of the remaining gadget selector; all chain terms remain native quadratic. Hence D_i and all gadget row readouts become quadratic. Every logical row touches at most one gadget pair, and chain/force rows are already quadratic. Union of these local selectors can be t, while each row needs at most one. Thus this strict example is not merely a fixed bounded-arity event per row.

All fresh blocks connect through common F, all satellites attach to their fresh blocks, and the chain through F and the dense links. Logical R=8t+3m+3 original rows, independent fresh mode count f=2t+m. Full raw logical GF3 dimension 1+2f+t: force1, each fresh2, satellite common shift1, chain and D outputs fixed affine responses. Gaussian verifies this and each selected-row rank increment. After force, all fresh and satellite modes fixed, no residual logical direction. Apply the earlier standard 21× occurrence compiler to this entire logical inventory, with distinct material clones as edges of connected cubic bipartite group graphs and three payload replicas per original row. N=21R proper distinct actual rows/materials, material degree3, connected incidence. Actual raw phase dimension 1+2f+t+6R. Each group particular response p_g=0,q_g=1−logical bit, varying residual scalar adds opposite constants. Thus all actual physical readout ANFs are explicit, and every original physical row's branch certificate is inherited in exactly the same actual chart, including private cloud rows. No compiler changes semantics or asserts high girth.

For any fresh mode assignment, physical canonical minimum orientation makes every group with a binary logical value exact. If a logical value equals2, every associated payload incidence and group row touching that actual clone is necessarily bad regardless of private orientation. Any literal bad logical row on the raw chart must contain a 2, since binary GF3-sum1 means integer count1. Consequently adaptive risk is exactly the number of these forced physical bad rows, its cubic product surrogate coincides with that adaptive risk (each bad residual-group row remains bad at all three orientations), and the canonical actual response attains it. This allows exact rowwise mean computation.

On the event all chain d_j=0, s_j alternate 1,0, and because m is even s_m=0. All chain rows, satellite rows, complements and dense links then literal exact for every arbitrary independent gadget mode pair. Hence zero-risk basin probability at least (2/3)^m, inverse-polynomial. In fact the full exact logical count is computed independently by transfer: let A_0,A_1 count chain fresh profiles ending in binary states 0,1 and having all chain rows exact. Initial (1,0); each step (A_0,A_1)→(A_0+2A_1,2A_0), because d=1 has one fresh mode and d=0 has two. If terminal s_m=0 each gadget has 9 independent choices; if s_m=1 each requires u_i=0, giving 8. Total logical exact count A_0·9^t+A_1·8^t; actual physical count this times 2^{4R}, by the disjoint groups of zero logical occurrences. This easy source is a representation/parameter separation, not a solver lower bound.

## 4. Fixed exact replay

Predeclared t=2,4,8,16, m as above. Constructed compact explicit actual GF3 readout ANF by exact field arithmetic (reduced exponent ≤2); verified physical IDs, incidence, properness, scope uniqueness, connectedness, Gaussian logical ranks. For every actual row whose global readouts failed degree≤2, scanned all native fresh coordinates in fixed order and found a singleton selector by exact coefficient reduction on all three branches. Count reported for high rows only; already quadratic rows need none. Checked original physical raw equations, literal bad counts and final legal witnesses.

For actual risk mean, enumerate all 3^m chain assignments and all 9 synchronized gadget pair choices (same pair in each gadget). Synchronization here is a finite test device only, not a claim of global uniform support. Each original row depends on at most one gadget pair and the chain, so every original row's marginal distribution is exactly its marginal under the genuine independent gadget law; linearity of expectation gives the genuine adaptive risk mean from this replay. Count for actual independent gadget products uses the separate exact transfer above, with synchronized exact count A_0·9+A_1·8 additionally checked against replay. All d_j=0 patterns verified legal count-one for every synchronized gadget pair; analytic independent gadget argument extends the full basin. Exact physical W=N/3,D0 witnessed. No claim to execute theoretical PRG sample enumeration.

[
  {
    "t": 2,
    "m": 2,
    "f": 6,
    "R": 25,
    "N": 525,
    "logicalD": 15,
    "rawD": 165,
    "globalDegree": 4,
    "denseSupport": 4,
    "highRows": 132,
    "selectorUnion": 2,
    "localBranches": 396,
    "patterns": 81,
    "validSynchronized": 61,
    "basinLower": "(2/3)^2",
    "badSum": 714,
    "mean": 8.814814814814815,
    "normalMean": 0.016790123456790124,
    "physicalRowChecks": 42525,
    "W": 175,
    "D": 0,
    "chainCounts": [
      "5",
      "2"
    ],
    "logicalExactCount": "533",
    "physicalCount": "533*2^100"
  },
  {
    "t": 4,
    "m": 4,
    "f": 12,
    "R": 47,
    "N": 987,
    "logicalD": 29,
    "rawD": 311,
    "globalDegree": 4,
    "denseSupport": 6,
    "highRows": 264,
    "selectorUnion": 4,
    "localBranches": 792,
    "patterns": 729,
    "validSynchronized": 405,
    "basinLower": "(2/3)^4",
    "badSum": 20376,
    "mean": 27.950617283950617,
    "normalMean": 0.028318761179281275,
    "physicalRowChecks": 719523,
    "W": 329,
    "D": 0,
    "chainCounts": [
      "29",
      "18"
    ],
    "logicalExactCount": "263997",
    "physicalCount": "263997*2^188"
  },
  {
    "t": 8,
    "m": 4,
    "f": 20,
    "R": 79,
    "N": 1659,
    "logicalD": 49,
    "rawD": 523,
    "globalDegree": 4,
    "denseSupport": 6,
    "highRows": 528,
    "selectorUnion": 8,
    "localBranches": 1584,
    "patterns": 729,
    "validSynchronized": 405,
    "basinLower": "(2/3)^4",
    "badSum": 33624,
    "mean": 46.123456790123456,
    "normalMean": 0.0278019631043541,
    "physicalRowChecks": 1209411,
    "W": 553,
    "D": 0,
    "chainCounts": [
      "29",
      "18"
    ],
    "logicalExactCount": "1550344797",
    "physicalCount": "1550344797*2^316"
  },
  {
    "t": 16,
    "m": 6,
    "f": 38,
    "R": 149,
    "N": 3129,
    "logicalD": 93,
    "rawD": 987,
    "globalDegree": 4,
    "denseSupport": 8,
    "highRows": 1056,
    "selectorUnion": 16,
    "localBranches": 3168,
    "patterns": 6561,
    "validSynchronized": 2669,
    "basinLower": "(2/3)^6",
    "badSum": 644490,
    "mean": 98.23045267489712,
    "normalMean": 0.031393561097761945,
    "physicalRowChecks": 20529369,
    "W": 1043,
    "D": 0,
    "chainCounts": [
      "181",
      "130"
    ],
    "logicalExactCount": "371988401154568501",
    "physicalCount": "371988401154568501*2^596"
  }
]
