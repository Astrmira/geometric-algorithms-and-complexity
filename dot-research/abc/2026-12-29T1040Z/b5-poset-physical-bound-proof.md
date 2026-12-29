# A 3t-2 physical planar clique bound for pure implication sign banks

**Setting and result.** Use the actual free-placement plane polar network with t paid matched pole pairs, inter-pair comparison wires and no old-to-old direct wires. Suppose its hidden sign bank, after one global choice of coordinate flips, contains both all-zero and all-one sign assignments. Thus every comparison forbids a mixed pair of signs, and the bank is a pure monotone implication (poset-filter) bank, possibly with strong equivalence classes. This is a much wider class than the earlier Cartesian product of monotone chains.

**Theorem.** For t>=2, an old clique of n terminals in this actual physical planar subclass satisfies n<=3t-2. The proof is a geometric multigraph face bound using the sign bipartition, not an enumerative result. The t=1 class has its ordinary exact bound n<=2. A more specific inequality after deleting trivial one-contact labels is n<=3t-4+z, where z<=2 counts the homogeneous two-contact old words that remain after all mixed two-contact vertices are suppressed. The theorem does not yet prove the conjectural 2t bound for arbitrary pure poset banks.

## 1. Safe physical elimination of one-contact old terminals

First delete comparison wires that duplicate another physical comparison or impose only the identity between the two matched opposite poles, and delete unproductive pairs. All old clique demands retain their signed paths and there are no self-reaches. A productive hidden pair is unforced, as proved earlier; every old terminal is individually positive-feasible.

If an old terminal has just one contacted hidden pole, its old positive trace consumes one whole sign fiber of that hidden coordinate. All other old traces, being nonempty and disjoint from it, lie in the opposite sign fiber. Remove that old site and restrict the hidden sign bank to the opposite sign. Since the bank is pure implication, fixing a sign propagates forced zeros to all relevant predecessors and forced ones to all relevant successors (or their sign-equivalent classes). Delete all forced-sign pairs and their incident wires. Every remaining comparison between a fixed and a free coordinate is tautological on the resulting fixed fiber: if it imposed a further restriction on the free sign, that coordinate would also be forced. Thus the conditional bank on the remaining free coordinates is exactly the bank given by the original retained comparison wires between them. It is again a pure implication bank containing all-zero and all-one in those normalized remaining signs. Every surviving old trace was entirely in the restricted fiber, so its requirements on deleted fixed coordinates can be omitted; it maps bijectively to its surviving nonempty trace. The exact signed-reach/incompatibility equivalence from the productive implication theorem shows that the old clique comparisons are all preserved. No new physical edges or coordinate fusion are needed: the entire new graph is a subgraph of the original plane physical graph. Delete any newly unproductive pairs as well.

This reduces n by one and t by at least one, so the quantity n-3t strictly increases by at least two. If a hypothetical initial counterexample n>3t-2 has t>=2, then n>=5. After this operation n is still at least four, and the retained bank must have t'>=2: a bank on at most one hidden coordinate has at most two allowed states and cannot have four nonempty pairwise disjoint old traces. Thus repeated elimination would leave a counterexample with t>=2 and all old degrees at least two. If t remains positive a zero-contact old trace would be the whole bank, contradicting n>1. The process is finite as t decreases. It suffices to prove the stated bound in this normalized situation. This elimination really preserves physical signed planarity; it is not the potentially nonplanar cross-fusion of an opposite two-word block.

## 2. Suppress the mixed two-contact old vertices

Fix normalized labels of the two physical poles of each pair by whether they are positive at bit one or at bit zero. A pure implication comparison forbids a mixed pair of bits, so every comparison wire joins physical poles of opposite normalized types. The required matching edge also joins opposite types of the same variable.

A terminal's contact requirements are the signs making its contacted physical poles negative. A homogeneous word (all its required bits zero, or all required bits one) contains the corresponding full extreme assignment. Hence in a disjoint old clique trace family there is at most one homogeneous all-zero word and one homogeneous all-one word, **regardless of degree**. Let m be the count of mixed-sign old vertices of exactly degree two, and suppress each such old vertex into one edge between its two contacted physical poles, by an edge contraction on its degree-two path. Those two contacts are of opposite physical types since the old requirement signs are mixed; the suppressed edge joins opposite types. This is a topological graph operation only; the suppressed edge is not interpreted as a new comparison inequality.

Let n'=n-m be the number of old vertices left in the resulting plane multigraph. Write h for the number of nontrivial hidden comparison edges, and

    d' = sum of the contact degrees of the n' remaining old vertices.

They all have degree>=3 except possibly homogeneous degree-two old vertices, of which there are z<=2. Thus

    d' >= 3n' - z.

The new physical graph has

    V=2t+n', E=t+h+m+d'.

Every edge among hidden poles (matching, comparison or suppressed old edge) now joins opposite normalized types; hence the hidden-only subgraph is bipartite. No edge joins two remaining old sites.

## 3. Connectivity, loops, parallel edges and two-edge faces

The original graph can be assumed connected after deleting unproductive pairs: all old vertices of a clique with at least two old sites are joined by their serving paths in the underlying physical graph, and every productive hidden pair lies on such a path; its mate is joined by its matching edge. In our counterexample normalization n>=5 and t>=2. Suppressing an old degree-two site preserves connectivity, since it replaces a path with an edge. The resulting graph has V>=2t>=4 vertices and no isolated component or single-edge component.

There are no loops. A degree-two old site contacts poles of two distinct variables, since otherwise contacting both opposite poles would make its own positive trace empty. Actual comparison and matching wires have distinct endpoints, and all identity and duplicate comparisons were discarded. Moreover no two different suppressed old vertices can give the same unordered pair of physical contact poles: those old words would be identical, hence their nonempty traces equal, contradicting disjointness. A suppressed edge also cannot coincide with a matching edge, by the same prohibition on a terminal contacting both signs of one pair. Actual comparison wires are simple after removing duplicates and identities. Consequently the only possible parallel pair is one actual comparison wire together with one suppressed mixed old edge on the same two poles. There are no parallel triples or overlaps between different suppressed edges. Write k for the number of these comparison/suppression duplicate pairs.

In any connected loopless plane multigraph with more than two vertices, a facial boundary of length two either traverses two distinct parallel edges or would traverse a single edge twice. The latter cannot occur here: if the two darts of one edge bound an entire length-two face, its facial walk at each endpoint immediately returns along the same edge. The cyclic rotation at both endpoints then has degree one, so by connectivity the entire graph would be that single edge, contrary to V>=4. This argument explicitly handles bridges, whose two darts may occur on a longer repeated-vertex face boundary but cannot create a separate two-step face in a larger connected graph.

Similarly one parallel pair can bound at most one length-two face here. If its two opposite oriented digons were both entire faces, at each endpoint the cyclic rotation would transition between those two incident edges in both directions, leaving no room for any other edge; their component would consist only of the two vertices and that pair. Connectivity with V>=4 excludes this. Therefore the number T_2 of faces of length two satisfies

    T_2 <= k.

This bound applies to arbitrary embeddings of our connected plane multigraph and does not assume two-connectivity or absence of bridges.

## 4. Every triangular face consumes a non-duplicated comparator

The hidden-only graph is bipartite, so an elementary triangular face cannot consist of three hidden poles. A length-three face of a loopless multigraph uses three distinct vertices (a repeated vertex would require a loop to close the third step). No triangular face can include two old vertices because old-to-old wires are forbidden. Thus every triangular face contains exactly one remaining old vertex adjacent to both endpoints of one hidden edge.

That hidden edge cannot be a matching edge: the old vertex would contact opposite poles of a single variable, violating nonempty feasibility. It cannot be a suppressed mixed old edge: the remaining old word would specify the same two required signs as that removed old word and its trace would be a subset of the removed word's nonempty trace, contradicting the original clique's pairwise disjointness. Finally if an actual comparison edge is parallel to a suppressed old edge, neither copy can occur on a triangle with a remaining old, for exactly the same contact-endpoint reason.

It follows that every triangular face uses a comparison edge *not* among the k duplicated supports. Each of those h-k eligible comparator edges is incident to at most two faces. Let T_3 denote the triangular face count. Then

    T_3 <= 2(h-k).

The triangle and digon bounds are independent of each other. In particular the duplicated comparator edges do not earn triangle credit in addition to their potential digon credit.

## 5. Euler closes the 3t-2 bound

All other faces have length at least four, since there are no loops or other length-two cases. Facial boundary lengths counted with edge multiplicity give

    2E >= 4F - 2T_2 - T_3.

Using Euler's formula for the connected plane multigraph, F=E-V+2, yields

    E <= 2V - 4 + T_2 + T_3/2
      <= 2V - 4 + k + (h-k)
       = 2V - 4 + h.

The possible duplicated comparator/old-suppression edges are exactly accounted for: their k possible digon faces cancel the corresponding loss of k eligible triangle supports. Substituting the counts from Section 2 gives

    t+h+m+d' <= 2(2t+n') - 4 + h,
    m+d' <= 3t + 2n' - 4.

Since d'>=3n'-z,

    n=m+n' <= 3t - 4 + z <= 3t - 2.

This proves the claimed bound after normalization and contradicts every initial counterexample, so by Section 1 it holds in every actual pure implication planar clique realization with t>=2. The proof uses original physical pole signs after suppressing only old vertices and never identifies hidden sign classes in a way that could destroy a planar embedding.

## 6. Exact controls including genuine parallel digons

The companion replay uses the earlier explicit sphere construction for all 144 two-chain length pairs a,b=1,...,12, retaining their actual physical vertices, matching/comparison edges, old contacts, and oriented faces. It suppresses exactly the mixed two-contact old vertices; it reconstructs the reduced face walks, checks every triangle uses only an eligible comparison, verifies every digon uses a duplicated support, verifies the face counts and multigraph Euler inequality, and checks the old-degree lower bound. At a=b=12, the actual original K48 has two mixed corner old words suppressed, 94 reduced vertices, 184 edges, and 44 eligible triangular faces. There are no duplicates in these particular two-chain examples.

An independent literal “single-chain contact” control exercises precisely the parallel-edge issue. Start with the ordinary physical monotone spine, one old site at each internal cut and the two extremes. Suppressing its internal mixed two-contact old vertices creates a path with one duplicate comparison edge on every comparison gap. The replay supplies all oriented digon faces and the outer boundary walk as **edge-ID darts** (so the two parallel copies are genuinely distinguished), verifies every dart occurs once and every vertex rotation is a single cyclic link, and verifies Euler characteristic. It checks all 31 lengths t=2,...,32; in these reduced graphs exactly t-1 digons and zero triangular faces occur. At t=32 it has 66 vertices, 96 edges, 32 faces, 31 duplicate digons, and outer boundary length 130 (which includes the bridge traversals). This control explicitly shows why an outer walk can repeat bridges without contributing any spurious two-step face. It is intended to audit the digon accounting; the two extreme old sites in that particular control still have degree one and are not used as a normalized 3t-2 test.

**Scope.** This theorem improves the provable arbitrary-size bound to 3t-2 for the broad class of physically planar pure implication/poset sign banks and does not assert it is optimal. The independent two-chain/product-chain theorem gives exact 2t for those subfamilies. The remaining pure-poset gap requires further control of the mixed-contact paths and the propagation between their cut boxes. Neither this nor the seven-pair finite result establishes the unrestricted c(t)=2t conjecture for t>=8.