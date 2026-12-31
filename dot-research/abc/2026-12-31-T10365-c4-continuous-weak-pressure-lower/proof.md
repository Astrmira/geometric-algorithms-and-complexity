# Exact necessary continuous weighted local pressure LP for physical conic palettes

## Result and status

On a fixed C² strictly positively curved planar oval Gamma with iid law comparable to arclength, let E(P_n) be the original full free-SPD pair palette, testing every actual outsider. Put h=n^(-6/5). Fix any finite collection of genuine positive-mass conics, partitioned into common-index groups g as in the earlier physical compatibility and conic pencil theorems (singletons always allowed). Let X be the compact closure of the joint graph of normalized trace-one SPD shape Q and its group indices s_g, with every ellipse round center omitted before taking closure. Circular coordinates are taken modulo one and real indices compactified. Let psi be ANY nonnegative continuous function on X.

We replace the earlier marked subset-packing lower LP by the FULL weighted local covering pressure, with the entire shape graph as its continuous color space. For group g and fixed finite macro index s, the local homogeneous marked interval process on the real line has intensity

    (4/3) ell³ dv d ell × d lambda_(g,s)(m),

where m=(i,{p,q}) is an atom label i in g and an unordered pair of its canonical calibrated endpoint parameters, q=s-p (circle or real sum). The measure lambda_(g,s) is the sum over i of the pushforward of f_i(p)^3 f_i(s-p)^3 dp under p -> (i,{p,s-p}), where f_i is the original retained subprobability parameter density. In particular its total mass is the earlier w_g(s). No independent guard approximation is made at the physical finite-stock level.

A point hit in this local scalar process has BOTH a real microscopic position v and a decorated shape x in X. It may serve an interval with mark m iff (a) v is strictly inside that interval, (b) s_g(x)=s, and (c) the genuine actual limiting double-contact quadratic F_i(Q(x);p,q) is nonnegative on ALL Gamma. Call this weak compatibility. Two requests may share a local hit exactly when both admit the same x and their open scalar intervals have nonempty common intersection. The cost of that hit is psi(x).

For B>0 let H_(g,s,B)(psi) be the optimum cost of covering the local intervals wholly contained in [0,B], and define the homogeneous pressure

    P_(g,s)(psi) = lim_(integer B -> infinity) E H_(g,s,B)(psi)/B.

It exists, is measurable and bounded in s, and includes all temporal overlap constraints, not just marked subset density. The new LP is

    L_wp = inf nu(X)
      over finite nonnegative measures nu on X such that
      ∫_X psi d nu >= ∫ P_(g,s)(psi) ds
      for every group g and every nonnegative continuous psi on X.       (1)

The right integral is over the compact finite scalar sum hull of the group (or its whole circle). This LP is finite and attained. For the actual finite-stock physical cost,

    Pr(h E(P_n) < L_wp - eps) -> 0 for every eps>0,
    liminf E[(h E(P_n))^a] >= L_wp^a for every fixed a>0.                 (2)

The theorem is a genuine all-outsider lower principle. It explicitly allows singular limiting SPD matrices, round lifted coordinates, arbitrary atom contact subsets of positive measure and arbitrary overlap of projected scalar indices. It does NOT assert that this new LP is sufficient for general physical sharing. In the special case of a single continuous group with effectively finite color choices, it is the exact weighted local pressure ingredient rather than the weaker subset LP that the genuine three-atom construction disproved.

## 1. Compact compatibility graph and marked local laws

For each conic atom, fix its compact parameter hull in a canonical chart as in the preceding conic reduction; use the bounded closed contact support of its retained measure (after identifying circle coordinates where needed). Let M_i be the compact unordered pair space of this support, including coincident pairs. M_g is the finite disjoint union over i in g. The actual limiting double-contact quadratic F_i on the compact admissible graph

    s_g(x)=p+q

is the continuous affine-adjusted coefficient formula established in c4_marked_shape_transport_lower_final. For ellipse use the four half-angle factors at double roots, including the round case where F is a multiple of the circle equation; for parabola use the quartic double roots (also valid at Q22=0 in a finite-index limiting fiber); for hyperbola use the positive branch quartic after multiplication by t², with t bounded from zero. Common fixed affine calibration and compact closed graph do not affect continuity. Coincident roots are allowed in these coefficient formulas.

The compact relation W_i consists of (x,m) with m=(i,{p,q}) in M_i, the exact sum-index equality, and F_i(Q(x);p,q)(z)>=0 for every z in Gamma. It is compact: the parameter graph is closed, the coefficient map continuous and Gamma compact. Let W_g be the finite union in X×M_g. It is nonempty over every eligible mark. Namely the normalized chord-normal rank-one endpoint Q_R of the fiber makes F a positive multiple of the square of the line through the two chosen contacts, and a tangent line square for coincident contacts. In the compact joint graph X some lift over Q_R at the required group index exists, by approaching Q_R along the true fiber through nonround SPD matrices; this follows from the explicit projective pencil formulas. Such a chord-normal endpoint depends only on the common index and (for hyperbola groups) the product sign, not on the two origin parameters individually. Thus for each fixed g,s at most TWO lifted shapes x_(g,s,sigma) suffice weakly for ALL origins with sum s. A same-sign group needs only one. The other graph coordinates can be any fixed joint limiting lift. Compactness also permits a measurable choice of these lifts in s: the prescribed Q_R(s) is continuous in its compact real/circular sum chart, and its closed lift graph has nonempty compact fibers. Explicitly fix countable dense centers in X. At each step choose the first closed ball of radius 2^-k from this bank that intersects the current compact fiber intersected with all previously chosen balls. For every fixed finite ball sequence the nonempty-fiber condition is a projection of a compact set and hence closed in s; inductively each chosen ball index is measurable. The nested nonempty fiber intersections have diameters tending to zero, so their unique limiting lift is measurable. Apply this on a finite chart partition if necessary. No global single lift continuous across all other group degeneracies is required.

We use the previous uniform actual marked guarded-window factorial law c4_correlated_two_block_transport_final. That theorem stated it for finite rectangular-origin classifications. It also gives the following full compact-origin marked point-process convergence. For any fixed finite disjoint scalar blocks of scaled bounded lengths and any converging macro centers, the actual marked configurations wholly contained in these blocks converge jointly to the product local homogeneous Poisson processes above, with the full origin marks m recorded; all fixed powers of their contained counts are uniformly bounded. To prove the extension, in each component M_i retain first the symmetric rectangular product partitions in (p,q) with arbitrarily small mesh, grouping a rectangle and its transpose to respect the unordered mark. Rectangular boundary events have zero limiting conditional measure for EVERY fixed s: each endpoint coordinate has a bounded one-variable density on the sum fiber (p has density f(p)^3 f(s-p)^3, and q is its translation/reflection). Thus the previously proved uniform factorial limit is available for these finite coarse marks. Any continuous test function of finitely many marks can be uniformly approximated by its values on representatives of the coarse cells, because the mark hull is compact. The total count moments give uniform integrability and tightness, so the finite coarse jointly marked limits imply the full compact-origin limit. Endpoint continuity follows as in the prior proof from continuous start and length coordinates; empty intensity and conditional-density zeros cause no difficulty.

We use these laws for the Poissonized independent labeled retained sample of mean n. We give the main lower proof there and then transfer (2) to the fixed-size iid physical cost by monotone coupling. No fixed-size cross-atom independence or binomial marked local limit is needed.

## 2. Local pressure is finite and genuinely measures temporal coverage

At fixed s a finite local configuration has finitely many positive open intervals and compact marks; with probability one all its endpoints are distinct. One local hit can serve any nonempty subset of these intervals exactly if they have common open intersection and its one shape is weak-compatible with every mark in the subset. Since any cover can assign each demand to one of its hits and discard unused hits, the optimum is the minimum over the finite set of partitions of the interval identities into nonempty clusters with common open intersection. For each cluster minimize psi(x) over the common compact weak fiber of its marks (ignore infeasible clusters). This compact minimum exists whenever feasible. The rank-one endpoints from §1 ensure feasibility for individual marks, so the total minimum exists.

For adjacent scalar subblocks, the local pressure cost of covering all contained intervals is at least the sum of the costs of the intervals fully contained in the subblocks separately: an open interval wholly in one subblock cannot be hit by a position in the other; a point on their common cut hits no contained interval. Conversely combine optimal subblock covers and put at their common cut one hit of each of the at-most-two universal weak shape lifts from §1. Every interval crossing the cut strictly contains it, except endpoint-equality null events. These hits serve all crossing requests, even if their marks differ very strongly. Thus, by stationarity, if A_B=E H_(g,s,B)(psi),

    A_B+A_D <= A_(B+D) <= A_B+A_D+2||psi||_infinity.        (3)

A unit block contains expected number lambda(M_g)/15 (integrate (4/3) ell³(1-ell) d ell, giving 1/15). Bounded densities and compact origin hulls give a uniform bound on lambda(M_g). Hence A_1 uniformly bounded by C||psi||, and subdivision into unit blocks plus universal cut hits bounds A_B/B uniformly for B>=1. Integer superadditivity gives the limit and supremum

    P_(g,s)(psi)=sup_(B=1,2,...) A_B/B.

For example, writing N=kB+r and applying the lower half of (3) repeatedly proves liminf A_N/N>=A_B/B for each integer B; the matching limsup never exceeds the supremum. The upper half also gives 0<=P-A_B/B<=2||psi||/B for integer B. The use of shared positions and entire mark configurations is essential here; replacing (3) by separate packing bounds for mark subsets would lose the pressure obstruction already realized by the physical three-atom example.

For each g the total pressure can be dominated by a simple finite measure. Separate all requests into their one or two preferred-sign classes as in §1, cover their scalar intervals optimally as unmarked interval processes using the corresponding universal shape x_(g,s,sigma), and union the results. The exact unmarked Poisson renewal theorem gives

    P_(g,s)(psi) <= c_* sum_sigma w_(g,s,sigma)^(1/5)
                                         psi(x_(g,s,sigma)),

with c_*=(15^(1/5) Gamma(6/5))^(-1). This uses the actual homogeneous Poisson process after thinning by its origin signs; its unmarked intensity is exactly (4/3) w_sigma ell³. All w_sigma are bounded with compact scalar support. Integrating and summing these measures over all finitely many groups gives a finite nonnegative measure on X feasible for every inequality (1). This proves LP finiteness. Attainment follows because a minimizing sequence of finite measures with bounded masses on compact metric X has a weakly convergent subsequence, all continuous-weight inequalities are closed, and the total mass is the integral of the constant continuous function one.

## 3. Continuous soft local optimization and its hard limit

Fix a compact metric on X and M_g, and the sum product metric on X×M_g. At fixed B,t and finite local configuration of intervals and origin marks m_j, define the soft cost for a possible nonempty cluster C of intervals with common open intersection by

    c_K(t,(m_j)_(j in C)) =
        min_(x in X) { psi(x) + K[d(s_g(x),t)
                           + max_(j in C) d((x,m_j),W_g)] },

where K>0, t lies in the actual compact finite scalar macro hull, and the scalar metric is that of the compactified line or circle. Distances are continuous; W_g is compact nonempty. The bracket is uniformly continuous on compact variables. Taking its minimum over compact X produces a continuous function of t and all marks (the difference of minima is bounded by the uniform difference of the objective functions). Let H^K_(t,B)(psi) be the smallest total cluster cost over partitions into clusters with common open intersection. For any fixed finite number of windows with distinct endpoints the possible interval partitions are locally constant under perturbing the endpoints, since intersection is exactly the strict inequality max(left endpoints)<min(right endpoints). Therefore this cost is a continuous function of the full marked configuration and t at every finite configuration with distinct endpoints, allowing the number of windows to vary in the usual finite point-process topology (away from block boundaries). In particular it has almost-sure continuity under every limiting Poisson law. Uniform bound

    0 <= H^K <= N_B(||psi||+C K)                             (4)

follows by singleton partitions and the compact diameter bound, where N_B is contained interval count. Thus one-/two-block weak convergence and uniform higher count moments imply convergence in expectation, and of products of two such costs for disjoint blocks. There is no claim that the hard compatibility cost itself is continuous.

In the limiting homogeneous configurations at macro s=t all marks have the correct sum t. The soft costs increase monotonically in K and are no larger than the hard cost H: use any hard feasible partition and its minimizing shapes. Conversely, take any sequence K->infinity and minimizing partitions/shapes. Passing to a subsequence, the partition stabilizes (there are finitely many) and the finite list of minimizing x converges by compactness. Their total soft costs are bounded by H, which is finite by §2; nonnegative penalties therefore tend to zero. The limiting shapes have s_g(x)=t and W_g membership for every assigned mark. By continuity of psi their total cost is at least H, whereas it is at most the liminf of the soft costs. Thus

    H^K_(t,B)(psi) ↑ H_(g,t,B)(psi) almost surely.             (5)

This proves measurability of the expected hard costs as functions of t: the soft costs are measurable, and the local Poisson intensity kernel depends measurably (indeed weakly continuously on the compact full mark space) on t. For weak continuity, test a continuous mark function and use uniform continuity under shifting q=t-p, together with L¹ translation continuity for the bounded density f^3; where the chart wraps split the fixed circle or use its periodic metric. The local count distributions and continuous soft functional also give continuity of expected soft costs by (4). Monotone convergence in (5) establishes measurability of A_B, and the countable integer supremum then gives measurability of P. The boundedness required for the integrals in (1) was proved in §2.

## 4. All actual useful narrow-window selectors approach the compact weak graph uniformly

Consider an actual finite stock, Poissonized or fixed-size, sampled from the whole Gamma. Stock density in Gamma tends to zero mesh in probability: cover the compact curve by finitely many arcs of any prescribed positive size, each has positive probability mass by arclength comparability; a union bound on the probability that any is empty gives the assertion. With probability tending to one every actual stock point lies in only one of the listed positive conic atoms, since distinct nondegenerate conics meet in a finite set of arclength zero (points on no chosen atom are allowed).

Fix B independent of n. Every real retained guarded nonadjacent pair with scalar window length at most Bh has all FOUR retained nearest half-gaps at most Bh, by the exact scalar window description. If an actual SPD shape Q serves this pair against the ENTIRE actual stock, use the equal-boundary strict outsider criterion from the earlier physical decomposition: pair-specific affine terms give zero at both chosen points and positive value at every other stock point. Its scalar index s_g(Q) is in the open retained window. The exact four-root formula identifies its affine coefficients from Q and the two chosen roots plus two extra roots strictly inside the two retained guard intervals. These four roots converge to two doubled roots whenever h->0, uniformly on this compact parameter hull, even if the two selected endpoints approach one another. Normalizing physical trace one bounds the quadratic coefficients, and the established explicit coefficient formulas bound all affine coefficients uniformly and make them continuous under passage to the closed joint graph. Hyperbola parameters remain away from zero; ellipse lifts are the continuous double-root formula. If a shape is round for some OTHER ellipse group, fill the undefined coordinate with any compatible joint graph lift; for its own served guarded group a round shape cannot serve such a pair, by the exact four-root criterion. A sequence of round centers possibly used with other groups still has an allowed graph lift, with all defined indices retained, by the definition of X as closure and continuity of those indices at the matrix.

It follows that uniformly over every such actually served narrow-window pair, every such serving shape x in the graph, and any choice of its admissible lift,

    d((x,m), W_g) -> 0 in probability,                       (6)

where m is the actual selected pair's retained origin mark. Here "uniformly" means the supremum over all of them on the finite stock, with zero for an empty set. Proof by contradiction: if some sequence with h->0 and increasingly dense actual stocks has distance bounded below by eps, compactness extracts a subsequence of its serving shapes and selected origins converging to x,m. Open-window index membership and small gaps give s_g(x)=p+q. The four-root formula gives uniform convergence of the selected equal-boundary polynomial on Gamma to F_i(Q(x);p,q). Every approximating polynomial is nonnegative on its entire increasingly dense stock (zero at the selected endpoints); uniform convergence and density imply the limiting F is nonnegative on all Gamma. Hence (x,m) lies in W_g, contradicting the positive distance. This deterministic compactness argument applied on the probabilistically dense-stock event proves (6). It does not assume the true guards of the FULL stock lie on that atom: necessity only uses retained guards, and the full-stock outsider constraints enter via the density/limit argument. Nor does it assume coalescent marks have strong finite extension; weak compactness covers such limits.

Actual local block use will require s_g(x) in a block [t,t+Bh]; its distance to the block macro start t is at most o(1) uniformly (circle or continuous compactified finite-index metric), independent of the pair. Combine this with (6) into a nonnegative random epsilon_n->0 in probability uniform for all served pairs in all such blocks of the fixed group and B.

## 5. Sliding-block lower inequalities preserve arbitrary weights and avoid discontinuous macro Riemann sums

Fix g,psi,K,B integer. For every finite macro t in its compact scalar hull J_g (the circle case has period one), consider all actual retained marked guarded windows wholly contained in the physical block [t,t+Bh], using its proper short circular lift as needed. Scale them by h relative to t and evaluate the soft cost F_n(t) of §3 with macro t. Thus F_n(t) is a random nonnegative measurable function, bounded by the contained count times the fixed constant in (4). All such windows have length<=Bh, so §4 applies simultaneously for all t.

Take ANY actual valid physical palette of finite shape count E, normalize and lift its shapes x to X. Assign each contained pair request to one of its actual serving shapes. The scalar index of that shape lies strictly inside the request window, hence inside the block; all requests assigned to the same one have a common open intersection at its index. Therefore their cluster is a permissible local partition in the soft problem, ignoring unused shapes. By §4 its soft penalty is at most K epsilon_n uniformly for the nonempty cluster, not once per assigned request (we used the MAX of relation distances). Consequently, simultaneously for every t,

    F_n(t) <= sum_(palette x: s_g(x) in block(t)) [psi(x)+K epsilon_n].

Integrate t over J_g. For every finite index s_g(x), the set of block starts t for which it lies in the block has length at most Bh (exactly Bh on a whole circle for sufficiently small h), and infinite compactified indices have no such memberships. Thus divide by B to obtain

    (1/B) ∫_(J_g) F_n(t) dt
            <= h sum_(palette x) psi(x) + K epsilon_n h E.                (7)

This deterministic sliding-window integral inequality is the key to avoiding any assumption that the hard pressure is continuous in macro s or that a particular representative point in a macro bin gives its mean.

We show

    ∫ F_n(t) dt -> ∫ E H^K_(t,B)(psi) dt
       in L² for Poissonized n.                                         (8)

For each fixed t the full marked one-block law in §1 and soft continuity from §3 give convergence of expectation, by uniform higher contained count bounds. For almost every pair t,t' with t≠t', the two physical blocks are disjoint for sufficiently large n. Their local marked configurations converge jointly to independent limiting records by the two-block law, even though original point samples are reused. Soft continuity and count moment bounds imply convergence of the expected product to the product of expectations. Uniform bounded moments of N_B over t and Cauchy–Schwarz give a uniform absolute bound on all these expectations/covariances, including the overlapping-block strip. Integrate the pointwise limits by dominated convergence; Fubini is valid by those bounds. The variance of the integral tends to zero and its mean tends to the asserted value. This proves (8), without any needed rate. The same proof works on the circle; the diagonal and boundary lift choices have product measure zero.

By the established universal physical palette bound on this C² oval, h E(P_n) has uniformly bounded moments of every fixed order for Poissonized stocks as well (condition on total Poisson count and use the iid n bound with (N/n)^(6/5), whose moments are bounded). In particular it is tight. Hence for an optimal actual palette the final error K epsilon_n h E in (7) tends to zero in probability for fixed K. More generally the same holds uniformly for all valid palettes with hE bounded.

Combining (7) and (8), for every fixed group and nonnegative continuous weight psi,

    h sum_(optimal palette x) psi(x)
       >= (1/B) ∫ E H^K_(t,B)(psi) dt - o_P(1).

First choose K arbitrarily large at that fixed B. Monotone convergence by (5) gives that, for every positive error tolerance, the right integral approximates ∫ A_B(t)/B to within that tolerance. Next choose integer B large; the uniform cut-error estimate from (3) gives convergence to ∫ P_(g,t)(psi) dt. Equivalently the same conclusion follows by bounded dominated convergence from the integer pressure limits. We conclude for each fixed g,psi and every eps>0

    Pr( h sum_(optimal palette x) psi(x)
          < ∫ P_(g,t)(psi) dt - eps ) -> 0.                (9)

The event statement is uniform over choices of optimal palette: (7) is pathwise for every palette, (8) is entirely stock-based, and hE(P_n) itself is their common count. Thus there is no measurability issue from selecting a particular optimal palette.

## 6. From finitely many tested inequalities to the full LP and fixed n

Let L=L_wp. Fix eps>0; if L<=eps then (2) is immediate. On compact X the set of finite nonnegative measures of total mass at most L-eps is compact in the weak topology. No member satisfies all inequalities (1). For every such measure at least one pair (g,psi) has a strictly positive violation. The sets of measures with a positive violation for a fixed pair are open since psi is continuous. A finite subcover exists on this compact mass-bounded set. Equivalently, for finitely many pairs (g_j,psi_j), the maximum of their violation amounts is a continuous positive function there and has a fixed positive minimum delta. Thus by the simultaneous finite collection of (9), with probability tending to one the empirical shape measure h sum_x delta_x of ANY optimal actual palette cannot lie in that mass-bounded set. This proves the first assertion (2) in the Poissonized case. The moment liminf follows directly for any a>0 by bounding E[(hE)^a] below by (L-eps)^a times the probability of being at least L-eps, and letting eps decrease to zero.

For fixed-size iid n, the full physical palette E is inclusion-monotone: if one deletes stock points, every surviving pair previously served still has its chosen points inside and its remaining outsiders outside the same pair-specific ellipse, so the same shape bank suffices. Couple an iid infinite sequence with independent Poisson count N of mean (1-delta)n for fixed delta in (0,1). With probability tending to one N<=n (ordinary Poisson concentration); on that event E(P_n)>=E(P_N). The Poissonized lower just proved, at its actual scale ((1-delta)n)^(-6/5), gives liminf in probability for h E(P_n) at least (1-delta)^(6/5) L. Let delta->0 after n->infinity. This proves the stated fixed-n (2), including all moment lower bounds. No individual labeled-mark window monotonicity is used for the physical lower transfer.

For countably many genuine conic atoms, every finite grouped collection gives a valid (2). The supremum of these finite LP values is therefore also a lower bound on the normalized liminf in probability (and in fixed positive moments), regardless of the other atoms. We do not assert existence or sufficiency of one infinite-group optimizing measure here.

## Dependencies and novelty boundary

- c4_conic_atom_leading_decomposition_final: true guarded conic scalar windows, four-root sufficiency/necessity, physical inclusion monotonicity and actual outsider control;
- c4_marked_shape_transport_lower_final: compact joint graph, exact continuous limiting physical double-contact quadratics;
- c4_weak_strict_contact_local_pressure_final: genuine weak fiber endpoint shapes and their rank-one compatibility;
- c4_correlated_two_block_transport_final: uniform actual retained marked factorial local laws and two-disjoint-block asymptotic independence;
- c4_uniform_circle_all_moments_final and the later conic renewal packages: unmarked pressure c_* and universal physical moment bounds (as cited in the conic decomposition).

New here are the full continuous weighted local cover pressure on the actual shape graph, its genuine necessary LP for arbitrary singular limiting measures, and the sliding-block soft-compatibility proof. This proof never relies on hard-cost continuity, selected shapes being independent of origin marks, or an unjustified finite representative macro grid. It leaves the corresponding general physical sufficiency theorem open.
