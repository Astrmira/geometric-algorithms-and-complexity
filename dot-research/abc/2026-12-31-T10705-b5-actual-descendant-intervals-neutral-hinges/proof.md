# B5 arbitrary ground graph at a universal center: exact interval-descendant and neutral-hinge necessary structure

**Status: proved necessary structure in arbitrary actual signed planar networks, without triangle-free, linear trace, bounded degree or budget assumptions.** This packet does not claim sufficiency or a complete global B5 characterization.

Let x be an old universal center: every other retained old boundary label is a ground neighbor of x. Let the ground order a_1,...,a_d be the circular order cut at x. Ground-ground demand graph G is arbitrary, including triangles. We use the signed literal implication representation of an actual planar matched-pole comparison network, with no old self conflicts, no old transit, and no direct old-old comparison wire. Work after contracting each physical matching edge only for topological carrier arguments; the literal implication structure retains its distinct mate states.

## 1. Conclusions

Let P be the literal reachability set of x^+, including x^+ itself. Write P* for its elementwise mate set.

(A) P and P* are disjoint. P is forward-closed and P* backward-closed. For each literal v in P, the set

D(v) = {ground roots r : v reaches r^-}

is empty or is a contiguous interval in the linear ground order. These are EXACT actual descendant sets, not sets of leaves of a chosen global predecessor tree.

(B) For every actual ground demand a-b and every simple literal path witnessing a^+→b^-, there is a unique last P* state t and unique first P state w. The path consists of a P* prefix, then possibly empty interior neutral segment (outside P∪P*), then a P suffix. Set v=mate(t)∈P. The exact descendant sets A=D(v) and B=D(w) are nonempty disjoint intervals containing a and b, and EVERY pair in A×B is demanded. Moreover A and B are adjacent intervals with no omitted ground root between them. This is a genuine actual **neutral hinge** decomposition of each ground demand.

In particular every old edge a_i a_j, i<j, belongs to a full adjacent-interval rectangle. Equivalently, for that edge there is some index k with i≤k<j such that

{a_i,...,a_k} × {a_{k+1},...,a_j} ⊆ E(G).

Call this the all-interval rectangular cap condition Q. It requires the entire cross product, not just endpoint-neighbor tags. It implies the earlier exclusive-tag F* necessary order test (when intermediate roots are adjacent to one or both endpoints). We do **not** claim a strict separation from simultaneous J+F*: finite tests through seven ground labels in fact found the same J+Q and J+F* counts, so no such separation follows from these controls.

(C) The construction and its conclusions apply to the induced neighborhood of any actual old vertex in arbitrary B5, by restricting to that vertex and its demanded old neighbors. They are not restricted to a chosen straight chord realization.

## 2. Actual literal facts and topological contraction

For each implication path u→v there is a literal path mate(v)→mate(u) obtained by reversal and contraposition of its comparisons. This uses the physical comparison rules, not traversal of a matching edge as an implication. Old positive states have no incoming implication, and old negative states no outgoing implication. Thus an old demand path has no transit old root.

No old self is allowed. If a^+ reaches both hidden states h and mate(h), contrapose the first path to obtain mate(h)→a^-, and concatenate with the second, giving forbidden self a^+→a^-. This holds for every old source a. In particular each literal reachable set from an old positive source contains at most one state of any hidden matched pair. It also cannot contain both states of any old root: a different old positive is never entered, and the source's own negative would be self.

In the actual comparison plane graph contract each physical internal matching edge to one topological vertex. This is an ordinary contraction of a plane edge, preserving an embedding (parallel edges and loops may remain). We use it ONLY to view implication carriers as plane arcs, never to create a new literal implication through a mate. The old boundary points remain distinct and ordered. Any simple literal path from an old positive source projects to a simple topological path: a repeated physical hidden pair would require a repeated literal or both its mate states, both excluded; no old point can be transited. Loops can be discarded from simple literal paths. Multiple carriers can meet at contracted pair vertices even if originally their physical poles differed; the exact mate orientation of that meeting must be checked before any literal concatenation.

## 3. Closed regions P and P*

Define P to contain all literal states reachable from x^+. Since no-self x holds, the observation in Section 2 makes P disjoint from P*=mate(P). Closure of literal reachability immediately makes P forward-closed. If u→v with v∈P*, then mate(v)∈P and the contrapositive mate(v)→mate(u) shows mate(u)∈P, hence u∈P*. Thus P* is backward-closed.

Every ground negative root is in P by the universal-center demands; every ground positive root is in P*. No old positive except x^+ can occur in P; x^- is absent from P. Every physical hidden pair represented by any literal of P has exactly one P state, and its other state is in P*. Therefore the topological projection of all vertices of P is injective; any physical meeting of two paths using only P states is a meeting at the identical literal. A neutral interior literal (outside P∪P*) belongs to a physical hidden pair with no P state.

## 4. Actual descendant intervals

Fix v∈P. If v=x^+, D(v) is all ground by hypothesis. If v is an old negative sink, its descendant set is the singleton endpoint (allowing a zero-length path), so the result is obvious. Empty/singleton sets pose no issue.

Suppose v reaches two ground endpoints a_i^- and a_k^- with i<k. Choose a finite predecessor arborescence of the literal reachability DAG/graph rooted at v: for each reachable vertex other than v use a predecessor on a shortest directed path from v. This is a selected tree of actual arcs, not a statement that the ambient reachable graph is a tree. Select from it the paths to those two roots. They have a common prefix and then permanently diverge; the union of the final branches gives a simple topological arc from boundary a_i to a_k with one internal branch point, after physical matching-edge contractions. All its vertices are reached from v. Its interior contains no old vertex by no old transit. Its topological simplicity follows from the injectivity of the P projection.

For any ground root a_j with i<j<k, x lies on the opposite open boundary arc from a_j relative to the a_i-a_k arc. Take any actual path from x^+ to a_j^-. It uses only P states. By the Jordan separation of the disk by the simple a_i-a_k arc, this path must meet that arc. In the plane comparison graph after contractions, such a meeting occurs at a physical vertex (shared-edge meetings also contain shared vertices). It cannot be at old a_i or a_k because the x-to-a_j path has no such old transit. At the physical meeting, the literal state on both paths is the unique P state of that pair. Consequently concatenate an actual directed path from v to that state (present on the selected tree branch) with the suffix of the x-to-a_j path to obtain v→a_j^-. Thus a_j∈D(v).

Since this works for any two descendant roots and any intervening root, D(v) is a contiguous interval. Notice that v's selected tree served only to choose a simple separating arc; no claim was made about the descendant leaves of an arbitrary x-rooted spanning tree.

## 5. Actual hinge decomposition and complete rectangle

Fix a ground edge a-b, a≠b. Choose any simple actual literal path L=(a^+,...,b^-). It begins in P* and ends in P. Because P* is backward-closed, once entered from the source its vertices form an initial segment of L: if a later state were in P*, all predecessors on L would also lie in P*. Because P is forward-closed, its vertices form a terminal segment. Since the sets are disjoint, there is a well-defined last P* state t and later first P state w. All states strictly between them are outside P∪P*. It is possible that t→w is a direct implication and the interior neutral segment is empty. The path never uses x^± as transit.

Set v=mate(t), which belongs to P. Contraposition of the P* prefix a^+→t gives an actual P path v→a^-. The P suffix gives w→b^-. Therefore A=D(v) contains a and B=D(w) contains b. By Section 4 both sets are nonempty contiguous ground intervals.

For any r∈A and s∈B, concatenate three actual implication paths:

r^+ → mate(v)=t  (contraposition of v→r^-),
t → w             (the chosen hinge segment of L),
w → s^-           (actual suffix path from w to s^-).

This produces an actual demand r-s. If A and B intersect, taking r=s would create old self, so they are disjoint. All pairs in A×B are distinct and demanded.

## 6. No gap: all internal roots meet an actual end segment

The projected L is a simple plane carrier from old a to b by Section 2. Its strictly neutral interior vertices between t,w are physical hidden pairs with no P state by Section 3. For any ground root r strictly in the open boundary arc a-to-b avoiding x, a physical x→r path must intersect L by the Jordan arc separation. The x→r path uses only P states, so it cannot meet the strictly neutral interior at any vertex. A shared edge of carriers gives a shared vertex and obeys the same argument. Old endpoints a,b cannot be transited by the x→r path. Therefore there is a meeting on either the P* prefix through t or the P suffix from w.

- At a prefix meeting with literal h on L, h∈P*. The physical state used by the x→r path is mate(h)∈P (uniqueness of the P literal at that physical pair). Contraposition of the portion h→t of L gives v=mate(t)→mate(h). Follow the actual suffix from mate(h) to r^- on the x→r path. This proves v→r^-, so r∈A.
- At a suffix meeting with literal h∈P on L, the x→r path uses the identical literal h. The portion w→h on L followed by that suffix proves w→r^-, so r∈B.

Thus every root strictly between a and b belongs to A∪B; both endpoints do as well. The two intervals are disjoint and contain respectively a,b. If there were a gap between the intervals, at least one root of that gap would lie between a,b, a contradiction. Hence they are adjacent intervals, and the entire adjacent product A×B is demanded.

In particular, when a=a_i precedes b=a_j, the restricted intervals A∩[i,j] and B∩[i,j] partition [i,j] into a prefix [i,k] and suffix [k+1,j], for some cut k. The demand edge is contained in the complete cross product. This proves the purely ordered condition Q from the actual geometric hinge structure.

This argument never contracts a comparison path into a paid pair, never adds an old-transit wire, and never identifies the two states of a matched pair for literal reachability; all literal splices are separately checked as above.

## 7. Consequences and scope

The earlier exclusive-tag test F* follows immediately: for an edge a_i a_j, any intermediate root adjacent only to a_j must occur in the left part of the Q rectangle, and any root adjacent only to a_i in the right part. They cannot occur in reverse order. A root adjacent to both endpoints may lie on either side. But Q demands all intermediate cross pairs across one cut, and the actual A,B in the proof may extend beyond the chosen edge's endpoints. The actual interval-descendant and hinge statements are stronger structural information than a local check even if Q and F* coincide after all other J conditions in some or all ordered graph classes.

Any old vertex x of an arbitrary feasible B5 graph may be restricted to x and its old demanded neighbors. Delete comparisons incident to all other old vertices and retain hidden network and boundary order of the remaining labels. No old-to-old path between retained labels ever used a deleted old label as transit, so exact demand support survives and no extra demands are created. The universal-center lemma applies to this induced stock. In particular every actual B5 vertex neighborhood has these interval-cap constraints in its inherited circular order, with no triangle-free assumption.

We make no assertion that Q+J is sufficient. For arbitrary graph neighborhoods, additional compatibility among different hinges may be necessary. In particular the new structure is not a claimed complete price theorem, and it does not establish that an arbitrary feasible graph's neighborhood is a permutation graph.

## 8. Native controls

Run `node replay.js` to reproduce the summary. The executable uses exact rational chord placements only as a source of varied genuine physical comparison networks. It first chooses arbitrary ground chords and all x-spokes, assigns random crossing signs, rejects any actual self conflict, and deduplicates by the learned ground support. Therefore its learned ground graphs, including triangles and cliques, need not equal the initial chord sets. The actual matched-pole rotation is independently audited, and the learned old demand graph recomputed by literal BFS.

For every no-self accepted stock it independently reconstructs the literal graph from the actual comparison-pole endpoints and matching map, computes P and P*, every descendant set D(v), every ground demand's simple BFS carrier, and the prefix/neutral/suffix decomposition. It checks:
- P and its mate set disjoint, actual outgoing closure, each nonempty D(v) precisely contiguous;
- every demand path has nondecreasing region tags, physical projection simple, A/B disjoint, all cross pairs actually demanded and adjacent intervals;
- every intermediate boundary root's actual x→r BFS path meets a prefix or suffix physical pair with precisely the required mate/same state and available literal splice (neutral pairs cannot be met);
- Q via an independent full rectangle graph-support checker.

The general proof is Sections 2-7, which do not use a straight chord assumption. Finite controls are supplementary and not used to assert sufficiency or optimal paid counts.

The frozen replay covers exactly 2,000 accepted distinct-support actual networks among 79,772 candidate layouts. 26,077 no-self candidate layouts occurred, of which 24,077 are subsequent duplicate learned supports and are not counted as distinct controls.

- 1,130 accepted grounds have a triangle; 301 have a clique of at least four, 43 a clique of at least five. No comparability conclusion is drawn from this particular random bank.
- 16,129 old roots (including the centers), 18,596 actual paid pairs, 193,368 audited physical darts, 27,077 learned old demands, 6,798 original proper crossings.
- 31,740 actual P literal states, each with nonempty contiguous descendant interval (15,611 internal hidden states); 54,959 total descendant-root incidences, maximum interval size 10.
- 12,948 checked actual ground-edge hinge decompositions, 3,344 with nonempty neutral interior and 9,604 direct hinges; maximum neutral interior two states in this bank. 53,841 projected carrier vertices, 49,753 actual rectangle cross-pair checks, 14,451 intervening ground-root paths, and 14,548 actual prefix/suffix meeting/splice checks.
- All invariants exactly satisfied, zero failures.

The four retained examples include an actual clique-five ground and their detailed random rational coordinates, explicit sign/strand orders, audited physical old supports and hinge summary. The native bank does not bound physical neutral path lengths or establish a forbidden-subgraph characterization.
