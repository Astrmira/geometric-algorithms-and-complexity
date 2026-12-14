# H55, K4-free: excluding a partition into four diamonds

For sixteen distinct sites in Euclidean three-space with minimum strong
net 12 for open balls containing at least three sites, let H be the
missing exact-pair graph. **If H is K4-free and has 55 edges, it cannot
contain four disjoint diamonds.** This argument does not use exclusion
of any smaller packing.

## Opposite joins

Suppose A,B,C,D are four disjoint diamonds. Their six joins total
55−20=35 and each has ≤7 edges by the [H55 core](../c5-h55-core/README.md).
The four sums on triples of blocks total 70 and each is ≤18 by the
[twelve-site cap](../c5-h55-linking-cap/README.md). Choose ABC attaining
18 and order AB≥AC≥BC. Only 774,765,666 are possible. Therefore the
ordered contacts from D have the form

    (AD,BD,CD) = (BC,AC,AB) − t

where t is a permutation of (1,0,0) or (1,1,−1). Indeed AD+BD+CD=17
and AD+BD+AB≤18 imply AB−CD≤1, and likewise for the other two.
The three differences sum to 1, proving the list (the last pattern
cannot be dropped for free). Thus every join uses 3 to 7 edges.

## Exact extension of the 33-edge core

Use the [H56 base](../c5-h56-packing-three-complete/README.md), six-bit
mask 62 inside each core block, row-major 16-bit joins. Normalize AB
by both internal automorphism groups and AC on C only. Leave BC free.
Discard only isomorphic cores by an explicit adjacency-preserving
bijection on twelve vertices; signatures are bucket keys only. There
is no need to preserve the original diamond partition: any valid
extension by D has to satisfy the opposite-join rule relative to
**any** retained three-diamond partition of that same core.

Use the hereditary local guards throughout: common neighborhoods have
size ≤5 and induce a matching (at size five at most one edge; for an
adjacent pair no edge); each H edge has ≤3 forced completions,
independent and unique at three, with adjacent pairs imposing
reciprocity. Each new site has at most two contacts into each diamond.
For d contacts into ABC, replacing core vertex v in the 33-edge core
implies d≤deg(v)+[v sees the new site]. Thus restrict d to at most
one above the minimum core degree and require all degree d−1 sites
as neighbors. Prune if four times the maximum d falls short of 17,
or even three maximal rows and the candidate row would fall short.

Insert D sites by nonincreasing d, breaking ties by the contact mask,
allowing repetitions. Remaining slots times the current deficit 6−d
must fit in the remaining budget from 24−17=7. For the first and
each subsequent row together of degrees d,d′, deletion of any two
core sites from the induced fourteen sites must leave at most 33
edges. Hence each such pair of core sites must touch at least d+d′
in that graph ignoring the mutual edge of the new rows.

Precompute all 16-bit joins D-to-anchor with the local tests and
both contact caps for each of the six choices of the missing D edge.
Keep a six-bit mask of feasible choices for each join size and
each prefix of one through four D rows. For each prefix intersect the
three masks at each allowed opposite-join pattern and take their
union across patterns. For a nonfinal prefix, some choice must pass
the induced local checks; recurse once without committing to the
choice, recomputing on the next row. At the last row try every
passing missing edge, require all 55 edges and every four-set touch
at least 22. Counters show tried and locally safe cores before
deduplication, recursion nodes at depths 0,…,3, and at depth 4
the number of locally passing completions and (last field) the
number additionally passing full touches. Middle fields are unused.

## Geometry

Deduplicate surviving masks by explicit full graph isomorphism.
Apply the [simultaneous mod-two linking equations](../c5-h55-linking-cap/README.md)
to every representative. For any consistent instance use the
[endpoint-star](../c5-h56-four-packing-star/README.md) and full-cell
compatibility exclusion (star2.py). No assumption of general position
is needed. Run sh replay.sh with C++17 and Python 3.10+ to compare
the search counts, raw stream digest and geometric checks.
