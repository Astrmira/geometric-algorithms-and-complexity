# Bold conjecture: the convexified flower-cover overhead is a transition-skeleton law

## The geometric phenomenon
A finite ANN stock specifies a family of shrunken origin-tangent petals; the unshrunk flower depends only on its convex hull, but the shrunken family depends on the actual sites. Replacing those targets by the entire convex hull can require more original-site neighbors. This discrepancy is now rigorously unbounded in d≥3 as λ↓1, even with a two-neighbor finite cover (explicit antipodal guards and horizontal midpoint codes). Thus the issue is not numerical approximation: it is the loss of target discreteness under convex relaxation.

## Conjecture (unverified)
For fixed d≥2 and fixed integer s≥2, write H_{d,s}(λ) for the worst minimum number of *original available neighbors* required to cover the shrunken petals centered at every point of the convex hull of a finite stock, restricted to original stocks whose finite target-cover optimum is at most s. Then as λ↓1,
    H_{d,s}(λ) = Θ_{d,s}(α_λ^{−(d−2)}),
where α_λ=acos((1+λ⁻¹)/2). In d=2 the exponent is zero: convexification should have a uniformly bounded cost when the finite optimum is uniformly bounded. This conjecture is intentionally about the convex-completion overhead, not the original unconstrained external degree scale α^{−(d−1)} and not the full spherical-code extremality P.

The deeper structural prediction is that a bounded family of original guard petals has its new completion risk concentrated on a transition skeleton of codimension one in query/normal space, rather than an arbitrary full spherical covering problem. The function H_{d,s} might have a sharper constant determined by the arrangement of these petal interfaces; that is left unspecified, not promoted to a second ad hoc formula.

## Distinct proven foundations
- One guard: completion is free, because its exact single-ball containment region is convex.
- Two equal antipodal guards: all new bad query directions lie in an equatorial O(√δ) band, all finite azimuth planes have exact 2+4 per-plane selected construction, and the mixed-support transition slope is a Lipschitz graph over S^{d−2}. Plane completion upper six, exact for k≥4/5.
- Explicit antipodal lower families: completion requires at least 2+Pack_{S^{d−2}}(α), and for k>1/2 another family needs exactly 2+2Pack_{S^{d−2}}(acos k) (strict codes). Thus the conjectured exponent is unavoidable already for two guards in every dimension.
- For any finite admissible S with |S|≤s, d_H(K,K_S)≤R√δ, so every normalized near-one limit of the original inversion hull is a polytope with at most s+1 vertices. This is a strong global structural constraint, but says nothing by itself about the much finer required extra-neighbor count.

The higher-dimensional angular discretization and treatment of overlapping guard petals are genuinely open. A proof would connect flower/convex duality, normal-transition geometry, and quantitative coreset complexity; a falsification would require a family with bounded original cover cardinality but completion overload above the codimension-one scale. The claim is a natural complexity law motivated by the structural distinction, not a renamed missing lemma.
