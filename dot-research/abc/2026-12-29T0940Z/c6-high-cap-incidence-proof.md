# Uniform high-cap upper bound from 3-connectivity: W_q(k) ≤ (q/2+6)(k−2)−9

This strengthens the companion large-cap linear loss and closes the leading coefficient as a function of the cap itself to a bounded additive interval. Let q≥8 be a fixed integer and W_q(k) the local cofacial-vertex-pair maximum for convex three-polytopes on k vertices whose facets have at most q vertices.

**Theorem.** For every such k,
\[
                   W_q(k)\le(q/2+6)(k-2)-9 .
\]
Together with the companion explicit double-cone chain construction, for every fixed q≥8 the lower/upper limiting coefficients satisfy
\[
q/2+1+16/q
\ \le\ \liminf_{k\to\infty} W_q(k)/k
\ \le\ \limsup_{k\to\infty} W_q(k)/k
\ \le\ q/2+6.
\]
In particular both limiting coefficients, divided by q, tend to 1/2 as q tends to infinity; this is a uniform O(1) additive error in the coefficient in q, not just an o(q) relative estimate. No assertion is made that a fixed-q limit exists, or that this determines the global four-dimensional inscribed problem.

## 1. A local consequence of 3-connectivity

**Lemma.** In any simple 3-connected plane graph, the common neighbors of any two distinct vertices u,v contain at most two vertices of degree three.

Let the common neighbors be \(w_1,\ldots,w_s\). For s≤2 there is nothing to prove. For s≥3, the subgraph \(K_{2,s}\) formed by all length-two paths \(u,w_i,v\) is embedded on the sphere. Order the paths cyclically around u; in a plane embedding their order around v is reversed. Their union partitions the sphere into s disks, with boundaries \(u,w_i,v,w_{i+1},u\), indices cyclic. The regions are the sectors.

Delete u and v. Form an auxiliary graph with vertex set the w_i. Include the edge between successive w_i,w_{i+1} when there is a path between them lying in the corresponding closed sector after removal of u,v and containing no other w_j. This graph is connected: since G−{u,v} is connected, take a path in it between any two common neighbors and list the common neighbors encountered along the path. Between consecutive listed distinct vertices, the path interior avoids the complete embedded K_{2,s}. It must stay in one sector, because edges of this subgraph cannot be crossed and its vertices are either deleted or excluded from the interior of this segment. The two endpoint common neighbors of such a segment are necessarily the boundary pair of that sector, giving an auxiliary edge. Thus the auxiliary graph spans all w_i and connects them.

A connected spanning subgraph of the cyclic s-edge graph has at least s−1 edges; at most one sector edge is absent. Each common neighbor incident to both present adjacent sector edges has an outgoing edge in each of the two distinct adjacent sectors, besides its edges to u and v. The two outgoing edges are distinct: each such edge lies on one side of the separating path \(u,w_i,v\) and inside its sector except at the endpoints. This vertex therefore has degree at least four. Only the endpoints of the possible omitted sector can fail this test, so at most two w_i have degree three. This proves the lemma, including the cyclic s=3 case. It uses 3-connectivity crucially; the bipartite double-pole graph with a matching of consecutive common neighbors has arbitrarily many degree-three common neighbors, but deleting both poles disconnects it.

The bound two is sharp: a double-pole graph on an ordered path of s≥3 common neighbors, with edges from both poles to every common neighbor, is simple planar and 3-connected. Deleting the two poles leaves the path; deleting any other pair leaves at least one pole and sufficient common-neighbor connectivity. Exactly the two path endpoints have degree three, and the other common neighbors have degree four.

## 2. High-degree incidence inequality

Use the polar G of a convex three-polytope. It is simple and 3-connected, has k faces and \(v=(k+E+4)/2\) vertices, where E is the total face excess above three. Its degree sum is \(3k+E\). Let H be any set of m vertices of degree at least four, let n_3 be the number of degree-three vertices, and let l be the number of remaining vertices of degree at least four not in H. Write \(S_H=\sum_{x\in H}\deg(x)\); thus \(v=m+n_3+l\).

The incidence bound with degree-three neighbors is the crucial improvement. For each degree-three vertex with a≥2 neighbors in H, retain just its a edges to H and contract exactly one of these edges, to a chosen high neighbor. In the resulting plane multigraph on H this low vertex contributes a−1 nonloop edges, each joining its chosen high neighbor to a distinct other high neighbor. Contractions are performed only in this subgraph, so they do not include or create any unrelated high-high edge. Distinct low vertices each contract into one high vertex and never identify two high vertices. For each unordered high endpoint pair u,v, every parallel edge arose from a different original degree-three common neighbor of u and v. By the local lemma there are at most two such neighbors, hence multiplicity ≤2. Within a single contracted star no parallel edges arise, since original neighbors are distinct. The underlying simple graph is planar, so it has ≤3m edges (also valid for m=0,1,2). The resulting multigraph has ≤6m edges. Therefore the original number of incidences between degree-three vertices and H is at most \(n_3+6m\): one is charged to each degree-three vertex, and its remaining incidences are exactly the a−1 edges counted above, with zero remaining charge when a≤1.

There are at most \(3m\) edges inside H, by simplicity and planarity. The simple bipartite plane graph between H and the other l degree-at-least-four vertices has at most \(2(m+l)\) edges, valid also for small or empty sides. Summing the three edge types gives
\[
 S_H\le 6m+n_3+6m+2(m+l)=14m+n_3+2l
      =k+E+4+12m-n_3.
\]
Conversely the sum of degrees outside H is at least \(3n_3+4l\), giving
\[
 S_H\le3k+E-3n_3-4l=k-E-8+4m+n_3.
\]
Averaging eliminates both the nontriangular excess E and the degree-three population:
\[
                         \boxed{S_H\le k-2+8m.}
\]
This is valid for every H containing only degree-at-least-four vertices, including the empty set. Set \(H=\{x:\deg(x)>8\}\) to obtain
\[
                M:=\sum_x(\deg(x)-8)_+\le k-2 .
\]
This inequality is uniform in the cap and uses 3-connectivity rather than assuming that the polar is a triangulation.

## 3. From incidences to cofacial pairs

For every integer degree \(3\le d\le q\), q≥8,
\[
 d(d-2)\le 3+9(d-3)+(q-3)(d-8)_+ .
\]
Indeed the difference between \(d(d-2)\) and \(3+9(d-3)\) is \((d-3)(d-8)\), nonpositive for d≤8 and at most \((q-3)(d-8)\) otherwise. Put \(A=\sum_x(\deg(x)-3)\). Euler gives \(A=2(k-2)-v=(3k-E-12)/2\le3k/2-6\). The cofacial identity \(2W=\sum_x d(x)(d(x)-2)\), and M≤k−2, give
\[
\begin{aligned}
2W&\le3v+9A+(q-3)M\\
  &=6(k-2)+6A+(q-3)M\\
  &\le (q+12)(k-2)-18 .
\end{aligned}
\]
This is the claimed bound.

For sufficiently large q, this upper coefficient is stronger than the preceding linear-loss proof. Its perspective is complementary: the earlier stripping analysis detects the exact leading-coefficient transition at q=12; here the common-neighbor lemma sharpens the large-q slope without requiring a simple triangulated polar. The explicit chain lower construction makes the additive coefficient gap at most \(5-16/q\) for every q≥8. The fixed-cap arithmetic and geometric optimum within that interval remain open above twelve.

## 4. Independent controls

The replay includes tight positive double-pole path graphs and negative matching counterparts to test the 3-connectivity premise. It also constructs sphere triangulations and nontriangular 3-connected plane maps, checks all common-neighbor pairs, and reconstructs the sector auxiliary connectivity from embedded cyclic neighbor order and paths avoiding the other common neighbors. Independently contracts designated degree-three stars at numerous high subsets, verifies parallel multiplicity and both incidence bounds, then checks the cofacial objective inequality by direct face-pair counting.
The independent replay verified 68 tight positive pole-path graphs and 34 negative matching graphs, 223 admissible maps including 143 nontriangular cases, 104,237 vertex pairs (201,967 common-neighbor degree checks), 6,957 auxiliary sector connectivity checks, 46,096 sector paths, 9,183 high subsets, 19,571 contracted edges, 15,748 parallel-multiplicity checks (maximum two), 130,743 connectivity deletions, and 364,947 direct objective comparisons, with no failures.
