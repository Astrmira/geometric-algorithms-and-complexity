# H59 packing three: its four-site remainder has at least three edges

Under the original Euclidean-three-space sixteen-site C5 problem, assume H (the complement of the exact two-site trace graph) is K4-free with 59 edges and contains a fixed triple of vertex-disjoint diamonds. The remaining four sites must contain at least three edges. This strengthens the earlier [L20/L21 sparse-remainder result](../c5-h59-three-diamonds-sparse/README.md). It leaves residual three and four edge types open, and does not settle H59.

Write L for the sum of the triple's three joins, and r for its remaining four-site internal edge count. Their internal diamonds contribute 15, induced-twelve cap 36 gives \(L\le21\), and the four outside vertices may attach at most twice into each anchor (24 total). Hence \(L+r\ge20\), so if \(r\le2\), it suffices to test \(18\le L\le21\). Use all sorted actual triple joins whose sizes 2…8 sum to L, imposing no H60 e≤6 rule. Normalize AB under the internal A,B automorphisms and AC under the still-free C automorphism; enumerate BC fully. For each surviving 12-site triple chart add each fixed 4-vertex residual shape of r edges. Every vertex's candidate attachment is prescreened against its own known residual-neighbor row, then exact live recursion branches over every mask satisfying the remaining deficit. All known residual edges are kept throughout. The only pruning is by inherited necessary adjacency, forcing, saturation and reciprocal-diagonal tests; all 1,820 four-vertex touch constraints are additionally checked at completion.

All four complete L strata have zero local-complete attachments for every r≤2. The five counters per r in each row are tested residual templates, all-vertex individually-optioned templates, branch nodes, all-local-safe complete assignments and all-touch-complete assignments. The result does not reclassify abstract residuals as physical sites.

    g++ -O3 -std=c++17 three.cpp -o three
    for L in 18 19 20 21; do ./three "$L" 0 2 | diff - "E$L.txt"; done

Exact finite graph evidence only, with inherited implementation included.
