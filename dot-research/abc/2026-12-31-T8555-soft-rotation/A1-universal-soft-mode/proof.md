# A1: universal first-order rigidity opening and sharp two-scale index entropy for all full-dimensional normalized stocks in d≥3

This resolves the matching-general-polytopes question left after the previous normalized fan-flex integrability and coordinate-box two-scale packet. The earlier box theorem and its proof remain separate. The new key is that **every polygonal 2-face of a spherical/unit polytope has at most one local nonconstant angular parallel-flex mode**, even if it has arbitrarily many vertices. Generic outside-plane perturbations kill all these modes at first order.

## 1. Statement and exact scope

Let P=(p_i) be distinct real unit vectors whose convex hull is full-dimensional in R^d, d≥3; no simpliciality assumption. Use its actual original edge graph E, tangent parameter space V=⊕ p_i^⊥ of dimension m=n(d−1), exact fan-flex kernel

    K = { v∈V : v_i−v_j parallel p_i−p_j for every original edge ij },

with k=dim K and r=m−k. The previous theorem proved the exact local same-fan fiber consists precisely of K in the tangent normalization chart P(v)_i=(p_i+v_i)/||p_i+v_i||. It also proved the general metric upper bound leading to two-scale information upper and transverse lower.

We now prove that there exists a true tangent perturbation direction h for which the derivative A(t)=DΦ(th) of the normalized **original** edge-direction map has r singular values Θ_P(1) and the remaining k singular values Θ_P(t) as t↓0. (If k=0 this is already the ordinary tangent rigidity case.) This gives the missing matching entropy lower via actual nearby-stock packing, with no need to count their new Delaunay edges.

Consequently the sharp local information law for every such fixed full-dimensional normalized stock is

    B_opt(P,R,δ)
       = r log₂_+(R/δ) + k log₂_+(R²/δ) + O_P(m)

for sufficiently small perturb radius R and any positive δ, in the same model of arbitrary shared decoder/index codes with true uniform-sphere top1 decision disagreement ≤δ for every stock in the original tangent radius-R/2 ball. The constants, allowed neighborhood and conditioning are specific to the fixed actual stock. This is NOT a uniform claim as P varies or tends to degenerate geometric limits, and it does not solve the earlier finite atlas conjecture below multiway ambiguity. It is a sharp fixed-reference two-scale precision entropy result.

## 2. Every polygonal unit 2-face has at most one angular flex

Let F be any actual two-dimensional face of the hull. Its affine span is c+W where W=span(F−F) has dimension two and c⊥W. Every vertex p_i of this face is c+x_i with x_i∈W, and because the points are unit, ||x_i||²=1−||c||²=a_F². This radius a_F is strictly positive because F is a genuine polygon. Its vertices form a real cyclic polygon in its face plane.

Fix any global fan flex κ∈K. Along every actual edge within F, κ_i−κ_j is parallel to p_i−p_j in W, so the component t_F=proj_{W^⊥} κ_i is common to every face vertex (polygon graph connected). The full unit tangency condition yields

    x_i·proj_W κ_i = −c·t_F

constant on that face.

Choose a fixed unit 90-degree rotation J of the oriented Euclidean plane W. Thus each tangent-in-plane component uniquely decomposes as

    proj_W κ_i = a x_i + b_i J x_i,

where the coefficient a=−c·t_F/a_F² is common, while b_i may initially vary.

For successive distinct polygon vertices i,j, let e=x_i−x_j. The a contribution is automatically parallel to e. The angular part must satisfy that b_i Jx_i−b_j Jx_j is parallel to e. In an oriented plane det(e,Jv)=e·v, so

    0 = det(e,b_i Jx_i−b_j Jx_j)
      = b_i(e·x_i)−b_j(e·x_j)
      = (b_i+b_j)(a_F²−x_i·x_j).

The last factor is strictly positive for distinct vertices on the circle. This calculation works also if they are antipodal; no division by their midpoint length occurs. Therefore b_j=−b_i on every consecutive edge.

For an odd vertex count all b_i=0. For an even count, b_i=ε_i b with fixed alternating signs ε_i and a single scalar b. On a face edge the angular velocity difference for the unit b choice is parallel to e, so define the real scalar μ_e by

    ε_i Jx_i − ε_j Jx_j = μ_e (x_i−x_j).

Thus the actual parallel scale of κ on this edge has the form

    λ_e = a + b μ_e.

The finite face-specific scalar vector (μ_e) is **not constant**. Otherwise integrating its edge differences around the connected polygon would give ε_i Jx_i=μ x_i+t in W with a fixed t. Dotting with x_i yields μ a_F²+x_i·t=0 at all vertices. Since their differences span W, subtracting forces t⊥W and hence t=0; then μ=0. This contradicts ε_i Jx_i≠0 (positive circle radius). Consequently the face's edge scales are nonconstant iff its alternating angular mode b is nonzero. This holds for even polygons with arbitrarily many vertices, not just squares.

This one-mode fact is particular to actual normalized stocks: arbitrary non-spherical polygon parallel redrawings need not have only one angular mode.

## 3. A generic real tangent perturbation kills all local alternating modes

For each even polygonal actual 2-face F, fix its nonconstant μ_e along the consistently oriented cycle. Consider the linear condition on a true tangent perturbation h∈V

    proj_{W^⊥} Σ_{e=ij around F} μ_e (h_i−h_j) =0.

This is a proper linear subspace of V. Indeed since μ_e is nonconstant around the cycle, the coefficient of at least one vertex i in this sum (difference of successive μ's) is nonzero. Choose all other h zero and choose h_i tangent at p_i with nonzero outside-plane projection. Such a vector exists: take any nonzero n∈W^⊥ and let h_i=n−(n·p_i)p_i. This is tangent and has dot with n equal to ||n||²−(n·p_i)²>0, strictly because p_i has nonzero circle component x_i∈W. Also W^⊥ is nonzero since d≥3. Therefore the displayed linear expression does not vanish identically on V.

There are finitely many actual even 2-faces. Avoid the union of their proper forbidden subspaces, choose such an actual h, and normalize its aggregate tangent norm to one. For every even face the projected sum is nonzero. No independent perturbation directions per face are assumed; one generic real perturbation handles all of them simultaneously.

## 4. First-order opening condition for the complete old edge graph

Let Φ(v) record every original oriented normalized edge direction in the unit table P(v). It is smooth near zero because original edge lengths are positive. Let A(t)=DΦ(t h). At zero the derivative kernel is exactly K: the derivative of normalization of an edge vector is its orthogonal projected variation divided by length.

Suppose κ∈K has a first-order continuation, namely some z∈V satisfies

    A(0) z + A′(0) κ =0.

Consider the actual chart velocity D P_i(th)[κ_i+t z_i], with expansion κ_i+t y_i+O(t²) for some ambient vectors y_i. The unit table itself expands P_i(th)=p_i+t h_i+O(t²). The alleged relation means the normalized old-edge direction derivative is O(t²). On each edge e=ij the velocity difference must then be parallel to its actual perturbed edge up to O(t²), with smooth projected scale λ_e+t λ′_e+O(t²). Equating first-order coefficients gives

    y_i−y_j = λ_e(h_i−h_j) + λ′_e(p_i−p_j),

where λ_e is the base κ parallel scale.

Sum this identity around any actual face polygon in its consistent cyclic orientation. The left sum vanishes. The second sum lies in the face plane W. Projecting onto W^⊥ therefore gives a necessary condition on the first sum. For an even face substitute its established λ_e=a+b μ_e. The constant a part telescopes to zero. This leaves

    b · proj_{W^⊥} Σ μ_e(h_i−h_j)=0.

By the generic perturbation choice in section 3 the projected factor is nonzero, so b=0. Odd polygon faces already have no angular mode. Thus every actual 2-face has constant λ on its boundary edges.

### Edge connectivity through actual vertex figures

This implies all original edge scales are globally equal, including in a nonsimplicial hull. At any vertex p_i, take its actual vertex figure: intersect the polytope by a sufficiently close supporting cut around that vertex. Its vertices correspond to original edges incident to p_i, and its edges correspond to original 2-faces incident to p_i. The vertex figure is a convex polytope and has connected edge graph (e.g. the increasing-edge path argument for any generic linear objective). Therefore any two edges incident to p_i can be connected through a sequence of actual 2-faces sharing that vertex. Their λ values agree along this sequence. The original hull graph is connected, so the common scale propagates to every edge of P.

All κ differences are consequently one global scalar multiple of P differences, i.e. κ_i=a p_i+t0. Unit tangency implies a+p_i·t0=0 for all i. Full affine dimension implies t0=0 and hence a=0. Therefore κ=0.

We have proved that A′(0) maps the complete old-edge kernel K injectively modulo im A(0):

    A(0)z + A′(0)κ=0, κ∈K  ⇒ κ=0.

This is a true general first-order opening result, not an assumption of generic perturbation numerical rank. It uses exactly spherical polygon face geometry.

## 5. Singular-value scaling and information result

For completeness apply the earlier box packet's quantitative opening argument unchanged. If the minimum singular value of A(t) were not Ω_P(t), there would be t_j↓0 and unit vectors x_j=κ_j+z_j, κ_j∈K, z_j∈K^⊥, with A(t_j)x_j=o(t_j). A(0) restricted to K^⊥ is bounded below, and A(t)−A(0)=O(t), so z_j=O(t_j). Extract κ_j→κ with ||κ||=1, z_j/t_j→z, divide by t_j, and obtain A(0)z+A′(0)κ=0, contradiction. Thus σ_min(A(t))≥c_P t for small positive t. Its original r positive singular values stay bounded above/below by continuity, and the remaining k values are also O_P(t) because A(t)|_K=O(t). Therefore exactly r are Θ_P(1), k are Θ_P(t).

Take t=R/4 and a small parameter ball centered at th of radius b_P t. It fits inside the original radius-R/2 tangent ball. In that ball DΦ differs from A(t) by at most half its minimum singular bound, if fixed b_P is chosen sufficiently small; integrate derivatives along segments to obtain

    ||Φ(v)−Φ(w)|| ≥ (1/2) ||A(t)(v−w)||.

For every base original edge, there is a strict actual pair-interface core patch where just its endpoints compete and third labels have positive margin. On a sufficiently small base neighborhood such patches give the previously proved lower comparison from true decision disagreement to the normalized original-edge difference (integrated affine boundary-root shifts). Their constants are fixed for P and no new edge graph is required. Consequently this local ball's actual decision metric dominates the anisotropic norm ||A(t)(v−w)|| with a positive fixed factor.

The image ellipsoid of this radius-Θ(t) parameter ball has r axes Θ_P(t) and k axes Θ_P(t²). Any shared δ-error decoder code cell has actual decision diameter at most 2δ, hence bounded diameter in this ellipsoid norm. Choosing true representatives and packing/projecting onto axes larger than the tolerance gives

    B_opt(P,R,δ) ≥ r log₂_+(R/δ)+k log₂_+(R²/δ)−O_P(m).

The previous **general** metric upper already proved the opposite inequality: pure K chart displacement costs at most C_P R times its norm (old edges derivative vanishes at base, nonedge sign-disagreement happens in a rank≥2 near-top tube). Cover transverse coords at ε precision and K coords at ε/R. Combining proves the stated exact two-scale law for every fixed full-dimensional real normalized P in d≥3.

When d=2 the face-plane orthogonal complement is zero, so opening argument deliberately fails. In fact the even polygon's alternating angular fan mode persists across every nearby circle stock; exact midpoint boundary angles give entropy (n−1) log₂_+(R/δ)+O_P(n) rather than the two-scale resurrection of the missing mode. Odd circle stock entropy is n log₂_+(R/δ)+O_P(n).

## 6. Independent exact non-box controls

The verifier constructs actual rational normalized prisms over 5-,6-,7-,8-gons and actual products of two cyclic polygons (3×4,4×5,5×5) in dimension four. Vertices are common norm with independent orthogonal product factors, normalized exactly. The Cartesian product face/edge structures are used explicitly. These include long odd and even polygonal 2-faces as well as rectangles, beyond the original coordinate-box controls.

For every actual face it computes its exact affine plane and circle center in rational arithmetic and checks the common circle radius. On each even face a scaled actual planar skew operator gives its alternating angular mode, verifying parallel edge differences and nonconstant scale. It checks true edge-cycle incidence connectedness.

For each stock it independently constructs the combined exact linear first-order opening system in unknown base tangent flex, base edge scales, first-order vertex velocities and first-order edge scales, and compares rank with/without the base flex columns. Actual arbitrary tangent perturbations are used (searched until the exact opening rank is full), and actual nearby normalized rational sphere retractions are then built and their old-edge unit tangent constraint rank recomputed independently. No generic-position numerical rank claim is used.

MATCH:
- Seven actual non-box normalized full-dimensional stocks through 25 vertices, original kernel dimensions respectively 1,2,1,2,2,2,1.
- 117 true polygonal 2-face cycles including 95 even faces; 392 exact real alternating-angle face edge controls, all nonconstant as required.
- Seven connected actual edge-incidence systems, seven full first-order opening rank certificates, seven actual nearby normalized old-edge full-rank systems.
- 1,114 top-level exact assertions (integer rank elimination). The above theorem uses a continuous proof for all actual stocks and is not inferred from these examples.

This resolves the generic-first-order-opening matching question of the previous packet, not the broader uniform-degenerating-stock or atlas conjecture. Constants may genuinely deteriorate as the base stock approaches other combinatorial/metric degeneracy.
