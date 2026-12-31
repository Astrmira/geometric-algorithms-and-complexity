# C6: constant cross-facet weak coloring for physical three-flat patches with bounded outliers

## Result and limits

Start with a full-dimensional simplicial old 4-polytope on distinct sphere vertices \(p_i\in S^3\). Take a graph \(H\) on them with an edge in every old tetrahedral facet. Replace \(p_i\) by finitely many true sphere paths \(x_{ia}(\epsilon)=p_i+\epsilon u_{ia}+o(\epsilon)\) with distinct velocities \(u_{ia}\in p_i^\perp\). For a full-dimensional velocity hull, each **patch** consists of *all* labels on one of its genuine two-dimensional boundary facets, including any number of edge/face-interior labels. For a lower-dimensional velocity hull take its whole stock as one patch. Interior labels of a full-dimensional hull are not needed by any patch.

Assume that for every sufficiently small positive scale, all but at most \(r\) points in each patch lie in a true affine flat of dimension at most three **in the physical ambient \(\mathbb R^4\)** at that scale. The flat may vary with scale and patch; exceptional labels may vary and may differ independently on adjacent faces. This does not require a common stereographic parameterization or an exact equality of the first-order model and the physical fine geometry.

**Theorem.** For every sufficiently small scale, all true fine facets meeting at least two old macros have a common weak coloring with at most \(12(r+3)\chi(H)\) colors. The number of fine labels, the degrees of individual old macro vertices and the multiplicities of collinear first-order edge labels do not enter. The assertion is per scale; no one fixed coloring is promised for wildly oscillating flat choices. A facet means its entire exposed set of actual sphere vertices, including nonsimplicial ones. It does not assert that every tetrahedron triangulating a nongeneric face is nonmonochromatic. No restriction or conclusion on macro-interior fine facets or unrestricted recursive hierarchies is implicit.

## A local graph from actual convex geometry

Within a patch \(F\), retain the inliers in its physical three-flat, and take the actual edge graph of their convex hull. Every distinct physical point is an extreme vertex: it is on the unit sphere, whose tangent support at that point is strict against every other vertex. The hull dimension is at most three. Its edge graph is planar (also in the polygon, segment, and singleton cases). Add an edge from each exceptional site to every other site of \(F\).

Any physical supporting hyperplane of the fine stock which contains at least two sites of \(F\) contains both endpoints of a selected local edge. If it contains an exceptional site, this is a star edge. Otherwise its inlier equality set is an exposed face of the actual low-dimensional inlier hull, possibly the entire hull when the supporting functional restricts to a constant. A face with two or more distinct convex-hull vertices has an edge between vertices of that face, giving the assertion. No assumption is made that every pair in one tie is a local edge. If \(s\) patch labels remain in any induced subgraph, its inlier edges number at most \(3(s-1)_+\); the exceptional stars add at most \(r(s-1)_+\). In particular this bound is hereditary and independent of how many labels the patch has.

Take the union of the patch graphs at a macro. For a full-dimensional velocity hull and a set \(U\) of \(u\ge3\) of its labels,
\[
 |E(G[U])|\ \le\ (r+3)\sum_F(|F\cap U|-1)_+
 \ \le\ (r+3)(6u-12).
\]
For the last inequality, draw the incidences from a temporary center of each relevant planar velocity facet to its selected sites and contract one spoke per center. The resulting planar multigraph has exactly the sum on the left of that last inequality, with at most two edges on any label pair since two different points lie on at most two genuinely distinct old facets. Simplification bounds the edge count by \(2(3u-6)\). This argument applies regardless of mutual compatibility of the actual three-flat embeddings of the patches. For a lower-dimensional velocity hull the one patch already gives \((r+3)(u-1)_+\). For \(u\le2\) the underlying simple union graph plainly has degree at most one. The union graph is therefore \((12(r+3)-1)\)-degenerate, and is properly colorable with \(12(r+3)\) colors.

## From nominal patches to actual cross facets

If a common label set could escape the assertion at arbitrarily small scales, finiteness supplies a constant violating cross-facet label set and compactness a convergent subsequence of outward unit normals. Participating old macros maximize the limiting normal. It cannot have zero tangent projection at any participating macro: equality of the scalar products of a vector proportional to \(p_i\) at two distinct unit sphere vertices is impossible. At each repeated macro divide the comparison with a same-macro competitor by \(\epsilon\) and pass to the limit. The repeated velocities all maximize a common tangent functional. In dimension three they lie in a proper exposed face contained in a genuine planar facet of the velocity hull. In lower dimensions the whole-stock patch suffices. Hence for all sufficiently small scales, repeated participating labels lie on a common nominal patch and the local *physical* selector gives a pair in the actual facet. The compactness claim here only establishes common nominal patch membership; the separate coloring then applies to each scale.

If no macro repeats, the limiting old face contains at least four distinct macros, since a fine facet has affine dimension three. The old polytope is simplicial, so these macros are exactly an old tetrahedral facet and two are joined by \(H\). Give a label the pair of its macro \(H\)-color and its physical local graph color. The two cases prove the asserted weak coloring.

The special common stereographic-chart theorem can achieve smaller factors \(12\chi(H)\), or \(4\chi(H)\) with centered macro hull. Here the price for not gluing the physical graphs into compatible global sheets is the larger constant; in return the hypotheses allow independent true distortions and outliers.

## An actual nonconsecutive-edge support, not captured by the canonical chain

Let \(p=e_0\) and \(n=(1,0,0,1)\). Other four simplex macros are the inverse stereographic images at \(p\) of \((0,\pm1/2,1/2)\) (macros 1,2), and \((\pm1/8,0,-1/4)\) (macros 3,4). The first pair have \(n\cdot p_i=1\), and the other pair have a strict gap. Edges \((1,3),(2,4)\) hit every old simplex facet but neither is present among macros 0,1,2.

At \(p\) use first-order tangent velocities proportional to \(s e_1\), for \(s=-4,-3,-2,-1,1,2,3,4\). Send all but two labels along the ordinary sphere chart with tangent argument \(\epsilon s e_1\); they satisfy \(n\cdot x<1\). For \(s=-2,3\), use the true sphere-section path
\[
 x=\frac{(1,2a,2b,2q)}{1+2q},\qquad
 a=\epsilon s,\quad b=0\ \text{or } b=\epsilon^2,\quad q=a^2+b^2 .
\]
It has norm one, retains the same leading velocity \(2s e_1\), and lies on \(n\cdot x=1\) identically. With \(b=0\) at both selected sites, the whole patch lies in the single physical three-flat \(x_2=0\). Alternatively take \(b=\epsilon^2\) just at \(s=3\); exactly one exception is needed because the ordinary circle spans its two-plane, the other lifted site extends it to dimension three, and this last site adds a fourth affine direction. In both cases the two selected nonneighbor, non-endpoint sites together with macros 1 and 2 form a genuine supporting tetrahedron (two independent leading tangent-axis differences and an independent macro chord). Thus neither the canonical edge chain plus its endpoint edge nor old \(H\) detects this particular pair; the actual polytope skeleton or the outlier star does. This example establishes a real extension in geometric hypotheses, not a lower bound on the numerical color constant.

## Replay

Run `node check.mjs`. Homogeneous integer cofactors enumerate every actual macro and fine facet, including nonsimplicial faces. A separate selector routine determines physical affine ranks, finds a largest inlier flat for each patch, projects that affine span isomorphically to at most three coordinates, and enumerates its actual hull faces to extract its true one-skeleton. Controls cover both nonconsecutive-pair examples and a full \(3\times3\times3\) velocity cube with six independently distorted face-center sites: **each** of its six patches genuinely needs an exception. In all, 144 actual cross facets and 122 repeated-macro witnesses are audited, along with 512 exact assertions. These controls do not assume that first-order planarity forces physical coplanarity.
