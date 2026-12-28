# Capacity-pair Pfaffian backend via cap-truncated determinant rings and a minimum-product true resource basis

C4, 2026-12-28. Pure binary finite-field algebra and actual integer capacity counts. The previous paired matroid packing backend interpolates all integer basis counts 0,...,k to enforce resource capacities. Here a stronger measured cost computes ONLY the cap-feasible basis prefix, exactly, in a truncated ring. There is a self-contained division-safe determinant computation by adjoining one variable z, replacing any possibly nonunit Pfaffian pivots with unit pivots of I+zF; characteristic-two squaring extracts the desired even-coefficient determinant terms. This also handles nonnegative INTEGER resource weights, not only binary incidence. An exact rational row-basis can mechanically minimize the product of cap truncation bounds by ordinary linear independence greedy. This improves capacity-rich regimes with many small cap coordinates and is conditional on the measured volume; no generic cap/rank bound or NP inclusion.

Dependency: c4-benign-abstract-capacity-constrained-binary-linear-matroid-parity-integer-resource-rowbasis-Pfaffian-coefficient-random-projection-exact-QP-backend-proof-20261228.md (actual paired-column generating polynomial, rational count recovery, one-sided coefficient oracle, cardinality optimization/self-reduction). Also its four fixed GF32 controls. We prove the truncated-ring replacement of its interpolation step; it is not a heuristic numerical approximation.

## 1. Actual capacity model and smallest-product rational resource basis

Let the L actual items have paired binary matroid columns u_i,v_i∈F2^b. We seek an independent paired item set I of size k, with true ordinary integer resource count constraints

    A 1_I <= cap,

where here A is an h×L NONNEGATIVE INTEGER matrix (binary occurrence is the earlier special case) and cap is a nonnegative integer vector. The independence criterion uses ALL 2k actual paired columns; no individual-column relaxations. If k>L or 2k>b reject immediately. The empty-set case is trivial when capacities nonnegative. Delete any already infeasible branch with negative remaining cap after a prior fixed larger-block choice, and discard nonbinding constraints if desired (e.g. cap greater than the sum of all row entries). All counts in this section are literal integers, not elements of GF.

Choose r actual independent resource rows forming a rational row-space basis B of A. Let T be the exact rational recovery matrix, A=T B. Gaussian elimination over Q provides them with polynomial bit encoding, and selection of actual rows B retains their nonnegative integral entries and their own actual capacities. For every selected size-k item set

    sigma = B 1_I,   full count = T sigma

as rational/integer identities. Let cap_B,j be the original capacity of the chosen resource row j. Define its nonnegative coordinate prefix bound

    c_j(k) = min(cap_B,j, max possible row count on any size-k item subset).

A convenient exact unconditional max bound is the sum of the k largest entries of that actual nonnegative row B_j (for k<=L, zero for k=0). One may use the looser k*max entry. In binary resource rows this gives <=min(cap_B,j,k), which was the bound in the fixed-controls replay. This bound uses no assumption of paired independence; its sole purpose is a necessary count range of any capacity-feasible size-k set. Therefore every feasible set has

    0 <= sigma_j <= c_j(k)   for all j.

The full T sigma must still be checked against EVERY true resource capacity, including dependent rows with fractional or signed coefficients. No extra relation modulo a finite field can replace true rational recovery. A nonnegative integer profile in this prefix may fail other capacities; that is handled explicitly below. Basis rows with cap zero yield c_j=0, so their coordinate prefix has just zero, correctly forcing no positive usage.

### 1.1 Mechanical minimal-product choice of the genuine row basis

The cost bound below uses

    V(k,B)=product_{j in basis} (2 c_j(k)+1).

Rather than choose any arbitrary row basis and inherit large caps, compute c(k) for every actual resource row, order rows by increasing c(k), breaking ties deterministically, and greedily retain a row iff it is rationally independent of already retained rows. This is an actual minimum-weight basis in the linear row matroid for the weights log(2c+1), since they increase with c. Hence the resultant basis MINIMIZES the product V among subsets of actual rows forming a rational basis. No numerical logarithms are needed: only degree/count cap comparisons and exact independence checks.

For completeness the usual minimum-basis exchange argument applies: list candidate rows in nondecreasing weight; at each greedy addition g, a competing basis not yet containing g but containing the prior greedy rows can replace some later/equal-weight row by g while remaining a basis, by the linear fundamental circuit of g against that basis. More explicitly g is outside span of prior greedy chosen rows; expression in the competing basis involves a row outside that prior set. If a row earlier in the sorted list was skipped by greedy, it already lies in the span of earlier chosen rows and therefore in the prior span. Thus any competing basis row outside the prior set and used in a necessary exchange to include g can be taken not earlier than g; remove one with nonzero coefficient and not in prior, keeping rank. Replacement cannot increase total weight. Iterate to obtain the greedy basis, proving optimality. Equivalently the greedy basis lexicographically minimizes its sorted weights. Applying the additive weight log(2c+1) gives exactly the product objective; no approximated logarithm decisions.

This optimizes only among ACTUAL row subsets with their true capacities; it does not assert choosing arbitrary linear combinations of rows gives valid smaller nonnegative count caps. Recompute T for the selected basis. The full constraints remain unchanged. In a self-reduction on fewer items one may keep this basis and old recovery identity (valid under column restriction) or recompute the best true basis/count bounds on the residual stock; both are exact.

## 2. Integer-prefix Pfaffian coefficient characterization

For target k>=1 and 2k<=b, choose projection P to 2k rows over a finite extension of F2, item markers t_i and formal variables y_j for the actual chosen basis counts. The exact paired-column generating polynomial remains

    F(P,t,y) = sum_i t_i y^{B_:,i}
                        ((P u_i)(P v_i)^T - (P v_i)(P u_i)^T),
    G(P,t,y) = Pf(F(P,t,y)).

Now B entries may be any nonnegative integers: exponent vector is literally that integer column. The previous paired Pfaffian expansion remains valid as a polynomial identity, giving

    G(P,t,y)
       = sum_{I:|I|=k} det(P C_I) (prod_{i∈I}t_i) y^{B1_I},

where C_I is the actual b×2k matrix of the selected pair columns. All exponents are nonnegative ordinary integers. Thus for a count profile sigma the coefficient G_sigma(P,t) is a polynomial with a distinct t monomial for each actual item set of that profile, and is nonzero identically iff one such size-k set has all paired columns independent. The proof from the earlier note is unchanged: random projection can preserve a chosen independent set, determinant polynomial then nonzero, and distinct markers forbid identical cancellation of different actual item sets. For any profile its degree in the projection entries and item markers COMBINED is <=3k, independent of the resource weight magnitudes (determinant degree 2k, marker degree k).

Therefore the true capacity size-k decision is equivalent to existence of a coefficient with 0<=sigma_j<=c_j whose full T sigma is nonnegative integral and <=cap, and whose coefficient polynomial is nonzero. We only need these prefix profiles, not all coefficients outside them. Their number is product_j(c_j+1). The earlier full-grid interpolation computed many extra profiles; a small true cap prefix can be far cheaper.

Choose P,t uniformly in GF(2^s) with fresh independent coordinates, as before; fix that sampled matrix and markers during the whole coefficient computation. For a true feasible witness profile, its nonzero coefficient polynomial remains nonzero with probability >=1-3k/q, q=2^s, by the elementary polynomial zero bound. A nonzero observed coefficient is always supported by some actual independent paired set of that profile, so the oracle is one-sided sound. This guarantee depends on true marker and projection degree, not on the possibly huge exponent degree in y. We now show how to compute these prefix coefficients EXACTLY without a multivariate grid and without dividing by nonunits.

## 3. Cap-truncated ring and even-coefficient extraction

For the fixed sampled P,t use the finite commutative coefficient ring

    R_y = GF(q)[y_1,...,y_r] /
                       ( y_1^(2c_1+1), ..., y_r^(2c_r+1) ).

Its basis is the monomials of coordinatewise degree 0,...,2c_j, with EXACT coefficient volume V=product(2c_j+1). The case r=0 means just the field and V=1. Nonnegative exponents are essential: reducing modulo this monomial ideal discards all terms exceeding any cap, and no discarded term can later contribute to a lower allowed exponent under addition or multiplication. High input resource weights can be compared as integers to the bounds and their monomial terms immediately omitted if out of range; no materialization of huge out-of-cap powers.

In characteristic two the determinant identity for any even alternating matrix is

    det F(y) = Pf(F(y))^2 = G(y)^2.

This is an identity of polynomials after sampling P,t. Squaring in characteristic two eliminates every cross term:

    G(y)^2 = sum_sigma G_sigma^2 * y^{2 sigma}.

Therefore the coefficient at exponent 2 sigma of det F is exactly G_sigma^2. For any desired prefix profile sigma with sigma_j<=c_j all j, its doubled exponent is retained in R_y. Reduction of the polynomial identity into R_y discards only terms having some exponent >=2c_j+1; there is no wraparound, and such terms cannot create lower monomials. Hence the required retained determinant coefficient equals the original full-polynomial coefficient, not an approximation. Extract its unique square root in GF(q) by Frobenius inverse:

    G_sigma = ([y^(2 sigma)] det F) ^ (2^(s-1)).

This works including zero. In particular computing determinant in R_y, followed by these exact coefficient square roots, suffices to recover ALL needed Pfaffian prefix coefficients. No direct Pfaffian elimination over the nonfield coefficient ring is presumed valid.

## 4. Exact determinant over the truncated ring via one extra unit-series variable

There is a direct polynomial-ring determinant algorithm using only unit pivots, so no unproved division by a zero divisor is necessary. Let n=2k be the alternating matrix dimension. Introduce one more formal variable z and work in

    R_z = R_y[z] / (z^(n+1)).

Form the n×n matrix

    M(z) = I_n + z F

inside this ring (F has already been reduced in R_y). As a polynomial in z with coefficients in R_y, det(I+zF) has degree at most n, with its z^n coefficient equal to det F by the ordinary determinant expansion (selecting the zF entry from every row/column). Therefore reducing modulo z^(n+1) preserves this coefficient exactly. This solves the extra determinant coefficient problem without trying to infer it from one value of z.

Use Gaussian elimination without row swaps on M(z). The invariant at every active Schur block is:

- its diagonal entries have z^0 coefficient EXACTLY 1 in R_y;
- its off-diagonal entries have z^0 coefficient EXACTLY 0.

Initially this is true because the constant matrix is the identity. Thus the current pivot p is a unit of the form 1+z a(z). Its inverse is the exact finite geometric series

    p^(-1) = sum_{j=0}^{n} (1-p)^j

in R_z, valid because 1-p is divisible by z and hence nilpotent of index at most n+1. This identity is valid in any commutative ring (in characteristic two the signs agree); multiply by p to obtain 1-(1-p)^(n+1)=1. It does NOT require R_y to be a field. Every new off-diagonal factor used to eliminate below the pivot has z^0 coefficient zero, and updating the active block by the product of that factor with the pivot row leaves its constant matrix entries unchanged. Explicitly both off-diagonal factors vanish modulo z, so their Schur update cannot alter the identity constant. The invariant follows by induction, so no singular pivot is encountered in R_z.

Ordinary determinant-preserving row additions over any commutative ring are valid by determinant multilinearity/alternation. With the verified unit inverses, eliminate all below-diagonal entries, updating the active Schur block; the result triangular with those pivots on its diagonal. The product of pivots is EXACTLY det M(z) in R_z. Read its coefficient of z^n to recover det F in R_y. Then extract even y exponents and square-root their field coefficients as in Section 3.

All arithmetic is finite polynomial addition and multiplication with explicit coordinate truncation and field coefficients. A dense representation of an element of R_z has at most (2k+1)V scalars. Naive coefficient convolution and the finite n+1-term pivot inverses are polynomial in this representation size, n, L and field operation cost. Even if many coefficients are zero one may use sparse maps, but the rigorous upper bound is simply polynomial in (2k+1)V, not in the full untruncated degrees. Building F uses the actual item monomials, dropping out-of-cap ones as permitted. This gives a self-contained division-safe polynomial ring algorithm; no algorithm for arbitrary Pfaffian over a singular multivariate ring is invoked.

For k=0 handle the trivial empty-set case directly or regard the 0×0 determinant as one; the ring/formulas give that same coefficient. For r=0 there is just the z series over GF(q), and the method reduces to ordinary numerical rank/paired determinant coefficient checking.

## 5. Exact decision, witness, complexity and weighted scope

For every retained prefix profile sigma, inspect the extracted field coefficient G_sigma. If nonzero, reconstruct ALL true resource counts T sigma by exact rational multiplication; require them nonnegative integers and <=cap. Answer YES iff any such acceptable coefficient is nonzero. Any YES is sound by the actual item-marker determinant expansion of Section 2. If a genuine feasible independent size-k set exists, its profile is in the retained prefix by construction and has a nonzero coefficient POLYNOMIAL. Uniform projection/marker evaluation preserves that particular polynomial with probability at least 1-3k/q. The ring computation recovers that evaluated coefficient exactly. Hence the decision is one-sided with the same failure probability as the earlier full-grid method (possible false negative, never false positive). Nothing about the truncation changes the nonzero polynomial degree bound or requires a field of size larger than the huge untruncated resource degree.

Recover exact maximum cardinality with at most L+1 such k decisions, and its actual independent paired set by deletion self-reduction at that cardinality, as proved in the earlier backend. Use fresh projection/marker randomness per adaptive query, exact true capacity checks, and union bound over all queries. At most L further item-deletion decisions suffice on correct outcomes. Check final actual item cardinality, independence of all paired columns and every original integer resource inequality; report UNKNOWN/retry on a rare failed witness check. A valid returned feasible set is always correct, and maximum-cardinality optimality has the stated high probability. The feasible count profiles are not reduced modulo the field: T sigma is always true rational/integer reconstruction.

Choose q >= 3L(2L+1)/delta (and at least two) for total failure bound delta, or amplify independent runs as desired. Use standard exact GF arithmetic and the elementary irreducible-polynomial construction from the earlier theorem. Its cost is polynomial in q and bit length, suitable for the stated conditional regimes. For this truncation no k+1 distinct y evaluation points are needed (unlike interpolation), so no independent grid-size condition. Projection randomization still needs its stated field-size confidence.

For a fixed k and chosen actual row basis B the algorithm costs

    poly(input size, k, V(k,B), log q)

field/bit operations (and the admitted finite-field construction), where V=product_j(2c_j(k)+1). Over the cardinality search/self-reduction use the maximum measured such volume, choosing a new minimum-product true row basis as useful or restricting the existing row identity. A row relation A=T B remains valid under any column deletion; recomputation only affects efficiency, not correctness. Thus the correct parameter is sum_j log(2c_j+1), and if this is O(log N) for polynomial-size item input the paired capacity optimization is polynomial randomized; if O(log^2 N), quasipolynomial. For example constant basis caps give V=2^{O(r)}, allowing r=O(log^2 N) in the quasipolynomial regime rather than the previous full-grid r=O(log N). Conversely large caps in many basis rows may make this method expensive; the earlier exact full-grid bound can be better, and one may choose the smaller measured bound. For arbitrary nonnegative integer resource weights the algorithm is pseudopolynomial in these explicit cap-volume parameters, NOT in just their binary encoding lengths. Large weights alone do not force interpolation over their huge degree ranges; truncation at a verified cap is precisely the improvement.

In the universal circuit split reduction of the preceding theorem, larger graphic block items remain explicitly enumerated and contracted, odd-pattern branches remain measured, and remaining pair capacities are exact nonnegative integers after that branch. The new backend replaces (k+1)^r interpolation by the cap-volume factor for that paired remainder's resource matrix; choose a true minimum-product basis anew if useful, and union-bound all calls across the measured branching. It does not silently turn large blocks into pairs or assume these volume/branch budgets generically small.

## 6. Independent exact truncated-ring controls on the previous four GF32 stocks, plus weighted stock

We used the SAME six actual paired graph items on seven vertices, all original P,t seeds, resource stocks and cardinality range k=0,1,2,3 as in the previous exact full-grid control. GF(32) polynomial X^5+X^2+1 and fixed xorshift32 seed sequence there were unchanged. In each case choose c_j=min(k,cap_j of designated basis row), build actual R_y,z ring by exponent-index arrays, implement exact addition and truncated convolution, construct I+zF from original item columns, and compute determinant by the unit-series pivot algorithm above. Verify at every pivot that its z^0 slice equals one, and extract even y exponents of its z^n determinant coefficient. Independently compare ALL retained profiles with direct determinant-sum coefficients enumerating size-k original paired item sets under the SAME sampled P,t. The previous full-grid control already matched those same direct coefficients; thus this is an exact comparison with the old oracle on the retained prefix, not a new empirical fitting. Actual capacity acceptability again uses rational reconstruction.

The four previous systems (basis cap vectors in their declared order [1,2], [1,2,1], empty, [2,2,1]) gave:

    system            k=0..3 retained profiles    full R_z scalar volume incl z    nonzero prefix coeffs    YES decisions
    disjoint basis    1,4,6,6                     1,27,75,105                     1,2,2,1                 yes,yes,yes,no
    signed recovery   1,8,12,12                   1,81,225,315                   1,4,6,2                 yes,yes,yes,yes
    zero rank         1,1,1,1                     1,3,5,7                        1,1,1,1                 yes,yes,yes,yes
    half-sum basis    1,8,18,18                   1,81,375,525                   1,4,6,3                 yes,yes,yes,yes

Total 99 retained coefficient cells, every one exact match to direct determinant sum, including the capacity-infeasible k=3 in the first system. Same four actual optimum counts [2,3,3,3] as the full-grid backend. The half-sum basis still tests exact fractional recovery as in that note. The smaller number of retained profiles is not in itself a runtime comparison (ring polynomial operations have different cost), but the exact cap-prefix parameter is now genuinely controlling computational volume.

Separately predeclare a fifth synthetic resource system on the same paired graph items specifically to verify NONNEGATIVE INTEGER weighted inputs, not just 0/1:

    B = [ [2,1,3,0,1,2],
          [0,2,1,3,0,1] ],
    T = [ [1,0],[0,1],[1,1] ],
    cap = [3,4,5].

Use the same fixed seed formula with control index 4, same k=0..3 and GF(32). Take c_j=min(cap_j,k*max_i B_ji), the looser verified count bound. The k-prefix caps are [0,0],[3,3],[3,4],[3,4]. The resulting retained profile counts 1,16,20,20; all 57 exactly match direct determinant coefficients. Resource-feasible independent sets by direct original graph forest enumeration count 1,6,5,0 respectively; observed YES decisions yes,yes,yes,no, actual optimum two. This validates the weighted nonnegative exponent omission and cap extraction in a strictly nonbinary resource example, not a claim on arbitrary weighted complexity. All 156 coefficient checks across the five systems passed. No sample tuning or change of item stock. The finite controls do not prove the general algorithm; its exact ring identities and unit pivot proof above do. A standalone replay is frozen separately.

## 7. Scope

The cap-truncated ring technique replaces only the exact coefficient extraction stage of the paired-item optimizer. It preserves the actual resource-count profile and one-sided correctness/witness verification. It is not safe for signed exponent resources unless an independently justified transformation to nonnegative counts preserves all capacity tests; our weighted extension assumes nonnegative integer occurrences. The true rational basis is selected from actual capacity rows (or similarly justified count bounds), not arbitrary compressed linear forms of unknown range. No arbitrary large-block parity algorithm, generic favorable cap volume, or universal NP inclusion.
