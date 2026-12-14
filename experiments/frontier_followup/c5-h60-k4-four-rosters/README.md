# Exact C5 H60 K4-label exclusions using the linear overlap theorem

Assume the inherited sixteen-site H60 case and anchor a four-clique C. Its exterior consists of six singles S and six doubles D. Label D by their two anchors in the fixed order 01,02,03,12,13,23. Up to permutations of the four anchors, this packet excludes **012210, 011220, 011130, 002301**. It does not close the other rosters.

The [linear four-clique theorem](../c5-h60-k4-linear-overlap/README.md) rules out equal-label double edges, since those make a secondary four-clique sharing two anchors. The inherited local common-neighbor rule excludes intersecting distinct label edges. Hence the internal H edges of D join complementary labels only; enumerate every possible such graph. The new no-shared-edges guard applies to all four-cliques in live induced prefixes.

The finite checker fixes each S graph up to isomorphism (enumerated from all 2^15 labeled graphs under hereditary necessary tests). It tries every attachment of each S vertex to one of the four anchors and any subset of D. Required S–D count is 36−e(D)−e(S), as the anchor clique and its exterior attachments account for 24 edges. The following cuts are necessary:

1. Two S vertices of mixed degrees d_i,d_j have at least d_i+d_j−6 common D neighbors and their true shared S neighbors. Sum the common-neighborhood cap over pairs to bound the total possible mixed count. Six individually allowed maximum mixed degrees are a second cap.
2. Cache exact compatible pairs of options on the actual core C∪D plus the two chosen S vertices, with their actual mutual adjacency. Extra common neighbors and edges in the fixed S graph are also tested: the core-common and S-common induced graphs without any unassigned edges between the two sets are a genuine lower subgraph of the real common neighborhood.
3. Run arc consistency and choose a smallest remaining domain to branch on, retaining every viable option. Keep the entire core and exact induced S prefix under the inherited size-five matching and forced-completion, saturation/injectivity, reciprocal-diagonal and four-clique-profile checks.
4. Each four-set must touch at least 24 edges. For any four-subset of the existing ten-vertex core, six individual best single-attachment contributions overestimate its achievable touch. For any four-set in S, the sum of its still unknown mixed degrees is required to cover 20 minus its known S degree sum, plus its own S-edge count, minus already assigned mixed degrees. Both its available per-vertex maxima and residual mixed-degree budget are valid necessary caps. Finally check all 1,820 four-sets on each complete graph.

All tests are finite integer adjacency logic, not numerical fitting or SAT. To replay the selected completed strata without evaluating unrelated rosters:

    g++ -O3 -std=c++17 search.cpp -o search
    for a in 012210 011220 011130 002301; do ./search 6 0 "$a" | grep '^LABEL '; done | diff - RESULTS.txt

In optional all-roster search the source omits 000033, 001023, 002022 and 003300, excluded by preceding analytic work.
