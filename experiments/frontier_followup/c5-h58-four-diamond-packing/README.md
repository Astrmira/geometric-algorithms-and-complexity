# C5: an eight-edge diamond join forces at most 56 edges; H58 cannot pack four diamonds

Use the sixteen-site three-dimensional open-ball C5 hypotheses, with minimum strong net size 12 for size-at-least-three traces. H is the complement of the exact two-site trace graph, and is assumed K4-free here. The inherited necessary conditions are those in [the H58 exterior search](../c5-h58-diamondfree/README.md). In particular a densest four-set receives at most two neighbors from any one other site, and a pair has at most five common neighbors, inducing a matching with at most one edge at size five.

## A uniform bound for the eight-edge join

If two disjoint diamonds have eight edges between them, the [eight-site core census](../c5-h59-e8-analytic/README.md) gives exactly the bitmap 13260, independently of the total. We replay that census here. This is the complete bipartite graph between four tips and four centers with two extra disjoint center pairs. For an exterior vertex let a,b count its neighbors in the two center pairs. It cannot see two tips: those tips already have all four centers as common neighbors, inducing two edges. If it sees one tip then a,b≤1 by the K4 prohibition, whence its core degree is 1+a+b≤2+ab. If it sees no tip, a,b≤2 still give a+b≤2+ab.

Summed over the eight exterior vertices, ab counts simultaneous incidence to one of four cross-pairs of centers. Each cross-pair already has four common tips and admits at most one exterior common neighbor. Thus the total attachments are at most 16+4=20. The eight-site exterior has at most 18 edges: a densest four-set therein and its complement each carry at most five, and there are at most eight across by the two-neighbor rule. Therefore

    |E(H)| ≤ 18+20+18 = 56.

This dispenses with any case analysis on minimum tip degree. In particular all joins of disjoint diamonds in H58 have size ≤7.

## Exact four-block exclusion at 58

If four disjoint diamonds partition the sites, their six joins total 38. Each join is at least 38−5·7=3. The four totals on triples of blocks sum to 76, so the largest is at least 19 and at most 21. Relabel a maximizing triple A,B,C in decreasing order of AB, AC, BC join sizes; its only possibilities are (7,7,5), (7,6,6), (7,7,6), (7,7,7).

As in [the H59 four-block enumeration](../c5-h59-four-diamonds/README.md), enumerate all 16-bit joins with row and column capacities two for diamond mask 62 (lexicographic pairs, missing 01). Keep only those satisfying the hereditary tests on eight sites. The AB mask is normalized under A and B internal automorphisms, AC only under C, and BC unrestricted. Enumerate all remaining join sizes summing to the correct total subject to the maximal-triple condition. For fixed AB and sizes AD,BD cache all legal ABD triples with AD normalized under D only and BD unrestricted. This is an independent relabeling of the as-yet-unused D; it has no effect on ABC. Combine each cache entry with the actual ABC, test the 16-site prefix and exhaust all CD labels.

The inherited safe predicate excludes excessive common-neighbor counts or matching violations, K4, and inconsistent forced completions. In detail an edge forces every other site adjacent to at least two of its common neighbors. At most three can be forced; at three they must be independent and the same triple cannot serve two edges. An adjacent pair of forced sites implies [reciprocal partnership](../c5-reciprocal-diagonal-completions/README.md) with no outside extra at either end. These violations persist under adding edges, so pruning prefixes is sound. Complete candidates also require at least 22 edges touching every four-set by the [induced twelve-set cap](../c5-h12-strength/README.md).

All four strata together yield 7,397 valid ABC charts and 4,217,560 complete CD trials, **zero surviving H58**. These are exact graph tests, not an embedding test. Combined with the exterior search, any K4-free H58 must have maximum disjoint diamond packing two or three. Neither case is excluded here.

Replay with C++17 (optional -march=native):

    g++ -O3 -std=c++17 core.cpp -o core
    g++ -O3 -std=c++17 fast.cpp -o fast
    ./core | diff - CORE.txt
    ./fast | diff - FAST.txt
    sha256sum -c SHA256SUMS
