# Arbitrarily many actual interior points of zero cost: weighted sequence-cover theorem

Let P be any finite actual GP planar stock ordered by x, arbitrary convex hull and interior points. Let every true STRICT interior point have integer cost t_i=0, and all hull vertices arbitrary nonnegative integer costs. Define D(t) exactly main path_dual.md. Then sum_i 2^(-t_i)<=D(t)+1. No assumption on count or arrangement of interior points. This is a true weighted sequence theorem for that cost subfamily, not unrestricted fractional cover with positive interior costs.

n<=2 trivial or previous convex-position theorem. Color leftmost hull vertex L, rightmost U, other true lower/upper hull vertices L/U and every actual interior X. For each i, actual cup through all prior L followed by i and actual cap from i through all subsequent U prove u_i>=#L_before, v_i>=#U_after by strict hull supporting lines, irrespective of i being interior.

Use actual legal integer E,S for D=D(t) from path_dual. For any i<j, insert all strictly intermediate actual interior X indices as a chain between endpoints. Between two consecutive such listed endpoints, every strictly intermediate vertex is an original hull extreme. The endpoints themselves, even if interior in full stock, are actual x-extremes of that subinterval. Hence all vertices of each closed subinterval are convex position: original full-stock hull extremes remain extreme in subsets, subinterval endpoints extreme by x. Thus actual H_{ab}-1=b-a in every subsegment. Sum the legal E_b-S_a>=b-a across consecutive subsegments, noting all inserted interior endpoints have E=S (t=0). We obtain E_j-S_i>=j-i for every i<j. This is exactly the inequality needed, even though H_ij itself may be smaller.

Set a_i=E_i-i,b_i=S_i-i. Then ordered b_i<=a_j plus t>=0 gives nondecreasing integer k_i with b_i<=k_i<=a_i. Individual rank bounds
    alpha_i=-1-U_before(i)-X_before(i) <= a_i,
    gamma_i=D-n+L_after(i)+X_after(i) >= b_i
are both nonincreasing. Use constant-cut interval-intersection argument from `../20270102-convex-position-weighted-sequence/proof.md`: every f_i(k)=(alpha_i-k)_+ +(k-gamma_i)_+ has minimizer interval with decreasing endpoints; the acceptable integer intervals f_i(k)<=f_i(k_i) pairwise intersect by monotonicity and k_i order, so common integer k. Thus t_i>=f_i(k) for all i. Put A=-1-k, B=k+n-D, so A+B=n-D-1.

If no X, earlier convex theorem. Otherwise at first actual X index h, cost zero and X_before=0 force A<=U_before(h); at last actual X index g, cost zero and X_after=0 force B<=L_after(g). For all original hull points strictly BEFORE first X, X_before=0, so loss 1-2^-t_i >= 1-2^{-(A-U_before)_+}. If A>=1, select initial global leftmost L and first A U vertices, all strictly before h. Their losses sum at least

    (1-2^-A)+sum_(r=0..A-1)(1-2^{-(A-r)}) = A.

For A=0 the same is trivial; for A<0 use zero >=A. Symmetrically among vertices strictly AFTER last X, X_after=0; choose final global rightmost U and last B L for B>=1; their losses sum at least B (zero for B<=0). These two chosen sets are disjoint, all other point losses nonnegative. Thus total n-sum 2^-t_i>=A+B=n-D-1. This proves claimed W bound.

All steps use actual hull geometry only for supporting chain lower bounds and true convexity of subintervals whose internal points are all hull vertices. Interior cost 0 exactly permits compositional pair inequality across all X without lost fee. This does not justify dropping arbitrary positive interior costs or claiming full fractional dual for arbitrary marginal x; it establishes the weighted primal on the specified cost subfamily. By earlier duality the no-restriction convex case has full fractional equivalence, but restricted interior cost statement alone is not the entire dual.

Exact integer-coordinate controls in shared `verify.js`: multi-interior actual GP stocks have 2 or 3 strictly internal points sampled by positive integer convex combinations of actual parabola hull vertices, all collinear/duplicate-x triples rejected; 56 distinct generated multi-interior stock instances, 37,376 heterogeneous outer cost vectors (interiors zero), exact dyadic W and actual cup/cap subset enumeration + original scan D. Also 90 single-interior stocks/77,184 actual zero-interior-cost vectors. All pass. Analytic theorem all counts, finite checks separate.
