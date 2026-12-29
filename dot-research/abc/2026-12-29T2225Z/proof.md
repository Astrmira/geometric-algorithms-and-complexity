
# Precision-free sparse incidence on a convex-projection cylinder

## Statement

Let \(P\) consist of \(N\) distinct arbitrary real points in \(\mathbb R^3\), all lying on a common circular cylinder. The axis and radius may be arbitrary; there is no bound on numerical precision or vertical extent. Let \(\mathcal B\) be any family of open Euclidean balls of arbitrary centers and radii, with multiplicity allowed, such that every ball has at least \(c\ln N\) points of \(P\), for fixed \(c>0\), and every unordered pair of distinct points is contained in at most \(\Lambda\) balls. Then
\[
                 \boxed{|\mathcal B|\le \Lambda N^{1+o(1)}.}         \tag{1}
\]
The \(o(1)\) is uniform in the geometry and depends only on \(c\). More quantitatively, writing \(L=\ln N\), for sufficiently large \(N\),
\[
 |\mathcal B|
    \le \Lambda N\exp\!\left(O_c\!\left(
        \frac{L\ln\ln L}{\sqrt{\ln L}}\right)\right).                 \tag{2}
\]
The conclusion remains valid for a fixed finite number of cylinders, possibly with distinct axes, and more generally whenever each stock is contained in the extrusion of a strictly convex planar closed curve along a transverse line. This includes noncircular elliptic cylinders. Nothing here limits queries to a designated digit family, position of their centers, or a fixed radius. In this stock class it fully answers the unrestricted-precision low-pair-codegree obstruction proposed in C2 / main note 103.

The result is not a theorem about arbitrary free 3D stocks; its essential new ingredient is the strictly convex projected boundary, not the special radius law of the cylinder.

## 1. Reduce to equal-sized strict traces with pairwise overlap at most one

For large \(N\), put \(k=\lceil c\ln N\rceil\ge2\). Each ball trace can be shrunk to a true ball trace consisting of exactly \(k\) of its original points. Here is the argument including boundary ties. First lower its radius slightly, retaining every original interior hit and placing every originally nonhit strictly outside. The finite sample gives a positive perturbation allowance. Perturb the center within it to avoid all perpendicular bisector hyperplanes for pairs of distinct stock points. All distances are now distinct, so choose a radius between the \(k\)-th and \((k+1)\)-st distances (or past the farthest when \(k=N\)). The new trace is a subset of the original, so pair codegree does not increase. There is no required numerical precision for this perturbation, and no change in the stock.

Greedily retain one such ball, deleting any other trace sharing at least two points with it, and repeat. At each step at most \(1+\Lambda\binom{k}{2}\) balls are deleted including the chosen one, by charging one of its actual point pairs. Hence there is a subfamily \(\mathcal B'\) of size
\[
                   M'\ge M/(1+\Lambda\binom{k}{2}),                  \tag{3}
\]
whose distinct traces intersect in at most one point. For each two such balls, their exclusive points are strictly separable by a plane, by subtraction of their ball powers. If both ball centers are equal, the exclusive sets could not both be nonempty because the balls are nested; size \(k\) and overlap at most one exclude this degeneracy. In any event, the strict affine sign separation follows from the power difference.

## 2. The precision-free projected entropy input

Use the preceding package, strengthening main note 102. For completeness the exact consequence used here is the following.

Let \(\mathcal C\) be a family of \(M_0\) columns with pairwise planar strict separation of exclusive points. Each column has a marked point \(p_I(g)\) for each color \(g=1,\ldots,K\). For each column and each other column, suppose at most \(\eta K\) of its marked points belong to the other. Partition columns into groups \(J=f(I)\), within each of which there is one common affine projection \(X\in\mathbb R^2\), and common convex cells \(C_1,\ldots,C_K\) with the color-\(g\) marks projecting into \(C_g\). Assume every line meets at most \(\eta K\) cells. For uniform column \(I\), independent uniform color \(G\), and marked point \(P_*=p_I(G)\),
\[
 (1-h_2(11\eta))\log_2 M_0
       \le \log_2 N+ H(J\mid P_*,G)+O_\eta(1),\qquad 0<\eta<1/100.  \tag{4}
\]
In the preceding proof the additive constant can be bounded explicitly by
\(\log_2\lceil8/\eta\rceil+1\). Thus it is safe to let \(\eta\) vary with \(N\), subject to the stated conditions.

The key of (4) is a rank-balanced split of the common vertical order, with four middle reference columns. Outside the bounded bad-color sets, common marked points from opposite halves would create an impossible strictly increasing chain of four affine separator differences. The differences transfer signs within a convex cell not met by their zero line. All depth counts are ordinal, not metric. Refer to that package for the complete proof (the convex-cell version in its §6).

## 3. Angular partition tree, independent of spread and repeated angles

By an isometry take the cylinder axis to be the vertical coordinate \(Z\), and project to its circular boundary in the plane. Choose a cut angle not used by any stock point, and put the distinct projected locations in their cyclic order starting at that cut. Repeated projected locations are called one **angular class**; a class may contain an arbitrarily long vertical fiber of stock points.

Fix integers \(t\ge2,D\ge1\) with \(t^D\ge N\). Build a rooted ordered tree of angular classes. Every node containing more than one class splits into at most \(t\) consecutive nonempty blocks of classes, whose sizes differ by at most one. Nodes with one class are terminal. After depth at most \(D\) every class is terminal: the largest descendant class count is at most \(\lceil N/t^D\rceil=1\), by iterated ceiling. No geometric spacing or interval length enters this construction.

Each child block has an associated closed subarc of the circle spanning its first and last projected locations. Singletons give degenerate arcs. These subarcs of distinct children of a parent are disjoint, including endpoints, because the blocks contain distinct classes. If a line meets the convex hull of a closed subarc, it meets the subarc itself: a linear function vanishing on its convex hull is either zero at an arc point or has both signs on the arc, and the latter forces a zero by arc continuity. Every line meets the circle in at most two points. Consequently,
\[
 \text{every line meets the convex hulls of at most two child arcs
       of a fixed parent,}                                         \tag{5}
\]
including tangencies, degenerate arcs and arbitrarily narrow arcs. The same statement holds for consecutive subarcs of a strictly convex compact planar boundary.

Choose \(K\) an integer and \(\eta\) with \(K\ge 2/\eta\). The following deterministic rule (with arbitrary fixed ties) processes each ball in \(\mathcal B'\). Starting from the root, keep exactly its original hits in the current angular block.
* If the node has at least \(K\) occupied children, choose exactly \(K\) such distinct children, ordered by angle. In each, choose one marked hit. This is a projected-group ball.
* Otherwise, if the node has children, descend to a child containing the most hits.
* If the node is terminal (one angular class), handle the ball by the vertical-fiber rule below.

Every descent loses at most a factor \(K\) in retained hit count (it averages over fewer than \(K\) occupied children). If
\[
                          k/K^D\ge2                                \tag{6}
\]
then every terminal-rule ball has at least two actual hits in its single angular class. For large \(N\) we choose parameters satisfying even \(k/K^D\gg K\), so no query disappears by thinning or by integer rounding.

A ball reaching one class has there precisely all its original hits on one line (because all reductions were by projection blocks). Since its intersection with a line is an interval or empty, its at least two hits contain an adjacent pair in the stock's order on that vertical fiber. There are at most \(N\) such adjacent pairs across all fibers. The chosen subfamily has pair codegree at most one, so at most \(N\) balls can terminate in this way, regardless of how angular classes or vertical points were spaced. This is a separate direct charging argument and does not ask the entropy lemma to handle collinear traces.

## 4. The cylinder projection gives low-information groups

For every remaining ball \(\mathcal C\subset\mathcal B'\), the group label \(J\) states the current parent node and the ordered list of \(K\) chosen child indices. Mark colors are numbered by that same order. The projection is the common orthogonal projection to the cylinder's circle; the common cells \(C_g\) for this group are convex hulls of the chosen child arcs. By (5), every line meets at most two cells, at most \(\eta K\). Pairwise intersection of the original traces is at most one, so in every two columns at most one of the distinct marked hits of a column belongs to the other, also at most \(\eta K\). We have checked all hypotheses of (4), with no numerical control on the stock.

Crucially, given the actual marked point \(P_*\) and the depth of the parent, that parent is **unique**: the point's angular class has exactly one ancestor at this depth. It belongs to one selected child, which need not be separately encoded. The parent depth has at most \(D+1\) possibilities, and the ordered list of distinct child indices has at most \(t^K\) possibilities. Thus
\[
                  H(J\mid P_*,G)\le\log_2(D+1)+K\log_2 t.            \tag{7}
\]
We do not pay for the number of angular classes, global parent count, ratios of angular spacing, coordinate bits or heights. The conditional grouping counts are valid even though a marked point can be shared between many balls.

With \(M_0=|\mathcal C|\), combine (4) and (7):
\[
 (1-h_2(11\eta))\log_2 M_0
 \le \log_2 N+K\log_2t+\log_2(D+1)
                          +\log_2\lceil8/\eta\rceil+1.               \tag{8}
\]
If \(M_0=0\) there is no such term. Adding the at most \(N\) terminal balls, then using (3), gives the claim for the original family.

## 5. Uniform parameter choices and quantitative estimate

For the \(N^{1+o(1)}\) formulation alone, fix a small \(\eta\) and \(K=\lceil2/\eta\rceil\), then set \(t=\lceil N^{1/D}\rceil\) for an arbitrarily large fixed integer \(D\). The loss \(K^D\) is a constant, so (6) holds for sufficiently large \(N\). Divide (8) by \(\log_2 N\); the excess \((K/D+h_2(11\eta))/(1-h_2(11\eta))\) can be made arbitrarily small first by taking \(\eta\) small and then \(D\) large. The polylogarithmic factor in (3) is absorbed.

For (2), let \(L=\ln N\) and \(J_0=\ln L\). For sufficiently large \(N\), take
\[
 K=\lceil\sqrt{J_0}\rceil,\qquad \eta=2/K,\qquad
 D=\left\lfloor\frac{J_0}{2\ln K}\right\rfloor,\qquad
 t=\lceil N^{1/D}\rceil.
\]
Then \(\eta<1/100\), \(D\ge1\), \(K^D\le\sqrt L\), and \(k/K^D\gtrsim_c\sqrt L\gg K\), so (6) holds. Also \(h_2(11\eta)=O(\ln K/K)\) and
\[
             K\ln t=O(KL/D)
                         =O(L\ln J_0/\sqrt{J_0}).
\]
The explicit additive term in (8) is \(O(\ln D+\ln K)\). The entropy factor contributes the same size \(O(L\ln J_0/\sqrt{J_0})\) to excess \(\ln M_0-\ln N\). The factor \(1+\Lambda\binom k2\) from (3) contributes \(\ln\Lambda+O_c(\ln L)\), absorbed as claimed. Finite small \(N\) may be covered by the trivial pair count after shrinking to \(k\ge2\); the asymptotic assertion is for large \(N\).

For a fixed number \(b\) of cylinders (or strictly convex projection extrusions), give each stock point a predetermined single class assignment among them. Assign each query to one cylinder class containing at least \(k/b\) of its hits, and run the proof on each assigned subfamily and its assigned point stock. Equivalently apply the method directly with \(c/b\) and global \(N\) in the tree bounds. Restricting ball traces to assigned stock does not affect strict separability, angular terminal intervals, or codegree. Summing counts over the fixed classes preserves (1) and (2) with constants depending also on \(b\). For an affine extrusion of a strictly convex planar boundary, the affine projection along the extrusion direction gives the same angular-arc tree; vertical fiber line intervals and plane separation of ball-exclusive points are unchanged under this affine change of coordinates.

## 6. Relation to the general C2 problem

The geometric distinction is exact. The complete sphere/cylinder digit construction in note 108 already attains the full \(R\ln R\) strong-net leading constant using extremely small angular and axial separations. The present theorem shows that even allowing **all additional real balls on any such cylinder stock**, no low-codegree, polynomial-average-degree logarithmically rich incidence family is possible. This is no longer a restriction merely on note 108's designated canonical queries or its full-grid cardinality. It combines arbitrary precision, arbitrary thinning, arbitrary radial spectrum, and arbitrary centers.

No claim is made about arbitrary free 3D point sets, since their projections may lie throughout a two-dimensional region and line crossing of many convex cells is then possible. The missing unrestricted C2 question is still exactly whether sparse low-codegree/log-rich incidence and polynomial average degree can coexist on such general stock. A viable route must escape the common strictly convex projection, or fundamentally overcome the group-selection bound.

## 7. Exact geometric replay

The independent replay materializes rational unit cylinder directions
\[
                  (Y,Z)=((d^2-n^2)/(d^2+n^2),\,2nd/(d^2+n^2))
\]
with exactly ordered angular parameters \(n/d\). It establishes every direction lies literally on the unit circle. The axial coordinate is \(x/10\). For an actual ball of center \((a,b,c)/10\) and radius \(r/10\), the independent BigInt sign test clears denominators from the full three-coordinate squared Euclidean power:
\[
 (x-a)^2D^2+(10Y_{\rm num}-bD)^2+(10Z_{\rm num}-cD)^2-r^2D^2,
 \qquad D=d^2+n^2 .
\]
Negative means hit, including explicit rejection of zero-power boundary points.

Four banks contain 4,080 distinct actual labels and 382 actual ball queries. One bank has angular direction denominators of 441 bits and arbitrary tiny angular gaps; another has 240 genuine angular classes across 16 axial layers, with three actual points shared between adjacent spheres, and selects genuinely 208 distinct color cells on each projected group. A fourth bank exercises exact terminal-rule vertical fiber adjacency. The small finite banks use lower color thresholds to exercise the group-finding combinatorics rather than the asymptotic entropy bound. The separate preceding projected-order package tests the actual quantitative entropy rank cutoff.

Frozen totals: 96,825 literal sphere-power signs, of which 50 exact boundary zeros and 15,173 hits; 23 actual pairwise-overlap-at-most-one selected balls and 468,641 pair inventory entries; 1,904 exact lines (including chord and tangent cases), 361,572 literal circle-line signs and 767,796 child-cell crossing checks; 8 distinct projected groups across tested tree parameters, 6,680 marked points, 480 actual group mark-overlap checks, 21 descent checks and 10 terminal actual adjacent-pair charges. The rich 240-angle shared-sphere bank selects all 16 balls into one group for each of two tested 208-color tree parameters, with literal pairwise overlap at most one. Convex hull-line crossing of finite angular child sets is tested by exact min/max signs (the full arc assertion in the proof follows by continuity). Conditional parent determination and group inventories are verified for every selected marked point.

The replay operates on the actual arbitrary-radius open sphere traces, not on purported designated digit marks. The finite tests are mathematical regression controls; the theorem's asymptotic conclusion follows from the proof, not from sample growth.
