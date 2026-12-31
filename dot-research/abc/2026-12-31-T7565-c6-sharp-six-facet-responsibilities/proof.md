# C6: sharp hereditary incidence and the optimal six responsibilities on velocity faces

Let \(K\) be a full-dimensional convex three-polytope with a finite stock of distinct labels inside or on it, containing its vertices. Each genuine two-dimensional facet \(F\) includes all stock labels lying on it, not just the vertices. For any \(u\) selected labels \(U\) set
\[
             I(U)=\sum_F(|F\cap U|-1)_+ .
\]
The **exact maximum** over such stocks is zero for \(u=0,1\), two for \(u=2\), and \(6u-12\) for every \(u\ge3\). In particular, one may exempt at most one label per facet so that every label is responsible (nonexempt and incident) on at most **six** facets. Six is the smallest universal integer even for simplicial honest convex three-polytopes with only genuine vertex labels. This improves the earlier 24 in the local C6 face-responsibility argument, without requiring any cap on collinear or coplanar labels. This alone does not settle the unrestricted four-polytope weak-coloring question.

## One planar contraction

Discard facets with fewer than two selected labels. On the boundary sphere of \(K\) place a temporary node in the relative interior of each remaining facet and connect it to every selected label on that face. This incidence graph is planar: choose a generic temporary node not on a line through two of its finitely many incident sites, and use straight spokes within the facet. Different faces contribute disjoint interiors, and faces agree on edge and vertex sites. Stock-interior or unused vertices may be drawn separately as isolated nodes.

Contract one spoke per remaining facet, to an arbitrarily chosen incident selected label. No two selected labels are identified, and no loops result, because no face has repeated labels. The resulting planar multigraph on \(U\) has exactly \(I(U)\) edges. A pair of distinct selected labels can contribute at most two parallel edges: an individual face contributes at most one to that pair, and in a convex three-polytope at most two distinct facets contain both labels. Indeed, two distinct facets sharing those points share a nontrivial segment in an old edge, and any such edge belongs to just two facets. Thus for \(u\ge3\) simplification and the planar edge bound give \(I(U)\le2(3u-6)\). For two sites there are at most two edges, and fewer than two sites contribute nothing.

## Matching exemptions and tightness

For a label \(a\) denote its facet degree by \(d_a\). Demand \((d_a-6)_+\) distinct exemptions on its incident facets, capacity one per facet. For any set \(T\) of labels of positive demand,
\[
             \sum_{a\in T}(d_a-6)
               =\sum_F|F\cap T|-6|T|
               \le \#\{F:F\cap T\ne\varnothing\}.
\]
The inequality follows directly from \(I(T)\le6|T|\). It also implies Hall's condition for any partial set of duplicated demand copies, since each copy of the same label has the same neighbors. Therefore all exemptions can be assigned; unused facet capacity may exempt any arbitrary incident label. Every label has responsibility load at most six.

Take a simplicial convex three-polytope with \(u\ge4\) old vertices and put a new stacked apex past every one of its original triangle facets. This can be done one old facet at a time, keeping the other unprocessed original facets. Equivalently, with the origin interior, move each facet barycenter slightly outwards radially, taking one sufficiently small common movement: the proposed three triangles above each original face have all outsider old vertices and all centers of different original faces strictly behind them by continuity; the third old vertex of the same original face lies strictly below the tilted triangle. These triangles tile a closed sphere (or use the usual sequential stacking argument), hence give exactly the boundary combinatorics. Rational initial stocks permit rational moves.

Select \(U\) to consist of precisely the original vertices. Every new hull triangle contains exactly two old endpoints and one new apex. There are \(3(2u-4)=6u-12\) such triangles, yielding equality. Simplicial stocks exist for every \(u\ge4\) (e.g. stacking from a tetrahedron). To attain six when \(u=3\), take three old vertices of a fully stacked tetrahedron: each of their three pairs is incident to two new triangles with different apices, all distinct as faces. Two vertices of any old edge attain two, and the small zero cases are automatic. For \(u>12\), \(6u-12>5u\). Each new triangle in the sharp construction contains two old labels and can exempt at most one, so at least one old label must be responsible on more than five facets in any assignment.

## C6 consequence and exact control

In the earlier one-step graph-free face-charging argument, a tangent face normal can expose at most three external macros; consequently the two-dimensional-face component of a label's forbidden macro list now has size at most \(18\), not \(72\). This consequence retains the other hypotheses of that particular argument and does not by itself handle arbitrary higher-order paths on a velocity edge.

Run `node check.mjs` with no dependencies. Exact homogeneous-integer cofactors enumerate every true facet of seven rational stacked stocks, with old vertex counts 4,5,6,8,12,13,17. All proposed stacks are verified against actual supporting inequalities, not inferred by combinatorics alone. A separate augmenting-path matching audits feasibility with load 6 and infeasibility with load 5 in the 13- and 17-vertex old stocks. Exhaustive small subsets, old-vertex subsets, mixed-site samples, and a 27-label cube grid with actual edge and interior labels give 38,793 assertions. The finite controls validate implementations; universal sharpness follows from the construction and contraction.
