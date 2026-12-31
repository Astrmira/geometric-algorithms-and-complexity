# Rational repertoire exponents for true outsider-minimum box windows

## 1. The theorem and its geometric assumptions

Fix a compact full-dimensional semialgebraic support X⊂R^d of positive Lebesgue measure, with iid sampling law μ comparable above and below to Lebesgue measure on X. Fix demand arity k≥1, shape dimension p≥1, and a finite number of bounded witness arities q_j≥0 (j=1,...,p). For each selected k-subset S of a finite stock P, suppose its feasible shape window A_(S,P) is uniformly sandwiched:

    B_open(c(S), R(S,P)) ⊂ A_(S,P) ⊂ B_closed(c(S), C R(S,P)),

where c(S)∈R^p is a bounded semialgebraic function of the selected tuple alone, and C≥1 is fixed. All boxes are axis aligned in one fixed parameter chart. The actual widths can depend on all outsiders:

    R_j(S,P) = min(1, min f_j(S,Z)),

where Z ranges over ordered q_j-tuples of distinct points of P\S, and f_j is a fixed positive-a.e. semialgebraic function on X^(k+q_j). The min over an empty outsider-tuple list is omitted (width 1); q_j=0 allows a purely selected-tuple width. Symmetry with respect to ordering of S is assumed, or alternatively use ordered demands throughout. The shape space is free: every point of an inner box is an available parameter. All stock-dependent windows are measurable for each finite stock, for example from fixed semialgebraic inside/outsider predicates; assume E(P), the minimum number of parameter points meeting all windows, is measurable. Distinct sampled points hold a.s. under the density assumption. Widths are positive a.s. by the finite union bound over witness tuples. Thus 1≤E(P_n)≤binom(n,k)≤n^k for n≥k, since each window is nonempty.

Then the expected repertoire power

    α = lim_(n→∞) log E[E(P_n)]/log n

exists, is rational in [0,k], and has denominator bounded uniformly by the semialgebraic input format. More precisely, there are constants K,c,C' such that

    c n^α /(1+log n)^K ≤ E[E(P_n)] ≤ C' n^α (1+log n)^K.

If k=1, the typical exponent log E(P_n)/log n→α in probability. More generally the same typical statement holds in the regimes α<1 or α=k. We do not claim it for arbitrary intermediate 1≤α<k when k>1.

This is an **outsider-dependent** positive case of C-R1–C-R3 (the full statement including typical exponents when k=1). It allows globally correlated min widths, and is not merely independent demand windows. The finite witness minimum and fixed axis box sandwich are substantive hypotheses, not consequences of arbitrary semialgebraic selection models. In the original fixed-free-Θ model, the case k=1 and q_j=1 can be realized exactly as positive-width open boxes by selecting x=u and requiring every outsider z to satisfy coordinate-wise |θ_j−c_j(u)|< f_j(u,z), with the width-one cap enforced by the selected-point predicate. No stock-derived restriction on θ is introduced.

## 2. Cumulative small-window occupancy removes all absence conditions

For a scale vector h∈(0,1]^p, define Q_h(P) as the number of occupied half-open rectangular grid cells of widths h among centers c(S) of demands for which

    R_j(S,P)<2h_j   for every j.

Crucially this is a cumulative small-width condition; we do **not** require R_j≥h_j. This permits a fixed finite existential witness pattern, instead of a universal absence condition.

Let H(h)=product_j h_j. The deterministic comparisons are

    E(P) ≥ L^(-p) Q_h(P) for every real h,
    E(P) ≤ Σ_(dyadic h) Q_h(P),

for any fixed integer L>4C+1. For the lower bound color the occupied cell indices modulo L in each coordinate, choose one representative eligible demand in each cell of the largest color class, and note that distinct centers differ in some coordinate by >(L−1)h_j>4C h_j. Both outer half-widths in that coordinate are <2C h_j, so their outer boxes are strictly disjoint. Each needs a separate parameter point. For the upper bound choose for each demand the dyadic floors h_j≤R_j<2h_j (including h_j=1 if R_j=1). The center of its grid cell is strictly inside its inner box (coordinate deviations≤h_j/2<R_j). One such point per occupied cell in each assigned scale covers those demands. The assigned-scale occupied cell count is at most Q_h, so summing proves the bound.

For a real h choose its coordinate-wise dyadic ceil g_j, h_j≤g_j<2h_j (or equality), g_j≤1. Every demand eligible at h is eligible at g because widths<2h_j≤2g_j. Each g-cell intersects at most 4^p h-cells. Therefore Q_h≤4^p Q_g. This single-vector comparison, together with the fact that dyadic scales are also real scales, justifies all continuous supremum replacements below.

The cumulative definition also gives Q_h monotone under stock inclusion: centers of old demands are unchanged, their radii can only decrease, and new demands may be added. We will not assume individual occupancy indicators are independent.

## 3. Exact finite-arity event for occupancy neighborhoods

Let Ω be a fixed bounded rectangle containing all centers and all their h-neighborhoods for 0<h_j≤1. For a fixed stock let U_h(P) be the union of closed boxes of half-width h around all eligible centers. As before,

    H Q_h ≤ vol_p U_h ≤ 3^p H Q_h.

Each occupied cell is covered up to boundaries by its point's neighborhood, while each neighborhood is contained up to boundaries in at most 3^p grid cells. By Fubini,

    H E Q_h ≤ ∫_Ω Pr(θ∈U_h(P_n)) dθ ≤ 3^p H E Q_h.

At fixed θ,h, the probability in this integral is the probability of a fixed finite semialgebraic sample pattern:

- choose the k distinct selected indices S;
- require |c_j(S)−θ_j|≤h_j for all j;
- for every j with 2h_j≤1, require one q_j-tuple Z_j of outsiders witnessing f_j(S,Z_j)<2h_j;
- for every j with 2h_j>1, the width-one cap already implies R_j<2h_j and no witness is needed.

If q_j=0 the witness is just the selected-tuple inequality. Within every nonempty witness tuple its indices are distinct and exclude all selected indices. Across different witness tuples the same outsider may serve several roles. Enumerate the finitely many allowed partitions of the at most k+Σq_j index roles, merging repeated roles and requiring distinct sample indices across blocks. The active set of coordinates j is a finite semialgebraic case distinction in h. Each resulting relation on a fixed number of distinct-index iid points is semialgebraic in its variables and θ,h (and independent of n apart from a permissible real n parameter). Conversely every realized such pattern gives a genuine eligible demand near θ. Thus the union of these finite pattern events is exactly θ∈U_h(P_n). There is no claim that witnesses are unique or independently chosen.

Apply the finite-arity iid pattern occurrence theorem (dependency A): there is a semialgebraic function s(n,θ,h)∈[0,1] with

    c L_n^(-K_0) s ≤ Pr(θ∈U_h(P_n))
                    ≤ C_M L_n^K_0 s + O(n^(-M)),

where L_n=1+log n, all constants uniform in θ,h, and M can be chosen arbitrarily large. The maximum of the finitely many pattern surrogates handles their union, since max probability≤union probability≤sum probability. All arities and formula counts are fixed. The colored-to-uncolored comparison in dependency A explicitly imposes distinct sample indices; the finite role partitions handle coincidences correctly.

## 4. Cutoff and semialgebraic supremum for the mean

For each j the probability that a distinct (k+q_j)-tuple satisfies f_j<s tends to zero as s→0+ by a.e. positivity. The elementary semialgebraic volume surrogate (dependency A or its independent box precursor) and one-variable rational Puiseux growth imply either eventual zero or an upper bound C s^β L_(1/s)^K with β>0 rational. In bounded format β's positive denominator is uniformly bounded. There are at most n^(k+q_j) possible tuples in the stock. A union bound therefore permits a fixed integer D, uniform in bounded format, so large that

    Pr(any demand radius is less than 2n^(-D)) = O(n^(-k−2)).

On the exceptional event the cost≤n^k, so its expected contribution is O(n^(-2)). Otherwise all assigned dyadic scale components h_j≥n^(-D), and the number of possible vectors is O(L_n^p). Thus

    E E(P_n) ≤ O(L_n^p) max_(dyadic h∈[n^(-D),1]^p) E Q_h + O(n^(-2)).

For h∈[n^(-D),1]^p, H≥n^(-pD). Choose M>pD+3 in §3, integrate, and divide the volume inequalities by H. The uniform additive error is O(n^(-2)), after enlarging constants. Put J(n,h)=∫_Ω s(n,θ,h) dθ. This is the volume of a fixed-format semialgebraic hypograph after normalizing Ω to a unit cube. The log-volume surrogate provides a semialgebraic V(n,h)∈[0,1] such that c V≤J≤C V log(e^(p+1)/V)^p, with the zero convention. Splitting the upper bound at V=n^(-M') for M'>pD+3 yields an upper multiplicative O(L_n^p) and an additive error O(n^(-2)) after division by H. Hence

    c L_n^(-K_0) V(n,h)/H ≤ E Q_h
        ≤ C L_n^(K_0+p) V(n,h)/H+O(n^(-2)).

Define

    S(n)=max(1,sup_(h∈[n^(-D),1]^p) V(n,h)/H(h)).

This is a finite semialgebraic positive function of real n≥2 by the first-order least-upper-bound formula, irrespective of attainment. Its graph has format bounded by the model format and the uniform D. Standard one-variable real algebraic/Puiseux growth gives S(n)≍n^α for rational α≥0 with a denominator bounded by the graph format.

For upper bound all dyadic vectors in the cutoff range lie in the continuous supremum. For lower bound choose a real h achieving at least half the supremum if S>1; it can be used directly in the deterministic packing inequality, or dyadic ceil g also gives Q_h≤4^p Q_g with g inside the cutoff. If S=1, E≥1 is enough. Consequently

    c L_n^(-K_0) S(n) ≤ E E(P_n) ≤ C L_n^(K_0+2p) S(n)+O(n^(-2)).

Since E≤n^k, α≤k. The expected exponent and uniform denominator are proved. All constants may depend on the fixed density and coefficients but not on n,h,θ. The polynomial cutoff and two independent tiny-volume errors are expressly needed; multiplying a supposedly negligible pattern error by the large number of cells without a cutoff would not be justified.

## 5. Typical exponent: monotonicity, not an unjustified occupancy concentration

Dependency B gives the following general result for positive all-inclusion-monotone iid statistics T_n≤C n^k: if the expected logarithmic exponent exists, then the probability exponent agrees whenever α<1 or α=k. Its proof uses independent substock amplification, global tail integration for α<1, and the envelope at α=k.

If A_(S,P) are the actual fixed-free-Θ windows from universal outsider constraints, their feasible shape sets are monotone under deletion of outsiders, so E itself is inclusion-monotone. Even for an arbitrary measurable family satisfying just this box sandwich, define E_in(P) and E_out(P) as the minimum repertoires for the inner open and outer closed boxes. Both are inclusion-monotone because old selected centers stay fixed and their widths do not increase when outsiders are added. We have

    E_out(P) ≤ E(P) ≤ E_in(P).

The preceding mean argument applies to both E_in and E_out, using the *same* Q_h and same S(n) (packing constants may differ). Thus both have mean exponent α. Dependency B gives their matching typical exponent for α<1 or α=k, and the sandwich transfers this to E. For one-point demands k=1 this covers the entire range α∈[0,1]. No inference about correlated occupancy variance was needed. For k>1 intermediate exponents remain open under this proof.

## 6. A new concrete nearest-neighbor exponent law (no polylog loss in the mean)

Let X=[0,1]^d, μ uniform, and for each sampled point x define the actual free open shape box centered at x with scalar half-width

    R(x,P)=(min_(z∈P\{x}) ||x−z||_∞)^b,

using width 1 for singleton stocks, b>0 fixed rational. This is a fixed semialgebraic model with one-point demands and one outsider witness. Let E_n be its minimum hitting repertoire. Then

    E E_n = Θ_d,b(n^min(1, 2b/(1+b))),
    log E_n/log n → min(1,2b/(1+b)) in probability.

For b<1 one even has E_n≥c n^(2b/(1+b)) with probability tending to one. The exponent is larger than the naive n^b prediction based only on the typical nearest-neighbor radius: unusually close pairs create many small-window obligations.

Proof for 0<b<1. Use scalar dyadic h in all d coordinates (as the radii are isotropic) and the cumulative count Q_h. Deterministically Q_h≤O(h^(-d)) since centers belong to the unit cube, and each eligible point has a distinct neighbor within L∞ distance δ=(2h)^(1/b). The expected number of ordered such pairs is at most C_d n² δ^d=C_d,b n² h^(d/b), including h close to 1 by increasing the constant. Thus

    E Q_h ≤ C min(h^(-d), n² h^(d/b)).

The deterministic upper dyadic sum now converges in both directions geometrically: split near h_*=n^(−2b/[d(1+b)]). For h≥h_* use h^-d, and h<h_* use n² h^(d/b); each sum is O(n^(2b/(1+b))). This directly gives the expected upper bound for all scales, without a cutoff or polylog factor.

For lower bound take real h=h_* and δ=h^(1/b). For large n, δ/h→0 because b<1. Poissonize the sample with intensity n/2 on the unit cube. There are Θ(h^-d) *full* h-grid cells inside the cube (ignore the boundary strip). In each, place at least c_d(h/δ)^d disjoint microcubes of side δ/2, aligned and entirely contained in that cell. Their independent Poisson counts have mean λ=(n/2)(δ/2)^d, with λ→0 because n δ^d=n^((b−1)/(1+b)). The probability a given cube has at least two points is between c λ² and C λ² for large n. If two points are in one microcube, both have a genuine neighbor of L∞ distance ≤δ/2 and therefore widths <h<2h; the parent grid cell is eligible. Since

    (h/δ)^d λ² ≍ n² h^d δ^d = 1,

each parent grid cell has a probability bounded below by a positive constant of containing at least one such microcube. These success events across the disjoint parent cells are independent under the Poisson process. The variance bound (or Chernoff) implies at least c h^-d such cells with probability tending to one, since h^-d→∞. The actual cumulative Q_h dominates them. Couple the Poisson finite sample with n iid points by a shared iid sequence and an independent Poisson count; with probability tending to one the count of rate n/2 samples is ≤n. The eligible-cell event is inclusion-monotone, so Q_h of the fixed n sample is at least the Poisson count on that coupling event. The deterministic packing lower bound gives E_n≥c h^-d=c n^(2b/(1+b)) with probability tending to one, and hence the expected lower bound. Markov on the upper expectation gives the typical logarithmic exponent (also dependency B applies).

For b≥1 all nearest-neighbor distances are≤1, so R(x,P)≤min_(z≠x)||x−z||∞. At any shape point θ, at most one selected center from each of the 2^d orthants centered at θ can have its *open* box contain θ. Indeed if two x,z are in the same orthant, then

    ||x−z||∞ ≤ max(||x−θ||∞,||z−θ||∞)
               < max(R(x,P),R(z,P))
               ≤ ||x−z||∞,

a contradiction. Assign zero coordinates consistently to one side so the orthants partition. The argument is strict because the windows are open. Thus each chosen shape hits at most 2^d demands, n/2^d≤E_n≤n deterministically. This proves the coefficient-one exponent regime and completes the example. We do not claim the same constant lower for closed boxes at the equality boundary; the exponent theorem applies to box sandwiches without needing that specific orthant argument.

## 7. Dependencies and remaining scope

A. “Fixed-arity iid semialgebraic pattern occurrence admits a semialgebraic power surrogate”, c4_finite_pattern_probability_final/proof.md: includes the log-volume surrogate, a finite descending-cardinality pattern degree trimming, conditional second moments and exact distinct-index treatment. 
B. “A monotone iid power-law principle”, c4_monotone_mean_typical_exponent_final/proof.md: gives the mean-to-typical reduction in the stated regimes.

Both dependencies have independently frozen manifests. This application does not assume arbitrary feasible windows possess a minimum-of-finitely-many-role width structure, nor that all shape spaces admit fixed-axis box sandwiching. In physical C4, palette windows can be intervals with endpoints controlled by finite local circuits and by global stock constraints, but identifying exact box-compatible charts for all such windows is further work. This theorem therefore strengthens the actual outsider-dependent substantiated region of the conjecture without asserting the unrestricted C-R1–C-R4.
