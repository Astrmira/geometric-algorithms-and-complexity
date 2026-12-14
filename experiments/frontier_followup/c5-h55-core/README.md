# H55, K4-free: 17 edges force two diamonds

Under the sixteen-site C5 conditions (Euclidean three-space, open balls containing at least three sites, minimum strong net 12), assume the missing exact-pair graph H is K4-free with 55 edges. **Every eight-set has at most seventeen H edges and at equality packs two disjoint diamonds.** In particular no two disjoint diamonds have eight mutual edges; if four disjoint diamonds are separately excluded, any two disjoint diamonds leave ≤16 edges in their complement. We do not assume a packing bound here.

## Two dense anchors

A densest four-set and the remaining four of an eight-set contribute at most five internal edges each and eight between, by the two-neighbor bound. At eighteen edges the only anchor is the [rigid eight-join](../c5-h58-four-diamond-packing/README.md): a complete bipartite graph on S and T of size four each plus a perfect matching on S. At seventeen edges **without** two disjoint diamonds the [anchor classification](../c5-h58-r17-and-seven-join/README.md) gives the same bipartite graph with just one extra edge in S. These local classifications are independent of the total H edge count.

For each outside site write a,b for the counts of its T,S neighbors. Charge p=choose(a,2) and c=choose(b,2) minus the number of internal matching edges among its S neighbors. Every same-part pair already has four common neighbors and at most one more, so Σc≤4 at eighteen and ≤5 at seventeen. At eighteen any two T neighbors would have five common neighbors with two induced edges, impossible, so Σp=0. At seventeen Σp≤6. In both cases

    a+b ≤ 2 + c + p/3.

For a≥2 there can be no S neighbor (the single matching edge already uses the five-neighbor allowance), and a≤2+choose(a,2)/3. For a=1 no S matching edge can be seen by K4 freedom; for a=0 simply use c≥choose(b,2)−floor(b/2). The program checks the displayed bound on all locally permitted single rows.

Thus the eighteen-edge anchor has at most twenty contacts. At seventeen the [saturated-triple refinement](../c5-h57-unpaired-r17/README.md) gives at most twenty-two. Writing (A,B,E) for anchor edges, contacts, and edges on the other eight vertices O, the possibilities at A=18 are (18,19,18) and (18,20,17). After eliminating those, E≤17, so at A=17 we need only (17,21,17) and (17,22,16).

## Exact residual-first enumeration

Generate the densest four-set in O and its remainder over all ten non-K4 types (lexicographic pair masks). Include all joins of size E minus the two shape sizes, with the two-contact cap into the densest shape, reversed only if tied. Normalize under both internal automorphism groups. Require that the indicated maximum really is maximal, test local guards, and discard only actual isomorphic copies by vertex bijection checking every adjacency. The shell counts at E=18,17,16 are 1,9,58.

Order O vertices by descending degree; give each a domain of possible contact masks into the anchor. Insert rows in that order, adding all internal O adjacencies to earlier rows. Enforce the hereditary guards of [H56](../c5-h56-core/README.md): common neighborhoods of size at most five inducing a matching with at most one edge at size five and none for adjacent endpoints; at most three forced completions per H edge, independent and unique at three, and reciprocal obligations for adjacent completions. Bound the remaining contacts by twice the slots plus remaining c and one third of remaining p rounded down. Every assigned four-subset of O must touch at least 22 edges and together with the anchor span ≤33 by the [linking cap](../c5-h55-linking-cap/README.md); both values are known since the entire O graph is fixed.

For acceleration, precompute feasible ordered pairs of masks for either adjacency in O by testing the induced ten-site graph. Intersect future domains at every step and require the sum of their maximum degrees to cover outstanding contacts. Each domain fits in 128 bits (checked). Require a lexicographically minimal contact-mask sequence under the direct product of anchor and O automorphisms. For the anchor keep only images that fix earlier masks when minimizing the current mask. For each O automorphism first moving i to j require mask i ≤ mask j, by considering its inverse. Both are necessary conditions on the same lex-minimum representative and need not suffice for uniqueness.

Run sh replay.sh with g++ supporting 128-bit integers. Each output row gives A,B,E, the number of O classes and DFS visits at depths 0 through 8. All four depth-eight counts vanish.
