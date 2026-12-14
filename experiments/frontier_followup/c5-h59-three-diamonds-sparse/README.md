# H59 three-diamond packing: the last four cannot be independent

Under the original Euclidean-three-space sixteen-site C5 hypothesis, let H be K4-free with 59 edges. If three disjoint diamonds exist, the remaining four sites must contain an H edge. More generally if the sum L of the three mutual diamond joins is 20 or 21, those four sites must contain at least three H edges. This does not rule out triple packing with a denser remainder, or H59 itself.

A triple comprises 15 internal diamond edges plus L, and therefore L≤21 by the known induced-12 cap of 36. The 4-site remainder has r internal edges. It contributes at most two attachments per vertex to each diamond, hence at most 24 cross edges, so \(L+r\ge20\), with exact total attachment deficit \(L+r-20\). In particular r=0 forces L∈{20,21}. Each diamond pair join is between two and eight, by the external degree-two cap and the four-deletion touching requirement 23 at H59. Sorting the three labels is exhaustive after relabeling the three diamond blocks. For these L the sorted join profiles are the seven previously used in the four-diamond exclusion.

Independently enumerate each anchor triple. Quotient AB by its two internal diamond automorphisms, AC by the still-free C automorphism only, and BC not at all. Keep all exactly safe anchor triples; in particular later join masks are not restricted to the earlier H60 upper size-six regime. If r≤2, the final block is either independent, one edge, two independent edges, or a wedge. Fix each particular shape in turn (no unknown choices are treated as actual nonedges in this known residual). Its possible outside degrees are zero, one or two into each anchor diamond, with the separate exact total deficit. For each of the four vertices individually prescreen every option with its own already known residual-neighbor row, then branch over all allowed attachments while keeping all known residual edges. All pruning before complete graphs uses hereditary necessary local adjacency/forced-completion tests. Every full graph must also have the required 23 touches for each deleted four-set.

The exact seven whole strata at L20/21 have 259 safe twelve-site anchor charts and no surviving full leaf at r=0,1,2 (in fact no all-local-safe full attachment). These cover every r=0 case, because lower L is impossible then. The code also permits future replay of other total joins/edge profiles, but only the supplied complete receipts are claimed here.

    g++ -O3 -std=c++17 three.cpp -o three
    ./three 20 0 2 | diff - E20.txt
    ./three 21 0 2 | diff - E21.txt

No coordinate fitting or external solver is used. This excludes a shape, not a generic physical realization.
