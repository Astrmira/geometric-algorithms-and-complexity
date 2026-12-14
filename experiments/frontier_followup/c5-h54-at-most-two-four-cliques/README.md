# H54 has at most two four-cliques

Under the same sixteen-site threshold-three net hypothesis with 54 missing pairs, write H for the missing-pair graph. By [one-site intersection](../c5-h54-four-cliques-one-site-intersection/README.md), any two distinct four-cliques meet in exactly one site. We exclude three, without assuming the chosen triple exhausts all four-cliques. The cases of exactly two, one and none remain separate.

## Nine anchors

For any two cliques, there is at most one edge between their exclusive triples, since the [two-clique seven-set cap](../c5-h54-eight-site-one-clique/README.md) is 13. Thus three cliques give just these possibilities.

* A common center 0 and petals 123,456,789. Cross edges between petals number 0,1,2 or 3. The first two cases have one type each. For two edges the middle petal uses either the same endpoint twice or two distinct endpoints. For three edges classify by the number 0…3 of petals using two distinct endpoints; permuting petals and then sites within each petal suffices to align all links. These are cores 1…8 in order.
* Three distinct intersections 0,1,2. The cliques are 0134,1256,2078. Every pair already has its cross edge supplied by the third, so no additional edge occurs. This is core 9.

## Extension test

Use the prior shell.hpp routine safe on induced subgraphs; the common-neighborhood, forced-completion, five-site, 8-set and biclique rejections are only necessary tests. On each core and core plus one exterior site also enforce the pairwise intersection theorem, all 7/8 caps (14/17 generally, 13/16 with two cliques), and [the seven shape exclusions](../c5-h54-single-clique-seven-exclusions/README.md). For an eight-set with 17 edges and one four-clique, the allowed one-based shell indices are 6,13,15,18,20,26,28. sig hashes the sorted list of local degrees and neighbor-degree polynomials on that eight-set. Isomorphic sets always hash equally; collisions could only retain additional cases.

Order exterior vertices by decreasing core contact count d, breaking ties by increasing binary mask. Among relabelings use a lexicographically minimum sequence of pairs (−d,mask) under core automorphisms and exterior permutations. If an automorphism fixing all previous masks lowers the current mask, sorting the remaining rows gives a smaller sequence, justifying the stabilizer prune. Repeated masks are allowed. For each pair of rows precompute whether an edge and/or a nonedge is allowed by safe on the core plus the two sites. Enumerate all links to previous rows between the mandatory and possible masks and test safe from three exterior rows onward.

If q exterior sites remain including the current site and r were assigned, they contribute at most q(d+r)+b(q), where b is the maximum allowed number of internal edges, bounded by choose(q,2) up through four, then 8,11,14 for five through seven. For five, nine or more edges would violate the matching rule in a common neighborhood. For six choose a densest four: any outsider touches at most two of those four by exchange, since a five-set of minimum degree three would be complete minus a matching, again violating that rule. Thus at most 6+4+1 edges. Seven uses the prior cap. After assigning the current row and its backward links, the remaining demand is at most (q−1)(d+r)+b(q), counting all edges internal to the q sites in the last term. These are upper bounds only; the final row requires zero demand afterward.

Run sh replay.sh in the sibling directory layout. The core headers give index, order and edges, then either rejection or the automorphism count and single-row counts for weights 0…6. The paths lines count visited nodes by exterior depth 0…7. Neither sunflower nor triangle reaches full depth (6 and 7 respectively); the triangle has 170,182 nodes one row short. No realization or global H54 exclusion follows.
