# True masked odd-chart laws: exact defect slice counts, conditional-expectation near-word reconstruction and variance-driven target-safe mask conditioning

2026-12-27. C4. A distinct direct native acquisition beyond full mask coverage. On the set of all actual affine-chart words annihilating a small bank of genuine quadratic masks, the UNIFORM conditional law is exactly countable by quadratic Gauss/Walsh. Each raw defect event and pair of events are affine slices, so exact first/second moments of integer bad-row weight and conditional-expectation near-word backfill are polynomial times 2^mask-rank. One can add a genuine necessary individual row-zero condition greedily: covariance/variance identity guarantees measured expected-defect decrease and, with sufficiently large observed relative variance, few new masks. All target branches remain safe until final near reconstruction. No generic variance lower bound or small mask rank, not a pseudo-moment or arbitrary random rounding guarantee. Strict reused N45 physical chart illustrates actual variance progress; no new stock.

## 1. True actual mask-zero law

Use the actual proper cubic native odd affine chart Ax=1 mod2, or an explicitly verified affine branch retaining the exact targets under consideration. Parameterize by actual independent binary bits t. Every raw row defect is delta_r=x_u x_v (both actual row bits one), so equals one iff integer row count is three, zero iff count one. Its defect-one set S_r is the actual affine slice x_u=x_v=1. Actual physical duplicate defect functions may be combined with their positive integer multiplicity weights w_r. All target words have every delta_r=0.

Let P_1,...,P_k be an actual independent set of genuine necessary quadratic masks (e.g. true linear combinations of raw row defects), not arbitrary pseudo-equations. Define the true finite set

Z = {t : P_1(t)=...=P_k(t)=0}.

Every true exact target of the branch lies in Z. Use the exact quadratic Walsh/Gauss common-zero count from the preceding proof. It computes |Z| in 2^k poly(actual input) time: for all lambda in F2^k sum the quadratic exponential of sum lambda_j P_j via exact pair elimination, sum and divide by 2^k. Integer counts have bit length O(domain dimension+k) during the computation. If |Z|=0, no original exact target in the branch. Otherwise choose the UNIFORM true law on Z. This is a genuine law over actual physical odd words (possibly a reconstructed affine chart with true backfill); not independent bit marginals, not moment SDP feasibility.

All subsequent conditional laws count only actual points of Z satisfying additional actual pins. The masks stay true necessary until we deliberately choose a final near-word coordinate value. If masks are on a restricted branch, a global exact NO must account for all relevant branches; no hidden branch quantifier.

## 2. Exact actual defect moments and near reconstruction without full cover

Let Q(t)=sum_r w_r delta_r(t), the ordinary INTEGER number of physically defective rows. Write total weight T=sum_r w_r (usually all physical rows N, or omit rows verified identically good on the entire law/chart and use their smaller live total; either convention gives the same Q). All raw weights are actual physical multiplicities, no arbitrary penalty units.

For each actual defect event S_r, solve its affine system. If inconsistent, count zero. Otherwise substitute its exact affine parameterization into all masks P_j and compute the same true quadratic common-zero count. Thus

p_r=Pr_Z(delta_r=1)=|Z intersect S_r|/|Z|

is an exact rational. For any r,s, intersect both actual affine pin systems and similarly compute

p_rs=|Z intersect S_r intersect S_s|/|Z|.

This works even if the events share material labels or their affine slices dependent; Gaussian handles actual consistency, no independence assumed. Repeated/identical defect functions can be deduplicated beforehand. Both first and second moments are then exact:

mu=E_Z Q=sum_r w_r p_r,
E_Z Q^2=sum_(r,s) w_r w_s p_rs,
Var_Z Q=E Q^2-mu^2.

In particular every needed covariance is exact, not estimated by floating sampling. All numerators/denominators are ratios of integer counts and polynomial-weight sums, with bit complexity polynomial in raw chart dimension, total mask count and input weights. The count calls number at most polynomial (quadratically many row pairs for second moments). Total cost remains 2^k poly(N). Only first moments needed if one already has a favorable mu.

If mu is small enough for the desired physical near bound, find a true actual word with Q<=mu by conditional expectation over the actual free affine-chart coordinate bits. At each step substitute the prospective bit 0 or1 into the actual masks and all other necessary affine chart equations already parameterized, count the remaining Z_b (polynomial quadratic coefficients). If empty, cannot choose it. For each nonempty branch compute its exact expected defect weight by the same actual affine-slice counts. The current mu is their weighted average with weights |Z_b|, so some nonempty branch has no larger mean. Choose it, continue. At the final word Q is its actual integer value, at most the starting rational mean (hence at most its floor). All chart pins and mask equations satisfied. This reconstruction does NOT need each row covered by an identically-one slice mask; average guarantee on a true law suffices. Every actual row can be checked.

These final coordinate pins may exclude exact targets if seeking only a near word, so one should not impose them on the continuing target-safe mask search prematurely. They are used for final output once the measured law meets the near criterion (or as a candidate trial while retaining the original mask state for further work).

### 2.1 Actual legal-weight parity trim

On an ordinary cubic native word with N divisible by three, every odd row has integer count one or three. For the reconstructed odd word with Q physical count-three rows and selected weight W,

3W = N+2Q.

Thus remove exactly 2Q/3 selected material bits (integer by that equation), yielding legal W=N/3. Each removed material changes parity of its three actual rows, so starting from all odd rows the final true parity-violation count satisfies D<=2Q. Verify every actual parity and legal weight at the end. This is the legal parity formulation, not an assertion the trimmed word is a conflict-free packing. If N not divisible by3 no exact cover is possible; the standard exact-YES promise can account for that separately.

Consequently if actual uniform-law mu<gamma N/2, where the fixed-gap NO condition forbids legal D<gamma N, deterministic conditional expectation and trim give a verified legal near word below the gap. A true NO cannot have such a law/bank measured outcome. If the observed mu is large, no conclusion of NO merely from that. Mask-zero count still exactly rejects a chart if zero, because exact targets must satisfy every mask.

## 3. Target-safe new row-mask conditioning and exact variance identity

As long as the mean is too large, consider adding one genuine necessary constraint delta_r=0. This is equivalent to appending the actual row-defect polynomial as another mask. Every true exact target of the current chart still survives; we are not guessing an arbitrary bit of that target.

On the current nonempty Z law, if p_r=1 for any actual positive-weight row, then all its words have that raw defect, so no true exact target exists in the chart. This is a complete exact NO certificate for that chart (under an exact-YES versus fixed-gap-NO promise, it suffices to reject YES; it is not an independent proof of a numerical fixed-gap bound on arbitrary inputs). Equivalently the appended delta_r=0 mask makes the actual count zero. If p_r=0, the row already exact on this law; conditioning has no effect and need not add a mask. No division by a zero branch probability.

Assume therefore p_r<1 for all positive-weight rows, and mu>0. Let mu_r be the exact mean of Q conditioned on delta_r=0 (nonempty). By basic conditional expectation,

mu_r = (mu - E[Q delta_r])/(1-p_r),
mu - mu_r = Cov(Q,delta_r)/(1-p_r).                         (1)

These covariances can be computed using the actual pair-slice counts from Section2; alternatively compute each candidate's prospective conditional mask-zero law and its first moments with the one extra quadratic equation, still 2^k poly(N) up to factor2.

Summing (1) with weights w_r(1-p_r) gives the exact variance identity

sum_r w_r(1-p_r)(mu-mu_r)
 = sum_r w_r Cov(Q,delta_r)
 = Cov(Q,Q)
 = Var(Q).                                                 (2)

The sum of those nonnegative weights is T-mu (positive unless all positive-weight rows always defective, already handled). Therefore some actual row choice satisfies

mu-mu_r >= Var(Q)/(T-mu).                                  (3)

Choose the row with largest exact mean decrease (deterministic tie), append its genuine delta_r=0 mask, update the true law and repeat. Because a true exact target satisfies it, no true target excluded. If Var>0, then the selected row has strict positive improvement, hence p_r>0: a row identically good on the law has covariance zero. Its polynomial cannot be in the existing mask span, because then would vanish everywhere on Z, contradicting p_r>0. Thus every strict variance-driven step increases actual mask rank by one. Retain the actual row ID/equation and recompute ranks as needed. There are at most dimension of the true defect span such strict steps; this fact alone does NOT make the count backend polynomial when rank grows.

If variance is exactly zero, Q is constant on all Z because the true law has positive weight on every member. If mu=0 all words exact (return one verified). If mu>0 no true exact target can lie in Z, so exact NO on the chart. Thus the genuinely zero-variance positive-mean case is not an ambiguous stall for exact decisions; the problematic general situation is tiny but nonzero variance or a running-time cap.

## 4. Measured multiplicative decrease and exact time guarantee

When 0<mu<T, define the actual relative variance

alpha = Var(Q) / [mu (T-mu)].

It lies in [0,1] because 0<=Q<=T gives E Q^2<=T mu. Combining (3) gives

mu_new <= (1-alpha) mu.                                    (4)

This is a TRUE arithmetic progress inequality of the current mask-zero law, not a convergence hypothesis of a local optimizer. If alpha=1, the bound gives immediate zero mean under a valid next mask; if alpha=0 use the exact zero-variance handling as above. More generally if along the adaptive process before reaching desired near threshold each measured relative variance is at least a positive alpha0, then after j successful new masks

mu_j <= (1-alpha0)^j mu_0 <= exp(-alpha0 j) mu_0.

For target threshold theta T with fixed theta>0 it suffices to take j>=ceil(alpha0^(-1) ln(1/theta)) (or use actual mu_0 and threshold T fraction). Each step is measured; if the variance falls below the required bound, continue if useful or report actual stall/UNKNOWN without asserting the guarantee. The exact k+j mask equations are always necessary for true targets. If a selected condition makes the chart empty in an arbitrary run, exact target impossible; if a true target exists that cannot occur. Under the hypotheses above mu_r computed on nonempty branches, so the selected transition itself stays nonempty.

Total work through j steps including all exact variance or candidate mean computations, and final coordinate-conditioning backfill, is 2^(k+j) poly(N) up to polynomial step factor (k is initial independent mask rank). Each new positive-decrease step increases rank by one, so this exponent accurately reflects actual masks. If initial masks plus the measured number of necessary row steps is O(log N), polynomial; O(log^2 N), strict deterministic quasipolynomial. For a fixed physical promise gap gamma, choose the target mean threshold strictly below gamma N/2 (even if T<N choose actual numerical threshold). On a true YES passing this measured route, final legal D exceeds no promised gap by Section2.1. On a promised NO, such a successful low-mean law cannot exist; a vanished law or positive constant-Q law can rigorously reject exact YES. If cap runs out with mean above threshold and no exact rejection certificate, report UNKNOWN, not a generic NO. No uniform lower bound on alpha established.

This mechanism complements the mask-span coverage theorem: coverage of all but q rows implies mu<=q on any nonempty law, but the current true moment test can succeed even if many rows are never identically forced good by the current span. One may start from any actual globally necessary mask bank, use exact true mean before choosing further masks, and retain final verified candidate word as best-so-far. It relies on exact true masked polynomial counts rather than ordinary LP/PSD pseudomarginals, so its guarantees differ. It does not make exponential counting free when the number of masks grows.

## 5. Reused genuine N45 variance control

On the previously frozen actual proper cubic connected N45 three-grid inventory, take the true existence-safe private filler recourse and equal-core quotient, with no further masks initially. There are sixteen actual four-bit core odd profiles: six permutation matrices exact, nine row-column cross matrices with one defective grid row and one defective grid column, and the all-ones grid with all six representative defects. Each representative defect has physical multiplicity three. All27 filler rows are exact by private recourse; include only live total weight T=18 from the repeated core row/column triples (full physical N=45 for final trim).

The exact true uniform-law distribution is:
* Q=0 in six profiles,
* Q=6 in nine profiles,
* Q=18 in one profile.

Thus mu=(9*6+18)/16=9/2, E Q^2=(9*36+324)/16=81/2 and Var=81/4. Every one of the six actual distinct row/column defects occurs in exactly four of the sixteen profiles (three cross grids and allones), p_r=1/4. Conditioning any one of these defects to zero leaves twelve profiles: the six exact and the six cross grids not involving that row/column, so the new exact mean is 6*6/12=3. Thus the actual mean decrease is 3/2 and the variance bound (3) is attained:

Var/(T-mu) = (81/4)/(18-9/2)=3/2.

Relative variance is 1/3 on that live-weight convention. This is a genuine target-safe necessary row conditioning, not knowing one of the six target permutation matrices. The exact full compressed parity-mask method solves this easy family even faster, so no broad superiority claimed. It simply gives a strict verified finite control of the variance arithmetic on actual raw cubic-derived data, no new numeric run (counts from the preceding full independent N45 check).

## 6. Scope

Actual mask-zero laws permit exact mean/covariance/variance and near conditional reconstruction using a constant or polylog number of necessary quadratic equations. Greedy row conditioning has the exact measured covariance progress inequality and preserves all original targets until final near-word choices. This is not a proof that highgirth native instances have sufficient relative variance: a genuine target may occupy a tiny part of a large set of nonexact words, allowing tiny nonzero variance and many rank increments. No universal few-mask acquisition, NP⊆QP/BPP or new gap hardness statement. Exact NO certificates here concern actual target existence (and hence reject YES under the specified promise), not arbitrary numerical gap estimates.