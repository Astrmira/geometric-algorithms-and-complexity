# A spectral, exact stiffness description of planar Delaunay perturbation

This is a companion to the independent EMPTY-cell theorem, not a statement about arbitrary nonempty circles. It holds for any (possibly degenerate) finite distinct planar stock spanning the plane, and any straight geometric triangulation with all triangles nondegenerate, including boundary collinear chains. Let E be its finite edges, T its finite triangles, H its h boundary labels, n sites. Write x_e=(log |e|)' for physical log side-length derivatives and a_e=A'_e for derivatives of the sum of opposite angles over incident triangles (two angles at an interior edge, one at a boundary edge).

## 1. Exact edge stiffness and physical compatibility

In a triangle with sides indexed i,j,k by their opposite angles α_i,α_j,α_k, differentiating the cosine law gives
  α'_i=(cot α_j+cot α_k)x_i−cot α_k x_j−cot α_j x_k.
Thus α'_T=K_T x_T, where K_T is the symmetric 3×3 matrix with these entries. Its row sums vanish. The nonzero principal 2×2 minors all equal cot A cot B+cot B cot C+cot C cot A=1, and every diagonal is positive, e.g. cot A+cot B=sin C/(sin A sin B)>0. Hence K_T is PSD of rank 2 for every actual triangle, including obtuse ones. The two positive eigenvalues have product 3 (sum of the three principal minors) and sum tr(K_T)=2(cot A+cot B+cot C).

Let K=∑_T K_T (extend each local matrix by zero to all finite edges), and let La be the unweighted graph Laplacian of the edge adjacency graph G_e: a node for each finite edge, and a 3-clique of side pairs for each triangle. Distinct side pairs specify at most one triangle, so this is a simple graph; it is connected by triangulation adjacency. Then
  a=K x,
  ker K=span{1}.
The kernel statement follows from the sum of PSD local energies and the connected side graph.

Let X be all physical infinitesimal log edge-length fields. By the triangulation rigidity argument (infinitesimal triangle Euclidean motions glue across shared edges), dim X=2n−3 and X contains constants (uniform dilation). Let A be the space of a satisfying
  ∑_e a_e=0,     ∑_{e∋v}a_e=0 for each interior vertex v.
The former independent-empty-circle proof shows that the exact physical angle derivative image is A, of dimension 2n−4. As K is invertible on 1^⊥, consequently
  X = {x : K x∈A},
  X∩1^⊥ = K^+ A.
Here K^+ is the inverse on mean-zero vectors (zero on constants). In particular these explicit linearized interior flatness equations are necessary AND sufficient for a formal assigned infinitesimal log side-length field to be physically realizable. The unique mean-zero field for a compatible a is x=K^+a; its physical site velocity is unique modulo Euclidean infinitesimal rigid motion. A uniform log scale is an additional arbitrary kernel when recovering x from a. This gives an exact constructive stiffness solve, without assuming every independent edge-length change is physical.

## 2. Graph spectral conditioning

Put η=min triangle angle>0 and s=sin η. For each triangle, sin α≥s for every angle α: since η≤π/3 and α≤π−2η, sin α≥min(sin η,sin(2η))=s. Hence |cot α|≤1/s. The trace of K_T is ≤6/s, and its smallest positive eigenvalue is ≥3/(6/s)=s/2. The 3-clique Laplacian L_T has both nonzero eigenvalues 3. Therefore
  (s/6)L_T ≼ K_T ≼ (2/s)L_T,
  (s/6)La ≼ K ≼ (2/s)La
in the quadratic-form order. These bounds remain valid with negative individual cotangent edge weights in obtuse triangles; positivity is a property of the whole triangle, not of every weight.

Let λ=λ₂(La)>0, D be the unweighted diameter of G_e, and m=|E|. For any compatible a, the mean-zero x=K^+a satisfies
  ||x||₂ ≤ 6/(sλ) ||a||₂.
The useful local-angle energy bound is
  ∑_T ||α'_T||₂² = ∑_T x_TᵀK_T²x_T
   ≤ (6/s) ∑_T x_TᵀK_T x_T
   = (6/s) xᵀa ≤ 36/(s²λ) ||a||₂².
If no graph eigenvalue computation is desired, the elementary path inequality gives λ≥2/((m−1)D): for mean-zero x use ||x||²=(1/m)Σ_{e<f}(x_e−x_f)², bound each difference by D times the total unweighted edge energy along a shortest path, then sum.

## 3. Physical coordinate velocity bound

Let ω_e=(arg(p_j−p_i))' for the directed representative of e; this derivative is unchanged by reversing orientation. Choose a reference edge and subtract a global infinitesimal rotation so its ω=0. For two edges in one triangle, their angular velocity difference, with an orientation sign, is precisely the derivative of the included triangle angle. For any edge e, a shortest edge-adjacency path from the reference has length at most D. Each successive distinct pair is a different angle position in the triangulation, so Cauchy–Schwarz and §2 give
  |ω_e| ≤ √D (∑_T ||α'_T||₂²)^{1/2} ≤ 6 √D/(s√λ) ||a||₂.
(There is no double counting: a triangle angle position is uniquely determined by its pair of sides, and a simple path never repeats such a pair.)

Subtract translation so the velocity at a fixed site r vanishes. For any finite edge ij, |u_j−u_i|=|p_j−p_i| (x_e²+ω_e²)^{1/2}. Let L_* be the maximum, over all sites i, of the shortest weighted path length from r to i in the triangulation skeleton, with original Euclidean edge lengths as weights. Then
  max_i |u_i| ≤ [6 L_*/s] (1/λ+√(D/λ)) ||a||₂.
This explicit spectral estimate is independent of the sign pattern of cotangents, and is at most polynomial in m,D, the inverse minimum sine, and the physical stock diameter. The scale gauge used is mean-zero x.

## 4. Completing independent artificial diagonal data

For a Delaunay triangulation, let J be artificial diagonals inside original nonsimplicial empty cells, G the connected original skeleton. A desired signed derivative b_e on J has a compatible extension a as shown in the independent-angle theorem (the n−h+1 row matrix has full rank on G). There is also a simple explicit extension.

Choose a spanning forest of G rooted at every boundary vertex, with every interior vertex having a unique parent and parent edge on a path to a boundary root (e.g. multi-source BFS). Initialize all original edges to zero. At each interior vertex v in descending depth, set the parent-edge value to make Σ_{e∋v}a_e=0 after already setting all descendant tree edges and the prescribed J values. Each parent value is an alternating signed sum of the residuals −Σ_{J∋w} b_e at its interior descendants. Consequently |a_e|≤2||b||₁ on every such tree edge. Finally choose any original hull boundary edge, not a forest parent edge, and set it to cancel Σ_e a_e. Its magnitude ≤(1+2(n−h))||b||₁. No interior equation is changed by this last step. Thus one explicit Euclidean target extension satisfies
  ||a||₂ ≤ (2+2(n−h)+2√(n−h)) ||b||₁.
Combine with §3 to give a quantitative physical realization of independent artificial-angle data. The bounds are intentionally conservative; no claim of optimal constants is made.

## 5. An explicit finite strict perturbation radius in the affine-GP case

Assume the entire original stock has no three collinear, so the original hull boundary is strictly convex and every internal original Delaunay edge has strict opposite-angle sum <π. Select a desired triangulation of each old empty polygon; use the stiffness extension above with every artificial b_e<0. Let U=max_i |u_i|>0, ℓ=min finite edge length>0, γ the minimum of π−A_e over original *interior* edges (ignore this term if none), β the minimum positive exterior hull turn (all hull edges true), and b_min=min_{e∈J}|b_e|>0. For sufficiently small positive t, the perturbed sites p_i+t u_i still form the finite triangle disk. A completely explicit sufficient choice is
  t < min{ ℓ/(4U), ηℓ/(16U), γℓ/(32U), βℓ/(16U), b_min ℓ²/(128U²) },
with empty minima omitted. If needed also take t below any positive embedding margin separating disjoint original triangle edges (or use the orientation/strict convex boundary argument below).

Indeed for r(t)=p_j−p_i+t(u_j−u_i), as long as |r|≥ℓ/2, |(arg r)'|≤4U/ℓ and |(arg r)''|≤32U²/ℓ², by differentiating arg and bounding |u_j−u_i|≤2U. Each triangle angle is the difference of two edge arguments, giving derivative bound 8U/ℓ and second derivative bound 64 U²/ℓ²; each A_e is the sum of at most two such angles, giving respective bounds 16U/ℓ and 128U²/ℓ². The first two t conditions preserve all edge lengths and triangle orientations. The third keeps every original interior A_e<π. The fifth makes the linear term at each artificial edge dominate its Taylor remainder, so these A_e<π as well. At each hull vertex the exterior turn is the difference of its two hull edge directions; the fourth condition keeps that positive. If additionally boundary self-intersection avoidance is desired explicitly, bound t by half the minimum separation of any pair of nonincident original boundary edges divided by 2U. With simple boundary and all exterior turns positive the hull remains convex. All triangles retain their orientation and the disk is locally embedded; a planar triangular map with consistently positive orientation and simple convex boundary is a nonoverlapping triangulation (or preserve the corresponding finitely many disjoint edge separations). The local Delaunay inequalities then imply global Delaunay via the convex piecewise-affine paraboloid height interpolant (strict convex bends across every internal edge); hence this exact chosen full triangulation is realized.

For degenerate original hull chains only the explicit independent-angle first-order theorem and local empty-cell persistence are asserted here; no uniform strict hull-turn premise. This is a geometric conditioning theorem, not a claimed worst-case ANN performance or unrestricted 3D ball-trace closure.
