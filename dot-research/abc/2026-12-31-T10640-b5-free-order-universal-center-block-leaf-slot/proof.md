# B5 universal center with triangle-free ground, free circular order: exact intrinsic block-and-leaf-slot characterization

**Status: proved.** This theorem concerns one old universal center x and a triangle-free induced ground demand graph G, with the circular order of x and ground labels FREE to choose. It refines the independent fixed-order adjacent-run rectangle theorem. It is a genuine unordered graph characterization, not a claim about minimum paid price or about multiple unrestricted centers.

In addition to the exact criterion, we obtain an infinite family of induced-minimal nonrealizable triangle-free ground graphs; every proper ground induced subgraph is realizable under some circular order, although the full graph is not. This shows that no bounded-size forbidden-induced-subgraph test can characterize all free-order single-center stocks.

## 1. Statement and definitions

For distinct vertices u,v of a simple graph, call them false twins when their open neighborhoods are equal. Equality of neighborhoods defines an equivalence relation (also allowing identical vertices), and each class is independent: if u,v were adjacent, N(u) contains v while N(v) does not. Between any two classes adjacency is either complete or empty. Let Q be the usual simple graph obtained by contracting the maximal false-twin classes to one representative each. Isolated vertices, if present, form one such class.

For each connected nontrivial component of Q (at least two vertices), use the ordinary graph block decomposition: bridges count as two-vertex edge blocks, and maximal biconnected subgraphs as nontrivial blocks. A cut vertex means articulation point within that component.

The following are necessary and sufficient for free-order physical B5 feasibility of the prescribed graph with universal center x:

**(B)** Every block is either a single edge or a chordless 4-cycle. Each 4-cycle block has exactly two cut vertices, and those two are adjacent on the 4-cycle.

**(P)** The induced graph on all cut vertices is a path (an empty or singleton path is allowed). Call this path the cut spine s_1,...,s_k. Every 4-cycle block contributes its edge between its two adjacent cut vertices to a spine gap, termed a square gap. Other spine gaps are bridge gaps. A component with no cut vertices and satisfying (B) is just one edge.

**(L)** Every leaf attached to a cut-spine vertex can be assigned to one of its two neighboring gaps, with every gap capacity one and square gaps forbidden. There is one additional outside gap at each end of the spine, available for leaves. Equivalently, split the cut spine into maximal consecutive vertex segments linked entirely by bridge gaps. A segment strictly bounded by a square gap on each side must contain at least one vertex with NO attached leaf. Segments meeting either spine end automatically meet the capacity constraint. Since Q has no distinct false twins, at most one leaf is attached to each cut vertex.

Single isolated components of Q are always allowed. The conditions use only graph invariants and thus do not involve any circular drawing test.

An equivalent constructive graph description before maximal twin contraction: every connected nontrivial component is an independent-vertex blow-up of a path of singleton spine groups, with each spine edge expanded to a complete rectangle on its two ends by allowing at most one additional group on each end, facing that gap. If both additional groups occur, the resulting factor is a 4-cycle at the group level; if just one occurs, it is a leaf attached to the opposite spine. Adjacent gaps share only the spine group at their common run. The intrinsic version (B),(P),(L) is stronger operationally because it tests the canonical maximal twin quotient rather than guessing a quotient or ordering.

## 2. Twin reduction is exact

Any physical B5 representation with universal x and all ground labels gives a representation on one representative of every false-twin class: remove comparisons incident to other ground labels (which cannot serve as transit old vertices), retaining all hidden matching pairs and other comparisons. No new old demands or self conflicts arise under deletion, and all required retained old relations remain via their original literal paths. The fixed boundary inherits the reduced circular order. This proves feasibility of Q whenever G is feasible.

Conversely if Q is feasible, its fixed-order adjacent-run rectangle characterization from the sibling theorem applies. Replace each representative by the entire nonempty false-twin class, as a consecutive block of old roots in the same monochromatic run. Expand each participating suffix/prefix to the whole classes of its participating representatives. Each remains a suffix/prefix, every enlarged cross-run edge is exactly the complete adjacency between its classes, and no new same-class edges appear. These are precisely G's old statuses. The fixed-order adjacent-run theorem gives an actual physical B5 representation of the expanded stock. Thus G and Q have equivalent free-order feasibility.

Components may be handled independently: restriction to one component is necessary. For sufficiency place their linear ground orders consecutively, preserving each internal order, and independently flip each next component's bipartite coloring when needed so that adjacent component endpoint colors differ. Components then have disjoint monochromatic runs; the new boundary run gap between components has empty rectangle. Isolates can be treated as singleton components. Place x once, at the cut before this concatenated order. The combined instance satisfies the exact same adjacent-run condition. Hence it suffices to prove the criterion for a connected twin-free Q.

## 3. Necessary component structure from the fixed-order theorem

Take a connected twin-free Q with at least one edge and any feasible circular order. Cut at x, use its proper two-coloring and consecutive maximal monochromatic runs R_1,...,R_h from the fixed-order theorem.

Every consecutive gap has nonempty rectangle: an empty gap separates the earlier and later roots with no possible edge crossing it. At every internal run R_i, 1<i<h, the prefix active toward the previous gap and suffix active toward the next gap have nonempty intersection. Otherwise, no vertex of that layer touches both neighboring layers, so the graph splits into left and right connected components (any unused middle vertex would also be isolated). Their union is all of R_i since Q has no isolates. Every vertex of the first/last run is active toward its only adjacent gap.

In an internal run, partition into L_i (only previous gap), M_i (both gaps), R_i' (only next gap). These three groups appear in that order, with M_i nonempty. Within any of these groups all vertices have exactly the same open neighborhood, because each gap is a complete rectangle. Twin-freeness therefore makes every nonempty group a singleton. In each endpoint run all vertices have identical neighbors in its only rectangle, so it is itself a singleton. Denote its one vertex and each internal both-gap vertex by a_i. These a_1,...,a_h form a path with actual edges a_i a_{i+1}. For each gap i the full bipartite graph on its participants is a complete rectangle:
- left side a_i plus optional one next-only vertex in R_i;
- right side a_{i+1} plus optional one previous-only vertex in R_{i+1}.

There are no other edges. Distinct gap graphs share only the common a_i with an adjacent gap; nonadjacent gap graphs have no common vertices. The elementary cases are an edge, a two-edge star (only one optional vertex), or a complete bipartite K_{2,2} (both optional vertices). A two-edge star has only bridge blocks. Its optional vertex is a leaf at the opposite a_i. A K_{2,2} gap is a complete 4-cycle block. Its two optional vertices are non-cut and cannot occur elsewhere. Its two a endpoints are adjacent, and both endpoints are cut vertices: endpoint runs had no optional vertices, so a square gap must be internal, and each of its a endpoints attaches to another nonempty spine gap beyond the square. This proves (B).

Every internal a_i is a cut vertex (removal disconnects the nonempty earlier and later components). Endpoint a_1 or a_h is a cut vertex exactly when it has an optional leaf neighbor in addition to its next spine neighbor. All optional vertices are either leaves or noncut square vertices. Thus the set of cut vertices is a consecutive subpath of the a-path, possibly empty or singleton, and its induced graph is that path. This proves (P).

In the full a-path layout every leaf outside the cut path is either:
- an optional vertex of one gap with the other optional vertex absent, attached to the opposite endpoint a_i; or
- an endpoint a_1 or a_h which has degree one and is not a cut vertex.

In the first case assign that leaf to that gap. The gap is not a square and cannot receive a second leaf, because two optional vertices would form the square and both be degree two. In the second case assign the endpoint to the corresponding exterior gap of the retained cut path. The first case may also fall in such an exterior gap when a-path endpoints were removed from the cut path; it cannot produce a conflicting second leaf there, since the two leaves would have the same sole neighbor and would violate twin-freeness. In any case at most one leaf is attached to the same cut vertex. All assigned gaps are incident to their cut-spine leaf neighbor, have capacity one, and no square gap receives a leaf. This proves (L).

## 4. Exact leaf-slot criterion

Suppose (B),(P) hold. Index cut vertices by 1,...,k and spine gaps by i between s_i and s_{i+1}; index the left and right exterior gaps by 0 and k. Every leaf has exactly the two candidate gaps incident to its spine neighbor, except that square gaps are blocked.

Break the spine into maximal consecutive vertex segments [p,q] separated by square gaps. If the segment is bracketed by square gaps (p>1 and q<k), it has only q-p available bridge gaps for q-p+1 vertices. A leaf at every vertex would exceed the total capacity. This is necessary.

Conversely if a bracketed segment contains a leaf-free vertex j, assign each leaf on a vertex i<j to its right gap i, and each leaf on a vertex i>j to its left gap i-1. These gaps are all available and distinct: indices of the first set are <j and those of the second are ≥j. Every leaf is assigned. If the segment meets the left exterior end, assign every leaf to its left gap; if it meets only the right exterior end, assign every leaf to its right gap. These are also available and distinct. Assignments of different segments cannot conflict because there is a square gap between segments and that gap is never assigned. This proves the stated simple equivalent form of (L) and gives a direct constructive assignment.

## 5. Sufficiency: recover an actual circular order

Let connected twin-free Q satisfy (B),(P),(L). If Q has no cut vertices, it is an isolated vertex or an edge, both trivially have feasible one-center orders. Otherwise list its cut spine s_1,...,s_k.

Each non-cut vertex either belongs to a square block, where it is one of that block's two non-cut vertices, or belongs to a bridge block only. In the latter case it is a leaf: a non-cut vertex belongs to just one block, and a bridge has only one incident edge there. A square gap is unique to its block because distinct blocks cannot share an edge. Every spine edge unmarked as square is a bridge. Every remaining edge is a leaf edge or one of the three other edges of a square. This enumerates all graph support.

Build one monochromatic run for each spine vertex, alternating colors along the spine. In run i reserve in order a left-facing slot, s_i, a right-facing slot. Auxiliary slots are initially empty. Some runs or exterior runs will have only one vertex.

- For square gap i, its four vertices comprise s_i,s_{i+1}, plus exactly one other vertex a of the color of s_i and one other b of the color of s_{i+1}. The edges are s_i s_{i+1}, s_i b, a s_{i+1}, a b. Put a in run i's right-facing slot and b in run i+1's left-facing slot. This makes precisely the suffix {s_i,a} × prefix {b,s_{i+1}}.
- For a leaf assigned by (L) to an interior bridge gap incident to its spine neighbor, put it into the opposite run's slot facing that gap. If attached to s_i and assigned right, it lies in the left-facing slot of run i+1; if attached to s_{i+1} and assigned left, it lies in the right-facing slot of run i. The rectangle is then either {s_i} × {leaf,s_{i+1}} or {s_i,leaf} × {s_{i+1}}. If no leaf is assigned, it is the singleton × singleton rectangle. Capacity one is exactly why no spurious leaf-leaf edge is introduced. A square gap is unavailable, so no leaf can occupy a square's slot.
- For an exterior-gap assignment, insert the corresponding leaf as a new one-vertex run immediately outside that spine end, in the opposite color. Its gap rectangle includes only the adjacent spine vertex, not internal-facing auxiliary vertices.

The order within each run is left-facing slot if present, then spine vertex, then right-facing slot if present. Every vertex is used exactly once, and each gap's actual support is exactly the complete suffix×prefix rectangle just described. Two slots of a common run are distinct and play no other role. The middle spine vertex is intentionally the common element of both adjacent participating sets, recreating the necessary overlap without unwanted extra edges. No nonadjacent gap has any edge. Hence the fixed-order theorem gives a physical realization. This proves all three tests sufficient and completes the exact unordered characterization.

## 6. Forest corollary: caterpillar iff

In fact any forest G, before quotient, admits some physical single-universal-center circular order if and only if each connected component is a caterpillar (its non-leaf vertices induce a path, allowing isolated or short paths).

Direct necessity from the run-rectangle theorem avoids subtleties about twin blow-ups. Let v be any vertex and consider two neighbors w,w' in ONE adjacent run. If either has another neighbor in v's run, complete gap rectangle gives the other neighbor to both w,w', making a 4-cycle with v. Thus neither can have any additional neighbor in v's run. If both are non-leaves, both must touch the other side of their own run, hence share every root of that next neighboring rectangle, again creating a 4-cycle with v. Therefore at most one neighbor on each side of v's run is non-leaf. v has at most two non-leaf neighbors. In a tree, the subgraph induced by non-leaves is connected whenever nonempty (interior vertices of their unique connecting paths are non-leaves); it has maximum degree at most two and is acyclic, hence a path.

Conversely take a caterpillar spine of non-leaves, in linear path order, with successive opposite colors. Place each spine vertex in its own run at the run's end. Put every pendant leaf of a spine vertex into the next run before the next spine vertex; the final spine's leaves form an extra final run if needed. Then each gap's rectangle is its single previous spine vertex times all vertices of the next run. Consecutive component orders can be concatenated with color flips as in Section 2. Isolated vertices and isolated edges are trivial. This is a direct realization order. In particular the subdivided three-arm claw (seven ground vertices) is a free-order obstruction even though the ground is itself a tree.

## 7. An infinite induced-minimal obstruction family

For every integer m≥1 construct a ground graph F_m.

- Start with the spine path s_0-s_1-...-s_m-s_{m+1}.
- Expand the first gap s_0s_1 into a 4-cycle block by adding two vertices, one on each color side, so the edge s_0s_1 is retained as one side of the square. Expand the last gap s_m s_{m+1} similarly by two fresh vertices. Intermediate gaps remain bridges. For m=1 there are two distinct squares sharing s_1.
- Attach one new private degree-one leaf to EVERY spine vertex s_0,...,s_{m+1}.

F_m has 2m+8 ground vertices, edges m+1+6+(m+2)=2m+9, is connected, bipartite, and triangle-free. It has no false twins: all spine vertices have degree at least three and distinct private leaf neighbors; leaves have distinct sole neighbors; square auxiliaries have degree exactly two, with distinct auxiliary partners and spine neighbors. Thus F_m is already the canonical quotient.

Its blocks are precisely the two squares and bridge edges. Each square has its two adjacent spine vertices as cut vertices, and all spine vertices are cuts. Conditions (B) and (P) hold. But the central bridge-linked segment s_1,...,s_m has both square boundaries unavailable, with m attached leaves and only m−1 interior slots. It fails (L) by one unit. So F_m has NO possible circular order of old roots that is realizable for the universal center, regardless of the number of paid pairs.

Remarkably, deleting ANY one ground vertex gives a feasible free-order instance. Here is a uniform proof, using the exact criterion and its twin reduction rather than fixed layouts.

1. Delete a leaf of any central spine vertex s_i, 1≤i≤m. This segment then has a leaf-free vertex. The block/cut chain persists and every other segment meets an exterior gap; (L) is repaired. All remaining vertices still form a legitimate rectangle-chain order by Section 5.
2. Delete the leaf at either outer endpoint s_0 or s_{m+1}. Describe the left case. In the first square, s_0 now has exactly the same two neighbors as the square's same-color auxiliary a (both neighbors are s_1 and the opposite auxiliary b). Merge these false twins. The resulting left square has become a path b-w-s_1, where w is the merged class and b is a leaf at w. The formerly blocked left square gap is now a bridge to an exterior cut-chain end. The remaining right square is the only square, so all bridge segments meet an exterior gap. The required ordering exists. Expanding the merged class preserves it. The right case is symmetric.
3. Delete one of the four square auxiliaries. The affected square becomes a two-edge path consisting of its spine edge and one fresh leaf at a spine endpoint. This fresh leaf is a false twin of that endpoint's private leaf, so merge those leaves. The affected square is now a bridge. Again at most one square remains and every bridge segment has an exterior end, proving feasibility for the quotient and hence the stock.
4. Delete s_0 or s_{m+1}. Its private leaf becomes isolated. In the affected square, removal of that outer vertex leaves a two-edge path extending from the remaining spine endpoint, with the surviving auxiliary next to that endpoint serving as a new cut-spine end and the other auxiliary its terminal leaf. The rest is unchanged. There is only one square, all bridge segments meet an exterior end, and the isolate is separately feasible.
5. Delete a central spine vertex. Its private leaf becomes isolated. If it is not incident to either square, the backbone separates into two components each having at most one square, an ordinary cut-spine path, and an exterior end for every bridge segment. If it is incident to a square, that square loses one endpoint and its detached outer component is the four-vertex path consisting of the outer endpoint's private leaf, the outer endpoint, and the two remaining auxiliaries. This component is a caterpillar and is feasible. Any remaining backbone components have at most one square and the same valid path structure. If m=1 and the deleted spine vertex is the shared endpoint of both squares, both detached components are such paths. Hence every component is feasible in all cases.

In cases 2-5 any additional equal-neighborhood leaf classes may equivalently be merged before applying the criterion; the constructed graph is a valid path-of-rectangles graph as explicitly described. No new square or blocked slot is introduced by the deletion. Combining components gives a free-order realization of the one-deletion stock. Feasibility is hereditary under restricting old roots (no transit), so every proper ground induced subgraph is feasible.

Consequently the family F_m is an infinite family of distinct induced-minimal obstructions of unbounded size, even among connected bipartite triangle-free graphs satisfying the block and cut-spine conditions. There can be no finite forbidden-induced-subgraph characterization of free-order universal-center feasibility: any obstruction list would have to contain every F_m up to isomorphism, since none has a nonrealizable proper induced subgraph. This contrasts with the exact fixed-order J+F criterion, which uses explicit order-sensitive local and fan tests. The free-order graph problem genuinely contains a global leaf-capacity obstruction not reducible to a bounded induced neighborhood.

## 8. Independent exact native controls

Run `node replay.js` to reproduce `native-summary.json`.

The executable carries two logically separate routes for the free-order classification. The intrinsic route computes maximal open-neighborhood twin classes, exact biconnected edge blocks by DFS, actual articulation set by block incidence, the induced cut path, square gap tags, and the simple leaf-slot segment assignment. For all successful inputs it restores an explicit labeled order, expands the twin classes, and independently checks the correct adjacent-run support.

The comparison route enumerates every composition of the ground count into positive run lengths, and every independent nonempty suffix-prefix size pair or empty gap. It builds all ordered support masks directly, with no block/twin criterion. It then closes these masks under ALL ground permutations, optimizing only by skipping a support already in a previously generated isomorphism orbit. Compare both routes against ALL triangle-free labeled demand graphs through 7 ground vertices:

| ground n | all graphs | triangle-free | ordered supports | free-order feasible | feasible isomorphism orbits | intrinsic feasible |
|---|---:|---:|---:|---:|---:|---:|
|0|1|1|1|1|1|1|
|1|1|1|1|1|1|1|
|2|2|2|2|2|2|2|
|3|8|7|6|7|3|7|
|4|64|41|20|41|7|41|
|5|1024|388|69|376|13|376|
|6|32768|5789|241|4937|33|4937|
|7|2097152|133501|845|82237|77|82237|

Every successful labeled stock has a recovered explicit order and matching rectangle support; no difference. At n=7 the rejected counts by first failed condition are 47,904 block, 2,520 square-cut, 840 cut-path. No small stock reaches the larger leaf-slot obstruction. The first 6,066 admitted physical replay stocks (all accepted n=2,...,6 and a deterministic n=7 subset) have actual signed matched-pole rotation and independent literal BFS: 42,678 old, 63,565 paid pairs, 607,376 audited darts, 66,915 learned old pairs, 24,287 proper crossings (20,074 ground-spoke, 4,213 ground-ground). Physical budgets here are explicit constructions, not optimal prices.

The F_m controls include m=1,...,10,50,100 (ground sizes 10,...,28,108,208). Each full ground graph is rejected precisely for leaf-slot and every single-ground-deletion stock recovers a valid labeled order. For all 190 deletions with m≤10, actual physical networks were constructed via J+F with independent rotation/literal audit: 3,940 old, 6,430 paid pairs, 61,580 darts, 7,480 learned old pairs, 2,570 proper crossings. For the two larger sizes, all 316 deletions verify the exact explicit order/rectangle rule; they are not claimed to be physical rotation replays (the general proof provides physical feasibility). The seven-ground subdivided claw control likewise fails cut-path, while all seven single deletions recover orders.

No empirical inference is used for the general result: Sections 2-5 prove the criterion, Section 6 proves the forest corollary, and Section 7 proves the infinite family independently of the finite controls.

## 9. Scope

The one-center fixed/free-order triangle-free model is now structurally characterized. Multiple centers, triangles in a universal center's ground neighborhood, and unrestricted B5 minimum paid price remain different questions. The leaf-slot obstruction proves arbitrary-order nonrealizability for this exact single-center subclass, not an algorithmic claim for other graph problems or a graph-only characterization of unrestricted B5. No priority assertion is made here.
