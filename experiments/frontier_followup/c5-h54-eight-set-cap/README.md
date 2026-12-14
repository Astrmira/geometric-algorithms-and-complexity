# H54: every eight-set spans at most eighteen edges

Continue with the sixteen-site C5 assumptions and |E(H)|=54. Allow four-cliques. The [universal biclique exclusion](../c5-h54-no-biclique/README.md) excludes K4,4 and hence twenty or more edges in an eight-set. Here we also exclude nineteen, using just four permutations.

## The only possible shape at nineteen

A nineteen-edge eight-set must contain a four-clique C by the K4-free local bound. Each outside vertex has a label of at most two neighbors in C. As the other four vertices contribute at most six internal edges, the options are a second four-clique with seven contacts or a diamond with eight. Recall two [clique-label rules](../c5-h55-k4-shell/README.md): distinct overlapping double labels cannot be adjacent, and any three rows with the same double label must be independent (they complete the complementary C pair).

In the diamond case all labels are double. Choose a diamond vertex adjacent to all other three; every label is its own or its complement. Neither label repeats three times, so they split 2+2. Group each pair of C with the two exterior sites that **miss** that pair. All cross pairs are edges of H except possibly the missing diamond edge. If that edge is inside a group there is a K4,4, impossible. If across, the two groups each induce a perfect matching and the cross is missing one edge.

In the two-clique case the three double labels likewise split 2+1 between complementary pairs. The single label must supply the seventh contact to the less used C pair, since each C vertex has at most two neighbors in the second clique. Group as before (the single joins the singleton double's group). Again both sides induce perfect matchings and the cross is missing one edge.

## Why both halves are rigid

Call these sides S,T of size four. Each has three common neighbors across the join, so every triple within either side is exact. A site x outside these eight cannot meet two vertices in S by H edges: those two see at least three common T sites, hence see both ends of some matching edge uv in T. Then xuv is forced exact, and the other two T sites also complete uv. These three completions contain an H edge, contradicting [saturation](../c5-completion-flips/README.md). Likewise x meets at most one vertex in T.

Consequently there are at most sixteen contacts, forcing the complementary half to have at least 54−19−16=19 edges. It too has exactly nineteen and the same description, so each of the four joins between a side in the first half and a side in the second half is a perfect matching. Normalize each half independently with matching edges 01,23,45,67 and missing cross 04 in local indices. Try all 24⁴ permutations, with no symmetry pruning:

    all                    331776
    common-neighborhood     40832
    plus forced/reciprocal   2624
    plus five-site guard        0

The last three tests are exactly ok and force from [base.cpp](../c5-h55-k4-exterior32/base.cpp), then [bad_five](../c5-h55-five-site-guard/README.md), all evaluated on full charts. No H55-specific deficit restriction is used.

Run sh replay.sh beside c5-h55-k4-exterior32. This eight-set cap does not exclude H54 globally.
