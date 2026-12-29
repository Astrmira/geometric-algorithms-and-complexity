# A1 | Anisotropic quantization radius by implicit crossing selection

**Scope.** This answers an extension of the A1 noise question in the v5 closing discussion: one static but unknown scalar score x_i per site, not independent fresh errors at every visit. Use a directed graph on n sites (m arcs), one query, fixed tie priorities, and greedy actions in closed out-neighborhoods. Either winning lexicographic score may advance the walk, or it must strictly improve the scalar score (static priorities among improving neighbors). Fix a prescribed exact prefix, a forbidden set for its suffix, and a set of desired terminals. The event E is that one realized walk has this prefix and acceptable suffix. The exact conditional oracle of A1-fast-prefix-exact-radius.md finds E in O((m+n)log(2+n)) time and O(m+n) space. Independent per-coordinate uncertainty will be enlarged **asymmetrically** from unequal initial intervals:
    
    L_i(r) = ℓ_i − α_i r,   U_i(r) = u_i + β_i r,
    ℓ_i ≤ u_i; α_i,β_i ≥ 0; r ≥ 0.
    
Zero error rates and singleton initial intervals are allowed. Rational data give rational breakpoints. This is a certified adversarial radius for one event on nested boxes; it is not a model of correlated physical query perturbations or a probability law.

**Theorem.** The infimum r* of radii allowing E, and whether E is actually feasible at r*, can be recovered by:

- a Las Vegas algorithm taking expected O((n+m)log²(2+n)) comparison/arithmetic operations and O(n+m) space;
- a deterministic algorithm taking O((n+m)log⁴(2+n)) operations and O(n+m) space.

Both are finite exact comparisons for rational input, including ∞ when E never occurs. The randomized algorithm has no probability of returning a wrong radius. The runtime expectation and its randomness concern only which breakpoint to test, not score noise or the navigation policy.

### 1. Only lower-to-upper order changes matter

Specify any complete weak ordering of all n scores, with equality levels G_1,...,G_k. Let a_j=max_{i∈G_j} L_i and b_j=min_{i∈G_j} U_i. It is realizable exactly when a_j≤b_j for all j and a_j<b_h whenever j<h. Necessity holds by comparing actual values. For sufficiency choose δ>0 with a_j+(h−j)δ≤b_h for all j<h, and choose score y_h=max_{j≤h}(a_j+(h−j)δ). It is in its interval and y_{h+1}≥y_h+δ. Thus the set of attainable weak orders depends **only on the signs of L_i−U_j for all ordered pairs**; crossings of two lower endpoints or two upper endpoints are irrelevant to E itself. The realized path for a weak order is fully determined by that order and static priorities for either stopping rule.

Each L_i−U_j is nonincreasing with r. For α_i+β_j>0 its single root is
    
    r_ij = (ℓ_i − u_j)/(α_i+β_j).
    
Pairs with zero denominator contribute no changing sign. The critical radius is zero, infinity, or one of the positive r_ij. It need not be feasible at its infimum. At a finite test r, compare two endpoint lines lexicographically by (value at r, slope) for the exact right-limit predicate P(r)=E(r^+). For P(∞), use (slope, intercept), giving their eventual order at all sufficiently large finite r. Equal coinciding lines remain tied. The oracle takes ranked endpoints with their equality classes, so these comparisons are exact symbolic limits, not a floating "small epsilon."

If P(0) is true, return zero and check E at zero itself. If P(∞) false, return infinity. Otherwise maintain lo<hi, P(lo)=false and P(hi)=true, initially 0 and ∞, and count the crossing events strictly between them. Monotonicity follows from box nesting, not from an assumption about individual greedy paths.

### 2. Random uniform crossing pair without a quadratic table

A pair (i,j) crosses in the open bracket exactly when
    
    U_j(lo)<L_i(lo) and U_j(hi)>L_i(hi).

At hi=∞ use (slope, intercept); for finite endpoints use plain value comparisons, **not** their right limits (events at the bracket boundaries must be excluded). These two strict inequalities also exclude identically coinciding lines and pairs with zero denominator. Count the number c_i of eligible upper lines for each lower line in one two-dimensional dominance sweep. Sort all lower and upper endpoints at lo in increasing order. Before processing lower i insert only upper j with U_j(lo)<L_i(lo). Maintain a Fenwick tree at the compressed ranks of upper line values at hi, counting multiplicities of ties. Then c_i is the number inserted with value strictly greater than L_i(hi); binary search for the last value ≤ it and query the suffix count. This costs O(n log(2+n)) and O(n) space. With M=sum c_i, draw an unbiased uniform integer in [0,M−1]. Use row prefix counts to find its lower i and residual rank inside that row. One linear scan identifies the upper j of that rank. The selected pair is uniform over all M pairs, not over distinct coordinates. Compute r_ij by exact arithmetic and evaluate P(r_ij). If true set hi=r_ij; otherwise set lo=r_ij. Every pair whose root equals the pivot is discarded from further candidates. No quadratic table is stored.

Among all M pair occurrences sorted by their root (arbitrary ordering of ties), at least a fixed positive fraction lie in the middle half. A uniform pivot in this middle portion discards at least M/4 of occurrences regardless of the predicate result, up to harmless rounding for M<4 (which can be handled directly). Conditional on past pivots, the chance of such a reduction is bounded below by an absolute constant. At most O(log(2+n)) successful fractional reductions suffice from M≤n²; expected total steps are O(log(2+n)). Without randomness, this particular pivot selection is not given the same worst-case bound. Each step costs the dominance pass plus one conditional oracle call.

When M=0, every relevant order sign is constant on (lo,hi), hence no true right-limit point can lie in that open interval. The upper end must now be finite: otherwise the constant eventual order would be false, contradicting P(∞). The answer is exactly hi; use the unsloped endpoint comparisons to evaluate E(hi). In particular cases where a tie at hi prohibits the event are retained as unattained infima, not rounded up.

### 3. A deterministic alternative with bounded parallel sorting layers

To avoid relying on the random-pivot runtime, use a bitonic sorting network on the 2n endpoint lines, padded to a power of two with +∞ sentinels. Its O(log²(2+n)) layers have O(n) disjoint wire comparisons. Maintain the same open bracket. Before simulating a layer the lines on every wire are known, with a fixed order of previous comparison outcomes throughout the open bracket. For each current comparison, collect its unique equality coordinate if it is in the open bracket; identical lines and sentinels create no event. Sort these O(n) roots and use binary search with monotone P to narrow the bracket past every root of that layer. This costs O(log(2+n)) oracle calls per layer. Roots at either end are fine; no comparison changes in the open bracket. Simulate the resulting comparisons with the line order immediately to the right of lo, resolving identical lines by fixed wire/site ID. Earlier layers remain valid since the bracket shrank. After the final layer, every endpoint order is fixed throughout the open bracket. The same reasoning as above returns finite hi as the exact infimum, with E(hi) checked separately. Generate bitonic layers on demand with standard xor partner indices (explicit in the replay); no quadratic list or stored network is needed. This gives the claimed deterministic time and space. Extra lower/lower and upper/upper events in this deterministic search are harmless because the predicate remains monotone.

For rational input all event numerators and denominators are simple differences/sums or ratios of original rationals, sizes polynomial in input bit lengths. Other geometric scores must first have the stated scalar interval representation. This is a bit-polynomial construction, not a proof of replacing actual Euclidean query-coordinate errors by a Cartesian score box.

### 4. Independent finite audit

The replay reuses the previously audited canonical prefix oracle, but validates the critical-radius logic against a separate exhaustive weak-order calculation. For each order ord, compute its smallest candidate radius directly from all pairs ord[i]≤ord[j]. A zero denominator is permanently impossible if the numerator is positive, or zero with ord[i]<ord[j]. Otherwise take the maximum of zero and the corresponding rational roots; equality for any strictly ordered pair at this candidate makes it unattained. Run the actual greedy walk specified by ord, and minimize the radius over acceptable walks, combining attainment with logical OR on ties. This oracle neither uses interval event selection nor the conditional navigation algorithm.

96 graph banks include one-sided zero and fully zero slopes, skew initial intervals, singleton intervals, both stopping rules, exact prefix/avoidance/terminal tests, and many equal endpoint roots. All 3,534 critical-radius and attainment comparisons agree with both implicit selection algorithms: 357 zero, 2,456 impossible, 275 positive attained, 446 positive unattained. The ground truth visits 1,201,536 weak rank maps. The dominance sweep is additionally compared *row by row* with all-pair crossing checks: 96,713 comparisons across 3,322 bracket controls. The reproducibly seeded finite test uses 2,601 random-pivot draws (max eight per event), 10,390 endpoint-oracle evaluations in the Las Vegas routine and 11,221 in the deterministic routine; these are replay counts, not timing or a source of the asymptotic bound. The test's deterministic PRNG is not used to prove uniform random selection in the theorem. The test contains deliberately quadratic independent cross-checks and simple graph scans; these do not form part of the fast algorithm.

**Limitations.** The model is an asymmetrically expanding Cartesian score box, not an ellipsoid, shared coordinate perturbation or arbitrary covariance coupling. There is no claimed exact probability of failure for actual quantizers. The two algorithms solve the specified prefix/avoidance/terminal event, not optimization over all possible observed prefixes at once. The preceding uniform-error deterministic O((m+n)log² n) theorem is still sharper on its own special family.