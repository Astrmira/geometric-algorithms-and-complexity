# Addendum: weaker facet coloring permits fewer signs, including a half-sized independent set under a single filling simplex

The graph chromatic bound of addendum-fill-coloring.md can be improved for the actual C6 objective of avoiding full facets. In particular a single filling simplex gives a weak two-coloring of all surviving 2-faces, *even if the graph is nonbipartite*.

## 1. Statement and proof

Use the same assumptions and construction: an odd-2-face hitting set \(S\), defect nerve cycle z with filling \(\tau\) of m simplices, generic radial filling hyperplanes \(H_1,\ldots,H_m\), edge intersection parity a, and vertex bit b satisfying \(b(u)+b(v)=1+a(uv)\) over \(\mathbb F_2\). When the defect is zero, the previous bipartite construction applies directly.

For \(m\ge1\), choose any t of the hyperplanes to **omit** from the color assignment, \(0\le t\le m\). Color each remaining vertex by b and the signs on the \(m-t\) retained hyperplanes. Then every surviving 2-face having more than \(2t\) vertices is nonmonochromatic. More locally it suffices that it have more than twice the number of omitted hyperplanes which actually cross its boundary edges.

Indeed suppose every vertex of such a convex polygon has the same color. Its b bits agree, so \(a(e)=1\) on each of its boundary edges. For each edge at least one filling simplex intersects its radial arc, giving a crossing of that simplex's linear hyperplane. Both endpoints are strictly on the same side of every retained hyperplane because their retained color signs agree. Therefore every polygon edge must cross at least one omitted hyperplane. But a single hyperplane crosses at most two boundary edges of a convex polygon: its restriction to the affine plane of the polygon is a line, whose intersection with the closed polygon is a convex interval with two endpoints (or empty); by genericity no polygon vertex lies on the hyperplane. The polygon plane cannot be contained in it since already no surviving graph vertex lies on that hyperplane. Radial identification preserves the sign crossing, as the original edge is a straight convex combination of endpoints before radial normalization. The t hyperplanes can therefore cross at most \(2t\) distinct boundary edges altogether, contradiction.

If every facet disjoint from S contains a surviving polygonal 2-face with more than \(2t\) vertices, this is a weak facet coloring of those vertices: every such facet is nonmonochromatic, and facets meeting S are automatically avoided by all its color classes. The color count is at most
\[
B_t=\begin{cases}
2,&m=t,\\
4\displaystyle\sum_{j=0}^{D-1}\binom{m-t-1}{j},&m>t,
\end{cases}
\]
where D is the effective ambient dimension of the retained central hyperplane arrangement (at most d, or at most \(d-q\) if their filling simplices share q independent labels). Thus \(\alpha(P)\ge\lceil(n-|S|)/B_t\rceil\).

Since all surviving 2-faces are even polygons (and in particular have at least four vertices), \(t=1\) is always allowed whenever \(m\ge1\): every surviving facet contains at least one such 2-face. For larger t the displayed rich-polygon condition can be checked geometrically or by the more local crossing-count criterion. This bound concerns polygon and facet weak coloring, not the edge chromatic number.

## 2. In particular: a half-sized class for the single-simplex defect

When m=1, omit the sole hyperplane, using **b alone**. No surviving polygonal face can be monochromatic, because it has at least three boundary edges and any monochromatic face would require every one of them crossed by a single linear hyperplane. Thus
\[
\boxed{\alpha(P)\ge\lceil(n-|S|)/2\rceil
\quad\text{if the defect class has a one-simplex filling}.}
\]
This applies for an arbitrary-size hitting S, even in cases where the full first homology and defect class are nonzero and the graph itself may need three or four colors.

In particular if \(|S|\le d-1\), this bound always holds. For \(|S|\le d-2\), the earlier nerve vanishing suffices. If \(|S|=d-1\), either the nerve has zero \((d-3)\)-cohomology or it is the boundary of the simplex on S as in addendum-minimal-S.md. A nonzero defect then has the boundary of that full simplex as representative and one filling simplex; a zero defect is bipartite. This improves addendum-minimal-S.md's graph-color-derived bound by a factor of two for the actual facet independence objective, while its graph-coloring and simplicial classification remain valid stronger graph information.

The sharpness of this half-sized *facet* bound is not asserted; for the simplicial equality case the earlier exact value \(n-2\) is much larger. The result is nevertheless a direct nonsimplicial obstruction to a high-transversal family with a one-simplex defect or bounded small odd-face hitting number.

## 3. Exact geometric controls

The replay extends the actual rational filling controls of addendum-fill-coloring.md. In all 28 filling banks, for each surviving 2-face and each actual filling hyperplane, it counts boundary edges with endpoints on opposite sides using exact rational sign vectors and verifies the count is at most two. It checks the weak polygon color assignment after omitting the first hyperplane sign in every bank, uses b alone whenever the face size exceeds twice m, and verifies the largest weak color class contains no entire actual facet. In the 25 single-simplex filling banks it checks the half-sized independent-class bound directly. These are in addition to the true graph parity/intersection verifications of the underlying filling construction.
