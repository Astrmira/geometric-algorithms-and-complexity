# Finite-bit implicit cubic laws: global Rα(B) upper via real exceptional-point filling

Fix 0<λ<3 and the critical curvature m=6−2λ²/3. Let g be a C^{1,1} graph on a real compact parameter interval I of length at most one, obeying |g'|≤λ and |g''|≤m a.e., and lying on a nonzero real polynomial equation F(s,g)=0 of total degree at most three. Suppose the defining polynomial's rational coefficients and the two **logarithmic coordinate** interval endpoints have numerators and positive denominators of at most B binary bits each. Then on the original axis-parallel ellipse family,
   P=O_λ(R[1+α(X)]),
   D=O_λ(R ln(2+α(X))),
   X=min{R,1+B}.                                          (1)
Here the constants are independent of coefficient conditioning, critical-law third derivatives, interval length, and any actual branch discriminant points on I. This is a finite-bit upper theorem, not a lower or a uniform linear result as B→∞. The bit hypothesis is on the logarithmic equation and endpoints; it is not automatically a bit bound for logarithms of rational physical semiaxes.

We use the earlier fixed/reducible implicit-cubic analytic theorem, the complex-valency thickness theorem, and its quantitative projection refinement.

## 1. Integer exceptional polynomial and root-separation scales

Reducible or lower-degree defining relations already have uniform linear nets by the fixed/reducible cubic theorem and the source's conic theorem, so assume F is a real irreducible cubic with a nontrivial graph. It is also complex irreducible: a degree-three complex factorization of a real polynomial either gives a real proper factor directly, or nonreal factors in conjugate pairs leave a real factor of odd remaining degree, contradiction.

Clear rational denominators. There are only ten coefficients, so the resulting integer polynomial has coefficient height at most 2^{O(B+1)}. Its positive y-degree is at most three. Construct the exceptional polynomial
   Q(s)=lc_y(F)(s) · Res_y(F,F_y)(s).
It is a nonzero integer polynomial, since F is irreducible and F_y nonzero of lower degree. The coefficient height is 2^{O(B+1)} and degree bounded by an absolute constant by the fixed-size Sylvester determinant; these bounds do not rely on numerical root isolation. Let Σ be its distinct complex roots. If Σ is empty, the chosen branch continues holomorphically on any finite disk and the uniform thickness theorem applies directly.

Otherwise replace Q by its primitive squarefree part Q_sf for root separation. Its degree remains bounded and its integer height is 2^{O(B+1)}: Cauchy's root bound for Q is 1+max |Q coefficient|, the leading coefficient of a primitive factor divides the original after removing content by Gauss's lemma, and elementary symmetric sums of a bounded number of bounded roots give the asserted factor-height bound. The nonzero integer discriminant of Q_sf shows that any two distinct roots have separation at least 2^{−O(B+1)}. Explicitly if D=deg Q_sf≥2 and a its leading coefficient, and all roots have magnitude≤M, then
    1 ≤ |disc(Q_sf)| = |a|^{2D−2} ∏_{i<j}|z_i−z_j|²
      ≤ |a|^{2D−2} ρ² (2M)^{D(D−1)−2},
where ρ is the smallest distinct-root distance. The resulting lower bound on ρ is of the stated form; a degree-one polynomial has no pairwise separation issue. In particular each nonreal root has imaginary magnitude at least half this lower bound, by conjugate pairing.

Every real root outside the closed real domain is also separated from its nearer endpoint by at least 2^{−O(B+1)}. If that rational endpoint is itself a root, use distinct-root separation. Otherwise Q_sf evaluated there has absolute value at least 2^{−DB}, since its denominator divides the Dth power of the endpoint denominator. The real mean value theorem bounds its distance to the external root below by this absolute value divided by the supremum of |Q_sf'| on their connecting interval. Both endpoint and root magnitudes are 2^{O(B+1)}, so this derivative supremum also is 2^{O(B+1)}, proving the claim.

Choose one θ=2^{−C(B+1)} for a sufficiently large absolute constant C so that distinct roots, imaginary magnitudes of nonreal roots, and distances of external real roots to I are all at least θ. Only existence of this uniform bound is needed, but its derivation uses integer polynomial inequalities throughout.

## 2. Fill actual real exceptional points using the analytic branch

The real roots σ∈Σ∩I may include true singular nodes or discriminant collisions of other sheets; a simple separation criterion alone would fail here. By the fixed implicit-cubic theorem the actual C^{1,1} real graph has a holomorphic germ at EACH such point, including a one-sided endpoint. At regular points this follows from ordinary IFT; at a finite-slope singular irreducible cubic point the tangent-normalized equation has nonzero xy term and hence analytic simple branch after y=xz.

The open disk D(σ,θ/3) contains no other exceptional root. On its punctured disk all y-roots define an unramified finite holomorphic covering, with no leading-coefficient vanishing or collisions. The chosen actual graph germ extends to a single-valued holomorphic root throughout this punctured disk: its monodromy around a sufficiently small circle about σ is trivial because the graph germ is analytic there, and that loop generates the fundamental group of the punctured disk. Analytic continuation along any path in the punctured disk therefore returns the same root. Near the puncture this continuation agrees with the original analytic germ and extends across it. Thus the full disk is available for the actual graph, even though the global discriminant polynomial has a root at its center.

This complex branch argument is necessary: one should not simply discard every real discriminant root as irrelevant, nor assume every branch stays nonsingular at it.

Cover the real neighborhood J_σ=I∩[σ−θ/10,σ+θ/10]. Its length is at most θ/5, and its midpoint is at distance at most θ/10 from σ. The disk centered at that midpoint of radius its full length lies in D(σ,θ/3), since θ/10+θ/5<θ/3. Therefore the relative complex thickness criterion, applied to the original real shape law, gives uniform O_λ(R) primal and dual net costs on each such J_σ. The neighborhoods for distinct roots are disjoint by distinct-root separation. Their number is bounded by an absolute constant.

## 3. The remaining shape intervals and the quantitative rate

Remove the interiors of the J_σ from I, and discard degenerate leftover point intervals or handle those as single-shape cases. The finitely many remaining intervals have distance at least θ/10 from all roots in Σ: this holds by construction for real roots inside I, by the root-endpoint separation for external real roots, and by imaginary-root bounds for nonreal roots.

Each nontrivial remaining interval has length≤1. Apply the previous quantitative complex-valency projection theorem with δ≥θ/10. Its logarithmic cost parameter satisfies
   1+ln_+(L/δ) ≤ O(1+B).
Thus its primal and dual costs satisfy (1). There are only a bounded number of intervals, including the filled exceptional neighborhoods. Sum primal strong nets at the original threshold. In the dual orientation partition labels by their shape intervals (assign shared endpoints only once); a deep point is deep at the original absolute threshold divided by the constant number of parts in some part. Sum the resulting relative-threshold costs, using α(KR)≤α(R)+O_K(1) for fixed K. This proves both claims in (1).

The same argument works for degree d fixed if the actual real branch has an analytic extension at every one of its real exceptional points and the coefficients/endpoints are rational B-bit, with constants depending on d. For degree three this analytic property is automatic under C^{1,1} by the earlier theorem. We do not impose it silently at higher degree where finite-curvature cusps of higher contact order may occur.

## 4. Independent exact controls and scope

The companion checker constructs integer exceptional polynomials with explicit real roots, nearby external roots, conjugate nonreal roots, and repeated roots, at separations down to 2^(−32). It verifies the squarefree polynomial and exact nonzero discriminant inequality, explicit rational root and endpoint separation bounds, disjoint filled-real-root neighborhoods, and remaining interval separations. These are finite exact arithmetic controls for the geometric and coefficient-separation steps; the branch extension is the analytic covering argument above. No complex numerical root estimate is used to assert the global net theorem.

This theorem does not resolve the original uniform irreducible-cubic question for unlimited precision. It gives an explicit parameter dependence in the finite-precision model and handles real exceptional nodes rather than requiring positive global distance to the entire discriminant set.
