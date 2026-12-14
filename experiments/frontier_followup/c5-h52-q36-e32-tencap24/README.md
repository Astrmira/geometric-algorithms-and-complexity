# H52, Q36, E32: at most 24 edges on ten sites

In the [ten-set classification](../c5-h52-q36-e32-ten-classification/README.md), none of the last three exterior shapes extends to a valid realization. Thus for this regime every ten-set spans at most 24 edges. This does **not** exclude all of Q36/E32, or any additional Q37 cases.

## Replay and completeness

Use the same 109 ordered-block ten-cores and the same maximal degree key. Take profiles 6, 2 and 1 in order. Keep the subset, scaffold, twin and automorphism checks, now applying full forced completion closure only on induced prefixes from 14 sites, rather than 13, through 16. Omitting one necessary test early cannot lose any valid graph. The chosen exterior permutations in hub.cpp are read in the original zero-based profile numbering of vertices.

For profile 6 put the hub first, followed by rim vertex 0, its two rim neighbors 3 and 4, and the other rim vertices. Rotation lets us place the largest rim contact mask at vertex 0, then reflection fixing it lets us give 3 a mask at least as large as 4. For profile 1 the exterior is a transitive K3,3 with constant contact count, so the first mask may be taken largest overall. Profile 2 starts with the unique two-contact vertex. All comparisons allow equality; they hold for a lexicographically largest sequence of masks over the joint orbit of core automorphisms and exterior symmetries preserving contact counts. The distinct compatible masks are indexed in increasing integer order.

Use `sh replay.sh` with siblings present. COUNTS starts with three rows giving cores, visits at depths 0 through 6 and emitted labels. Across the concatenated labels use the [isomorphism and linking filter](../c5-h53-mid32/README.md) with no higher-H assumptions, then export the forced triples of surviving representatives; each pass records raw, distinct, closure, linking, repeated linking and an unused zero. The remaining lines are the [joint cell, trial-link and binary disjunction certificate](../c5-h52-binary-split/README.md) with graph indices starting at zero.

The 33,009 labels give 15,678 classes and seven linking survivors. Three have no compatible cell choices, three have empty five-set domains (49316, 6308, 2579), and one overloads the mandatory completions. No split is needed. The three profile extensions took roughly 155, 243 and 181 seconds respectively.

## Consequences for the remaining search

Every 28-edge eleven-set R has minimum degree at least four. Every 32-edge twelve-set S has minimum degree at least four by the eleven-set ceiling 28, and its degree-four sites L are independent: deleting an adjacent pair would retain 25 edges on ten sites.

For R, let h count its exterior sites with four contacts. The five exterior sites have at most four contacts each and at most eight internal edges. Thus h≥1 since they must supply 24 edges. The h sites are independent by the thirteen-site ceiling 36. If h≥4, then at h=4 there are at most 19 contacts and four internal edges, and at h=5 only 20 contacts, both impossible. So h≤3. Up to permutation the contact patterns are exactly among

    33334, 33344, 23344, 33444, 23444.

Indeed at h=3 the exterior has at most seven edges. Every four-contact site must also meet at least one endpoint of each edge induced on the internal degree-four sites of R, since adjoining it gives S.

Conversely for a given S let T be the external sites with four contacts into S. The four exterior sites must add 20 edges, so at least two have four contacts. For **each** x in L, deleting x gives an R with

    h(R) = 1 + |T outside N_H(x)|.

The one is x itself. Thus x meets at least |T|−2 members of T. If every 28-edge eleven-set has h=1 then every vertex of L meets all of T. Two distinct such vertices have T in their common neighborhood, which must induce at most a matching. When |T|=4, the exterior has four edges, impossible for a matching. When |T|=3, the exterior has at least five edges and T spans at least two, again impossible. Thus |L|≥2 in this subcase requires |T|=2 and the exterior is a clique. The two vertices of T already have two common exterior neighbors, so |L|≤3 by the codegree bound five. Equivalently a 32-edge twelve-set with at least four degree-four vertices forces an eleven-set with at least two different extensions to 32.
