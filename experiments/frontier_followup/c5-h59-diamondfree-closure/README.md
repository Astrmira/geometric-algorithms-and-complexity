# C5 H59: a diamond is necessary, and dense diamond-free exterior is impossible

Under the original C5 problem (sixteen distinct sites in Euclidean three-space, bounded open balls, minimum strong net 12 for balls containing at least three sites), let H be the complement of the graph of exact full two-site traces and assume H has 59 edges. This packet proves that H cannot be diamond-free. If H is K4-free and a diamond has diamond-free exterior, that exterior has exactly 30 edges and every outside vertex is doubly attached to the diamond. It does not rule out H59 in general or make any attainability claim.

## 1. Complete diamond-free branch

Use the prior 31-edge bound on a diamond-free induced 12-set. In a diamond-free H select a densest four-block A; it has at most four edges, and by the inherited greedy block condition each of the 12 exterior vertices has at most two neighbors in A. Thus
\[
 59=|E(H)|\le4+24+31.
\]
Equality is forced throughout. The only four-vertex diamond-free 4-edge shapes are the four-cycle and the paw (triangle with a pendant edge). The outside 12-site residual is one of the inherited [288 greedy 31-edge charts](../c5-h60-equality-structure/README.md), and every exterior vertex has exactly two anchor neighbors.

For each such chart, hold all residual edges fixed and exhaustively choose each vertex's two-anchor mask, using the inherited local geometric necessary tests on the partial graph. The obligation that no diamond occurs is used here and is hereditary under edge addition when diamonds are understood as subgraphs in a K4-free graph; a K4 itself also contains a diamond subgraph and is excluded. At each node choose a smallest currently allowed domain and branch on every permitted mask. Keeping all residual vertices while adding a subset of attachment edges is valid for the common-neighborhood size/matching, witness-saturation, and reciprocal-diagonal tests: a witness and any edge creating its conflict persist. Any enlargement beyond a witnessed limiting size violates the corresponding size cap on its own. Both anchors fail: 3,744 attachment-search nodes for C4 and 1,152 for the paw, zero leaves.

## 2. K4-free H59 and one diamond

For an anchor diamond A, the five internal edges and the ≤24 attachments force at least 30 exterior edges. If that exterior is diamond-free its size is 30 or 31. At 31 its total attachment deficit from 24 is exactly one: precisely one outside vertex has one anchor and the other eleven have two. Keep the entire fixed exterior graph from the same 288 charts, test all one- or two-anchor masks with exactly one total deficit, and use the same hereditary geometric tests, but do not forbid diamonds in the final full graph in this branch. This exhausts 30,816 attachment-search nodes and yields zero leaves. Thus only the 30-edge fully double-attached exterior remains possible inside this specific branch.

An H59 graph's four-vertex deletion touch must be ≥23 by the induced-12 cap 36. This is checked at each complete leaf; the node bounds use exact monotone predicates and do not guess actual realizability. No low-degree or probabilistic cut is assumed.

## Replay

The frozen R31.txt is the same inherited full greedy chart receipt, including repeated isomorphic charts; its original generation is independently replayable at the linked source. Compile and run:

    g++ -O3 -std=c++17 attach.cpp -o attach
    ./attach 30 0 0 < R31.txt | diff - DFC.txt
    ./attach 39 0 0 < R31.txt | diff - DFP.txt
    ./attach 62 1 0 < R31.txt | diff - D31.txt

Masks 30 and 39 denote C4 and the paw; 62 is the diamond. The second argument is the fixed residual-to-anchor deficit. The third is zero for an unrestricted full chart replay. The inherited source is included; no floating optimization or external solver is used.
