# Locally rational-polyhedral moment spectra for finite-witness geometric repertoires

## The theorem

In the finite-witness outsider-minimum box-sandwich model of dependencies B and C, let E_n=E(P_n) be its repertoire cost for any fixed k-demand arity. For every real q>0 the moment power exponent

    Λ(q)=lim_(n→∞) log E[E_n^q]/log n

exists. More strongly, on any bounded interval 0<q≤Q (Q fixed), there are finitely many pairs of rational numbers (a_j,g_j), independent of q on that interval, with 0≤a_j≤A and g_j≤0, such that

    Λ(q)=max_j (q a_j+g_j).

In particular the spectrum is convex, locally finite piecewise affine with rational slopes, intercepts and (nontrivial) breakpoints. At rational q its value is rational. Format bounds for the finite slope denominators and line descriptions depend only on the geometric format and an upper bound Q. A uniform global number of breakpoints over arbitrarily large q is **not** asserted.

Moreover, if β=α_typ is the rational typical exponent from C, then there exists q_0>0 such that

    Λ(q)=qβ   for 0<q≤q_0.

Thus a whole positive range of sufficiently low moment powers sees only the typical exponent, although higher moments can have strictly larger power (including the actual C-R1 mean counterexample). This is a statistical law for genuine outsider-correlated min-width geometry, not a claim for arbitrary semialgebraic outsider selection.

## 1. Higher powers of expected saturation via independent probe products

Fix an integer r>Q; the probe count exponent r is here an independent fixed integer, not the original k-demand size. Choose an integer A>0 so large that A(r−Q)>kr+2 and A≥k+1. For t∈[n^(−A),1] write

    S_r(n,t)=E[min(1,t E_n)^r].

In dependency C the first saturation used cumulative eligible-cell counts Q_h and independent probes in the union U_h of neighborhoods of eligible centers, where H=∏ h_j and H Q_h≤vol U_h≤3^p H Q_h. Extend that argument as follows. Put a=t/H, N=max(1,a); choose **r independent probe groups**, each floor(N) uniform points in the fixed Ω and each independent of the stock. Conditional on the stock, the events that different groups hit U_h are independent (but the eligible demands themselves need not be independent). If p_hit(P) is one group's conditional hit probability, the probability all r hit is p_hit(P)^r. The conditional comparison of C gives

    [min(1,a)]^r p_hit(P)^r ≍ min(1,t Q_h(P))^r.

The joint probe event is still a finite existential semialgebraic pattern: for each probe group choose one probe θ and one eligible demand anchor within h plus its finite outsider witnesses. The r selected demands and their witnesses may share stock indices across groups. Split all such stock roles into finitely many allowed partitions, merge repeated roles and require distinct sample indices across different role blocks, leaving each probe group separate. The total pattern arity is bounded by r times the original fixed witness-arity sum plus r probe roles. C's mixed polynomial color count theorem applies: stock colors have count parameter n, each probe its parameter N≤n^(pD0) on the width cutoff h∈[n^(−D0),1]^p. All dimensions and polynomial descriptions are fixed. Taking max over finitely many relation surrogates and multiplying by the semialgebraic [min(1,a)]^r≤1 yields a semialgebraic s_r(n,h,t)∈[0,1] comparable up to powers of L_n=1+log n to E[min(1,tQ_h)^r], with arbitrarily small uniform polynomial additive error on the upper side.

The deterministic packing lower gives E≥c Q_h, so S_r≥c' E[min(1,tQ_h)^r] for each h. For upper on the width-good event E≤Σ Q_h over m_h=O(L_n^p) actual dyadic scales,

    min(1,t E)^r ≤ (Σ_h min(1,t Q_h))^r
                   ≤ m_h^(r−1) Σ_h min(1,t Q_h)^r.

Choose D0 (via the finite-witness radius tail of B) making the bad event O(n^(−Ar−3)), and choose the pattern error arbitrarily smaller than n^(−Ar−3). Define

    F_r(n,t)=max(t^r, sup_(h∈[n^(−D0),1]^p) s_r(n,h,t)).

It is semialgebraic with fixed format, valued in [t^r,1], F_r(n,1)=1. The additive errors are absorbed because F_r≥t^r≥n^(−Ar); powers of L_n only multiply the errors by fixed logarithmic degrees. Thus uniformly on the full t interval,

    c L_n^(−K) F_r(n,t) ≤ S_r(n,t) ≤ C L_n^K F_r(n,t).

This uses identical stock occupancy data for lower and upper and does not rely on decorrelation of demands.

For later optimization replace F_r by its upper semicontinuous envelope in t at fixed n,

    G_r(n,t)=lim_(δ↓0) sup{F_r(n,u):u∈[n^(−A),1], |u−t|<δ}.

This bounded positive function is semialgebraic by least-upper-bound and limit formulas in the real field. It is upper semicontinuous on the compact t interval. Because actual S_r is continuous in t (dominated convergence for each fixed n) and the comparison constants are uniform, the identical two-sided comparison holds with G_r: the upper follows G_r≥F_r; for lower take the limit superior of simultaneous bounds S_r(n,u)≥c L_n^(-K) F_r(n,u). In particular G_r(n,1)=1 as S_r(n,1)=1 and F_r(n,1)=1.

## 2. Moments reduce to a supremum over a bounded semialgebraic curve

For a deterministic e≥1 and real 0<q<r, substitution u=te gives

    ∫_0^∞ t^(−q−1) min(1,t e)^r dt
      = e^q [∫_0^1 u^(r−q−1)du + ∫_1^∞ u^(−q−1)du]
      = e^q [1/(r−q)+1/q]
      = (r/[q(r−q)]) e^q.

Tonelli applies to the nonnegative integrand for E_n. The contribution t≥1 is 1/q because E_n≥1. For t<n^(−A), since E_n≤n^k,

    ∫_0^(n^(−A)) t^(−q−1) S_r(n,t)dt
        ≤ n^(kr) n^(−A(r−q))/(r−q)
        = O(n^(−2))

by the uniform A choice for 0<q≤Q. The remaining integral over [n^(−A),1] is at most A log n times

    M_S(n,q)=sup_{n^(−A)≤t≤1} t^(−q) S_r(n,t).

Conversely E[E_n^q]≥M_S(n,q) exactly: for every e,t, t^(−q)min(1,te)^r ≤ e^q since u^(−q)min(1,u)^r≤1. Also M_S≥1 at t=1, so the bounded tails are absorbable. Hence for each fixed q∈(0,Q],

    M_S(n,q) ≤ E[E_n^q] ≤ C_q (1+log n) M_S(n,q).

Comparison with G_r yields the same exponent (if it exists) as

    M(n,q)=max_(n^(−A)≤t≤1) t^(−q) G_r(n,t).

Here the maximum is attained because the integrand is upper semicontinuous on a compact interval. We do not assume t^q is semialgebraic for irrational q. Instead the set of candidates for this optimization is semialgebraic with q as an ordinary real parameter.

## 3. A fixed-format candidate set independent of exponentiation by q

Write G=G_r. For each n the one-variable semialgebraic function G(n,•) admits a finite partition into intervals on which it is C^1 and boundary points. This follows from semialgebraic cell decomposition/one-variable monotonicity. There is a uniformly finite semialgebraic boundary set B(n) containing both interval endpoints n^(−A),1 and all points without a neighborhood on which G(n,•) is C^1. To see definability directly, existence of a finite derivative is a first-order real limit formula; a neighborhood with continuous derivative is likewise first order. The complement points are finite by the one-variable semialgebraic smooth-interval decomposition, and the number is uniformly bounded in a fixed semialgebraic family. On the open smooth locus the derivative G_t is semialgebraic.

For fixed n,q define on that smooth locus the (possibly empty) semialgebraic zero set

    Z(n,q)={t: t G_t(n,t)=q G(n,t)}.

The ordinary real parameter q only multiplies G, so this has fixed semialgebraic format even for irrational q. A maximum of t^(−q)G at an interior C^1 point has derivative

    t^(−q−1)(t G_t−qG)=0,

hence belongs to Z. If it is not in the boundary of Z relative to the t domain, then it lies in an open interval of Z. On that connected interval the derivative of t^(−q)G is identically zero, so the objective is constant there. At an endpoint, either the domain endpoint or a boundary point of Z, upper semicontinuity guarantees objective value at least its one-sided limit, hence also a maximum. Therefore every maximum value is attained in the finite set

    K(n,q)=B(n) ∪ boundary_(t domain) Z(n,q).

This set is semialgebraic and each fiber finite with a uniform bound, because boundaries of one-dimensional semialgebraic sets are finite. No nonalgebraic condition was used to form K. If Z is the entire smooth interval, its endpoints are already included via the boundary or B; if Z is empty, only B remains. The domain is compact and B nonempty.

Enumerate K by increasing t as functions t_i(n,q), i=1,...,J for a fixed uniform bound J on its cardinality, using t=n^(−A) as filler when a rank does not exist. The rank definitions are fixed first-order formulas, so every function is semialgebraic in n,q. All values lie in [n^(−A),1].

For any fixed real q>0, positive univariate semialgebraic growth gives

    t_i(n,q) ≍_q n^(−a_i(q)),  a_i(q) rational, 0≤a_i(q)≤A.

The reduced denominators of all a_i(q) are bounded by one fixed format-dependent integer D_* independent of q: specialize fixed semialgebraic graph formulas and apply the uniform polynomial degree/Puiseux leading-order bound (zero specialized polynomials are discarded as usual). Let \mathcal A be the finite set of all rationals in [0,A] with denominator≤D_*. It contains every a_i(q) for every q under consideration. This fixed set may contain unused candidates, which will not harm equality.

## 4. Rational affine spectrum

For every a∈\mathcal A, the univariate path n↦G(n,n^(−a)) is semialgebraic because a is rational. It is positive, ≤1 and bounded below by n^(−Ar), so its logarithmic power exists as a finite rational g_a≤0:

    G(n,n^(−a)) ≍ n^(g_a).

If t_i(n,q)≍_q n^(−a) with a∈\mathcal A, then the two t values differ by bounded positive constant factors for large n. Actual saturation has the corresponding constant-factor stability, since for any c'>0 and x≥0,

    min(1,c' x)^r / min(1,x)^r

when denominator positive lies between min(1,c'^r) and max(1,c'^r). Thus S_r(n,t_i) and S_r(n,n^(−a)) are comparable up to fixed constants depending on q, and their G comparands up to the existing logarithmic powers. Hence

    log G(n,t_i(n,q))/log n → g_a.

The maximum is over finitely many candidate functions, so for fixed q its upper exponent is at most max_(a∈\mathcal A)(q a+g_a). Conversely all points t=n^(−a) for a∈\mathcal A belong to the allowed domain; they are valid evaluation points even if not in K. Thus M(n,q) is at least max of the finitely many t^(−q)G evaluated there, whose logarithmic exponent is exactly that same maximum. We conclude

    lim log M(n,q)/log n = max_(a∈\mathcal A)(q a+g_a).

The moment comparison in §2 proves the asserted formula for every real q∈(0,Q]. The lines have rational slopes and intercepts, so all their finite intersections (unless parallel) are rational. This is a finite polyhedral spectrum on every bounded positive q interval, despite the fact that for irrational q the objective is not itself semialgebraic; the semialgebraic critical point equation and saturation scale stability are the key. No limiting choice of rational q values or analytic continuation is used.

## 5. Low moments exactly follow the typical exponent

Dependency C proves the deterministic typical exponent β for this class via the first saturation threshold. For any a<β, convergence in probability implies E_n≥n^a with probability tending to one, hence S_r(n,n^(−a))→1. For any a>β rational, C's upper threshold proof gives polynomial decay for S_1(n,n^(−a)), hence also for S_r since 0≤min(1,tE)≤1. In particular for a∈\mathcal A, g_a=0 for a<β, and g_a<0 for a>β. At a=0 we always have g_0=0 (if needed enlarge the finite set by 0, an allowed path), so zero-intercept lines exist.

Let a_0 be the largest a among the finitely many lines with g_a=0. We know a_0≤β. For sufficiently small positive q, all lines with g_a<0 lie below the line q a_0 because their intercepts are strictly negative and the slope set is finite. Therefore the formula of §4 implies Λ(q)=q a_0 for such q. On the other hand for any δ>0, typical convergence gives E[E_n^q]≥n^(q(β−δ))(1−o(1)), hence Λ(q)≥qβ. Therefore a_0=β and Λ(q)=qβ on a nontrivial interval of positive q. This also shows the critical small-moment slope β is actually represented in the finite rational slope list, rather than only approximated by an unbounded family of candidate exponents. The case β=0 is included.

In the explicit free-parameter extreme-outsider example (dependency D) the same direct minimum integral gives for any fixed real q>0

    Λ(q) = max(kb q, k q+1−1/b).

Indeed the conditional packing/cover moments are comparable to min(n,T^(-b))^(kq): for q≥1 use Jensen on the occupancy lower; for 0<q<1 use the conditional Chebyshev lower when the occupancy mean is large, and the trivial cost≥1 when it is bounded. The integral then has the same split at T=n^-1/b as D, with a=bkq. The two lines meet at q_c=1/(kb), where the actual moment has a Θ(n log n) correction. This illustrates a concrete rational kink separating typical geometry from dominance by a rare global outsider. The theorem does not claim every moment spectrum has only one such kink.

## 6. Scope and dependencies

A. c4_finite_pattern_probability_final/proof.md — fixed-arity pattern occurrence via descending-degree trimming.
B. c4_outsider_min_box_exponent_final/proof.md — finite-witness outsider-minimum box model and cumulative occupancy comparisons.
C. c4_outsider_min_typical_saturation_final/proof.md — mixed polynomial color counts and saturation probes, rational typical exponent for all fixed k.
D. c4_cr1_free_mean_typical_counterexample_final/proof.md — actual original-model mean/typical mismatch, extreme-outside limit law.

This theorem makes no assertion about the unrestricted C-R1a or full rationality conjecture for general free shape parameters, arbitrary asymmetric/curved parameter windows, or outsider constraints not permitting the cumulative positive finite-witness event. It also makes no claim of a uniform global finite number of moment phases for unbounded q. The stronger local-polyhedral statement is proved for the fixed finite-witness geometry class only.
