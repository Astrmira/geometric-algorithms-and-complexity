# Two-ended clique suppression strengthens the compatible circular split-tree bound

This is a strict improvement of the upper bound in the immediately preceding port-substitution/circular-split-tree theorem. Its model, graph-labelled-tree compatibility, actual signed physical seam composition, no-unary exactness, and degree-one-pole suppression are exactly those established there. It leaves that theorem and its independent replay intact.

In a compatible clique/star split tree, first merge adjacent clique nodes as before. Write k_v for each local factor's number of terminals including markers, and d_v for its degree in the resulting tree of factors. Every remaining nonisolated clique has only star neighbors. In the nontrivial tree case (at least two factor nodes), the sharpened constructive price bound is

  t(H) ≤ sum_{clique v} [ k_v−1−min(2,d_v) ] + number of star factors.

Equivalently,

  t(H) ≤ n−2 − #{clique v:d_v≥2} − sum_{star v}(k_v−3).

As before, one resulting clique K_n takes n−1 and a single star one. This is an upper bound for a compatible circular split tree, not a necessary optimal price formula or a claim about arbitrary cyclic orders of distance-hereditary graphs.

## Arbitrary two endpoint markers in a local circular clique chain

The earlier consecutive-multipartite exact theorem (T1960) already established that two prescribed local old roots of any circular clique may be chosen as the two ends of a monotone clique chain. We restate the explicit geometry here because both end poles are needed simultaneously.

Let a,b be two chosen distinct roots in the local cyclic order. List first the interior old roots of the increasing arc a→b in their forward cyclic order, and then those of the other arc from a to b in its reverse boundary order. Insert these two lists in this sequence between a,b in the **chain order**. (Any merge of the two lists preserving each individual list order also works.) Use the standard k−1 hidden matching pairs p_i,q_i and consecutive comparator edges q_i–p_{i+1}, with the two endpoint contacts a–p_0 and b–q_{k−2}. Every internal old root of chain index i contacts q_{i−1} and p_i. Draw the chain along a simple interior baseline from a to b. The roots of the first list are ears on one side of this baseline, roots of the second list on the other. On either side, the small two-contact triangular ears appear in their chain sequence along that side's boundary arc, and have pairwise disjoint interiors because their bases are distinct consecutive comparator segments of the chain. Hence the full arrangement is planar and its marked rim order is the given cyclic order. The local signed force words depend only on chain order, not which side contains a particular ear; all pairs of distinct roots conflict and no unary occurs.

For precision, put the chain poles on a horizontal row. If an internal old root i is below the row, the counterclockwise rotations at its two attachment poles p_i and q_{i−1} use the ordinary below-ear order; if above, reverse the placement of that one old ray relative to the baseline neighbor. At the old root, the two contact flags are reversed between the two sides. The attached source gives these explicit rotations and checks the global Euler face count, with the original prescribed old labels after remapping. Thus this is not merely an abstract choice of clique ordering.

The physical endpoint poles p_0 and q_{k−2} have precisely one comparator each, to a and b respectively, and a matching mate. They belong to distinct original local paid pairs if k≥3, even for k=3.

## Two endpoint pair suppressions

Choose min(2,d_v) distinct neighboring star markers for every clique v in a nontrivial merged tree. If d_v=1 choose that one marker as one chain endpoint and any other old label as the other. If d_v≥2 make the two selected markers the two chain ends using the preceding construction. All stars still have one-pair fan realizations with every local old marker degree one.

First perform the actual tree seam composition and suppress all seam pairs using the previously proved degree-one-pole contraction on a star marker side. Previously selected clique endpoint poles remain physical degree-one comparator poles: the single comparator neighbor that used to be that old marker is now the current representative of the adjacent star pole. Each selected endpoint's original matching mate remains distinct. Its connection across its selected tree cut is still a single physical bridge, because the original marker had only that one contact in the clique. Therefore the endpoint pair is again suppressible by the same exact local contraction.

Suppress all of these selected clique endpoint pairs, one after another. If a clique has two selected ends, their matching pairs are distinct. Their neighboring star factors are distinct because the incidence graph is a tree. Thus compressing one end of the clique cannot eliminate the other selected endpoint's distinct pair, or add a second comparator to its degree-one pole. Any third-node contraction involving the same surviving star pole likewise merely expands the fan at the *other* endpoint of the remaining selected degree-one comparator. At every step the corresponding tree-cut bridge excludes hidden loops or duplicate edges on that contraction. The previously proved local force equivalence under the suppression ensures exact old projections, no unary and plane geometry throughout.

There is one paid pair per star, k_v−1 per clique before suppression, one initially paid seam per tree edge, then all seam pairs and min(2,d_v) additional pairs per clique are removed. This gives the first formula. For the second, in the nontrivial tree every clique has d_v≥1, so its local contribution is k_v−2 minus one exactly when d_v≥2. Let C=sum_clique(k_v−2), S=sum_star(k_v−2), s=#stars. Since the tree has n=C+S+2 real old roots, total paid ≤C+s−#{clique d_v≥2} = n−2−#{clique d_v≥2}−sum_star(k_v−3). Every term being subtracted is nonnegative.

## Independent native upgrade

The replay is a full independent rerun and extension of the preceding tree-port control. It now constructs clique-chain rotations with any two selected distinct local endpoint marker positions, not just a cyclic start and its adjacent end. On all actual reduced compatible trees it suppresses one or both chosen clique endpoint pairs according to the formula, after all seam suppressions. Every contraction recomputes exact global old projections/no-unary, actual edge rotations and Euler, including the intermediate step between two endpoint suppressions in the same clique. The remaining tree/cycle/general seam controls are rerun unchanged in meaning.

Native result: 1,979 star and 1,526 clique local stocks, 160 actual trees, 160 actual ring stocks, 300 abstract seam controls; 77,951 actual-versus-abstract old pair comparisons, 34,844 independent tree-path comparisons, 1,050 actual rank-one contiguous splits; 1,231 physical suppressions, of which 923 seam and 308 clique endpoint pairs. There are 99 clique nodes with two separately suppressed end pairs, yielding 99 new savings compared to the preceding one-end control. 389,432 recomputed exact old-pair projections, 29,799 recomputed no-unary, and 487,808 physical rotation darts all pass. All 80 reduced compatible trees respect the sharpened structure upper bound, with up to 43 true old roots and maximum final paid 20 (the previous one-end control gave maximum final paid 23 on the same tree sampling). No finite sample is used as the proof of the general formula.
