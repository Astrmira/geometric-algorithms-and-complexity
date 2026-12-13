# C5: a sixteen-site extremizer needs at least 56 exact pair edges

For **any** set P of 16 distinct points in Euclidean three-space, if its smallest strong net for bounded open balls containing at least three sites has size 12, its exact two-site ball trace graph G has at least **56** edges. No generic-position, four-colorability, or other spatial restrictions: the proof explicitly allows coplanar and cospherical points. An eleven-point net therefore exists whenever G has at most 55 edges. This is not a determination of the unrestricted 16-site extremum.

We use two previous separate results:

* The [universal 55-edge floor](../c5-universal-pair-floor/README.md) proves that in the complement H of G every pair has at most five common neighbors, the graph induced on those common neighbors has maximum degree at most one (equivalently H is W₅-free), and every 12-vertex induced subgraph has at most 39 edges. It also proves the greedy four-block join cap and the full diamond-pair attachment cap used below. These facts require no genericity.
* The [completion-piercing lemma](../c5-completion-flips/README.md) says a nonedge ab of G has at most three completions, where x completes ab if {a,b,x} is a full exact triple. If there are three, the three completions form a clique of G **even in the degenerate coplanar/cospherical case**. That last assertion is the geometric ingredient needed here; the generic two-completion statement alone would not suffice.

## 1. Structural four-block join check

Greedily remove four-sets with maximum internal H-edge count. Every vertex still outside such a four-set has at most two neighbors in it by the W₅ lemma. Therefore every one-sided greedy cross block has at most eight edges. If a removed four-set is globally densest in the considered induced subgraph, the same degree bound applies regardless of ordering.

We need one extra local fact. In a diamond-free graph, suppose two four-sets each induce exactly four edges and their eight cross edges have degree ≤2 on both sides. Then both four-sets must be 4-cycles, and their aggregate is exactly K₄,₄. There are only two four-vertex, four-edge graph types: a cycle or a triangle with one attached pendant. The executable check enumerates the 4×4 cross masks with all row and column sums two and rejects any edge with more than one common neighbor (the exact condition for no diamond subgraph). For cycle/cycle, cycle/pendant, and pendant/pendant, the respective surviving mask counts are 2,0,0; both cycle masks yield K₄,₄. Its two opposite vertices in either 4-cycle see the same two sites of the other four-set. This fact is independent of the earlier full diamond-pair result.

## 2. The K₄-free case

Assume H has at least 65 edges and has no K₄. The greedy four-block upper is 68: at most five internal edges per block plus eight per cross join. Hence there are at most three total defects from four diamonds and six full joins. A diamond is K₄ minus one edge. Full diamond-to-diamond joins cannot be incident twice at one diamond: the missing-edge pair already shares two neighbors internally and gets two more from each full join by the exact diamond-pair template, which would make codegree six. Also a full diamond pair allows at most two outside vertices attaching twice to both diamonds, by the prior complete attachment check.

- **Four diamonds:** at most two full joins, so at least four cross defects, contradiction.
- **Three diamonds:** at least two cross defects within those three, and one internal defect from the last block. The budget forces cross profile 8,7,7 among the diamonds, and all joins into the last block full; hence its four vertices attach twice to both diamonds of the full pair, exceeding the capacity two.
- **Two diamonds:** at most one extra cross defect remains. A full join between the diamonds would force at least seven later vertices to attach twice to both, impossible. Therefore their join has seven edges, all other joins are full, and both low blocks have four internal edges. Their residual eight-vertex subgraph is diamond-free by greedy ordering and each four-set is densest there. The new local check therefore makes the low residual exactly K₄,₄. Take four vertices on one side. Each has exactly four neighbors in the early diamonds (two each), making 16 incidences across eight sites. Convexity shows that the sum over their six pairs of their common neighbors in the early diamonds is at least eight. But each pair already has four common neighbors on the opposite low side; the global cap five permits a sum at most six. Contradiction.
- **One diamond:** the internal budget forces three low blocks with four edges and every join full. Their remaining 12-vertex subgraph is diamond-free by greedy ordering; its three low pairs thus each give the K₄,₄ pattern. Two opposite vertices within any low cycle have two common neighbors there and two in each of the other two blocks, a codegree-six contradiction.
- **No diamonds:** four internal defects alone are too many.

Thus H has at most 64 edges in the K₄-free case.

## 3. The K₄-containing case, with all degeneracies retained

Take a four-clique A in H. Each outside point must complete a pair in A as a full exact triple: the five-point set consisting of A and this point must contain a full exact triple (otherwise its eleven-point complement is a net); there is no full exact triple in A by the pair-connectivity lemma. Its two included A-points must both be G-neighbors of the outside point. Therefore every outside point has at most two H-neighbors in A. Call it good if it has two, and use these two as its label; otherwise call it bad. Every label has capacity three by codegree five, since its A pair already has two common H-neighbors in A.

The remaining two points of A for a fixed good label give the **only** pair of A that a point of that label can complete, and form a nonedge of G. If a label has three good points, the full completion-piercing result says those three are a clique in G, so that label has no internal H edges. For a label of size two, allow its one potential H edge (necessary in degenerate geometry). A label of size one has none. If two adjacent good points have labels sharing exactly one member of A, that member is the hub of a W₅, with the two nonshared A points and the two outside points as rim. Thus edges between good points occur only within the three categories of complementary pairs of labels.

In a category with sides i,j≤3, the good H-edge cap is ij+[i=2]+[j=2]. For category sizes 0…6 this gives [0,0,1,3,6,7,9]. Maximizing over three categories gives 18,16,15,13,12 for g=12,11,10,9,8 good points. At g=8, **only** the category size profile (4,4,0), up to permutation, can reach 11. These small integer maxima are verified by the replay.

Now suppose |E(H)|≥65. The 12-vertex induced bound 39 forces at least 20 cross edges between A and the outside. There are at most four bad points. If their number u≤3, the codegree argument bounds bad-to-good edges by ug for u≤1 or floor(u(g+5)/2) for u≥2 (sum the joint-neighbor estimate over bad pairs). Adding binomial(u,2) bad-bad edges, at most 24−u cross edges, six A edges and the new good-good caps gives 48,56,59,64 for u=0,1,2,3. None reaches 65.

For u=4, g=8 and at most 20 A-outside edges remain. Write B for the four bad vertices, e for their internal H-edge count, and r_j for each good vertex's number of bad neighbors. Sum codegree five over the six bad pairs:
\[
\sum_{j=1}^8\binom{r_j}{2}+\sum_{b\in B}\binom{\deg_{H[B]}(b)}2\le30.
\]
We intentionally omit their extra common neighbors within A. Convexity and degree sum 2e give lower bounds 0,0,0,2,4,8,12 on the second term at e=0,…,6. The corresponding first-term bounds give maxima 26,26,26,25,24,23,21 on the sum of the r_j, by convexity over eight integer slots. Thus e plus all bad-good edges is at most 28. At least 39 residual edges are needed, so good-good edges ≥11. This forces the (4,4,0) profile, with one of the 4-point groups a full K₄ (six edges) and the other at least a diamond (five edges). Each bad point has at most two neighbors in the K₄ (greedy four-set lemma) and at most three in the other group (its four-cycle plus a fully adjacent bad point would form W₅). Therefore bad-good edges ≤20 and including bad-bad edges gives at most 26, below the required 28. Contradiction.

In both spatial cases |E(H)|≤64, so |E(G)|≥120−64=56.

## Exact replay

Run python -B check.py. It verifies the new two-low-block join templates and all small integer bounds, plus the codegree accounting for the lower complete bipartite graph. The previous 12-site and geometry arguments are explicit imports, not new empirical claims. The full unrestricted problem when G is denser than this floor remains open.
