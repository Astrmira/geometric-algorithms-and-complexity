# Nonumbilic normal-fiber universality of finite affine arrangements, and joint sharp normal-query rank distortion

## Main theorems

1. **Exact physical universality.** Fix any compact C² embedded surface X⊂R³ without boundary of positive reach τ, and a nonumbilic point u∈X (its two principal curvatures differ). Fix an arbitrarily small open neighborhood W of u in X, and any nonempty open normal-offset interval I whose closure lies inside (−τ,τ), taking the unit normal n at u. Then for any finite prescribed collection of distinct real affine functions of one real parameter, all their finite strict rank-comparison and exact top-k-set patterns can be realized (after a single affine reparametrization of the parameter and common positive score scaling/background) by actual sample points p_i∈W, with actual query centers c=u+s n, s∈I. All centers have unique nearest projection u. The ordinary ball witnesses for these exact top-k sets can be chosen with radii strictly below τ. In particular the maximum possible number of distinct exact k traces in this true physical setting is exactly the usual finite one-sided k-level arrangement maximum for N affine lines, for every N,k. This equivalence is independent of how small W and I are.

2. The same universality holds in arbitrary codimension c with intrinsic dimension q≥c+1 whenever the second fundamental forms at u satisfy the rank criterion
   there exists w∈R^q such that w,H_1w,...,H_cw are linearly independent,
where H_j are their principal-coordinate symmetric matrices in orthonormal normal bases (equivalently Hessians of the local Monge graph coordinate functions). Then any finite affine functions of c parameters, and all their strict top-k patterns over R^c, occur after reparametrization inside any nonempty open offset region with closure in the normal ball of radius τ. This gives the exact level-family equivalence for hyperplane arrangements, not just a numerical approximation. The surface nonumbilic criterion is the case c=1,q=2.

3. **Joint sharpness of the exact query-ranking bound.** For a fixed inner reach-tube depth δ<τ, the coefficient ratio
   κ(δ/τ)=sqrt[(1+δ/τ)/(1−δ/τ)]
in the earlier normal-fiber comparison certificate is sharp for actual same-query pair comparisons and arbitrary top-k label-set changes. A single explicit ring torus of major radius 2τ and minor radius τ in R³, with true reach exactly τ, simultaneously realizes the two extreme score factors on orthogonal meridional and azimuthal circle sections, at the same u and query center. Thus no universal smaller centered-score gap ratio can certify all such top-k sets invariant in this geometry.

These results do not solve the classical planar k-set or level-complexity problem: rather they give exact equivalence for a highly restricted physical manifold ball-trace geometry. Nor do they imply an unrestricted free H(16,3) closure; the normal fiber only gives c query parameters. They show in particular why reach and arbitrarily small local neighborhoods alone do not force a simple line-order pattern on a nonumbilic surface, unlike the rigorously solved connected-curve subreach range. Related previous metric result: T15115.

## 1. The exact coefficient map for distances from one normal fiber
Take an orthonormal affine chart about u=0 so T_u X=R^q×{0} and the normal space is {0}×R^c. The local C² manifold graph is
   p(x)=(x,f(x)),  x∈R^q near 0,
where f(0)=0 and Df(0)=0. Write f=(f_1,...,f_c), with Hessian H_j=D²f_j(0), the components of the second fundamental form in these coordinates. A normal-offset center is c_v=(0,v), v∈R^c. The squared distance after subtraction of the common ||v||² is EXACTLY the affine function
   ||p(x)−c_v||²−||v||²
      = a(x)+b(x)·v,
   a(x)=||x||²+||f(x)||²,   b(x)=−2 f(x).                  (1)
No expansion or approximate reconstruction is used for the actual score. The expansion below is only to establish that its coefficient-map image has a nonempty open set.

For a closed smooth manifold positive reach guarantees that every offset in its normal open τ-ball at u projects uniquely to u (Federer tubular theorem; see Boissonnat–Lieutier–Wintraecken, J. Appl. Comput. Topol. 3 (2019), 29–58, Theorem 2 §3.1, DOI 10.1007/s41468-019-00029-8). Thus every v used inside a fixed region compactly contained in that ball is a genuine normal-fiber query, not a curve with varied nearest point.

## 2. Nonumbilic surface and general curvature-rank criterion

For a hypersurface c=1,q=2 put f scalar and consider the coefficient map x=(x_1,x_2)↦(a,b). Its two row derivatives satisfy
   det D(a,b) = det(2x+2f ∇f, −2∇f)
               = −4 det(x,∇f),                          (2)
because the repeated-gradient determinant term vanishes. At a nonumbilic point rotate the tangent frame into principal directions so H=diag(κ_1,κ_2) with κ_1≠κ_2. Along x=(t,t) for small nonzero t,
   ∇f(x)=H x+o(|t|),
   det(x,∇f(x))=(κ_2−κ_1)t²+o(t²),
which is nonzero for all sufficiently small nonzero t. Hence (2) is nonzero at points arbitrarily close to u. By the ordinary C¹ inverse function theorem the TRUE coefficient map has an image containing an open neighborhood of its image point, from a local source patch itself arbitrarily close to u. All such source points can be chosen in a punctured neighborhood of u. This is stronger than merely an asymptotic quadratic surrogate trace geometry.

In any codimension c with q≥c+1, the coefficient map to R^{c+1} has differential rows at x=t w:
   Da(tw)=2t w^T+O(t³),       Db_j(tw)=−2t (H_j w)^T+o(t).
These follow by C² Taylor, f=O(t²), Df=O(t) and the exact derivative of ||f||². Divide the rows by positive t (choose t→0+) and use the assumed linear independence of w,H_1 w,...,H_c w. A fixed nonzero (c+1)-minor in the limiting row matrix remains nonzero for sufficiently small t. Thus the coefficient map is a submersion at source points arbitrarily near u. One can either use the submersion theorem, or restrict to the c+1 tangent coordinates of that minor, holding all others fixed, and apply the inverse function theorem. Its image therefore contains an open subset of the full coefficient space arbitrarily local in the source. This sufficient condition is coordinate independent under orthonormal tangent and normal changes, and follows in particular from nonumbilicity when c=1,q=2.

For a single surface graph, (2) also clarifies the local geometric trigger: if det(x,∇f) vanishes throughout a punctured full disk then f is rotationally symmetric about the normal axis there, because the angular derivative at each fixed nonzero radial coordinate is zero. Conversely whenever that determinant fails to vanish in arbitrarily small disks, the same local universality proof applies, even if u itself happens to be umbilic. Nonumbilicity is a simple robust sufficient condition, not a necessary classification of all possible radial-symmetry-degenerate trace families.

## 3. Realization of any finite affine arrangements

Let L_i(w)=A_i+B_i·w, i=1,...,N, be any prescribed pairwise distinct real affine functions on R^c, where w is the abstract arrangement parameter. Suppose first an arbitrary affine parameter reparametrization w=T(v) has already been chosen, so L_i(T(v)) is still affine in v. Choose any open coefficient-image patch from §2, as close as desired to u, and choose one coefficient point (a_0,b_0) in its interior. There is a small ε>0 such that the finite family of new coefficient tuples
   (a_0,b_0)+ε (constant coefficient, linear coefficients of L_i∘T)
all lie in that open image set. This uses only that the family is finite and the image contains a genuine open ball about the basepoint. Therefore there exist actual graph sample points p_i in the chosen source patch whose TRUE coefficients equal those tuples, by the inverse/submersion result. They are distinct because their coefficient tuples are distinct (positive scaling and an invertible affine parameter reparametrization preserve pairwise distinct functions).

By (1), for every v (in particular the normal offsets we select),
   ||p_i−c_v||²−||v||²
       = a_0+b_0·v+ε L_i(T(v)).
Thus all pairwise score differences equal ε times the prescribed affine-function differences. The common affine term and positive ε do not alter their signs, zeros, ranks, ties or order relations. This is exact all-v equality in score differences, with no use of only leading curvature terms after the sample points were chosen.

Fix any nonempty open U in the normal space with closure in the open τ-ball; for the surface it is the interval I from the statement. For a finite arrangement there are only finitely many distinct strict top-k label sets (at most binom(N,k)), even considering all k if desired. Choose one parameter witness w for each required set, at which its values are strictly below all outside labels. Any finite collection of such parameter witnesses can be put inside U by a single affine similarity v=v_0+η w with η>0 sufficiently small, because U contains an open ball. Use the inverse T(v) in the above realization. This yields every desired strict top-k-set pattern at an actual offset v∈U. In the one-dimensional case we can even place all finite crossing parameters in I by a positive affine scale and translation, retaining the full sweep order; extreme unbounded intervals have finite witnesses, so no loss there.

### Ordinary ball traces and the subreach radius condition
Choose a number r_0<τ such that ||v||≤r_0 throughout the prescribed region U (possible by its compact closure in the τ-ball). Since coefficient image patches are available arbitrarily close to u, choose all actual sample points so ||p_i−u||<τ−r_0, with a uniform strict margin (e.g. half that difference). Then for every v∈U all actual distances ||p_i−c_v|| are strictly less than τ by the triangle inequality. At a strict top-k-set witness (1≤k<N), choose an ordinary positive ball radius between the largest included and smallest excluded distances. This is a true strict exact k-label trace in either open or closed convention, with radius <τ. For k=N choose a slightly larger radius than the maximum included distance but still <τ; the case of no excluded labels is trivial. Thus all realized finite patterns use actual ordinary subreach balls, not generalized halfspaces or sign-only abstract encodings. No sample general-position hypothesis is needed for the construction; distinct line coefficients already ensure distinct sample labels.

## 4. Exact equivalence of the level extremal on a fixed physical normal fiber
For integer N and 1≤k≤N let L_c(N,k) denote the maximum number of distinct label subsets of size k which are strictly below all other labels for some parameter v∈R^c among N real affine functions there. Values tied within the chosen set or within its complement do not matter; a strict boundary gap is required. This maximum exists as an attained integer among the finitely many possible values between 1 and binom(N,k), whenever N≥1. For the physical problem restrict the sample labels to any specified small manifold neighborhood W of the chosen u, centers to the normal region U above, and ordinary ball radii to <τ.

Upper: every such sample yields N affine score functions in v by exact identity (1), so its realized exact-k trace family is a subset of the affine arrangement's strict top-k subsets. If a genuine open or closed ball has exactly k included and k<N, the largest included distance is strictly less than the smallest excluded distance: for open ball included <R≤ excluded, for closed ball included≤R<excluded. Thus it yields a strict boundary gap exactly as required. Consequently no more than L_c(N,k) distinct traces are possible.

Lower: take an affine arrangement attaining the maximum and one finite strict witness per set. We may assume the affine functions pairwise distinct: if any coefficients coincide, a sufficiently small separate perturbation preserves all existing finite strict boundary-gap witnesses (there is a positive minimum boundary separation over finite witnesses), and can make all coefficient tuples distinct. This cannot reduce the attained maximum. Apply §3 with all witnesses, the chosen arbitrarily small W, and the parametrization into U. Each strict set then has an actual ordinary ball witness of radius <τ. Therefore the physical extremal is exactly L_c(N,k). This is an exact equality for every finite N,k, fixed W and U, not only a growth-order reduction. Nonumbilic surfaces in R³ give c=1.

In c=1 this is the classical one-sided level problem for nonvertical affine lines: in simple general-position arrangements, each change of the k lowest labels occurs at an adjacent rank-k/rank-(k+1) crossing (the vertex with k−1 other lines strictly below), and a fixed strict top-k subset cannot reappear after leaving because its witness set in s is an interval, defined by all included-vs-excluded strict affine inequalities. Small perturbation preserves every finite strict witness and can remove line degeneracies, so this convention matches the standard level extremal up to the usual index convention. The full planar k-set problem often counts both upper and lower halfspace orientations; it differs by at most factor two from this one-sided extremal since negating coefficients exchanges top and bottom. Do not mistakenly claim equality to both orientations' combined count. Primary context: T. K. Dey, Improved Bounds for Planar k-Sets and Related Problems, Discrete Comput. Geom. 19 (1998), 373–382, author primary PDF https://courses.cs.duke.edu/cps234/fall08/handouts/dey.pdf, proves O(N(k+1)^(1/3)) upper for planar k-set counts and related level complexity. The more recent primary M. Sharir and C. Ziv, On the complexity of the k-level in arrangements of pseudoplanes, Discrete Mathematics 344 (2021) 112354, DOI https://doi.org/10.1016/j.disc.2021.112354, describes the classical k-set/level problem as still open even in the plane. Our theorem transfers exactly that combinatorial line-level family to the stipulated real geometric normal-fiber problem; it does not claim a new solution of the external k-set extremal asymptotics.

The universality is for a single fixed nonumbilic surface and a fixed normal-offset interval, with the selected sample varying according to the arrangement. It does not mean one finite sample can realize every arrangement simultaneously, nor that all affine sign patterns are possible at a single offset. It also differs from the previous all-sphere free H(16,3) problem: centers here are restricted to one normal fiber, giving c parameters, and all balls are subreach. It is a precise obstruction to overly simple local-order assumptions on surfaces even in that regime.

## 5. Actual torus achieves joint sharp comparison ratio

For the prior ranking certificate, the reach tangent-ball inequalities give, for any compact closed smooth manifold and query c=u+v with nearest u and δ=||v||<τ,
   (1−δ/τ)||p−u||²≤||p−c||²−δ²≤(1+δ/τ)||p−u||².
Previously the two coefficients were individually sharp on a sphere but that alone did not prove their ratio sharp for a pair comparison at the same query. We now give one exact example attaining both at once.

Take the standard smooth ring torus in R³ with major radius 2τ and minor radius τ>0:
   X={ (x,y,z) : (sqrt(x²+y²)−2τ)²+z²=τ² }.
Its genuine reach is exactly τ. Indeed for any query point c with cylindrical radial coordinate R_c=s>0 and height z, every torus point has positive cylindrical radius at least τ, so minimizing squared Euclidean distance first uniquely chooses the same azimuth angle as c (the azimuth cosine term is maximized there). The remaining two-dimensional minimization is distance from (s,z) to the cross-section circle of radius τ centered at (2τ,0). This nearest is unique unless (s,z)=(2τ,0), when its distance is exactly τ. For c on the symmetry axis s=0, all azimuth angles have the same score but the minimal possible distance equals sqrt((2τ)²+z²)−τ≥τ by the same cross-section distance formula. Therefore every point at distance strictly less than τ has a unique nearest point. At the cross-section center (2τ,0,0) there are multiple nearest torus points all at distance τ, giving reach exactly τ.

Take the inner-equator point u=(τ,0,0), whose normal line is the x-axis, and fix query c=u+δ e_x, 0<δ<τ. Its nearest torus point is u by the preceding actual projection formula (or the reach tube). Consider two genuine one-dimensional sections on X through u:
- The meridional circle in the xz-plane centered at (2τ,0,0), radius τ, of points p_M=(2τ−τ cos θ,0,τ sin θ).
- The inner azimuthal circle in the xy-plane centered at origin, radius τ, of points p_A=(τ cos φ,τ sin φ,0).

Their exact chord identities are
   e_x·(p_M−u)=+||p_M−u||²/(2τ),
   e_x·(p_A−u)=−||p_A−u||²/(2τ),
by the circle equations. Thus at the SAME c they achieve the two opposite shifted score factors:
   ||p_M−c||²−δ²=(1−δ/τ) t_M²,
   ||p_A−c||²−δ²=(1+δ/τ) t_A²,
where t_M,t_A are their centered chord lengths from u. Each can take any value in (0,2τ] by adjusting its corresponding angle. Choose t_A>0 sufficiently small and t_M such that
   1 < t_M/t_A < κ=sqrt[(1+δ/τ)/(1−δ/τ)],
as close to κ from below as desired, and still t_M<2τ. The centered query u ranks p_A ahead of p_M, while the actual query c ranks p_M STRICTLY ahead of p_A. At ratio exactly κ a tie occurs. Hence any proposed smaller universal strict gap factor fails for this same-query real two-label stock: choose the ratio exceeding the proposed factor but below κ. The curvature multipliers are simultaneously sharp, not merely separately attained across different curves.

For any integer k≥1 the same construction with k azimuthal labels and one meridional label proves sharpness for top-k set invariance and candidate-pool radius. Choose the k azimuthal chord distances distinct and at most t_A, one exactly t_A. Their centered top-k labels are all azimuthal, and the meridional centered rank is k+1 with the prescribed ratio t_M/t_A>1. At c the meridional score is strictly below that of the furthest centered azimuthal point, so it enters the actual top-k set. At equality ratio κ it ties at the boundary (one of the two possible top-k choices includes it if arbitrary tie choice allowed). Thus no smaller universal radius inflation than κ can contain all possible true top-k candidates, and no smaller boundary distance ratio can certify top-k label-set invariance for all finite stocks. This example uses the same fixed torus and query fiber for every k; no density or random sampling assumption is imposed. For δ=0 the exact factor is one trivially and no normal-shift reversal occurs.

## Scope
The two theorems together sharply characterize a local normal-fiber geometry which can have both full classical arrangement combinatorics and the extremal metric ranking distortion on actual positive-reach manifolds. They do not assert a universal candidate count O(k) without the separate quasiuniform sample hypothesis (that earlier theorem explicitly requires fill/separation), nor practical ANN complexity without measuring the cost of projection and rechecks. They do not classify degenerate radial-symmetry surfaces or solve the external k-set asymptotic problem. The original unrestricted finite C5 H(16,3) remains distinct and open.
