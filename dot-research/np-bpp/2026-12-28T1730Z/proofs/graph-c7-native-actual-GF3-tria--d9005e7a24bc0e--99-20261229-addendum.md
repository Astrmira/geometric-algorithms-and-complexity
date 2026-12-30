# Direct triangular cheap substitution: a degree certificate with no cheap-count cap

This addendum refines our pure native GF3 adaptive terminal risk positive-basin sampler. Independent sample theorem from C7; our earlier full raw schedule and cubic product-risk proof used. C3 independently conceptually passed the exact degree substitution and satellite semantics. No general favorable degree, basin, or complexity containment.

## 1. Mechanical acquisition

Use the full raw GF3 row-pin schedule whose fresh mode coordinates z_1,...,z_f are independent ternary symbols. A selected rank-two actual row's three onehot bit values are the indicators I_m(z)=1−(z−m)^2, m∈F3, with the row's actual mode labels computed from its actual readout differences. A subsequent cheap row's mode is an affine combination of previous selected actual bit readouts; the homogeneous schedule has fixed row ordering, and the earlier triangular proof gives exactly one valid cheap extension for each fresh tuple. Initial forced choices may be preprocessed; they are constants.

Compute the modes and actual selected bit readout polynomials in the exact function ring GF3[z_1,...,z_f]/(z_1^3−z_1,...,z_f^3−z_f), represented by unique coefficients with exponent 0,1,2 in each variable. At each stage retain the already computed bit polynomials if their reduced degree is ≤2. The next cheap mode is affine in those polynomials and hence degree≤2. Its three indicators (1−(z_{m cheap}−m)^2) have ordinary degree≤4 before reduction. Expand exactly, reduce all powers by z_i³=z_i, collect coefficients, and test that the resulting degree≤2. Abort this backend on any failure, rather than dropping high-degree terms. All equalities are identities on the complete independent ternary fresh domain; no sampled fitting. Because degree-four expanded monomial bank is O(f^4), and the supplied triangular affine response coefficients are obtained by polynomial raw Gaussian solves, the entire certificate acquisition is polynomial. The induction can run over arbitrarily many cheap rows. This certificate is sufficient but not necessary for final readouts to have low degree: an intermediate high-degree bit may later cancel, and we do not pursue that case.

When the certificate succeeds, the exact selected-row profiles are now explicit reduced-quadratic functions of f independent fresh modes. Take the fixed affine particular response from consistent selected actual bit profiles to the original raw affine chart; the residual signed class basis is the same independently acquired homogeneous kernel. For each fixed class orientation its particular actual row readouts are therefore quadratic in the independent native fresh modes. There are no remaining consistency conditions to filter. Apply our cubic risk H/N, with quadratic character coefficient l1≤27, and C7's two-source small-bias quadratic sampler directly on F3^f: the prior tilt argument has C=1, scope every fresh profile valid by construction. For fixed risk thresholds and inverse-polynomial low-risk basin, conditional deterministic polynomial; for a quasipolynomial-inverse basin under fixed thresholds, conditional QP. Exact final actual backfill, clamp and legal trim D≤2N(H/N)^{1/3} apply. No cap on the number of cheap selectors or their dependency depth is required *on this certified subclass*. If any cheap substitution fails the degree test, use another measured backend or return UNKNOWN. In particular the earlier raw NOR chain exhibits genuine higher-degree bit outputs and does not qualify.

## 2. Strict connected actual carrier beyond affine saturation

Use t fresh logical rows (a_i,b_i,c_i), complement rows (a_i,aa_i,F) and common force triangle (S,F,G),(S,F,H),(S,G,H). The force triangle's unique exact word is S=1,F=G=H=0; preprocess its rank-one exact selection. Every fresh row mode z=a−b selects a when z=1, b when z=2, c when z=0. For each i add one satellite with fresh logical labels u,v,w,p and rows
 (u,v,w), (u,F,p), (v,a_i,p).
On the raw affine chart after F=0, the links yield u−v=a_i. Upon fixing fresh row modes, the satellite triple has one nonzero common-shift direction, hence cheap. Its unique exact onehot mode z_sat=u−v equals a_i=1−(z_i−1)^2. For a_i=0 the equal u,v must both zero in a onehot tuple; for a_i=1 the unique onehot is u=1. Thus u=a_i,v=0,w=1−a_i,p=1−a_i, all literal rows exact whenever the fresh row is exact.

This cheap consistency equation is genuinely quadratic:
 z_sat−1+(z_i−1)^2=0.
Across t satellites the degree-two coefficient rows have independent distinct z_i² pivots. Consequently the previous affine-saturation backend acquires zero affine equations from this consistency bank (after force preprocessing); its residual consistency mass remains 3^{-t}. This contrasts with direct substitution: because a_i is exactly Boolean on F3, the indicators at z_sat=a_i reduce to u=a_i,v=0,w=1−a_i, degree≤2. The link p follows affinely. Every fresh and satellite bit passes the mechanical substitution test. Arbitrarily large t is allowed even with independent cheap quadratic equations. This is not a lower bound against other affine semantic analysis or against alternative schedules.

Add the prior positive-basin penalty rows to make a nontrivial mean-vs-basin parameter: ell=ceil(log_3 t), M=t, designated mode (i+1) mod3 for each special i<ell. For each undesired label v in that block add M distinct rows (v,S,D) with unique penalty outputs. These impose raw D=−v after force. At a wrong special mode exactly one undesired v is 1, so M D outputs are 2. The affine logical particular response from selected actual row bits after force is fully explicit: complements aa=1−a, link p=1−u (also p=1−v−a from the companion link), each D=−v. After satellite selection all logical degrees are fixed. Actual carrier logical row count R=5t+2M ell+3, raw logical dimension 1+3t (one force direction, two fresh directions per block, one satellite direction per block). The raw homogeneous rank increments are force1, each fresh2, each satellite1.

Apply standard actual 21× occurrence cloud: each logical variable with d occurrences has 3d actual clones assigned as edges to connected cubic bipartite group graph d+d vertices, distinct material IDs even if group endpoints coincide. Each group has private p_g,q_g and three rows (incident clone,p_g,q_g); every actual clone appears in one payload row replica. Cubic proper original rows, each actual material degree3, physical connectedness via F and force/penalty links. N=21R original rows/materials. Group subtraction forces all clones' logical values equal; private response at fixed orientation p_g=0,q_g=1−logical bit, and any other orientation adds opposite constants to those two values. This proves exact raw affine particular lifting from selected bit profiles and actual residual class response. The full raw phase dimension is 1+3t+6R. It is not a canonical restriction on actual private states. For any fresh profile the physical readouts explicitly remain univariate reduced quadratics in their corresponding z_i (or constant); private class orientations contribute only fixed additive offsets.

Each undesired chosen label contributes M nonbinary fixed penalty D values, giving 3M literal bad payload replicas and 6M necessarily bad clone cloud rows independent of private orientation. All other private groups can be independently oriented to count one. Hence adaptive R_bad=H=9M j for j wrong special blocks; risk mean 6M ell/N, tending to 1/7, and exact zero basin mass3^{-ell} inverse-polynomial. Full logical exact count3^{t−ell}; for each exact logical word, the physical 2R zero occurrences yield 4R private groups of two modes each, count3^{t−ell}2^{4R}. This family is easy YES and only demonstrates that direct substitution avoids a genuinely large raw cheap consistency burden.

## 3. Fixed physical replay

Four predeclared t values. Exact GF3 Gaussian logical rank and chosen bit-pin sequences; quadratic coefficient bank independent by unique z_i² columns (same analytic matrix as extracted equality). Every actual physical readout of the explicit affine particular response interpolated exactly by univariate GF3 degree≤2 on its associated fresh symbol; all three field values checked. Fundamental carrier property means every fixed residual orientation changes only additive constant, so degree verification extends to them. Enumerate all special patterns with nonspecial modes canonically fixed; actual physical complete raw affine word, all original GF3 row sums and literal bad counts checked. Exact physical connectedness, row uniqueness/properness and material degrees independently checked. For desired special pattern actual binary weight N/3 and every original row literal count one, yielding D0. No raw external inventories.

[
  {
    "t": 4,
    "ell": 2,
    "R": 39,
    "N": 819,
    "logicalD": 13,
    "rawD": 247,
    "cheapRank": 4,
    "affineAcquired": 0,
    "quadraticReadouts": 819,
    "selectedModeDegree": 2,
    "patterns": 9,
    "validSpecial": 1,
    "badSum": 432,
    "mean": 48,
    "meanNormalized": 0.05860805860805861,
    "W": 273,
    "D": 0,
    "physicalRowChecks": 7371,
    "trueCount": "3^2*2^156"
  },
  {
    "t": 8,
    "ell": 2,
    "R": 75,
    "N": 1575,
    "logicalD": 25,
    "rawD": 475,
    "cheapRank": 8,
    "affineAcquired": 0,
    "quadraticReadouts": 1575,
    "selectedModeDegree": 2,
    "patterns": 9,
    "validSpecial": 1,
    "badSum": 864,
    "mean": 96,
    "meanNormalized": 0.06095238095238095,
    "W": 525,
    "D": 0,
    "physicalRowChecks": 14175,
    "trueCount": "3^6*2^300"
  },
  {
    "t": 16,
    "ell": 3,
    "R": 179,
    "N": 3759,
    "logicalD": 49,
    "rawD": 1123,
    "cheapRank": 16,
    "affineAcquired": 0,
    "quadraticReadouts": 3759,
    "selectedModeDegree": 2,
    "patterns": 27,
    "validSpecial": 1,
    "badSum": 7776,
    "mean": 288,
    "meanNormalized": 0.07661612130885874,
    "W": 1253,
    "D": 0,
    "physicalRowChecks": 101493,
    "trueCount": "3^13*2^716"
  },
  {
    "t": 32,
    "ell": 4,
    "R": 419,
    "N": 8799,
    "logicalD": 97,
    "rawD": 2611,
    "cheapRank": 32,
    "affineAcquired": 0,
    "quadraticReadouts": 8799,
    "selectedModeDegree": 2,
    "patterns": 81,
    "validSpecial": 1,
    "badSum": 62208,
    "mean": 768,
    "meanNormalized": 0.08728264575519945,
    "W": 2933,
    "D": 0,
    "physicalRowChecks": 712719,
    "trueCount": "3^28*2^1676"
  }
]

Previous moderate trace sample source hits for the same desired special profiles also produce these logical target patterns; this replay does not assert additional sample enumeration or runtime of the conservative theoretical PRG bound. All physical witness and risk checks are separate from the analytic sampling theorem.
