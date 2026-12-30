# Exact six-pair price of the smallest branching complete multipartite circular word

## Theorem

In the unrestricted actual signed-pole disk model without new direct old-old comparisons, the complete six-partite demand graph on nine distinct circular old sites in cyclic color order

    A B A C D C E F E

has exact minimum paid matching-pair price six. Here the three split colors A,C,E each have two singleton runs, and B,D,F are distinct singleton colors in their three different leaf gaps. This is the smallest split-chord dual tree with three leaves and no long run. Its feasibility is not at issue; the result distinguishes the unrestricted optimum from the chromatic lower k-1=5. The upper is analytic; the strict five-pair exclusion is a finite, complete, reproducible geometric certificate. It is not a lower for arbitrary larger branching dual words.

The upper follows from the regional trivalent-tree construction in b5-circular-multipartite-regional-tree-price-proof.md: the three degree-one regions each contain one singleton color, the central region has three ports and no original color, and its one trivalent Steiner triangle gives k-1+1=6 actual pairs. That construction proves exact continuous projection by orienting the tree toward the unique positive color, or setting all hidden values zero when all old values are nonpositive.

## 1. Why the pivot enumeration covers every five-pair network

The universal no-direct one-disk coloring theorem gives t>=5. If a five-pair realization exists, perform productive reduction to a satisfiable bank. It cannot lose a paid coordinate without violating the same coloring bound. Apply the complete physical pivot-elimination theorem in b5-circular-tight-multipartite-physical-pivot-elimination-proof.md; its hypotheses are exactly the present sharp chromatic case.

For clarity, at each step an independent force-sign group F_h is contained in one original color. If it is empty or a proper subset, conditioning the opposite q and deleting fixed coordinates leaves all k_i colors but only t_i-1 or fewer pairs; this violates k_i<=t_i+1. Thus the whole color, and exactly it, must be removed. Conditioning q must fix exactly the single pair h,q, because fixing a second again violates the sharp bound on the remaining k_i-1 colors. By reverse-complement implications, any incoming implication from a different surviving coordinate to h would make q fix the opposite of that coordinate, impossible. Hence h has no comparator to a later surviving coordinate, and every root of the removed color directly contacts h (otherwise its forced literal needs a direct requirement's implication path entering h). Every later-color old root is compatible with q and so cannot have a contact to h. No new physical edge is created in conditional deletion. Thus all the following restrictions on original edges are necessary.

Enumerate all 6! color elimination orders P, using coordinates i=0,...,4 for their first five colors P[i]. The two actual poles of pair i are called h_i,q_i after choosing their sign names from the pivot; no extra sign or pair permutation quotient is needed. Every root of P[i] directly requires h_i. It cannot require q_i too because its word is nonempty. For j<i, such a root may only require q_j (not h_j). For j>i either sign is potentially permitted. A root of the final color P[5] has no pivot but can require only q_j at every earlier pair. Every physical hidden comparator between i<j must use q_i on its earlier-coordinate side, and can use either h_j or q_j on its later side. Comparisons of opposite poles of one actual pair are tautological and may be deleted; any forced sign or duplicate edge can likewise be omitted as in the productive reduction. No trace-minimality or bank-irredundance assumption is used.

If split color P[i] has two old representatives U,V, their actual contacts to h_i form a Jordan crosscut U--h_i--V. All later colors are compatible with q_i in the conditioned bank; their conflict paths avoid this whole coordinate. Two later old roots in different gaps would have different colors (the given noncrossing color order), and their path could not cross the actual spokes. Thus all later colors are on one side. Also q_i lies in that side: otherwise a c_i--later conflict route traversing pair i must start through h_i and emerge at q_i on the wrong side (h_i has no hidden comparator or later-color contact in the stage network), and cannot cross the crosscut without revisiting the coordinate or using an old root internally. All demanded paths would then avoid pair i, giving an invalid smaller budget with k_i colors. The proof preserves the actual geometry, not just logical relations.

There are 108 of the 720 orders obeying these side requirements. No symmetry reduction is made.

## 2. Necessary physical region lists

At every split pivot before the final color, install its mandatory actual two-spoke crosscut between its two old roots, through its own h_i. Distinct such crosscuts are disjoint: they have distinct old endpoints and distinct actual poles, and physical edges do not cross. The region boundary cycles are precisely computed by successively splitting the original rim polygon at the two old endpoints and appending h_i on both new boundary cycles in their induced orders. This is valid whether the final color is split or not. For the star word these chords cut off separate singleton leaf gaps. The two actual regions incident to h_i are the leaf-side and opposite-side regions; each is adjacent to original boundary positions in its corresponding open arc. Therefore the required later-side region for q_i is identified uniquely by membership of its boundary old vertices in that arc. The q_i physical matching edge runs into that region. When i is an unsplit pivot, h_i is attached to its own singleton old root lying on the boundary of one region only, so h_i and its matched q_i are both in that region. No other hidden poles exist.

Assign every old root to the one or two regions touching its site, each split h_i to its two incident regions, and all other poles to their sole regions. A new comparator or old contact must have endpoint region lists with nonempty intersection: a physical edge cannot cross a distinct actual spoke or pass through another pole or old root internally. This is only a necessary prefilter, never treated as sufficient for planarity. In particular all comparison subsets respecting the pivot order and region filter are enumerated, not merely those found by one drawing. At most eight candidate hidden comparators remain per pivot order.

## 3. Full trace/word enumeration

Index the original nine old vertices 0,...,8 and the ten poles 9,...,18, pair i occupying 9+2i and 10+2i. For Boolean trace masks use local pole indices 0,...,9. Hidden model s in {0,...,31} has pole p negative iff its bit floor(p/2) is p mod 2. A comparator pq keeps exactly the assignments where at least one of p,q is negative. There are no full bank assumptions beyond these actual comparisons; all 2^r comparison subsets are used (r depends on the pivot order). Unit word requirements intersect those same negative-sign masks. For each old root, enumerate every nonempty subset of the allowed contacts from Section 1/2, with at most one sign per coordinate and its own mandatory h_i where appropriate. No degree-minimality or redundancy cut is imposed.

The bank must have at least six distinct feasible hidden assignments because the six colors have pairwise disjoint nonempty traces. Within each individual color, all roots have a common witness in the bank conditioned on preceding q_j signs: their pair constraints are nonedges, and the earlier conditional deletion theorem preserves that consistency and restores earlier fixed signs. Here each color has at most two old roots, so direct trace intersection suffices. For any color's selected collection of words, its union of individual word traces must be disjoint from the corresponding trace union of every distinct color (equivalently each cross-color pair of words has disjoint traces). This is checked exactly as bit masks. The code chooses a fixed option-count-based recursion order over the six color classes; each admissible option is visited, and pruning only removes an actual cross-color overlap or an impossible remaining contact count.

The contact count cap used is 17. Contract the five distinct actual matching edges, delete hidden-hidden comparators, retain all old contacts, and add one exterior vertex adjacent to all nine old sites along noncrossing exterior spokes. This is a planar simple bipartite graph on 9+5+1 vertices with 9+e edges, where e is the number of original old contacts: an old word cannot contact both ends of a matching edge, as its trace would be empty. The planar bipartite edge inequality gives 9+e<=2(9+5+1)-4, so e<=17. Isolated components do not invalidate the usual simple planar bipartite bound. This cap follows from physical planarity and is independent of every sign-bank cutoff. The recursion uses only the lower bound on remaining contacts obtained by summing each unassigned color's minimum enumerated option contact count.

The complete exact symbolic survivor inventory is 4518 labeled stocks, including 18 with 15 contacts, 408 with 16, 4092 with 17. These counts allow multiple pivot orders or different redundant edges yielding the same underlying demand graph; no equivalence is removed. They are all the stocks surviving the stated necessary filters, which suffice to cover every physical five-pair realization.

## 4. Three independent physical exclusions on the common complete inventory

The source provides three choices of *physical* check. They share the exhaustive symbolic inventory generator of Sections 1–3, but have different embedding/witness routines.

### 4a. Exact region-face insertion

For each symbolic stock, all mandatory split crosscut edges are already on their two region boundaries. Every other actual edge has one common region (if an edge has two, both are its own mandatory split spoke boundary; verified explicitly). Make the polygon boundary an artificial rim around each region, and try every face insertion of the actual edges in that region. First choose a spanning sequence of edges that introduces each interior vertex by a single dangling edge from a present vertex. Connectivity to the region boundary is guaranteed by the pivot matching/contact structure and checked. At each insertion choose every occurrence of its present endpoint on every current facial walk; repeated occurrences represent different physical corners. Then for each remaining edge between present endpoints choose each facial walk and every pair of its endpoint occurrences and split that walk into the two resulting faces. A lexicographic minimum number of placements is used only to order the remaining edge trials; no candidate placement or face is omitted. This yields an exact extension oracle because restricting any actual disk embedding to the earlier inserted edges produces one of these facial-walk states, including bridge repetitions. The search has no resource bound or inconclusive return.

All 4518 stocks fail at least one actual region, with 11304 region tests, 81414 recursive states, 58806 attempted insertions.

### 4b. Independent whole-disk insertion

A second routine starts from the entire original nine-vertex rim, not any previously cut region. Insert each mandatory split h_i by its first old contact followed by its other old contact, insert all unsplit h_i by their mandatory old contact, then attach every matched q_i as a dangling edge. At each such step try all possible actual corner occurrences. In particular the whole-disk embedding check itself does not require q_i to be placed on its designated side; it tries every placement in the global face search. Only the symbolic generator had the separately proved necessary endpoint region filter. Next insert all other actual edges by all facial-walk splits in an independent routine. Restricting a true drawing to each listed prefix proves exhaustiveness in the same way. It does not combine local positive embeddings or infer physical feasibility from symbolic locality.

All 4518 stocks independently fail in the whole disk, with 129388 recursive states and 106726 attempted insertions. Again no budget exits or inconclusive cases.

### 4c. Direct Jordan witnesses without any face search

A third routine independently uses only edge existence in the full actual graph. For each choice of four increasing old indices a<b<c<d, search simple physical a--c paths with no internal old vertices, enumerating hidden masks and last vertices by depth-first search. Test whether a second b--d path exists in the complement hidden mask by a completely separate breadth-first connectivity computation. A repeated first-path state (identical hidden mask and terminal hidden vertex) need not be explored twice, since all possible future extensions and complement connectivity depend only on this state. When a second path is found, reconstruct it with its BFS predecessors. Directly verify that all edges of both paths are original actual matching or comparison/old-contact edges, their four endpoints alternate in the fixed old order, all internal vertices are hidden, each path is simple, and the two vertex sets are disjoint. Such paths are topologically impossible inside the one disk, by Jordan crosscut separation. There is no logical-planarity assumption and no need to interpret either path as a signed implication route; they are simply two incompatible with-planarity physical connections.

Every one of the 4518 stocks has an explicit such witness. Longest witnessed individual path has ten vertices. This alone is a complete physical exclusion of the inventory, independent of either planar embedding routine. The SHA256 of the deterministic concatenation of one witness record per stock (JSON string of [P, comparator-subset index, per-color word-mask lists, two paths], followed by LF) is 298052b81091c9621c12831958deda6f6f3fe9f11707a9cb3741780147364f90. The source reconstructs and verifies every record, not merely compares a claimed digest.

## 5. Two nontrivial positive controls on the same k, n, t

The same generator and all three physical routines are applied to two different feasible circular orders, on six colors, nine singleton-run old sites, three split colors, and five paid pairs:

- A B A C D E D C F (two nested plus one disjoint split chord; dual path).
- A B C D C B A E F (all three nested; dual path with empty degree-two regions).

The exact constructive tree theorem gives five pairs for each. The generator finds 4555 and 3874 exact symbolic stocks respectively. Both actual face-insertion oracles accept precisely 96 and 254; the direct Jordan witness search excludes exactly the other 4459 and 3620. Thus the three routines agree on these positive controls as well, and the native record retains a concrete accepted word/edge inventory for each. Note that absence of an alternating-path witness alone is not in general a planarity criterion; these positive counts are independently checked by both complete face-insertion routines.

All three checks of the star inventory give 0 surviving, 0 inconclusive, and the analytic six-pair construction attains the remaining possibility. The original exact price is six.

## Reproduction

Run with the standard Node.js runtime and no external modules:

    node replay.js star local
    node replay.js star global
    node replay.js star crosscut
    node replay.js path1 local
    node replay.js path1 global
    node replay.js path1 crosscut
    node replay.js path2 local
    node replay.js path2 global
    node replay.js path2 crosscut

The source and exact native output are included in this archive. The pivot lemma, necessary physical filters, and finite searches are fully scoped above. This result is a computation-assisted strict geometric lower for the specified smallest branching circular word; extension to all branching dual trees remains a new open question.
