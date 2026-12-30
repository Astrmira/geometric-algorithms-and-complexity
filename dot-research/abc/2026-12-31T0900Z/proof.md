# C6: all nondegenerate macro-span facets of any small-cluster four-polytope cost only O(m²) deletions

## Theorem (uniform in cluster cardinalities and nongeneric weak support)

Let \(Q_0\) be a fixed full-dimensional ordinary convex four-polytope with distinct vertices \(U_1,\ldots,U_m\). For each vertex choose an arbitrary finite nonempty cluster \(P_i\subset B(U_i,\delta)\), and take the actual convex hull
\[
 Q=\operatorname{conv}\left(\bigcup_i P_i\right).
\]
Labels can be assigned by cluster; the balls are disjoint for sufficiently small \(\delta\). They need not have prescribed tangent directions, common cardinalities, general position, or a fixed asymptotic expansion. For inscribed polytopes simply take \(U_i,P_i\subset S^3\); the theorem applies also to noninscribed ordinary convex hulls.

Call a true facet of \(Q\) macro-spanning if the macro vertices of the clusters contributing vertices to that facet have affine dimension at least three. There is a \(\delta_0>0\), depending only on the fixed macro polytope and not on any local cardinality or mesh, with the following conclusions for \(0<\delta<\delta_0\):

1. Every macro-spanning facet has macro span exactly three, and all its contacted macros lie in one actual macro facet \(H\) of \(Q_0\). Write \(k_H\) for that macro facet's number of vertices.
2. The number of actual macro-spanning facets associated with that macro facet \(H\), including nonsimplicial macro and actual facets and arbitrary repeated-cluster contacts, is strictly less than \(\binom{k_H}{2}\).
3. Consequently the total number of all such actual facets is less than
\[
 \sum_H\binom{k_H}{2}\ \le 3m(m-3).
\]
One can meet them all by deleting at most this many actual vertices (choose one vertex in each of these facets). The result is uniform even when the number of distinct physical site labels in a cluster grows without bound as \(\delta\to0\).

This generalizes the old one-cross-facet-per-simplicial-macro-facet argument to arbitrary weak, highly nonsimplicial macro supporting facets and to all repeated-cluster patterns with a nondegenerate macro span. It isolates exactly the remaining macro-degenerate problem: actual facets whose macro contacts have affine dimension at most two. In an inscribed model, three or more such macro vertices lie on a common geometric circle in their affine plane. No assertion is made here about the number of those remaining facets or about a universal transversal asymptotic bound.

## 1. Uniform control of the supporting macro facet

For sufficiently small \(\delta\), every macro vertex has at least one actual point near it, hence the hull \(Q\) is full-dimensional. An actual facet cannot contact five macros affinely spanning dimension four: pick one actual vertex per each of such five macrolabels. Their affine determinant remains nonzero for small \(\delta\), uniformly over all such choices by continuity and the finite number of five-macro subsets. This contradicts lying in a common hyperplane.

Now choose four contacted macro vertices that are affinely independent (span dimension three). Their corresponding actual contacts in the facet remain affinely independent for small \(\delta\). The unique affine hyperplane through those actual contacts converges uniformly to the unique hyperplane through those four macro representatives. For a fixed four-tuple, this follows from ordinary affine cofactors or the continuity of the normal to an affine-independent four-point configuration, with a strictly nonzero minor providing a neighborhood; there are finitely many quadruples. Any other contacted macro lies in this limiting hyperplane: otherwise its positive distance to the fixed macro hyperplane forbids a nearby actual point from lying on the nearby actual facet hyperplane, for all sufficiently small \(\delta\).

The limiting hyperplane through these four macros must be supporting for \(Q_0\). Otherwise some macro representatives lie strictly on its different sides. For sufficiently small \(\delta\) both corresponding nonempty clusters remain on those different sides of the nearby actual hyperplane, impossible for an actual support. Every macro facet containing the four affinely independent macros spans this very hyperplane and is unique. Its inward/outward orientation is determined by some macro outside the hyperplane (the full-dimensional hypothesis). Thus for all sufficiently small \(\delta\), all actual macro-spanning facets associated with \(H\) have outward normal whose inner product with the fixed outward unit normal \(n_H\) is strictly positive. All thresholds here depend only on the finitely many macro vertices and their nonzero determinant and signed-distance margins, never on local stock counts.

## 2. Near a single macro facet, actual support facets have disjoint projected interiors

Project orthogonally to the affine hyperplane of \(H\), along \(n_H\). Every actual facet associated with \(H\) has strictly positive outward normal component along this direction, so this projection restricts to an affine bijection from its supporting hyperplane onto the macro hyperplane. Any point of that facet is topmost along its vertical projection line: moving a positive amount in the \(n_H\) direction violates its own supporting inequality.

The projected relative interiors of two distinct such actual facets cannot overlap. If they did, the common projected point would lift to two topmost points of the same vertical line, which must be one point; by the affine bijections it would belong to both distinct actual facet relative interiors, impossible. This argument applies to nonsimplicial actual facets as well.

For each actual macro-spanning facet choose any four of its contacted macros affinely independent in \(H\), and one actual vertex in that facet from each such macro. The four actual projected vertices make a nondegenerate tetrahedron in the macro hyperplane (for small \(\delta\)) contained in the projected facet. Its interior is therefore contained in the interior of that projected three-dimensional facet. Hence all these actual projected tetrahedra, one per associated facet, have pairwise disjoint interiors.

Their corresponding **macro** tetrahedra, with vertices exactly the four chosen representatives on \(H\), also have pairwise disjoint interiors, for a single sufficiently small \(\delta_0\) independent of the number of actual facets. To see this uniformly, consider the finite set of all nondegenerate tetrahedra spanned by four of the \(k_H\) macro vertices in the hyperplane. For every pair of them with interior overlap (including equal tetrahedra), choose a point strictly inside both. All sufficiently small perturbations of their respective four vertices in that hyperplane keep the chosen point strictly interior, by continuity of its strictly positive barycentric coordinates at each affine-independent tetrahedron. There are finitely many pairs, so take the minimum of their positive neighborhood thresholds. The actual projected contact vertices are within \(\delta\) of their own macro representatives. Thus if two of the selected macro tetrahedra had interior overlap, their respective actual projected tetrahedra would also overlap, contradicting the preceding paragraph. Equal macro tetrahedra cannot occur twice either.

This conclusion is stronger than a count based on distinct macro quadruples: the selected macro tetrahedra form an interior-disjoint geometric collection in three dimensions. They need not form a conforming simplicial complex, and some common macro planes may contain many vertices.

## 3. A dihedral-angle count that needs no face-to-face triangulation

Let \(V\) be any finite set of \(r\) distinct points in Euclidean three-space. Consider any finite collection \(\mathcal T\) of nondegenerate tetrahedra whose vertices belong to \(V\), with pairwise disjoint interiors. Then
\[
                |\mathcal T|<\binom r2
\]
whenever \(\mathcal T\) is nonempty. In fact it is smaller than the actual number of pair edges used by the collection.

For a tetrahedron \(T\), write \(\theta_{T,e}\) for its interior dihedral angle along edge \(e\). At any vertex, intersect the inward solid cone of the tetrahedron with a small sphere centered at that vertex. This is a nondegenerate spherical triangle. Its three interior angles are exactly the dihedral angles at the three incident tetrahedron edges. Its positive area and the spherical triangle excess formula show that their sum is strictly greater than \(\pi\). Summing over all four vertices counts each of the six dihedral angles twice, so
\[
                   \sum_{e\subset T}\theta_{T,e}>2\pi .
\]

On the other hand, fix any pair segment \(e=uv\) used as an edge by some tetrahedra of \(\mathcal T\). At its midpoint, take a sufficiently small perpendicular disk. Each tetrahedron incident to this same edge cuts the disk locally in a plane wedge of angle its interior dihedral angle: the two other facet inequalities of the tetrahedron have strict slack at the midpoint and so are inactive in a small neighborhood. Since there are finitely many incident tetrahedra, one common disk suffices. Their open wedge sectors must be disjoint because tetrahedron interiors are disjoint (away from the two wedge rays and the midpoint). Thus
\[
                   \sum_{T\in\mathcal T:\ e\subset T}\theta_{T,e}\le 2\pi.
\]
It does not matter if one tetrahedron's triangular facet meets another in a nonconforming coplanar intersection; this argument only concerns the same actual vertex-pair segment and genuinely open wedge interiors. Summing over all used pairs, and reversing the finite summation, proves the strict bound. This is a geometric counting argument independent of Euler's formula or any triangulation-extension assumption.

Apply this to the selected macro tetrahedra of section 2 in the three-dimensional macro facet hyperplane. There is one tetrahedron per actual associated facet, with pairwise disjoint interiors, so their number is strictly less than \(\binom{k_H}{2}\) whenever any exist.

## 4. Global deletion and exact scope

The monograph's rich facet counting proposition (paper/geometric-transversals/chapters/13-facets.tex, Proposition count of rich facets) proves for an arbitrary four-polytope on \(m\) vertices that \(\sum_H k_H(k_H-3)\le2m(m-3)\). Since \(k_H\ge4\),
\[
 \binom{k_H}{2}=\frac{k_H(k_H-1)}2
       \le \frac32 k_H(k_H-3).
\]
Hence summing section 3 over the actual macro facets gives the claimed bound. Deleting one arbitrarily chosen actual vertex of each counted facet leaves an omitted set avoiding all macro-spanning actual facets, irrespective of any other forbidden facets that remain. If a local/recursive independent set is already available, deleting these vertices from it costs at most the same absolute count.

For a fixed macro hull with growing local stock sizes and total target local independent mass much larger than \(m^2\), this removes the entire nondegenerate macro-span branch at negligible fractional cost. Unlike the previous simplicial macro theorem, it allows every macro facet to have many macro vertices and does not require first-order contact tangent directions or exactly one label per contacted cluster. The macro affine-rank-two branch is genuinely different: if four macro labels are coplanar, their macro tetrahedron collapses and the interior-overlap argument cannot be applied. For unit sphere macro vertices in any fixed affine plane, these vertices lie on its circle intersection with \(S^3\); thus all remaining distinct-macro degeneracies beyond edges are circle-supported macro contact sets. Those can be large and no bound on their actual refinement tetrahedra is asserted here.

## 5. Independent literal controls

The replay uses four completely explicit rational sphere configurations with arbitrary microscopic rational perturbations, including rectangular 3D box pyramids, a product of two four-point circles with rational unequal radii, and a ten-point cosphere pyramid. There are 45 macro labels and 99 actual local labels across the stocks. Of the 36 true macro facets, 25 are nonsimplicial. One stock deliberately holds 16 actual equatorial micro labels on a single nonsimplicial actual facet. Exact integer cofactor support checks reconstruct the entire actual hulls: 21,138 macro and 482,360 actual support signs, 415 actual facets, 106 macro-span-three facets (including the repeated-cluster rich 16-label facet), and 309 actual macro-degenerate facets. The full macro cells are independently triangulated in their actual macro hyperplane charts. All pairs of selected macro tetrahedra and all triangulation tetrahedra have literal exact weak separating axes (427 tetrahedron pair tests, 1,177 candidate separating-axis dot tests). The strengthened weighted count and macro partition controls are detailed in the companion addendum. The global angle-count budget is 536 on these four stocks, compared to the actual 106 counted facets. Native replay exit zero; results.json records the actual per-facet counts and all comparison totals. No floating convex hull, approximate angle test, or presumed conforming macro triangulation is used.
