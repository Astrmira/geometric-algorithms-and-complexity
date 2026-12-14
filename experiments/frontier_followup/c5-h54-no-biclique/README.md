# H54: no K4,4 even allowing four-cliques

Let H be the missing exact-pair graph of sixteen distinct Euclidean three-space sites with minimum strong net twelve for bounded open balls at threshold three. If |E(H)|=54 then **there is no K4,4 as a subgraph**. In particular, every eight sites span at most nineteen edges; the no-four-clique restriction is not needed here. This does not settle the remaining H54 charts.

## A six-shape cut

Let S,T be the sides of a putative K4,4. Each induces a matching by the [common-neighborhood bound](../c5-h12-strength/README.md); write s≥t for their edge counts. The anchor contributes A=16+s+t edges, leaving B contacts to the opposite eight-set O and E=54−A−B edges within O. A row x of O sees a sites of T and b of S.

For a≥2, x extends S by the [four-site theorem](../c5-four-site-extenders/README.md), since every triple with x and two S sites has two common H neighbors. Furthermore S plus x is a five-site common neighborhood and so s+b≤1. The gain a+b−2 over two contacts is nonnegative. Total gains in this family are bounded by g(s):

* g(2)=0: there are no such rows.
* g(1)=2: the S edge already has both other vertices of S as exact triple completions, so at most one such row is possible, and b=0.
* g(0)=3: at most two rows by extender parity, at most one touching S. Distinct rows cannot share two T neighbors since a common neighborhood has size at most five. Thus a four-contact row into T stands alone; otherwise at most one row has a=3 and the other has a≤2. The gain can equal three only for a single (4,1).

Apply the reverse argument for b≥2. These families are disjoint; all other rows have at most two contacts. Thus B≤16+g(s)+g(t).

First eliminate the shapes 22,21,20,11 with these budgets. For 10 and then 00, a row of type (4,1) or (1,4) is impossible. Indeed the part extended by x has no edges and x touches a single site there; replacing any other site in it by x gives a larger already excluded anchor (11 or 10). Thus both gain budgets may now be set to two. Also count as an extender of S any row adjacent to two vertices complete in H to S, including earlier or later inserted exterior vertices. The same forced-triple reasoning applies. Enforce the above multiplicities and at most one touching S, in both directions.

## Opposite shells and reproduction

Every eight-site set spans at most twenty edges: if a four-clique exists, it sends at most eight contacts to the remaining four (otherwise a five-set has no connected G triple), and without one the [local bound](../c5-h58-r17-and-seven-join/README.md) is eighteen. Twenty requires two four-cliques with a 2-regular bipartite join. Two exterior double labels into a clique that share just one vertex cannot be adjacent: for labels ij,ik on x,y, common neighbors of j,y include i,k,x with two edges at i. Hence the join consists of two disjoint four-cycles; grouping together opposite nonjoined pairs across the two cliques yields the 22 anchor. Once that anchor is excluded E=20 need not be revisited.

The replay adapts [the H55 shell search](../c5-h55-core/README.md) without K4 prohibition, twelve-site caps, touch bounds or H55 deficit tests. It uses only ok and force from [the exterior code](../c5-h55-k4-exterior32/base.cpp) and the [five-site guard](../c5-h55-five-site-guard/README.md), on induced charts. They enforce common-neighborhood capacity/matching, forced completions with saturation and reciprocal constraints, and a possible connected trace on every five sites.

Generate O by a densest four-set and its complementary four-set, trying all eleven graph types on each (lexicographic pair masks), then every join giving E. The two-contact cap into the densest side is automatic for a four-clique or diamond by the five-site condition. If its density is at most four, then for E≥16 it must be exactly four by averaging. A triangle is impossible: each remaining vertex sees at most one triangle vertex, and the remaining five span at most six edges by averaging on their four-subsets, giving E≤3+5+6=14. So the densest four induce a cycle, and a three-contact vertex together with those three neighbors would span at least five. Apply the same cap in reverse on ties. Normalize joins by the internal automorphisms of each side, then discard duplicates only by actual vertex bijections.

Seven vertices span at most fifteen edges. With a four-clique, the other three have at most two contacts each and at most three mutual edges. Without a four-clique, a diamond has the same contact cap: a vertex with three contacts either creates a four-clique or leaves its only pair edge disjoint from the diamond's one exact pair, contradicting the five-site condition. With neither shape, average over four-subsets (at most four each). Thus every O degree is at least E−15.

Two cheap restrictions finish the low-anchor search:

* In shape 10 with E=17 we need B=20, so no row falls below two contacts and one row x must see all of T: only this realizes the required gain two for its family with s=1. Every other row meets S, since no other row can see two of T. Hence every O neighbor of x extends T, via x and a common S site. Thus x has degree exactly two in O. Order by increasing degree and require this property of any row seeing two or more of T; skip a shell without degree two.
* In 00 the sum of shortfalls below two is at most 20−B=E−18. A row x seeing all T would have at least E−15 neighbors in O. Every other row seeing no S has at most one contact; so at least three neighbors of x meet S and extend T, impossible. Likewise for S. Both heavy families therefore have counts at most three into their heavy side per row. Each family has at most one gain unit from a degree-three attachment to that side (two such rows share a pair there), and at most one unit from an opposite contact. Drop either unit in the upper bound on *future* gains if no remaining domain offers such a row.

Otherwise order O by nonincreasing degree. For each vertex its domain of anchor masks fits in 128 bits (asserted); intersect future domains with precomputed pair compatibility according to O adjacency. Insist on a lexicographically minimal contact sequence under anchor and O automorphisms: use anchor maps stabilizing earlier masks, and for each O automorphism first moving i to j require mask i≤mask j by its inverse. Each is necessary for a lex-minimum representative. Require the remaining contacts to be covered both by the sum of domain maxima and by two per unassigned row plus both unspent gain budgets. Test induced guards after every assignment. No depth-eight node survives.

Run sh replay.sh beside c5-h55-k4-exterior32 with C++17 and unsigned 128-bit support. Rows give st, A, B, E, opposite shell count, and DFS visits at depths zero through eight. For 22 through 11 we include even the redundant E=20 tests.
