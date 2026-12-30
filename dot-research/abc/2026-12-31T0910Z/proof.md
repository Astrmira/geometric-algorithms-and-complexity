# Exact arbitrary-size circular signed feasibility for old vertex cover at most four

This is a finite-kernel-assisted theorem for an unbounded number of actual old boundary labels. Let H have a vertex cover of size at most 4. Its cyclic old boundary order is arbitrary; hidden comparison depth and finite paid budget are unrestricted; every direct old-old edge may be forbidden. Then H is feasible if and only if it passes the same three ordered obstructions previously proved sufficient for n<=9 and for arbitrary old cover at most three:

1. For each proper crossing pair of demanded chords, at least one of the two swapped endpoint matchings is demanded (the local rectangle condition).
2. No ordered F5 pattern: cyclic a,s,b,c,d with ab,sc,sd demanded and ac,bd missing, or the reflected order.
3. No ordered F6 pattern: six alternating A,B labels, A independent, all A-B edges demanded, and at least one B-B demand (including either phase).

The universal geometric necessity proofs are in b5-circular-nonbipartite-ordered-meeting-obstruction-and-six-port-classification-proof.md; the exact arbitrary-graph n<=9 base is in b5-circular-nonbipartite-nine-port-exact-feasibility-proof.md. The adjacent-twin restoration and compulsory-cluster feasibility decomposition were already established, in particular b5-circular-compulsory-cluster-exact-feasibility-decomposition-proof.md. This theorem uses those results, the exact linear cover kernel, and further **complete finite positive certificates**, not any assumption that straight chord switch networks suffice in general. No claim is made for arbitrary graphs with cover >=5, nor concerning minimum paid price.

## 1. Exact bounded ordered kernel

For N>9 pad a supplied smaller cover to four labels if necessary. In cyclic order call the four anchors K0,...,K3, with all other labels S independent. Delete S isolates and collapse each consecutive nonempty false-twin run within each gap to one old representative. The precise restoration theorem uses the actual local fan aggregator and does not require permitting direct old comparisons. Therefore this operation preserves exact feasibility and the reduced induced old graph inherits all three hereditary obstruction conditions. The previous sharp linear kernel proves N'<=6m-4=20.

In gap i the complementary K-column order is K_(i+1), K_(i+2), K_(i+3), K_i. Every active row is a nonempty subset of the four columns; equal rows cannot recur with unequal rows intervening because their min and max weakly decrease and equal extrema force identical sets. If A is an earlier row than B, for u in A before v in B the chords to u and v cross; since the two S olds have no mutual demand, both u in B and v in A must hold. This condition is precisely the same-gap crossing requirement. All reduced gap chains are thus covered by the complete enumeration of distinct nonempty row masks in pairwise compatible earlier/later order.

The replay recursively builds that finite bank and independently enumerates it by nonincreasing extrema chains with at least one strict change at each step, selecting actual subset masks and directly testing each prior/current pair. The two exact banks coincide, with 420 row chains including the empty chain. In particular each gap length is at most seven, since its min and max are both monotone and each transition changes one or both.

Between distinct gaps, the exact two-row condition for any pair of S-K demands is tested directly by putting the K anchors at alternate positions 0,2,4,6, with representatives of their gaps at 1,3,5,7. For different gaps this is valid regardless of positions of other S roots within a gap, since whether two such demands alternate depends only on the distinct ordered gaps and anchors. A crossing fails iff a switched S-K demand is absent; the alternative involving an S-S edge is impossible irrespective of which K-K edges are later included. Thus the preliminary bank compatibility test is necessary for all completed K graphs. Conversely it checks every crossing of distinct-gap S-K demands exactly. It combines with the already exact same-gap test.

The replay enumerates all tuples of four chains satisfying every one of the six pairwise inter-gap compatibility tests, using precomputed finite compatibility arrays. There are exactly 4,187,904 such labeled tuples. We quotient only by the eight symmetries of the specified circular four-anchor order (dihedral D4), retaining the least base-420 encoded tuple. A rotation just cyclically shifts the gap chains; a reflection reverses order of gaps, order of rows within each gap, and the order of the four columns. More explicitly a reflection taking K_j to K_(r+1-j) takes gap j to gap r-j, and column h to 3-h. The replay verifies these exact endpoint relabelings independently for 93,056 actual row contacts; thus quotient cannot discard a geometrically inequivalent inventory. There are 525,225 distinct canonical compatible tuples, 501,495 of size n'>9.

## 2. Maximal-K complete-graph stable proper-cluster certificates

For each canonical tuple with n'>9, temporarily add all six edges between the four K anchors. Perform the compulsory-cluster merging on this maximal K-completion: start from the demanded chords, merge proper-crossing edges, then repeatedly merge two clusters if they have alternating distinct vertices or share at least three old labels. There is no need to assume the maximal completion itself is feasible. We use its clusters only as a monotone **stable cover certificate**.

If all final clusters have proper terminal subsets, their terminal sets cover every possible demanded edge of any actual completion. Further, no two distinct sets share three labels or have alternating pairs. Every true compulsory cluster of any completion is contained in one of these proper sets: initially each demanded chord is contained in at least one set; inductively merging two subsets in different sets would require a forbidden triple-overlap or alternating-pair relation of the containing sets. Hence all possible K subgraphs for that tuple have strictly smaller compulsory-cluster subproblems. This argument does not infer realizability from a maximal graph or count-only heuristic.

The replay independently verifies this proper certificate after the optimized union-find and bitmask cluster merging, using explicit lists to check that every demand edge of the maximal K completion is covered, every cluster is proper, every pair shares <3 old labels, and no alternating pair exists. Exactly 501,437 of the 501,495 large tuples admit such checked proper maximal-cluster certificates; these cover all 64 possible K completions each, without needing to test the three patterns first. The independent verification performs 10,563,940 edge-coverage checks, 36,105,927 distinct cluster-pair checks and 182,459,203 direct alternating-four-label tests. Only 58 tuples require further examination. Their exact table by n' is:

| n' | compatible canonical tuples | maximal full cluster |
|---:|---:|---:|
|10|42205|50|
|11|75709|7|
|12|103352|1|
|13|107554|0|
|14|86174|0|
|15|52382|0|
|16|24035|0|
|17|7948|0|
|18|1855|0|
|19|258|0|
|20|23|0|

## 3. Exhaustive hard-completion verification and actual positive certificates

On each of the 58 hard tuples enumerate every one of the 2^6 actual K-internal graphs. This exhausts all assignments not covered by the previous strictly-smaller-cluster argument, modulo only boundary dihedral symmetry already justified. Reconstruct the actual full ordered graph and check all three obstructions with the original bitmask implementation and independently with direct edge incidence/cyclic tuples (including reflected and rotated F5 and both F6 phases). The two results agree on all 3,712 completions. Exactly 470 pass all three. For each passing completion check adjacent true/false twins and compulsory clusters, independently repeating the original set-union cluster definition with direct alternating tests. The exact results agree on all 470:

| n' | hard completions | passing all three | adjacent twin | no twin, all clusters proper | irreducible |
|---:|---:|---:|---:|---:|---:|
|10|3200|406|236|157|13|
|11|448|56|32|24|0|
|12|64|8|0|8|0|
|sum|3712|470|268|189|13|

The remaining thirteen irreducibles are each realized by an actual split-pole network. The replay puts the old labels on a generic rational convex circle, computes and orders each proper demand-chord intersection exactly with BigInt rational arithmetic, and chooses locally allowed signs by the finite ordered meeting pair-compatibility constraints. All thirteen succeeded on the first such sign choice. For each demanded chord the resulting physical route traverses opposite signs of consecutive intersection pairs; actual pole split orientations occupy consecutive physical rotation sectors. Most importantly the replay then independently verifies all source-to-old-sink signed reachability to equal **exactly** H, and excludes each old self conflict. It checks every actual pole adjacency, physical rotation, augmented connectedness, Euler sphere and designated old boundary face. All thirteen are therefore true geometric feasible realizations, not an inference from SAT or a numerical planar drawing. Maximum 41 paid actual crossing pairs, 1,310 total physical edges across the thirteen positive constructions. Any direct old chord used can be subdivided locally through its own paid matched pair to remove the direct permission; the same exact geometric operation was proved previously, so these witnesses establish feasibility for every D including empty.

## 4. Induction on actual old count

Every induced subgraph of a graph with cover size <=4 retains a cover size <=4 by restricting K and inherits the three conditions. Strongly induct on N. Base N<=9 follows from the earlier exact arbitrary-graph theorem. If the old-cover kernel reduces N, apply induction to its smaller induced graph and expand the run fans and isolates. Otherwise the graph is one of the enumerated compressed inventories.

For a tuple with a checked proper maximal-cluster certificate, every compulsory cluster in the actual completion has proper old label subset. By induction every corresponding induced local graph is feasible, and the exact planar compulsory-cluster decomposition glues them (their polygons have disjoint interiors and compatible boundaries). For a hard tuple, any passing completion has either an adjacent twin (delete one and restore by the exact old-copy/fan lemma), only proper clusters (same argument), or is one of the thirteen explicitly verified positive stocks up to dihedral relabeling. Thus every graph passing the patterns is feasible. Necessity is independent of cover size and was established previously.

This is a bounded finite certificate of a theorem for arbitrarily many old labels. It does not make a negative inference from failed straight switches (none fail in this irreducible bank), nor conflate a maximal-completion cover with the original signed graph. The standalone replay concatenates the two exact source fragments in manifest order, and took about 50.3 seconds native Node. Its auxiliary three-pattern check and stable proper-cluster certificate are independently implemented; the numerical counts above are complete, not estimates.
