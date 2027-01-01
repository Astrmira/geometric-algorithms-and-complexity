# Acute-root conjecture: exact mixed convex-hull / Delaunay reformulation

This is a proved reduction useful for testing the unproved acute-root re-realization conjecture in conjecture.md. It is not itself a proof of that conjecture or a falsifier.

## Forward transformation

Take a genuine strict Delaunay tetrahedral realization in R³ and translate the distinguished site p to 0. Invert every other site x to y=x/||x||². Retain the origin as a distinguished parameter point, not itself a site of the inverted stock.

For a selected tetrahedron through p with sphere center c (radius ||c||), the strict empty-sphere power is ||x||²−2c·x. Dividing by ||x||²>0 gives the affine support

1−2c·y ≥ 0,

with equality exactly at the three other contacts and strict positivity at every other inverted site. These three contact vectors are linearly independent, since the original tetrahedron {0,x₁,x₂,x₃} is affine-independent and inversion only multiplies each nonzero vector by a positive scalar. In particular their triangle is a proper actual exposed two-dimensional hull face, a triangular facet when the inverted stock's hull is full-dimensional. Its outward normal is c, and its plane has positive offset 1/2, so the distinguished origin lies strictly on the inward side.

Any other selected sphere, with center C and radius R, strictly excludes p=0 by hypothesis. Thus A=||C||²−R²>0. Inversion maps it to the sphere with center C/A and radius squared R²/A², preserving all strict and equality powers by the inversion identity of the previous packet. Its four contacts remain affinely independent, and this transformed sphere also strictly excludes the origin: its power there is (||C||²−R²)/A²=1/A>0.

Consequently the rooted realization becomes a **mixed geometric system** on the nonroot labels:
- each root hyperedge minus p is an actual strict exposed triangle of the inverted convex hull;
- every nonroot selected tetrahedron is an actual strict Delaunay tetrahedron of the same inverted point stock;
- the origin is not a site, is strictly on the inward side of each selected root triangle's supporting plane, and is strictly outside all selected nonroot circumballs.

Linearity of the original hypergraph ensures that the root triples are pairwise label-disjoint, and every nonroot selected tetrahedron uses at most one label from each such triple. The angular spread of root sphere center vectors is exactly the angular spread of outward normals of these selected root triangles, not a proxy.

## Reverse transformation (including the origin condition)

Suppose a distinct nonroot point stock y_i in R³ has the indicated mixed system. The distinguished parameter point may be any o, provided o is not a site, lies strictly in the inward open halfspace of every given root-triangle supporting plane, and is strictly outside every selected nonroot circumball. Translate o to 0. Write each root plane as n·y=b with b>0 and all other sites strictly below, and its three contacts affinely independent. Invert all y to x=y/||y||² and adjoin p=0.

The root plane becomes the sphere through p with center n/(2b) and radius ||n||/(2b), because its power at x is

||x||²−(n·x)/b = (1−n·y/b)/||y||².

Thus it has exactly its three intended other contacts and excludes all other sites strictly. Those three contact vectors y are linearly independent: a linear relation would have coefficients summing to zero by dotting with n and using b≠0, thus would be a forbidden affine dependence. Their inverted vectors x remain linearly independent. This gives a nondegenerate root tetrahedron.

For nonroot spheres, the pole is strictly outside each by the explicit origin condition; the inversion identities guarantee their strict empty-sphere property against all transformed nonroot sites. They strictly exclude the new root as well, by the same 1/A power identity, with A their original positive power at 0. Their tetrahedra remain affine-independent. Hence this constructs precisely the desired rooted strict Delaunay realization of all selected edges. Any generic perturbation can be made small enough to retain all finitely many strict signs and any strict angular-cone inclusion already attained.

In particular a formal mixed construction without this distinguished origin condition is not automatically invertible. When the outward normals of all selected root triangles already lie in a common open hemisphere, however, a valid origin always exists: choose a point very far in a direction strictly opposite all those normals, making it strictly inward of every selected supporting plane, and far enough outside every finitely many bounded nonroot balls and off all sites. Thus for the **acute** version of the reverse construction the origin condition can be enforced by a translation choice, but for general mixed normal configurations it must be checked.

## Falsifier formulation

The acute-root re-realization conjecture would assert that any realizable such mixed incidence pattern has new realizations in which its selected label-disjoint triangular hull facets have their normals in arbitrarily narrow common angular cones, while preserving all nonroot strict empty tetrahedra (and with a valid origin choice as above). Convex-hull facet normals alone cannot give an obstruction from disjoint triangle counts: arbitrarily many disjoint triangular facets can be placed on a convex cap. The potential obstruction must therefore be the nonlocal coupling to the nonroot Delaunay tetrahedra.

A counterexample would be a verified strict realizable mixed pattern, together with a theorem that in **every** mixed realization with the valid origin condition there are two of the selected triangle normals separated by a fixed positive angle (or that these selected normals cannot even lie in any common open hemisphere). Such a bound would immediately refute acute-root re-realization. Showing some particular realization or small neighborhood has wide normal angles is not sufficient. Conversely, an ability to compress the selected hull normals by an arbitrary affine deformation of the inverted stock does not settle the problem unless all its selected nonroot strict Delaunay tetrahedra also remain empty-sphere tetrahedra: general affine maps are not sphere-preserving.

This equivalence isolates where a new mathematical mechanism or counterexample is needed, rather than asserting that the currently proven one-site wedge geometry already settles arbitrary realizable rooted hypergraphs.
