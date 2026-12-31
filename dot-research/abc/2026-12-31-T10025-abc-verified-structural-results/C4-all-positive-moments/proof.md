# Sharp logarithmic exponent for every positive moment on analytic nonconics

## Result

Retain every hypothesis of c4_analytic_global_log_exponent_upper_final/proof.md: a fixed real-analytic positively curved nonelliptic oval, comparable arclength iid law, all actual pair requests, unrestricted SPD shapes with the true strict outsider criterion. At every fixed u>0 the global upper in that packet strengthens to

    [E(E(P_n)^u)]^(1/u)
        ≤ C_u n^(6/5) [(log log n)^3/log n]^(1/5).       (1)

With the scale-optimized lower, this gives

    E[E(P_n)^u] = n^(6u/5) (log n)^(-u/5+o(1))

for each fixed u>0. The previous expected-cost and probability results are special cases. No exact log-log correction or leading constant is asserted.

We prove the additional higher joint factorial control and moment truncations. The shape strips, signed actual incidence, disjoint cell graph banks, analytic sublevel estimates and all mean bounds are exactly the preceding global theorem. Notably the argument controls weight moments globally over arbitrary shape tuples, not only the conditional two-shape moment on a single anchor strip.

## 1. Common-edge bound for ANY two sufficiently separated shape matrices

Use all notation of the preceding upper: h a main scale, H=1/h, good deterministic edges with |D(e)|≥δ and separation≥δ, δ inverse-polylogarithmic, active graphs E_Q only for actual signed strips. In particular |F_Q(e)|≤C h for every graph edge. The projective map G=L/||L|| on the good pair domain is covered by O(δ^-C) small coordinate rectangles, with inverse Lipschitz constant polynomial δ^-1 on each rectangle (as proved there). Hence the number of eligible grid pair centers in the preimage of a spherical ball of radius R is at most C δ^-C(1+R/h)^2; include both signs when necessary.

For any two distinct trace-one PSD matrices Q,Q' in the support of the weight, put Δ=||Q−Q'||. For a common edge e, both |tr(Q L(e))| and |tr(Q' L(e))| are ≤C h. The normalized difference V=(Q'−Q)/Δ is traceless of norm one. The pair Q,V is a uniformly independent basis of its two-dimensional span: Q has trace one and bounded norm, so its projection onto the trace direction is bounded below while V is perpendicular to trace. Thus orthogonal projection of L(e) onto the span has norm ≤C h/Δ (Δ bounded above). Since ||L(e)||≥c, its unit direction G(e) is within O(h/Δ) of one of the two directions of the orthogonal line. Using the inverse-rectangle count,

    |E_Q∩E_Q'| ≤ C δ^-C (1+1/Δ)^2.                      (2)

In particular pairwise matrix separation Δ≥H^-1/3 gives O(polylog·H^(2/3)) common edges. This is the same overlap mechanism as the anchor-strip version, but does not require Q,Q' to lie near any common anchor line.

## 2. Joint factorial moments at any fixed number of shapes

Fix an integer r≥2; constants may depend on r. In the main scale regime all maximum degrees, λ upper and 1/λ on λ≥η, and the rescaled Bernoulli probabilities p_v H^(1/2) and their inverses, are bounded by fixed powers of log M. We may choose

    d=floor(ε_r log M/log log M)

with a possibly smaller positive constant ε_r than in the first-moment proof; this does not change the log-order balance. Let Q₁,...,Q_r satisfy λ_i≥η. Expand the r falling factorials (D_(Q_i))_d into internally distinct ordered edge lists inside each group, permitting repeated edges across groups. As in the earlier lemma, the vertex-disjoint contribution is at most ∏ λ_i^d. For the remaining rows:

* Partition at most rd edge occurrences into components of their union graph. Each component starts with O(H polylog) edge choices and remaining distinct edges can be ordered connectedly, with O(polylog·rd) choices at each step; labels, partitions and duplicate bookkeeping cost (polylog·C_r d)^(C'_r d).
* A row with c components and v vertices has H-exponent c−v/2. If any component has ≥3 vertices this is ≤−1/2. Otherwise all components have just two vertices. A nondisjoint row then has an identical edge repeated across some pair of groups; if the shapes in those groups satisfy Δ≥H^-1/3, (2) reduces one component's first edge choices from O(H polylog) to O(H^(2/3) polylog), gaining H^-1/3.
* Normalize by ∏ λ_i^d; all additional factors are still (polylog·C_r d)^(C'_r d). Choose ε_r small enough so these factors are ≤H^(1/32). The fixed-size iid activity correction, for at most 2rd specified cells, remains uniformly 1+O(H^-c) for a fixed c>1/8 by the exact multinomial ratio: the number rd is O(log M/log log M) at fixed r, and total cell mass O(rd h). It multiplies every nonnegative moment term by the same-order factor.

Consequently for all pairwise separated Q_i (distances≥H^-1/3) the r-fold normalized factorial moment under actual fixed-size iid satisfies

    E[∏_(i=1)^r (D_(Q_i))_d/λ_i^d] ≤ 1+O(H^-α)

for some fixed α>0. For arbitrary Q_i (allowing close or identical shapes) the same normalized moment is at most H^(1/32), after the harmless reduction of ε_r that also absorbs constants and disjoint contribution. This counting works on the actual cell bank with mutually disjoint full cells, and does not require any stochastic independence between different shapes. The conditional one/two moments used for each anchor remain valid with this smaller d.

## 3. L^r norm of the integrated weight

On one graph bank use the same weight and measure as before:

    ν(dQ)=dQ/λ_min(Q),
    w_Q=(D_Q)_d/λ_Q^(d−1) on λ_Q≥η (zero otherwise),
    W=∫ w_Q dν.

By the global incidence-mass bound, I:=∫ λ_Q dν ≤ C H p², with p=(nh)^3. The support has λ_min≥cδ², λ_Q upper polylog, and ν density relative to Lebesgue ≤Cδ^-2. Thus uniformly for any fixed Q,

    ∫_{||Q'−Q||≤H^-1/3} λ_(Q') dν(Q')
       ≤ C H^(-2/3) polylog(M),                          (3)

by area of the 2D shape-plane ball. The integrated "close tuple" weight for r shape points with at least one close pair is at most

    C_r I^(r−1) H^(-2/3) polylog(M),

union bounding the r(r−1)/2 pairs and applying (3) to one member after integrating the other r−1 members. Restriction to λ_i≥η only decreases this measure.

Now expand the r-th moment of nonnegative W:

    E[W^r]
      = ∫ [∏_i λ_i] · E[∏_i (D_(Q_i))_d/λ_i^d] dν^r

over λ_i≥η. On pairwise separated tuples the preceding lemma bounds this by ≤C_r I^r. On close tuples it gives H^(1/32) times their integrated weight bound. Hence

    E[W^r] ≤ C_r I^r +
             C_r I^(r−1) H^(-2/3+1/32) polylog(M)
           ≤ C'_r (H p²)^r.

The last step uses H p² = n⁶h⁵, between reciprocal powers and powers of log M over the main scale range; if I=0 then W=0 and the conclusion is immediate. This proves

    ||W||_r ≤ C_r H p².                                  (4)

No assumption that λ is bounded above by a fixed constant has been made.

## 4. Turn expected bad-count bounds into higher-moment negligible costs by actual rank-one caps

Every graph bank demand at scale h has both true nearest gaps at each endpoint inside its full cell, and at least one designated gap≥h/8. It also has center separation≥δ, hence actual chord length bounded below by cδ≫h. Therefore its true R(pair)=min(chord, four-gap sum) is at least c h. The prior physical rank-one direction mesh covers ALL such bank demands by O(H) shapes deterministically, even if the weighted algorithm had failed. This cap is for the actual physical palette, not a stochastic graph-cover estimate.

For any nonnegative integer bad count B and L>0, use

    ||min(L,B)||_r^r ≤ L^(r−1) E B.                      (5)

A bank can cover the good anchors via the weighted greedy cover plus its bad anchors individually; alternatively cover the whole bank by the deterministic O(H) mesh. We may cap each additive bad cost by O(H) in an upper bound on the minimum, since min(L,x+y)≤min(L,x)+min(L,y). On the maximum-trace event, the greedy good cost is ≤C H(log log M)W/d. By (4) its L^r norm is at most

    C_r H² p² (log log M)/d = C_r n⁶h⁴ (log log M)/d.    (6)

The deficient active anchor count had expectation ≤C H η(1+log(1/δ)). Its capped L^r contribution by (5) is ≤C_r H[η(1+log(1/δ))]^(1/r). The conditional factorial-bad active anchor count had expectation O(H²p² H^-α). Its capped norm is

    O(H^(1−α/r)(H p²)^(1/r)),

negligible compared to M/polylog for all considered scales, because H polynomial in n and H p² polylog. The exceptional maximum-trace event has probability O(H^-K) for any fixed K (enlarge the polylog threshold, exactly as preceding proof); use rank-one cap O(H) there, giving norm O(H^(1−K/r)), choose K large. Thus only (6) contributes at the main asymptotic order, after choosing η to be a sufficiently high fixed inverse power of log M depending on r.

For the global critical-scale discard classes of the preceding proof, every member has true R∈[h,2h), so its class can also be covered by a deterministic O(H) rank-one mesh at that scale. The one-per-pair bound can be capped at this true physical cost, and all expected discard counts previously proved then transfer to L^r bounds by (5). Explicitly let δ=(log M)^(-B) where B can be chosen larger for this moment, and let γ=min(1,α_an), with α_an the analytic sublevel exponent.

* Rank/diagonal discarded class has expected count O(n⁶h⁴ δ^γ). Its capped L^r norm is O(H (H p² δ^γ)^(1/r)). On B_h=hM∈[1/(C A),C A], H=M/B_h and H p²=Θ(B_h^5), so this norm is O(M δ^(γ/r) A^|5/r−1|) up to fixed constants. Choosing B large depending r makes its sum over O(log log M) main dyadic scales o(M/A).
* Close-endpoint pairs have expected O(n²h), extra-outsider pairs O(n⁷h⁵) and block-boundary pairs O(n⁶h⁵/δ). Their capped L^r norms are respectively O(H^(1−1/r)(n²h)^(1/r)), O(H^(1−1/r)(n⁷h⁵)^(1/r)), O(H^(1−1/r)(n⁶h⁵/δ)^(1/r)). At main scales H=M times polylog, while the three expected counts are bounded by n^(4/5) polylog, n polylog, and polylog, respectively. Thus each sum over scales is o(M/A) for fixed r.
* For bank deficits, sum of H over main scales is O(M A); number of bit banks per scale O(log(1/δ))=O(log log M). Choose B' for η=(log M)^(-B') sufficiently large depending r to make C M A (log log M)[η(1+log(1/δ))]^(1/r) = o(M/A). All random bad-count and rank-one cap failure terms summed over banks remain negligible by their polynomial-n margins.

Using these larger fixed exponents B,B' changes only the fixed polylog constants in the factorial lemma, for which ε_r is chosen sufficiently small afterward. This does not affect A's log order or the bank count O(log log M). No high-moment conclusion has been drawn from a bare Markov estimate on the full palette.

## 5. Coarse and fine parts

Coarse R≥A/M is deterministically O(M/A) by the rank-one mesh as before.

For fine R≤h₀=1/(AM), every pair either has chord length≤h₀ or both endpoints have true nearest gaps in both directions ≤h₀. Its count is bounded by B_(C h₀)+A_(C h₀)^2 (constants from chord/arc comparison), where B_t counts actual pairs of close arclength separation and A_t counts actual points with both adjacent gaps≤t. The earlier universal all-moment occupancy proof c4_positive_curvature_oval_power_final/proof.md §4 gives under Poisson mean 2n, for integer m≥1 and t~h₀,

    ||A_t||_m ≤ C_m [n³t²+(n³t²)^(1/m)],
    ||B_t||_m ≤ C_m [n²t+(n²t)^(1/m)].

Use m≥2r and n³t²=O(√M/A²). It follows that ||A_t²||_r≤C_r M/A⁴+o(M/A), ||B_t||_r≤C_r n^(4/5)/A+o(M/A). The same bounds apply to the fixed n stock: couple independent Poisson(2n) sample total with first n iid draws; on total≥n the counts B_t and A_t can only increase upon inserting stock points (old adjacent gaps cannot increase, and close pairs remain). On exponentially unlikely total<n bound by n². This transfers the count moment bound without erroneously treating dyadic scale assignment itself as monotone. Fine requests can be covered individually, hence their L^r cost is O(M/A⁴)+o(M/A).

## 6. Sum by Minkowski

Use exactly the previous main scales and A=[log M/(log log M)^3]^(1/5). For r≥1, Minkowski on the actual union palette bound, including coarse/fine, discarded classes, each graph bank good cover and capped bad costs, gives

    ||E(P_n)||_r
      ≤ C_r M/A + C_r (log log M)^2/d · Σ_(main h) n⁶ h⁴
      ≤ C_r M/A + C'_r M A⁴ (log log M)^3/log M
      ≤ C''_r M/A.

Here one loglog from greedy rounding, one from O(loglog) disjoint-region bit banks, and one from d inverse; the dyadic scale sum is geometrically dominated by h_max and incurs no additional loglog. All other terms proved negligible above. This proves (1) for positive integer r, and for arbitrary u>0 by monotonicity of L^p norms on the probability space using any integer r≥u (constants may depend on u). The scale-optimized lower event yields the matching lower moments up to the same log-log loss, giving the claimed exact logarithmic exponent for every fixed moment.

Dependencies: c4_analytic_global_log_exponent_upper_final/proof.md (complete analytic global cover, all geometry and expected class counts); c4_scale_optimized_log_lower_final/proof.md (physical log-exponent lower); c4_positive_curvature_oval_power_final/proof.md (universal moment occupancy estimates and physical rank-one cap). The multi-shape L^r weight estimate and higher-moment truncation are new here.
