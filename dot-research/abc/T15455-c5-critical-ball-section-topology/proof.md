# Complete critical-radius ball section topology for every reach set, and exact manifold section classification

## Theorem
Let A⊂R^D be a nonempty closed set of finite positive reach τ. Let c∈R^D, B=B_closed(c,τ), and δ=dist(c,A). Then:

- If δ>τ, B∩A is empty.
- If δ<τ, B∩A is contractible by an explicit homotopy that never increases distance from c.
- If δ=τ, B∩A lies on S(c,τ); after translation by −c and dividing by τ, it is exactly the unit-sphere section of a nonzero closed convex cone C. In particular it is either a topological closed ball of some dimension (possibly zero) or an entire great sphere of some dimension (possibly S⁰, two antipodes). The non-great-sphere case is contractible. No other homotopy types or disconnected contact sets are possible.

Suppose further that A=M is a compact connected C² embedded k-manifold without boundary, k≥1. Then for δ<τ the closed intersection is a topological CLOSED k-ball. For δ=τ the spherical ball/sphere alternatives above have dimension at most k, and if the contact section is a full great k-sphere then M is exactly that round sphere of radius τ in its affine (k+1)-subspace. In particular the only disconnected critical ball intersection is two isolated antipodal contacts, in every intrinsic and ambient dimension; the older curve-only result is a special case. This classification gives actual critical topology beyond the strictly subreach ball theorem but does not close unrestricted C5 H(16,3) or general ε-net problems.

The known prerequisite is the reach metric distortion theorem of J.-D. Boissonnat, A. Lieutier and M. Wintraecken, *The reach, metric distortion, geodesic convexity and the variation of tangent spaces*, J. Applied and Computational Topology 3 (2019), 29–58, DOI https://doi.org/10.1007/s41468-019-00029-8. Their Theorem 1 applies to arbitrary closed positive-reach sets and bounds intrinsic distance of two points at chord length <2τ by 2τ arcsin(chord/(2τ)). Their Proposition 1 is the strictly subreach closed-ball topological ball result for C^{1,1} manifolds, not the critical result proved here. We use these prerequisites with attribution; no new claim about the existing strictly subreach theorem is made.

## 1. Elementary contraction when the center is strictly inside the reach tube

For any closed A with reach τ, the nearest projection π_A is uniquely defined and continuous on the open tube where distance to A is <τ. Continuity can be shown directly: any convergent sequence of input points in this open tube has bounded nearest points, any convergent subsequence of them limits to a nearest point of the limiting input by continuity of distances, and uniqueness then forces the whole sequence to converge to that nearest point.

If δ<τ, define for x∈A∩B and 0≤t≤1
    H(x,t)=π_A((1−t)x+t c).
For t<1 the projection input z=(1−t)x+t c satisfies dist(z,A)≤||z−x||=t||x−c||≤t τ<τ. At t=1 its distance to A is δ<τ, so H is continuous and well defined on the whole parameter product. Moreover
    ||H(x,t)−c||≤||H(x,t)−z||+||z−c||
                 =dist(z,A)+(1−t)||x−c||
                 ≤||x−c||≤τ.
Thus H remains in A∩B, and indeed never increases distance above the starting radius. At t=0 it is x, and at t=1 it is the fixed point π_A(c) belonging to A∩B. This gives the claimed contraction, for arbitrary closed reach sets and all compactness/nonmanifold edge cases in this branch. The argument also works for any radius≤τ with center strictly within the tube whenever the intersection is nonempty.

## 2. Contact-only critical sections are spherically convex

Assume δ=τ, so every point of A lies outside the open ball and the contact set Z=A∩S(c,τ) is nonempty compact. Take any two distinct nonantipodal p,q∈Z. By the chord formula on the sphere, their unique shorter spherical geodesic has length
    D_S(p,q)=2τ arcsin(||p−q||/(2τ)) < πτ.
The cited reach metric theorem asserts d_A(p,q)≤D_S(p,q), including existence of rectifiable paths for this finite bound. A length-minimizing rectifiable path γ in A exists: use approximating paths of lengths uniformly bounded above, each parameterized at constant speed on [0,1], whose images lie in a fixed bounded region near p. Arzelà–Ascoli gives a uniformly convergent subsequence into closed A, and the lower semicontinuity of curve length gives an actual minimizer. This argument does not require compactness of the whole set A.

Radial projection onto S(c,τ),
    R(x)=c+τ(x−c)/||x−c||,
is defined along the outside curve γ and has differential operator norm≤τ/||x−c||≤1 there. The projected path on the sphere connects p and q, so it has length at least D_S(p,q); the projection inequality gives
    D_S(p,q) ≤ Len(R∘γ) ≤ Len(γ)=d_A(p,q) ≤ D_S(p,q).
All these inequalities are equalities. If γ contained any point strictly outside the sphere then by continuity an open subinterval in an arclength parametrization would lie at distance at least τ+ε from c for some ε>0; the projected length there would be at most τ/(τ+ε) times its positive original arclength, a strict total reduction. Thus γ lies entirely on S(c,τ). It has spherical minimizing length and hence is exactly the unique shorter great-circle arc because p,q are nonantipodal.

Consequently the contact set contains the shorter great-circle arc between every nonantipodal pair of its points. We impose no fictitious uniqueness or shorter-arc claim for antipodal endpoints. In the normalized unit sphere coordinates, let Z'=(Z−c)/τ. Then
    C={t u : t≥0, u∈Z'}
is a closed convex cone. Closedness follows since Z' is compact, and if vectors t_j u_j converge to a nonzero finite vector their norms converge to its norm and their directions converge to its normalized direction. Convexity (closure under nonnegative sums) follows from the shorter great-circle arc property: the normalized sum of positively scaled nonantipodal unit vectors is a point on their shorter arc; if the directions are antipodal their nonzero sum points in one of the two original directions, or is zero. Collinear identical directions are immediate. Thus every pair-sum lies in C, and C is a cone by definition. Conversely C∩S^{D−1}=Z' exactly.

This establishes the full spherical convexity statement directly from metric distortion, including the general nonmanifold setting.

## 3. Exact topology of a spherical cone section, including lineality

Let C be any nonzero closed convex cone in Euclidean space, and s=dim span(C)≥1. Let L=C∩(−C) be its linearity subspace, dim ℓ. Then
    C=L ⊕ C_0,   C_0=C∩L^⊥.
Indeed if x∈C then its orthogonal projection to L belongs to L, and subtracting that vector (whose negative also belongs to C) puts x−proj_L x in C_0. The converse follows by addition. C_0 is a pointed closed convex cone (contains no nonzero line), and dim span(C_0)=s−ℓ.

If C=L is linear, then C∩S is exactly the great sphere S^{s−1}; this includes s=1 giving the two antipodes S⁰. Otherwise t=s−ℓ≥1. In its own span the pointed cone C_0 has a strictly positive linear functional on all its nonzero elements: take the compact set C_0∩S. Its convex hull cannot contain zero, because any nonzero positive combination summing to zero would give a nonzero direction belonging to both C_0 and −C_0. Strictly separate the compact convex hull from zero (for example use its nearest point as the functional). The affine section of C_0 where this functional equals one is therefore a compact convex set with nonempty relative interior of dimension t−1. It is a topological closed (t−1)-ball, by radial parametrization from a relative interior point; when t=1 it is a point. Radial normalization maps it homeomorphically onto C_0∩S.

The whole section C∩S is the spherical join
    S^{ℓ−1} * (C_0∩S),
where an element with both orthogonal components nonzero is written cosθ u+sinθ v with unit u∈L, unit v∈C_0, 0<θ<π/2; the usual endpoint identifications give the homeomorphism by compactness. When ℓ=0 simply the pointed section remains. When ℓ>0 this join is a closed (s−1)-ball: joining a sphere with a closed ball is again a ball (express the ball as a cone on its boundary sphere for positive dimension and use the standard sphere join identity; a point gives a cone directly). This proves the exhaustive ball-versus-great-sphere classification, including all lineality levels, without assuming that a cone lies in an open hemisphere. In the pointed case it does lie in an open hemisphere by the strictly positive functional; in the nonpointed case that need not hold.

Consequently the only possible disconnected nonempty spherical cone section is the great S⁰ of two antipodal singleton points. Combined with the contraction case this is a sharp general positive-reach conclusion.

## 4. Manifold dimension bound and the regular closed k-ball branch

Assume now M is a compact connected C² embedded k-manifold without boundary, k≥1. Its reach normal guard states that for any p,q∈M and any unit vector normal to T_p M,
    |n·(q−p)|≤||q−p||²/(2τ).
It follows from the empty open normal tangent balls of radii≤τ, which in turn are the standard reach normal tube theorem (including the endpoint radius by a limit). The second fundamental curvature bound
    ||II_p(v,v)|| ≤ ||v||²/τ
follows directly by expanding q along any C² curve in M through p with initial tangent v and taking the second-order limit of this guard in all normal directions.

Let δ<τ, write f(x)=||x−c||² restricted to M, and let p be its unique global minimum by reach. If δ=0 then p=c and the restricted Hessian of f at p is twice the identity on T_p M. If δ>0 then c−p is normal, and in any tangent direction v the Hessian at the minimum satisfies
    (1/2) Hess_p f(v,v)
         = ||v||²−⟨c−p,II_p(v,v)⟩
         ≥ (1−δ/τ)||v||²>0.
This formula also covers δ=0. Thus p is a nondegenerate minimum. The C² Morse lemma supplies local coordinates near p in which f=δ²+||u||²; and compactness plus uniqueness of the global minimum ensure that a sufficiently small sublevel lies entirely in that chart. Choose such a small regular level a>δ². Then f⁻¹((−∞,a]) is homeomorphic to a closed k-ball with its boundary sphere at f=a.

There are no critical points of f on the whole band a≤f≤τ². Otherwise at q in that band c−q is a normal of length r∈[√a,τ], and the open tangent ball centered at c of that radius is empty of M by the reach guard (including critical endpoint τ). But δ<√a≤r, contradiction. This also treats precisely the critical sphere level τ².

The regular band f⁻¹([a,τ²]) is a collar product f⁻¹(a)×[a,τ²]: use the normalized gradient vector field V=∇f/||∇f||², whose integral curves move f at unit speed. The function is C² on the C² manifold, its induced metric in C² charts is C¹, hence this field is locally C¹ on the regular set and has unique local flow. The regular compact band gives uniform flow existence across all these levels (or extend slightly past the band using the positive gradient margin there). Flow by the appropriate time yields the product identification and its continuous inverse. Attaching this collar to the initial k-ball along its boundary sphere is again a closed k-ball by radial rescaling. This is the precise regular critical-level conclusion, not just contractibility. The only possible δ<τ nonempty intersection has nonempty relative manifold interior.

In the δ=τ branch we already know the section is C∩S after normalization. If s=dim span C, the cone has nonempty relative interior in its span; choosing a nonzero relative interior direction gives a nonempty open spherical patch of dimension s−1 inside the contact set. That smooth patch lies within M, so its tangent subspace is contained in a k-dimensional tangent of M, proving s−1≤k. Thus either the ball or entire great sphere section has dimension at most k. If the latter is a great k-sphere, its inclusion into the k-manifold M is open by the inverse function theorem for equal-dimensional embedded smooth manifolds (equivalently invariance of domain), and closed by compactness. Connectedness of M then forces M equal to this precise sphere translated to c and radius τ in its affine subspace. No such rigidity is asserted for contact spheres of lower dimension; for example tube-like manifolds can carry those.

## 5. Explicit structural consequences

- At the critical radius every nonempty manifold-ball intersection is a ball or a full great sphere, with the only noncontractible types those spheres. There is no other topology.
- Even for arbitrary positive-reach closed sets, a critical contact with no antipodal pair is pointed spherical convex: its contact directions lie in an open hemisphere and its homotopy type is a point. Contractibility of the δ<τ branch is explicit independently of manifold arguments.
- For any intrinsic dimension, at radii≤reach no ball can produce a disconnected intersection containing three or more points. The unique possibility for a disconnected nonempty section is exactly two antipodal isolated points at the critical radius and center distance exactly reach. Open critical balls cannot realize that exception.
- These are continuum topology statements. The space may have finite exact sampled traces with more intricate combinatorics even when the continuum sections are balls or spheres. We do not use this theorem alone to infer global finite trace hypergraph hitting numbers in dimensions k≥2; the exact curve k=1 hitting analysis is a separate result.

A subsequent construction/rigidity packet treats which of these spherical cone sections can actually occur on smooth/convex hypersurfaces. It is intentionally separate from this classification proof.