# C5 H59: complete exclusion of maximum packing two

In the original sixteen-site Euclidean-three-space C5 problem let H be the complement of the exact two-site trace graph. Under the necessary inequality H[S]≤36 for every twelve-site subset, and the inherited common-neighbor, forced-triple and reciprocal-diagonal constraints, **a K4-free 59-edge H cannot have maximum disjoint diamond packing two**. Earlier packets excluded joins e≤5 and e=8 for this branch, and excluded e=6 with 14–16 residual edges. Here exact core-first replays close all remaining joins.

For two disjoint diamonds with e join edges, their eight-site remainder R is diamond-free if the maximum disjoint packing is exactly two. Under the two-neighbor anchor cap R attaches 32−d1−d2 times, where d1,d2 are deficits from 16. The four-deletion touch bound gives d1,d2≤e−2. Edge accounting gives E(R)=17−e+d1+d2. The inherited dense residual bound gives E(R)≤16. After the earlier packets the cases here are e=6 with E(R)=11,12,13, and e=7 with any E(R)=10,…,16.

## Exact core-first replay

1. Take every local safe e-edge 4×4 join between two fixed diamond adjacency masks. Normalize by the two internal diamond automorphism groups and exchange of the two anchors. Every labeled core has a representative under these indisputable graph symmetries. An independent Python set-based audit directly scans all 16-choose-e joins and reproduces 914/e6 and 164/e7 local safe labeled masks, with exactly **45/e6** and **10/e7** orbits. It checks all expected orbits occur once in the receipts, and they all have zero survivors.
2. Enumerate each of the eight residual vertices' attachments to the core, at most two into each diamond. Order these residual vertices by their attachment-mask index, breaking no real isomorphism because all eventual internal residual edge choices are still enumerated. The type list is sorted by nondecreasing total deficit; if the current type's deficit times the number of remaining vertices already exceeds the residual edge budget, no later type can improve it. Respect both individual diamond deficits and check only inherited necessary guards on these partial graphs.
3. For each full attachment roster, first collect each residual edge that passes the partial-graph necessary tests when added on its own. Their optimistic union gives an upper envelope for every completion, so rejecting insufficient eligible edge total or any four-vertex touch bound is sound. Then try all residual edge subsets of the exact required size, with incremental graph guards and the residual-only diamond-free restriction. The latter is monotone under adding edges when K4 is forbidden: an edge with two neighbors in R gives a diamond or K4. A completed chart must again pass all 1,820 four-vertex touch bounds. No H60 join restriction is reused.

Both replays have no full surviving chart. Combining prior exact no-pack-four and low/eight-join cases, a hypothetical **K4-free H59** must therefore contain exactly three disjoint diamonds. This does not yet exclude that branch, cover a K4-containing H59, or prove realization of any surviving abstract necessary chart.

    g++ -O3 -std=c++17 roster.cpp -o roster
    ./roster 6 0 0 13 | diff - e6-R11-13.txt
    ./roster 7 0 | diff - e7-all.txt
    python -B audit.py | diff - AUDIT.txt

The independent audit uses standard-library exact integer sets only.
