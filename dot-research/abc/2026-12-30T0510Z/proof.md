# C5 — saturation-preserving rational spherical motion and an actual 13-safe-five 16-stock

**New physical result.** The previous 16-point 14-safe-five actual integer stock admits a rational motion of one label along a sphere-preserving saturated-pair path that reaches a genuine 16-point stock with **13 safe fives, 88 ordinary exact pairs, 207 ordinary exact triples**, affine and sphere general position. The exact rational path endpoint and rounded integer representation both independently reproduce those counts. This improves the actual known control, not the universal H(16,3) upper/lower status: H(16,3) remains in {11,12}. No claim that the motion is a complete optimization over all possible configurations.

## 1. A general sphere-preserving de-saturation path

Take a convex-position affine GP stock on the unit sphere S³⊂R⁴, n≥7. Let A={a,b} be a saturated missing edge for strict signed caps, meaning it has exactly three single-vertex strict three-cap unlockers E={e1,e2,e3}. The earlier saturated-core theorem states C=A∪E is an affine basis in R⁴ and every other point y has **positive** affine barycentric coefficients β_a,β_b on A and **negative** coefficients β_e on all E. Conversely this sign pattern characterizes the saturation. The tetrahedra E+a and E+b are true facets.

Fix any convex combination u=Σγ_e e with all γ_e>0 and Σγ_e=1 (a point strictly inside the triangle E). Let x be the second intersection of the line from b through u with the unit sphere. Explicitly
    λ=−2 b·(u−b)/||u−b||²,   x=b+λ(u−b).
Strict convexity of the unit ball gives λ>1 (the point u lies strictly inside it), and x∈aff(b,E), with coefficients x=(1−λ)b+λΣγ_e e. In particular the segment b,x contains u in its relative interior. The hyperplane through b,E was a supporting facet hyperplane of the original full hull, with a and all other labels strictly on its same side.

For s∈[0,1], take w_s=(1−s)a+s x, and define the moved unit-sphere vertex
    v_s=w_s−b,
    L_s=−2 b·v_s/||v_s||²,
    a_s=b+L_s v_s.
For s=0, a_s=a; for s=1, a_s=x. For 0<s<1, w_s is strictly inside the sphere, so L_s>1. (The line from b to w_s meets the unit sphere again at precisely this positive multiplier.) The original affine barycentric coefficients of a_s in C are
    α_a=L_s(1−s)>0,
    α_b=1−L_s(1+s(λ−1))<0,
    α_e=L_s s λ γ_e>0.
At s=0 the non-a coefficients are zero and the original saturation holds. For every other point y outside C, solve its old barycentric expansion for the moving basis C_s={a_s,b}∪E:
    β'_a=β_a/α_a>0,
    β'_b=β_b−β'_a α_b>0,
    β'_e=β_e−β'_a α_e<0.
Thus **all saturation signs remain unchanged along the entire open segment 0≤s<1**, even if unrelated geometric degeneracies occur. The moved point is distinct from every old label: its α_a>0 excludes equality with any b/E, and its α_b,α_e signs differ from every exterior y. On the sphere all distinct points are exposed convex vertices. The core remains an affine basis because α_a>0. Therefore the missing pair stays saturated with exactly the same three unlocker labels at all these parameters.

At s=1, all five contacts a_1=x,b,E lie in the old supporting facet hyperplane F_b, with the 2+3 Radon partition {x,b} versus E because their open segment meets relint conv E. The point x is distinct from all old points (it has α_a=0, α_b<0, positive E weights; the other exterior points have β_a>0).

The construction can choose u generically in the open triangle. Radial projection from b maps this triangle to an open two-dimensional patch on the sphere section F_b∩S³. Distinct old four-point hyperplanes intersect F_b in smaller-dimensional sets; there are finitely many, so avoid them all to obtain an isolated five-contact wall (old stock GP). Likewise any fixed stereographic pole N can be avoided **along the entire path**: the path is contained in the two-dimensional affine plane through a,b,x. If N is a distinct third sphere point, its presence in this plane would force x into the fixed plane through a,b,N; its intersection with F_b has dimension at most one since a∉F_b. The varying open patch can avoid this finite-dimensional exceptional set. If N coincides with any old point one chooses a different chart; actual physical finite stocks use a pole distinct from all labels.

For s>1 sufficiently close to 1 the formula continues on the sphere with L_s>0, α_a<0 and the other signs still α_b<0, α_e>0. Then as α_a approaches zero from below, the transformed exterior barycentric coefficients have the **reversed** signs: negative on a_s,b, positive on all E (the terms β'_a α_b and β'_a α_e dominate the old bounded coefficients). Hence E becomes a saturated minimal nonface of size three with two unlockers A: each core facet C_s\{e} is supporting because the corresponding coordinate is positive for all exterior points; these facets contain the pair A and every proper subset of E, and the reverse circuit sign proves E itself nonface. Thus A becomes an edge, E loses its triangular-face status. At an isolated supporting wall this is the geometric two-tetrahedron to three-tetrahedron flip, with the reverse operation transforming a maximal-unlocker missing triangle into the maximal-unlocker missing pair. No assertion is made that the entire path from s=0 crosses no other walls, or that this core flip itself decreases safe-five count.

## 2. A completely rational physical path

Use original integer physical coordinates P_i in common units 10^-10, i.e. actual p_i=P_i/D, D=10^10. Inverse stereographic projection from N=(0,0,0,1) gives sphere coordinates
    U_i = (2D P_ix, 2D P_iy, 2D P_iz, ||P_i||²−D²)/(||P_i||²+D²).
For rational weights γ_e and rational parameter s, every operation of Section 1 is rational: the second intersection multiplier −2 b·v/||v||² has only rational products, sums and division. Project back via physical coordinates (U_x,U_y,U_z)/(1−U_4). The full stock shares positive rational denominators; clearing them uniformly gives a literal integer coordinate stock with unchanged ordinary Euclidean ball traces. The signed-cap saturation property is preserved between sphere and homogeneous paraboloid lift because their homogeneous row vectors differ by an invertible linear map and positive row multipliers. This is an actual sphere-preserving Euclidean geometry operation, not a free four-dimensional relaxation.

One may also see that all event intersections along such a path have a quadratic parameter description. Write v_s=A+sB in four-vector notation. Then
    a_s=b−2(b·v_s) v_s/(v_s·v_s).
Evaluating any affine spherical hyperplane form l(a_s) and multiplying by the positive v_s·v_s yields a polynomial of degree at most two. For a physical four-old-site sphere equation F(z)=D0||z||²−C·z+b0, its spherical hyperplane after multiplying by 1−U_4 is
    (D0+b0)−C·U_{1:3}+(D0−b0)U_4.
For a physical three-old-site plane z↦A0·z+b0 the corresponding form is A0·U_{1:3}+b0(1−U_4). Thus the previously proved low-order insertion wall families can be sampled very effectively along these geometrically motivated paths, rather than random position changes.

## 3. The new 13-hole actual endpoint

Take the literal old 14-hole stock in input.json (the shared previous exact physical control with 87 ordinary pairs and 209 ordinary triples). It has 13 saturated signed-cap nonedges. For each, each choice of moving endpoint, and each of 13 positive barycentric weight triples, numerically solve the shallow event polynomials and evaluate candidate midpoint locations over a bounded parameter interval [0,2]. This is only a discovery method: root approximation, near-degeneracy rejection and bounded path selection do not provide a complete exact search or a global lower bound. There were 338 paths, 41967 midpoint evaluations (54 invalid near-degenerate cases), and two improving numerical records. The prior physical geometry is not altered except the designated single coordinate at each candidate.

The winning actual path is:
    moving index j=4,
    other endpoint index k=3,
    E indices [0,12,14],
    triangle weights [20,1,1] normalized by 22,
    s=1153/1250 = 0.9224.
The approximate winning parameter interval was [0.9198176225789956,0.924997702759663]; the selected simple rational s lies inside it. This interval itself is numerical discovery, not relied upon in proof; the exact actual stock is reconstructed directly at s.

The moving physical coordinate in rounded integer units 10^-10 is [2418507758,−1367501931,−3338096539]. The exact true path coordinate is a rational triple, recorded in results.json along with the exact 928-bit common integer scale and all 16 resulting literal integer coordinates. No approximation is needed to reconstruct it.

The independent exact sphere center catalogue enumerates all 1820 four-contact orientations and 21840 off-contact powers on the true rational endpoint cleared to integers. There are zero ties, 88 pair traces, 207 triples, and 13 safe fives. Applying the same exact catalogue to the nearby integer-rounded representation independently yields the identical counts and masks. The original physical stock is exactly 14 holes, and the move is strictly before the saturation wall; 55 independent exact positive/negative affine barycentric coefficient checks over the 11 exterior points confirm that the pair {3,4} remains saturated with its original unlockers {0,12,14}. The improvement comes from earlier other geometric events along the path, not from forcibly changing the saturated pair into an edge.

## 4. Exact wall, pole, and two-sided mutation controls for this path

At the exact rational s=1 wall, the moving site is on precisely the sphere through old labels [0,3,12,14]; all other 1364 spheres through four fixed old labels do not contain it. All 455 old-three plane orientation signs are nonzero. This independently verifies physical isolation of the targeted wall, not merely a generic theoretical assertion. The sphere-side affine determinant approach also checks that the projection pole N is not in aff(a,b,x): all four 3×3 minors of the three coordinate differences in R⁴ are nonzero in the concrete rational data. Hence the entire spherical trajectory used here is a finite physical stereographic path.

At each of the following exact rational parameters, independently reconstruct the sphere and actual physical coordinates, then all ordinary ball pair/triple masks and the 55 exterior saturated-core barycentric signs:
| s | ordinary pairs | ordinary triples | safe5 count | positive core sign side |
|---|---:|---:|---:|---|
|0|87|209|14|{3,4}|
|1153/1250|88|207|13|{3,4}|
|999999/1000000|90|204|22|{3,4}|
|1000001/1000000|91|203|22|{0,12,14}|

Every regular sample is strict physical GP: 1820 affine orientation and 21840 off-contact sphere-power tests, zero ties. The local flip across these near-wall parameters changes exactly one ordinary pair and one ordinary triple: pair mask24 ({3,4}) is gained, triple mask20481 ({0,12,14}) is lost; no other pair or triple mask changes. The independent barycentric sign reversal is fully checked, confirming the saturated edge-to-triangle flip. The safe-five count at this exact local flip stays 22, illustrating why one cannot infer automatic hole reduction from the operation. The earlier rational s=1153/1250 is the genuine 13-hole improvement.

## 5. Replay and limitations

Run node replay.js input.json. It reconstructs the old and proposed actual integer stocks, computes the rational stereographic path using reduced BigInt fractions, independently rebuilds the exact ordinary sphere-power catalogues, and checks the isolated wall, absence of projection pole, two-sided barycentric signs and exact local pair/triple mutation. results.json stores both the exact path endpoint (not just rounded coordinates) and rounded variant, and wall-results.json contains every exact check. discovery.js and discovery-results.json document the bounded numeric shallow-path search; no approximate result is used as a geometric certificate.

The old and new actual coordinates remain distinct finite GP Euclidean spots. The general saturation-preserving sphere motion is a proof for convex inscribed four-dimensional geometry; the 13-hole endpoint is a new literal physical near-witness. It is not a claim that all saturated-pair paths improve holes, that 13 is minimal, that every arbitrary 16-stock has a saturated pair, or that the unrestricted C5 question is solved.

