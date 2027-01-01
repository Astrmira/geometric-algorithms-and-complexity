# 275. Exact linear facet sparsification on any fixed uniformly positively curved convex boundary

The spherical exclusion theorem of 273 extends to a fixed C² strictly convex body K⊂R^d with everywhere positive principal curvatures. There is a constant C_K depending on the body (in particular chart curvature and normal continuity bounds) and dimension such that every finite distinct stock U⊂∂K with full-dimensional P=conv U admits at most C_K |U| of the actual facets of P whose closed supporting halfspaces intersect the boundary ∂K in exactly U. They can be chosen to keep every old vertex extreme and make the relaxation bounded with the same order bound. In particular any intermediate polytope with all vertices on this SAME fixed boundary and containing P is exactly P. No spherical identity is presumed in the proof.

This is a boundary sparsification theorem, not an epsilon-net size theorem for arbitrary heavy balls. Uniformly positive curvature is important for the argument; arbitrary C² flat points or merely strictly convex C¹ bodies are not covered.

## 1. Normal-max cells and uniform local charts

For each u∈U define the closed cell

    V_u={y∈∂K: n_y·u >= n_y·p for every p∈U},

where n_y is the outward unit normal of K at y. The normals are continuous, so these finitely many compact cells cover ∂K. Also u∈V_u: n_u supports K at u. In fact if y is another old vertex then n_y·y strictly exceeds n_y·u, by strict convexity; thus y does not belong to the wrong cell. For any representative y'∈V_u, the inequality

    n_{y'}·x <= n_{y'}·u

is a true support inequality of the old stock P (possibly touching several old vertices); its complement is disjoint from all of U. We need to choose only O_K(1) such inequalities for each u, excluding all of V_u except u.

There exist uniform constants r>0, rho_0>0 and 0<m<=M<infinity such that for every u∈∂K, after translating u to zero and using an orthonormal frame whose last coordinate is n_u, a local boundary chart is

    y=(w,-f_u(w)),     |w|<=r,
    f_u(0)=0, grad f_u(0)=0,
    m I <= D² f_u(w) <= M I.                                  (1)

Here the graph is defined on an open neighborhood of the closed r-ball, and every y∈∂K with ||y-u||<rho_0 belongs to this local graph with |w|<r/2.

For completeness, compact C² embedded boundary and nonzero normal give local graphs by the implicit function theorem. At the chart base point the graph Hessian in its tangent frame has eigenvalues equal to the positive principal curvatures, with our inward height convention. The global minimum curvature is positive and the maximum finite by compactness. Around each base point take a smaller graph chart where the Hessian remains positive definite and bounded. For all base points u' in a sufficiently small neighborhood, the tangent frames are small rotations of this chart frame; the implicit-function transformation has continuously varying first and second derivatives on a compact smaller chart, so a fixed smaller tangent-ball domain and positive Hessian bounds work simultaneously for all such u'. Each chosen smaller open chart also contains a spatial neighborhood of its center. Compactness gives finitely many of these uniform neighborhoods; shrink to a common positive r, curvature bounds and spatial rho_0, with the graph domain extended slightly beyond r. This excludes other boundary sheets in the near patch and ensures all line segments between horizontal points in the r-ball remain inside the declared graph domain. The proof below is uniform over u using only these constants. Strict convexity separately supplies the global far-point margin.

## 2. Near-point support exclusion via strong convexity

Fix u and one of its graph frames. Cover the tangent unit sphere of dimension d-2 by finitely many closed sectors of Euclidean chord diameter <=eta, where choose

    0<eta<=m/(8M).

For a sector, consider graph points (w,-f_u(w)) in V_u with |w|<=r/2 and nonzero direction w/|w| in that sector, adjoining w=0 (which corresponds to u∈V_u). This is compact: graph and V_u are closed, and limits of nonzero w with nonzero limit remain in the closed direction sector; the zero limit is included. Choose a representative y'=(w',-f_u(w')) maximizing |w'|. If w'=0, omit the sector.

Take any nonzero target y=(w,-f_u(w)) in this same set. Write

    w=l v,  w'=L v',  0<l<=L<=r/2, ||v-v'||<=eta,
    w0=l v'.

The outward graph normal at y' is positively proportional to (grad f_u(w'),1). Its dot product with y-u is

    grad f_u(w')·w - f_u(w).                                  (2)

We show this is strictly positive. Suppress subscript u. Strong convexity along the ray gives two inequalities. Taylor strong convexity at w0 toward the origin gives

    grad f(w0)·w0 - f(w0) >= (m/2) l²,

since f(0)=0. Integrating the Hessian in the radial direction from l to L gives

    [grad f(w')-grad f(w0)]·w0 >= m l (L-l).

Adding,

    grad f(w')·w0 - f(w0) >= m l (L-l/2) >= (m/2) l L.         (3)

The direction mismatch contributes only controlled errors. By grad f(0)=0 and (1), ||grad f(w')||<=M L, so the dot-product error from replacing w0 by w is at most M L l eta. The line segment between w0 and w lies in the horizontal l-ball, and all gradient norms there are <=M l. Thus |f(w)-f(w0)|<=M l² eta. These bounds are valid for arbitrary L/l, including very disparate scales; their sum is <=2M l L eta <=(m/4)lL. Subtracting from (3) proves that (2) is >=(m/4)lL>0.

It follows that n_{y'}·y>n_{y'}·u, so the chosen representative support inequality excludes this target. Every near point of V_u other than u is in some sector with nonzero representative, by the uniform rho_0 chart condition. Only the dimension/body-dependent directional palette size inequalities are chosen. No selection is made based on individual interpoint distances or aspect-ratio ratios of U.

## 3. Far-point support exclusion by a fixed compact normal palette

Consider pairs u,y∈∂K with ||y-u||>=rho_0. Strict convexity of K implies n_y·(y-u)>0 for every such pair: its tangent support hyperplane touches only y. This function is continuous on the compact separated-pair set, hence its minimum g is strictly positive (if the set is empty no far step is needed).

Let D_K=diam(K)>0. The unit normal map is uniformly continuous. Choose a fixed finite cover of ∂K by closed patches of Euclidean diameter sufficiently small that any y,y' in one patch satisfy

    ||n_{y'}-n_y|| D_K < g/2.

Such patches exist by compactness and uniform continuity. For each u and patch which meets V_u ∩ {||y-u||>=rho_0}, choose any representative y' in that nonempty intersection. A target y of the same far patch and cell then satisfies

    n_{y'}·(y-u)
      >= n_y·(y-u) - ||n_{y'}-n_y|| ||y-u||
      > g/2 >0.

Thus one support inequality per such patch excludes all its far targets. The choice again involves only points of the correct actual normal-max cell, not approximate normals from outside it. There are O_K(1) fixed patches per u. This is a genuinely global, far-point argument; it does not try to extend the near graph Hessian estimates beyond their chart domain.

Near and far representatives together give O_K(|U|) actual supporting normals of P, such that for every y∈∂K\U some selected support inequality excludes y: choose any u whose normal-max cell contains y. No selected inequality excludes a point of U, by the very definition of the cells.

## 4. Replace by old facets, exact boundary and intermediate rigidity

At the maximizing old vertex u, each chosen n_{y'} belongs to the old normal cone generated by P's incident facet normals. Conic Carathéodory in R^d selects at most d such true facets whose nonnegative weighted normals sum to n_{y'}; their same weighted constants give n_{y'}·u. Hence their intersection implies the chosen support inequality.

Take the union of all selected actual facet halfspaces. Their intersection R contains P and satisfies

    R∩∂K=U

exactly, by the exclusions just proved. Add at most 2d² further original facets using coordinate support directions ±e_i to make R bounded, and d independent incident old facets for each u to make u extreme in R, as in 273. The latter independent normals exist at every vertex of the full-dimensional P; every point of U is such a vertex by strict convexity of K. The count remains O_K(|U|).

If Q is any convex polytope satisfying P⊂Q⊂R and all its vertices lie on the prescribed same boundary ∂K, those vertices belong to R∩∂K=U. Then Q⊂conv U=P and equality follows. Unlike a sphere, we do not claim that some arbitrary different translated/scaled copy of K through old points is uniquely determined. The statement fixes the actual boundary K.

## 5. Consequence for local inscribed high-complexity stocks; limitations

Any fixed C² uniformly positively curved body in R⁴ admits arbitrarily large finite inscribed neighborly stocks locally, so also the exact boundary-constrained sandwich obstruction of 273 is not special to ellipsoids. Here is an elementary existence argument, not a precision bound.

Choose one point and the tangent graph (1), and linearly transform its horizontal coordinates so the quadratic form of its Hessian at zero is the identity. The ambient affine transformation sending (horizontal, vertical) to (horizontal, negative vertical) puts the local chart in the form (w,F(w)) with F(w)=|w|²/2+o(|w|²). For any fixed N take x_i=(t_i,t_i²,t_i³) with distinct positive rational t_i. At graph points w_i=h x_i for h>0 small, apply the invertible global affine rescaling (w,z)→(w/h,z/h²). The resulting finite configuration tends to (x_i,|x_i|²/2) as h→0.

For this limiting finite 4D configuration, the supporting pair polynomial of 272 gives a strict exposing plane at each pair, and any five labels are affinely independent by the same fourth-derivative argument. Strict pair exposure persists under sufficiently small perturbations: if its original support normal ties only the two desired points with a positive outside gap, add an arbitrarily small normal correction along their perturbed difference to restore their equal score while preserving the outside gap. The 5-point determinants also persist by continuity. Thus for sufficiently small h (depending on N), the actual selected boundary points of K yield a 2-neighborly simplicial full-dimensional 4-polytope, which has f3=N(N-3)/2. By the preceding sparsification theorem O_K(N) selected actual facet halfspaces force every intermediate completion whose vertices lie on this fixed ∂K to equal that quadratic-facet polytope. No rationality or uniform short-bit estimate for K is asserted.

This still concerns the strong geometric fixed-boundary sandwich completion, not a conjecture promoting dense partial incidence matrices to some other globally fat polytope. In the exhibited neighborly example every selected facet is a tetrahedron, so its partial incidence density is bounded.

The proof uses a uniform strong-convexity/smoothness ratio in local graphs. If the curvature lower bound vanishes, the sector size eta from section 2 cannot be made uniform by this argument. We have NOT established the analogous linear statement for arbitrary C² strictly convex bodies with flat points, or arbitrary nonsmooth boundaries. The far-point compactness step by itself does not solve the near-sector problem.

## 6. Literature and controls

The spherical theorem and its targeted inscribability literature comparisons are in 273; the related sandwich approximation literature of Arya–Mount SoCG 2023 is in 272. The extension here uses standard support normals, graph curvature, strong convexity and conic Carathéodory, but the specific exact boundary exclusion/old-facet sparsification conclusion is geometrically distinct from illumination by translations of a convex body or approximation within a Hausdorff error. Targeted searches in inscribability and empty-cap covering did not establish a prior identical statement; no exhaustive novelty priority is claimed.

Native local controls check exact rational instances of the near inequality on nonquadratic strongly convex quartic graph functions, with widely separated horizontal radii and nearby rational unit directions, and additional actual ellipsoid-boundary support controls. The compact uniform chart construction and far-point margin are analytical ingredients, not numerical assumptions.
