# All-dimensional CW filling for fully saturated repair overlap graphs

Let an actual convex affinely GP d-polytope, d≥3, have a fully saturated maximal-repair overlap component. By the established global theorem this component exhausts all true facets and gives a 2-coloring with p A and q B labels in every facet, p+q=d, p,q≥1. Each monochrome maximal face is a core and has link the boundary of an opposite-color simplex. This theorem concerns exact full saturation only, not arbitrary near-saturated graphs.

## 1. Canonical simple cycles

Write M_A,M_B for the counts of p-label A cores and q-label B cores, and f for true facets. A cores have q+1 incident facets; B cores have p+1. Hence f=(q+1)M_A=(p+1)M_B. The saturated overlap graph G has M_A+M_B nodes and f edges, is bipartite connected and has the previously proved girth at least six.

Consider a true primal face F with exactly p−1 A labels and q−1 B labels (d−2 labels). Its full link is a simplicial circle because F has dimension d−3. Every link edge has one additional A vertex and one additional B vertex: a facet containing F must reach the fixed color counts. Each link vertex a of A represents the A-core F_A+a, and similarly b of B represents B-core F_B+b. Link edges ab represent precisely the G-edges at facets F+a+b. This maps the link injectively to a simple alternating G-cycle. Distinct such F give distinct cycles because the intersection of their A-core labels is F_A and B-core labels is F_B (there are at least two distinct nodes of each color). Even when one of F_A,F_B is empty, the same intersection assertion holds.

Let C count these mixed d−2-label faces/cycles. Each true facet contains exactly pq such mixed faces, by deleting one A and one B label. Thus each G edge is in exactly pq of the cycles, and their total length is pqf. Of the true primal (d−3)-faces, the only other color counts contain a complete core of one color. Each A core has opposite link simplex boundary on q+1 vertices, giving binom(q+1,q−2)=binom(q+1,3) such faces containing it, and analogously for B. No face of size d−2 can contain two complete cores (same color would exceed p/q, opposite color would require d labels). Consequently
  C=f_{d−3} − M_A binom(q+1,3) − M_B binom(p+1,3),
with the conventional zero binomial if necessary.

## 2. Full-dimensional proof of the simply-connected two-dimensional filling

Use the usual barycentric dual regular CW cell decomposition of the actual simplicial boundary S^{d−1}; a primal face of dimension i has a dual cell of dimension d−1−i. For a maximal monochrome A core of dimension p−1, its dual cell is combinatorially a q-simplex because its primal link is a simplex boundary on q+1 vertices. B core dual cells are p-simplexes. All these core cells intersect only in the old dual 0-cells of true facets: two cores of one color cannot coexist in any primal face, while an A and B core can only coexist in a full facet. Every dual 0-cell lies in exactly these two core cells, and every dual 1-cell (a true primal ridge) lies in exactly one core cell (deleting one vertex from a facet leaves precisely one complete core).

Let U be their union, including all boundaries. Each core simplex can be strongly deformation retracted to its star-shaped tree from centroid to all vertices, fixing the vertices. Explicitly in barycentric coordinates lambda_i, let t be the maximum coefficient minus the second-largest coefficient. If t>0, send the point to (1−t) times the centroid plus t times the vertex of unique largest coefficient; if t=0 send it to centroid. This continuous map fixes every radial arm; straight-line homotopy inside the model simplex gives the strong deformation retraction. Use any cellwise homeomorphism to the simplex. Since these dual core cells intersect only at fixed vertices, the retractions patch. The resulting tree-union graph is G subdivided at the old true-facet dual vertices, which each have degree2.

Form Y from the full dual 2-skeleton by adjoining all complete core dual cells (possibly of dimensions larger than 2). It is simply connected: the dual 2-skeleton has the same fundamental group as S^{d−1}, and adding cells of dimension≥3 cannot change that group. The cells of Y consist of U together with precisely the mixed-face dual polygonal 2-cells of Section 1: all dual 0/1-cells belong to U, and a dual 2-cell belongs to U iff its primal d−2-label face contains a full core. Attach the remaining disks to U along their original attaching loops. Homotoping these loops through the core-cell retraction and then retracting U gives a homotopy equivalent CW complex X, obtained from G by gluing one disk along each canonical mixed-face cycle. Indeed each original dual 1-cell in such a polygon was in the dual cell of the unique added-color core, so replacement by its two radial arms and suppression of old degree2 vertices gives exactly the cycle in Section 1. This repeats the actual attaching-map argument of the d4 theorem, now retaining higher-dimensional core cells in Y to avoid the false assertion that the dual 2-skeleton of a higher-dimensional simplex is contractible.

Thus X is a simply connected finite two-dimensional CW complex. Its Euler characteristic is M_A+M_B−f+C. Therefore
  beta_2(X)=C−f+M_A+M_B−1≥0,
and X is homotopy equivalent to a wedge of that many 2-spheres (integral H2 free, Hurewicz/Whitehead). The canonical cycles generate the entire integral graph cycle lattice; no field-only claim is needed.

## 3. Dimension-only upper bound on overlap girth

Combine C≥f−M_A−M_B+1 with the length sum pq f:
 mean canonical cycle length = pq f/C
   < pq / [1 − 1/(q+1) − 1/(p+1)]
   = pq(p+1)(q+1)/(pq−1).
The denominator is positive because d≥3,p,q≥1. In particular the actual saturated overlap graph has a simple cycle of even length strictly below this dimension-dependent bound, regardless of n. This is an obstruction to realizing arbitrary high-girth biregular graphs as the fully saturated geometry. In d4 balanced p=q=2, the sharper prior exact χ=n and short-cycle abundance hold; no assertion χ=n in arbitrary d is made.

For p=1 or q=1 the already-proved inscribed obstruction excludes actual inscribed saturation, but this topology remains valid for any actual convex GP polytope with the stated saturation. Neither general near-saturation nor free H16 closure follows.
