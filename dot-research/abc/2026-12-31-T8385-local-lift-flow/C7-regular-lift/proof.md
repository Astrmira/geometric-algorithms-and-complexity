# C7: exact regular-lift and positive knot-refinement characterization of physical score words

## 1. Regular subdivision equivalence

Let t_0<...<t_{M−1} be any fixed actual real clock, d≥0, and W a literal observation word including possible repetitions. Set k=d+1. A realization is a bank of polynomials of degree≤d such that at each t_i its named label strictly beats every other label. Let v(t)=(1,t,...,t^d), and C_a={i: W_i=a}.

The word has a strict realization if and only if there exist scalar heights h_i so that for every label a there is an affine supporting form (degree≤d score) ℓ_a with

    ℓ_a(v(t_i))=h_i for i∈C_a,
    ℓ_a(v(t_i))<h_i for i∉C_a.                    (1)

Indeed a strict realization gives h_i equal to its winning score. Conversely the supporting forms supplied by (1) have the named winner at every sample. In lifted geometry, the points (t_i,t_i²,...,t_i^d,h_i) then have each monochromatic group C_a as the exact lifted point set of an exposed lower face. Equivalently, those groups are required cells of one regular/coherent subdivision of the moment curve point configuration. For d≥2 every point of the original moment-curve configuration is extreme, so the exact point-set interpretation is the usual cell interpretation. For d=0,1 use (1) directly, including interior labels and repeated observations. This connection is distinct from pairwise disjointness of the original color hulls, which is merely the DS_d constraint by alternating Radon circuits.

## 2. Complete local alternating-circuit conditions on heights

For every (d+2)-element sorted index set R={i_0<...<i_{d+1}}, put

    omega_i = 1 / product_{j∈R, j≠i}(t_i−t_j),    H_R=Σ_{i∈R}omega_i h_i.

The omega_i alternate in sign and annihilate all powers 0,...,d. Since every d+1 distinct moment vectors are independent, these are exactly all minimal affine-dependence circuits up to scalar.

The following condition is **necessary and sufficient** for heights h to satisfy (1):

- if all R lies in one color, H_R=0;
- if the negative-weight parity side of R lies wholly in one color and some positive-weight index lies outside that color, H_R>0;
- if the positive-weight parity side lies wholly in one color and some negative-weight index lies outside that color, H_R<0.

If both strict requirements occur for the same R, it is an immediate contradiction; the two alternating parity sets are monochromatic in distinct colors, precisely a pair alternation of length d+2. A tuple with neither monochromatic parity side imposes no condition. These conditions hold for all degrees and all physical clocks, with no generic-clock assumption.

Necessity follows by evaluating any support form ℓ_a: its signed moment-circuit sum is zero, and subtracting it from the heights gives zeros on C_a and strictly positive residuals elsewhere.

Sufficiency. Fix a color C. All circuit equations supported inside C imply the existence of a linear form ℓ_0 interpolating its h_i: the entire kernel of the moment-column submatrix on C is spanned by its minimal circuits (standard elimination of a minimal dependence on a smaller support, or the conformal decomposition below). Let L be the linear space of forms vanishing at all C_i. We need q∈L with q(v_j)<h_j−ℓ_0(v_j) for every j outside C. If impossible, the strict linear inequality alternative (finite-dimensional separation of the affine margin subspace from the open positive orthant) gives nonzero nonnegative coefficients μ_j outside C such that Σ_{j∉C}μ_j q(v_j)=0 for every q∈L and Σ_{j∉C}μ_j(h_j−ℓ_0(v_j))≤0. The first condition says that Σ_{j∉C}μ_j v_j lies in the span of C's moment vectors, so extend μ by signed entries on C to a full affine dependence and obtain μ·h≤0. If C is all labels' samples there are no outside inequalities and interpolation already suffices.

For completeness, every nonzero dependence μ decomposes as a positive combination of sign-conformal circuits, meaning every summand has support contained in supp μ and its nonzero coordinates have the corresponding sign of μ. Among nonzero conformal dependencies choose one of minimal support ν. If its support had dependence space dimension greater than one, move ν along a nonproportional dependence direction until the first signed coordinate vanishes, staying conformal and not all zero: contradiction. Hence ν is a circuit. Subtract a maximal positive multiple of ν from μ without reversing any sign to eliminate at least one coordinate; induction proves the decomposition. The same argument spans dependencies supported on C. In the extending μ above all negative coordinates are in C, and some positive coordinate is outside C. Thus each conformal circuit wholly within C gives zero height sum by the first condition, and every conformal circuit with an outside coordinate gives strictly positive height sum by the second condition (orient with positives outside). At least one such circuit appears. This forces μ·h>0, contradiction. Therefore q exists and (1) is achieved for C. Repeat independently for all colors.

## 3. Exact positive knot-refinement into interval variables

H_R is the k-th divided difference of the heights, where k=d+1. Introduce just M−k scalar variables

    b_j = [t_j,...,t_{j+k}] h,   j=0,...,M−k−1,

the consecutive k-th divided differences. If M≤k, there are no circuit conditions, and ordinary interpolation at the ≤d+1 nodes realizes any named winners. If M>k, b is an arbitrary vector: choose freely h_0,...,h_{k−1}, then determine each h_{j+k} uniquely from its consecutive divided difference b_j by its nonzero coefficient.

For every R as above with minimal index a and maximal index b, there is an exact expansion

    H_R = Σ_{j=a}^{b−k} alpha_{R,j} b_j,
    alpha_{R,j}>0, Σ alpha_{R,j}=1.                (2)

This is a positive knot-insertion formula, with its full support interval explicitly specified. It holds for all real strictly increasing clocks, not merely integer ones.

Proof by induction on index span b−a. If span=k, R consists of consecutive indices and the formula is a single coefficient 1. Otherwise insert any missing index u between a,b into R, and write the resulting ordered k+2 knots S=(s_0,...,s_{k+1}), with s_j=t_u the inserted one. The ordinary divided-difference knot-insertion identity is

    [S without s_j] h
      = theta [S without s_(k+1)] h
        +(1−theta) [S without s_0] h,
    theta=(s_j−s_0)/(s_(k+1)−s_0) ∈ (0,1).

It follows directly from the Lagrange coefficient formula: the coefficient of the inserted height cancels; the other coefficients agree (the endpoint ratios are theta and 1−theta, and the interior coefficients combine linearly). The two smaller-index-span differences expand by induction. Their support intervals are [a,b'−k] and [a',b−k], where a' and b' are the smallest and largest internal indices of S. Those internal indices number k, so b'−a'≥k−1; the two intervals overlap or are adjacent and cover [a,b−k]. Each coefficient in their union is positive, and the convex weights sum to 1. This completes the induction.

Combining sections 1–3 gives an exact linear feasibility characterization in scalar consecutive divided differences: each monochromatic alternating parity tuple yields a positive-coefficient signed interval sum (>0, <0, or =0). Every such vector b solving the sign/equality system lifts to some heights and then to a genuine strict score bank. This converts original score coefficients to a one-dimensional sequence of B-spline-like interval functionals. In cubic degree three the tuples have five positions, H_R is fourth divided difference; the negative two-position side requires H_R>0, the positive three-position side requires H_R<0. Their simultaneous occurrence in distinct colors is the abstract DS3 prohibition. All higher compatibility is in these correlated positive interval sums, not in pairwise alternations alone.

## 4. Exact universal criterion in the unrestricted positive-weight relaxation

Restrict here to words with no equality constraints (in particular no color appearing d+2 or more times). Ignore the actual clock-dependent coefficients in (2), retaining each interval support and its required strict sign.

A simple peeling criterion is sufficient for realization at every physical clock: repeatedly choose a consecutive-difference variable that occurs in at least one remaining constraint and whose remaining incident signs are all the same. Record that sign and remove every constraint containing the variable. If all constraints can be removed, at any given actual clock choose the selected b values in the recorded sign order with successively dominating magnitude from first priority to last. Because every incidence coefficient is strictly positive and all constraints are finite, this is possible and each constraint has the sign of its earliest-priority selected variable. Set unused b to zero. Thus the same word is realized at every clock, although the magnitudes may depend on it.

More precisely the peeling criterion is **exact for the relaxed family in which each interval row's positive weights may be assigned independently, keeping its support and sign**. If peeling stops with nonempty residual rows, each variable used by that residual occurs in both a positive and a negative residual constraint. Choose its coefficient in each positive residual row to be reciprocal of the number of positive residual rows containing that variable, and similarly in negative rows. Then the sum of all signed residual rows is the zero vector, while every required strict signed linear form would have to be positive. This is impossible. Row-normalizing the coefficients to sum 1 if desired does not change this nonnegative dependence after correspondingly scaling its row weights. Arbitrary coefficients in the already removed rows are irrelevant. This proves exactness of peeling for that broader positive-weight universality, but NOT for actual moment-curve clocks: their knot coefficients are highly correlated.

The distinction already matters with four labels. A complete small canonical DS3 census (supplemental count) finds that all 27 three-label words peel; among 525 four-label words with no height equalities, 342 peel and 183 do not. One nonpeeling word is `010202131323`, previously proved to have exact realization at every real switch clock (the four-label physical package) and hence repeat-universal. Its failure in the weight relaxation does not imply a bad physical clock. Thus the interval-support relaxation cannot replace actual knot weights; respecting their geometric correlations is essential. The same census for five labels gives 17,421 words, 743 with equality constraints, 5,297 peeling and 11,381 equality-free nonpeeling. This is a useful exact negative boundary for purely support-based grammar attempts.

A simple direct special case: for d=3, if each label occurs at most two times, only positive-side requirements H_R>0 from monochromatic middle-pair parity can occur, so all b_j=1 works at every clock. Equivalently choose h(t)=t⁴ and for each color C with one or two sample times take a nonnegative monic degree-four polynomial vanishing precisely on C (additional repeated/outside roots for one time) and subtract it from t⁴ to get a cubic support score. More generally the squared-product common-lift construction gives universal realization whenever each group fits within the degree budget. This is a special-case observation, not the new main theorem.

## 5. Independent exact arithmetic replays

The standalone checker enumerates 12,804 divided-difference tuples of arbitrary actual distinct integer clocks for orders 1,...,6, lengths through 13. It independently computes the barycentric divided difference of integer heights and checks it equals the recursively expanded consecutive basis expression; every coefficient has the claimed strictly positive full interval and sums to one.

It then compares strict feasibility of the **original score comparison representation** against the **new height divided-difference representation** using separate exact fraction-free phase-I row systems. Three hundred deterministic random word/clock banks of degrees 1,...,5 and three explicit controls are checked. Height equations are eliminated by rational Gaussian elimination before testing the strict row system. There are 303 matched banks, 80 bad, 50 with equality constraints, 213 hierarchy-positive banks, 4,485 exact phase-I pivots. The same physical 12-run W12 word at its actual known bad clock and at its favorable equally spaced clock independently gives matching failure and success; in the height representation it has only 8 variables and 98 strict local circuit inequalities, no equality. Total exact assertions across interpolation and feasibility: 180,053.

The checker has no floating LP tolerance, no sample reconstruction approximation, and applies the genuine physical coefficient system, not arbitrary-weight replacement. The additional small canonical word census for the relaxed support criterion is recorded separately.

Scope: all fixed literal observation words and all degrees, an exact equivalent linear-height and interval-knot representation, plus a sufficient all-clock criterion exact only in the broadened weight model. This does not solve original whole-axis extremal cubic realization or exact attainment of lambda_3(n), and does not conflate fixed-clock badness with free-time nonrealizability.
