# Near-maximal fixed-arity discontinuity under activation of arbitrarily small locality coefficients

The previously proved two-neighbor model has fixed-arity continuity at each endpoint, even though its high-arity exponential rate is discontinuous. This theorem shows that **general finite positive locality supports behave dramatically differently**: an arbitrarily small newly activated total weight can nearly maximize the real sum-window packing coefficient even at a fixed arity d≥2. The phenomenon uses unbounded aspect/gap scales in the variational problem, and is not an assertion of discontinuity for one fixed physical point stock.

Recall the moving-average model: for a finite support S⊂{0,...,q−1} containing 0 and q−1, normalized weights w_s≥0, and k>q increasing sites x_0<...<x_(k−1), let
  y_i=Σ_s w_s x_(i+s),  0≤i≤k−q.
The m=k−q consecutive open guard intervals are (y_i,y_(i+1)); their widths are a_i=Σ_s w_s g_(i+s)>0. Let Γ_d(S,w) be the ordered iid maximum disjoint open Minkowski sum-window motif coefficient as in the earlier variational result, normalized by k^d and taken in the large k limit. All d in the following statements are at least two.

The previous arbitrary-positive-width theorem gives Γ_d≤2^(−d), with equality for a single positive tap. The previous support-symbolic theorem gives for every positive fixed weight vector the uniform lower
  Γ_d(S,w)≥η(S)^(d−1)/2,
where η is the maximal periodic binary erosion run-start frequency. Importantly this lower has no lower bound on individual positive weights; each stock hierarchy can adapt to the actual weights.

**Theorem A (uniform consecutive taps).** If S={0,...,p−1}, p≥2, and w_s=1/p, then
  1/[2(p+1)^(d−1)] ≤ Γ_d(S,w) ≤ 1/(p+1)^(d−1).      (1)
The upper removes the prior factor B=p−1, using the actual number of clipped separator slices. This is a uniform finite geometric improvement as p grows, not just an arity exponent statement.

**Theorem B (fixed-arity almost maximal jump).** For every fixed d≥2 and every tolerance ξ>0, there exist a finite common declared support span q and a one-parameter normalized nonnegative weight family w^(ε), ε∈[0,1), such that
  ||w^(ε)−w^(0)||_1=2ε,
  Γ_d(w^(0))<ξ,
  Γ_d(w^(ε))>2^(−d)−ξ for every 0<ε<1.             (2)
All ε>0 have the same positive support. Thus the upper minus lower limiting jump can be arbitrarily close to the largest mathematically possible jump 2^(−d). At a single fixed d the ratio between the positive-weight and boundary coefficients can be made arbitrarily large. This is an actual discontinuity of the kernel-to-iid-palette optimal value map, not just noncommutation of two limits. There is no assumption that the supremizing motif law stays fixed as ε changes.

**Theorem C (small explicit planar-arity example).** Activate only a third tap at offset 3 in the previously studied symmetric two-tap kernel. Set S={0,1,3}, weights ((1−ε)/2,(1−ε)/2,ε). Then
  Γ_2(w^(0))≤2/11 < 1/5≤liminf_(ε↓0)Γ_2(w^(ε)).      (3)
This already gives a strict fixed-arity discontinuity with just three taps, using the earlier exact 1/11 two-coordinate diagonal interval packing bound. No conjecture about the actual symmetric coefficient is needed.

**Theorem D (maximal oscillation at every kernel).** Let \(\mathcal K\) be the set of all finitely supported normalized nonnegative kernels on the nonnegative integers, with support positions retained and any leading/trailing zero coefficients ignored in the limiting coefficient. For every d≥3, every w∈\(\mathcal K\), and every open relative ℓ₁-neighborhood U of w,
  inf_(v∈U) Γ_d(v)=0,    sup_(v∈U) Γ_d(v)=2^(−d).     (4)
In particular Γ_d is nowhere continuous in this variable-support kernel space: its local oscillation is maximal everywhere, not merely at a carefully chosen boundary point. The same holds in every weighted ℓ₁ norm with weight (1+s)^α for 0≤α<d−2. The upper envelope in (4) separately holds for every d≥2 in any coordinate-weighted ℓ₁ norm with fixed finite positive weight at every index, without a growth restriction. For d=2 this already shows discontinuity at every kernel with coefficient strictly smaller than 1/4; we do **not** assert a zero lower envelope for d=2.

## 1. Stronger true stock bound for uniform consecutive p taps

For a contiguous d-box of selected disjoint sum-window requests with side lengths m_1,...,m_d, let r_(j,i) count selected requests on slice i of axis j. Their real disjoint widths fit within the enclosing sum of the coordinate intervals, so the sum of lengths gives
  Σ_jΣ_i(r_(j,i)−1)a_i^(j)≤0.
Expand each a_i=(1/p)Σ_{s=0}^{p−1}g_(i+s). For a physical gap index t on one axis, the coefficient is
  (1/p)Σ_{i∈T}(r_i−1), T=[t−p+1,t]∩I,
where I is the current contiguous index range. T is a contiguous clipped interval of ℓ=|T|≤p slices.

If all coefficients across all axes are nonnegative, positivity of every genuine gap forces all coefficients zero. Starting at the leftmost slice, the first equation has only its r_i−1 term; each successive equation has the current term plus earlier terms already known zero. This forces all slice counts one. Consequently every axis has the same number of slices and the pack is a matching.

Otherwise choose a negative coefficient. Since all weights equal, the deleted set T carries at most **ℓ−1** requests:
  Σ_{i∈T}r_i<ℓ.
This is stronger than charging the worst budget p−1 to each clipped boundary deletion. If T is strictly interior, ℓ=p because an interval [t−p+1,t] can only be clipped at a boundary of I. Removal leaves at most two contiguous subboxes.

For d≥1 define
  V_d(m_1,...,m_d) = (p+1)^(−(d−1)) ∏_j(m_j+p) − (p−1).
We prove P≤V_d for initial all side lengths ≥2 by induction in arity and total size, with terminal boxes when an axis first becomes zero or one and the other dimensions remain≥2.

Arity one: all selected actual open intervals are among the m guards, so P≤m≤m+1=V_1. This is not a half-density one-axis assumption.
Empty-axis terminal: P=0 and the unsubtracted RHS is at least p[(p+2)/(p+1)]^(d−1)≥p, so V_d≥1.
One-axis terminal: dropping that fixed interval preserves distinctness and disjointness of projected windows, since adding the same positive open interval could not cure an existing overlap. This invokes the d−1 case with all other lengths≥2; its value equals V_d because the omitted padded factor is p+1.
Matching: all lengths t≥2, and V_d=(t+p)[(t+p)/(p+1)]^(d−1)−p+1≥t+1≥P.

Otherwise remove the actual ℓ consecutive slices. If two nonempty children survive, then ℓ=p. Their padded split-axis side lengths sum exactly to the parent's:
  (m′+p)+(m″+p)=m+p because m′+m″=m−p.
Summing both child bounds subtracts 2(p−1), and adding at most ℓ−1=p−1 removed requests gives exactly the original bound.
If only one nonempty child survives, the loss of unsubtracted padded volume equals ℓ(p+1)^(−(d−1))∏_(other)(m_i+p)≥ℓ, since other dimensions≥2. This pays the actual deleted count ≤ℓ−1 without another negative subtraction.
If no child survives, the entire pack contains at most m_axis−1 requests (the negative coefficient's bound). V_d≥m_axis+1 by the same padded ratio, hence the case is covered.
Every nonterminal reduces the relevant finite size, and side-length-zero/one cases use genuine moment-free projection. This establishes the finite uniform upper exactly.

Normalize by k^d with m_i=k−p; the padding factors become exactly k, and the negative offset vanishes. Hence Γ_d≤(p+1)^(−(d−1)). The prior exact symbolic support result η=1/(p+1) for a contiguous length-p support gives the corresponding (1) lower.

## 2. Coefficients that are exactly zero versus extremely small

A declared q-tap span with zero coefficients beyond the last positive tap is equivalent, in the variational limit, to the shorter actual positive support. Indeed if the last positive tap is p−1, each k-site declared-span motif uses only its first k−q+p sites; its m=k−q guards agree exactly with all the guards of that shorter motif. Every shorter motif can be extended by appending q−p strictly larger sites without changing its used intervals. The two finite iid pack suprema therefore differ only by the normalization factor [(k−q+p)/k]^d tending to one at fixed d,p,q as k→∞. This is valid even if some zero positions lie between positive ones, provided the actual geometric formula is unchanged; here only the outer span changes. It justifies evaluating Γ_d(w^(0)) using the reduced positive support S_0 rather than counting unused trailing indices as physical constraints.

Now fix integers p≥2,M≥1, let L=p+2M, and put
  S_0={0,1,...,p−1},
  S_1={p+1,p+3,...,p+2M−1},
  S=S_0∪S_1, q=L.
Define normalized weights
  w_s^(ε)=(1−ε)/p for s∈S_0,
  w_s^(ε)=ε/M for s∈S_1,
and zero on other indices. For 0<ε<1 all weights on S are positive. At ε=0 the actual support is S_0 and (1) gives Γ_d(w^(0))≤(p+1)^(−(d−1)). The ℓ₁ change from ε=0 is exactly 2ε.

Use the literal binary gap word of period L with precisely one broad bit and L−1 tiny bits. Its eroded wide-guard residues are exactly a translate of −S modulo L, because a guard is wide if its support meets the single broad bit of that period. The complement of S consists precisely of the M distinct residues p,p+2,...,p+2M−2. These are isolated from one another (including the cyclic wrap) by positive-width support positions. Reflection and translation preserve the count of narrow runs. Thus the cyclic narrow-run-start frequency is M/L and
  η(S)≥M/(p+2M).
This is a witnessed lower on the exact symbolic invariant; no unproved equality is needed.

For every ε>0 the earlier physical symbolic lower construction applies with actual smallest coefficient min{(1−ε)/p, ε/M}; its superincreasing scale ratios may be chosen large enough for that ε. Consequently
  Γ_d(w^(ε))≥(1/2)[M/(p+2M)]^(d−1),
with lower independent of ε. At fixed d, first choose p so that (p+1)^(−(d−1))<ξ; then choose finite M so large relative to p that the latter lower exceeds 2^(−d)−ξ. This proves (2), because as M→∞ with p fixed the expression converges to 2^(−d). For relative jump use the positive value at the boundary (its lower in (1)) and the displayed uniform upper tending zero with p, while the activated lower stays near 2^(−d). No simultaneous motif-size/ε limit is taken inside one fixed stock, and no finite gap magnitude bound was imposed by the original variational definition.

The physical reason is that a newly nonzero weight, however small, can multiply sufficiently large support gaps and create many separated narrow-run centers; at exactly zero it cannot. The weights vanish in norm but the maximizing geometries escape to large aspect ratios. This is an instance where support topology changes a fixed-arity extremal coefficient, not simply its high-arity logarithmic rate.

## 3. Small explicit three-tap discontinuity

The earlier exact symbol graph computed η({0,1,3})=2/5, including its rational periodic witness and potential. Indeed a period-five word with one wide bit produces two isolated narrow positions (complement of {0,1,3} modulo5 is {2,4}). Hence for all 0<ε<1, positive weight lower at d=2 is Γ_2≥(1/2)(2/5)=1/5. Even the witness lower alone suffices.

At ε=0 the actual two positive taps are equal weights. The previous thin-strip automata combined with exact guillotine potential gave the symmetric pair-sum physical normalized coefficient C≤1/11; its ordered iid arity-two coefficient is Γ_2=2C (the half-coordinate normalization of endpoints does not alter disjointness). Therefore Γ_2≤2/11 at ε=0. The strict gap 1/5−2/11=1/55 is an actual lower bound on the discontinuity at this specific three-tap activation. This conclusion requires the earlier sharp **physical** upper, not an assertion about a smaller subclass. It does not assume C=1/12 or C=1/11 exactly.

## 4. Arbitrary kernels: maximal local oscillation and moment topology

Let w be any finite supported normalized kernel, supported in {0,...,p−1} with p chosen past its final nonzero tap (leading zeros cause only a fixed translation/index omission, which vanishes in the large-k normalization). For the upper envelope adapt the far sparse activation construction of §2: choose M large, add support indices S_1={p+1,p+3,...,p+2M−1} with total mass ε, equally distributed, and scale the old masses by 1−ε. Under the period p+2M lone-wide-gap binary word, the suffix has M isolated narrow residues p,p+2,...,p+2M−2 prior to reflection, together possibly with additional narrow residues in the original prefix. At the prefix boundary p−1 there is a positive old tap by our choice of p, and at the other end L−1 there is a positive added tap. Therefore the M specified suffix narrow runs are each genuine distinct runs even after cyclic wrap, no matter what the old kernel's internal holes were. So η(new support)≥M/(p+2M). The uniform lower independent of the positive coefficients gives Γ_d≥(1/2)[M/(p+2M)]^(d−1). Taking M sufficiently large at fixed p,d makes this as close to the universal maximum 2^(−d) as desired. Then for that fixed finite support union take ε arbitrarily small. For any fixed coordinate weighting of the ℓ₁ norm, the finite changes have weighted norm at most ε times the finite weighted mass sum of the two normalized kernels; ε can be chosen to make this smaller than any prescribed neighborhood radius. The upper envelope equality follows, not just an upper bound on it.

For the lower envelope when d≥3, let u_N be the uniform N-tap kernel on {0,...,N−1} where N>p and set
  v_(ε,N) = (1−ε)w+ε u_N.
Its full positive support is a contiguous run of length N and its smallest weight is at least ε/N. The prior general positive moving-average upper for shortest support run length N was Γ_d≤B/(N+1)^(d−1), B=ceil(1/min v_s)−1. Thus
  Γ_d(v_(ε,N)) ≤ N/[ε (N+1)^(d−1)].                 (5)
This tends to zero as N→∞ for fixed ε>0, d≥3. Meanwhile ||v_(ε,N)−w||_1≤2ε, independently of N. Hence take fixed ε sufficiently small for the given ℓ₁ neighborhood, and then N arbitrarily large to approach zero inside it. Nonnegativity bounds inf from below by zero. This proves the complete ℓ₁ local oscillation statement, with no hidden assertion that a single kernel attains either envelope exactly.

For the weighted norm ||z||_(1,α)=Σ_s(1+s)^α|z_s|, let 0≤α<d−2 and choose a real b strictly between α and d−2. Take ε_N=N^(−b). Then
  ||v_(ε_N,N)−w||_(1,α) ≤ ε_N[||w||_(1,α)+||u_N||_(1,α)]
                         ≤ ε_N[||w||_(1,α)+N^α]→0,
while (5) is at most N^(b+2−d)→0. The lower envelope is zero in every such stronger relative neighborhood, and the upper envelope remains maximal by the preceding arbitrary-finite-coordinate-weight argument. In fact one can select sequences of actual finite kernels converging to any w with coefficients tending to the two extremes. There is no assertion for α≥d−2 on the lower side: beyond that threshold this particular proof cannot force vanishing. These are topological statements in the space of *variable* finite spans; §2 already supplied a separate fixed-span boundary discontinuity.

As d≥3, 2^(−d)>0, so maximal local oscillation rules out continuity at every w, including those already attaining the maximum. The d=2 lower estimate (5) does not tend to zero and is deliberately not claimed. Its upper envelope near every kernel follows unchanged from the far sparse construction.

## 5. Consequences for universal crossover claims

Any proposed continuous dependence of Γ_d on the entire nonnegative finite kernel simplex (even at one fixed d≥2) is false. Also a naive generalization of the two-tap double-scaling rate assigning a continuous interpolation between the full support and the remaining support can fail when the full support has larger η. Whatever the positive coefficient sizes at d-dependent scales, the full-support lower still exists because physical gaps are unconstrained and the hierarchy can choose them after the coefficient values. In particular no such interpolation may require a rate larger than −log η(S) for any positive vector in that support.

This theorem does not show discontinuity at interior positive weight vectors, where the support is fixed, and does not refute the specific two-neighbor continuity theorem. It addresses only activation/deactivation on a boundary of the nonnegative kernel simplex. It also does not assert the exact coefficient of any full S beyond prior support-only arity rates. No claim is made about fixed finite geometry with bounded aspect ratio, or full high-dimensional ellipsoid trace identification.

## 6. Independent exact controls

The native standard-library checker verifies the finite uniform-p bound on actual rational sum-window stocks and contiguous subboxes, including equal-weight physical support coefficients, clamped boundary budgets, matching and recursive cases. It checks literal cyclic residue sets and narrow-run counts for the construction over a bank of p,M values and rational near-maximal jump examples across several fixed arities. It also constructs genuine hierarchical physical stocks for small p,M,d with tiny positive ε, verifies each chosen narrow interval exactly and every selected full sum interval strictly disjoint; at ε=0 it verifies identity with the truncated reduced stock's guards. Additional exact controls build positive uniform dust mixtures converging to several arbitrary finite kernels, verify their full support and smallest weight, check the arithmetic bound (5), and construct sparse activations of their suffix supports. These are exact rational controls of the proofs, not empirical fits of the extremal coefficient.
