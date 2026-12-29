# C6 high transversal with convex planar shadow and an edge linked to every other vertex

The monograph's inscribed four-dimensional high-transversal theorem can be strengthened as follows.

**Theorem.** For all sufficiently large n, there is an inscribed simplicial 4-polytope Q with n vertices, with rational coordinate bit lengths O(log n), satisfying
\[
 \alpha(Q)\le (1+o(1))n\sqrt{\frac{\ln\ln n}{2\ln n}},
\]
and containing an edge uv whose link has **every other vertex** of Q (n−2 link vertices, hence n−2 incident tetrahedral facets, the largest possible). The n−1 finite sites of the corresponding inverse-stereographic model can all be in strictly convex position in R³; one distinguished site v is adjacent in their 3D convex hull to every other site. The remaining n−2 sites admit a strictly convex planar projection (their projections form one strict convex chain).

This is a genuine positive strengthening of the old C6 construction, not a claimed improvement of its asymptotic independence-rate exponent. It rules out a tempting structural shortcut: even all vertices lying in the link of one edge, or all original physical sites having a convex planar shadow, does not force a facet-independent set of linear size. In particular high pair-codegree alone cannot guarantee a large independent subset of its link. The unrestricted polynomial-rate and nonsimplicial-facet questions remain open.

## 1. The monograph block actually has a strict convex planar shadow

Use the exact definitions and paired-leaf empty-sphere theorem of the current main monograph, paper/geometric-transversals/chapters/13-facets.tex, section “A pair at each first divergence”. We recall only the facts used in this strengthening. Each leaf i of its rooted tree has horizontal coordinate x_i, transverse two-vector Y_i, and slope V_i. The abscissas of distinct leaves are strict lexicographic order, because the first split's positive digit gap exceeds all later smaller-scale contributions. Define the normalized curvature vector C_ij = [Y_j−Y_i−(x_j−x_i)V_i]/(x_j−x_i)^2. At the first separating digits u,v and positive level parameter T the displayed monograph expansion gives
\[
 T C_{ij,1}=2(2u+v)/3+O(M^{-150}),\qquad
 T C_{ji,1}=2(2v+u)/3+O(M^{-150}),
\]
where u,v are close to 1, and both are strictly positive for all sufficiently large parameters. For any i<j write S_ij=(Y_{j,1}−Y_{i,1})/(x_j−x_i). The exact definition of curvature yields
\[
 S_{ij}=V_{i,1}+(x_j-x_i)C_{ij,1},\qquad
 V_{j,1}=S_{ij}+(x_j-x_i)C_{ji,1}.
\]
Thus V_{i,1}<S_ij<V_{j,1}, in particular the first-component macro slopes are strictly increasing and every macro secant lies strictly between its endpoint tangent slopes.

The true three-dimensional sites of that theorem are
\[
 P_{ib}=(X_{ib},\lambda^2 Z_{ib,1},\lambda^2 Z_{ib,2}),\quad
 X_{ib}=x_i+\lambda b,\quad
 Z_{ib}=Y_i+\lambda b V_i+\lambda^2 B_b.
\]
Here B_{b,1}=16 k² / Q_b, Q_b=M^{12(k−b)}. For any fixed finite tree choose λ positive sufficiently small. In the two-dimensional projection onto the first two coordinates, the x order is then leaf order followed by increasing b. Consecutive slopes *inside a leaf*, after division by λ², equal
 V_{i,1}+λ(B_{b+1,1}−B_{b,1}).
These increase strictly because B_{b,1} is a strictly increasing geometric progression. A consecutive secant between the final site of leaf i and the first site of next leaf j, again after division by λ², converges to S_ij as λ→0. This lies strictly between V_{i,1} and V_{j,1}. The limiting strict inequalities persist throughout the chain for sufficiently small positive λ, and the within-leaf strict inequalities hold at every such λ exactly. Consequently every consecutive projected slope increases strictly.

Every projected site is therefore a strictly exposed vertex of a convex planar chain; choose a line of slope between its two adjacent secants to expose an interior vertex, and outside the adjacent slope for endpoints. This property and the monograph's prescribed strictly empty four-point spheres hold simultaneously, since both require only that λ be sufficiently small. The construction thereby already gives unbounded weak chromatic number for Delaunay tetrahedra on 3D points having a strictly convex planar shadow.

## 2. Arbitrary large cardinalities and logarithmic precision

The monograph chooses m=k² ceil(log(2k)), H=binomial(k,2), N_k=k m^H. Its specified tetrahedron independence bound on one complete block is N_k(1/k+(k−1)/(2m)), and log N_k∼k² log k. For a desired number n−2 of original physical sites choose k by kN_k≤n−2<(k+1)N_(k+1), use B=ceil((n−2)/N_k) copies, and delete surplus labels. We arrange these copies so their combined projection remains one convex chain, replacing the monograph's arbitrary separated-axis placement by the following placement.

The precision argument of the monograph gives one polynomial-size common denominator for each tree block and fixed-degree determinant sign polynomials in λ with coefficients of polynomial magnitude in N_k. The new consecutive-shadow-turn signs are likewise fixed-degree determinant polynomials: consecutive x differences are positive; each strict turn is the positive 3-row affine determinant of its planar coordinates after removal of a common positive λ² factor. All required signs hold for sufficiently small positive λ, so none of these finitely many polynomials is identically zero. As in the monograph, clear the denominators and use the first nonzero integer coefficient; choosing λ=n^{−C} for a sufficiently large fixed C preserves every required empty-sphere and shadow-turn sign uniformly. Also all projected slopes before rotating copies have absolute value at most n^{-4}, by increasing C: the divided slopes are rational and polynomially bounded for this choice, with cross-leaf denominator tending to a nonzero macro x difference at least n^{-O(1)}. All physical coordinates, prescribed sphere centers and radii are polynomially bounded, and their rational coordinate denominators have logarithmic bit lengths. These statements do not require computing the spheres numerically; they follow from the same determinant leading-coefficient and Cramer arguments as the original.

For copy j=1,...,B, rotate in the chosen projection plane (leaving the third coordinate fixed) by a rational orthogonal rotation close to angle arctan(2j). The rational circle parameter r close to tan(arctan(2j)/2), chosen on a grid of step n^{-6}, yields the rational rotation with cosine (1−r²)/(1+r²), sine 2r/(1+r²), and polynomial denominator. Its slope r0=tan(angle) is within 1/8 of 2j for sufficiently large n, because the derivative of tan on this angle range is O(n²). A projected slope t of magnitude≤n^{-4} transforms to (r0+t)/(1−r0 t), hence lies within 1/4 of 2j, and its horizontal increment remains positive. Strict convexity of each chain is preserved (the slope transform is strictly increasing on that range).

Translate these rotated copies to the planar centers L(j,j²), with third translation zero. If their unshifted coordinates are bounded by R=n^{O(1)}, a cross-copy consecutive projected slope differs from 2j+1 by at most O(nR/L). Choose L a sufficiently large integer polynomial in n so this error is below 1/4. Thus each inter-copy secant lies strictly between the rotated slopes of its adjacent copies. Also choose L greater than twice a common bound for the original sphere centers' norms, radii, and physical site norms, so no site in another copy belongs to any prescribed sphere's closed ball. Rigid rotations and translations preserve the within-copy spheres exactly. The resulting chain is globally strictly convex. Deleting any surplus labels preserves both the shadow position and every specified sphere whose four contacts survive.

Indeed any subset avoiding the surviving specified tetrahedra restricts in each copy to an independent set of the original block's specified tetrahedra, since it contains no deleted labels. Its cardinality is at most B times the block independence bound. The same calculation as in the monograph gives old-site independent fraction ≤(1+o(1))sqrt(log log n/(2 log n)). The above retains rational O(log n)-bit coordinates.

## 3. Add a real apex adjacent to every old site while preserving all specified empty spheres

Write P_i=(X_i,Y_i,Z_i) for the physical sites whose (X_i,Y_i) form a strict convex chain. For each i fix a strictly exposing rational planar slope m_i; choose between neighboring slopes, or beyond the end slope. Write h_i=m_i X_i−Y_i. Then for every j≠i the planar gap
 h_i−(m_i X_j−Y_j)>0
is strictly positive. Because all site coordinates and chosen slopes have bit lengths O(log n), the gaps are at least n^{-O(1)} and all quantities polynomially bounded.

Take a new physical apex v=(v_x,v_y,V) high in the third-coordinate direction, with bounded v_x,v_y (initially choose zero) and V a sufficiently large integer polynomial in n. Define
\[
 \beta_i=\frac{h_i-(m_i v_x-v_y)}{V-Z_i},\qquad H_i=h_i+\beta_i Z_i .
\]
The affine supporting functional L_i(p)=H_i−(m_i p_x−p_y+β_i p_z) vanishes precisely at P_i and v among the sites. Indeed its difference for any other old P_j is the strictly positive exposing planar gap plus β_i(Z_i−Z_j). The latter correction is at most a polynomial bound divided by V−Z_i; a sufficiently large polynomial V makes it smaller in absolute value than half the minimum planar gap. Thus L_i(P_j)>0 for every j≠i. This directly exposes the edge vP_i of the physical 3D convex hull, and retains every old point as an extreme vertex. Increasing V further, if needed, places v strictly outside every prescribed old empty sphere, because those centers and radii are polynomially bounded.

Make all physical points P_i and v jointly general position (no four coplanar, no five cospherical) by tiny rational perturbations in the original physical coordinates. All desired empty-sphere determinant signs and convex projected-turn signs are strict. The new apex support inequalities remain strict under sufficiently small perturbations, using the same m_i and recomputing β_i,H_i. Their denominators are bounded away from zero and their positive gaps are polynomially bounded below; all fixed-degree determinant and rational-expression derivatives on the relevant boxes are polynomially bounded. A grid of perturbation side n^{-C'} with polynomial denominator, and avoidance of the finitely many affine planes/spheres through earlier choices, gives simultaneous general position with O(log n) bits exactly as in the monograph's grid perturbation lemma. This preserves every prescribed four-contact empty sphere determined anew by its actual perturbed contacts, and the apex support.

## 4. Stereographic lift and the universal edge

Apply inverse stereographic projection
\[
 \Phi(p)=\frac{(2p,|p|^2-1)}{1+|p|^2}.
\]
to all n−1 finite physical sites and add the north pole u=(0,0,0,1). Use v' = Φ(v). General position in R³ implies no five of these lifted sphere points are affinely dependent: for five finite sites this is equivalent to no five cospherical or appropriate affine degeneracy; for four finite sites with u it reduces to no four coplanar. Since each distinct point on the unit sphere is strictly exposed by its own radial functional, they are all true vertices. The 4D hull is full-dimensional and simplicial.

For any strictly empty original contact sphere with power (|p|²−2c·p+w), divide the power by 1+||p||². It becomes the affine function
 (1+w)/2+(1−w)Φ_4/2−c·Φ_(1:3).
It is zero on precisely the four original contact vertices, positive on all other old sites and v, and has value 1 at u. Thus every designated old tetrahedron remains a facet of Q.

For the physical apex edge support L_i, divide by the same positive factor. Since L_i is affine in physical p and has no squared-norm term, its lifted affine support has value zero at u. Explicitly it is
 H_i(1−Φ_4)/2−(m_i Φ_1−Φ_2+β_i Φ_3)/2.
It vanishes exactly on the three vertices {u,v',Φ(P_i)} and is strictly positive at every other finite site. They are affinely independent since three distinct sphere points cannot be collinear. Hence each such triple is a genuine triangular face. In particular uv' is an edge, and every one of the n−2 old vertices belongs to its link. The link of an edge in a simplicial convex 4-polytope is a polygonal circle, so it has precisely n−2 link edges and hence n−2 incident tetrahedral facets: the maximum possible pair codegree.

An independent set in Q restricted to the old-site vertices still avoids all specified original tetrahedra, so α(Q)≤α_old+2. The original rate is unaffected and all stereographic coordinates preserve logarithmic bit lengths. This proves the theorem.

## 5. Independent exact finite control

replay.py implements an explicit rational small block with k=3,m=2, H=3, eight leaves and 24 physical sites, with reduced scale choices (the full asymptotic proof uses the stronger original uniform scales). It verifies all 56 macro tangent/curvature inequalities, 22 strict planar turns, 28 actual four-contact empty spheres against all 24 sites (672 exact rational powers), every one of 576 apex support comparisons, every original sphere against the apex, and all 728 corresponding affine support values at the 26 actual sphere points including north pole. It also verifies every triangular edge-link face against all 26 sphere vertices (624 exact comparisons), and certifies all ordinary four-point affine minors and five-point cospherical minors (12,650 and 53,130 respectively) nonzero modulo the explicit prime 2^61−1 with invertible rational denominators. A nonzero residue is sufficient for exact nonzero determinant over Q. The finite 26-vertex inscribed hull is therefore genuinely simplicial, has the universal edge link with all 24 other vertices, and contains every one of the 28 specified tetrahedra. No floating approximation or geometric library is used in this control. Native replay exit zero; results in results.json.

This proof uses the monograph's original empty-sphere and precision theorem as its starting point, adding only the convex-shadow, separated-convex-copy, apex, and universal-edge arguments. The examples do not refute a possible polynomial lower bound in dimension four nor prove such an improvement; they specifically refute obtaining linear α from extremely large edge codegree, convex physical position, or even a strict convex planar shadow alone.
