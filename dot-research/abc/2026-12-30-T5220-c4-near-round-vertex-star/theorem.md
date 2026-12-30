# Improved near-round universal weak piercing: exact triangular optimality up to aspect 209/200 by real vertex stars

**Theorem.** Let physical semiaxes a≥b>0 have aspect κ=a/b in [1,209/200]. Among all locally finite planar sets piercing every translation and every orientation of the fixed actual ellipse of semiaxes (a,b), the lower-density infimum satisfies
`ab ρ_inf=(κ²+3)²/(24√3 κ).`
The triangular lattice attains the closed-ellipse optimum; infinitesimally denser lattices give the open-ellipse infimum. This is not restricted to Bravais lattices, periodic sets, or uniformly separated point sets. In one fixed circle-normalized coordinate system the lower bound has a finite-window form with erosion by radius 4, detailed below. This supersedes the earlier conservative [1,5001/5000] packet using a more local and direct physical proof, not a guessed extension.

The question is the fixed-size, arbitrary-rotation **weak** piercing density. No conclusion about arbitrary sizes, choosing points from a given stock, eight-point contrast, or aspect>209/200 is asserted. The explicit aspect threshold is a certified neighborhood, not a claimed phase-transition or optimal possible endpoint.

## 1. Normalize and a universal triangle minimax

Uniformly scale the physical plane by 1/√(ab), so ab=1. The determinant-one ellipse forms are Q_θ=R_θ diag(κ,κ^{-1}) R_θ^T over all θ. Put A_0=3√3/4, P_κ=(κ²+3)²/(16κ), A_*=A_0/P_κ. As in the previous packet, every triangle of area A has
`max_θ r_θ² ≥ P_κ A/A_0,`
where r_θ is its radius after metric Q_θ^{1/2}. Here is the self-contained minimax argument. For edge lengths ℓ_i and directions α_i, r_θ²=(∏ℓ_i²)/(16 A²)·∏q(α_i−θ), q=κ cos²+κ^{-1}sin². Factor q(u)=C|1+r e^{2iu}|² with C=(κ+1)²/(4κ), r=(κ−1)/(κ+1). In the product polynomial B(z)=∏(1+r e^{2iα_i}z), average the three unit-circle evaluations making the cubic term +r³; the linear and quadratic terms cancel and the average is 1+r³, so max|B|≥1+r³. Thus max ∏q≥C³(1+r³)²=P_κ (also immediate at r=0), with equality for equally spaced doubled edge directions of an equilateral triangle. Ordinary circumradius squared ∏ℓ_i²/(16A²)≥A/A_0 by maximal area of an inscribed triangle. Therefore any triangle that is Delaunay in every metric must have A≤A_* under the piercing hypothesis: if a metric's empty circumellipse has radius r_θ>1, its concentric physical radius-one query would contain no site.

## 2. One fixed Delaunay triangulation and quantitative good-site angles

Apply any Q_0^{1/2} to the scaled point set (determinant one), taking that covered ellipse orientation to circles of radius 1. Its ordinary planar Delaunay triangulation has every circumradius R≤1 and every edge length≤2, because otherwise an empty open circumdisk of radius>1 would violate covering. The triangulation exists for any locally finite relatively dense set: the Voronoi cells are bounded by the unit disks about their sites and each has only finitely many possible neighbors within distance 2; ordinary dual Delaunay cells are convex empty co-circular polygons which one triangulates. The resulting straight-line simplicial tessellation uses all sites, including for non-generic input, and no site lies unaccounted for on an edge or inside a triangle. Each vertex has a cyclic fan of finitely many incident triangles covering angle 2π.

Set ε=7/200, δ=11/50. A good triangle has area≥(1−ε)A_0, otherwise it is bad. For each good triangle, all angles α_i satisfy |α_i−π/3|≤δ. Indeed the area formula A=2R²∏ sin α_i and the strong concavity (log sin x)″≤−1 give Σ(α_i−π/3)²≤−2 log(1−ε). Since the three deviations sum to zero, their square sum is at least 3/2 times the largest squared deviation. Thus the maximum squared deviation is at most (4/3)ε/(1−ε)<δ². In particular every good triangle is acute and each angle is strictly greater than π/4 (using π>3). At most seven good triangles can be incident to the same vertex, even if arbitrarily many bad triangles meet there.

Every good triangle has R≥√(1−ε)≥R_0=491/500. Its side lengths are ≥L_0=1439/1000 and ≤U_0=293/150. Indeed
 2R sin(π/3−δ)≥ R_0[√3(1−δ²/2)−δ]≥R_0[(19/11)(1−δ²/2)−δ]>L_0,
and 2R sin(π/3+δ)≤√3+δ<(26/15)+δ=U_0.
All displayed comparisons are exact rational inequalities using 19/11<√3<26/15.

Call a good triangle T **star-good** if all triangles incident to any of its three vertices are good. No regular combinatorial lattice or bounded arbitrary-site degree is assumed.

## 3. Real vertex-star clearance, including the deeper neighbor effect

Let T be star-good, O its ordinary Euclidean circumcenter (inside T because it is acute), and R its radius. Form the finite union U of all actual triangles incident to at least one vertex of T. Every vertex of U other than the three root vertices is adjacent by an actual edge to at least one root vertex. Every outer boundary edge of U has no root endpoint: both faces at any edge incident to a root vertex are in U. The union is a true simplicial subcomplex, so no unaccounted sites occur in its triangles or edges. No development into an ideal lattice is needed.

Fix a root vertex p. Its two other T vertices bound the root fan sector which contains the inward direction p→O. The angle between either of these two edges and p→O is π/2 minus the opposite base angle, and is thus at least π/6−δ. For any other actual neighbor w of p, all angles from the root sector to the first outside neighbor in either fan direction are ≥π/3−δ. Hence the smaller circular angle between p→w and p→O is at least π/2−2δ. In particular its cosine is ≤sin(2δ)≤2δ. Because R≥R_0, |p−w|≥L_0 (that edge is in a good incident triangle), R≤1, |p−w|≤2, the squared inward distance obeys
`|w−O|²≥R_0²+L_0²−4 R_0 L_0 δ=:D_L.`
The monotonic substitution of R_0,L_0 here is valid: R>2δ |p−w| since R_0>4δ, and |p−w|>2δR, so R²+ℓ²−4Rℓδ increases in both R and ℓ over the actual allowed ranges.

For a boundary edge of U, its triangle on the U side has one root vertex p and two non-root endpoints, which are consecutive neighbors of p in the full fan. Every angle incident to p is acute, so there are at least five triangles in its full fan and at least three non-root neighbors between the two root edges on the outside arc. Thus among the two consecutive non-root endpoints at least one is not the immediate outside neighbor of either of the two root edges: otherwise the outside arc would have only two non-root neighbors. Call this endpoint deep. Traveling from p→O to a deep ray in either circular direction passes at least two good fan angles after the corresponding root edge, so its smaller angle to p→O is ≥5π/6−3δ. This lies in (π/2,π), and its cosine is ≤−cos(π/6+3δ). By the lower Taylor bounds on cosine and upper bound on sine,
 cos(π/6+3δ)≥c_*=(19/22)(1−9δ²/2)−3δ/2>0.
Therefore a deep endpoint has squared distance from O at least D_H=R_0²+L_0²+2R_0 L_0 c_*. This monotone lower substitution is direct because the cross term is positive.

An entire outer edge, not just its endpoints, is strictly far from O. Orient its parameter t∈[0,1] from an arbitrary endpoint to the deep endpoint (if both are deep choose either). The exact affine segment norm identity gives
 dist²(O,(1−t)u+t v)≥D_L+t(D_H−D_L)−t(1−t)U_0²,
since the edge belongs to a good triangle and has length≤U_0. The minimum of this quadratic on [0,1] (D_H≥D_L) is
`B_*=D_L−max(0,U_0²−(D_H−D_L))²/(4U_0²).`
At the stated exact constants,
D_L=44787969/25000000,
D_H=110318958441/27500000000,
B_*=1518961285832070563028839/934895610000000000000000>(127/100)².
(Here the subscripts L,H refer only to the two endpoint distance bounds, not distinct ellipse metrics.) Every non-root vertex has at least D_L≥B_* clearance, and all outer boundary segments have at least B_* clearance. This sharper deep-neighbor estimate, rather than a graph-ball approximation, is what allows the larger explicit aspect interval.

## 4. Strict simultaneous Delaunay proof under every real rotation

In the fixed Q_0-normalized coordinates any other physical orientation has form Q′=Q_0^{-1/2}Q_θQ_0^{-1/2} with eigenvalues in [κ^{-2},κ²] and determinant 1. Its positive square root M has singular values in [1/κ,κ]. Translate O=0. Let p_i be T's three original vertices, all of norm R. Denote their mean by p̄ and W the 3×2 matrix with rows (p_i−p̄)^T. Its covariance obeys
 tr(W^T W)≤3R²≤3,
 det(W^T W)=4 A²/3≥(9/4)(1−ε)².
The determinant formula follows by Cauchy–Binet: the three centered pair determinants have magnitudes 2A/3, since their vector sum is zero. The smaller eigenvalue is at least (3/2)(1−√(2ε−ε²)), using the trace upper and determinant lower (for a fixed product the smaller eigenvalue decreases with increasing trace). Since √(2ε)<27/100,
λ_min(W^T W)≥(3/2)(1−27/100)>(26/25)².
So the transformed centered row matrix W M has smallest singular value at least (26/25)/κ.

Let c be the ordinary Euclidean circumcenter of the transformed three vertices M p_i, i.e. the metric circumcenter expressed in those transformed coordinates. By subtracting the mean of the three equal-radius equations, W M c=y, with y_i=(1/2)[p_i^T Q′ p_i−mean_j p_j^T Q′p_j]. Decompose Q′ into its scalar part and trace-free part D. The scalar terms cancel because all p_i have the same norm. The trace-free norm is ≤d=(κ²−κ^{-2})/2<9/100. Orthogonal centering of the three scalar data values cannot increase their Euclidean norm, each uncentered term divided by two is bounded by dR²/2, so ||y||≤(√3/2)dR²≤(7/8)d. The exact consistent linear system therefore yields
`|c|≤κ (25/26)(7/8)d≤13167/166400.`
The whole transformed circumdisk is contained in the disk about original O=0 of radius at most κR+2|c| (use any transformed root vertex to bound the radius). Its bound is
`κ+2|c|≤100111/83200<254/209.`
By Section 3, after applying M the distance of every transformed outer boundary edge and every non-root patch vertex from O=0 is strictly > (127/100)/κ≥254/209, because M contracts distances by at most the factor κ. The transformed patch still contains O in its interior, as O belongs to the transformed root triangle's interior. Thus the entire transformed circumdisk is inside the transformed patch's interior (otherwise a segment from O to an outside point would cross the boundary), and contains no other vertex, even on its boundary. The patch is an actual transformed simplicial complex, containing no extra sites. This proves T is Delaunay for every orientation with genuine strict margin. It does not assume that the *global* Delaunay triangulations for different metrics agree.

Section 1 now gives area(T)≤A_* for every star-good triangle.

## 5. Area charging and arbitrary finite windows

Any good triangle not star-good shares a vertex with a bad triangle; charge it to one such bad triangle. A bad triangle has three vertices, and each is incident to at most seven good triangles by Section 2. Hence it can be charged at most 21 non-star-good good triangles. Their combined average area is at most (1−ε/22)A_0. The exact scale comparison holds:
P_κ−1=(κ−1)²(κ²+2κ+9)/(16κ)≤(3/4)(κ−1)²≤(3/4)(9/200)²<ε/22;
the factor inequality follows from (κ−1)(κ−9)≤0. Therefore A_*≥(1−ε/22)A_0. All star-good triangles already obey area≤A_*. This bounds the average of any finite triangle collection when charged bad witnesses are included.

For a bounded compact convex region Ω in the fixed circle-normalized plane, let Ω_inner=Ω⊖B(4). Start with all triangles intersecting Ω_inner; include one charged bad witness for every non-star-good good triangle in this initial set, once each. Every triangle in the enlargement has all its vertices in Ω, as an initial intersecting triangle's diameter is at most 2, and a charged bad triangle shares a vertex and has diameter at most 2. All added witnesses are bad, so no further closure is needed. The finite union covers Ω_inner, and its total area is at most A_* times its face count. A planar simple simplicial complex on N vertices has at most 2N triangles by E≤3N−6 (for N≥3) and 3 faces≤2E. This proves the exact finite-window inequality
`|Ω⊖B(4)|≤2A_* #S_normalized∩Ω.`
Its area erosion contributes only a boundary-area loss on expanding squares/parallelograms or bounded-aspect convex windows, regardless of local point density close to those boundaries. Therefore every lower asymptotic density meets the theorem's bound. Rescale by 1/√(ab) (area factor 1/(ab)); the metric normalization has determinant one, so the dimensionless bound is on ab ρ_lower. In particular arbitrary nonperiodic and nonuniform stocks cannot improve on the stated lattice optimum in this interval.

## 6. Matching upper

Tile the ab=1 physical plane by equilateral triangles of area A_*. Their maximum transformed squared circumradius is exactly P_κ A_*/A_0=1 by the equality case of the polynomial minimax. In any transformed triangle, points are covered by the unit disks about its vertices: for barycentric x=Σλ_i v_i, Σλ_i||x−v_i||²=r²−||x−c||²≤1, so one vertex distance is at most 1. Thus every orientation's actual ellipses cover the entire plane from this same lattice. The density is 1/(2A_*)=(κ²+3)²/(24√3 κ). Closed coverage is attained; shrinking the lattice by arbitrarily little gives strict open coverage. This upper holds independently of the lower argument, no Delaunay triangulation is assumed for it.

## 7. Independent exact real-stock controls

The replay verifies all rational constants from the proof (including the squared distance minimization for a whole star edge), forms eight actual rational perturbed triangular patches each with 36 sites and 46 faces, and checks their relevant actual vertex stars. It includes substantial small shears and independent coordinate perturbations, not just ideal equilateral coordinates. For the full root stars it checks all 104 actual good face areas and circumradii, 23256 independent noncrossing edge-pair controls, 3432 actual point-outside-face controls, and actual neighbor distances. At κ=209/200, rational relative SPD rotations in 88 bank/orientation combinations satisfy all exact center displacement and empty circumcircle tests, including no site from the entire 36-point stock entering the transformed circumcircle and strict distance to all actual star boundary segments. Total 6336 strict physical empty-circle tests, 72 neighbor-distance controls and 864 boundary-segment controls. The finite exact stock tests corroborate the proof; they are not its substitute.

This packet strengthens the explicit interval to 1.045, but does not claim the optimal maximum interval or a general solution for arbitrary anisotropy.
