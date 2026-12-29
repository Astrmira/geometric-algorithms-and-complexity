# Interior collision clusters in bounded-metric empty-ellipse covers are triangular at their first noncollinear scale

This is an analytic degeneration theorem independent of the seven-site orientation atlas or the numerical ratio 2.14. Suppose a sequence of finite labeled planar configurations has every pair joined by an empty ellipse in at least one of a family of metrics Q with uniform eigenvalue bounds

    0 < l I <= Q <= L I.

For the original two-metric ratio problem this follows by the common normalization Q1=I, Q2=diag(g,g^-1) and bounded g. Let a collision cluster of sites satisfy

    p_i(t) = c_t + epsilon_t u_i + o(epsilon_t),
    epsilon_t>0, epsilon_t -> 0, c_t -> c.

All other sites converge to centers distinct from c; those external centers may coincide with each other. Assume the convex hull of the distinct leading locations u_i has nonempty planar interior.

**General:** every distinct leading location lies on the boundary of that convex hull.

**Interior center:** if c lies strictly inside the convex hull of the other limiting centers, then every distinct u_i must be a vertex, and their convex hull is exactly a triangle. In particular an interior collision cluster cannot have a leading strictly convex quadrilateral or any leading polygon with more than three vertices, no matter how many external sites exist. The actual cluster can have more than three labels only if some share a leading location (nested scales). Collinear leading configurations are not covered by the triangular conclusion.

## 1. Necessary directional visibility from every external site

For an internal label i and an external label r with limiting displacement d=r_limit-c !=0, choose any empty ellipse in an allowed metric through p_i and r. If its center is z, let n=2Q(p_i−z) be the outward quadratic gradient at p_i. For every site q, the quadratic height expansion gives

    n dot (r−p_i) = −(r−p_i)^T Q(r−p_i),
    n dot (q−p_i) + (q−p_i)^T Q(q−p_i) >= 0.

Uniform positive definiteness implies ||n||>=l||r−p_i||, bounded away from zero. Choose a subsequential limit of the inward unit vector nu=−n/||n||. For all other cluster labels j, divide the second inequality by epsilon_t||n|| and pass to the limit:

    nu dot (u_j−u_i) <= 0.

Thus nu is a unit support *outward* normal for the leading cluster hull at u_i. The first equality gives nu dot d>=0. This condition holds for every label i and every external direction d, allowing different normals and different ellipse metrics. In particular no leading location can be strictly interior to a full-dimensional leading hull, since it possesses no nonzero support normal.

When c is strictly inside the convex hull of the external limiting centers, some kappa>0 has the property that for every unit direction w at least one external center s satisfies w dot (s−c)<=−kappa. This follows, for example, by including a positive-radius disk about c in their convex hull and minimizing the linear functional. It remains valid with kappa/2 for the actual external displacement s(t)−p_i(t) and all sufficiently small t. Taking w=n/||n|| in the empty-site inequality yields

    ||n|| kappa/2 <= L ||s(t)−p_i(t)||²,

so all these gradients are uniformly bounded above, even if the empty ellipses or owners vary. Consequently the previous external-direction requirement strengthens to

    nu dot d > 0.

Indeed the numerator (r−p_i)^TQ(r−p_i) is uniformly bounded below by a positive constant and the gradient norm is bounded above.

If a leading location is a nonvertex boundary point, it lies inside a straight boundary edge and has exactly one outward unit normal. Since the external limiting centers surround c, some external direction has negative dot product with that normal, contradiction. Thus all distinct leading points in this interior-center case are vertices.

## 2. Each external direction sees every polygon vertex

Let the full-dimensional leading hull have k vertices with distinct consecutive unit outward edge normals e_0,...,e_(k−1) ordered cyclically. At each vertex its outward normal cone is the nonnegative span of its two incident edge normals. The strict visibility property above says that for each external d, at least one incident edge normal at every vertex has strictly positive dot product with d. So two consecutive edge normals cannot both have nonpositive dot products.

The normals with nonpositive dot product with a fixed nonzero d lie in one closed semicircle. As the normals are cyclically ordered, if two or more of them lie in that semicircle, some consecutive pair does. Therefore at most one edge normal has nonpositive dot product with d. At least one is strictly negative, since the edge-length-weighted sum of the outward normals is zero and their directions span the plane. Thus **exactly one edge is strictly back-facing, every other edge is strictly front-facing, and no edge has zero dot product**.

Since the external centers surround c, for every edge normal e_i some external direction d has e_i dot d<0. For that d, every other edge normal lies in the complementary *open* semicircle e_j dot d>0. Removing e_i from the cyclic list must therefore create a gap strictly larger than pi. In the original list all gaps alpha_i between consecutive outward normals are strictly between 0 and pi (true vertices of a convex polygon). The only gap that can become greater than pi after removing e_i is the merged gap alpha_(i−1)+alpha_i. We conclude

    alpha_(i−1)+alpha_i > pi   for every i.

Summing these k strict inequalities gives 4 pi > k pi, so k<4. Full dimension requires k>=3, hence k=3.

## 3. Sharp local directional controls and qualifications

This is a necessary local theorem, not a claim that every triangular cluster can occur in a valid global configuration. The three possible direction sectors for a CCW reference triangle (0,0),(1,0),(0,1) are particularly simple. Inward cluster position is irrelevant to their formulas; only edge directions matter. With outward edge normals (1,1),(-1,0),(0,-1) opposite the respective vertices,

    S0 = {(x,y): x<0, y<0},
    S1 = {(x,y): x>0, y<0, x+y>0},
    S2 = {(x,y): x<0, y>0, x+y>0}.

A direction in S_i has exactly edge i strictly back-facing. All three sectors must contain external directions because the external limiting centers surround c. The three integer directions (-1,-1),(2,-1),(-1,2) are in the respective sectors and add to zero, demonstrating that the directional necessary condition for triangles is nonvacuous. One can transfer to this reference triangle by a fixed invertible affine transformation; the support-direction inequalities use the corresponding inverse-transpose normal transformation and preserve all sign conclusions. Uniform bounded ellipticity remains uniform under a fixed nonsingular linear map.

If the leading hull is a segment rather than a polygon, every nonendpoint leading location can have only the two opposite perpendicular unit support normals. In the interior-center case the strict visibility condition rules out any external direction *parallel to that segment*, if such a nonendpoint location exists. This separate necessary observation does not exclude arbitrary collinear nested clusters.

In the original seven-point problem an interior leading quadrilateral cluster is excluded directly, and an interior cluster of three noncollinear leading locations has the three strict external direction sectors above. The companion `c4-seven-interior-triangle-odd-cycle.md` uses the two-owner crossing graph to eliminate that triangular case whenever at least four external physical sites exist. Boundary clusters and leading collinear clusters remain open collision strata.
