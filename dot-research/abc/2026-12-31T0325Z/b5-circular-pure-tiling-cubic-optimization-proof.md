# Cubic implementation of the pure circular tiling optimum

This note improves the exact O(n^4) tiling algorithm of b5-circular-pure-arbitrary-demand-polynomial-tiling-proof to **O(n^3) time and O(n^3) space**, retaining the same exact minimum paid budget and actual geometric reconstruction. The problem is the pure boundary disk model of that theorem, with arbitrary old demand H and direct permission subset D, and **no hidden-hidden comparison wires** besides the mandatory matching edges. The geometric correctness and candidate classification are unchanged; only computational implementation is strengthened.

## 1. Safe chords in quadratic time

Let M be the symmetric zero-one demand adjacency matrix indexed by the old order 0,...,n-1. Form its two-dimensional cumulative sums in O(n^2) time and space. For any tested chord (i,j) with i<j, its properly crossing demand count is the sum of the two rectangular adjacency sums

    M[(i,j),(0,i)] + M[(i,j),(j,n)],

where (i,j) here means the integer interval i+1,...,j-1, (0,i) in the second slot denotes 0,...,i-1, and (j,n) denotes j+1,...,n-1. Empty rectangles count zero. Each crossing edge has exactly one endpoint between i and j and its other endpoint strictly outside them, so is counted exactly once. Shared endpoints are excluded by the strict ranges. Two rectangle queries per chord give the entire safe table in O(n^2).

## 2. Crossing components by row/column linked-list reporting

Represent every demand chord by its ordered endpoint pair (a,b), a<b. Store the still-undiscovered demand edges in two sets of doubly linked lists:
* row a contains its live right endpoints b in ascending order (with head and tail);
* column b contains its live left endpoints a in ascending order (with head and tail).

Each edge record has its two list links in each structure. Deleting it from both lists costs O(1). The sorted lists are built by iterating the dense upper-triangle matrix in ascending row and column order: the row insertions have increasing second endpoint, and for a fixed column that traversal also gives increasing first endpoint. Space and construction time are O(n^2).

Start BFS of a crossing component from any still-live demand chord, removing it from both lists when it is first queued. When processing (i,j), the two types of crossing partner (a,b) among still-live edges are exactly

    i<a<j<b,  or  a<i<b<j.

For the first type iterate rows a=i+1,...,j-1. Repeatedly inspect each row's tail; while its right endpoint is >j, remove that edge and enqueue it. When the tail is <=j, every remaining live row endpoint is <=j and none qualifies. For the second type iterate columns b=i+1,...,j-1, repeatedly removing the column's head while its left endpoint is <i. All remaining ones have left endpoint >=i. Thus every undiscovered crossing neighbor is found, none is spuriously reported, and each chord is removed and queued exactly once. The O(n) row/column scan per processed demand edge and O(1) per report give O(nm)<=O(n^3) time, and no explicit crossing graph is stored. A component of one vertex is an uncrossed demand, all others are exactly the nontrivial components in the tiling theorem.

For each nontrivial component, its unique possible grouped nonstar bank (or two candidates in the disjoint-crossed-pair case) is obtained by its ordinary edge-graph bipartition as before. The total number of terminal occurrences in all those candidates is O(m): each terminal occurs in an edge of its component, and the edge components partition the m demands. Verifying a complete proposed bank, its hull-side safety, and interior-demand coverage takes quadratic time in its own terminal count, summing to at most n times that O(m) total, hence O(n^3). The candidate completeness proof is the earlier Section 3.

## 3. Constant-time enumeration/filtering of implicit star descriptors

For each old center u list its demanded neighbors N_u[0],...,N_u[d_u-1] in the cyclic order starting after u. With the global index cut at 0, all entries >u occur first in ascending order, then all entries <u in ascending order; denote their division index by h_u (the first index of the lower part). A positive star candidate is exactly one consecutive block [a,z] of this list of length at least two, consisting of individually safe center-leaf demands.

For a block wholly above u, its hull base (minimum and maximum linear old index) is (u,N_u[z]), and the base is covered by the star. For a block wholly below u, the base is (N_u[a],u), also covered. A block spanning the wrap h_u has base (N_u[h_u],N_u[h_u-1]), a leaf-leaf side, which is not covered. These are exhaustive. All hull sides consist of the two extreme center-leaf edges and the consecutive leaf-leaf chords in the selected block. The former are already safe because every chosen star edge is safe. Precompute a prefix count of unsafe consecutive leaf chords in the full neighbor list (including the wrap pair when present). One range difference tests all leaf-leaf sides for safety in constant time. The interior-coverage filter for stars was proved automatic (an uncovered leaf-leaf interior demand diagonal would cross an included safe center-leaf chord).

Thus all O(sum_u d_u^2)=O(n^3) candidate descriptors (u,a,z,base-covered-bit) are enumerated and indexed in their base interval in O(n^3) time and space; no explicit O(d_u) terminal list need be copied. Extend each candidate's right endpoint only through a maximal run of safe center-leaf demands, and test the prefix obstruction in O(1). The full terminal list can later be read from the descriptor when producing a minimizing geometric network.

## 4. Two cached child prices

Retain the exact two base-coverage-bit values dp[i,j,0/1] from the tiling theorem, including its convention not to pay the base residual edge yet. For a child interval side (i,j) define

    F(i,j) = min(dp[i,j,0]+residual((i,j),false), dp[i,j,1]),
    G(i,j) = min(dp[i,j,0], dp[i,j,1]).

The former is the best child attachment cost when the parent's tile does NOT cover this side; the latter when it DOES cover the side. The only distinction is the possible degenerate residual pair of cost one (or an allowed direct of cost zero). These prices include the residual cost of that shared side exactly once. They are symmetric in the order of i,j by using the corresponding sorted interval.

For an ordinary nonstar tile enumerate its O(|T|) consecutive boundary sides apart from its base, evaluating each F or G at its child interval. Across all its candidate lists this is O(m). For an empty triangle (i,k,j), use F(i,k)+F(k,j) at zero tile cost and base bit zero. All empty triangle candidates cost O(n^3) time as before.

## 5. Evaluate every star in O(1) by dynamic prefix sums

For each center u and each consecutive pair of neighbor-list positions k,k+1 **other than the wrap position h_u-1**, create one reference from the interval side (N_u[k],N_u[k+1]) to position k of u's leaf-leaf cost list. There are O(sum_u d_u)=O(m) references. These are precisely the same-side child chords that may be used by a star. A crossing-wrap leaf pair, when present in a candidate, is the base itself and must not be charged as a child.

After finishing any interval dp[i,j,0/1] in increasing interval length order, F(i,j) is known. For every reference to a position k in u's list, update its weight to F(i,j). Maintain simple prefix arrays of finite weight sums, numbers of infinite weights, and numbers of known weights, by updating all cumulative positions after k. (One may also use Fenwick trees, but that is unnecessary.) This single update takes O(d_u). Each reference is updated exactly once, so all these updates cost O(sum_u d_u^2)=O(n^3). If an interval base is unsafe, its values stay infinite; it is still marked finished for the references. Elementary intervals finish first.

Let S_u(a,z) be the sum of the weights for positions a,...,z-1, given by one prefix difference: zero if a=z, infinity if any of the included entries is infinite, otherwise the finite total. At evaluation of a star tile every included consecutive leaf-leaf side is a strictly smaller child interval than the tile's base, so all queried weights are already known. The known-count prefix can assert this; the wrap reference, which is deliberately absent, is never queried. In particular no cost is presumed known merely from cyclic order.

A candidate star on neighbor block [a,z] has tile cost one. Its exact total (excluding its own base residual) is:
* if z<h_u (only greater labels): 1 + G(u,N_u[a]) + S_u(a,z), with base bit one;
* if a>=h_u (only smaller labels): 1 + G(N_u[z],u) + S_u(a,z), with base bit one;
* if a<h_u<=z (spans the wrap): 1 + G(u,N_u[a]) + G(N_u[z],u) + S_u(a,h_u-1) + S_u(h_u,z), with base bit zero.

The expressions enumerate all the star polygon boundary sides except the base exactly once. The two center-leaf extreme sides are covered by the star; other sides join successive leaves and are not covered by it. In the spanning case the leaf-leaf pair across the indexing wrap is precisely the base, hence the missing position between the two prefix sums. This is exactly the general recurrence specialized to star tiles.

Each implicit candidate is evaluated once in O(1), so O(n^3) total. Reconstruction may store just the selected tile descriptor, then read its actual sorted terminal vertices and compute the same minimizing child bits from the finished DP table; this is identical to the original structural reconstruction, without having to retain all candidate vertex lists.

Combining all the stages, the exact pure boundary optimum and an actual minimizing tiling are computable O(n^3) time and O(n^3) space. The numerical counts are nonnegative integers <=m on finite optimal states and polynomially bounded during sums; infinity is handled separately.

## 6. Independent replay

The standalone replay retains the earlier quartic implementation and independent exhaustive grouped-bank packing oracle, and adds this actual cubic implementation: dense rectangle-prefix safe table, row/column double-list BFS deletions, implicit star filters, finished-interval references, and constant-time star recurrence. On all 102,501 earlier graph/permission cases (every graph through n=6; 150 graphs each for n=7,8; empty/all/random D), all three costs or infeasibility statuses match exactly. The cubic counters report 509,520 rectangle queries; 678,896 component scan steps; 254,580 double-list deletions; 4,007 nonstar tiles, 36,905 implicit stars, 235,354 prefix references, 1,883,625 prefix-entry updates, 110,715 constant-time star evaluations and 121,389 empty triangles. The previous geometric reconstruction independently checks all resulting minima. Native exit 0. The code is an implementation/control of the proof above, not a finite-case premise.
