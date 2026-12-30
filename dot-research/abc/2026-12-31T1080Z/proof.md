# A 3D almost-disjoint triangle construction need not give dense Delaunay triangles

Recent Igor Pak preprint "Quadratically many almost disjoint triangles in three dimensions" (Hexagonmath 2612.06757v2, dated 2026-12-23, AI-writing disclaimer) gives a family of Θ(n²) pairwise almost disjoint triangles, including near-equilateral variants. The following independent calculation rules out interpreting that particular physical stock as a quadratic Delaunay-face packing. This is not a challenge to the preprint's ordinary almost-disjointness claim, and does not depend on it to prove the empty-sphere obstruction.

## Exact coordinates and obstruction

Let m≥2, M≥m be integers, q=4(M+m), δ=q^{-4m}, p_j=M+j; j,k=1,...,m, and I any nonempty subset of integers [1-m,m-1]. Let γ∈[1,2]. Define literal 3D points, using the affine chart and scale of the preprint (allowing rational γ instead of sqrt3):

  A_i=(0,γ,δ q^{2i})           (i∈ I),
  B_j=(-p_j/M,0,δ² q^{2j-1}),
  C_k=(p_k/[M(1+δq^{2k})], γδq^{2k}/[1+δq^{2k}], 0).

For the proposed triangles Δ_{jk}=A_{j-k}B_jC_k (where j-k∈I), call an index interior if i is neither min nor max of I, and j,k are neither 1 nor m. We prove no proposed triangle with all three indices interior has even a weak empty-contact sphere: no finite center X=(X_1,X_2,X_3) at equal distance to the three contact points can be at least that distant from all other points.

Put Q=q^{-2m}, so Q≤16^{-4}; δ=q^{-4m}=Q². Then 0<A_i,3=δq^{2i}≤Q q^{-2}<Q. All B_j,3=δ²q^{2j-1}≤Q³/q<Q³. All C_k have second coordinate 0<C_k,2≤2Q. Also write C_k,1=c_k, B_j,1=b_j. Since M≥m, |b_j|∈[1,2], and c_k∈[1/(1+Q),2]. We have exact perturbation estimates

  0≤p_k/M-c_k ≤ 2Q,       |c_{k+1}-c_k-1/M|≤2Q,
  0<C_{k,2}<2Q,           |C_{k+1,2}-C_{k,2}|≤2Q,
  |B_{j+1,3}-B_{j,3}|≤Q³.

The adjacent difference estimate follows by writing c_k=p_k/M−e_k and 0≤e_k≤2Q, so |e_{k+1}−e_k|≤2Q. Since q≥4M and m≥2, MQ≤q^{1-2m}/4≤1/(4q³)≤1/16384. In particular c_{k+1}−c_k≥1/M−2Q≥1/(2M).

Equal nearest-distance at A_i, with lower and upper A-neighbor present, implies X_3 lies between the two arithmetic midpoints of the contact A_i,3 and those neighboring A heights. This follows by expanding the squared distances on their common line, with no dependence on other center coordinates. Consequently 0<X_3<Q.

For B_j, comparison to B_{j-1} and B_{j+1}, after canceling all second-coordinate terms, gives

  |X_1-b_j| ≤ 1/(2M) + M[Q⁶+2Q·Q³]/2
             ≤ 1/(2M)+2MQ⁴.

To justify: for adjacent B_j and B_{j±1}, their x gap is ±1/M and their z gap at most Q³; the difference of their squared z-coordinates is at most Q⁶, and 2|X_3| times the z-gap is at most 2Q⁴. The one-sided midpoint bound from each neighbor is therefore perturbed by at most M(Q⁶+2Q⁴)/2. In particular −3<X_1<−1/2, since b_j≤−1, 1/(2M)≤1/4, and 2MQ⁴≤2MQ<1/8192.

Equal contact distances at A_i and B_j imply

  2γX_2 = γ²+A_i,3² − b_j² − B_j,3²
            +2b_jX_1+2(B_j,3−A_i,3)X_3.

Thus |X_2|<12: use γ²≤4, b_j²≤4, |b_j|≤2, |X_1|≤3, A_i,3²≤Q², B_j,3²≤Q⁶, and |B_j,3−A_i,3|≤Q. Divide by 2γ≥2.

But compare C_k to its lower neighbor C_{k-1}. Set d=c_k−c_{k-1}>1/(2M)>0, u=C_{k,2}, v=C_{k-1,2}. The empty-contact condition at C_k implies

  2d X_1 ≥ c_k²−c_{k-1}² + u²−v² −2X_2(u−v).

Hence X_1 ≥ (c_k+c_{k-1})/2 − M[4Q²+48Q]. Here 0≤u,v≤2Q, so |u²−v²|≤4Q² and |u−v|≤2Q. The first term ≥1/(1+Q), and M[4Q²+48Q]≤52MQ≤52/16384<1/100. Consequently X_1>1/2, contradicting the B constraint. In fact only k≥2 (the lower neighbor), not both C neighbors, was required.

The count is therefore linear: if min/max I are each allowed up to m entries, there are at most 2m proposed triangles with endpoint i. At most 2m with j in {1,m}; at most 2m with k in {1,m}. Thus at most 6m proposed triangles can be strict empty-contact triangles (the stronger one-sided condition gives at most 5m after replacing both C endpoints by k=1). In central-diagonal selection r≈m so n≈3m: O(n), versus Θ(n²) ordinary almost-disjoint triangles.

## Robustness in genuinely general-position stocks

For any excluded all-interior triple, a supporting halfspace through its three vertices with every other point weakly on the same outside side is also impossible. Indeed any such nonzero affine linear functional can be assumed to attain a weak minimum at the triple. Since A_i has a lower and an upper A neighbor on its common line, its z coefficient must be zero. Since B_j has lower and upper x-neighbors and its y-coordinate is shared by all B, its x coefficient must then be zero. Equality at A_i and B_j, whose y coordinates are γ and 0, forces its y coefficient to be zero. That contradicts nonzero normal.

For a hypothetical sequence of arbitrarily close perturbed stocks allowing weak empty-contact spheres at an excluded triple, choose centers X^t. If centers are bounded, take a convergent subsequence and contradict the finite-center calculation by continuity. If unbounded, divide the equalities and squared-distance inequalities by ||X^t|| and pass to a convergent subsequence of unit normals: the constant norm terms vanish and a nonzero supporting hyperplane through the triple is obtained, impossible. Thus every excluded triple remains excluded in an open neighborhood. For each fixed stock there are finitely many triples, so one common sufficiently small generic rational perturbation preserves the linear upper bound while allowing affine/sphere general position. This is a stability result, not merely a degeneracy argument.

## Scope

This concerns the displayed affine chart/coordinate scale, including rational γ∈[1,2] and the preprint's near-equilateral γ=sqrt3. No claim is made for arbitrary affine, projective, metric, weighted, or spherical transformations, nor for different constructions of almost-disjoint triangles. In particular the external (P) posits exposed triangular faces of a convex simplicial 4-polytope, not mere nonintersection of triangles in R³. A Delaunay triangular face must admit a strict empty-contact sphere (true finite-lift face not incident to North); the robust obstruction is even to weak spheres. The work supplies a concrete model distinction and cannot prove (P), global leading coefficient1, or H16.

## Extension to the entire edge-disjoint Delaunay packing, and physical GP stocks

The finite-center inequalities never used i=j−k. They rule out ANY mixed triangle A_i B_j C_k with i interior, j interior, k≥2. Every surviving mixed strict Delaunay triangle therefore contains one of at most five exceptional labels (the two endpoint A labels, the two endpoint B labels, and C_1). In an edge-disjoint triangle family a fixed vertex can belong to at most floor((n−1)/2) triangles, since each uses two different incident edges. Thus the entire mixed part has size at most 5floor((n−1)/2), in the displayed stock and every sufficiently close general-position stock.

For the exact displayed stock, any triangle with at least two labels in a common group uses a strict empty-contact pair within that group: from its triple-contact sphere, slightly change its affine power functional, raising the third contact without changing the first two, then slightly lower the threshold if needed; equivalently use that strict exposed subfaces of a simplex are themselves strict faces. Here a triple is noncollinear and other points have strict margin. Restrict the adjusted sphere to the plane containing the group. This shows the pair admits a strict empty-contact disk among that group's points. Such a pair graph is an ordinary planar straight-edge graph even under degeneracies: no edge may contain another point in its interior, and two crossing open edges cannot coexist, since the difference of their two planar disk power functions is affine, strictly negative on the endpoints of one edge and strictly positive on the endpoints of the other, impossible at their intersection. So each planar group of g labels has at most 3g edges (including g<3). As triangle edges do not repeat, all same-group-pair triangles total at most 3n. Thus ALL strict Delaunay edge-disjoint triangle families on the displayed stock have size ≤3n+5floor((n−1)/2), not just its selected triples.

Arbitrarily close genuinely general-position examples with the same O(n) full-Delaunay-packing property also exist. The following elementary star construction is useful independently.

**Planar-cluster star lemma.** Any finite set X of g distinct planar points in R³ can be approximated arbitrarily closely by a rational GP set whose 3D Delaunay pair graph has at most 4g edges. For g≤3 immediate. Otherwise approximate each point by a distinct point on the near cap of a sufficiently large sphere tangent to the plane. For example, in orthonormal plane coordinates relative to the tangent point, with sphere center at (0,0,R), inverse stereographic coordinates

  (u,v) ↦ [4R²u,4R²v,2R(u²+v²)]/(4R²+u²+v²)

converge to (u,v,0) as R→∞. Make arbitrarily small independent changes on the sphere to place the points in affine general position (no four coplanar); this is possible because the forbidden plane sections are proper circles. Every point is a convex-hull vertex and the hull is simplicial. Select one apex vertex a and move it radially slightly inward, preserving every affine determinant sign and hence this simplicial hull face inventory. Denote new apex a'. For any old triangular hull facet F not containing a, let l_F be its nonnegative supporting affine form on the stock, strictly positive on every vertex not on F; the same is true at a'. If q(x)=||x-o||²−R² is the old sphere power, then q(a')<0 and

  q_F(x)=q(x)−q(a')l_F(x)/l_F(a')

is the power of a genuine sphere through a' and F. Its leading quadratic coefficient is 1, it has four noncoplanar zero contacts, and the radius is positive; at every other old sphere point q=0 and l_F>0, so q_F>0. Therefore every tetrahedron a'∗F is a strict Delaunay tetrahedron. These tetrahedra triangulate the new convex hull: from apex a', every interior ray exits through a boundary facet not containing a', and disjoint facet interiors partition the directions. The same conclusion follows by the usual cone triangulation of a convex polytope from its vertex. The lifted lower graph over the hull is thus fully triangulated by these strict tetrahedra. Any strict empty-contact Delaunay pair belongs to this triangulation (a lower exposed face lies in the lower subdivision; alternatively its segment cannot cross strict tetrahedral interiors because the lower lifted graph is linear over each such tetrahedron). Its edges are contained in hull edges plus a' joined to all other vertices, hence at most (3g−6)+(g−1)<4g. Finally preserve the finitely many strict tetrahedron power inequalities and affine determinant signs by arbitrarily small further independent rational perturbation in R³, simultaneously avoiding all affine/sphere GP determinants. The star triangulation and edge bound persist.

Apply that lemma separately to the three planar groups of the displayed Pak stock, then perturb the entire stock even more slightly to attain global GP, retaining all three group's strict star triangulations and all mixed exclusions. Every strict Delaunay pair wholly in a group is strict in the subgroup as well, so at most 4n total subgroup edges. Every edge-disjoint triangle family on the full stock now has size at most 4n + 5floor((n−1)/2) ≤ (13/2)n. The original almost-disjoint family also survives under sufficiently small perturbations: disjoint triangles have positive distance, and two sharing exactly one vertex have compact disjoint arcs of normalized incident directions on S²; both separation properties are open. A perturbation can be chosen to satisfy all these finitely many open conditions simultaneously.

For completeness, the original almost-disjointness proof is independently checked via the homogeneous rays (w,s,x,z): A_i=(0,0,1,q^{2i}), B_j=(1,-p_j,0,q^{2j−1}), C_k=(1,p_k,q^{2k},0). Normalize any nonshared cone intersection to w=1 after canceling common ray coefficients. At fixed s, write t=(s+p_j)/(p_j+p_k) and coordinates x=q^{2k}(t+u), z=q^{2j}((1−t)/q+u) with u≥0. Order i≤i', breaking ties with k>k'. Then either k>k' or j<j'. Comparing x then z when k>k' gives t≤q^{-2}+q^{-1}, so s+p_j<1, forcing s<0 and j≤j'; equality j=j' would require s>0 (a shared B generator was canceled), hence j<j'. Conversely j<j' implies i<i', and comparing z then x gives (1−t')/q≤q^{-3}+q^{-2}, so p_{k'}−s<1, forcing s>0 and k≥k'; equality k=k' would require s<0 because a shared C generator was canceled. Thus k>k'. Contradiction. The case w=0 lies only on the A rays. Positive projective chart and the displayed independent coordinate scalings preserve the cone intersection result. Taking the central m diagonals gives m^2−floor(m²/4)=Θ(m²) such triangles on n=3m points. Consequently there are rational GP stocks arbitrarily close to the almost-disjoint examples with Θ(n²) ordinary almost-disjoint triangles but O(n) strict Delaunay edge-disjoint triangular-face packing. This is an unconditional existence separation between the two geometric models.

## Exact stock control

The initial exact contact-line replay used 20 independent stocks with m=3..12, M=m or 10m, rational γ∈{1,26/15,2}, and central/all/even-spaced I. Among 854 proposed triangles (43,684 exact rational outside comparisons for both weak and strict runs), 548 satisfy the strengthened interior exclusion and all are infeasible. Only 40 weak and strict triples total, exactly two per stock, were feasible, independently checked by literal contact-sphere centers (876 exact physical comparisons). We do not assert the observed exact-two pattern for all parameter values; the theorem is the uniform linear bound. Full replay and results accompany this document. Further rational GP star controls are recorded separately.

## Additional exact global GP controls of the star separation

A second replay rationally maps all three groups onto huge near-sphere caps, independently tweaks each spherical parameter, radially moves the first vertex inward, and rounds with tiny independent rational coordinate variations. It uses common integer scales q^(500m), ensuring all coordinates are literal rational, and verifies the displacement is below q^(-20m) coordinatewise. It independently enumerates all affine rank-four and paraboloid rank-five determinants over BigInt integers, verifies full general position, all three substock star triangulations from actual hull facets and actual empty circumspheres, then the full stock's actual Delaunay tetrahedra, edges and triangular faces. This is independent of the contact-line interval classifier above.

Three stocks (m=4,5,6, n=12,15,18) have 4,920 nonzero affine tests and 12,363 nonzero sphere tests; every group star exactly matches its actual non-apex hull facets (nine group stocks, 18 total star tetrahedra). Their full Delaunay triangulations have 34,55,80 tetrahedra; 53,79,109 actual edges; 76,120,172 actual triangular faces. All 128 strengthened mixed exclusions remain absent. The three original almost-disjoint target families have 12,19,27 triangles, and all their pair intersections are independently ruled out by the exact GP five-point affine Radon circuits (588 triangle-pair tests, 2,163 circuit tests). Only two targets per stock remain actual Delaunay triangular faces. Full integer coordinate arrays and generators accompany this proof. This finite replay checks the GP separation without assuming a limiting perturbation or the source paper's intersection calculations.
