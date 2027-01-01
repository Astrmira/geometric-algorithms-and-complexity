# C6: The complete K5 owner block is strict Delaunay and simultaneously acute

This treats the smallest nonplanar nonbipartite owner graph, not covered by the planar or bipartite results. It is a finite geometric construction with an arbitrarily small angle parameter; it is not asserted to extend to every complete owner graph.

## Theorem

There exist five proper balls in R³ such that every pair of their sphere boundaries has a nonempty exposed intersection-circle arc strictly outside all the other balls, and every sphere has an exposed private open patch. For each owner the four pair radical planes are distinct. Further, all pair center-direction angles at their respective intersection circles may be made smaller than an arbitrary prescribed δ>0, simultaneously.

Consequently the linear 4-uniform hypergraph with owner graph K5 (ten sites, each shared by the corresponding two of five tetrahedron owners) admits genuine strict Delaunay tetrahedra in R³ and actual tetrahedral facets of an inscribed 4-polytope, with the acute-root property at every shared site simultaneously. Any subgraph on these at most five owners with private labels to fill each tetrahedron also satisfies it.

## 1. Symmetric four-ball starting arrangement

Set three planar unit vectors u_1,u_2,u_3 equally spaced by 120 degrees in the xy-plane. Let B_0 be the unit ball centered at 0 and B_j the unit ball centered at C_j=(a u_j,−a/2), j=1,2,3, where a>0 is sufficiently small. Their center stock is a nondegenerate tetrahedron. Every pair of its vertices is a hull edge. Just as in the planar owner theorem, each such edge has an exposed common nearest Voronoi ray tending to infinity from its midpoint, and each vertex has an exposed private ray. In the fixed normalized center tetrahedron (a=1) choose a large radius sufficient for all these strict intersections; after scaling its center positions by sufficiently small a, radius one is larger than that scaled threshold. Hence B_0,B_1,B_2,B_3 have every pair exposed and each private patch, with distinct radical planes. This paragraph uses only the fixed finite tetra center arrangement and small a, not a general owner graph assertion.

We need specific additional exposed arcs on sphere B_0. Fix z₀=4/5 and its slice circle radius r=3/5. On that circle write x=(v,z₀), ||v||=r. Being strictly outside B_j is equivalent to

u_j·v < L := 5a/8 + 2/5,

as follows by expanding ||x−C_j||²−1 and using ||x||²=1. Choose a small enough that r/2<L<r. For each j pick points of the slice circle with u_j·v=L. Their angular deviation from u_j is ±arccos(L/r), strictly between zero and 60 degrees. At either such point the other two u_k·v are strictly less than L, because their angular separations are at least 120−arccos(L/r)>60 degrees (using the shorter circular differences) and L>r/2. Thus these points are strict B_0/B_j-only contacts.

The B_0/B_j intersection circle crosses the plane z=z₀ transversally at these points. One way to verify this is to intersect the radical plane a u_j·v−(a/2)z=||C_j||²/2 with the sphere and with z=z₀: on the latter plane the section line u_j·v=L cuts the circle ||v||=r at two distinct points, so the intersection circle is not tangent to the slice plane. Equivalently there are strict exposed B_0/B_j arc points with z<z₀ and z>z₀, arbitrarily near either crossing. In addition the slice circle has a private arc of B_0: choose v pointing midway between consecutive u_j, where their largest dot product is r/2<L. A small neighborhood on the sphere keeps those other exclusions strict.

## 2. Split one sphere into two almost coincident spheres

Keep the four original balls and add a fifth B_4 with center C_4=ε e_z and squared radius

R₄²=1−2ε z₀+ε²>0,

where ε>0 is sufficiently small. The radical plane between B_0 and B_4 is exactly z=z₀. On the B_0 sphere the B_4 power is 2ε(z₀−z), and on the B_4 sphere the B_0 power is 2ε(z−z₀).

- The B_0/B_4 intersection circle is the slice above, where private B_0 arcs strictly exclude all B_j. These become true exposed B_0/B_4 arcs. It is nondegenerate.
- For each j=1,2,3, choose one of the existing strict B_0/B_j arc points below z₀. It strictly excludes B_4 by its power formula, preserving that pair's exposure.
- For each j choose an existing strict B_0/B_j arc point above z₀. Its intersection of the two original spheres is transverse (distinct overlapping equal-radius spheres, centers noncoincident and closer than two diameters). The implicit function theorem, or continuity of the circle center and radius, gives a nearby point of B_4/B_j when ε is small, still above z₀ and strictly excluding the other two old B_k. At this new point B_0's power is 2ε(z−z₀)>0, so B_4/B_j also has an exposed arc.
- Each old B_j/B_k pair with j,k in {1,2,3} has an exposed point strictly outside B_0. As B_4 tends to B_0, that point remains strictly outside B_4 for sufficiently small ε; thus these exposures persist.

There are finitely many conditions, so one ε works simultaneously. All pairs have nonempty open exposed arcs, not just a tangential contact.

Private patches also persist. For each original B_j with j>0 choose a private point outside B_0 before the split; it stays outside B_4 for small ε. For B_0 choose a point of its formerly private slice arc and move slightly below z₀ on B_0 while remaining strictly outside B_j; it is now outside B_4. For B_4 choose a corresponding point slightly above z₀ in the original private neighborhood, transported continuously to B_4; it excludes all B_j and, by the B_0 power formula, B_0 strictly.

For each fixed owner its pair radical planes are distinct. Among old pairs the nonparallel normals follow from the affine-independent center tetrahedron. At one of B_j, j>0, the normals to the B_j/B_0 and B_j/B_4 radical planes differ only by ε e_z and share a nonzero horizontal part, so are not proportional. None of the other radical normals can suddenly become proportional for all sufficiently small ε because the old ones were nonproportional. At B_0 and B_4, the split pair radical normal is e_z, while each B_j center difference has nonzero horizontal part, and the other normals near the distinct old ones remain nonparallel.

## 3. Simultaneous acute directions and actual tetrahedra

For any two intersecting designated spheres of radii R_i,R_j and center distance d_ij, the angle between their center directions at a common point satisfies

cos θ_ij=(R_i²+R_j²−d_ij²)/(2R_iR_j).

As a→0 and ε→0, all center differences tend to zero and every radius tends to one. Choose a sufficiently small for the prescribed δ first, and then ε sufficiently small for the preceding finite exposure conditions and angular bound. Every θ_ij<δ, simultaneously.

For K5 owner graph use one label on an exposed arc of every pair. Each owner has four such labels in distinct radical planes. Their affine volume can be made nonzero simultaneously by the same analytic arc-span selection argument as in c6-bipartite-owner-acute-delaunay: each relatively open arc spans its plane, and distinct planes allow selection of four independent points for an individual owner; the finite nonzero analytic volume functions admit a common generic choice in the product domains. Private labels for subgraphs can be selected in the exposed sphere patches instead. Thus every owner sphere is exactly the circumsphere of its four affinely-independent contacts and strictly excludes every other label. A sufficiently small rational generic perturbation preserves all strict signs and angle margins. The standard inscribed lift produces actual tetrahedral facets.

This construction also gives a useful principle: a sphere can sometimes be split into two nearby owners adjacent to all its previous neighbors, when a slicing plane crosses each of its exposed pair arcs with strict contacts on both sides and meets a private patch. The K4 starting symmetry explicitly supplies that property here. We do not assert that a suitable slicing plane always continues to exist after repeated splits.
