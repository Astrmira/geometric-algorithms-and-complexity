# 274. Linear true empty-ball covers and constant Delaunay conflict seeds per known nearest site

For any fixed Euclidean dimension d, a finite stock P of N distinct sites has a linear-size exact cover of its punctured bounded neighborhood by genuine empty open balls. More strongly, if P is full-dimensional, the entire punctured closed convex hull admits a cover by O_d(N) *actual full-dimensional Delaunay circumballs* (centers at Voronoi vertices). They can be stored in constant-size lists per site so that for any query in the convex hull, given ANY one of its exact nearest sites, testing just that list finds a strict conflict sphere. A direct algorithm builds the lists in expected O_d(N²) real-arithmetic time with O_d(N) stored outputs and no explicit full Delaunay construction. This is a geometric/candidate-seed result, not a nearest-search bound, complete conflict dictionary, or measured ANN production acceleration.

## 1. Elementary exact empty-ball cover in bounded distance

For p∈P the closed ordinary Voronoi cell in relative coordinates is

    C_p={z∈R^d: 2(q-p)·z <= ||q-p||² for all q∈P\{p}}.

Thus a point x has p as a (possibly tied) exact nearest site precisely if x-p∈C_p. The origin belongs to C_p. A center p+c for c∈C_p yields the genuine empty open ball B(p+c,||c||), whose boundary contains p.

Fix R>0. Choose a constant finite cover of unit directions by closed sectors of angular diameter <pi/3. For each p, intersect C_p, the closed cone of one sector, and the closed radius-R ball about zero. This is compact; choose c of largest norm. Omit if c=0. Any nonzero y in this intersection has ||y||<=||c|| and c·y>||c|| ||y||/2. Consequently

    ||y-c||²=||c||²+||y||²-2c·y < ||c||².

Therefore with O_d(1) balls per site, all global x with 0<dist(x,P)<=R are covered; every selected ball is empty of P and has radius <=R. In particular taking R=diam(P) covers conv(P)\P, if N>=2. This elementary bound applies even to non-full-dimensional stocks and requires no positive pair separation assumption besides distinctness.

The entire unbounded complement R^d\P also has a cover by O_d(N) empty balls and halfspaces: for each sector-cell intersection without truncation, use the farthest center if bounded. If unbounded choose feasible c_i of diverging norm, pass to a subsequential unit direction v in that same closed sector. Dividing the cell inequalities by ||c_i|| shows (q-p)·v<=0 for all P, so the open halfspace v·(x-p)>0 is empty of P and covers every nonzero point of that sector relative p. This is needed only outside the convex hull; an empty support halfspace contains no point of conv(P). A finite all-space cover by bounded balls alone is impossible.

The linear order is sharp on generic stocks for covers of the entire punctured R-neighborhood (R>0). At each p, every non-touching member of a finite empty-ball/halfspace cover stays away from a sufficiently small neighborhood. For every direction of a small ray from p, some touching member must have its inward center vector/normal of strictly positive scalar product with that direction (for a touching ball this is the strict squared-power condition). Such normals positively span R^d, requiring at least d+1 distinct contacts. If no d+2 old sites are cospherical and no d+1 coplanar, each empty ball has at most d+1 contacts and each halfspace at most d. The cover therefore has at least N members by counting contacts. For a cover of conv(P)\P alone at least one contact per site follows by approaching it from the full-dimensional hull and finiteness of the cover, giving the weaker N/(d+1) order lower under genericity.

## 2. Upgrade to true Voronoi-vertex Delaunay balls

Now assume P affinely spans R^d. Each C_p is a full-dimensional pointed polyhedron: it contains a small ball about zero (distinct finite sites), and a recession line would be orthogonal to every q-p, impossible by full affine span. Its recession cone is

    Rec_p={r: (q-p)·r<=0 for all q∈P}.

For any x∈conv(P), y=x-p is a convex combination of q-p, so r·y<=0 for every r∈Rec_p. Every feasible c∈C_p is a convex combination of actual vertices of C_p plus a recession member, by Minkowski–Weyl for pointed polyhedra. In particular Carathéodory reduces its vertex part to at most d+1 vertices:

    c=sum_j lambda_j b_j + r, lambda_j>=0, sum_j lambda_j=1,
    b_j actual vertices, r∈Rec_p.

If x∈conv(P) lies in the selected elementary ball B(p+c,||c||), its relative y satisfies

    2c·y > ||y||².

Because r·y<=0, at least one b_j must satisfy the same strict inequality. Thus replacing that ball by the at most d+1 true empty balls B(p+b_j,||b_j||) preserves its coverage INSIDE conv(P). Outside the hull the recession term can instead provide the support-halfspace coverage; there is no claim of a finite circumball cover of all space.

An actual vertex b of C_p has d independent active normals q_i-p, so p,q_1,...,q_d are affinely independent sites on the boundary of B(p+b,||b||), with no stock points inside. Its center is a genuine Voronoi vertex and its sphere a full-dimensional Delaunay cell circumsphere, not just a two-site tangent empty ball. Under ordinary general position it corresponds to a unique Delaunay simplex. With co-spherical degeneracy the cell may have more than d+1 vertices but it has full affine dimension; the sphere still defines a genuine full-dimensional Delaunay cell.

Combining section 1 with R=diam(P) and the replacement gives an O_d(N) cover of conv(P)\P by actual Delaunay circumballs. Every list associated with p has constant size and all its spheres include p on their boundary. For x∈conv(P)\P, take ANY exact nearest p and its sector: at least one actual sphere in that site's list contains x strictly. This works also for points on the hull boundary and for nearest-neighbor ties, because the original cells and sectors are closed. An old stock point itself cannot lie strictly in an empty sphere; duplicate insertion is a separate case.

The upgrade may increase radii; the bounded radius R of section 1 is not a bound on the true Voronoi-vertex circumballs.

## 3. Constructive LP selection instead of nonconvex farthest-point search

Choose a fixed set of unit directions w_i whose angular covering radius is <=alpha=pi/12. For each w_i use its closed normal-fan cone

    K_i={z: w_i·z >= w_j·z for all j}.

Every nonzero direction belongs to at least one cone, and every nonzero z in K_i is within angle alpha of w_i (its maximal dot product is at least cos(alpha) times its norm). The cones are polyhedral, with only dimension-dependent many inequalities, and their angular diameter <=2alpha. A finite rational unit directional net meeting this specification may be fixed once for each d if exact rational arithmetic is desired.

Let L be the maximum coordinate span of P over the d fixed axes (computed in O_d(N) time). It is positive for a full-dimensional nontrivial stock. For each p and each cone, solve the fixed-dimensional linear program

    maximize w_i·c subject to c∈C_p∩K_i∩[-L,L]^d.

The feasible set is nonempty and compact. Every relative query y=x-p with x∈conv(P) is in the box, and a nearest p ensures it is in C_p. If a query is in K_i, optimality gives

    ||c||>=w_i·c>=w_i·y>=cos(alpha)||y||.

The angle between nonzero c and y is at most 2alpha, so

    2c·y >= 2 cos(alpha)cos(2alpha)||y||² > ||y||²,

as 2cos(pi/12)cos(pi/6)>1. Thus the LP's center serves the same strict cover purpose as the farthest-center construction. A zero optimum center cannot occur for a nonzero covered query in that cone, so zero centers can just be omitted. No nonlinear norm maximization is needed.

## 4. Constructive active-rank decomposition in the original Voronoi cell

We may produce the actual Voronoi-vertex balls without enumerating the original cell's vertices. Given a feasible c of the ORIGINAL C_p (not the truncated or sector-constrained cell), collect its linearly independent active normals.

If their rank is d, c is already a vertex. Otherwise choose a nonzero w in their common nullspace. The set of t∈R with c+t w∈C_p is a closed interval containing a neighborhood of zero (possibly unbounded at one end). Active inequalities stay equal; every inactive inequality is strict initially; endpoints are found by one ratio scan over the original halfspace constraints. Both ends cannot be infinite since C_p is pointed.

If both endpoints are finite, express c as a convex combination of the two endpoints. If only a lower endpoint t_-<0 is finite, then w is a recession direction and c=(c+t_-w)+(-t_-w). If only an upper endpoint t_+>0 is finite, similarly c=(c+t_+w)+(-t_+w) with the latter a recession member. Every finite endpoint keeps all previously active constraints and activates at least one new normal not in their span, because that newly tight normal has nonzero scalar product with w.

Recurse at each finite endpoint. The active rank increases at each step, so there are at most d levels and at most 2^d final actual vertices; combining all steps expresses c as a convex combination of those vertices plus a recession member (the recession cone is closed under nonnegative combinations). All endpoint computations, nullspace bases and the final active defining sites can be found with a constant number (depending on d) of linear scans of the input constraints, each using fixed-dimensional arithmetic. It is not necessary to reduce the resulting constant-size vertex list further to d+1. The strict coverage proof of section 2 applies identically.

With rational coordinate bit size B, the pairwise Voronoi inequalities have O_d(B)-bit coefficients. A fixed-dimensional LP optimum vertex of the bounded cone/box cell and all original Voronoi vertices have O_d(B) bits. Fixed-depth exact ratio/linear-system operations can keep the intermediate rationals in O_d(B) bits as well, using the dimension-only rational fan. These are arithmetic representations, not a bound on a common denominator over all sites. The power tests can be exact rational comparisons.

## 5. Storage, work and insertion meaning

There are O_d(1) cones per site. Each LP has N-1 original inequalities and only dimension-dependent many extra ones. Use a fixed-dimensional linear programming algorithm (e.g. Seidel 1991, expected linear in the number of inequalities for fixed d) to obtain an optimum; the active-rank decomposition then uses only O_d(N) further real-arithmetic work. Thus the complete construction has expected O_d(N²) real-arithmetic time and produces O_d(N) total stored ball records, O_d(1) per site. One can process sites sequentially, requiring O_d(N) working/output records in addition to the original coordinates. The method need not build the full, possibly superlinear Delaunay subdivision. If an exact Voronoi neighbor constraint list is already available, the same per-site method may instead use that sufficient defining list, giving expected work linear in the total list length for fixed d; obtaining those lists is NOT part of this improved conditional cost.

Store for each true center its radius squared and d+1 affinely independent boundary-site labels. Given query x in the closed hull and ANY ONE exact nearest site p, one only tests the constant-size list of p to find a sphere with strictly negative ball power at x. With ordinary general position this directly identifies a true Delaunay simplex in conflict with an insertion. It does not need a scan of p's entire potentially large Delaunay star. With old co-spherical degeneracies it identifies the genuine Delaunay cell and a full-dimensional spherical witness, not necessarily a simplex of a particular chosen triangulation of that non-simplicial cell. If access to a particular triangulation cell is required, that triangulation's mapping must be supplied or maintained separately. Strict conflict of the selected sphere remains an exact geometric fact; other boundary conflicts and their symbolic insertion policy are separate.

If x is outside conv(P), finite conflict spheres might not exist, and a hull/infinite-cell procedure is required. If x is on the hull boundary but not already a site, the closed-hull proof still gives a strict finite seed; the convex hull itself does not expand though its boundary triangulation may need refinement. If x is a copy of an existing site the strict guarantee is intentionally excluded. If the stock has affine rank r<d, the result can be applied in its own affine span for convex-hull queries, but that does not supply a full d-dimensional simplex.

An approximate nearest result alone does not justify the site-list guarantee. An ANN candidate may nevertheless be tried first: if one of its stored true empty balls contains x strictly, that is a valid conflict seed regardless of whether the candidate is exact-nearest; failure requires a certified exact-nearest step or other fallback. This is a semantic correctness observation, not a claim of improved recall or latency. There is no dynamic constant-time maintenance assertion for the lists, and no claim that these O(N) spheres preserve or represent ALL Delaunay conflict sets.

## 6. Related work and controls

Raimund Seidel, Small-dimensional linear programming and convex hulls made easy, Discrete & Computational Geometry 6 (1991), https://doi.org/10.1007/BF02574699, supplies the standard expected fixed-dimensional LP bound. The Delaunay full-cell conflict definition and co-spherical/infinite-cell distinctions are standard, e.g. CGAL dD Triangulations manual https://doc.cgal.org/5.3.2/Triangulation/index.html. The closely related recent On Spheres with k Points Inside, SoCG 2025, https://drops.dagstuhl.de/storage/00lipics/lipics-vol332-socg2025/html/LIPIcs.SoCG.2025.43/LIPIcs.SoCG.2025.43.html, discusses coverage by simplices with prescribed circumsphere conflict counts; the present claim selects a linear subfamily of actual empty circumballs and a constant list per exact nearest site, rather than simplex coverage multiplicities. Targeted literature checking did not establish an existing exact identical statement; no exhaustive novelty priority is asserted.

Native controls use exact rational LP vertex enumeration in small 2D/3D stocks plus original-cell active-rank decomposition, verify actual boundary ranks and empty-ball powers, and check strict seed coverage on convex combinations including hull boundary examples and true nearest ties. Additional 4D decomposition controls use feasible centers without constructing the full Delaunay subdivision. The analytical LP/decomposition proof supplies the asymptotic work bound; finite enumeration is independently checking correctness, not a timing benchmark.
