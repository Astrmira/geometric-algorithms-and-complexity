# Pure ternary adaptive-risk positive basin: deterministic conditional polynomial sample

Scope: ordinary proper connected cubic incidence, actual raw GF(3) chart; no raw external inventories accessed. This is the adaptive terminal-class application of the two-source quadratic-character sampler independently developed by C7; it is not a claim to a new sampler theorem. It uses C7's positive tilt and our earlier exact selected-row mode and cubic product-risk constructions. No universal basin, low cheap count, or NP containment is asserted.

## 1. Actual selected-row mode domain

Use the full consistent raw affine phase space Ay=1 over F3. In a homogeneous raw selector schedule, a rank-two original row has three exact onehot modes, parametrized by a native ternary variable; a rank-one row with all three normals nonzero has at most one exact mode. Fresh choices are free ternary coordinates; cheap choices are uniquely determined by the previous selected-row bits. Each row mode's three actual onehot bit readouts are quadratic in its ternary symbol. At any selected-row stage, the selected actual row profiles admit a fixed affine right inverse to the raw chart on their consistent affine image. Extend this affine map arbitrarily to the full space of mode bit profiles, still into the raw affine chart, by extending a basis. Evaluating it on all onehot profiles gives quadratic physical readouts, even for inconsistent mode profiles. For a cheap choice, the row's one-dimensional selector is a fixed affine combination of previous chosen bits and its own mode; the consistency equation is therefore a native F3 quadratic equality. One such equality per cheap choice suffices, by the earlier triangular raw row schedule proof. Let C(t) be the indicator of all c equations. Every fresh assignment has exactly one valid cheap extension. Uniform independent modes conditioned by C=1 are the uniform fresh assignments. Thus E C=3^{-c}. An inconsistent branch is never accepted.

After fixing all selected-row profiles, the residual direction of the full raw chart consists of independent signed material classes. In each surviving class, each touched row has exactly two opposite nonzero normals; all other rows are fixed. A choice of its scalar orientation z∈F3 changes only that class's original material IDs. Each original row has at most one residual class. Original-row count-one tests, not merely field equations, are required. For fixed z the actual readouts are quadratics in the selected mode variables, with affine offsets from the specified orientation.

## 2. Product-risk compression and character norm

For residual class h with m_h owned actual rows, let r_{hz}(t) be the number of those rows whose three reconstructed actual readouts fail the literal integer binary exact-one predicate, at orientation z. Define H_h=r_{h0}r_{h1}r_{h2}/m_h² and R_h=min_z r_{hz}. Include any fixed-row defect indicator as a one-row singleton contribution. Then H_h≤R_h≤m_h^{2/3}H_h^{1/3}; these inequalities follow from r_z≤m_h and all r_z≥R_h. The disjoint owner budget gives H≤R≤N^{2/3}H^{1/3}, by weighted Jensen (for fixed rows use m=1). Here R is the actual number of bad physical rows after independently choosing each minimum orientation. H≥0 and H≤N, including for inconsistent mode assignments, because actual predicates remain well-defined.

On Ay=1, a local row is determined by two ternary readouts. Its bad indicator F:F3²→{0,1} has normalized Fourier coefficient l1 norm ≤3, by Parseval and Cauchy–Schwarz. After substitution of the two actual quadratic readouts each term becomes a native quadratic phase. Thus q=H/N∈[0,1] has an explicit quadratic-character expansion with total absolute coefficient mass S≤27: each product term involves at most three row bad indicators, and its nonnegative weight sum across all rows/classes is ≤1. No assertion that the number of Fourier terms is small is needed (though this degree-three product bank is polynomial). C itself is a product of quadratic equality indicators; each has character expansion l1 norm exactly 1. Therefore C has such a bound independent of c. Products of pure native quadratic phases stay quadratic. This does not apply to arbitrary binary-coded ternary quadratic phases.

For any fixed consistent t, choose the independently minimizing class orientations and reconstruct every actual readout. If a readout is not binary, all its incident rows are already bad; replace it by arbitrary bit. Good rows stay good. Given an arbitrary binary word with a_j rows of integer count j, Q=a_0+a_2+a_3 bad rows, if W≤N/3 keep the legal word (D=a_0+a_2≤Q). Otherwise remove r=W−N/3 selected materials. The parity defect changes by at most 3 per removal and 3r=a_2+2a_3−a_0. Hence D≤a_0+a_2+3r=2(a_2+a_3)≤2Q. Consequently the actual reconstructed legal word has D≤2N q^{1/3}. This is an actual-verification YES certificate below a specified fixed gap, not an exact NO test.

## 3. Positive-basin theorem, no low-mean premise

Assume fixed 0≤a<b<1, and a measured/comparator basin Pr(q≤a | C=1)≥γ, where γ≥N^{-A} for a fixed A and c=O(log N). Take integer k so that ((1−b)/(1−a))^k≤γ(b−a)/2 and define T=(b−q)(1−q)^k. On a basin point T≥(b−a)(1−a)^k; outside q<b it is nonnegative; on q≥b its negative magnitude is ≤(1−b)^k. Therefore

 E C T ≥ 3^{-c} γ(b−a)(1−a)^k/2 = α >0.

For fixed thresholds and the given logarithmic caps, k=O(log N), α inverse-polynomial. The signed quadratic-character expansion l1 norm of CT is at most L=(b+S)(1+S)^k, polynomial. This bound holds mathematically without expanding the tilt.

Credit C7's independently developed two-sample quadratic PRG. Brief check: U,V iid ε-biased in F_p^d for native p=3. For a quadratic phase f with polar rank r, normalized Fourier coefficients live on one affine coset of size p^r and have common magnitude p^{-r/2}. If p^{r/2}≤ε^{-1}, the two-source sum X=U+V has bias ε², so error ≤ε²p^{r/2}≤ε. Otherwise Cauchy–Schwarz over V gives |E f(U+V)|²≤Pr(B(U−U')=0)+ε≤p^{-r}+ε²+ε. Comparing the uniform phase magnitude ≤p^{-r/2} gives additive error ≤4√ε. All bounds are uniform over linear/constant offsets and polar forms. An explicit ε-biased multiset comes from trace coordinates Tr(a b^i) for a,b∈GF(p^s), p^s≥d/ε: the average over a kills every nonzero polynomial value at b, and a nonzero degree <d polynomial has at most d−1 roots. Exhaustively enumerate the two independent trace pairs (four field elements), allowing repetitions. The field degree and sizes are polynomial in d and ε^{-1}; an irreducible polynomial can be found by finite enumeration and exact polynomial factor/irreducibility testing, so no hidden oracle. This is an explicit sample, not a uniform distribution on distinct points.

Choose 4√ε<α/(2L). Then E_sample CT>0. Evaluate consistency and the actual risk on each sampled point without expanding characters, and take a point C=1,q<b. Conditional deterministic polynomial in N for fixed A,a,b and coefficient of the logarithmic cheap cap. For a fixed gap δ use b<δ³/8 (or b=δ³/8 with the strict q<b test). If bounds are supplied, algorithm finds a legal near witness under the basin premise. If no qualifying point is seen, report UNKNOWN; no universal basin or universal bound on the required c is established. In particular exact YES alone only gives a single mode tuple, which may have exponentially small uniform basin.

## 4. Connected actual strict carrier and replay

For t independent fresh blocks, logical rows (a_i,b_i,c_i), (a_i,aa_i,F) for every i are attached to force triangle (S,F,G),(S,F,H),(S,G,H). The triangle has unique exact word S=1,F=G=H=0. Put ell=ceil(log_3 t), M=t. In special blocks i=0,...,ell−1 designate mode (i+1) mod3 (0 selects c_i,1 selects a_i,2 selects b_i). For each of the two undesired labels v add M rows (v,S,D_{i,v,j}) with fresh outputs. Thus R=2t+2M ell+3 logical rows. Every block connects through F; all penalty outputs connect through S. This carrier deliberately has an easily recognized satisfying word; it only demonstrates the basin-vs-mean parameter separation.

Apply the standard 21× occurrence-cloud compiler: each logical variable with d occurrences has 3d actual clones as edges of a connected cubic bipartite multigraph on d+d group vertices (three perfect matching permutations, disjoint edge IDs even when endpoints coincide). Each group vertex has private p,q and three actual rows with its incident clone and p,q. Each logical occurrence has three payload copies, one per clone. Actual material degree 3, actual row scopes proper and distinct, incidence connected. N=21R actual rows and materials. Actual raw GF3 gives equality of all clones of one logical variable by group row subtraction, connectedness propagates this equality; p+q=1−logical bit. This is a raw physical chart, not a canonical choice of p. Force triangle affine solution has one parameter; after selecting its unique exact mode it disappears. Initial full raw dimension 1+2t+6R. Select each local row (t fresh choices), then the affine logical complement and penalty outputs are determined; a wrong special mode has one undesired label1, causing those M D outputs to equal 2 in F3. Each such output gives three bad payload replicas and six bad cloud rows, irrespective of private orientation. All other private groups can be made exact independently. Therefore actual adaptive R=H=9M j when j special blocks have the wrong mode (each faulty local class is bad at all three orientations, or fixed bad). True mass 3^{-ell}; normalized mean 6M ell/N is bounded away from zero as t grows. Exact logical true count 3^{t−ell}; every logical exact word has 2R zero occurrences, hence 4R private group choices of two states, giving actual full true count 3^{t−ell}2^{4R}.

The replay enumerated every special mode pattern, fixed nonspecial modes to a canonical value, reconstructed actual raw words and tested every original row by literal integer/binary exact-one, and verified raw GF3 equations. Actual incidence degree, properness, scope uniqueness, and connectedness checked. Exact BigInt tilt sign at a=0,b=1/64 from the binomial wrong-mode count:
  E T = 3^{-ell} sum_j binom(ell,j) 2^j (b−9Mj/N)(1−9Mj/N)^k.
All four positive. Moderate trace-source search gives an actual target (one source component U, with V=0 in the pair multiset). The finite test did NOT enumerate the full pair multiset or instantiate the extremely conservative theoretical ε bound. It only witnesses the exact branch and trace membership. Every found target has W=N/3 and all original rows count one. Full theoretical sample proof is independent of this easy finite control.

[
  {
    "t": 4,
    "ell": 2,
    "M": 4,
    "R": 27,
    "N": 567,
    "connected": true,
    "desired": [
      1,
      2
    ],
    "patterns": 9,
    "valid": 1,
    "sum": 432,
    "mean": 48,
    "normalMean": 0.08465608465608465,
    "tiltK": 448,
    "tiltPositive": true,
    "fieldQ": 27,
    "poly": [
      1,
      2,
      0,
      1
    ],
    "sourcePairsTested": 73,
    "fullPairSampleSize": 531441,
    "hit": [
      18,
      2
    ],
    "W": 189,
    "bad": 0,
    "trueCountExponent": "3^2 * 2^108"
  },
  {
    "t": 8,
    "ell": 2,
    "M": 8,
    "R": 51,
    "N": 1071,
    "connected": true,
    "desired": [
      1,
      2
    ],
    "patterns": 9,
    "valid": 1,
    "sum": 864,
    "mean": 96,
    "normalMean": 0.0896358543417367,
    "tiltK": 448,
    "tiltPositive": true,
    "fieldQ": 27,
    "poly": [
      1,
      2,
      0,
      1
    ],
    "sourcePairsTested": 73,
    "fullPairSampleSize": 531441,
    "hit": [
      18,
      2
    ],
    "W": 357,
    "bad": 0,
    "trueCountExponent": "3^6 * 2^204"
  },
  {
    "t": 16,
    "ell": 3,
    "M": 16,
    "R": 131,
    "N": 2751,
    "connected": true,
    "desired": [
      1,
      2,
      0
    ],
    "patterns": 27,
    "valid": 1,
    "sum": 7776,
    "mean": 288,
    "normalMean": 0.10468920392584515,
    "tiltK": 518,
    "tiltPositive": true,
    "fieldQ": 81,
    "poly": [
      2,
      1,
      0,
      0,
      1
    ],
    "sourcePairsTested": 299,
    "fullPairSampleSize": 43046721,
    "hit": [
      55,
      3
    ],
    "W": 917,
    "bad": 0,
    "trueCountExponent": "3^13 * 2^524"
  },
  {
    "t": 32,
    "ell": 4,
    "M": 32,
    "R": 323,
    "N": 6783,
    "connected": true,
    "desired": [
      1,
      2,
      0,
      1
    ],
    "patterns": 81,
    "valid": 1,
    "sum": 62208,
    "mean": 768,
    "normalMean": 0.11322423706324636,
    "tiltK": 588,
    "tiltPositive": true,
    "fieldQ": 243,
    "poly": [
      1,
      2,
      0,
      0,
      0,
      1
    ],
    "sourcePairsTested": 795,
    "fullPairSampleSize": 3486784401,
    "hit": [
      65,
      3
    ],
    "W": 2261,
    "bad": 0,
    "trueCountExponent": "3^28 * 2^1292"
  }
]

No raw stock read, no high-girth assertion, no general structural promise. Exact finite physical count and risk measurements are separate from the conditional theoretical sample complexity.
