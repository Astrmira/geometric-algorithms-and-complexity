# Exact all-graph B5 price for a separated two-color circular order: thick maximal rectangles and residual caterpillars

**Status: PROVED.** This is an arbitrary-size, arbitrary-mass, exact physical price theorem for every bipartite demand graph whose two old color classes each occupy one contiguous circular block. It includes feasibility and an exact optimal actual matched-pole plane realization. It is not a theorem for arbitrary interlacing color order or nonbipartite B5. In particular no general complexity route or B2 question is treated.

## 1. Statement

The ordinary fixed-circle B5 model has old endpoints in a specified circular order, actual plane matching edges for hidden paid pairs, and actual comparison edges between poles or between a pole and old root. There are no old-old comparisons and no old self or old transit. A comparison p--q yields the two literal arcs p→q* and q→p*, where * denotes the mate, and the mate of an old root is formal/unembedded. Exact old support \(H\) is required. Paid price is the number of hidden matching pairs. The arbitrary physical lower bound below does not restrict comparisons to some canonical pure or straight-chord drawing.

Assume \(H\) is bipartite with color classes A and B separately forming contiguous circular blocks. Delete isolated roots temporarily; they may be reinserted freely at their old boundary positions, and do not affect the exact price.

Index the nonisolated old roots in circular order
\[
 a_1,\ldots,a_a,\ b_b,\ldots,b_1 .
\]
Thus the indices within B are reversed relative to the circle. The standard necessary alternating-chord switching condition is
\[
 i<k,\quad j<l,\qquad
 (a_i,b_l),(a_k,b_j)\in H
 \ \Longrightarrow\
 (a_i,b_j),(a_k,b_l)\in H. \tag{J}
\]
Equivalently, every two crossed demanded A--B chords force their two same-color-respecting switched A--B demands. We give the precise necessity below. In this separated order, after removing isolated old roots, (J) is equivalent to
\[
 N(a_i)=\{b_j:L_i\le j\le U_i\},\qquad
 L_1\le\cdots\le L_a,\quad U_1\le\cdots\le U_a . \tag{2}
\]
Every column is nonempty. These conditions are also sufficient for a genuine feasible physical witness, constructed in Sections 4--5.

A maximal rectangle means an inclusion-maximal nonempty complete bipartite subgraph X×Y of H (both sides cannot be enlarged while retaining a complete bipartite product); equivalently a Galois maximal biclique with both neighborhoods closed. Let \(\mathcal T\) be the set of all such rectangles that are **thick**, i.e. \(|X|\ge2\) and \(|Y|\ge2\). Let
\[
 H_{\mathrm{res}} = H\setminus\bigcup_{R\in\mathcal T}R .
\]
An edge is residual exactly when it lies in no K2,2 of H. Denote by \(\tau(H_{\mathrm{res}})\) the ordinary minimum vertex-cover cardinality of that bipartite residual graph, zero when it has no edges.

**Theorem.** For every such separated-order demand graph satisfying (2),
\[
 \boxed{\,t_{\min}(H)=|\mathcal T|+\tau(H_{\mathrm{res}})\, .\,} \tag{3}
\]
In particular the price depends only on these canonical thick rectangles and residual edge graph, rather than a choice of arbitrary signature cover or plane layout. Every thick maximal rectangle is the exact opposed-old-root trace rectangle of some actual bank in **every** admissible physical witness. Equality in (3) is attained by a coherent actual plane signed comparison network with one bank per thick maximal rectangle and one additional star bank for each residual vertex-cover unit. The empty graph has price zero.

This formula is not the ordinary biclique cover number: for example, two thick overlapping wing rectangles may force additional thick fork/merge rectangles, and each of these is counted. Conversely maximal stars with every edge already inside thick rectangles can be omitted at no cost.

## 2. Literal traces, Jordan necessity, and the interval form

In any productive bank with states s,s*, the sets of old roots reaching its two states are nonempty and disjoint by old no-self. If an old root reaches both, reverse/mate one prefix to obtain an old self route. Their cross-product is required in H (splice one prefix to the mate reversal of the other), so their two sides are each monochromatic and of opposite prescribed colors. Thus we can always refer to the bank's A-trace and B-trace, regardless of the underlying signed orientation of the witness. Every bank on an actual old demand carrier contains both its endpoints in their respective traces. Remove unproductive banks if desired. Simplify each literal route by erasing repeated states. Because an old root cannot reach both states of a hidden pair, a simplified actual physical carrier uses each paid matching edge at most once, traversing the two poles, and visits no intermediate old root.

The two original demanded chords in (J) have alternating circular endpoints. In any plane witness choose simplified physical carriers for them. They must intersect by Jordan separation. A common old endpoint is impossible as all four endpoints distinct and there is no old transit. A common comparison edge interior implies a common endpoint; any common hidden bank is traversed physically by both carriers. Its color-oriented trace rectangle contains both A endpoints and both B endpoints, so both switched demands are required. This proves (J) for any physical witness.

Now all B roots are nonisolated. If \(N(a_i)\) contains b_j,b_l with j<h<l but omits b_h, choose an a_k adjacent to b_h. Here k≠i. If k<i, the pairs (a_k,b_h) and (a_i,b_j) are inverted and (J) forces (a_i,b_h). If k>i, use (a_i,b_l) and (a_k,b_h). Contradiction. Thus every row neighborhood is an interval. If i<k with L_i>L_k, the edges at the two left endpoints are inverted, forcing (a_i,b_{L_k}), contradiction. If U_i>U_k, the edges at right endpoints similarly force (a_k,b_{U_i}), contradiction. This proves (2). Conversely with monotone L,U, if i<k and j<l as in (J), the facts \(L_i\le L_k\le j<l\le U_i\le U_k\) imply the two required edges. Therefore (2) is equivalent to this necessary condition.

We will also use the following actual trace interval statement; a short independent proof is included so necessity of thick rectangles is not based on a chosen construction.

**Rooted interval lemma.** Fix any old root x. List N(x) in the inherited boundary order cut at x. For any hidden state s reached by x, its descendant old set \(D(s)=\{y:s\to y^*\}\) is an interval in this list (if nonempty).
Choose two descendants y,z and an old neighbor w between them in the cut order. Choose actual paths x→s and s→y*,s→z*. They may be simplified (if s→endpoint revisits an earlier x-prefix state, no-self still ensures a coherent reachable state). The union of the two s-descendant physical paths is connected, contains y,z, and all its visited hidden literal states are reachable from s (starting state s is included; if one represents the starting state by its departure pole, include its physical bank only for intersection purposes, and any actual path touching that bank reaches one of its two states). It contains a simple undirected arc from y to z. An actual physical carrier x→w* has alternating boundary endpoints relative to this arc and hence intersects it. No old endpoint y,z is transit. At a common hidden bank, the state along the x→w route equals the state along the s-descendant path: both are reachable from x, so opposite states would force x self. If the common bank is s itself the same reasoning applies. Thus the suffix to w* can be taken from a state reachable from s. This gives s→w*. The reached-root interval assertion for either side of a bank follows by swapping mates. It is valid in arbitrary actual witnesses and in inherited restrictions.

## 3. Forced thick maximal rectangles and the residual lower bound

In (2), the set of rows common to any nonempty subset of columns has consecutive indices: for a selected column set with min j and max l, require simultaneously \(L_i\le j\), \(U_i\ge l\); monotonicity gives a single interval, or empty. Dually common columns of any nonempty row set form an interval. A maximal rectangle R is necessarily closed on both sides; hence R has the form
\[
 R=[i,k]_{\!A}\times[j,l]_{\!B}.
\]
For a thick R, i<k and j<l. The two demanded extreme pairs (a_i,b_l),(a_k,b_j) have alternating old endpoints. Any physical carriers must meet at a paid bank, as in the proof of (J). Its traces contain both extreme source roots and both extreme sink roots. By the rooted interval lemma applied at b_j (using the state reached from b_j and reaching the A side), every root of the A interval \([i,k]\) belongs to its A-trace: each such root is adjacent to b_j by the rectangle property and lies between the extremes in the cut at b_j. Likewise using a_i, each B root of \([j,l]\) belongs to its B-trace. All old roots of each color are consecutive, making the relevant cut order exactly monotone within that color up to reflection. Thus its trace rectangle includes R. No further roots can extend either trace, since R was maximal in H. The trace rectangle is exactly R.

Distinct thick maximal rectangles therefore force distinct actual paid pairs (even if a witness has additional equal-label banks). No optimality/saturation assumption was used. These forced banks cannot serve any residual edge, by its definition.

Any bank that serves a residual edge has a complete bipartite trace rectangle and must have one side a singleton: if both sides had ≥2 roots, that residual edge would lie in a K2,2 and hence a thick maximal rectangle. Therefore every such bank covers only residual edges incident to one old root (choose that singleton trace-side root; if both singleton, either). Select one such root for each residual-serving bank. Their set covers every residual edge since every demand uses a bank. Thus their number is at least \(\tau(H_{\mathrm{res}})\). The forced thick banks and residual-serving banks are disjoint. This proves the unrestricted physical lower
\[
 t\ge|\mathcal T|+\tau(H_{\mathrm{res}}).
\]

## 4. All maximal rectangles as a true physical lattice grid

We give an explicit actual matching/comparison network of all maximal rectangles. This construction supplies sufficiency of (2) and the geometry needed to delete unnecessary stars.

Let the distinct row-right endpoints be \(\mu_0<\cdots<\mu_{P-1}\) and row-left endpoints \(\lambda_0<\cdots<\lambda_{Q-1}\). Set \(i_p=\min\{i:U_i=\mu_p\}\), \(k_q=\max\{i:L_i=\lambda_q\}\). For zero-based coordinates p,q define
\[
 \mathcal V=\{(p,q):i_p\le k_q,\ \lambda_q\le\mu_p\}.
\]
The corresponding rectangle is
\[
 R(p,q)=[i_p,k_q]_{\!A}\times[\lambda_q,\mu_p]_{\!B}. \tag{4}
\]
These are exactly all maximal rectangles, each once. Indeed common columns of rows i..k have extremes L_k,U_i; common rows of those columns have first row with U≥U_i and last row with L≤L_k. These are exactly i_p,k_q; the validity inequalities guarantee neither interval empty. Conversely any closed nonempty maximal rectangle has such extreme levels and satisfies these equalities. Different p,q change an extreme on at least one side, so no duplicates.

Under coherent progress orientation, a state with (p,q) may precede a state with (p',q') when its A-trace is contained in the latter and its B-trace contains the latter. In (4) these inclusions are simultaneously equivalent to \(p'\le p,\ q'\ge q\). If both endpoint vertices are valid, **every vertex of the axis rectangle p'..p × q..q' is valid**: for intermediate \(p'',q''\), \(i_{p''}\le i_p\le k_q\le k_{q''}\) and \(\lambda_{q''}\le\lambda_{q'}\le\mu_{p'}\le\mu_{p''}\). Thus unit west/up grid arcs suffice for all such comparable reaches.

Draw one graph vertex for each valid lattice position (p,q) in the Euclidean plane. Draw the segment from each vertex to its valid immediate west or north neighbor, oriented respectively west or north. They meet only at common endpoints, form a directed acyclic plane graph, and reach exactly the dominance relation above. No edges to absent intermediate vertices or additional crossings are needed even if the valid set has multiple components.

For each old source a_i put
\[
 p_i:\mu_{p_i}=U_i,\qquad q_i:\lambda_{q_i}=L_i.
\]
Its **row concept** (p_i,q_i) is valid, and its column side is exactly N(a_i). For each old sink b_j put
\[
 P_j=\min\{p:\mu_p\ge j\},\qquad Q_j=\max\{q:\lambda_q\le j\}.
\]
Its **column concept** (P_j,Q_j) is valid, with row interval exactly N(b_j); nonisolated columns guarantee this. Direct a_i into its row concept and the column concept toward b_j. Then the old reach relation is exactly
\[
 a_i\to b_j^*\ \Longleftrightarrow\
 p_i\ge P_j,\quad q_i\le Q_j
 \ \Longleftrightarrow\
 L_i\le j\le U_i . \tag{5}
\]
Here the first equivalence uses the actual unit-step grid paths; every comparable rectangle is filled as proved above. It also proves that each grid vertex has the precise signature (4): a row root reaches it iff \(p_i\ge p,q_i\le q\), equivalent to \(U_i\ge\mu_p,L_i\le\lambda_q\), or i in \([i_p,k_q]\). The dual sink set has \(j\in[\lambda_q,\mu_p]\). All vertices are productive.

### 4.1. Boundary placement and physical split, including disconnected and repeated cases

The old-source and old-sink attachments just described can be drawn without any crossing with the grid or one another. Use linear coordinates x=p+q and y=q−p on the plane. From a row concept (p_i,q_i), take the open southeast diagonal ray (original p increases and q decreases, hence x constant and y decreases). This ray never meets a valid lattice vertex: at an integer point strictly beyond its start, \(p>p_i\) implies \(i_p>i\), and \(q<q_i\) implies \(k_q<i\), contradicting validity. At the ends of the finite index ranges there are no grid vertices anyway. It cannot meet the interior of a horizontal or vertical unit grid edge because whenever a coordinate of a slope-minus-one ray is an integer, both are integers, so any intersection would be at a grid endpoint. Thus it is disjoint from the rest of the grid. Source-concept coordinates p_i,q_i are both nondecreasing along i; distinct concepts have distinct, increasing sums, so these rays are parallel and mutually disjoint. Multiple old roots with identical concept positions are identical-row roots; replace their one ray by arbitrarily close noncrossing ordered fan rays in a small neighborhood of it, distributing old endpoints on a distant common line y=−M. Because the grid is finite and the distinct rays have disjoint small tubes outside their starting points, this can be done simultaneously. The source locations preserve the a_i order by increasing x.

For a column concept (P_j,Q_j) use the opposite northwest ray (p decreases,q increases, x constant,y increases). Any strict integer point along it has μ_p<j<λ_q, invalid. The same unit-edge argument shows the open ray avoids the grid. Both coordinates are nondecreasing with j; distinct concepts have distinct increasing sums and repeated identical-column roots may use a narrow ordered fan. Their line is y=+M. Source and sink attachment rays on different sides cannot meet except at a concept they share: if the rays have different x they are disjoint; if same x from distinct concepts, a ray extending toward the other vertex would intersect a valid grid vertex, already proved impossible, so their open segments are disjoint. If they start at the same concept, they are opposite rays. Fan perturbations may be chosen sufficiently small simultaneously (finite graph and roots) to preserve these disjointness properties. Choose the two distant lines and a sufficiently wide rectangle to contain the entire drawing with all old roots on opposite sides. Its boundary order is A increasing, then B decreasing. Map the closed rectangle to the disk with the prescribed old boundary positions by an orientation-preserving homeomorphism after a suitable cyclic start. This works for disconnected grid components too; no interior connectivity premise was used.

Finally split every lattice vertex into one actual private matched pair inside its own tiny disk. Its incoming grid arcs are from the east and south directions and source fan from the southeast sector; outgoing grid arcs go west and north and sink fan northwest. Thus the incoming ports are consecutive in the cyclic rotation and outgoing ports are consecutive in the complementary sector. Place input/output poles separated along the southeast--northwest direction and join them by their matching edge. Attach each corresponding group of comparisons to its pole in the inherited cyclic order without crossing: a local disk split with two consecutive port blocks is an ordinary tree embedding. Disjoint neighborhoods of vertices make all splits simultaneously plane. Any absent port group simply leaves its sector free; productive concepts always have some incoming and outgoing progress path. All original grid arcs become actual output-to-input comparison edges and all old attachments become actual old-to-pole comparisons. There are no old-old comparisons. The old-A-forward literal graph has exactly the directed grid reach (5); the other literal arcs are its mate-reversals, with no arc between these two roles. Old roots are source/terminal only, and no old self or wrong-color demand is learned. This is a genuine physical witness with exactly \(|\mathcal V|\) paid matched pairs.

## 5. Exact removal of unneeded stars and the upper bound

Take a minimum residual vertex cover C of \(H_{\mathrm{res}}\). Keep every thick maximal rectangle. For each selected old A-root a_i choose its row concept; for each selected old B-root choose its column concept. A vertex of a minimum cover can be assumed incident to a residual edge (else remove it). Its row/column concept is a maximal rectangle containing all edges incident to it. Since it contains a residual edge, that concept is a star, not thick. Thus the set of kept concepts has cardinality at most \(|\mathcal T|+|C|\), and their rectangles cover every demand edge. We show all unkept star concepts can be removed from the actual grid witness while preserving exact support and planarity, with no old-old comparisons remaining.

If an unkept maximal rectangle has a singleton row A-side \(\{a_i\}\), it is the unique maximal rectangle with that A-side (its B-side is all N(a_i)). It is a row concept. No other grid vertex can precede it by a grid arc: any predecessor rectangle has nonempty A-side contained in \(\{a_i\}\), so would have exactly that singleton, contradicting uniqueness. Exactly one old source compares into the input pole, namely a_i, because the row labels of that concept comprise that singleton. No other input comparison exists. At this thin pair, contract the physical matching edge and its sole input comparison into old a_i, equivalently slide its outgoing comparison incidences to a_i in their inherited local cyclic order. This removes the paid pair and cannot create a physical crossing. The old root remains a progress source with only outgoing comparisons; no old transit is introduced. It has no other old attachment except that contracted edge before the operation. Reversing roles, an unkept singleton B-side rectangle is the unique column concept with B-side that singleton, with exactly one output comparison to the actual b_j, and no other succeeding grid vertex. The dual contraction simply slides its incoming incidences to old b_j. A concept with both sides singleton (maximal K1,1) must have its own only possible covered edge retained, and is never unkept. Perform all unkept row-star contractions and then all unkept column-star contractions; such operations on distinct banks preserve the stated thin incidence conditions, since singleton A concepts have no predecessor concept and singleton B concepts no successor concept. They maintain directed progress reach: only the first bank of a source path or last bank of a sink path is removed, with the corresponding actual comparison incidence bypass preserving the route. No old point becomes an internal transit vertex. Planarity follows by local edge contraction and the preserved old boundary position; one can realize the contraction by drawing each bypass in an arbitrarily small tube of its two prior edges, respecting order at the old endpoint.

We must exclude any final comparison directly between two old roots. A graph edge obtained from contracting these source/sink thin stars could only be:
1. a former comparison from a row star directly to an old sink (or dual); then the row star is also its endpoint's unique column concept. The old demand is covered by no other maximal rectangle, so the contracted concept could not have been omitted;
2. a former grid **cover edge from the row concept of a_i to the column concept of b_j**, with both endpoints contracted. All concepts containing the edge (a_i,b_j) lie in the product order interval between these two endpoints; this is immediate from (4)--(5). A single unit grid edge joins comparable neighboring positions and has no other concept in that interval. Thus that demanded edge was contained only in these two removed maximal rectangles, again contradicting coverage by the kept set.

For completeness, there is no longer path of multiple unkept star vertices creating a new shortcut between old roots: a source-star concept has no predecessor concept, and a sink-star concept has no successor concept; a path of unkept stars can have at most one of each. The two cases above exhaust any old-old edge after all contractions (the grid conversion retains only original edges with contracted endpoints, not other arbitrary shortcut edges). All remaining comparisons are legal pole incidences, the embedding is actual plane with fixed old order, and the original demanded reach relation is preserved. Price is the number of kept concepts, at most \(|\mathcal T|+\tau(H_{\mathrm{res}})\). Together with the physical lower bound this proves equality in (3), regardless of any duplicate star choices by the selected vertices (a strict improvement would violate that lower bound). Reinsert arbitrary isolated old roots at their prescribed positions; no comparison needs attaching to them.

## 6. Structural corollary: residual minimum cover is a caterpillar calculation

No residual desired edge crosses any desired edge with distinct endpoints. If it did, (J) would force those two edges into a K2,2, contradicting residual status. Thus the residual chords in particular are noncrossing in the separated order.

The residual graph is a forest. If it contained a cycle choose the least-indexed A root a_i on the cycle. Its two cycle-neighbor B indices j<l are distinct. The cycle uses another A-root a_k adjacent to b_j, necessarily k>i. Then (a_i,b_l),(a_k,b_j) would be crossing demands, both residual, impossible.

Also at every residual graph vertex, only its two extreme ordered neighbors can have residual degree ≥2. For example for a_i with neighbors b_{j_1}<...<b_{j_d}, an interior neighbor b_{j_h} with 1<h<d cannot be adjacent to a different a_k: if k<i, (a_k,b_{j_h}) crosses (a_i,b_{j_1}); if k>i it crosses (a_i,b_{j_d}). Dual for B vertices by reversing colors/order. Hence removing leaves in a nontrivial residual tree leaves a graph of maximum degree 2 (the induced nonleaf set is connected, since every interior vertex of a tree path between nonleaves is a nonleaf). It is a path or a single vertex. Thus every residual component is a caterpillar (or a singleton/edge).

Consequently \(\tau\) in (3) can be evaluated by an elementary spine rule. A lone isolated residual edge costs 1; isolated vertices cost zero. In any other nontrivial component take its nonleaf spine. Each spine vertex with a leaf neighbor may be selected in a minimum cover: if it was omitted, all its incident leaves were selected; replacing these leaves by the spine vertex costs at most as much and covers all of their edges, and may cover additional spine edges. Make all such vertices selected. All remaining spine vertices have no leaf neighbors and split into disjoint unselected runs along the spine between selected vertices (spine endpoints have leaf neighbors, unless the spine is a singleton, which also has leaves). Each run of r vertices induces a path whose remaining internal edges need exactly floor(r/2) cover vertices, via alternating selection and disjoint-edge lower bound. Summing selected spine vertices with those floors yields the exact residual cover. This is a corollary of the actual geometric price formula, not a replacement of B5 by an ordinary graph cover for a general circular order.

## 7. Exact controls and scope

The standalone replay derives the complete maximal-concept grid directly from the endpoint sequences, constructs every physical matching and comparison edge and the vertex rotations using the SE/NW sectors, computes actual directed old reach by literal BFS, and checks plane Euler, twin darts, and the fixed outer rim. It computes residual minimum vertex cover separately via augmenting-path matching and the alternating witness for König's equality; then explicitly contracts each unkept thin star in the actual rotation, checks all old-old comparisons absent, every old self absent, exact learned edge set and final paid count. The proof does not rely on these finite checks.

The replay exhausts all nonisolated monotone row-interval words of bounded color sizes (mode parameters in code), and separately generates seeded larger interval words, including repeated neighborhoods, disconnected graphs, and native isolated-old reinsertions. For the listed small n≤8 cases it independently enumerates exact signed orbit families by the already-proved general B5 signature normal form and canonical rotation test, comparing their first feasible paid price to the new formula. The general small exact test uses prior arbitrary signed B5 infrastructure, not the new grid. It is an independent finite verification, not the arbitrary-size proof.

This result is an exact closure of the full separated two-color subclass. It is stronger than a bound or an upper realization from straight crossing chords. It does not imply that thick maximal rectangles are forced for interlacing circular order (the extreme crossing argument relies on separated A/B blocks), nor that all maximal rectangles form a planar grid for nonseparated orders. It also does not resolve the general signed nonbipartite B5 pricing question, the general Jacobian conjectures, or any frozen complexity route. The old all-circular pure-bipartite t≤m theorem and earlier signature/least completion results remain distinct; no novelty claim on standard strong-ordering or interval-bipartite graph theory is made. The new assertion is the exact paid actual matched-pair physical price and the all-witness forced thick rectangles.
