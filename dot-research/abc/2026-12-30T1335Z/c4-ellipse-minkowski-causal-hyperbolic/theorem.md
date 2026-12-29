# The exact area–anisotropy causal order for rotated ellipses, and optimal homothetic chain repair

This extends the coaxial affine-law threshold to arbitrary rotating ellipses and arbitrary prescribed finite or continuous shape trajectories. It concerns universal translate pseudodiscs and within-ellipse homothetic repair, **not** the unresolved zero-margin unrestricted primal net cost.

## 1. Exact endpoint comparator

Write an origin-centered nondegenerate ellipse as E(A)={x:x^T A^{-1}x≤1}, for SPD 2×2 A. Let g=(log det A)/4, B=e^{-2g}A (so det B=1). Its area is πe^{2g}. Put
 d(B,D)= (1/2) log λmax(B^{-1/2} D B^{-1/2}).
The two generalized eigenvalues of D relative to B have product one, so d is symmetric/nonnegative and vanishes only at equality.

For a unit normal n, the support and curvature radius are h_A(n)=sqrt(n^T A n) and ρ_A(n)=det A/(n^T A n)^{3/2}. The latter follows by differentiating h+h'' (or by a direct affine-circle parameterization). Consequently the Minkowski summand relation E(A)≼E(C) is equivalent to
  C ≼PSD (det C/det A)^{2/3} A,
since E(C)−E(A) is a support function iff its curvature radius is nonnegative in every direction. With C=e^{2k}D this is exactly
                          k−g ≥ 3 d(B,D).                    (1)
Ordinary centered containment E(A)⊆E(C), contrast, is exactly k−g≥d(B,D); both follow from the extremal reciprocal pair of generalized eigenvalues. Thus the gap factor three is intrinsic, independent of axes orientation.

The triangle inequality for d follows immediately from D≼PSD e^{2d(B,D)}B and F≼PSD e^{2d(D,F)}D. In particular (1) is a causal partial order on scale×shape. By the universal translate pseudodisc equivalence (see the prior Goodey context and constructive proofs), ellipses have universal translated pseudodisc property precisely when (1) holds in one direction. For a finite arbitrary rotated shape stock the *exact* minimum translate-closed pseudodisc partition is its chain-cover width for this explicit comparator. Mere containment uses the weaker causal cone coefficient one.

Writing B(s,θ)=Rθ diag(e^{2s},e^{-2s}) Rθ^T with s≥0, a direct trace computation gives
 cosh(2d(B1,B2))=tr(B1^{-1}B2)/2
 = cosh(2s1)cosh(2s2)−sinh(2s1)sinh(2s2)cos(2(θ2−θ1)).       (2)
Angles are modulo π, and orientation is irrelevant at s=0. In particular (1) turns a prescribed endpoint scale gap k−g into a **sharp** bound on the permissible angle difference modulo π; at positive s,t, the bound is
 cos(2Δθ) ≥ [cosh(2s)cosh(2t)−cosh(2(k−g)/3)]/[sinh(2s)sinh(2t)]
provided k≥g. A right side >1 means no possible orientation, and ≤−1 means all orientations. Equality is permitted.

## 2. Infinitesimal order and length

Define ℓ of a shape path as the supremum of sums of d over all ordered finite partitions. For a C¹ trajectory s(u),θ(u) away from the round locus, (2) by second-order expansion gives
                      dℓ²=ds²+sinh²(2s)dθ².                 (3)
At a crossing of the round locus the intrinsic B-matrix path has the same well-defined metric derivative; the formulas can also be applied on separate intervals. More invariantly the metric speed is half the largest absolute eigenvalue of B^{-1/2}B'B^{-1/2}; this traceless matrix has opposite eigenvalues. This follows by first-order expansion of the generalized eigensystem and logarithm; hence speed is continuous for a C¹ SPD path, including round. Uniform first-order expansion on compact intervals proves ℓ=integral speed (using triangle inequality for refinement and uniform continuity).

For an increasing translate-pseudodisc chain along any continuous prescribed path, (1) for every ordered pair is equivalent to
                    g(v)−g(u) ≥ 3ℓ(B|[u,v]).                 (4)
Indeed necessity follows by summing (1) over every partition, sufficiency from d≤ℓ. In particular a nonrectifiable trajectory admits no such chain with finite endpoint scales. For a rectifiable path one may simply take g(u)=g(0)+3ℓ(B|[0,u]), achieving equality for the total required area growth. Thus the minimum logarithmic area ratio along a forced path equals 6 times its length. Any prescribed two endpoint normalized shapes have a shortest admissible path: B(u)=B0^{1/2}(B0^{-1/2}B1B0^{-1/2})^u B0^{1/2}; direct generalized eigenvalues give d(B(u),B(v))=|u−v|d(B0,B1). The scale can grow linearly if and only if the endpoint causal condition is met. These conclusions also hold for mere ordinary containment after replacing every 3 by 1.

For the affine scale law g(s)=λs+c, s increases in [s0,S], s0>0, and θ(s) is absolutely continuous. The translate-pseudodisc condition is equivalent to
         λ≥3,   |θ'(s)| ≤ sqrt((λ/3)^2−1)/sinh(2s) a.e.      (5)
Necessity follows from local metric derivative of the AC path; sufficiency follows from arc-length comparison. At λ=3 orientation is fixed. At λ>3 the maximum total orientation variation over this interval is exactly
            (sqrt((λ/3)^2−1)/2) ln(tanh S / tanh s0),        (6)
by integrating (5), achieved by taking the derivative at a constant sign equality. Its limit as S→∞ is finite. Thus a uniformly affine scale budget permits only finite additional rotation on an increasingly eccentric tail; arbitrary repeated twisting cannot be covered by a single universal translated pseudodisc chain. Freely varying scale can repair arbitrary AC rotation by integrating three times (3).

## 3. Exact optimal homothetic repair under a prescribed temporal order

Let (g_i,B_i) be a finite sequence. Define ℓ_i=Σ_{j<i} d(B_j,B_{j+1}) and z_i=g_i−3ℓ_i. Seek a new family of ellipses with the same normalized shapes B_i, contained between the original ellipse and its factor e^{-D} homothet, preserving the supplied order as an increasing Minkowski chain. Then the exact minimum D is the maximum downward excursion of z:
       D* = max_{i≤j}(z_i−z_j)
          = max_{i≤j}[3(ℓ_j−ℓ_i)−(g_j−g_i)].               (7)
To see necessity, write repaired log scales f_i∈[g_i−D,g_i]. By (1) along adjacent entries, f_i−3ℓ_i must be nondecreasing. Then f_j−3ℓ_j≥f_i−3ℓ_i≥z_i−D, while f_j−3ℓ_j≤z_j. Conversely set
              f_i=3ℓ_i+min_{j≥i} z_j.                       (8)
The suffix minimum is nondecreasing and lies between z_i−D* and z_i. This supplies the required chain; all nonadjacent inequalities follow by the metric triangle inequality. Repaired area is at least e^{−2D*} times original. The same exact formula applies for continuous rectifiable trajectories on compact intervals, with suffix infima, by (4). A nonrectifiable prescribed path with bounded g on a compact interval cannot be repaired with finite D. For continuous g and continuous rectifiable B the repaired scales are continuous: cumulative length is continuous, and suffix infimum of a continuous function on a compact interval is continuous.

This is an optimal homothetic repair, not the previously studied optimal approximation allowing nonelliptical replacements; the distinction matters, especially in the inner affine zone. Reordering prescribed shapes is also not included. For a coaxial affine slope λ<3 and aspect length L, (7) gives D*=(3−λ)L in the increasing-aspect orientation; for λ≥3 D*=0 as expected. For a rotating affine law (7) directly quantifies any excess angular displacement. Identical normalized shapes are allowed; order may force shrinkage when the original log scales decrease.

## 4. Independent exact finite control

The accompanying Fraction-only replay generates actual covariance matrices from rational rotations, positive rational determinant-one eigenaxes and cubed rational scale ratios (so all comparator thresholds are rational). It independently computes:
* the general PSD criterion using principal minors,
* the hyperbolic trace criterion via the characteristic roots reciprocal product,
* curvature radius comparisons via the exact squared rational formula on a rich set of rational unit normals, including strict failure witness searches,
* ordinary-containment comparison and its converse curvature factor-one check,
* exact multiplicative chain repair using integer exponents on a diagonal shape stock and independent exhaustive search over all allowed integer downward scale adjustments.

All claims in Sections 1–3 are analytic; the finite replay is a control, not a replacement for the continuum proofs. No complexity/algorithmic claim outside planar ellipse geometry is being made.
