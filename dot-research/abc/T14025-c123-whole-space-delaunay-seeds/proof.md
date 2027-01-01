# 278. Full-space finite/infinite Delaunay seed dictionary with exact shrunk-ball containment

Packets 274 and 277 used a bounded cone LP and a convex-hull restriction for replacement by real Delaunay circumballs. The recession directions can instead be retained and decomposed into TRUE hull-facet halfspaces. This yields a whole-space theorem: O_d(N) actual finite/infinite Delaunay conflict seeds, O_d(1) per known exact nearest site, for every query x∈R^d not already a stock point, including exterior queries. More generally at any fixed shrink eta<1 one can cover the entire shrunk empty query ball (not just its hull-clipped trace) by a constant-size union of true finite/infinite cell regions from a dictionary of O_d((1-eta)^(-(d-1))N) entries. This is a geometric seed/containment result and does not certify or enumerate the full insertion cavity, resolve ANN nearest search, or report production performance.

## 1. Infinite-cell geometry and actual recession ray decomposition

Let P⊂R^d be a finite affinely full-dimensional stock of N distinct sites. As in 274 use p-relative ordinary Voronoi cell and recession cone

    C_p={c: 2(q-p)·c <= ||q-p||² for all q∈P without p},
    T_p={r: (q-p)·r <= 0 for all q∈P}.

The cone T_p is the outward normal cone of conv(P) at p, including the zero cone for interior sites. Each nonzero r∈T_p defines an empty open halfspace {x:r·(x-p)>0}. We need not keep such arbitrary support halfspaces; we can replace them by a constant number of actual hull-facet halfspaces.

Choose any point u in the interior of conv(P), for example the centroid of any d+1 affinely independent old sites. Set h=p-u. For any nonzero r∈T_p we have h·r>0. Indeed u is interior, so no nonconstant supporting functional of the full-dimensional hull can be maximal at u. Equivalently if using the full stock mean, at least one (q-p)·r<0 (since their span is R^d) and none positive. The fixed simplex centroid alternative uses only d+1 rational points, avoiding a potentially huge denominator if input bits matter.

Thus if T_p is nonzero, the slice

    J_p={v∈T_p: h·v=1}

is a compact convex polytope, possibly lower dimensional. Compactness follows because h·v is strictly positive on the compact intersection T_p with the unit sphere; hence normalization bounds the norm. Given r≠0 in T_p, normalize to r/(h·r)∈J_p, decompose as a convex combination of its actual vertices, and rescale. Carathéodory on the dimension <=d-1 slice requires at most d such ray representatives. Alternatively use the deterministic active-rank procedure of 274 with equality included, producing at most 2^{d-1} representatives in O_d(N) scan work (d fixed), as follows.

At the current point of J_p take all independent active normals, INCLUDING h for the equality. If their rank is d it is a vertex. Otherwise choose a nonzero null direction w. Both endpoints of the feasible line interval are finite (slice compact), and at each finite endpoint a previously inactive inequality with nonzero scalar product with w becomes tight, increasing active rank. Replace by the convex blend of endpoints and recurse. The equality ensures initial rank>=1, so depth<=d-1. This works even if the slice is lower-dimensional, because those constraints that hold with equality on the whole slice are active and included, and if the active span is not full the exact line interval around the current point remains nontrivial.

At any actual vertex v of the slice, there are d-1 linearly independent active original normals q_i-p perpendicular to v: together with h they must span, and the original active normals alone have rank at most d-1 since v≠0. Thus the old supporting hyperplane v·(x-p)=0 contains p and d-1 affinely independent differences from old sites. Its exposed face in conv(P) has dimension exactly d-1, so it is a TRUE hull facet even if it is not simplicial or p is not an extreme vertex. The open halfspace v·(x-p)>0 is its true outward empty region.

When r is expressed as a nonnegative linear combination of these ray representatives, positivity r·(x-p)>0 implies that at least one representative has positive dot product. Thus O_d(1) actual hull-facet open halfspaces cover the arbitrary recession halfspace exactly as a union containment. We do not assume the halfspaces all have identical boundaries. This replaces recession directions of 274/277 by genuine finite hull faces' infinite-cell regions.

## 2. Unbounded cone optimization (no arbitrary query box)

Fix 0<=eta<1, delta=1-eta and alpha=delta/4. If eta=0 interpret the query target as the single center point; for positive eta use its true relative-radius ball. Choose a dimension-dependent angular alpha-net of unit directions w_i, with

    A=O_d(delta^(-(d-1)))

directions. Define closed polyhedral cones K_i={c:w_i·c>=w_j·c all j}. Every nonzero vector in K_i makes angle <=alpha with w_i; two nonzero vectors in the same cone make angle <=2alpha. These formulas apply equally to arbitrary directions near the boundary of the cones.

For each old p and cone i consider the untruncated linear program

    maximize w_i·c over c∈C_p∩K_i.

It is nonempty (zero feasible), and its feasible set is closed. Since w_i·c>=cos(alpha)||c|| for every c in K_i, this LP is bounded exactly when its feasible set is bounded. In that case it attains a finite maximum; choose a finite optimum a. If unbounded, there exists a nonzero recession direction r∈T_p∩K_i (standard polyhedral recession criterion, or a limit of feasible c/||c|| with unbounded norm). Its dot product with w_i is positive. Computationally one may first solve the bounded feasibility system

    r∈T_p∩K_i,     w_i·r=1,

whose feasible points have ||r||<=1/cos(alpha). Nonemptiness is equivalent to the unbounded case. If empty, solve the ordinary bounded LP without artificial truncation. A rational fixed angular net can be chosen once per d,eta if rational output is desired; exact fixed-dimensional LP handles both cases.

Let x∈R^d without P be arbitrary, take any one exact nearest site p, set y=x-p, D=||y||>0. Then y∈C_p and belongs to some K_i. The target is x itself for eta=0 and B(x,eta D) for eta>0. No convex-hull membership condition is used.

## 3. Bounded cone: whole shrunk ball covered by one empty ball then actual finite/infinite regions

At an optimum a in the bounded case, optimality gives ||a||>=w_i·a>=w_i·y>=cos(alpha) D and the mutual angle <=2alpha. The proof of 277 applies without change: writing R=||a|| and t=R/D,

    2t(cos(2alpha)-eta) >= 2delta-5delta²/16 > 1-eta².

Also R>eta D. Squaring shows ||a-y||+eta D<R. Thus y itself and the entire positive-radius shrunk ball around y are contained strictly in the true empty ball B(p+a,R). No bound on the ratio R/D or on absolute query position is required.

Use the constructive active-rank decomposition in the ORIGINAL Voronoi cell C_p from 274 to write a=sum lambda_j b_j+r, lambda_j>=0, sum lambda_j=1, b_j at most 2^d actual Voronoi vertices and r∈T_p. For any point z (now relative to p) in the representative ball,

    2 a·z > ||z||².

If r·z<=0, at least one b_j satisfies 2b_j·z>||z||² and so its actual Delaunay circumball B(p+b_j,||b_j||) contains this point. If r·z>0, use the recession halfspace, then the actual hull-facet halfspace decomposition of section 1. In either case one of the selected TRUE finite or infinite-cell regions contains the point strictly. Crucially the list of selected vertices/rays depends on p,i,a, not on z; it covers the ENTIRE representative ball by a union of at most 2^d+2^{d-1} actual geometrical regions, without clipping to the hull. In general these balls and halfspaces can be much larger than the query ball and contain additional non-stock points. The guarantee is a union cover, not equality of traces.

For every true b_j, the active normals at that Voronoi vertex give p plus d affinely independent old sites on its empty boundary sphere (274). In degenerate cases this is a full-dimensional Delaunay cell sphere, not necessarily the unique simplex of a chosen triangulation.

## 4. Unbounded cone: whole shrunk ball covered by true infinite-cell regions

Let r≠0 be the selected recession direction in the cone. Since y is also in K_i,

    r·y >= ||r|| D cos(2alpha) > eta ||r|| D,

the strict inequality from cos(2alpha)>=1-2alpha²>eta for alpha=(1-eta)/4. Thus the arbitrary empty support halfspace r·(x-p)>0 contains the entire closed shrunk ball B(x,eta D), or the center for eta=0. Applying section 1 decomposes r into actual hull-facet normals whose true outward open halfspaces cover that arbitrary halfspace by a union. The same fixed constant-size subfamily works over the full target.

This case allows finite plus infinite regions near the hull without adding any synthetic far-away finite sphere or pretending that unbounded cells have a large finite circumradius.

## 5. Whole-space consequences and build bound

Collect the true Voronoi-vertex empty balls and true outward hull-facet halfspaces for each p and cone, at most a dimension-only constant times A per p, O_d(A N) total. Every element is a genuine region empty of all old sites and has p on its boundary. Given x distinct from the stock and ANY exact nearest p, the appropriate cone list covers the entire shrunk ball, and in particular at least one selected region contains x strictly. One need not know whether x is interior, exterior or hull boundary to use these lists.

With eta=0, A is a dimension-only constant: this is a linear total dictionary of actual finite/infinite Delaunay seed regions with a constant list per exact nearest site everywhere in R^d. If x belongs to conv(P), none of the open hull-facet halfspaces contain it, so the strict seed is necessarily a true finite Delaunay sphere (consistent with 274). If x is exterior, a finite sphere may or may not contain it; a chosen infinite-cell seed is a true visible hull-facet region. Finding any strict seed does not certify whether x is exterior, since a finite seed outside the hull is possible too. A full insertion cavity/hull update remains a separate algorithm.

For ordinary general-position full-dimensional stocks, the actual hull facets are simplicial and correspond to infinite cells of the usual extended Delaunay triangulation: their outward open halfspaces are the strict exterior conflict regions. The actual finite Voronoi-vertex spheres identify ordinary finite Delaunay simplices. In a degenerate stock, the regions refer to genuine non-simplicial Delaunay cells or hull facets; an actual implementation's association to a particular triangulation simplex may require additional stored mapping/symbolic rules. The strict seed assertion holds in the unperturbed physical geometry irrespective of such triangulation choices.

A true nearest tie creates no difficulty because closed cells and cones were used throughout. If an ANN candidate's list is tried before exact nearest certification, any strict hit is still a valid geometric seed, but no hit is not a negative certificate and does not imply absence of any conflict. The guarantee of finding a hit uses an actual nearest site.

For construction, each cone's recession feasibility/fixed-dimensional support LP has N-1 original inequalities plus O(A) fan inequalities. Standard fixed-dimensional LP provides expected O_d(N+A) work for each, followed by O_d(N) active-rank scans at the relevant finite centered vertex decomposition and compact recession slice decomposition. Thus expected O_d(N A (N+A)) real-arithmetic work under the explicit fan construction, and O_d(N A) stored output regions. With fixed eta (including eta=0), these are O_d(N²) build and O_d(N) storage, before any nearest oracle or full Delaunay triangulation cost. If sufficient actual Voronoi constraint lists are already available, the analogous per-site input-length bound applies. For rational coordinates and fixed rational fan all active-rank vertices and ray representatives solve fixed-dimensional systems, with O_d(B) coefficients for B-bit input; take a fixed independent simplex centroid for h so its bit size also stays O_d(B). These are exact representation bounds, not production timing measurements.

## 6. Relation to 274/277 and prior work

Packet 274 supplies the original-cell active-rank decomposition and the convex-hull finite seed result. Packet 277 supplies the precise relative-clearance angular inequality and the same-site finite-ball lower (that lower was defined for actual balls, not arbitrary infinite regions). The additions here are unbounded-cone optimization, true hull-facet recession-ray decomposition, and the actual whole-space finite/infinite region cover without hull clipping.

For standard infinite-cell conflict geometry see CGAL dD triangulations manual, https://doc.cgal.org/5.3.2/Triangulation/index.html; its finite/infinite distinction is consistent with the actual outward halfspace regions used here. We make no claim that a specific data-structure implementation has already implemented this sparse seed dictionary.

Native controls check exact rational unbounded-cone feasibility vs bounded LP solutions, actual full-dimensional Voronoi vertex balls, true hull-facet normals from the slice decomposition, and strict finite/infinite coverage for both interior and exterior queries including nearest ties. Finite shrunk-neighborhood tests use rational points and squared-power predicates. They are not a benchmark or an exhaustive cavity computation.
