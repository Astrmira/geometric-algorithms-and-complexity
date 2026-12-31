# A1: exact first-order navigation noise susceptibility as geometric decision-interface measure

## Motivation and precise result

This addresses the original A1 first-divergence/reunion and covariance questions for a fixed graph or comparison-based search algorithm. The whole adaptive execution is a deterministic function of score orders. Instead of summing comparison flip probabilities along a random perturbed path (which would require conditional dependence control), study the **geometric interfaces of the actual complete decision output**.

Let true scores f_i(x)=a_i+b_i·x on a real query-coordinate domain, with no pair of identical affine functions (merge or treat exact duplicates separately). Let F be any finite deterministic output of a fixed terminating algorithm that uses score comparisons with fixed ties: for example its entire greedy/accepted-beam decision sequence, final terminal label, returned ranked list, or a finite work count. It is constant on open cells of the finite score-equality hyperplane arrangement. No assumption of a fixed candidate list along the execution is needed; every possible score order determines the whole execution.

Perturb the scores jointly by

    f_i^ε(x)=f_i(x)+ε ξ_i(x),

where the ξ_i are jointly arbitrary random affine functions (including deterministic errors); their coefficient norm maximum has finite first moment and is independent of the random query x. These represent shared candidate score errors, e.g. a fixed vector decoder perturbation yields ξ_i(x)=e_i·x. Assume the query in the affine domain has compactly supported C¹ density ρ. The same theorem holds for homogeneous scores a_i=0 on a unit query sphere of ambient dimension d≥2 with C¹ density relative to its surface, where the score equality interfaces are great spheres. More general curved/tangential query-domain cases require separate conditions.

When all distinct nonconstant pair-comparison hyperplanes are geometrically distinct, let F_H be each open codimension-one facet of the arrangement in hyperplane H_{ij}, separating two cells. Include it only if the exact outputs of these cells differ. Then

    Pr[F^ε(x)≠F(x)]
       = ε Σ_{such facets F_H}
             ∫_{F_H} ρ(x) E|ξ_i(x)−ξ_j(x)| / ||b_i−b_j|| dS(x)
         + o(ε).

Here surface element is (d−1)-dimensional in the affine domain or (d−2)-dimensional on the homogeneous unit sphere. Coincident comparison hyperplanes are treated exactly by a split-interface profile (section 3), not by counting the same surface multiple times.

The first-order coefficient measures **actual output-changing interfaces**, rather than all score-equality surfaces or all comparisons that might flip. It is a rigorous small-perturbation susceptibility theorem, not a statement that fixed finite-bit quantizer errors always lie in this scaling family, not a high-noise approximation, and not an actual Recall@k/latency benchmark.

## 1. Geometry of the simple interface

Orient H_{ij} by n=(b_i−b_j)/||b_i−b_j||, and write a point near it as x+t n with x∈H. Then

    f_i(x+t n)−f_j(x+t n)=||b_i−b_j|| t.

For affine errors put δξ=ξ_i−ξ_j. The perturbed difference is

    ||b_i−b_j|| t + ε[δξ(x)+t ∂_n δξ].

For sufficiently small ε relative to these fixed coefficients, the shifted equality interface on this normal has parameter

    t_ε(x)=−ε δξ(x) / [||b_i−b_j||+ε ∂_n δξ].

Thus its crossing strip has local normal width ε|δξ(x)|/||b_i−b_j||+O(ε²) at fixed error coefficients. Away from the other hyperplanes, all other comparison signs remain fixed; moving the i,j comparison to the other side therefore changes the algorithm output exactly when the two neighboring original outputs differ. This applies to its *whole adaptive computation* because the total comparison sign pattern determines all its branching, candidate lists, queues, and terminal output.

Integrate ρ(x+t n) over the strip using the normal coordinate. The first-order contribution is the stated facet integral. On the homogeneous unit sphere, parametrize near a great sphere as q=x cos t+n sin t, x in H∩sphere (n orthogonal x). The true difference is ||b_i−b_j|| sin t, with the same first derivative, the spherical area Jacobian is (cos t)^(d−2), tending to one, and affine error variation is continuous. Rescaling t by ε gives the identical first-order formula.

Why other interfaces do not introduce a first-order error: let K be a bound on the fixed error coefficient norms. On the compact support of ρ, a comparison can change sign only within O(εK) of its true equality hyperplane. Intersections of strips about two distinct nonparallel hyperplanes have volume O((εK)²), with constants from the finite stock and hyperplane angles. Distinct parallel planes have disjoint sufficiently small strips. For distinct great spheres the analogous intersecting spherical-strip area is O((εK)²), except on the unit circle where sufficiently short strips about distinct points are disjoint. Thus for fixed errors the overlap contribution vanishes after division by ε. Facet boundaries at other planes have codimension at least two and cause no first-order coverage loss. Nonzero constant comparison differences do not change sign for sufficiently small ε at fixed errors. Exact identical affines would need a separate tie convention because they can split on a positive-volume region, so they are excluded.

For random jointly distributed errors, the total disagreement probability conditional on coefficients is bounded by min(1,C ε K) for all sufficiently small ε, with C depending on the finite score geometry and query support. Therefore its quotient by ε is dominated by C' K even when errors are unbounded (for large εK use 1≤C' εK). Finite first moment and dominated convergence justify expectation of the deterministic first-order limit. No independence between candidate errors or comparisons is assumed; only query-error independence as stated, or an equivalent justified conditional regularity extension.

## 2. First divergence, reunion and terminal susceptibility

Apply the simple-interface theorem separately to the entire actual search decision sequence P and its terminal label T. T is a deterministic function of P, so output disagreement for T is a subset of path disagreement, and its contributing interfaces are a subset of path-changing interfaces. Denote their coefficients Λ_P and Λ_T. Then

    Pr[path differs] = ε Λ_P+o(ε),
    Pr[terminal differs] = ε Λ_T+o(ε),
    Pr[path differs but terminal agrees] = ε(Λ_P−Λ_T)+o(ε).

Thus benign first divergence and eventual same terminal are encoded by a strictly different geometric measure than total first divergence. More finely, on each path-changing facet compare the two neighboring complete exact path sequences. The common prefix ends at a well-defined first divergent action/state; assign that facet's contribution to its first-divergence type and any desired state-reunion/terminal classification. For any finite event on the pair of output labels that is false when they coincide, the same strip proof gives its first-order coefficient using the corresponding side labels. This directly handles adaptively changed candidates: no path-independent comparison assumption or conditional independence along a perturbed path enters the derivation.

It is possible for many internal path interfaces to disappear entirely from the terminal partition; then terminal susceptibility is much smaller than first-divergence susceptibility. Conversely if all path interfaces change the terminal, there is no such first-order coalescence saving. This does not assert that repeated trajectory divergence events at larger noise always reunite; the expansion is a small-noise theorem.

## 3. Coincident comparison surfaces: exact split-profile extension

A real stock can have several comparisons whose exact equality sets coincide geometrically. Deduplicate planes, and orient a single H by unit n. For every comparison e assigned to this plane its true difference is κ_e t (or κ_e sin t on the sphere), κ_e nonzero with sign depending on orientation. On the interior of an H facet avoiding other distinct hyperplanes, write t=ε u. To first order its perturbed comparison sign is the sign of

    κ_e u + δξ_e(x).

The exact sign vector of this coincident bundle is simply its common positive-side or negative-side vector according to sign(u). All comparisons outside the bundle have fixed signs locally. Evaluate the deterministic algorithm on those sign vectors. Let G^+(x), G^−(x) denote its two original side outputs, and G_{x,ξ}(u) its output with the split comparisons. Except at finitely many threshold values u=−δξ_e(x)/κ_e, those projected sign patterns are realized by the true perturbed algorithm for sufficiently small ε; exact tie rules on the exceptional u set do not affect its length.

The correct first-order coefficient contribution of this distinct geometric facet is therefore

    ∫_F ρ(x) E[∫_{u∈R} 1{G_{x,ξ}(u)≠G^{sgn(u)}(x)} du] dS(x).

The inner support lies between 0 and the minimum/maximum of the finitely many shifted thresholds, so its length is finite and bounded linearly by the coefficient norm K. The same rescaled normal-coordinate proof and dominated convergence apply. This also gives any finite output-pair event's susceptibility by changing the indicator. For a single comparison this profile reduces exactly to the absolute-width formula of the theorem, zero when the neighboring outputs are identical.

Coincident surfaces matter: take three affine scores −x,0,x on a line, give the first and third the same terminal class A and the middle class B. The original class is A on both open sides. If the middle score is increased by ε, it wins on (−ε,ε), producing a first-order class error even though the original class labels on the two sides are equal. This is an actual affine-score split example showing why simply deduplicating and then counting only original label-changing interfaces can miss new intermediate sign patterns. Exact equal affine functions on the whole ambient domain are a further degeneracy not covered by this split-surface theorem.

For common query perturbation x→x+εZ the affine differences on a coincident surface all move by the same normal shift: δξ_e=(b_i−b_j)·Z=κ_e n·Z. Their split thresholds agree, so the simple original-interface formula remains valid after geometric deduplication even in the coincident case.

## 4. Covariance, rotation, and difference between path and terminal objectives

If the affine error coefficients are centered jointly Gaussian, then at each regular facet point the difference δξ_e(x) is centered Gaussian with variance V_e(x) computed from the true pairwise coefficient covariance (including shared-endpoint cross covariance). Thus E|δξ_e(x)|=sqrt(2/π) sqrt(V_e(x)). The interface weighting is spatial and comparison-specific, rather than a global covariance summary alone. For deterministic scaled quantization error use its actual absolute affine gap.

A particularly clean case is common query perturbation x→x+εRZ with Z centered Gaussian covariance Σ, orthogonal rotation R, and Σ_R=RΣR^T. For normalized homogeneous scores one can normalize x+εRZ back onto the sphere without changing the comparison order. Every distinct relevant interface has unit normal n_F, weight w_F=∫_Fρ, and susceptibility

    Λ_F(R)=sqrt(2/π) Σ_F w_F sqrt(n_F^T Σ_R n_F).

Use the path-changing facets when optimizing path stability and the terminal-changing facets for terminal stability; their optimized rotations may differ. Let W=Σ_F w_F, M=Σ_F w_F n_F n_F^T. For λ_max>0 the largest eigenvalue of Σ,

    tr(Σ_R M)/sqrt(λ_max)
       ≤ Λ_F(R)/sqrt(2/π)
       ≤ sqrt(W tr(Σ_R M)).

The first uses sqrt(t)≥t/sqrt(λ_max) and the second Cauchy. Minimizing the trace term aligns the largest noise-eigenvalues with the smallest eigenvalues of the weighted boundary-normal second moment. This is a principled geometric surrogate, not generally an exact solution of the square-root objective.

More explicitly if Σ_R=σ²(I+δ R A R^T), ||A||≤1, |δ|≤1/2, uniform Taylor expansion gives

    Λ_F(R)/[sqrt(2/π)σ] =
      W + (δ/2) tr(R A R^T M)
        − (δ²/8) Σ_F w_F (n_F^T R A R^T n_F)²
        + O(W|δ|³).

Thus the weighted normal covariance determines the first rotation term near isotropy, while the second term depends on the fourth directional moment of actual decision interfaces. This concretely explains why a covariance fit alone may not predict the best rotation at finite anisotropy, and why terminal-risk and path-risk training objectives should be distinguished. Estimating any of these measures from training queries and verifying on held-out data remains an empirical step.

## 5. Expected work versus work instability

For a bounded deterministic work functional W(F), e.g. number of steps or score operations in its comparison-controlled execution, the same simple-interface expansion for absolute change has coefficient obtained by multiplying each facet weight by |W(side+)−W(side−)| (and using the split profile analog in coincident cases).

More notably with no split surfaces and centered affine perturbations, the signed expected work change is o(ε), even if path-change probability and absolute work-change expectation are Θ(ε). For an oriented facet, if its normalized signed shift is u0=−δξ/||b_i−b_j||, the strip's signed work difference integrates to ε u0 [W(side−)−W(side+)]ρ, regardless of the sign of u0. Its expectation vanishes for centered errors. Finite-interface summation and the same dominated convergence prove the cancellation. With coincident split surfaces an intermediate sign pattern can contribute asymmetrically and this cancellation need not hold. This separates path instability from mean workload drift, rather than assuming more comparison flips automatically raise mean search cost.

## 6. Boundary and validity cautions

The homogeneous sphere result uses transverse great-sphere interfaces. Arbitrary affine scores on a curved query support can have grazing/tangential equalities, changing the leading power of ε. For example on a unit circle let two exact comparison scores be 1 and q·e1. Perturb the latter upward by ε. The originally nonwinning latter score wins for 1−cos θ<ε, an arc of angular size Θ(sqrt(ε)) around θ=0. At this tangency there is no regular opposite-side exact facet; the linear susceptibility law does not apply. Likewise discrete query atoms on exact equality surfaces, moving candidate stocks, or non-small noise can invalidate the hypotheses. A deterministic level quantizer whose normalized error field changes without a limit may be studied along suitable fixed-error perturbation families, but this is not a universal high-rate quantization theorem.

The result supplies an exact geometric language for the original adaptive divergence/reunion and covariance design questions under a concrete perturbation model. It neither assumes nor proves a favorable path-length bound for the actual project or measures its latency/Recall@k.

## 7. Reproduction and independent controls

The replay uses true rational unit-score stocks on an effective one-dimensional query fiber with a known anchor and normalized physical queries, exact rational constant affine perturbations, and finite directed greedy search. It computes full before/after score-order partitions and exact path/terminal disagreement probabilities, then independently computes local split-interface profile coefficients. With sufficiently separated rational events and constant perturbations the first-order equality is exact at the chosen finite ε. It also checks the coincident middle-class counterexample and actual homogeneous circle comparison boundary rotations using rational ray order plus certified elementary arctan bounds. These controls test the geometry behind the theorem; the dense-domain surface integral and random-noise limit are analytical.

Native replay: 400 true unit-stock effective line banks, 5,208 distinct original interface groups including 410 coincident groups, 5,389 split-profile cells and 11,187 complete before/after arrangement cells; exact strip-integral equality for path, terminal, benign difference and signed work on all banks, 190 centered generic cancellation pairs and one explicit split-class example. 150 independent actual homogeneous circle stocks, 2,590 distinct boundaries, 614 path-active/601 terminal-active interfaces matched exactly to full combined ray arrangement mismatch arcs; 614 arctan Taylor input-error certificates. Total 75,935 exact rational/integer assertions. Circle angular lengths use the analytical |arctan t−t|≤t³/3 bound, not a floating-angle estimate; the surface-integral limit and random covariance expectation are proved analytically.
