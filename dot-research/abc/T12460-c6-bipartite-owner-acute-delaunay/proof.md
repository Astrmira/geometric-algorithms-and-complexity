# C6: Bipartite owner graphs have strict Delaunay tetrahedra, simultaneously acute at shared sites

## Theorem

Let H be a finite linear 4-uniform hypergraph of maximum label degree at most two. Make its owner interaction graph G: one vertex for each hyperedge of H, with an edge between two owners exactly when they share a label. Linearity means this graph is simple. If G is bipartite, then H admits a strict empty-sphere tetrahedral realization in R³, with every specified tetrahedron affine-independent. For any fixed aperture δ>0, the realization can be chosen so that at **every** degree-two shared site, its two incident selected sphere-center directions have angle less than δ, simultaneously. It follows that H also occurs as a selected simplex facet family of an inscribed simplicial 4-polytope, with the usual auxiliary vertices in small degenerate sizes. The result is strictly stronger than a proper straight tetrahedral embedding and an ordinary non-inscribed 4-polytope realization on this subclass.

This handles arbitrary bipartite owner adjacency, not merely an incidence forest; it gives degree-two acute-root re-realization when the owner graph is bipartite, for any choice of root. We do not extend it to nonbipartite owner graphs.

## 1. Balls with all red-blue pairs exposed, and acute directions

Let the two owner classes have sizes r,b. A missing class presents only private labels and can be handled by using just the construction for the other class; assume both nonempty for the pair argument.

Give red owner i the sphere of radius one centered at A_i=a_i e_x, where the a_i are positive, distinct and extremely small. Give blue owner j the sphere of radius ρ centered at D_j=κ v_j, where v_j are distinct unit vectors lying on the yz-plane circle, 0<ρ<1/4, and κ=1−ρ+ε with 0<ε<ρ/2. Choose the finitely many v_j in a small arc near +e_z, and then choose ρ so small that the blue closed balls are pairwise disjoint even for all sufficiently small ε>0: their center separations are κ||v_j−v_l|| and κ>3/4, so a sufficiently small common ρ works. When there is a single blue owner there is no pairwise disjointness condition.

Consider a specific red-blue pair (i,j). Restrict to the plane x=a_i. The red sphere section is the unit circle in the yz-plane. The blue sphere section is a circle centered at κ v_j in that plane with radius ρ_i=sqrt(ρ²−a_i²). For sufficiently small a_i>0, we have ρ_i>ρ−ε/2 and hence

1−ρ_i < 1−ρ+ε = κ < 1+ρ_i.

Thus the circles intersect transversally in two points. Each of these is a point on exactly the two designated spheres and strictly outside every other sphere. For another red ball i', the squared distance at this point increases by (a_i−a_i')²>0 compared to radius squared one, because its x-coordinate is a_i. Every other blue ball is disjoint from the designated blue closed ball. The strict exclusions persist in a nonempty relatively open arc on the actual red-blue sphere intersection circle. This is a genuine circle of positive radius since the two 3D spheres intersect transversally (the section already meets transversally).

The angle θ between the center directions at **any** point of the red-blue intersection circle satisfies exactly

cos θ = (1+ρ²−||A_i−D_j||²)/(2ρ)
      = (1+ρ²−(a_i²+κ²))/(2ρ).

As ε→0 and all a_i→0, this tends to 1. After selecting ρ and the blue directions, take ε sufficiently small and the finitely many distinct a_i still smaller so both the transversal-section conditions above and θ<δ hold for all pairs simultaneously. Thus this geometric arrangement permits every red-blue pair as an exposed shared label and makes every shared site acute simultaneously.

## 2. Private label domains, distinct radical planes

Each red sphere i also has a relatively open patch exposed to no other ball. At the point A_i−e_z, all other red spheres strictly exclude it (distinct x-coordinate shifts, as above), and every blue ball excludes it since the v_j were chosen in a small arc near +e_z with small ρ. Its strict exclusions persist on an open spherical patch.

Each blue sphere j has its own exposed patch near the outer radial point (κ+ρ)v_j=(1+ε)v_j. The squared distance from any red center a_i e_x is (1+ε)²+a_i²>1, and all other blue balls are disjoint. Again this is a relatively open spherical patch with strict nonowner exclusions.

For a fixed owner sphere, the radical planes of its intersection circles with distinct opposite-class spheres are all distinct. For a fixed red i, their normal vectors are D_j−A_i=−a_i e_x+κ v_j. Since a_i>0 and the v_j are distinct, no two of these vectors are proportional: comparison of the nonzero x-coordinate forces the proportionality constant to be one. For a fixed blue j, the radical normal vectors A_i−D_j=a_i e_x−κ v_j have common nonzero yz-component and differing x-coordinates, again nonproportional. Consequently two distinct shared-label domains of one owner cannot have the same affine plane.

Every relatively open arc of a nondegenerate circle has affine span its radical plane of dimension two; every open patch of a sphere has affine span R³. These statements are about affine spans and do not incorrectly treat the arcs as relatively open planar sets.

## 3. Choose target labels so all designated spheres are true tetrahedral circumspheres

For each degree-two label choose its point in a connected open arc of the exposed intersection circle of its red and blue owners, as guaranteed above. For each degree-one label choose its point in a connected exposed private patch of its single owner. This prescribes exact owner sphere equalities and strict exclusion from every nonowner sphere. Labels of degree zero may be added far outside all spheres afterwards, with distinct positions.

For each fixed owner e the four label domains can contain four affinely-independent points. If any domain is a private patch with affine span R³, save it for last; choose the first three in their domains successively affinely independently, since their affine spans are at least two-dimensional and cannot be contained in the prior span of dimension at most one. Choose the fourth from its full-span patch outside their plane. Otherwise save one radical-plane arc for last. A first point from another arc can avoid that last plane because the two planes are distinct and the first arc spans its plane. Choose the next two points successively independently as before, so their common plane is not the last radical plane. Choose the final point on the last arc outside that common plane, possible because the arc spans its own distinct plane. This ensures nonzero tetra volume for each individual owner.

Parametrize every allowed arc/patch by a small connected open real-analytic coordinate chart (one or two parameters respectively). The full space of allowed label choices is their connected open product. For each owner its volume determinant is real analytic in these parameters and is not identically zero by the individual construction, even when the chosen domains are the smaller connected chart patches (they still span their entire plane or R³). A finite product of nonzero analytic functions on a connected open domain is nonzero by the identity theorem. Thus there is a simultaneous choice with all tetrahedral volumes nonzero. All spheres are then exactly the circumspheres of their intended four contacts, not merely candidate balls: an affine-independent tetra determines its sphere uniquely.

Distinct labels with a common owner are distinct by independence of its four contacts; labels with disjoint owner sets cannot coincide because their exact sphere equalities and strict nonowner exclusions differ. All intended tetrahedra are strict empty-sphere tetrahedra on this one common stock, not just pairwise disjointness witnesses.

As in the earlier forest/cycle proofs, all finite strict sphere margins and nonzero volumes are open conditions on the point stock. Take an arbitrarily small rational generic perturbation, preserving those conditions and the strict angle<δ inequalities at all shared labels, with the circumspheres recomputed from their contacts. Such generic rational stocks exist by excluding the finitely many affine and cospherical degeneracy polynomials. Uniformly scale to integer sites if desired. There is no uniform bit-size claim. The standard inscribed stereographic map then gives the actual tetrahedral facet family.

## Significance and scope

If the owner graph consists of arbitrary many components with bipartite colorings, the construction works for their global bipartition; all cross-class exposed circle arcs are available and only desired labels are selected. It is not limited by the complexity or girth of the bipartite graph (the actual owner graphs of 4-uniform degree-two hypergraphs of course have degree at most four). The near-internal tangency mechanism gives a simultaneous acute-angle deformation for this entire subclass, even when the incidence graph has global non-tree cycles.

The remaining nonbipartite owner graphs are not automatically covered: a general graph need not admit this two-class geometry. The earlier ordinary polar realization of all degree-two hypergraphs and loose-cycle block attachment do not imply strict Delaunay realizability for arbitrary nonbipartite case. This is a genuine partial positive answer, not a claim that the general acute-root conjecture is proved.
