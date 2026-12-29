# Distinct-variable triple count keys: dissociated column upper bound d≤3k/2 by odd-cactus low-degree structure and ternary representation

C4, 2026-12-29. Pure finite combinatorics of exact sums of independently varying binary statuses. Method-specific information bound for prior actual all-triple count profile carrier, *not* a lower bound on general matching solvers or target-specific identifying banks.

## 1. Exact dissociation characterization

Let A a k×d matrix of 0/1 entries, every row weight≤3 (the actual selected key family has exactly3 distinct independent status variables per count). Map x∈{0,1}^d to integer count vector Ax. Injectivity iff no nonzero z∈{-1,0,1}^d satisfies Az=0 over integers: forward difference of two binary vectors, reverse split z into positive/negative indicator vectors. Equivalently integer columns dissociated. Zero columns or two equal columns forbidden. Claim k≥ceil(2d/3), more precisely d≤3k/2. This improves elementary alphabet bound d≤2k and for row weight3 entropy d≤H(Binomial(3,1/2))k≈1.811k. No assumption on occurrence multiplicities beyond row weight.

Useful separate characterization: nonzero ternary kernel vector exists iff some nonzero s∈ker_GF2 A has bipartite pair graph. Each row weight≤3, parity zero means support |row∩s|=0 or2. For each row with2 put an edge between those two selected column indices (parallel edges harmless). A ternary kernel requires its ± signs opposite on every such edge; conversely bipartite sign choices on every component satisfy actual integer row sums0. Thus an exact key requires every nonzero binary kernel support have odd cycle in this associated graph. This criterion by itself no algorithm bound.

## 2. Degree1, degree2 graph and slack

Call column low if weight1 or2, high if ≥3. Let u number unit columns (weight1), e number weight2 columns, H high count, d=u+e+H. Distinct unit columns mark at most one per row. Weight2 columns define simple undirected graph G on k row vertices (distinct nonzero columns => no duplicate edge). Vertex degree≤3, marked vertices degree≤2 from row capacity. Each connected component contains at most one marked vertex: if two, choose simple path between them, alternating ±1 sum of its edge columns is basis vector at first endpoint plus signed basis vector at second. Subtract corresponding marked unit columns with appropriate signs gives nonzero ternary column relation. Any even cycle similarly alternating edge sum0 forbidden.

A graph with no even simple cycle has distinct simple cycles sharing at most one vertex: if two distinct cycles share ≥2 vertices, take path from second cycle between distinct first-cycle vertices with interior off the first, using some edge not on first (possible by segment/chord argument). Together with two first-cycle paths this makes three internally disjoint paths between same endpoints. Two path lengths have equal parity, their union an even cycle, contradiction. If cycles share one vertex only, they use four distinct incident edges, impossible maximum degree3. Thus all cycles vertex-disjoint, odd, length≥3. In a connected component with v vertices and e_C edges, c cycles, remove one edge per cycle; graph remains connected and acyclic (cycles edge-disjoint and no additional), so e_C=v−1+c with c≤floor(v/3).

For each component C let a_C=1 if marked, else0. Define slack
  s_C=(3/2)(v−a_C)−e_C.
Nonnegative: a=0 by degree≤3; marked case v=1 edge0, v=2 at most1, v≥3 use e_C≤v−1+floor(v/3)≤(3/2)(v−1). Slacks half-integer. Sum s=(3/2)(k−u)−e≥0. Row free capacity after low columns in C is
  f_C=3v−a_C−2e_C=2a_C+2s_C.
Total free capacity=2u+2s. Every high column uses at least3 row incidences, so
  3H≤2u+2s.
If some physical rows weight<3, free capacity unused, still upper bound.

## 3. Ternary representation of row supports in safe marked components

For any marked component and any row vertex v in it, e_v has a representation using low columns with coefficients in {-1,0,1}: choose simple path from mark to v, alternating signed sum of edge columns gives e_v plus/minus e_mark, cancel with unit. Also if two vertices joined by a simple path of odd length, alternating edge sum is sum of their two endpoint basis vectors (choose global sign); direct edge included as length1. All constructed representations use each selected low column at most once.

Call a marked component safe if s_C≤1/2. We prove any subset of row vertices with free capacity in such component has its 0/1 indicator vector representable by low columns with ternary coefficients. Exact classification:
- v=1 isolated marked unit, slack0. Only one free row; its basis available.
- v=2 marked path, edge1, slack1/2. Any single via unit/path, pair via edge.
- v=3 marked triangle, edge3, slack0 (other connected graph edge2 slack1). Marked vertex saturated (unit+2 edges), free rows other two; singles via unit/path, pair via edge.
- v=4 slack1/2 requires e_C=4, one odd cycle necessarily triangle plus pendant leaf. Triangle attachment vertex degree3 cannot be marked. If mark at nonattachment triangle vertex, free rows other nonattachment triangle vertex and pendant leaf; odd path of length3 (through mark and attachment) represents pair. If mark at pendant leaf, free rows that leaf and two nonattachment triangle vertices; every pair odd simple path (two triangle free vertices adjacent; leaf to either via attachment and other free triangle vertex length3), triple = marked unit at leaf plus edge between other two. Singles already available.
- v=6 slack1/2 requires e_C=7, two vertex-disjoint odd cycles ⇒ two triangles joined by one bridge (all six vertices used). Bridge endpoints degree3 cannot marked. Mark elsewhere in one triangle, saturated there; free rows the remaining nonbridge vertex in marked triangle and two nonbridge vertices in other triangle. Same-triangle pair in other has direct edge; cross-triangle pair uses length3 path through bridge. Triple representation = singleton free vertex in marked triangle via unit+edge, plus pair edge in other; disjoint low columns. Singles/pairs available. 
- No other cases: for v≥4 with mark, s_C≥(v−1)/2−floor(v/3). s_C≤1/2 implies v≤6, v odd5 gives≥1, even4/6 equality shape as above. v3 handled. Thus unsafe marked components have s_C≥1.

In safe comps proof covers every subset of rows with free slots, not multiplicity (high column is 0/1 so one occurrence per row). For any high column, if it touches only marked components, within safe components arbitrary support represented, and within each unsafe marked component has at most one incidence, then representation exists there by single-vertex path; across different components all low columns disjoint. Sum representations gives full high column via ternary combo of low columns, contradict dissociation by including high column with coefficient −1. Therefore every high column either touches an unmarked component, or has incidences in ≥2 distinct row vertices of the same unsafe marked component. This is the crucial allocation argument.

Charge each high column to a comp witnessing this obstruction: one free incidence in unmarked comp, or two in unsafe marked comp. Each actual high column physical incidence distinct, total charge cannot exceed free capacities (row weight bound). Unmarked comps have f_C=2s_C; unsafe marked comps have f_C/2=1+s_C≤2s_C since s_C≥1. Safe marked comps no charge. Thus
  H≤Σ_unmarked f_C +Σ_unsafe_marked f_C/2 ≤2s.
No double counting; choose one obstruction comp per high column, even if several.

## 4. Capacity conclusion

Use d=u+e+H=(3/2)k−(1/2)u−s+H. 
If s≤u/2, bound H≤2s gives d≤(3/2)k−u/2+s≤(3/2)k.
If s≥u/2, bound 3H≤2u+2s gives d≤(3/2)k+u/6−s/3≤(3/2)k.
Thus exact theorem d≤3k/2. No randomness, no graph acquisition assumptions, pure combinatorial row support and integer kernel. In integer counts k≥ceil(2d/3). An earlier simpler projection bound (all nonunit columns have distinct nonzero projections outside marked rows, else cancel units) plus rough slack gave 11k/7, then unsafe s≥1/2 charging gave23k/15; full safe classification tightens to above.

Actual implication limited to independent statuses where all full profiles distinguish every bit vector, and key count gates each sum of ≤3 distinct status bits. Arbitrary repeated status gate (e.g. a+2b) violates this distinct-variable premise and can attain2 bits/gate. Derived nonlinear functions or arbitrary physical PM profiles not covered by this capacity theorem. Fixed-target identification can still be much smaller than global key (e.g. a target allzero fixed by fewer disjoint gates), no claim there.

## 5. Finite exact controls and attained small bound

c4-pure-distinct-binary-triple-sum-key-extremal-unique-nonzero-column-exhaustive-row-cap-subset-sum-injectivity-small-actual-k7-replay-20261229.js independently enumerates all distinct nonzero 0/1 column sets for k=1..6 with every row exact weight3, no use of derived upper bound in pruning. To avoid row-order duplicates, process first not-filled row i, pick its remaining capacity number of distinct columns with minimum support index i from still available later row capacities, sorted choices; columns occupying earlier rows already fully chosen. Every unordered column set respecting row caps visited exactly once. Maintain exact integer subset sum set encoded base4 per row (row cap≤3 so no carries); on adding column of encoded value v, reject if any previous subset sum plus v already present. Injectivity iff all subset sums distinct, and collision persists under future columns, so pruning exact. At completion all caps zero. Counts:
 k1,2 no feasible injective exact row3 key.
 k3 max d4 (1 matrix), k4 max d5 (36 maxima,43 total admissible sets over d);
 k5 max d7 (120 maxima,2609 total);
 k6 max d8 (23,110 maxima,237,085 total), 1,606,458 recursion nodes,499,784 collision prunes.
All exhaustive independent of structural proof. No exact k≥7 extremal enumeration claim.

Prior actual all-triple independent status carrier r10 had learned key7 rows
 [0,2,5],[0,4,7],[0,6,8],[1,6,9],[2,7,9],[3,5,7],[4,5,8].
Its ten column masks (row indices low bits) [7,8,17,32,66,97,12,50,68,24]. Direct separate enumeration all1024 binary vectors yields1024 distinct 7-count profiles. Thus k7,d10 attains floor(3k/2)=10. By new theorem its *global key minimum exactly7* on the previous full actual all-triple count profile family (formerly only learned upper). r12 learned key9, lower8, optimum not claimed. Direct sums of this 7-row/10-variable matrix give distinct-variable row3 count keys ratio10/7 asymptotically (bound3/2). No general asymptotic sharpness claimed. Earlier actual physical occurrence compiler gave proper connected cubic r10 graph, all 1024 actual PM profiles independently verified via SCC; new bound applies to selected designated true distinct-variable triple gates. No new physical graph or high-girth claim.

Results c4-pure-triple-sum-key-three-halves-capacity-finite-extremal-enumeration-actual-k7-key-exact-results-20261229.json; exact finite mathematical controls only; proof independent of enumerations.
