# H52: every 26-edge ten-set forces a nested chain through 33 and 37

In the [sixteen-site H52 setting](../c5-h52-nine-site-cap22/README.md), the following are equivalent:

1. Some ten-set R spans 26 edges.
2. Some eleven-set spans 29 edges with a vertex of degree three.
3. Some twelve-set spans 33 edges with two adjacent degree-four vertices.

Moreover, **every such R** can be extended by an adjacent pair of three-contact vertices to a twelve-set as in (3). **Every such pair** admits a nested chain, with the following edge counts on successive sizes ten through sixteen:

    26, 29, 33, 37, 42, 47, 52   if some site outside the marked twelve-set has full degree five;
    26, 29, 33, 37, 41, 46, 52   if their minimum full degree is six.

These alternatives exhaust the possibilities for a given marked pair. All six vertices outside R have full degrees from five to eight, and the four outside the marked twelve-set have degrees from five to seven. If the pair is not prescribed, one can achieve the first pattern whenever any site outside R has degree five; the six remaining profiles have minimum degree six outside R. They are conditional necessities, not realizability claims. In particular Q=36 or E=32 (maxima on thirteen and twelve sites) forces the ten-site ceiling 25, and then every 29-edge eleven-set has minimum degree at least four.

## Proof and finite reduction

Deleting the low vertex in (2), or both low vertices in (3), gives (1). Conversely, fix R as in (1). For each of the six exterior vertices i write d(i) for its number of contacts into R. By the eleven-set bound, 0≤d(i)≤3. With D the exterior induced graph,

    |E(D)| + sum d(i) = 26.

Hence D has 8 through 11 edges by the six-site bound. Call a vertex heavy if d(i)=3. At least three are heavy. They induce a triangle-free graph by the thirteen-site cap 37. There must be a heavy edge. Otherwise four heavy vertices permit at most nine exterior edges, but require at least ten when exactly four are heavy; five or more independent vertices allow at most five edges. With exactly three heavy vertices independence requires eleven edges and the other three vertices span at least two. If they span two, all nine cross edges occur and a heavy pair has a nonmatching common neighborhood. If they span three, at least eight cross edges occur; two of those three vertices are universal in D, and in their common neighborhood the third has at least two edges. Both are impossible. A heavy edge gives (3) and either endpoint alone gives (2).

The short census also identifies the longer extensions. Enumerate all six-vertex edge masks with 8 through 11 edges. Apply only the usual necessary ok, force and five-site tests on D. Sort by nonincreasing degree and minimize the vector of adjacency masks lexicographically among degree-preserving relabelings. Retain all permutations preserving the actual adjacency, and maximize the contact vector within that group. For each of the 4^6 vectors test the exact total above and, for each subset U of exterior vertices, compare

    26 + |E(D[U])| + sum_{i in U} d(i)

with the [ceiling](../c5-h52-nine-site-cap22/README.md) on 10+|U| sites, using also the [fourteen- and fifteen-set bounds](../c5-h52-q37-max43/README.md) (when Q=36 the [regular exclusion](../c5-h52-regular14/README.md) suffices). No incidence pattern into R is assumed. The 42 surviving profiles cover all true possibilities, and each heavy edge is tested against **all** 24 orderings of the other four vertices. The lexicographically greatest count vector is exactly the stated chain in each case. The ordering of the first two endpoints is immaterial.

Run `sh replay.sh` with sibling packets present. Rows of PROFILES.txt give the exterior edge count, heavy vertex count, heavy edge count, heavy induced maximum degree, six exterior adjacency masks and six contact counts. COUNTS.txt totals profiles and marked edges by minimum full degree outside the ten-set and marked twelve-set respectively, followed by counts grouped by heavy vertex and heavy edge counts.
