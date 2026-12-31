# A1: universally logarithmic exact greedy hops on planar Euclidean stocks by separator closure

## 1. Result and scope

For every finite set of n distinct sites in the real Euclidean plane (or in an affine plane embedded in any Euclidean space), there exists an undirected graph on those very sites, with O(n log(n+1)) edges, such that for EVERY real query q and EVERY start label, ordinary strict best-neighbor greedy navigation reaches a true nearest site in O(log(n+1)) hops. The bounds have no dependence on coordinate aspect or general position, and all ties among best improving neighbors are allowed. Extra edges are not required to be straight-line noncrossing; the initial graph alone is planar. This is an exact nearest result, not just λ approximation.

The graph-theoretic part is more general: let H be any connected planar graph and assign arbitrary fixed real scores to its vertices. Its separator closure below has O(n log(n+1)) undirected edges, retains H, and every strictly score-improving BEST-neighbor path has O(log(n+1)) steps. If a given score family has the property that all strict H-sinks are globally good, the same is true of the closure. This path result is independent of numerical geometry. In the application, H is the strong Voronoi-adjacency graph and scores are actual squared query distances.

This is a **hop and storage theorem**. A row may contain many neighbors, and scanning every row in full is not bounded by O(log n) scalar comparisons; no high-dimensional analogue, practical ANN speedup or benchmark is claimed here. The previous radial-shell ANN theorem pays for uniform one-step true-excess contraction, while this construction accelerates multistep best-neighbor routes by recursive separators. The external ingredient is the classical planar separator theorem. We use its statement explicitly and independently give the greedy phase and total-edge charging proofs.

## 2. Base planar graph is exact for all real queries

Let P be the plane stock. For each site x, its closed Voronoi cell V_x is the convex polyhedron
    {q: 2(q−x)·(y−x)≤||y−x||² for all y∈P\{x}}.
It has nonempty interior because x is strictly closer to itself than all other distinct sites. Take H to contain x–y exactly when V_x,V_y share a facet of positive relative length, equivalently a point on their pair bisector strictly closer to both than every other original label. For any two different y,z distinct from x, their bisector supporting lines relative to x cannot be identical: the halfspace equation is (y−x)·(q−x)=||y−x||²/2, whose normal and offset identify y−x uniquely. Thus at a relative interior point of a facet of V_x the corresponding label y is unique. For a full-dimensional polyhedron the nonredundant facet halfspaces determine it. Consequently if q lies outside V_x, it violates at least one facet halfspace, yielding an H-neighbor y that is strictly closer than x. If q lies inside V_x, x is an actual nearest. This gives the exact-sink property with no genericity assumption, including collinear stocks, cocircularities, and real query ties.

The graph H is planar. For each shared positive-length facet, choose a point in its relative interior and join it to the two incident sites by line segments inside their convex cells. Aside from their site and chosen facet endpoints, these segments stay strictly in the respective cell interiors. Inside one cell two outgoing segments toward distinct facet interiors cannot overlap along one ray, because a ray from the interior site exits the convex cell at a unique first boundary point. They have no other intersections. Different cells have disjoint interiors; distinct relative facet interiors do not overlap. This realizes a topological planar embedding of the simple graph H, sufficient for the separator theorem. (The straight-line strong Delaunay graph is another familiar embedding, not needed for the argument.) H is connected: for any destination site p use q=p; at every non-p vertex the exact-sink property supplies a strictly closer H-neighbor, and finite strict descent must end at p (the unique zero-distance label). For queries off the affine plane, project orthogonally: squared distances all acquire the same perpendicular term, which preserves every comparison.

## 3. Hierarchy and closure

Use Lipton–Tarjan's planar separator theorem: every m-vertex planar graph has a vertex separator S of at most 2√(2m) vertices whose removal leaves connected components with at most 2m/3 vertices. Source: R. J. Lipton and R. E. Tarjan, *A Separator Theorem for Planar Graphs*, SIAM Journal on Applied Mathematics 36(2), 177–189 (1979), [DOI](https://doi.org/10.1137/0136016), [authors' paper mirror](https://www.cs.princeton.edu/courses/archive/fall06/cos528/handouts/sepplanar.pdf). We use just the existence statement, not the implementation bound.

Recursively apply it to H on a connected induced region R, starting at the whole connected H. Let m_R=|R| and S_R be the chosen separator; require it nonempty (automatic for positive connected m_R under a nontrivial balance; for m_R=1 use that vertex). The next regions are the ACTUAL connected components of H[R\S_R], not arbitrary unions of components. Thus all child sizes are ≤βm_R, β=2/3. Every original label appears in exactly one separator S_R, its home region R(x), and has a home depth d(x) (root depth zero). Maximum home depth h≤floor(log_{1/β} n); n=1 is trivial.

Define the old boundary by ORIGINAL H adjacency, not by the added graph:
    B_R={z∉R : z has an H-neighbor in R}.
Every such z belongs to a separator of a STRICT ancestor region. This follows recursively: separate connected components have no H-edges between them after deletion of their common separator, so an edge leaving R must go to a previously removed ancestor. Use the same notation B_root=empty.

Make a clique on S_R∪B_R for EVERY region R. Union these cliques on the original vertex set to form G. The graph is undirected and simple after removing repeated edges. All original H edges are retained: the two endpoint home regions are either the same (same separator) or one an ancestor of the other (the earlier endpoint lies in the later endpoint's B_R by the original edge). No two incomparable home regions can have an original edge.

Two structural facts about added edges will be used:

(a) If a G-edge has endpoints i,v and the home of v is strictly deeper than the home of i, then i belongs to B_{R(v)}. Indeed the edge was generated by a clique in a region T where both endpoints are either its own S_T or old boundary labels. The two home regions lie on the ancestor chain of T (possibly ending at T). Since i is strictly earlier, it belongs to B_T and has an original neighbor in T⊆R(v); hence i also belongs to B_{R(v)}. If both endpoint depths are equal, their home regions are SAME, as two depth-equal regions on one ancestor chain coincide. These facts include edges that first arise at a deep descendant clique.

(b) Every G-edge from any vertex z∈R to a label w outside R has w∈B_R. To see this, any clique generating such an edge is in a region T⊆R: if z∈S_T its home is T⊆R; if z∈B_T its home is an ancestor of T, still contained in R, so T⊆R again. The outside endpoint must then lie in B_T (it cannot be in S_T⊆R), giving original adjacency to a site within T⊆R. That makes w∈B_R. This is a physical separator certificate preserved by ALL added edges, not merely by H.

## 4. Greedy path has an ascent/plateau/descent phase

For arbitrary fixed scores f:V→R (lower is better), let a move i→v choose some neighbor v with minimum f among all neighbors, and require f(v)<f(i). If no strictly improving neighbor exists, stop. Ties among equally best improving labels may be resolved arbitrarily.

If d(v)<d(i), the move goes strictly toward the root; call it an ascent. No restriction is needed until the first move not of this kind.

If d(v)≥d(i), set R=R(v). In the equality case i and v belong to the same S_R by Fact (a); in the strict-depth case i∈B_R by Fact (a). Hence every label in the clique S_R∪B_R other than i was a possible neighbor of i. Since v was best, ALL other clique labels have scores at least f(v), while i has strictly larger score. After departing v every further strict move is to a strictly smaller score than f(v). No other clique label can ever be visited, including equal-score labels. Fact (b) then confines the remaining path to R: escaping would require an unavailable B_R label. Any next label therefore lies in R\S_R, a strictly deeper home region. The same reasoning applies at each consequent step.

Thus every strict best-neighbor path consists of strictly decreasing home depths (ascents), at most one same-depth step, then strictly increasing home depths (descents). It has at most 2h+1 moves. This proves O(log(n+1)) hops independent of f, even if its sinks are not global optima. Since G contains H, a G-sink is necessarily an H-sink; using §2 on actual squared query distances proves the global exact-nearest theorem. The path proof relies on *best* neighbor, not first improving. It does not require that a previous visited node be kept in a priority queue.

## 5. The ancestor-boundary cliques do not cost quadratic storage

A naive sum of squares of boundary sizes would be too pessimistic. Every edge between two members u,v of B_R was ALREADY added in an ancestor clique. Indeed both home regions are strict ancestors of R and are comparable. If they coincide, u,v are in that ancestor separator clique. Otherwise suppose R(u) strictly precedes R(v). Since u∈B_R it has an H-neighbor in R⊆R(v), so u∈B_{R(v)}; edge u–v is already in clique S_{R(v)}∪B_{R(v)}. Therefore the number of distinct undirected edges in G is at most
    sum_R [ binom(s_R,2) + s_R |B_R| ],              (1)
where s_R=|S_R|≤C√m_R (C=2√2). The first sum is O(∑_R m_R)=O(n log(n+1)), since each depth has disjoint regions totaling at most n vertices.

It remains to bound the cross terms, and this uses planar incidence in an essential way. Fix one ancestor region U, with separator S_U of size s and size m=m_U. For a strict descendant R define
    b_R=|B_R∩S_U|.
Then |B_R| is the sum of these numbers over all its strict ancestors, so reorder by U. For any fixed depth gap ℓ≥1, its descendant regions R at that depth are pairwise disjoint, and each is an ACTUAL connected subgraph of original H. Consider the bipartite incidence graph having the s labels of S_U as one part, and one part consisting of one supervertex for each region R at this depth; join a label to a supervertex exactly when there is an original H adjacency into R. This graph is planar: in H contract each actual connected region's spanning tree, delete all unrelated vertices and edges, and collapse possible parallel edges to a single edge. No loop survives between these disjoint parts. The resulting graph is simple bipartite and its supervertex degrees are precisely b_R. (Contracting arbitrary disconnected unions would not justify this argument.)

In particular, after retaining only supervertices with b_R≥3, planar bipartite edge count e≤2v (valid even for small or disconnected graphs) gives
    sum_R (b_R−2)_+ ≤2s.
Consequently the weighted count for this depth satisfies
    sum_R sqrt(m_R) b_R
      ≤ 2 sum_R sqrt(m_R) + 2s max_R sqrt(m_R)
      ≤ 2 sum_R sqrt(m_R) + 2s sqrt(m) β^{ℓ/2}.       (2)
If the depth is empty its term is zero. The first inequality charges a base allowance 2 to each region and the weighted positive excess above 2 using its largest possible weight. This avoids assuming that ancestor-boundary cardinality is O(√m_R), which need not be true for an arbitrarily chosen hierarchy.

Sum (2) over ℓ. The second term is O(s√m)=O(m) by geometric decay. For the first term,
    sum_{strict descendants R of U} sqrt(m_R)
     = sum_{x∈U} sum_{strict descendants R containing x} 1/sqrt(m_R).
For any fixed x, its regions form a chain ending when x is assigned to a separator. Successive sizes decrease by at least factor β, so, read backwards from the final size ≥1, the inverse square roots sum to at most 1/(1−sqrt β). Thus the first term is O(m). Multiplying by C to bound s_R≤C√m_R gives
    sum_{strict descendants R of U} s_R |B_R∩S_U| = O(m_U).
Now sum over all U. As before ∑m_U≤n(h+1)=O(n log(n+1)). This proves the cross-term bound in (1) and the claimed total-edge size. It requires no degree bound on H, and in particular permits original vertices of arbitrarily high Voronoi degree.

## 6. Independent exact physical controls

The replay constructs actual integer/rational plane stocks, including collinear, two-dimensional integer grids with cocircular squares, arbitrary co-circular rational labels, wheel stocks with high-degree center, zigzag and irregular random integer stocks. It finds every strong Voronoi edge by an exact open interval feasibility calculation on the true pair perpendicular bisector. For i,j, parameterize 2q=i+j+t perpendicular(j−i); for all other original k, strict closer-than-k is a linear strict inequality in t. Intersect the rational open bounds, permitting unbounded intervals, and retain iff feasible. This is independent of approximate triangulation, and distinguishes true positive-length facets from point-only adjacency. Every pair of nonincident retained edges is independently checked for neither proper crossing nor endpoint-to-segment intersection by exact integer orientation; straight-line edges in these control stocks thus give actual planar embeddings.

For each H the replay finds finite candidate separators by direct coordinate cuts, BFS layer cuts, singletons and small exhaustive fallback, independently verifying its size ≤√(8m), child balance ≤2m/3, and every child's actual connected-component condition. This is not an implementation of Lipton–Tarjan's linear-time general algorithm. It then exactly checks every boundary label as a strict ancestor, every clique boundary-only edge as already paid, all original H arcs retained, both same/up-level neighbors and deeper-source boundary membership, **every** augmented edge leaving every actual region through its original B_R, and the contraction incidence-excess inequality for every ancestor/depth group. It separately checks the distinct shortcut-edge count satisfies (1).

For seven smaller physical banks, all real-query comparison orders are exhausted via the arrangement of true perpendicular bisector lines: take every critical x-coordinate of a line intersection or vertical line, one rational x in each open slab plus the tails, then every nonvertical line y-value at this x and one rational y in every open interval/tail. Pairwise squared score orders are constant on the resulting cells; all tie boundaries are also tested. For the six larger banks use actual-site queries, exact bisector midpoints, rational segment points and arbitrary query points. For every tested query, every initial source is evaluated by a dynamic program on the strictly descending actual squared-score DAG, including ALL tie choices among best improving neighbors. It verifies exact sink distances, depth phase, and the longest possible path ≤2h+1. The program also tests 40 arbitrary tied vertex-score vectors per bank, requiring only the abstract phase/hop property rather than exact-geometric nearest labels.

Native statistics:
{
  "asserts": 1981889,
  "banks": 13,
  "sites": 382,
  "strongEdges": 731,
  "bisectorTests": 463057,
  "properPairChecks": 47249,
  "regions": 290,
  "sepLabels": 382,
  "boundaryLabels": 1193,
  "strictAncestorPairs": 1077,
  "boundaryContractionRows": 391,
  "rootCliqueEdges": 1806,
  "priorBoundaryEdges": 2640,
  "physicalConfinementChecks": 11373,
  "shortcutEdges": 1806,
  "queryCells": 96362,
  "allQueryBanks": 7,
  "queryRows": 949984,
  "neighborChecks": 5386068,
  "improvingArcs": 882138,
  "tiedStates": 35403,
  "sinks": 105117,
  "ascent": 503086,
  "same": 75442,
  "descent": 303610,
  "scoreControls": 520
}

For example, the genuine 11×11 integer grid has 220 strong Delaunay edges (weak diagonals correctly excluded), 717 undirected shortcut edges, home depth 9 and actual sampled maximum of 7 greedy hops. The 31-label co-circular stock has exactly 31 strong edges and 59 closure edges. These are exact finite controls of the structural theorem, not runtime benchmarks. The complete replay.js and data.json contain each bank's hierarchy counts and path witness.
