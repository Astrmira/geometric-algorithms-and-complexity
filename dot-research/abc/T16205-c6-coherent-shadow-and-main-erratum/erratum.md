# Addendum: the main first-divergence construction is already a convex-planar-shadow stock

## 1. Correction of the constant-color conjecture, and significance

The preceding planar projection/secondary flip interval theorem introduced the class of actual simplicial four-polytopes whose vertices project bijectively to the vertices of a strict convex polygon. It left a conjecture that this class might have bounded weak chromatic number, and a weaker polylogarithmic version.

The **bounded constant-color version must be withdrawn**: the main monograph's existing high-transversal first-divergence Delaunay construction already admits precisely such a projection, including its inscribed S³ image. Its known independence fraction tending to zero gives unbounded weak chromatic number within this very class. The weaker quantitative subpolynomial/polylogarithmic possibility is not contradicted. This is a mathematical correction, not merely a change of wording: it identifies the actual main high-transversal geometry with coherent two-dimensional secondary associahedron shadows. Thus that shadow model is a direct route to the original C6 polynomial-scale goal, not an auxiliary class known to exclude the existing result.

The main theorem's quantitative bound and strict empty spheres are the monograph's existing premises (main branch, paper/geometric-transversals/chapters/13-facets.tex, Theorem tetra and proof). The new point below is the additional planar projection property, verified by a uniform curvature margin.

## 2. Convex parabola-strip lemma

Let X_1<...<X_N be arbitrary distinct real numbers with min consecutive gap g>0, and let q_i=X_i²+e_i where 0≤e_i≤E<g². For any i<j<k, compare the two secant slopes:
 (q_k−q_j)/(X_k−X_j) − (q_j−q_i)/(X_j−X_i)
 = X_k−X_i + (e_k−e_j)/(X_k−X_j) − (e_j−e_i)/(X_j−X_i)
 ≥ 2g−2E/g > 0.
 Thus the slopes are strictly increasing and every ordered triple has the same strict positive planar orientation. Each point (X_i,q_i) lies on the strict lower convex chain: choose at each nonendpoint a slope between its two adjacent slopes to give a strict supporting line through it (all other secant slopes lie on the respective sides by the triple inequality); endpoints are extreme too. The closing chord gives a strict convex polygon with precisely these N vertices, in the listed X-order along the chain.

Crucially the bound depends on **min gap and residual range**, not on the largest X value or total X-span. Arbitrarily large translations along the X direction do not cause a problem if the e_i stay bounded.

## 3. Apply the lemma to the main actual Delaunay construction

In the monograph's first-divergence proof, the finite leaf positions x_i are all distinct. For each leaf i and local label b=1,...,k the actual 3D site is
 P_{ib}=(X_{ib}, λ² Z_{ib}), where
 X_{ib}=x_i+λ b,
 Z_{ib}=Y_i+λ b V_i+λ² B_b∈R².
 Its ordinary paraboloid lift in R⁴ is
 L_{ib}=(X_{ib}, λ² Z_{ib}, q_{ib}),
 q_{ib}=||P_{ib}||² = X_{ib}² + λ⁴ ||Z_{ib}||².

For any fixed finite tree, put g_0=min distinct leaf gap |x_i−x_j|>0. Choose λ sufficiently small that kλ<g_0/2 and λ<g_0/2. Then all X coordinates are distinct, leaf groups do not overlap, and every consecutive gap is at least λ (within a leaf the gaps equal λ; across leaves they exceed g_0−kλ). For λ≤1 the finite numbers Z_{ib} have a fixed norm bound C_tree independent of λ. Choose also λ² C_tree²<1/2. The residual range E=λ⁴ C_tree² then satisfies E<λ²/2≤g²/2. The lemma gives a strict convex polygon **of all lifted sites** under the ordinary affine projection
                         L ↦ (X,q).
 This factor imposes no conflicting requirement on the original main sphere construction: all its strict empty-sphere support and independent contact determinant signs hold for sufficiently small positive λ, so it is valid to choose λ smaller still.

The original construction's O(log n) precision can be preserved. The main proof supplies a common polynomial-size denominator for all macro x_i,Y_i,V_i,B_b and nonzero leaf differences; hence for absolute constants their magnitudes are polynomial in the finite stock size N_k and nonzero leaf gaps are at least N_k^(−C). The new two inequalities above are achieved by increasing the absolute exponent in the original choice λ=N_k^(−C'). The original proof establishes its strict finite determinants for all sufficiently small λ using exactly such a power choice, so increasing this exponent preserves them. All projected convexity margins and coordinates therefore still have polynomial-size rational denominators. This is not a zero-limit geometric approximation: choose one actual positive rational λ satisfying the simultaneous strict inequalities.

The main construction has a true strict empty sphere for each prescribed first-divergence tetrahedron. The paraboloid lift exposes each as a true lower tetrahedral facet. Thus the existing independence bound for the prescribed hypergraph applies without change to the full convex 4-polytope, now with its additional convex planar projection.

## 4. Copies, exact sample size, and GP perturbation

The main proof interpolates to arbitrary sample sizes by placing copies of a finite tree stock far apart along an axis, keeping exactly N sites and preserving prescribed empty spheres within each copy. Choose that axis to be the X direction. This is always allowed because the sphere-separation argument uses sufficiently large translations, not a preferred direction. Translate each copy by (C_i,0,0) in actual R³. Its new paraboloid projection pair is (X+C_i,(X+C_i)²+λ⁴||Z||²), so the residual bound E is unchanged. Make the gaps between copies exceed λ, in addition to the prescribed sphere separation, which is compatible with choosing large spacing. The parabola-strip lemma works uniformly over all copies regardless of the possibly large total span. Deleting points preserves strict convex-position projection and the min-gap/residual bound.

The final GP perturbation in the main proof can be chosen additionally small compared to λ² in physical coordinates, for example bounded by a sufficiently small positive power of N. After perturbation the X gaps remain ≥λ/2, and the two transverse coordinates remain bounded by a constant multiple of λ² C_tree (if necessary enlarge C_tree≥1 before choosing λ). Increase its exponent again so the residual bound remains smaller than (λ/2)². Thus the strict parabola-strip condition is maintained, in addition to the old true sphere signs and full GP. Such a further reduction of the rational grid neighborhoods preserves the main polynomial bit estimates and forbidden-lines/planes/spheres avoidance argument. The new condition therefore holds for the actual GP all-N stocks, not only unperturbed limits or a subsequence.

## 5. Inherited projection in the genuine S³ image

The main stereographic map of actual R³ sites is
 Φ(P)=(2P,q−1)/(1+q),  q=||P||² .
 Its first and fourth Euclidean coordinates give the planar projection
             (2X/(1+q), (q−1)/(1+q)).
 This is exactly the projective plane transformation of (X,q) induced on homogeneous triples by the invertible map
                (1,X,q) ↦ (1+q,2X,q−1).
 Its determinant is positive (4), and all its normalizing divisors 1+q are strictly positive. It therefore preserves all strict triple orientation signs, equivalently convex position (positive projective normalization maps positive convex representations to positive ones). The S³ points consequently have all their vertices projecting bijectively to one strict convex polygon under this ordinary two-coordinate affine projection. Dilation before stereography does not alter the parabola-strip inequality, as both sides scale quadratically.

This proves the inscribed version of the main high-transversal theorem lies in the actual planar-shadow/secondary flip class. Its existing asymptotic
                α(P) ≤ (1+o(1)) N sqrt(lnln N/(2 ln N))
 in particular gives weak chromatic number ≥Ω(sqrt(ln N/lnln N)) in that class. A constant bound is false even within true inscribed planar-shadow polytopes.

## 6. Exact small physical controls

The standalone BigInt/rational checker independently implements the main quartic recurrence and the actual lifted coordinates above for two small trees (k=2,m=3 and k=3,m=2). It chooses one extremely small exact positive rational λ in each. It checks the full min-gap and residual margin E<g², every adjacent secant convexity condition, and every one of the 20 and 2,024 ordered planar triple determinants both before and after the exact homogeneous stereographic-plane transform. This verifies the strict physical convex polygon projection, not only a center curve approximation.

Independently it reconstructs every selected first-divergence tetrahedron and verifies the true four-point affine determinant in R³, its strict supporting paraboloid form with positive q coefficient, and every outsider comparison, all exact rational geometry: 3 selected tetrahedra / 6 outsider signs in the 6-point tree, and 28 selected tetrahedra / 560 outsider signs in the 24-point tree. These are finite controls on the existing formula plus its new projection lemma, not the proof of the monograph's all-N asymptotic.

Run node check.js (exact integer determinants may take tens of seconds); compare exact JSON with control.json.

## 7. Revised separate bold conjecture (the constant version is expressly withdrawn)

A natural stronger quantitative planar-shadow conjecture is that the minimum independence number of all actual planar-shadow GP four-polytopes on N vertices satisfies
              α_min,shadow(N) = Θ(N sqrt(lnln N/ln N)).
 The upper half of this rate is already the main first-divergence construction by the additional projection argument above. The lower half is entirely open. Even a weaker lower bound N/(log N)^C for some absolute finite C would be significant. The actual coherent flip-cycle/secondary shadow formulation gives a potentially new proof mechanism outside the old single-branch and fixed-order architectures. A counterexample at a genuinely faster rate would reveal a new organized mechanism of flip quadrilateral saturation, and a polynomially smaller rate would settle the main original C6 construction goal within this meaningful subclass. Either direction matters.

The original constant-color version from the earlier shadow packet is refuted by §5; it is kept as historical context only and should not be repeated as open. The corresponding stronger combinatorial constant-color conjecture for all single-interval flip cycles is also refuted, since these actual coherent shadow cycles satisfy that condition.
