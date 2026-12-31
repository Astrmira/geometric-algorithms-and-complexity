# A1: linear-size aspect-independent exact greedy navigation in O(log log n) hops on real lines and circles

## 1. The theorem

For every finite set of n distinct real sites on a Euclidean straight line or a Euclidean circle of positive radius (also embedded in any larger Euclidean space), there is an undirected actual-label graph with O_θ(n) arcs such that, for every real query q and every initial site, choosing a strictly closer neighbor of **minimum actual Euclidean distance** until reaching a strict sink returns a true nearest site after O_θ(log log(n+2)) hops. This holds for arbitrarily nonuniform physical positions, all distance ties (any tie choice among best strictly improving neighbors), arbitrary aspect, and all queries simultaneously. Here any fixed 0<θ<1 is allowed. The maximum degree of the construction is O_θ(n^θ). With actual row labels sorted in rank order, each best neighbor can be found by binary search of the query coordinate/direction, and the **total** number of these comparisons along the greedy route is O_θ(log(n+2)). This neither requires nor claims an approximation oracle.

This is a complementary positive result to the companion one-step true-excess storage lower: even a uniform real line of n labels can force Ω(n log n) arcs if a fixed FRACTION of true squared excess must be removed at every bad vertex in one move, whereas the present multistep ordinary strict greedy graph needs only O(n) total arcs. We make no analogous high-dimensional storage/hop claim here, and no claim of novelty over all existing skip-structure or range-search literature. The project baseline main docs/frontiers.md and docs/advances/navigation.md were checked for mixed radix/skip-list/dyadic greedy-hop duplicates; no matching result was seen there. It is a deterministic rank-block theorem with ordinary actual-distance best-neighbor transitions, rather than an average random-layer result or a statement about a separately controlled search state.

## 2. Rank hierarchy

Take Q_0=1 and
    b_j=max(2,ceil(Q_j^θ)), Q_{j+1}=b_j Q_j.
These integer powers are rank strides, not physical distances.

For LINE stocks, number labels 1,...,n by increasing coordinate. Stop at first Q_L>n. At each layer j=0,...,L−1, use the closed blocks [a Q_{j+1},(a+1)Q_{j+1}] on the integer axis (both adjacent closed blocks at a common endpoint). For every block, make a clique on the ACTUAL ranks therein divisible by Q_j, ignoring all nonexistent ranks including zero and all ranks beyond n. The graph is the union of these cliques. The level of rank i is the maximum j with Q_j dividing i; it is in [0,L−1]. Because adjacent ranks belong to at least one common closed Q_1-block at layer zero, every immediate predecessor/successor edge is present. The n=1 case is trivial.

For CIRCLE stocks, number labels 0,...,n−1 in circular order from any anchor rank 0, and use a repeated endpoint rank n as a second copy of the SAME anchor for construction only. Stop at first Q_L≥n. At layer j<L, the coarse boundaries are all multiples of Q_{j+1} in [0,n) and the endpoint n. These partition [0,n] into closed blocks; the final block may be truncated. Within each block make a clique on the multiples of Q_j therein, together with endpoint n if present. Identify ranks 0 and n physically; remove resulting loops and repeated arcs. The level of a nonanchor rank is the maximum j for which Q_j divides it; the anchor level is L. Thus physical boundary vertices belong to both adjacent blocks whenever present. Every cyclic predecessor/successor edge occurs in the layer-zero cliques, including wraparound. The top coarse block may have the same physical anchor at both endpoints: this distinction never creates a duplicate site or edge.

For each layer of either stock, the coarse blocks refine one another, and each fine grid is nested in every finer grid. A block's actual fine-grid labels at layer j are precisely its labels of level at least j. A nonendpoint interior rank of that block has level ≤j; the endpoints that physically exist have level ≥j+1. Interior blocks on the line can have nonexistent endpoints at stock boundaries, and neither is ever available as a physical move. In the circle top block both endpoints may represent one anchor; subsequent confinement arguments still mean its open arc of nonboundary ranks.

## 3. General greedy phase lemma, independent of coordinate geometry

The following combinatorial argument uses only these nested blocks and actual minimum-score strict-neighbor choice. It even applies to arbitrary fixed real site scores with any tie resolution; exact nearest termination below will use the geometric local-minimum property.

Let i→v be a best-neighbor strict move, with levels k and j.

**Ascent:** If j>k, the level strictly increases. No further estimate is needed.

**Same level:** If j=k, then both ranks are interior to one common coarse block of layer k (on the line their endpoints can be nonexistent); indeed the edge originates from a layer a≤k, as both ranks must be layer-a grid labels. The layer-a block is nested in their common layer-k block. At layer k the graph connects i to every other level-≥k label in that block. As v is the nearest neighbor actually chosen, every such label other than i or v is *not strictly closer* than v; i itself is farther by strict descent. Every outgoing neighbor of v of level ≥k is in that same coarse block (any generating layer is ≤k and its block cannot leave the enclosing one because v is interior). It follows that the next improving move, if any, has level <k. In the circle, two distinct anchors are impossible, so the highest level L does not create a special same-level case.

**Descent:** Suppose j<k. An edge i→v originates at some layer a≤j, whose block contains both. Since v has level exactly j, it is interior to its unique layer-j coarse block C. Nestedness implies this edge is fully in C; source i belongs to the layer-(j+1) grid, so i is one of C's actual endpoints. The layer-j clique therefore makes **every actual level-≥j label of C** (including any other endpoint) an outgoing neighbor of i. Their scores are all at least that of v, since v was the best improving choice; i itself is strictly worse. Any future strict descent from v cannot visit any of these other labels. A rank strictly inside C has level ≤j, and every outgoing edge from any such rank stays inside the closed block C: its generating layer is no higher than j, and the adjacent refined blocks do not cross either coarse boundary. Thus the subsequent physical route cannot escape C without visiting an unavailable endpoint. All ranks of level ≥j in C are unavailable after departure from v. So the next move has level strictly less than j, if there is one. The same argument then applies recursively. This also handles the line's truncated stock endpoints and a circle block with both endpoints identified as the anchor: no route can escape its interior through a nonexistent or unavailable label.

Consequently a path consists of a strictly ascending level sequence, possibly ONE same-level move, then strictly descending levels. There are at most 2(L−1)+1 moves on the line and 2L+1 on the circle. The result is valid if best neighbors tie, because a tie with the chosen v precludes a later STRICT decrease to the tied label. It is not a bound for arbitrary first improving edges. Importantly, the proof controls actual rank paths without requiring that a query lie in a search interval, and never moves to an artificial endpoint.

## 4. Physical exact nearest sinks

**Line.** Project an arbitrary Euclidean query q orthogonally to the site line. All squared distances differ from squared line-coordinate distances by a common perpendicular term. For ordered distinct coordinates, a site with no strictly closer immediate predecessor/successor is a global nearest. Indeed a site left (right) of the query coordinate can move to an adjacent site lying before (after) that coordinate when such a label exists; if the query lies in an adjacent interval, one needs compare its two bracketing labels only. Exact adjacent ties correspond to global nearest ties. Since all immediate edges are present, every strict sink is an exact nearest. Strict descent terminates; §3 bounds its length uniformly.

**Circle.** For an embedded true circle, write its center O, radius R, and let w be the orthogonal projection of q−O to the circle plane. Sites are O+R u_i with unit directions u_i. Squared distances are a common constant minus 2R w·u_i. If w=0 all sites are exact nearest and greedy stops immediately. Otherwise score order is angular circular distance to the direction w/||w||: cosine is strictly decreasing on [0,π]. The two cyclic sites bracketing that direction (or the site exactly on it) include a global nearest. At any other site, a shorter arc to the direction contains another neighboring site strictly before the query direction; that neighbor has strictly smaller circular angular distance. A bracketing site that is not global nearest has the other bracketing site adjacent and strictly closer. This argument includes gaps longer than a semicircle, opposite directions, and ties of bracketing sites. Hence all strict cyclic-neighbor sinks are true nearest; our graph contains those edges and §3 applies. No assumption of uniform angular spacing is used.

## 5. Total size, maximum degree, level count, and query comparisons

For each j with Q_j≤n, there are at most n/Q_j occupied divisible ranks on the line and at most 1+floor((n−1)/Q_j)≤2n/Q_j circular labels including the anchor. Each rank at layer j lies in at most two closed blocks. Each block holds at most b_j+1 fine-grid labels (subtract one for counting neighbors); the truncated circle final block does not increase that count. Thus layer j emits at most 2n b_j/Q_j line arcs and 4n b_j/Q_j circle arcs; deleting duplicates only helps.

With the chosen radices, 2≤b_j≤2Q_j^θ and Q_j≥2^j. Hence
    sum_j b_j/Q_j≤2 sum_{j≥0}2^{−(1−θ)j}<∞.
Total arcs are O_θ(n). For any row of maximum relevant level k, its degree is ≤2∑_{j≤k} b_j≤C_θ Q_k^θ because Q_j grows at least geometrically; for the circle anchor use k=L−1. Every used Q_k≤n, so degree is O_θ(n^θ). This is linear TOTAL size, not bounded maximum degree.

For j≥1, log Q_{j+1}≥(1+θ) log Q_j. Starting from Q_1=2, this proves L=O_θ(log log(n+2)). The same inequality gives ∑_{j<L} log Q_j=O_θ(log(n+2)), by summing a reversed geometric sequence of logs from the largest Q_j≤n; also log Q_L=O_θ(log(n+2)) since b_{L−1}≤2Q_{L−1}^θ.

Given the graph with neighbor lists sorted by actual rank:
* For the line, find the bracketing labels in the row about the orthogonal query coordinate by binary search, testing at most two actual distances.
* For the circle, find cyclic predecessor and successor of the projected query direction within that row (its open-circle comparison can use oriented halfplane and cross-product sign in a fixed plane basis), then compare their true dot scores. Handle w=0 immediately.
Each row selection uses O(log(deg+1)) coordinate/order comparisons and at most two actual candidate-distance comparisons. Include the current source distance to decide if a strict improvement exists and one terminal row search. By §3 a level occurs at most twice along the ascending/descending sequences, with at most one extra same-level step. The summation bound on log Q_j just proved therefore gives total O_θ(log(n+2)) comparisons. This includes the final sink test. It is not a claim about unbounded real-arithmetic bit complexity, build time, or superiority over direct 1D or circular binary search; it is a property of this explicit actual-label exact greedy navigation graph.

## 6. Independent controls

The line replay constructs actual ranks on 17 integer coordinate stocks, including collinear uniform, extremely uneven signed powers of two, mixed random large/small gaps and clusters, n≤4097. It checks that every physical predecessor/successor edge exists, every edge is symmetric, all same/down neighbor high-level relations hold, and every true original interior rank and outgoing edge obeys the claimed closed-block confinement. The analytic storage bound is independently checked (small safe integer ranks). For 13 smaller stocks it enumerates all pair-distance equality midpoints and one exact query in every open interval, including both tails. Strict greedy comparison order is constant in those intervals, ties at their boundaries included. For the four larger stocks it uses exact-site, tie-midpoint, oblique interval and far-outside sample queries. For each q all initial ranks are controlled via dynamic programming in its actual increasing-distance order; every best-neighbor tie choice is followed as an edge of the strictly descending DAG, and the max length is computed. All distances are compared with exact BigInt scaled coordinates. It independently verifies exact sink labels and the strict level drop after each same/down move, rather than only the max-hop count.

Line stats:
{
  "asserts": 10031657,
  "banks": 17,
  "sites": 8933,
  "arcs": 37442,
  "rows": 8933,
  "structuralEdges": 37442,
  "queryCells": 24375,
  "queryRows": 4424137,
  "neighborComparisons": 17935626,
  "strictTransitions": 4400284,
  "tiedStates": 1073,
  "sinkStates": 24926,
  "ascent": 4232064,
  "same": 63299,
  "descent": 104921,
  "trappingChecks": 940234,
  "largeBanks": 4
}

The circular replay independently constructs real rational unit vectors via the stereographic map, with highly nonuniform arcs, narrow one-sided stocks, large empty arcs and repeated-near-anchor scales. All unit norms and distinct labels are certified exactly. For ten smaller stocks it enumerates every true pair-comparison tie ray through the center, both antipodal directions, and an exact integral ray inside every adjacent open sector; also the center itself (all ties). This exhausts score orders of all external plane queries (and of all nonzero projections in larger Euclidean ambient dimensions). Three larger actual stocks use sampled exact tie rays and sector queries; no assertion of exhaustive all-query enumeration on those. All scores are compared by BigInt rational cross multiplication. Every circular edge symmetry, wrap predecessor/successor, downward source endpoint, closed-arc confinement, best-neighbor tie, phase transition and sink label is checked. Both programs use θ=1/2, where the small tested Q_j are integral and ceil(sqrt Q_j) is exactly recovered.

Circle stats:
{
  "asserts": 9297750,
  "banks": 13,
  "sites": 5592,
  "arcs": 23592,
  "blocks": 5199,
  "structuralArcs": 23592,
  "queryRays": 22201,
  "queryRows": 4140828,
  "neighborComparisons": 17235464,
  "strictTransitions": 4113480,
  "tiedStates": 671,
  "sinks": 28019,
  "ascent": 4016721,
  "same": 28052,
  "descent": 68707,
  "fullArcTraps": 735065
}

At n=4097 the line has 17,356 directed arcs and attained 13 hops on sampled queries, matching its stated rank-level upper 13; the circular stock has 17,404 directed arcs and sampled max 12 hops against bound 15. These are exact finite geometric controls and not measured performance benchmarks. Both replay sources and full bank outputs accompany the proof.
