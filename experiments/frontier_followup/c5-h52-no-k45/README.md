# H52: no complete bipartite subgraph K4,5

Keep the [H52 hypotheses and upper bounds](../c5-h52-nine-site-cap22/README.md). We exclude a K4,5 subgraph, not necessarily induced. This does not exclude K4,4, or H52 itself.

First, K5,5 is impossible. Its ten sites span at most 26 edges; each of the six other vertices sees at most one member of either side, since a pair on either side already has five common neighbors. Hence the total is at most 26+12+11=49.

Suppose A,B form a complete bipartite subgraph with sides of size four and five. Let S,T count H edges within A,B respectively. Both induce matchings, S≤2 and T≤1 by the [common-neighborhood theorem](../c5-h12-strength/README.md), and S+T≤2 by the nine-site ceiling. Each outside vertex x has a≤1 neighbors in A and b≤4 in B by the same codegree bound and K5,5 exclusion.

Call x heavy for b≥2. Then a+S≤1 because a pair in B has A plus x in its common neighborhood. Every heavy vertex is a [complete extender](../c5-four-site-extenders/README.md) of A: it and any two A vertices have two common H neighbors, so form a forced exact triple. Thus at most two vertices are heavy, at most one with a=1. If S=1, the internal edge has the other two A vertices as exact triple completions, again by common neighbors; at most one further completion is possible, hence at most one heavy vertex. If S=2 there are none.

Write D for the number of edges on the seven exterior vertices. Each light row contributes at most two contacts. At S=2 we obtain at most 22+14+15=51 edges, impossible. At S=1 the gain above fourteen contacts is at most two. At S=0 the gain is at most three: one heavy row has at most five contacts, while two heavy rows cannot share two B neighbors since those would have six common neighbors. Their b counts then sum to at most six and their a counts to at most one. Since D≤15, a heavy row is required, and the only profiles (ST,D) are

    (11,14), (11,15), (10,15), (01,14), (01,15), (00,15).

Generate each seven-site graph with the indicated density, sift by ok, force and the five-site guard, and retain nonincreasing degree order with the lexicographically smallest adjacency vector among degree-preserving relabelings. Try all placements of one through 2−S heavy vertices. Put them first, then try the nine-bit masks satisfying the contact bounds above. Check exterior degrees at least four (fifteen-site ceiling 48). Bound the remaining contacts by two per future row plus two extra per remaining heavy and any unspent heavy A contact if another heavy remains. Apply the same induced guards at each prefix and minimize the mask sequence under the anchor automorphisms as in the nine-site proof.

Run `sh replay.sh`. Each profile row gives ST, D, exterior graph count, anchor symmetry count and visits through depths zero to seven. The last row counts raw, nonisomorphic, forced-closure and linking survivors followed by two legacy zeroes. All 1,485 classes from 17,059 labels fail [forced closure](../c5-h53-mid32/README.md).

Of the ten-site 26-edge rows in the [nine-site proof](../c5-h52-nine-site-cap22/CORES.txt), zero-based rows 1,2,6,8 contain K4,5: respectively the four vertices 0167, 0178, 0789, 0178 have five common neighbors. Thus only rows 0,3,4,5,7 remain. In particular a 26-edge ten-set either has minimum degree five or has exactly two degree-four vertices with the same neighborhood (row 0). In the adjacent degree-four pair case for a 33-edge twelve-set, the residual degree-four count is therefore zero or two, never one.
