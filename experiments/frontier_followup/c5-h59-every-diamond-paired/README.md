# C5 H59: every diamond has a disjoint diamond in the K4-free case

In the original Euclidean-three-space sixteen-site C5 setting, take H to be the complement of the exact two-site trace graph. Assume that H is K4-free and has 59 edges. For a diamond A with a diamond-free twelve-site exterior R, the [previous two exterior reductions](../c5-h59-diamondfree-closure/README.md) force \(|E(R)|=30\) and exactly two anchor neighbors for all twelve outside vertices. This packet excludes that final type. In particular every diamond has a disjoint diamond. Combining with the wholly diamond-free exclusion there and the [no-four-diamonds theorem](../c5-h59-four-diamonds/README.md), the maximum number of vertex-disjoint diamonds in K4-free H59 is either two or three. This is not a general exclusion of H59, nor a geometric realization.

## Exact residual coverage

Use the same three consecutive densest-four-block decomposition as the 31-edge census: choose a maximum four-block A in R and then a maximum four-block B in its complement; the last four vertices are C. All three masks use the eleven four-vertex types with the disallowed diamond and four-clique removed (nine types). The inherited greedy cap allows at most two edges from any outside vertex into the selected maximal block, reversed only if the two blocks tie for the relevant maximum. The sum of three cross sizes is 30 minus the three internal counts, each cross size ≤8. Enumerate every sized join bitmap with the required caps and inherited necessary local conditions. Only the last-two-block join is reduced by their internal automorphisms, before fixing any joins involving the first block, so no label choices are lost. The two greedy maxima are checked on the actual assembled eight- and twelve-site graphs. Verify the entire induced R is diamond-free and its common-neighborhood, forcing, saturation and reciprocal conditions hold. The generator checks 61,295,344 candidate charts and retains precisely 82,982, counting possibly repeated relabelings.

The external diamond's internal mask is 62. For each fixed residual, give each of the twelve sites all six two-attachment labels and maintain the entire known residual graph throughout. Reject using the monotone local conditions; witnessed conflicts cannot disappear upon adding missing attachments. Branch on a smallest current domain and on every option in that domain. A complete graph also has to meet the 23-edge deletion-touch lower bound at every four-set. Exact replay checks 3,065,873 attachment nodes and zero complete leaves.

## Replay and compact frozen receipt

Compile both C++ sources with g++ -O3 -std=c++17. Then run:

    ./df 30 > R30.txt
    sha256sum -c R30.sha256
    tail -n 1 R30.txt | diff - CENSUS.txt
    ./attach 62 0 0 < R30.txt | diff - D30.txt

The line stream is reproducible from source and hashed but intentionally not committed (multi-megabyte raw chart dump). There is no floating optimization or external solver.
