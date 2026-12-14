# H53: a 43-edge fourteen-set forces a 38-edge thirteen-set

Consider sixteen distinct sites in Euclidean three-space with minimum strong net twelve at threshold three for bounded open balls. Let H be the graph of absent exact two-site traces. Assume H has 53 edges and every thirteen-set spans at most 37. Then every fourteen-set spans at most 42. Consequently every fifteen-set spans at most 48, the minimum degree in H is at least five, and at most one vertex has degree five. This includes the regime where every twelve-set spans at most 32.

Indeed, minimum-degree deletion leaves at least e−floor(2e/n) edges, nondecreasing in e, so the thirteen-site hypothesis first gives the bounds 43 on fourteen sites and 49 on fifteen. A fourteen-set attaining 43 has minimum degree at least six (delete any one vertex). Its degree list is therefore either 8,6^13 or 7,7,6^12. The two exterior sites have degrees into the core at most six by the fifteen-site bound. Their contact degrees and mutual edge indicator, in descending contact order, are exactly

    (6,4;0), (5,5;0), (6,3;1), (5,4;1).

We exclude these possibilities below. The resulting 42 bound implies the stated fifteen-site and minimum-degree consequences, since deleting two degree-five vertices would leave at least 43 edges.

## Enumerating the cores

Within degree classes choose an ordering maximizing the upper triangle of adjacency lexicographically, reading rows then columns, 1 first. The earlier rows divide the remaining positions into ordered blocks by degree and then earlier adjacency word (neighbors first). The next pivot is the first position of the first block. Within each remaining block, after removing the pivot, its new neighbors form an initial segment, else transposing columns with their corresponding rows would improve the ordering. In build we try all such lengths summing to the residual pivot degree, changing each block into two blocks (ones, zeros; omit empty blocks). A block of remaining degree zero cannot receive an edge, and one with degree demand equal to all other available sites must receive an edge. Sites in that block have identical demand since their degree classes and previous adjacency agree. After each pivot reject demands outside zero to the number of other unprocessed vertices.

The partial symmetry check improve only tries alternative pivots among vertices whose rows are already determined, from the first remaining block. Under a tied prefix its block sizes agree with the original ones, so the counts of neighbors by block excluding the pivot can be compared lexicographically to the stored row counts. If any alternative is larger this labeling cannot be maximal; after a tie the refined blocks still have the same respective sizes and the comparison may proceed. Every tested improvement is thus realized by a permutation, without using unspecified entries. The pfx array stores suffix block sizes for a lower bound on the next initial segment and is saved across recursion.

Use only ok and force on partial edge sets, as justified in the [incidence proof](../c5-h53-incidence/README.md): common-neighbor and true forced-completion witnesses persist in any extension. On fully specified induced prefixes also require the [five-site guard](../c5-h55-five-site-guard/README.md). The two degree lists leave 7 and 1,183 cores.

## Restoring two sites

Generate every viable one-site extension of contact degree 3 through 6. Combine their masks in the four cases above with repeats allowed and quotienting the order at equal degree. Require the same tests on the full graph. Finally apply the [closure and linking test](../c5-h54-tight33/README.md), **removing** its H54-specific cap check and unused shell initialization. Neither the H54 clique nor biclique restrictions are assumed. Not rechecking all thirteen-site counts only admits extra candidates.

Run `sh replay.sh` with sibling packets present. The first two blocks give degree-list index, pivot, attempted residual rows and those recursing; pivot 14 is full cores before and after the five-site guard. The next line gives cores, admissible mask totals for contact degrees 3,4,5,6, pairs tried and raw labeled full survivors. The final line gives raw, nonisomorphic, forced-closure-consistent and linking-consistent counts, then a duplicate and an unused zero. The 40,198 raw outputs yield 32,618 classes, 6,212 after closure, and none satisfy linking.
