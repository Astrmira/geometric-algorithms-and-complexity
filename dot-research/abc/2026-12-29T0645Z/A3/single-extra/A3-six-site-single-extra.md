# A3 | Six-site lower bound for the residual-plane repair, and why the baseline jumps

**Scope.** Undirected Euclidean strict navigation on six distinct strictly convex stations. A comparison that ties the current distance does not pay for a step. U is the minimum total purchased length, C the noncrossing minimum. F is the intersection of all feasible edge sets and W0 its length, exactly as in Chapter 19. This complements the A3 residual-plane √2 upper bound; it is **not** an improvement on the larger lower bounds in the unrestricted crossing class. The previously printed first six-site example buys two nonforced edges in its unrestricted optimum; here it buys just one.

**Theorem.** There is a family in which the unique unrestricted optimum is F plus a single chord, yet (C−W0)/(U−W0) tends to 2/√3. One may resolve its sole distance-order tie by an arbitrarily small outward perturbation, giving individually strict orders at every target. The unique optimal graphs, plane and unrestricted, remain the same. The *actual additive premium C−U is unchanged*, whereas the residual ratio in the perturbed family tends only to 3/(1+√3). In the perturbed family the unrestricted optimum still has noncrossing residual edges. These limits are lower bounds for the corresponding suprema, not upper bounds or claimed sharp constants.

**Construction.** Choose ε>0 sufficiently small and let h=(1−2ε)/√3. For r either zero or one, take the following six stations in the listed cyclic order:

    0=(-ε−2h−rε², h−2ε),   1=(-1,0),    2=(ε,−h),
    3=(1,−1/2),                4=(1,0),     5=(−ε,h).

Station 0 is perturbed outward for r=1. With r=0 the vector 5→0 is a right-angle rotation of 5→2, so 50 and 52 have exactly equal length. For any sufficiently small fixed ε one can likewise resolve the tie by an arbitrarily small positive outward x-shift: the strict comparisons away from this single tie have a positive finite margin.

**Exact sign and row check.** For each target t the following lists give increasing distance to t, including t itself. Parentheses denote a tie. The nonzero leading coefficients at ε=0+ are taken before signs; do not substitute ε=0 and break its additional ties arbitrarily.

    target     sites in increasing distance
      0        0,1,5,2,4,3
      1        1,0,5,2,4,3
      2        2,3,5,4,1,0
      3        3,4,2,5,1,0
      4        4,3,2,5,1,0
      5        5,(0,2),1,4,3 when r=0;   5,2,0,1,4,3 when r=1.

These six rows are also a short reproducible algebraic certificate: scale positions by six, subtract squares in Z[√3][ε], and read the first nonzero coefficient. For opposite signs of a,b the sign of a+b√3 is sign(a)sign(a²−3b²). Every oriented determinant on an increasing triple is positive by the same computation, certifying strict convexity. The companion replay checks all sign entries and determinants with integer arithmetic. F is the union of singleton demand rows: a singleton is compulsory, and if no row is the singleton {e}, purchasing every edge except e remains feasible. Equivalently, one buys all sites tied as nearest distinct to each target.

For r=0 these rules give F={01,05,23,25,34}. With those edges purchased, the six unpaid demands reduce to only two kinds of available purchases:

    1→2,3,4 : {12,13,14,15}
    4→0,1,5 : {04,14,24,45}.

Their only common purchase is 14 (length 2). Buying two edges without 14 costs at least |15|+|24|: the target-1 order gives 15 shorter than 12,13, and the target-4 order gives 24 shorter than 04,45. By construction |15|=|24|=L=√((1−ε)²+h²)→2/√3>1. Hence 14 alone is strictly cheapest. For plane routing 14 crosses the forced 25. The separate cheapest representatives 15 and 24 are compatible with one another and with F (nested chords or a common endpoint). Therefore the unique unrestricted and plane minima add 2 and 2L to W0, respectively.

For r=1 only 05 leaves the forced set, and the two kinds of unpaid demands just listed persist. Two more distinct unpaid row types appear: {05,15} (5→0,1), and {02,05} (0→5). In an optimum that omitted 05 the second type would require 02. Exchanging 02 for 05 cannot lose any unpaid demand above, since no other distinct row type mentions 02. The swap is strictly cheaper (target 0) and never introduces a crossing (05 is a hull side). Thus both optima still buy 05; writing B=|05|, we obtain U−W0=B+2, C−W0=B+2L. The two unrestricted residual edges 05 and 14 do not cross. Since B→2/√3, the new ratio tends to 3/(1+√3). In both families C−U=2L−2. The change of residual ratio measures a literal forced-edge baseline effect, even though the optimal graph choices and absolute premium are locally stable. Do not infer the total-weight ratio C/U jumps by the same amount; total weights vary continuously in this perturbation.

**Independent finite control.** The replay separately builds both integer controls (each label is an actual integer station) and checks all 32,768 edge masks for strict navigation and cyclic crossings. It intersects *all* feasible masks to obtain F independently of singleton logic; each candidate length lies in a rigorous interval from integer square roots at 10⁻¹², and the winning upper bound must lie below the next candidate's lower bound. For r=0 exactly 904 masks are feasible, 16 plane; for r=1, 1,144 feasible, 16 plane. With lexicographic edge bits the unique optima are 6801 and 7953 in both. These integer banks have rational h instead of symbolic h and independently realize the claimed comparison cells. The asymptotic family itself is certified by exact polynomials, not by finite extrapolation.

**What remains open.** The single-extra-edge supremum is between 2/√3 and √2 from these two notes. The lower construction uses one target tie to keep both bordering nearest edges literally forced, an explicit limitation. The tie-free example retains a residual-plane optimum with **two** nonforced edges; it is not evidence of a tie-free one-edge construction attaining the larger limit. No full sharp-constant, all-n strict-order, or general A3 algorithm claim.