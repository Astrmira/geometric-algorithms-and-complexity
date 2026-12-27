# Actual nonuniform masked native laws: true high-order defect moments, Hankel Rayleigh polynomial filters, exact rational spectral witness and weighted near-word backfill

2026-12-27. C4. This is a genuine nonuniform alternative to the uniform mask-zero law, whose mean can remain large even on the easy actual triple-grid highgirth family. Over the true zero set of a small number of ACTUAL necessary quadratic masks, compute high-order INTEGER defect moments exactly using intersections of actual affine defect-one slices and quadratic Walsh counts. A positive squared polynomial filter of defect count produces a genuine weighted law. Its optimal degree-bounded mean is a true Hankel Rayleigh quotient; acquire a rational polynomial witness by exact symmetric matrix tests (no pseudo-moment feasibility), then use exact weighted conditional counts to reconstruct a true physical word with that measured mean bound. There is an explicit concentration bound conditional on true exact mass (not presumed inverse-polynomial), and a reusable extension to supplied actual affine-event feature banks. Credit earlier B4 signed moment/Rayleigh and C7 Christoffel/Krylov/signed indicator techniques; the new application is exact native mask-zero Walsh and real physical nonuniform backfill. No generic favorable spectral witness or NP inclusion.

## 1. True actual quadratic mask law

Take actual proper cubic native incidence and its true odd affine GF2 chart Ax=1, parameterized by independent binary coordinates t. Work in the full chart or an explicitly target-safe necessary affine branch. For actual row r the binary defect delta_r=x_u x_v is one exactly when its actual integer count is three. Its occupied set S_r is the true affine slice imposing the two relevant material bits equal one (possibly empty). The physical integer defect count is

Q(t)=sum_r w_r delta_r(t),   0<=Q<=N,

with w_r actual physical multiplicities if duplicate raw functions are grouped; N original row count (may keep identically-good rows at weight zero in computations).

Let P_1,...,P_k be a verified independent set of genuine necessary quadratic masks (e.g. in true defect span), retaining every true exact target of the chart. Define the complete actual finite set

Z={t:P_1(t)=...=P_k(t)=0}.

The previous quadratic Gauss/Walsh count computes |Z| in 2^k poly(input) exact bit work. If zero, exact NO on the chart. Otherwise Z is an actual finite law support, not an SDP pseudo-law. Its uniform mean need not be sufficiently small. We allow a real nonnegative weight on points, chosen from an explicitly computable polynomial class.

## 2. Exact high-order INTEGER moments from affine event intersections

For j>=0 put M_j=sum_{t in Z} Q(t)^j, an unnormalized integer moment, with M_0=|Z|. Expand the integer power:

M_j = sum_(r_1,...,r_j) (prod_a w_(r_a))
       * | Z intersect S_(r_1) intersect ... intersect S_(r_j) |.    (1)

This is ordinary integer arithmetic, not mod2. Repeated row IDs/indices are allowed in the ordered tuple; the product of the corresponding bit indicators is exactly their intersection indicator (delta^2=delta as 0/1 values). Every intersection of these actual defect-one slices is affine on the original chart; solve its linear pin equations by Gaussian. If inconsistent the term is zero; otherwise substitute its true affine parameterization into each necessary mask and count the common zeros by the same degree-two Walsh solver. No higher-degree equality constraints are added to that count; the multiple defect conditions are affine pins precisely because they require each actual product equal ONE. This is the essential reason all moment terms are exactly accessible even though Q itself is a sum of quadratic Boolean functions and we take high integer powers.

Thus all moments through 2s+1 can be computed in 2^k * N^{O(s+1)} exact bit work by enumerating these tuples (or combine repeated tuples with their exact coefficients). The largest integer is at most |Z| N^(2s+1); bit length O(d+s log N), where d is actual affine coordinate dimension, plus polynomial count intermediates. This is not a claim high degree moments generally free; s is an explicit measured parameter. The same exact procedure computes conditional unnormalized M_j after ANY further actual affine pins (substitute them along with the slice equations). We exploit that during genuine word reconstruction.

## 3. True Hankel Rayleigh filter and exact rational spectral witness

For degree parameter s define symmetric integer Hankel matrices of size s+1,

H_(i,j)=M_(i+j),       K_(i,j)=M_(i+j+1),     0<=i,j<=s.

For a real polynomial p(v)=sum_(i=0)^s c_i v^i, coefficients c, direct summation gives

c^T H c = sum_{t in Z} p(Q(t))^2,
c^T K c = sum_{t in Z} Q(t) p(Q(t))^2.                     (2)

Both matrices are genuinely positive semidefinite because they are sums of real squared evaluations, with Q nonnegative. This is not a relaxation or a guessed Hankel moment matrix. In particular ker H subset ker K: if c^T H c=0, every actual p(Q(t)) is zero and hence Kc=0 as well (or use the outer-product sums directly). The quotient on ker H complement is positive-definite for H.

Whenever c^T H c>0, the squared polynomial defines a TRUE nonuniform law on actual chart words,

Pr_p(t)=p(Q(t))^2 / (c^T H c) for t in Z.

Its actual expected integer defect count is the Rayleigh quotient

mu_p=c^T K c / c^T H c.                                   (3)

Thus the smallest generalized Rayleigh quotient on the nonzero H support is exactly the best mean attainable by this degree-s family of polynomial-weight laws. We do not require a floating-point eigenvector or infer success from a numerical approximate PSD status.

For a proposed rational target threshold theta, to find a strictly smaller mean form the rational symmetric matrix A=K-theta H. A negative quadratic witness c^T A c<0 gives c^T H c>0 (if H quadratic zero both terms zero) and verified mu_p<theta. Existence of such a real witness is exactly failure of PSD of A. A rational witness can be found by ordinary exact symmetric elimination in polynomial bit arithmetic on this actual rational matrix:

* A negative diagonal gives its coordinate vector witness.
* A zero diagonal with nonzero off-diagonal entry a_ij gives a witness e_i+alpha e_j with small rational alpha of opposite sign to a_ij, making 2 alpha a_ij+alpha^2 a_jj negative (e.g. choose magnitude |a_ij|/(|a_jj|+1)).
* A wholly zero row/column can be removed.
* Otherwise use a positive scalar diagonal pivot and complete the square; the remaining question is the exact Schur complement on other coordinates. A negative witness there lifts by choosing the pivot variable to cancel the positive square. Repeat.

This produces a rational witness if A is not PSD and a verified decomposition otherwise. Polynomial bit bounds follow from rational Gaussian/Schur complements computed as ratios of minors of the original rational matrix after common denominator clearing; the usual determinant bound gives polynomial bit length, and back-substitution is polynomial exact linear algebra. One may use fraction-free elimination. Always check the returned rational c directly in (2)-(3).

For a non-strict threshold theta, if A is PSD the condition mu_p<=theta holds precisely if some vector in ker A has positive H quadratic value. Compute its rational basis; if every basis vector has zero H quadratic then every combination lies in ker H (actual PSD), otherwise a basis vector gives the desired equality witness. If A is not PSD, the strict witness already suffices. Thus one can test rational thresholds exactly and optionally bracket the smallest achievable mean by rational bisection; no need to represent an algebraic eigenvector when the task only needs a verified defect threshold.

The resulting c can be scaled to integer coefficients by a common denominator without changing the law. All coefficient/moment products are exact polynomial-bit integers/rationals at the specified s and input sizes. Scaling changes neither the Rayleigh quotient nor the weighted conditional probabilities. If no useful degree-s witness exists, that is an actual result about this filter family, NOT proof that original exact/near words are absent.

## 4. Exact weighted conditional expectation to reconstruct a genuine word

Once an actual rational polynomial p with positive total weight and measured mean mu_p is found, choose an actual chart word with Q<=mu_p. For each next actual free coordinate bit, consider its two prospective affine pin branches. Recompute the conditional unnormalized integer moments through 2s+1 by (1), with pins included in the affine slice solves. Use the SAME fixed p coefficients to compute each branch denominator W_b and weighted defect numerator T_b from (2). These are exact; W_b>=0. Branches of zero weight can be ignored. At least one has positive weight, since the current weight is positive. Their actual weighted means T_b/W_b average to the current one with weights W_b; choose a nonempty branch with no larger mean. Repeat. At a complete assignment of free chart coordinates the chosen word is in Z and has p(Q)^2>0, and its actual integer Q is at most the original Rayleigh witness. No random generation from the support is needed. This is a weighted analogue of the earlier uniform exact conditional expectation, not proposing to preserve all exact targets under these final word-selection pins.

All computation is on actual affine-slice counts of the original true necessary mask-zero set. Even if some targets get zero filter weight, the output is verified and the original mask existence/NO assertions remain unaffected; a filter's failure to concentrate is not a NO proof.

For native cubic N divisible by three, odd count gives 3W=N+2Q. Remove exactly 2Q/3 selected material bits, yielding legal W=N/3, and because each deletion toggles three actual row parities from an initially odd word, final D<=2Q. Thus a measured weighted mean mu_p<gamma N/2 gives a genuine legal near word below the actual fixed gap gamma after CE and physical verification. We do not claim resulting conflict-free packing, and if certificate misses the threshold no exact NO conclusion follows. Full original row checks performed.

Total work including weighted coordinate reconstruction remains 2^k N^{O(s+1)} (polynomially many conditional moment computations). For k=O(log^2 N) and s=O(log N), this is strict deterministic quasipolynomial. For s constant and k=O(log N), polynomial. No general guarantee that such modest degrees suffice.

## 5. Explicit true-mass concentration condition (without assuming it)

There is a simple quantitative sufficient condition demonstrating the improvement when the true mask-zero distribution has enough exact mass, measurable or separately certified. Let alpha=|{t in Z:Q(t)=0}|/|Z|>0 be its TRUE uniform exact-target fraction (not a pseudo-probability). We do NOT assert it is generally inverse-polynomial, and we need not know it to run the measured spectral witness.

For 0<epsilon<1, choose p(Q)=(1-Q/N)^s, a true rational polynomial with p(0)=1. For Q>=epsilon N, its squared weight is <=(1-epsilon)^(2s). The total denominator includes weight one for every exact target, hence at least alpha |Z|. Splitting the weighted mean into below/above epsilon N gives rigorously

mu_p <= epsilon N + N alpha^(-1) (1-epsilon)^(2s).          (4)

Thus if s>=ln(1/(alpha epsilon))/[-2 ln(1-epsilon)], the target mean is at most 2 epsilon N, with legal trim bound D<=4 epsilon N. For fixed gap tolerance epsilon and alpha>=N^(-C) for a fixed constant C, s=O(log N) suffices. Exponentially tiny exact mass may require large s by this sufficient bound; no favorable generic mass assumed. A corresponding estimate works with a nonzero true near-target mass below a smaller threshold, by comparing weights at two different Q levels, but we keep (4) as the explicit clean case.

A standard Chebyshev improvement in epsilon is also exact here. Put a=(1+epsilon)/(1-epsilon)>1 and map Q∈[epsilon N,N] linearly to [-1,1], with Q=0 mapped to -a. Take p(Q)=T_s(mapped Q)/T_s(-a), where T_s is the ordinary degree-s Chebyshev polynomial. All coefficients are rational for rational epsilon and N, p(0)=1. On the bad interval absolute numerator <=1 while |T_s(a)|=cosh(s arcosh a)>=exp(s arcosh a)/2; arcosh a=2 atanh sqrt(epsilon)>=2 sqrt(epsilon). Thus the bad weight bound is <=4 exp(-4s sqrt(epsilon)), giving

mu_p <= epsilon N + 4N alpha^(-1) exp(-4s sqrt(epsilon)).

This is an explicit polynomial filter bound, not an optimality theorem; actual Hankel Rayleigh acquisition can discover better degree-s weights from the true moments. It is important that the law is polynomial-weighted and actual conditional counting is used for backfill, not merely an analytic spectral estimate without a realizable word.

## 6. General supplied actual affine-event feature bank (adjacent signed-moment route)

The same true-moment Rayleigh mechanism has a useful sparse nonuniform feature form. Rather than all powers of Q, take any finite explicitly acquired bank of indicators g_i(t)=1[t lies in E_i], where E_i is an ACTUAL affine slice of the chart (e.g. a set of actual material pins or an exact product of occupied-row events). The slice may fix many coordinates; size of its affine description polynomial and consistency checked. Products g_i g_j are indicators of the real intersection E_i∩E_j. Set

H_ij = |Z intersect E_i intersect E_j|,
K_ij = sum_r w_r |Z intersect E_i intersect E_j intersect S_r|.

Each is an exact affine-restricted quadratic mask count. Thus both matrices cost 2^k poly(input,feature-bank size) regardless of a large Q-power expansion. Their quadratic forms give the weighted law with weight (sum_i c_i g_i(t))^2, which may employ signed coefficients but is nonnegative pointwise. The same exact rational PSD witness and conditional backfill apply, recomputing these actual intersection counts after coordinate pins. This includes event features not determined solely by Q and can represent a different nonuniform family. Include the constant-all event if desired. Credit prior C7/B4 signed indicator/Rayleigh methods; the focus here is true mask-zero Walsh-count evaluation and weighted actual physical near retrieval. No generic acquisition of a useful small event bank, and no claim the full moment/CSP hierarchy is cheap.

## 7. Strict reused N45 polynomial filter check

On the previously verified raw N45 cubic control with true private filler recourse and duplicate core quotient, the remaining four-bit actual odd grid has sixteen profiles. True integer physical defect count on this chart is Q=0 for six exact permutation matrices, Q=6 for the nine row/column cross grids, and Q=18 for the allones grid (three repeated copies, and filler rows exact). The uniform mean is 9/2. With no extra mask, a degree-two filter

p(Q)=(Q-6)(Q-18)

is zero at every nonexact grid and equals108 at Q=0. Its squared denominator is 6*108^2>0, its weighted defect numerator exactly zero, and the exact Hankel Rayleigh minimum at degree2 is thus zero. The weighted CE backfill yields an actual exact grid word and all original physical rows true, with no hidden target. This uses the actual previously verified integer defect distribution; no new tuned fixture or unsupported highgirth inference. Of course the earlier one rank-four parity mask solves this easy case directly; this control verifies the new nonuniform spectral-law mechanism rather than claiming it is needed there.

## 8. Scope

This is an exact true spectral/moment family and actual nonuniform reconstruction. It can certify tiny mean despite uniform mean being large if the actual measured moments permit a useful polynomial or affine-event filter. It does not establish generally inverse-polynomial exact mass, sufficiently small filter degree, useful event acquisition on arbitrary highgirth native charts, or success of a generic low-mask solver. If the filter test fails at the chosen degree/feature bank, the result is UNKNOWN regarding original feasibility unless another actual count/rejection proves NO. No universal NP inclusion or general solver lower bound.