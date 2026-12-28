# Approximate marked material net + actual signed-XOR/unary SDP: constructive native near backend without quotient

2026-12-28 NAV. Credit previous actual effective spectral rank rational net, marked-group variance and exact-two Gaussian SDP precision proofs. New: arbitrary actual disjoint marked material groups with measured row coverage, approximate within-group coherence and low effective average rank suffice for direct randomized near promise solver. No equitable/mean-balance quotient or companion coloring required. Guess mark bits by spectral net, actual remaining rows reduce to signed binary XOR/unary graph; near-optimal SDP rounding gives actual legal physical word. Conditional measured certificates only, not generic low rank/variance/coverage or NP inclusion. No new raw.

## 1. Actual marked group geometry and finite guesses

Actual proper square cubic A on N, let K=ker_R A (exact rational). Choose any actual disjoint nonempty material groups C to MARK (need not cover all materials). Let m_C sizes, P actual rows with NO marked material (paid once, can count directly). On K verify actual joint within-marked-group variance certificate

    ||T h||² <=sigma² ||h||²,

where T blockwise physical orthogonal mean-removal projector I-J/m_C on marked groups, zero outside. Exact rational PSD sigma² P_K - P_K T P_K >=0. Groups need not exactly coherent. Mean readout E h on marked groups, weighted W=diag(m_C), ||E||<=1 since E^T W E is orthogonal projection onto marked constant groups (zero outside). Verify rational subspace U in mean coordinates dim r, weighted tail ||(I-P_U) E h||<=rho ||h|| via exact PSD
rho² P_K-P_K E^T[W-WU0(U0^TWU0)^-1U0^TW] E P_K>=0,
as prior effective mean net. Mechanically acquired via same rational inertia/sign-polynomial/weighted pivot certificate, no generic small r.

For any hypothetical raw exact Boolean target x*, h=x*-1/3 has ||h||²=2N/9. Marked means p_C average bits, variance sum_C sum_{v∈C}(x*_v-p_C)^2=||T h||². Use prior constant-base rational orthogonal grid net in U: projected target in radius(2/3)sqrt(N), lattice step lengths eta sqrt(N/r)/2 to eta sqrt(N/r), dyadic comparisons, grid radius2sqrt(N); (C/eta)^r points by disjoint-box volume, nearest error <=eta sqrt(N)/2, exact polynomial per point. r0 only zero. Some grid mean candidate q_C=clip_[0,1](1/3+u_C) satisfies

    sum_C m_C (p_C-q_C)^2 <= (2rho²/9+eta²)N

by weighted orthogonal tail decomposition and clipping nonincrease. Round q to nearest bit b_C, fix every actual marked material in C to that bit. If b_C differs from x*_v then |x*_v-q_C|>=1/2. Thus actual total marked Hamming discrepancy H satisfies

    H <=4 sum_C sum_{v∈C}(x*_v-q_C)^2
      =4 (within-cell variance + weighted mean squared error)
      <= xi N,
    xi =4(2sigma²/9 +2rho²/9+eta²).

Cross term zero by definition of p_C. Good grid existence unknown target only comparison; enumerate full grids fixing mark guesses. No row averages/equitable partition or odd group sizes assumed. For exact coherent low EXACT marked readout rank, simpler prior direct rank basis bit enumeration + exact residual unary/pair solve exists; current interest approximate/effective low rank.

## 2. Exact residual clause bank from actual physical row owners

For each guessed grid:
- Drop P actual uncovered rows from clause objective, retain full final verification.
- Covered physical row has ≤2 unmarked material labels. Let fixed marked sum s, remaining label count k=0,1,2.
  * s>=2, or s=0 and k=0: impossible constant row (always count≠1 under marks), charge one constant bad owner.
  * s=1: require every remaining bit0; k unary clauses (if k0 already satisfied).
  * s=0,k=1: require remaining bit1 (one unary).
  * s=0,k=2: require two bits opposite (one XOR pair).
All actual labels distinct in any physical row. No further constraints. When residual clauses of nonconstant owner all hold, original physical row count1 exactly; every non-one nonconstant row violates at least one own clause. Row with two unmarked forced0 has two unary clauses, count each separately (hurt upper bound only by factor2). Number m of clauses<=2N. Denote constant bad row count C0, clause violation count V(x_free). For ANY reconstructed physical word:

    U_actual <= P + C0 + V.

Good mark guess comparator x* on all unmarked coords, differing H bits only marked. Actual degree3 implies ≤3H old exact rows changed count. Every constant bad owner among these (covered), C0<=3H. Clause violation comparator <=2 per non-one row, hence OPT_clause<=6H. No hidden x* supplied to graph solver. Parallel clauses/owners permitted, actual list exact.

## 3. Signed pair/unary SDP and exact rounding bound

Represent free bit x_j by sign z_j=(-1)^{x_j}. Add synthetic anchor sign +1 for unary clauses. Each XOR pair requires z_i z_j=-1; unary x_j=b requires z_j z_anchor=(-1)^b. More generally edge requirement sigma_e in {+1,-1}; graph includes anchor and free vertices, up to N+1. Parallel unary/pair edges count each actual clause once. If no free variables or clauses, pay constants directly.

SDP unit Gram X symmetric PSD, diag1; minimize

    F(X)= sum_e (1-sigma_e X_{ij})/2.

Any true sign assignment gives rank1 feasible Gram with objective exactly violated clause count, anchor orientation immaterial for products. Therefore optimum <=6H on good guess. Approximate rational feasible Gram with F<=OPT+gamma N for rational gamma>0 (small desired constant). Standard weak convex optimization exact PSD separation: elliptope bounded entries[-1,1], strictly positive I in affine diag1; mix optimum with I for strict margin and objective slack, exact rational inner/outer bit bounds as previous independently audited Gram precision proof. Can include further small exact rational mix with I to have eigenvalue>=alpha>0 (choose alpha small relative gamma, include shift in gamma N). Final actual rational PSD, diag1 and objective verified. No claimed exact irrational optimum. Algorithm runtime polynomial in N and desired fixed precisions.

Conceptual unit vector Gram factor v_i. Draw one standard Gaussian hyperplane g, set signs s_i=sign(v_i·g). For unary anchor, output z_j=s_j s_anchor, anchor +1. Pair products unchanged and anchor product correctly gets unary. For edge e, angle theta=arccos(sigma_e<v_i,v_j>) in [0,pi] yields violation probability theta/pi. SDP cost on edge c_e=sin²(theta/2). Concavity of sine above chord on[0,pi/2] gives theta/pi<=sqrt(c_e) (exact constant1). Cauchy-Schwarz:

    E V <= sqrt(m sum_e c_e) <= N sqrt(2(6xi+gamma))

for good guess and m<=2N.

### Finite polynomial sampling / verification details

Can use previously audited exact-two common Gaussian finite sampler; explicit conservative construction here. Dimension d'<=N+1. Rational positive definite Gram after mix with eigenvalue>=alpha permits approximate Cholesky factor vectors (unit exact norms conceptually, approximate vectors rational) to any inverse-poly precision in polynomial bits. E.g. interval Cholesky pivots >=sqrt(alpha) (Schur complement min eigenvalue >=alpha by minimizing full quadratic), row entries bounded1; O(d'^3) scalar recurrence with square-root/reciprocal Lipschitz bounds in alpha, so choose sufficiently many polynomial-log-precision bits accounting accumulated exponential amplification; rational interval bisection for positive square roots. Alternatively same prior verified rational Gram factorization. Need not assume exact irrational factors.

For desired total sign-law error zeta>0, choose rational R large polynomial in d'/zeta so d'/R²<=zeta/8. For ideal iid standard Gaussian vector g, probability any coordinate outside [-R,R] <=zeta/8 by Chebyshev. Use small dyadic mesh h_grid inverse polynomial with sqrt(d')h_grid <=zeta/(C d') and R h_grid <=zeta/(C d') for sufficiently large absolute C. Approximate each row factor vector to Euclidean error <=zeta/(C d' sqrt(d') (R+1)). On truncated cube, coordinate grid rounding plus factor discrepancy shifts each dot-product by <=2zeta/(C d'). Ideal unit-vector dot is standard normal, probability within this of zero <=4zeta/(C d'); union over at most d' dots <=zeta/8 for large C. Thus rounded-grid Gaussian plus approximate factor gives same all signs as ideal except tail + small-ball events.

For actual discrete grid sampler, on each bin of [-R,R] approximate unnormalized Gaussian mass by midpoint f(z)=exp(-z²/2) times bin width. |f'|<=1, total midpoint absolute error O(R h_grid). Approximate f at rational midpoint with rational interval/Taylor to absolute tolerance zeta/(C d' (R+1)); number bins poly, summed weight error O(zeta/(C d')). This is polynomial: argument x=z²/2 <=R²/2 poly, alternating Taylor partial sum of exp(-x) with remainder <=x^{J+1}/(J+1)! by Lagrange derivative bound, choose J=poly(R²,log(d'/zeta)) via factorial lower n!>=(n/e)^n. Clip tiny negative approximate masses to0 and normalize; truncated Gaussian integral bounded below by absolute constant for R>=1. Per-coordinate variation from true truncated bin law O(zeta/(C d')), product total variation <=zeta/8 by choice C. Exact discrete rational probability sampling via integer weights common denominator (polynomial bits) and uniform integer rejection; cap trials with fair-bit failure union as prior, on cap abort/UNKNOWN. Together actual sign law differs in total variation <=zeta from ideal (conservative slack), all operations polynomial for fixed gamma,zeta or inverse-poly. Ties choose deterministic sign. Thus actual expected violation count increases by at most m zeta<=2N zeta. All reconstructed actual row counts and W,D verified regardless sampled law. No false YES from rounding error.

## 4. Measured algorithm and fixedgap threshold

For each net candidate fix actual marks, form residual graph/constant owners, solve rational approximate SDP, sample rounded assignment (independent repeats). On good grid H<=xi N, C0<=3xi N and clause SDP bound above. Expected actual residual clauses <=N[ sqrt(12xi+2gamma)+2 zeta]. By Markov, with probability at least1/2 satisfies clauses count <=2N[ sqrt(12xi+2gamma)+2 zeta] (zero-expectation trivial). Therefore for good guess with constant success probability,

    U/N <= P/N +3xi +2 sqrt(12xi+2gamma)+4 zeta.

Reconstruct actual raw word (marked guesses fixed and unmarked rounded), verify actual original rows. Physical legal trim if overweight W>N/3: for 3|N remove tau=W-N/3 arbitrary selected ACTUAL materials; each changes parity<=3. True cubic identity D+3tau=2q_2+2q_3<=2U, else already legal D<=U. Thus actual legal normalized D <=

    2[P/N +3xi +2 sqrt(12xi+2gamma)+4 zeta].

Uncovered rows counted once, constant bad owners counted once, unary/pair clause cost only upper bounds remaining actual U. No weighted quotient legality assumption. If N not divisible3 exact YES impossible and trim general +2 if needed; promise algorithm can precheck no exact YES under given promise.

For fixed epsilon, if measured coverage P/N, variance/effective tail sigma,rho, grid eta and chosen gamma,zeta make displayed bound STRICTLY <epsilon, enumerate net and test actual legal output. Repeat rounding log(1/delta) times at each grid to amplify good grid success (fresh samples; cap failure across total calls small). Raw NO promise cannot produce a legal word below epsilon because full actual verification. If none passes, return NO under promise with bounded error on true YES; do not claim exact NO outside promise. Runtime (C/eta)^r poly(N,1/rho,1/gamma,1/zeta,log1/delta), fixed epsilon constants and measured strict margin gives C_epsilon^r poly. Polynomial when r=O(logN), QP when r=O(log²N). No rank assumption on residual signed graph, no weighted quotient backend, no unknown p oracle. Given a low-variance mark grouping/coverage and verified small effective mean rank, this is actual constructive near acquisition.

Choosing useful marked groups/coverage and spectral certificate is measured; arbitrary partition not guaranteed useful. Previous automatic kernel projector refinement can generate candidate mark cells, but no generic small variance/coverage/rank theorem. Distinct from direct exact row-hit on fixed actual bits (which is a special zero-error case solvable by propagation) and previous averaged quotient threshold method (here unmarked variables solved on actual residual graph, not forced to repeat or satisfy equitability). No universal native fixedgap or NP/QP/BPP inclusion.
