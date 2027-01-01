# Rational ball-halfspace convex bodies realize arbitrary smooth spherical domains homeomorphically as extreme-point components

## Statement

Every proper compact full-dimensional smooth domain N in a unit sphere S^m (m≥1), with smooth boundary, is homeomorphic to a clopen subset C of the extreme-point space of a full-dimensional compact convex body
   K = closed unit ball ⊂ R^{m+1} ∩ a finite family of rational affine halfspaces.
If N is connected, C is a connected component; otherwise it is a union of its components. All dimensional Hausdorff face spaces of K are compact; every positive-dimensional one is finite. The homeomorphism type of C is preserved under sufficiently small perturbations of these finitely many cap parameters, with centers remaining on the sphere.

This strengthens the preceding homotopy universality result T14850 compact convex face-space topological universality: for an arbitrary finite polyhedron the smooth regular-domain thickening still yields its homotopy type (not necessarily its homeomorphism type), but the chosen smooth domain itself is realized homeomorphically, and the body can be specified by rational cuts.

## Proof

Use the preceding cap construction and signed-distance tubular arguments on N. Let p run over the compact smooth boundary, let n_p be its outward unit tangent normal in S^m, and write γ_p(t)=cos(t)p+sin(t)n_p, where t is signed geodesic distance in a fixed smooth normal collar. Choose δ>0 very small in that collar. Choose finitely many unit cap centers v_i outside N with dist(v_i,N)≥δ and caps of angular radius 2δ covering all points outside N with dist(x,N)≥δ/4. Existence was proved in the preceding packet: if the distance is ≥δ take the point itself as an allowable center, while distances in [δ/4,δ) use the normal-ray point of distance δ. Compactness gives a finite cover.

Let the cap scores be
   h_i(p,t)=v_i·γ_p(t)−cos(2δ).
For this enhancement use the full collar interval −2δ≤t≤δ/4. At the inner endpoint every score is strictly negative: a point of signed distance −2δ is at distance at least 3δ from any center (a geodesic must cross ∂N), which exceeds the cap radius. At the outer endpoint at least one score is strictly positive by the cover. For each i and every point of this interval where h_i≥0, its center has distance at most 4δ from p by the triangle inequality. The smooth ambient extension of the signed-distance function gives n_p·v_i≥δ−O(δ²) uniformly, since the center has signed distance at least δ and is now near enough to p for Taylor expansion. The derivative
   ∂_t h_i = −sin(t) v_i·p + cos(t) v_i·n_p
is therefore uniformly strictly positive wherever h_i≥0 (for t≤0 the first term is nonnegative since v_i·p>0; for positive t≤δ/4 its magnitude is at most δ/4). With δ sufficiently small one may take a uniform lower bound δ/3. This is exactly the argument of the previous theorem with only the constants of the wider collar changed.

The maximum
   H(p,t)=max_i h_i(p,t)
has for every p a unique zero τ(p) in (−2δ,δ/4), is negative below it and positive above it. In detail, continuity and the inner/outer endpoint signs give existence; any cap score that reaches zero becomes and remains strictly positive outward on the rest of the interval, since at any nonnegative score its derivative is uniformly positive. Thus once the maximum reaches zero it is strictly positive everywhere later, which proves uniqueness and signs. The zero τ(p) is continuous in p: any subsequential limit along p_n→p is a zero by joint continuity, hence is the unique τ(p); the entire zero graph is in a fixed compact interval.

The retained set C=S^m\⋃ open caps is therefore precisely the deep core N_{−2δ}, together with all normal segments γ_p([−2δ,τ(p)]). In particular the map from N to C that fixes the core and on its collar rescales
   t∈[−2δ,0]  ↦  −2δ+(t+2δ)(τ(p)+2δ)/(2δ)
along the fixed normal ray at p is a continuous bijection, with continuous inverse by the positive denominator and the collar coordinates. It matches continuously to the fixed core. Hence C is homeomorphic to N.

Now perturb the cap parameters slightly so each center v_i is a rational unit vector on S^m and each threshold b_i is rational sufficiently close to cos(2δ). Rational unit vectors are dense by rational stereographic coordinates. Choose the approximation small enough that every center is still outside N at distance at least 3δ/4, and every angular cap radius arccos b_i is at most 9δ/4. The finite open cover of the compact set dist(x,N)≥δ/4 has a positive uniform maximum score margin, so this outer sign remains strict after all small perturbations. At the inner core signed distance −2δ or deeper, the distance to every perturbed center is ≥11δ/4, which still strictly exceeds the new radius ≤9δ/4. In the collar, a nonnegative score puts the perturbed center within 17δ/4 of p, still inside the same uniformly smooth tubular/ambient Taylor regime. Its outward normal component is at least 3δ/4−O(δ²), and hence the score derivative stays strictly positive wherever nonnegative, with a positive uniform bound (for instance δ/4 for δ small enough). These estimates depend only on the chosen δ and finite cover margins, so the same unique-zero/continuous-rescaling proof works for all sufficiently small such perturbations.

Now set
   K={||x||≤1} ∩ ⋂_i {v_i·x≤b_i}.
All v_i and b_i are rational, b_i>0, so it is full dimensional with origin interior. The sphere portion is exactly the retained C for the perturbed caps. As proved in the preceding universality theorem, every sphere point of K is extreme; every interior-ball point has minimal face determined by its active halfspaces. Thus F_0(K) is C plus finitely many isolated vertices inside the sphere, and every positive-dimensional face space is finite. All face spaces are compact. Because C≅N (via normal rescaling), the claimed stronger homeomorphic realization and robust rational controls follow.

The word rational describes the defining halfspaces and unit ball, not a claim that the entire continuum of extreme points consists of rational coordinates. This theorem is independent of H(16,3), of topological polytopal realization space universality, and of exact homeomorphic realization of arbitrary singular complexes.
