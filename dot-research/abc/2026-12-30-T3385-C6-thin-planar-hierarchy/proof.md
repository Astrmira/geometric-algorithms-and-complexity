# C6: finite thin-slab crossing obstruction and hierarchical planar-sheet coloring

## Theorem

Consider a conforming geometric tetrahedral complex in \(\mathbb R^3\): its tetrahedra are nondegenerate and the intersection of any two is their common face (possibly empty); include all their simplex faces. For a cluster \(S\) of its vertices, choose a spatial coordinate system, writing points as \((u_i,z_i)\) with \(u_i\in\mathbb R^2\). Put
\[
 z_-=\min_{i\in S}z_i,\quad z_+=\max_{i\in S}z_i,\quad \tau=z_+-z_-.
\]
Assume the projected cluster labels are distinct and no three are collinear (for fewer than three labels the latter is vacuous). Let \(D=\max_{i,j\in S}\|u_i-u_j\|_\infty\), and for \(|S|\ge3\) let
\[
 \Delta=\min_{\substack{i,j,k\in S\\\text{distinct}}}
 |\det(u_j-u_i,u_k-u_i)|>0 .
\]
Suppose a local pair \(ij\) is drawn whenever it belongs to an actual tetrahedron with an exterior contact \(w\) strictly above the slab, satisfying \(z_w-z_+\ge H>\tau\) and \(\max_{a\in S}\|u_w-u_a\|_\infty\le L\), for fixed finite bounds \(H,L\). Apply analogous criteria below the slab. Write \(e=2\tau L/H\). If
\[
 \Delta>8De+8e^2,
\]
then the projected graph of all such local pairs on each side separately is noncrossing, hence planar. (For \(|S|\le2\) the planarity conclusion is automatic; no \(\Delta\) condition is needed in that case.) The two-side union has at most \(6|S|\) edges and proper chromatic number at most 12, by induced-planar edge counts. A single cluster's local color avoids monochromaticity of every tetrahedron with a witnessed pair of this kind. If the projections are in convex position, the two noncrossing graphs can be drawn as the two pages of the same cyclic order, hence their union itself is planar and four colors suffice.

This is a finite quantitative obstruction, not a claim that any thin-looking projected configuration automatically has planar adjacency. The ratio \(\tau L/H\) must be small relative to the *actual projected crossing stability*, so a cluster with extremely skinny projected shapes or very distant horizontal witnesses may fail it.

## 1. Why an upper pair graph cannot cross

Suppose two distinct projected edges \(u_a u_c\) and \(u_b u_d\) cross properly, with each a witnessed pair from the upper side. The four local labels are distinct. Use their respective witnessing triangles \((a,c,w)\) and \((b,d,w')\); each exists as an actual face of a tetrahedron in the conforming complex. They are distinct triangles because each contains its own two local endpoints and one exterior endpoint.

Assume first \(\tau>0\). Take the **same horizontal plane** \(z=z_++\tau\) for both triangles. Since \(H>\tau\), this plane lies strictly between their two local endpoint heights and their respective exterior vertex heights. The cross-section of each triangle is the true line segment joining the points on its two local-to-exterior edges. Its projected endpoints have the form
\[
 u_i+\lambda_i(u_w-u_i),\qquad
 \lambda_i=\frac{z_++\tau-z_i}{z_w-z_i}\in(0,1),\qquad i=a,c
\]
(and analogously for the other triangle). The numerator is at most \(2\tau\) and the denominator at least \(H\), so every endpoint of these two slice segments is displaced from its own local projection by at most \(e=2\tau L/H\) in infinity norm.

For any three cluster projections, perturbing each by at most \(e\) changes its planar orientation determinant by at most \(8De+8e^2\): the two difference vectors change by at most \(2e\) each, and expanding the determinant gives the two mixed terms of absolute value at most \(4De\) each and the quadratic term at most \(8e^2\). This uses \(|\det(v,w)|\le2\|v\|_\infty\|w\|_\infty\). Hence all oriented triple signs among the four displaced endpoints agree strictly with the original signs. A proper segment crossing in the plane is equivalent to two pairs of opposite orientation signs, so the actual cross-section segments still cross properly. They lie in the *same* spatial plane; the intersection belongs to both triangle relative interiors (positive barycentric coordinates at the slice interior), contradicting conforming geometry for two distinct triangles. Sharing an exterior label does not avoid this contradiction, since a relative-interior point of two distinct nondegenerate triangles cannot belong to their common proper face.

If \(\tau=0\), the local edges are already in one plane at their actual positions and their proper crossing itself contradicts the simplicial face condition. Equivalently choose any sufficiently shallow positive slice, whose endpoint perturbation tends to zero. The lower side is identical with reversed normal.

Thus the two signed projected pair graphs are simple noncrossing planar graphs individually. Their simple union has, on every nonempty induced vertex set of size \(s\), fewer than \(6s\) edges. Hence the union graph has some vertex of degree at most 11 in every induced subgraph, and a proper 12-coloring by reverse degeneracy deletion. For convex-position cluster projections, each side's edges are additionally noncrossing chords in the same cyclic order, so draw one set on each disk of a sphere (or one inside and one outside the cycle in the plane); duplicate graph edges can be assigned to either. The union itself is planar and the four color theorem gives four colors.

## 2. Hierarchical consequence

Let the vertex stock of a conforming geometric tetrahedral complex be partitioned by an arbitrary rooted interval-or-noninterval cluster tree of depth \(h\), the root being the whole stock and singleton leaves. At each proper cluster use its own spatial coordinate system and its own finite separation/projection bounds as above. Only those local pairs that have at least one qualifying exterior triangle witness need be included; the condition does not prohibit unqualified outside vertices if the selected pair set never uses them. At every depth, the upper planar graphs of the disjoint clusters form one planar graph abstractly (no common cluster vertices), and the lower planar graphs form another.

Assume that every tetrahedron has at least one witnessed cluster at some depth: at least two of its vertices in the cluster and at least one exterior vertex meeting the gap/shift bounds on one side. Then the union of these \(2h\) local supporting-graph layers contains an actual edge of every tetrahedron. Every induced subgraph on \(s>0\) vertices has fewer than \(6hs\) edges. Hence a proper coloring with at most \(12h\) colors is possible, and the original tetrahedral hypergraph has an independent set of size
\[
 N/(12h).
\]
The same holds for arbitrary nonnegative weights by taking the largest weight color. If all local projections at all clusters are convex position, each cluster's two-page union is planar as noted above, so the constant improves to \(6h\).

One general sufficient witness condition is a ternary cluster tree in which every proper child slab is separated from all its exterior vertices by normal gap satisfying the above bound (uniform horizontal extent bound). Each tetrahedron's least common containing cluster has its four vertices in at least two children and, because there are at most three children, at least two are in one child. That child qualifies. Thus for balanced ternary partition depth \(h=\lceil\log_3N\rceil\), the independent fraction is inverse logarithmic. Other tree branching is permitted when the designated tetrahedra always have a repeated child at their least common ancestor or qualify at another cluster.

This proves an obstruction to polynomial-size savings in C6 for hierarchically flattened and normal-separated cluster systems satisfying the actual quantitative planar-crossing margins. The cluster normals may vary; no moment-curve order or one global projection is assumed. It is distinct from the moment3 logarithmic theorem. It is still not a universal theorem for all tetrahedral complexes or all inscribed four-polytopes. In particular near-rank-one cluster projections can have vanishingly small \(\Delta\); flattening their thickness without respecting this margin does not qualify. Nor does large normal separation alone control a very long horizontal witness displacement.

For a full-dimensional four-polytope with all facets simplicial and a projection to 3D in which no four projected vertices are coplanar, each lower and upper projected facet family is separately a conforming tetrahedral subdivision. If the projected stock and cluster tree satisfy the conditions for each family, take the union of both supporting graphs. The corresponding constants for the full facet hypergraph double (general \(24h\), convex projection at every node \(12h\)). This includes true paraboloid lifts of 3D sites and their stereographic images on \(S^3\): the invertible homogeneous map with positive row scalings preserves the entire facet hypergraph, including upper facets. We do not mix the two projected subdivisions as if they were one conforming tetrahedral system.

## 3. Independent geometric and quantitative controls

check.py uses a hierarchy of genuinely 3D integer tetrahedral stocks. For a balanced ternary interval tree, the spatial heights encode branching digits in an extremely large base and a tiny independent final residue. The horizontal coordinates are either distinctly sampled on the convex planar parabola or random rational points in general position, not constrained to the moment-curve oriented matroid in 3D. It computes every actual lower and upper paraboloid facet by exact integer determinants, checks the finite \(\Delta>8De+8e^2\) slab margin in all proper clusters, enumerates the corresponding supporting graphs, tests every pair of same-side local edges by exact planar orientation, verifies every actual tetrahedron contains a graph edge, and gives an explicitly verified proper graph coloring and facet-independent color.

Two separate exact negative controls show why the geometric restriction cannot be silently dropped. The first uses two disjoint true tetrahedra with local projected crossing edges but opposite-side exterior contacts; the two sets of vertices are separated by a horizontal plane. The second has same-side exterior contacts but a thick cluster: the two tetrahedra are geometrically disjoint, separated by the plane \(x-20z=-20\), despite the crossing projection of their local edges. Both checks verify nondegenerate tetrahedra and the separating affine inequality exactly. They are geometric simplicial complexes, not claimed to be Delaunay. The main positive controls are actual ordinary unweighted Delaunay plus upper-facet inventories on the given 3D stocks. No finite computation is needed for the crossing argument itself.
