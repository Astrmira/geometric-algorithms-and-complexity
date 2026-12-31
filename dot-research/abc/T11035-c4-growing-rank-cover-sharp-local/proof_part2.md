## 6. Recall the local actual macrofamily and its integrated factorial weights

Fix the local geometric patch of the earlier theorem c4_generic_macro_log_saving_final, for any nonellipse positive-curvature C³ oval. We recall exactly its scope to avoid enlarging the concluded family. Choose separated fixed small arclength arcs I,J and smaller anchor subarcs I0,J0 of positive lengths, a fixed trace-one interior SPD rectangle Omega, and a fixed three-subcell guarding rule at mesh h. Put M=ceil(n^(6/5)), h=1/M, use full consecutive cells and their fixed centers p_i,q_j. A cell active means exactly one point in each left/center/right guard subinterval and no others anywhere in that cell; the actual central point is its representative. Cells in the disjoint arcs use disjoint stock regions. Desired real demands here are all pairs of such active representatives with centers in the two anchor subarcs.

The earlier theorem proved, by exact whole-oval outsider comparison, that for each deterministic shape Q in Omega, the fixed center-strip graph E_Q (|F_Q(p_i,q_j)|<=w h with fixed tiny w>0) implies the actual strict selector for every active edge, regardless of all other outsiders. It has uniformly bounded deterministic degree in both cell sets and O(M) edges. Reference Poisson activity probabilities p_i comparable to M^-1/2, normalizer lambda_Q=sum_E p_i p_j bounded above; on subset Omega' where lambda_Q>=lambda0>0 fixed, every anchor e has a true incident strip S_e subset Omega satisfying |S_e∩Omega'|>=c h. This was obtained using real nonparallel helper root sweep, not an equidistribution assumption. On two shape points in that strip with t-coordinate separation >=M^-1/2, their common graph edges are O(sqrt M); near t-pairs occupy O(M^-1/2) fraction. Fixed-size iid joint exact-three activity of finitely many cells uses the precise multinomial/Poisson correction from that theorem.

Choose r=floor(c_0 log M/log log M) with c_0>0 sufficiently small to meet its high factorial moment proof as well as the abstract lemma and codegree bounds below. For all r>=2 eventually, define D_Q here as actual active edge count (not the geometric determinant), and on Omega' the integrated weight

    W_tot= integral_(Omega') (D_Q)_r/lambda_Q^r dQ.

The preceding factorial moment theorem proved E W_tot<=C. Moreover for each anchor conditional on both cells active, remove all graph edges incident to its two cells, with remaining active count D_(Q,e). It proved the random variable

    Z_e = |S_e∩Omega'|^-1 integral_(S_e∩Omega')
                            (D_(Q,e))_(r-1)/lambda_Q^(r-1) dQ

has conditional mean 1+O(M^-alpha), conditional variance O(M^-alpha), for a fixed alpha>0 (one may take alpha=1/4 with the chosen small constant in the old proof). Thus all except an expected O(M^(1-alpha)) active anchors have Z_e>=1/2, because there are O(M²) candidate anchors each two-cell active with probability O(M^-1). We call these latter anchors factorial-good. All constants fixed for the given patch. Making c_0 smaller preserves the estimates. The old proof also showed, with failure O(M^-J) for ANY fixed J after choosing constant B_J, uniformly

    max_(Q in Omega) D_Q <= B_J log M/log log M.                (4)

This used an h-net of all shapes (O(M²) points), enlarged graph level, bounded-degree matching decomposition and exact fixed-n Bernoulli factorial/Poisson comparisons; no new probabilistic assumption is introduced here. We use those previously proved detailed results directly. They account already for all full-stock guard/outside tests and for dependence of nearby pair demands.

The previous rounding took a fractional measure proportional to W_tot then generic greedy set cover incurred a harmonic factor O(loglog M). To bypass that factor we now convert the same exact factorial weight into a **growing-rank weighted hypergraph** with small pair codegrees on most anchor demands and apply §§1–5.

## 7. Remove nearby active cells and obtain transverse shape-strip intersections

The geometric determinant rank D(p,q)=det(L,L_p,L_q) is nonzero in the local patch. In the shape affine (t,u) coordinates of the earlier construction, F_Q(p,q) is affine in t,u and the derivative F_u never vanishes on the entire small rectangle. Thus for every anchor coordinate pair, its F=0 shape line is

    u = alpha(p,q) t + beta(p,q).

As functions of (p,q), (alpha,beta) form a smooth two-coordinate affine chart of the PROJECTIVE coefficient vector L (the coefficients are its inner products with the three basis matrices of shape-affine coordinates). Indeed one divides by the nonzero u-coefficient and reads the other two ratios. The Jacobian of this projective chart from (p,q) has rank two exactly when det(L,L_p,L_q) !=0: if a nonzero direction of (p,q) had zero derivative of both ratios, its L derivative would be proportional to L, contradicting these three vectors' independence. At the base pair the Jacobian is invertible; shrink the fixed anchor rectangle, if necessary, so continuity makes its Jacobian throughout differ from that at the base pair by operator norm less than half its minimum singular value. Integrating the derivative along the straight segment between any two anchor coordinate pairs (rectangle convex) then yields

    |(alpha,beta)(p,q) - (alpha,beta)(p',q')|
                  >= c |(p,q)-(p',q')|.                       (5)

This is a quantitative local injectivity statement, not merely distinctness of slopes. The earlier local theorem remains valid after shrinking anchor arcs in its first-rank construction; helper subarc in I away from the smaller anchor is unchanged or can be shrunk with positive length. Its lower using all three determinant ranks remains valid since these ranks persist on the chosen small patch. The physical macrofamily conclusion therefore uses these smaller fixed anchor arcs.

We separately discard actual active cells too close to another active cell on the SAME side, with threshold M^-3/4 in its arc arclength coordinate. Mark both members of every such distinct active pair and discard all target anchors touching any marked cell. This is not a restriction imposed by the mathematical shape model; their actual demand cost will be paid separately. Expected number of discarded active demands is O(M^(3/4)). To see this rigorously in fixed-size iid model, the number of possible ordered same-side close cell pairs is O(M * (M*M^-3/4+1))=O(M^(5/4)). For each such pair and any opposite-side anchor cell (O(M) choices), if all three cells are active the pair's discards may create at most two such demands. Their three-cell joint activity probability is O(M^-3/2) by the exact multinomial formula from the previous theorem (three fixed distinct cells in the disjoint arc banks). Thus union/count expectation O(M^(5/4+1-3/2))=O(M^(3/4)) for each side. This counts every discarded demand even if many pairs mark the same cell, requiring no independence conditional on the marked set. Same proof simpler under Poisson. Each such demand can be physically served individually by a narrow guaranteed rank-one interval perturbed to SPD, as in base theorem.

Among remaining real anchor demands, any two distinct e,e' differ in at least one cell center coordinate by >=M^-3/4, because distinct surviving active cells on each side are pairwise so separated; they may share their other endpoint. Thus (5) gives line-parameter distance >=c M^-3/4. For arbitrary Q in Omega where e is incident, its shape narrow strip condition implies

    |u-alpha_e t-beta_e|<=C h,

by the F_u lower bound (affine in u). If e and e' both incident, then

    |(alpha_e-alpha_e') t + (beta_e-beta_e')| <= C h.

Since t bounded in fixed shape rectangle, existence of ANY such common Q implies |beta difference|<=C|alpha difference|+C h. Together with (5) and h=M^-1 << M^-3/4 this forces |alpha difference|>=c' M^-3/4 for large M. Thus the common t values lie in an interval of length <=C h M^3/4; for each t their common u-section has length <=C h. If no overlap it is zero; in either case we obtain a deterministic upper bound for any two distinct remaining real anchors:

    |{Q in Omega': e,e' in E_Q}| <= C h² M^3/4 = C h M^-1/4.    (6)

This holds for their ENTIRE physical-sufficient incidence strips within Omega, not only the restricted S_e strips used for lower degree. It distinguishes the shared true center relation from an arbitrary collection of shapes with high degree. The slope-intercept chart is precisely where the geometric nonellipse rank enters.

## 8. Integrated weights become an actual high-rank cover with small codegrees

On a fixed realized stock, for each Q in Omega' and each r-element subset of its active graph edge identities, assign weight r! lambda_Q^-r dQ to that subset. More rigorously there are finitely many possible subsets of the finite actual cell-edge demand universe; for each subset integrate this weight over the measurable set of Q whose active graph contains it. This yields a finite weighted r-uniform hypergraph on ACTUAL active cell-edge demands (including helper/extra non-anchor edges), with total weight W_tot, since the number of unordered r-subsets times r! is (D_Q)_r. Every positive-weight subset has at least one true Q in Omega' containing all those edges. By the exact physical sufficient incidence rule each such edge can be served by that same Q with its own affine terms, testing EVERY stock outsider. Thus every weighted hyperedge has a bona fide physical realization; no probability space point or fractional set is itself being output as a shape.

For an actual active anchor e, its weighted degree is

    d(e)= integral over Q in Omega' with e active-incident
                    r (D_Q-1)_(r-1)/lambda_Q^r dQ.

On S_e it is incident, and D_Q-1>=D_(Q,e), so lambda_Q upper bound, area lower and the factorial-good Z_e>=1/2 imply

    d(e) >= c_deg h r    for every factorial-good active anchor. (7)

This is the same anchor-integral calculation underlying the old fractional cover, now interpreted as actual hyperedge degree. Let V_good be the factorial-good active anchors that also survive the close-cell discard of §7. We pay discarded close-cell demands and all factorial-bad anchors separately; their expected sum O(M^(3/4)+M^(1-alpha)) is o(M loglog M/log M). There is no need to alter W_tot for these discards: hyperedges can include any undesignated demand, and normalization §5 removes such vertices without damaging retained weighted degrees.

Multiply all weights by 2/(c_deg h r). The resulting total weight W'=2 W_tot/(c_deg h r) has expectation O(M/r), and every designated good anchor has weighted degree >=2.

We bound now the weighted REAL-REAL codegree before dummy normalization, on the maximum event (4). For any two distinct designated anchors e,e', the unscaled codegree integrating all r-subsets containing both is exactly

    integral over common active-incidence Q in Omega'
                    r(r-1) (D_Q-2)_(r-2)/lambda_Q^r dQ.

Use (4), lambda_Q>=lambda0, r<=c_0 log M/loglog M: the integrand is at most M^(2 c_0) for sufficiently large M (if D_Q<r it is zero). Explicitly its log is <=2 log r + r log(max(1,B_J logM/loglogM)) + r log(max(1,1/lambda0)), and dividing by log M makes the leading r loglog M ratio <=c_0+o(1), so 2c_0 is a generous bound. Combining with (6) and scale 2/(c_deg h r) gives weighted real-real codegree

    <= C M^(-1/4+2c_0)/r.

Choose c_0 small enough that for large M this is <=M^-1/5. The same maximum-event bound gives W_tot<=C M^(2c_0): its integrand (D_Q)_r/lambda_Q^r has the same bound and Omega fixed finite area. Hence

    r W' <= C M^(1+2c_0) <= M²-1

for c_0<1/10 and large M (indeed much smaller than M²). We have used no conditional independence between two selected demands or between shape regions in this codegree estimate; it is pure deterministic strip-intersection area plus uniform multiplicity control. In particular shared-endpoint pairs satisfy it due to the surviving coordinate separation.

If V_good has cardinality V<M^(9/10), simply serve all these demands singly, costing o(M/r). Otherwise V>=M^(9/10)>r. Apply dummy normalization §5 to the scaled weight family. It gives r-uniform weighted hypergraph on the V designated real vertices plus N_dummy=ceil(rW'-V) dummy vertices, total N<=rW'+1<=M², all degrees in [1-1/N_dummy,1] with real exactly one. Since N_dummy>=V>=M^(9/10), degree errors <=M^(-9/10). All real-real codegrees <=M^-1/5; mixed or dummy-dummy codegrees <=C r/N_dummy<=M^-1/5 for large M as well. Thus the abstract lemma applies e.g. with a=1/6 (slack in exponents), provided c_0<=c_(1/6). This was allowed when choosing the previous high factorial rank. It yields a cover costing O(N/r) <= C(W'+1/r). Each real subset of each derived edge is served by one true underlying shape; dummy requirements may be ignored; singleton real requirements may get their own actual shape. Hence we have an actual physical upper for all designated good anchors of size O(W') (plus negligible constant).

On the maximum-bad event simply serve every active anchor individually at cost O(M²); its probability O(M^-J) for arbitrarily large fixed J was proved earlier. Taking expectations:

    E K_local <= C E W' + O(M^(9/10)+M^(3/4)+M^(1-alpha))
                               + O(M^(2-J))
               = O(M/r)
               = O(M log log M / log M).

This includes all actual requested anchor pairs, not just good anchors, and all outside stock points throughout. Every used shape was actually SPD and sufficient strip incidence or a direct physical single-pair guarantee. No rounding of a rank-deficient matrix, no abstract label-only cover and no fixed-rank matching approximation is hidden in this argument. All constants can depend on the chosen generic patch and comparable density. The earlier local maximum-coverage lower (which tested ALL actual SPD matrices including near-boundary shapes, not merely Omega) applies after shrinking the fixed anchor arcs: there are Theta(M) active cross demands with high probability and every actual shape serves O(log M/loglog M) of them, by its prior rank-two sublevel estimates and Poisson/fixed-size transfer. Therefore K_local>=c M loglog M/log M with probability tending to one, proving the stated sharp local expected order. Markov gives the matching upper in probability order O_p.

The abstract cover proof and dummy regularization are independent of the special physical model. They are proved here rather than attributed to a standard fixed-rank nibble theorem. Their strength relies explicitly on polynomially small weighted codegrees and near-unit weighted degrees; no claim about arbitrary set cover, growing-rank matching, or general weight regularization without enough dummy slots is made.

## Dependencies and scope

* c4_generic_macro_log_saving_final: actual local sufficient strip, nonparallel helper sweep, high factorial moment/conditional good anchor estimate, fixed-n exact-three activity comparison, polylog maximum trace; now removes its extra harmonic factor.
* c4_nonellipse_oval_loglog_lower_final: all-SPD local lower, unchanged.
* c4_positive_curvature_oval_power_final and c4_physical_interior_strips_and_conic_patch_final: exact physical whole-oval geometry and nonellipse rank.
* The new contributions are §§1–5 (abstract growing-rank weighted cover with polynomial codegree + dummy degrees), §7's projective slope/intercept bi-Lipschitz and sparse-cell discard at actual fixed n, and §8's integrated weighted codegree calculation and shape-realizable rounding.

This is intentionally a LOCAL rare-guard family theorem, not yet global analytic optimal log factor. Quantifying the new rounding can improve the local main term in the earlier all-scale analytic proof, but its geometric cutoff multipliers, discarded rank-near-zero/gap scales and arbitrary smooth slow-decay example remain separate issues. No optimal full-stock log claim is made here.
