# C6: Planar owner graphs and one-owner ball gluing

This extends the strict simultaneous-acute Delaunay result for bipartite degree-two owner graphs. The operation here glues entire **owner spheres**, not individual site vertices (the latter was the Möbius cycle-wedge construction).

## Theorem

Let H be a finite linear 4-uniform hypergraph of maximum label degree at most two, with simple owner interaction graph G (one owner per selected tetrahedron, edges represent shared labels). Suppose every block of G is planar or bipartite; bridges and isolated vertices are allowed. Then H has a genuine strict Delaunay tetrahedral realization in R³, and in every chosen positive aperture bound it can be realized with **all** pairs of incident selected sphere-center directions at shared (degree-two) sites below that aperture simultaneously. In particular all planar owner graphs are covered, including nonbipartite ones; mixed block trees may be both nonplanar (e.g. a K4,4 block) and nonbipartite (e.g. a K3 block).

The realization gives actual inscribed 4-polytope simplex facets via the usual stereographic map, not only disjoint straight tetrahedra. We do not assert arbitrary nonplanar nonbipartite biconnected owner graph realization.

## 1. Ball arrangement data suffice

Use the following intermediate model. A simple graph G has a (δ-acute) exposed ball arrangement if a finite family of proper closed balls in R³, one for each graph vertex, satisfies:

- each ball has a nonempty relatively open boundary patch strictly outside every other ball;
- for every graph edge ij, the two spheres meet transversally with a nonempty relatively open intersection circle arc strictly outside all other balls;
- for a fixed owner, the radical planes of its different desired pair circles are distinct;
- the angle between the two center directions at the desired pair circle is less than δ (it is constant along the pair circle).

Nonedges may also intersect on the union boundary; we simply do not use those intersections as labels.

Given this arrangement for the owner graph of H, choose each degree-two label in its corresponding exposed pair arc and each degree-one label in an exposed owner-private patch. Isolated labels can be far away. An arc of a nondegenerate circle spans its full two-dimensional radical plane, and a sphere patch spans R³. For the four labels in one owner, distinct radical planes and these affine-span facts yield a nonzero affine volume choice: save a private full-span patch for last if there is one; otherwise save one radical plane for last and choose the first point on a distinct arc off that plane. Subsequent choices avoid successive spans, and the last arc can avoid the final distinct plane. This is the same individual affine-independence argument in c6-bipartite-owner-acute-delaunay.

Use small connected analytic parameter charts for every arc/patch and the product parameter space. Each owner volume determinant is a nonzero analytic function on this connected open space, so some simultaneous choice has all nonzero. Distinct labels are distinct by independence and the owner exclusion inequalities. Then each owner ball is the actual circumsphere of its four contacts, and its exclusions against all nonowner labels are strict. Perturb rationally into general position preserving all strict conditions, including a slightly slack acute-angle bound. This supplies the desired actual tetrahedra. We will therefore work with exposed ball arrangements rather than with fixed chosen contact labels until the final step.

## 2. Planar graph arrangements with one common arbitrarily large radius

Every simple planar graph G with at least four vertices is a subgraph of a 3-connected planar graph on the same vertices: add edges in a planar supergraph until maximal planar (possibly connect components first); a maximal planar graph on at least four vertices is 3-connected. For fewer labels add dummy vertices to reach at least four. By the classical Steinitz theorem, such a graph is the graph of a convex 3-polytope. Take its distinct vertex positions C_i as ball centers, retaining dummy centers as temporary geometry if needed. Thus every desired edge ij is a true convex-hull edge of the full center stock.

For each desired edge choose an exposing vector n with n·C_i=n·C_j>n·C_l for every other center l. The pair midpoint x₀=(C_i+C_j)/2 belongs to their bisector plane, and n is perpendicular to C_i−C_j. On the ray x=x₀+t n, the distances to C_i,C_j are equal; for every l≠i,j,

||x−C_l||²−||x−C_i||² = 2x·(C_i−C_l)+||C_l||²−||C_i||²,

which is strictly positive for all sufficiently large t. Thus the ray eventually belongs to the strict common Voronoi face of i,j. Its common squared distance to the two centers is ||C_i−C_j||²/4+t²||n||², tending strictly to infinity. Choose one sufficiently large radius R for all center balls, so each desired ray reaches R at a point with those strict other exclusions. It is a nondegenerate intersection circle because R>||C_i−C_j||/2, and the exclusions hold on an open arc.

For a private patch of center i use an exposing vector for that convex-hull vertex alone. On the ray C_i+t n, all other centers are strictly farther for large t, and the distance to C_i tends to infinity. The same sufficiently large common R reaches a strict private point on each owner's sphere. For a fixed i the bisector planes with distinct C_j are distinct, since reflection of C_i across its bisector determines C_j uniquely.

Finally the pair angle for equal radii satisfies cos θ=1−||C_i−C_j||²/(2R²). Making the common radius larger preserves the availability of all above rays and makes every angle as small as desired simultaneously. If dummy owners were used, discard their balls; all old strict exclusions and exposed patches of actual owners remain valid. Thus every planar graph has exposed ball arrangements for any aperture.

## 3. One-owner gluing by sphere-preserving inversion

Suppose two graphs with exposed ball arrangements share exactly one owner vertex, and all remaining owners are distinct; the graph wedge contains only the edges of those arrangements. Fix an angle bound δ achieved by each. By positive similarities make each copy of the common owner ball the closed unit ball about 0, without changing angles or strict arc/patch conditions.

Choose a point q on that unit sphere in an exposed private patch of the second (incoming) arrangement, and a point p on the same unit sphere in an exposed private patch of the first (existing) arrangement. Rotate the incoming arrangement about 0 so q coincides with p. Choose also a different point p' in the existing private patch, to be reserved.

For ε>0 let o=(1+ε)p, a=||o||²−1>0, and invert by

T(x)=o+a (x−o)/||x−o||².

This inversion sphere is orthogonal to the unit sphere. More directly, the unit ball's transformed center is o+a(−o)/a=0 and radius squared a²/a²=1, so that common ball stays exactly itself. The pole lies strictly outside it. Because p was chosen private in the incoming arrangement, for sufficiently small ε the pole is also strictly outside every other incoming ball.

For any incoming nonroot ball B(C,R), write A=||C−o||²−R²>0. Its image is the ball with center o+a(C−o)/A and radius squared a²R²/A². In particular as ε→0, A tends to a strictly positive number (p was strictly outside), a→0, and this transformed center tends to p while its radius tends to zero. Thus **every nonroot incoming closed ball** lies in an arbitrarily small neighborhood of p for sufficiently small ε. This neighborhood can be chosen disjoint from every existing nonroot closed ball, because p was strictly outside them all, and disjoint from the reserved p' with an open neighborhood about it.

Under this inversion all incoming sphere power signs are preserved:
||T(x)−C'||²−R'² = a² (||x−C||²−R²)/(A||x−o||²).
Exposed circle arcs and private patches therefore remain exposed in the transformed incoming arrangement. Each new nonroot ball is disjoint from all existing nonroot balls, so all desired arcs of the incoming arrangement stay strict against the existing balls; conversely all existing arcs involving a nonroot ball stay strict against new balls. All existing nonroot private patches are untouched. A private root patch survives around p', which is outside every old and every new nonroot ball.

The distinct-circle-plane condition also persists. Within an inverted arrangement, distinct circles on one owner sphere remain distinct under the injective sphere map (the pole is off all the selected spheres); they are still circles, and two distinct circles on one sphere cannot have the same affine plane. Between old and new root pair circles, each entire new circle is inside a transformed nonroot ball in the tiny p-neighborhood, whereas every old nonroot ball misses that neighborhood. Thus such a new circle is distinct from every old root-pair circle (not just its chosen exposed arc), and their radical planes are distinct. Other owners inherit their pair-plane condition from their one original arrangement.

For an original contact point x of a transformed sphere, set z=x−o and c=C−x. The center direction transforms by the exact identity

A (C'−T(x)) = a [c−2(c·z)z/||z||²].

This is a common orthogonal reflection at x, multiplied by a positive factor for each owner sphere. Thus relative angles between any two incident sphere-center directions at a contact are preserved. The preliminary similarities also preserved them. Hence the glued arrangement retains the chosen acute-angle bound for every desired edge.

This proves the exposed-ball arrangement class, including its acute version, is closed under arbitrary one-owner wedges. No fixed shared-root contact simplex has to be preserved during this intermediate construction: the four target labels in that owner are selected **after** the finite ball arrangement is assembled, by §1. This distinction is why the argument glues an owner sphere, not an already fixed four-point simplex.

## 4. Combine blocks

A connected simple graph decomposes into a tree of its biconnected blocks (including bridges) and articulation vertices, with different blocks sharing at most one owner vertex. If all blocks are planar or bipartite, assign a δ-acute exposed ball arrangement to each planar block by §2, and to each bipartite block by c6-bipartite-owner-acute-delaunay. Glue successively along their common articulation owner using §3. Bridges and isolated owners have trivial planar arrangements. Move disconnected components far apart by translations (finite ball unions), preserving all their internal exposed conditions and angles. Apply §1 to choose all site labels globally.

Thus any degree-two linear tetrahedral hypergraph whose owner graph satisfies the block condition has the announced genuine strict geometric realization and simultaneous acute-angle property. This includes nonplanar/nonbipartite graphs with mixed blocks, and differs from the earlier loose-cycle block tree at the site-incidence level because different owner-graph blocks may share an entire tetrahedron owner.

The open case of a nonplanar nonbipartite irreducible owner block is not resolved by this theorem. No implication about arbitrary high-degree label hypergraphs is asserted.
