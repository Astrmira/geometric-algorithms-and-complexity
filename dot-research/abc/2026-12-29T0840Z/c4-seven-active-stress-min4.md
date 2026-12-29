# A nondegenerate minimizer needs a stress supported on at least four active crossing rows

This strengthens the necessary stress-core condition from `c4-seven-active-stress-core.md` for the two-metric exact-pair problem. It is an ordinary local geometric obstruction and not a new numerical global bound.

Assume a distinct-point, no-collinear-triple limiting local minimizer with g>1. Full strict feasibility in nearby same-order configurations yields fixed crossing owner choices and active signed lifted determinant constraints. As above, any local minimizer supplies a nonzero nonnegative stress on active rows with equilibrium at every site. We prove that its support cannot have one, two, or three rows.

## 1. Two elementary conic facts

A Q-circumellipse at an active determinant has nonzero radius, and its radial gradient at each incident site is nonzero. If two active rows are the only support rows incident to a given site, equilibrium requires the two signed radial vectors to be antiparallel. In particular their corresponding conics are tangent there (their normals parallel), irrespective of which signs the cofactor multipliers carry.

If two distinct empty circumellipses in the **same** metric share at least two sites, their normals cannot be parallel at either shared site: an affine metric normalization gives two different circles meeting at two points, which cannot be tangent. If two conics of the two **different** metric shapes go through four distinct sites, they cannot be tangent at any of them. For the latter claim affinely normalize one ellipse to a unit circle and restrict the other quadratic conic polynomial to it. This is a real trigonometric polynomial of degree at most two, nonzero since the two ellipses are different. Multiplication by z² after z=e^(it) gives a complex polynomial of degree at most four, so the four distinct circle intersections exhaust its roots counting multiplicity. A tangent intersection would give a zero of the angular derivative as well and thus multiplicity at least two, impossible. Distinct metric shapes at g>1 cannot define identical ellipses through positive-radius circles.

## 2. One active empty face cannot carry a positive obstruction

Suppose all support rows involve sites on the same empty circumellipse of the same metric. All these sites are in strictly convex position. The desired chords of that one metric form a noncrossing set, because strict realizations nearby have those same owner choices and their order/crossings persist at this nondegenerate limit. Extend the chosen chords to a triangulation of the convex polygon.

There is an explicit convex lifting strictly realizing every desired chord comparison. For each internal triangulation diagonal e, let L_e(p) be a nonzero affine line equation vanishing on its supporting line; use the convex piecewise-linear function

    H(p) = sum_{e internal} max(0,L_e(p)).

Inside the polygon the line of an internal diagonal intersects it exactly along that chord (strict convexity of vertices and no collinear triples). Therefore H is affine on every triangle, with a positive bend along every internal diagonal. Along a triangulation chord, H is affine; along an opposite chord crossing it, the interpolated endpoint heights are strictly above H at that crossing, because its positive hinge term bends strictly there and every other hinge is convex. These height assignments strictly satisfy the desired signed circuit inequalities on the active face. For each site i choose a radial physical infinitesimal displacement v_i so that its first-order height relative to the active affine ellipse plane equals H(p_i), namely choose (2Qp_i−alpha)·v_i=H(p_i), possible since the vector is nonzero. The determinant derivative formula then gives all selected active row derivatives strictly positive.

A nonzero nonnegative equilibrium stress on these same rows would annihilate every one of these displacement vectors in aggregate, contradicting positivity. Thus no such stress can be supported entirely on one metric's one empty lower face. This argument does not require a theorem about regular triangulations; the hinge lifting constructs the needed local strictification directly.

## 3. Classify support hypergraphs of size at most three

Each supported row has four distinct sites; every site in the support must have degree at least two.

* **One row** is impossible by private sites.
* **Two rows:** they must have the same quartet, and a convex quartet has only one proper crossing. There is at most one signed active row per metric for that crossing, so two distinct rows on the quartet must involve the two different metrics. Every site has degree two. Their distinct ellipses share four sites and cannot be tangent at any, contradiction.
* **Three rows:** denote the sets by A,B,C (each size four). Let x count their common triple intersection, and let y_AB,y_AC,y_BC count the sites of support degree two belonging to the respective pairs. No site has degree one, so the three size equations force y_AB=y_AC=y_BC=y=(4−x)/2. Hence x is 0,2,or4. The x=4 case has all three rows on one quartet, impossible because at most two distinct active metric rows exist for one quartet.

For x=0 or x=2, every pair shares at least two sites and has at least one shared site of support degree two. By the pigeonhole principle two of the rows belong to the same metric. At their shared degree-two site, their normals must be parallel. Since their circumellipses share at least two sites, section 1 forces them to be the same ellipse. The third row's sites all belong to the union of these two (there are no private sites), so its four sites lie on that same ellipse as well.

If the third row uses the other metric, its ellipse is distinct and shares four sites with the same-metric ellipse. At one of its degree-two sites its normal would have to be parallel to that ellipse, impossible by section 1. If it uses the same metric, three noncollinear points determine the circumellipse, so all three rows lie on one common empty face. Section 2 forbids a nonzero nonnegative equilibrium there.

This exhausts support cardinalities below four and proves the theorem. A distinct-location general-position global minimizer, if any, needs at least four active crossing rows that support a nonnegative equilibrium across more complicated metric/face incidences. In particular a search that finds only one, two, or three active constraints cannot have reached an actual nondegenerate minimum, even if numerical optimization stalls.

This obstruction neither rules out larger support cores nor treats collisions directly. The separate source-double-collision ordinary neighborhood theorem remains valid; other degeneration strata and larger active stress supports are precisely the remaining geometric issues.
