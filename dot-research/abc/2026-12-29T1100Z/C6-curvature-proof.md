# Finite-loss restrictions for caps eleven and twelve

The leading coefficients of caps eleven/twelve are already sharp by the width-six labeled-strip constructions. This note concerns their unresolved bounded additive loss and gives stronger necessary residue profiles, **not exact eventual values**.

Use the simple 3-connected plane polar G of a convex three-polytope with k≥13 faces, maximum degree q∈{11,12}, and total face excess E. Define
\[
 R(d)=6-\max(3,\lceil d/2\rceil),\qquad
 R_\Sigma=\sum_{d=4}^{q}R(d)n_d.
\]
The earlier core argument gave \(R_\Sigma\ge12-6E\). We strengthen this to
\[
 \boxed{R_\Sigma\ge
 \begin{cases}12-3E,&0\le E\le2,\\12-5E,&E\ge3.\end{cases}}
\]
We further exclude certain curvature-tight profiles, stated in Section 3.

## 1. Structural facts about facial augmentation

The polar faces are simple cycles, and their boundary cycles are induced: if an edge joined two nonconsecutive boundary vertices, it would lie in the complementary disk of that face. Its endpoints split that disk into regions attached to the two nonempty boundary arcs. Deleting them would separate the remaining vertices on those arcs, contradicting 3-connectivity. Thus all diagonals of each facial polygon are missing edges. Distinct faces of a convex polytope intersect in a common face, in particular at most an edge; this guarantees that triangulating separate faces by fans does not accidentally introduce duplicate diagonals. We may augment each nontriangular face by a fan from any chosen boundary vertex and use exactly E added edges.

Let t be the number of original degree-three vertices promoted by augmentation to degree ≥4, and let t_3 be the number among these having degree three after stripping all degree-three vertices of the augmented sphere triangulation. The stripped core is a simple sphere triangulation on at least five vertices since k≥13: if the stripped core were K4, at most one independent removed vertex could have occupied each of its four triangular faces, so the augmented sphere had at most eight vertices and twelve faces. Its degree-three vertices are therefore independent. All original degree-at-least-four vertices survive stripping, and their retained degree is at least \(\max(3,\lceil d/2\rceil)\). Thus their actual curvature contributions \(6-d'\) are at most R(d). The promoted vertices contribute at most \(3t_3+2(t-t_3)=2t+t_3\). Every promoted vertex has at least one added edge incident; added edges remain in the core, where at most one endpoint can have degree three. Therefore t_3≤E, t≤2E, and promoted curvature is at most 5E. Since total core curvature is 12, \(R_\Sigma\ge12-5E\).

The sharper small-E restriction follows from a less obvious fact about all-low facets.

## 2. No all-degree-three nontriangle when E≤2

Suppose E≤2, and consider any nontriangular polar face all of whose vertices originally have degree three. In each contradiction below the indicated facial fans are valid by Section 1. The surviving core has at least five vertices, so it has minimum degree three and independent degree-three vertices.

* If E=1, the sole nontriangle is a quadrilateral. Add either diagonal. Its two endpoints are promoted to degree four; each is adjacent to both other vertices of the quadrilateral, which remain degree three and are stripped. Each endpoint would be left with retained degree at most two, impossible.
* If E=2 and the sole nontriangle is a pentagon with cyclic vertices 0,1,2,3,4, add the fan diagonals from 0 to 2 and 3. Vertices 2 and 3 are promoted to degree four, and lose respectively their still-degree-three neighbors 1 and 4. Their retained degrees are at most three, hence equal to three, although the two retained vertices 2 and 3 are adjacent. This is impossible.
* If E=2 and the faces are two quadrilaterals, let u,a,v,b be the cyclic list of one all-low quadrilateral and add its diagonal uv. If the other quadrilateral contains an original high vertex, add its diagonal through that high vertex. This can promote at most one original low vertex besides u,v. If neither a nor b is promoted, at least one of u,v was not incident to the second added edge, remains augmented degree four, and loses both a,b. If one of a,b is promoted, then neither u nor v can gain another edge from the second diagonal, so both are augmented degree four and lose the other unpromoted opposite corner. Each has retained degree at most three but they are adjacent in the core. Both alternatives are impossible.
* If E=2 and both quadrilaterals are all-low, their closures intersect in either nothing, a vertex, or an edge. For disjoint faces choose any diagonal in each; one promoted endpoint loses both opposite degree-three vertices. For a shared vertex choose the diagonals both avoiding that shared vertex; again an endpoint in the first quadrilateral loses both opposite degree-three vertices. If they share edge uv and the first cyclic face is u,v,a,b, choose in both quadrilaterals the diagonal from u to its opposite corner. The first opposite corner a is promoted to augmented degree four and loses both v and b, which remain degree three. Every case contradicts the core minimum degree.

Therefore each nontriangle for E≤2 has an original degree-at-least-four vertex. Choose each face's fan from such a vertex. Every diagonal has a high endpoint, so t≤E. The promoted curvature contribution is at most 3t≤3E. Total core curvature 12 gives \(R_\Sigma\ge12-3E\), as claimed.

A useful further obstruction for E=3 is that a pure degree-three-or-q polar must have at least two all-low nontriangular faces. If all faces contain high vertices, choose all high-centered fans and t≤3. If exactly one all-low face occurs, choose a fan from some low pivot there and high-centered fans elsewhere; then t≤E+1=4. Purity at q=11/12 means old high vertices contribute nonpositive core curvature. Thus reaching 12 would require all four promoted vertices to have retained degree three. But at least one added diagonal in the all-low face joins two promoted vertices, which are retained and adjacent, contradiction. This does not exclude the still-unresolved cases with at least two all-low nontriangles.

## 3. Curvature-tight profiles with only small anomalies

Suppose \(0\le E\le2\), \(R_\Sigma=12-3E\), and every original intermediate-degree vertex (degree different from both three and q) has degree 4, 5 or 6. In the high-centered augmentation used above, all inequalities must be equalities: t=E, each promoted vertex has retained degree three; each original high vertex has retained degree exactly \(\max(3,\lceil d/2\rceil)\). All promoted vertices each meet exactly one added edge, since each of the E edges had at least one high endpoint and t=E distinct new low promotions. Thus each promoted vertex has augmented degree four and core degree three. All original intermediate vertices also have core degree three. All other core vertices, corresponding to original degree-q vertices, have degree six.

The augmented triangulation is obtained from its stripped core by stacking some core faces, one point per selected face. This follows from the independence of removed degree-three vertices; each removed star fills one independently replaced triangular face. For a core vertex of degree r and augmented degree \(\tilde d\), the number of incident unstacked core faces is \(2r-\tilde d\).

If E>0, choose a promoted vertex. It has core degree three, augmented degree four, so exactly two of its three incident core faces are unstacked. They share its edge to a neighbor w. Because degree-three core vertices are independent, w has core degree six and was originally regular degree q. Its augmented degree is at least q, so it can have at most \(12-q\le1\) unstacked incident core faces. The two shared unstacked faces contradict this. Hence this entire tight family with E>0 is impossible.

If E=0, the same argument excludes every such tight profile containing an original degree-four vertex. For q=12 it also excludes degree five: a core degree-three, augmented degree-five vertex has its single unstacked face adjacent to two degree-six core regular vertices, whose augmented degree12 forbids any unstacked incidence. Consequently for q=12 with E=0 and only small anomalies the tight profile can only have degree-six anomalies.

## 4. Improved residue floors

The polar loss is
\[
 D=(q-2)E+2\sum_{d=4}^{q-1}(d-3)(q-d)n_d,\qquad
 4W=3(q+2)k-12q-D.
\]
As before E≡k modulo two and
\[
 \frac{(q-6)k+4q+(q-2)E}{2}-\sum_{d=4}^{q-1}(q-d)n_d
                  \equiv0\pmod{q-3}.
\]
Combine this congruence with the improved curvature floor and exclude the tight small-anomaly profiles in Section 3. Exhausting the fixed finite nonnegative loss boxes up to D=180 gives the following **necessary lower bounds on the loss**, not realizability assertions:

For cap eleven (residue modulo 16):
\[
(36,51,66,57,60,27,50,57,68,51,50,41,60,59,66,41).
\]
For cap twelve (residue modulo six, the true period of the degree congruence plus parity):
\[
(56,66,80,66,68,30).
\]
The remaining candidate profiles at these minima are recorded in the independent replay. In every residue the arithmetic-constrained minimum lies strictly above the naive single-anomaly congruence optimum. In particular the old candidate E=2 pure degree-three/eleven loss eighteen is eliminated, as are the E=1 curvature-tight three-degree-four profiles and the E=2 two-small-anomaly profiles at the relevant residues. Determining which, if any, of the new minimizers are geometrically realizable is the next step; we do not claim that they all are.

## 5. Independent checks

The replay independently enumerates all loss profiles in the displayed box, constructs actual facial fans of sampled 3-connected nontriangular plane graphs, verifies the chordless boundaries, promoted/core degree and curvature charges, and tests the E≤2 all-low impossibility and E=3 purity conditions. This is a finite independent control of the structural proof, not a replacement for it.
