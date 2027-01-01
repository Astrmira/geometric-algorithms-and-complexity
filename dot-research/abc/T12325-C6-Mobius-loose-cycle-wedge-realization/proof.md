# C6: Möbius wedge attachment for tetrahedral cycle blocks

## Theorem

Any finite hypergraph constructed by successively attaching either a single 4-edge or a loose 4-uniform Berge-cycle gadget along exactly one already existing site label is realizable by actual strict empty-sphere tetrahedra in R³, and hence by selected actual tetrahedral facets of an inscribed simplicial 4-polytope (with auxiliary labels for very small degenerate sizes if necessary).

A loose cycle gadget of length ℓ≥3 has distinct cycle labels v_1,…,v_ℓ and distinct fresh labels a_i,b_i, two per edge, with E_i={v_i,v_(i+1),a_i,b_i}, indices cyclic. A gadget may be introduced at any cycle label or at any of its other labels; the main construction below gives arbitrary root attachment at a cycle label. If a root is one of its noncycle labels, only one sphere is incident there, and the same inversion argument applies directly without an acute cycle corner. All other labels are new at attachment. One may glue arbitrarily many gadgets at one shared site. Disconnected components and isolated vertices are permitted. This is a block-tree class, not arbitrary incidence-cactus graphs with cycles sharing hyperedge nodes or attachments along two old sites.

The proof supplies a local **one-site Möbius attachment mechanism** that is stronger than merely realizing each unicyclic component separately. Arbitrarily many cycles can be attached with simultaneous strict empty-sphere conditions by reserving a fan of future center directions. No bound on degree or number of cycles per attachment site is imposed.

## 1. A rational center fan with multiple prior incident spheres

At a site p suppose its existing selected incident sphere center vectors c_i=C_i−p all lie in some common open halfspace through the origin. Choose a rational linear functional L with L(c_i)>0 for every i (strictness and rational density ensure one exists). Normalize them by dividing by L(c_i), placing their directions in the affine plane A={w:L(w)=1}. Take a rational point c∈A and rational independent vectors a,b spanning ker L. In the affine coordinates w=c+x a+y b all prior normalized centers are a finite set.

For any specified number h of future child gadgets choose a large positive rational K and set

w_j=c+j a+(j²−K)b, j=1,…,h.

For each j solve for the rational vector u_j with
u_j·c=1/2−j²−K, u_j·a=2j, u_j·b=−1.

Then u_j·w_i=1/2−(i−j)², positive for i=j and negative for i≠j. As K increases the same functional evaluated at every fixed old normalized center is eventually strictly negative, uniformly over the finitely many j and old centers. Choose such K. All w_j lie in L>0, and each has a small open direction neighborhood in which L stays positive and the dot products with every other separator u_i stay strictly negative. The own dot product with u_j also remains positive in a sufficiently small neighborhood.

Choose these w_j,u_j once when planning all future gadgets rooted at p. Each gadget j will have all its incident center vectors at p in the small direction neighborhood of w_j, not necessarily exactly that direction. All its other site displacements from p will have directions in a sufficiently small open neighborhood of u_j. The separating inequalities ensure all these displacements have strictly negative dot products with every previously incident center vector, including any older gadget's centers chosen in their prescribed neighborhoods. At a root with no prior sphere choose any rational L,c,a,b and the same construction. The common open halfspace L>0 is maintained for the entire incident center list at p.

For a single tetrahedron gadget the direct rational sphere-chord construction of c6-hyperforest-geometric-realization gives the desired center exactly in direction w_j and three independent displacements in the u_j cone. The more involved task is a cycle gadget with two incident spheres at its attachment site.

## 2. Base loose cycle with an arbitrarily acute distinguished corner

Take ℓ≥3 cyclically ordered vertices v_i on a planar unit circle in R³. Choose all consecutive angular gaps strictly less than π. For the distinguished cycle vertex p choose all ℓ−1 other vertices in a small arc near its antipode, with neighbors on opposite sides of the antipodal direction; then the two gaps adjacent to p are still strictly less than π. The two vectors from p to its neighbors have directions as close as desired to the antipodal direction. Such circle points may be chosen rational by the rational circle parametrization (or first real and then approximated).

For every consecutive edge v_i v_(i+1) choose the sphere with that edge as diameter; its rational center is its midpoint. It strictly excludes every other cycle vertex. To see this, if the minor arc gap is θ<π, the midpoint C has norm cos(θ/2), radius squared 1−||C||², and a different cycle point x outside that empty minor arc satisfies x·C<||C||². Its sphere power is 2(||C||²−x·C)>0.

We now choose the two fresh edge labels a_i,b_i on this very sphere, while outside every other designated sphere. At a cycle endpoint v of this edge, the only other sphere through v is that of its other incident cyclic side. Their center vectors from v are nonparallel, because three distinct circle vertices are not collinear. In the tangent plane to the sphere being selected at v there is a direction h whose dot product with the other sphere center vector from v is strictly negative: take minus its nonzero orthogonal projection onto that tangent plane. A smooth arc on the selected sphere leaving v with tangent h has, for sufficiently small positive parameter, strictly positive power for the other sphere, as the first-order term in that power is −2s(C_other−v)·h>0. All remaining spheres already exclude v strictly, so a nonempty relatively open patch of the selected sphere near v is outside every other sphere. Pick two distinct contact points in that patch so the four edge contacts are affinely independent. Such choices exist since a two-dimensional open patch of a sphere is not contained in any plane; one chooses the first off the diameter line, then the second off its plane with the endpoints.

The two fresh contacts can be rational: each rational sphere center has a rational point v, and rational directions of chords through v give rational sphere points densely on the sphere (the usual formula v+2((C−v)·u)/||u||² u). The choices for different edges are automatically distinct since every fresh contact of an edge is strictly outside all other edge spheres. Thus this is a real and, if desired, rational stock of proper four-contact tetrahedra with the required complete loose cycle incidence.

At the distinguished cycle vertex p the two incident center directions are the directions of its two adjacent edges, as close as desired to one chosen direction by the acute arc construction and a rigid rotation. All other cycle vertices have just two nonparallel center directions, hence a common open halfspace through the origin. Fresh contacts have just one incident sphere. If the distinguished attachment vertex instead is a fresh contact, its one center direction can be oriented arbitrarily by a rigid rotation and no acute two-direction feature is needed.

There is also a fully rational direct orientation: take distinguished p=0, prescribed nonzero rational antipodal-center direction c₀, and a nonzero rational a⊥c₀. On the circle centered at c₀ of radius ||c₀|| in the plane span(c₀,a), use the points v(t)=2||c₀||²(c₀+t a)/||c₀+t a||², with ℓ−1 distinct rational small t values of both signs, ordered along the antipodal arc, together with 0. The v(t) tend to 2c₀ as t→0, giving arbitrarily acute prescribed corner and rational centers. The unit-circle power argument is invariant under translating its center and uniform scaling. The contact patch argument then gives rational fresh contacts. For an attachment at a fresh-contact label rather than a cycle vertex, one may use a real rotation and then tiny rational approximation of all site coordinates (with the distinguished root exactly rational); designated sphere centers recompute continuously and rationally, preserving the strict signs and required incident direction.

## 3. Inversion separates the required contact cone from the center cone

We need two different direction conditions for attaching a gadget at an old p: new site directions should be close to a separator u_j, while new incident center directions should be close to the corresponding w_j. A similarity alone cannot generally separate these. Inversion supplies the missing freedom.

For a nonzero vector r write R_r(c)=c−2(c·r)r/||r||² for reflection in the plane perpendicular to r. Given planned w_j,u_j with w_j·u_j>0, set r=u_j and choose a source cycle gadget whose distinguished vertex is 0 and whose incident center directions there are arbitrarily close to R_r(w_j). This is possible by §2, and ensures every incident center vector c has c·r<0, because R_r(w_j)·r=−w_j·r<0.

Choose a rational ε>0 sufficiently small and invert around o=ε r:

I_o(x)=(x−o)/||x−o||².

The pole is strictly outside every selected sphere: for an incident sphere through 0 with center c and radius ||c||, its power at o is ε²||r||²−2ε c·r>0; all other spheres already exclude 0 strictly, so exclude o for small ε. In particular all source sites avoid the pole.

For any source sphere center C, radius R, put A=||C−o||²−R²>0. Its inverted sphere has center C'=(C−o)/A and radius squared R²/A². The exact identity

||I_o(x)−C'||²−R²/A² = (||x−C||²−R²)/(A ||x−o||²)

proves that all designated empty-sphere signs are preserved, including strict inequalities. Its four contacts stay affinely independent: if their inverted points lay in a plane n·y=b, then the original contacts would lie on the locus b||x−o||²−n·(x−o)=0. For b=0 this is a plane. For b≠0 it is a sphere through o; subtracting its sphere equation from the original sphere equation gives a plane, unless the two spheres coincide. Coincidence is impossible because the pole o lies strictly outside the original sphere. Either case would make the original four points coplanar, contradiction.

Now examine the root. Its inverted position is −r/(ε||r||²), tending to infinity. All the other finite source sites have finite bounded inverted positions as ε→0. Thus their displacement directions from the inverted root tend uniformly to r/||r||, the desired u_j cone.

On the other hand, for any sphere through the original root with center c the transformed center vector from the inverted root satisfies the exact identity

A (C'−I_o(0)) = c−2(c·r)r/||r||² = R_r(c),

where A=ε²||r||²−2ε c·r>0. Consequently its direction is the reflection of the original center direction; by the chosen source close-direction condition it is as close to w_j as required. This center-direction control is **independent of ε**, not merely an asymptotic approximation.

More generally at any source contact x of a designated sphere, writing z=x−o and c=C−x, we have A=||z||²+2z·c>0 and

A (C'−I_o(x)) = c−2(c·z)z/||z||².

This is an orthogonal reflection of its original center vector, so the common-open-halfspace property for all incident sphere centers at any site is preserved under inversion: at a fixed x all its incident center directions are reflected by the same orthogonal map and positively scaled. Similarities also preserve this property. These observations allow the attachment process to repeat at every new site.

All inversion quantities are rational for rational source points, rational r and rational ε, including transformed centers and squared radii.

## 4. Attach the inverted gadget, preserving all earlier spheres

Pick ε small enough that all nonroot contact directions from the inverted root lie in the strict u_j separator cone against all previous incident sphere centers at the old p. The incident center directions of this gadget at the root are already in the required w_j neighborhood by §3. Translate its inverted root to p and apply a common sufficiently small positive rational scale factor ρ about p.

The transformation preserves all internal sphere powers up to positive scaling and all tetra volumes up to nonzero scaling, so the new stock is internally a genuine cycle gadget. Every nonroot new site has direction of displacement from p strictly negative against every previous incident sphere center vector at p, hence lies strictly outside every such sphere by the same exact power comparison as in the forest proof. Earlier spheres not incident to p exclude p strictly, so exclude all new sites for sufficiently small ρ. All new sphere centers and radii after inversion are finite for the fixed choice of ε. After scaling they are contained in an arbitrarily small ball about p, which excludes all earlier sites other than p. If a new sphere is not incident to p it also excludes p strictly since it did so internally.

Therefore every designated tetrahedron from both the earlier stock and the new gadget remains affine-independent with a strict empty sphere against every other site. New sites are distinct from old ones except for the one intended common root (their distance from p is nonzero, and the gadget fit in a ball excluding all other old sites). Every new center vector incident to p lies in L>0 and in its prescribed direction neighborhood, so all future gadget separator plans at that site remain valid. At each newly created site of the gadget all incident centers satisfy the common-open-halfspace property by §3.

Iterate this finite attachment along the specified block tree, rooting each disconnected component at a site sufficiently far from all earlier spheres. The final finite stock is rational and realizes every selected tetrahedron strictly. An arbitrarily small rational general-position perturbation preserving all finitely many strict sphere and nonzero-volume signs, followed by a common denominator dilation and the standard stereographic lifting, gives the announced integral 3D sites and actual inscribed simplex facets. This last general-position step is the same as in the forest proof.

## Scope and significance

The separation between contact directions and sphere-center directions through a common vertex is the substantive new ingredient. Diameter spheres alone would force new center directions to point roughly toward their new contacts, so naively attaching many cycles in disjoint angular cones could run out of directions. The inversion identities allow those cones to be controlled separately while exactly preserving all support signs. We impose no maximum valence or number of cycle gadgets at an articulation vertex.

The result remains a sufficient class, not a full characterization of realizability for all high-girth hypergraphs. In particular arbitrary abstract high-girth hypergraphs need not be facet-realizable by the entropy barrier. Two-site attachments, cycles sharing hyperedge nodes, and cyclic interaction among the block attachments are outside the present proof.
