# Arbitrary sparse head-erasure tests still lose a logarithmic band in rank five

This strengthens the [two-scale density obstruction](../c1-head-obstruction/README.md): even arbitrary sparsification, with no address-density requirement, cannot keep the full shared-sample lower bound on this roster in three dimensions.

Use the [head-erasure labels](../c1-head-erasure/README.md), N=(d+1)2^{d−2}. Choose **any subset** of the tests (a,s,t), over all 0≤a<d, with the following requirement: all selected traces are representable by strict signs on a common assignment of rows of dimension five to the labels. This includes traces cut out by arbitrary open balls on a common placement of the labels in three-space, by shrinking slightly on finite sets. Let τ_k hit every selected trace of size at least k by actual labels. Write J=log₂ log₂ d for d sufficiently large. Then

    Σ_{k dyadic, 1≤k≤N} k τ_k = O(N d² (1+log J)/J) = o(N d²).        (1)

Thus any fixed polynomial band contains only o(d) dyadic thresholds with τ_k≥c(N/k)log N for fixed c>0. We do **not** bound arbitrary other traces on that placement, use the surviving count in place of the original N under unbounded thinning, or solve unrestricted C1. The abstract full test family, without rank five, has order N d² in (1).

## 1. The geometric counting primitive

Suppose there are two disjoint vertex classes and a separate marker row. For each edge of a simple bipartite graph, suppose strict linear tests select exactly its endpoints among the vertices, with both signs possible on the **same** marker. Then the graph has ≤193n edges on n vertices.

Interpolate to zero on the marker and descend to dimension ≤4 as in the seven-label proof. If the graph has no edges we are done; if any one edge meets every other edge the graph has at most n edges. Otherwise, for each edge whose endpoint degrees are both ≥2 fix a disjoint edge and one other neighbor of each endpoint. Choose a random subset of the vertices by fair independent coins. Call such an edge lucky if its endpoints are in and the vertices of the disjoint edge and the two other neighbors are out, probability ≥1/64. On the vertices incident to lucky edges we have pair tests for the lucky edges, singleton tests from the other neighbors, and an empty test from a disjoint edge when any edge is lucky. Normalize by that strictly signed empty test to affine dimension ≤3. The singleton tests make all these vertices exposed and each lucky pair must be a polytope edge by a strictly increasing edge path from the second-best endpoint. Thus the lucky graph is planar, with ≤3n edges. Take expectations and add ≤n edges incident to a vertex of degree one.

## 2. Local windows and a one-time bill for nonrepeaters

Partition levels 1,…,d into consecutive blocks of L=floor((log₂ d)/4) levels; omit the final short block for now. In a block ℓ+1,…,ℓ+L consider a≤ℓ. Separate tests into groups by the exterior strings

    s[a+1:ℓ],  t[1:d−ℓ−L].

There are 2^{d−a−L} possible groups. Within a group, the two local L-bit strings s[ℓ+1:ℓ+L], t[d−ℓ−L+1:d−ℓ] specify all block hits. At each level i of this block, a hit is exactly the entire 2^a-copy bundle obtained by choosing x[1:a] freely with the rest of x,y prescribed by the test; this happens precisely if the terminal-zero rules are satisfied. There are at most L·2^L possible bundles in the group. We may buy one actual label per purchased bundle. No choices outside the group or block are needed.

Call a present local string pair **repeated** at scale a if some selected test at a scale a<b≤ℓ has the same local strings and the same t exterior, with s[b+1:ℓ] agreeing (no requirement on earlier bits). Other present pairs are exceptional. Buy one hit for every exceptional pair with block hits. Denote the resulting cost for this block and a by E_{ℓ,a}. Then

    Σ_{0≤a≤ℓ} 2^a E_{ℓ,a} ≤ 2^{d−L}·4^L.                           (2)

Indeed, restore all possibilities for s[1:a] at cost 2^a in the count. For each fixed full exterior s[1:ℓ], t[1:d−ℓ−L] and local pair, at most its **last** present scale can be exceptional. This counts group membership, so no claim is required about which unused s[1:a] bits occur in the original test list.

## 3. Counting paths through an active marker

In one group and at a fixed a, retain just repeated local pairs. A path records one bundle at each hit level in the block (and none at the other levels). Fix i<m<j in the block and a particular bundle U at m. Form a bipartite graph of i- and j-bundles co-occurring with U on any of these paths. Use as vertices only bundles occurring on such paths. **The graph has ≤193 times as many edges as vertices.**

For each endpoint bundle choose its representative with x[1:a] all zero. At U choose the marker with the same zero prefix but flip x[a+1]. This is legal: m>i≥ℓ+1≥a+1, so the flipped bit is not terminal. For an edge take its test at a and a repeat at b. At a exactly the two endpoints are selected among graph vertices, not the marker. At b the marker is selected, since b≥a+1 and the repeat agrees on the local and surviving exterior bits. Exactly the same endpoints are selected among graph vertices: different bundles of the same level in this group differ on local bits, not on the erased exterior. This is where it matters that b≤ℓ. The repeat scale may vary from edge to edge. Therefore §1 applies.

Consider all contiguous stretches of the path's hit sequence with at most p hits and with gap between successive hit levels ≤g, where 1≤g≤L is integral. Their first and last bundles determine the entire stretch: the last fixes s through the last level, the first fixes t through the longest needed prefix, so all intermediate levels and their terminal-zero conditions are determined. Let F_p bound the maximum number of such stretches for fixed first and last levels (allow coincident levels). For p=2 the bound 2^{L+g} suffices: a compatible pair at distance e≤g uses L+e free local bits, with terminal restrictions only reducing the number. A singleton uses ≤L bits.

For p≥3 choose an interior median hit m of each stretch of length ≥3. Each half, including m, has ≤floor(p/2)+1 hits. For fixed first and last levels and this m, sum the graph bound over all U at m, restricting edges to the stretches counted. A left vertex at a given U is exactly a possible first-to-U subpath; similarly on the right. Consequently

    F_p ≤ 2^{L+g} + 386 L F_{floor(p/2)+1}.

Here F_p can be taken to be the actual maximum. The depth is O(log L) because p−2 halves. Summing over level pairs, there are at most

    2^{L+g+O((log₂ L)²)}                                            (3)

such stretches in the whole group for p=L. The use of **all nested subpaths**, rather than the counts at a single midpoint, is essential.

## 4. Dense paths contain an inexpensive stretch

Put j₀=floor((log₂ L)/2), g_j=floor(L/2^j) for 1≤j≤j₀. For any path with ≥θ L hits, 0<θ≤1, let C_j be one plus its number of gaps >g_j. Then

    Σ_j g_j C_j ≤ 3L.

The sum of the g_j is at most L and each gap e charges <2e by the geometric series (g_j<e implies L/2^j<e). For some j a contiguous stretch with gaps ≤g_j therefore has at least θ j₀ g_j/3 hits, by splitting at those gaps and taking a longest piece.

Sample each bundle independently with probability min{1,12/(θ j₀)}. In the nontrivial case each of the target stretches at j is missed with probability ≤exp(−4g_j). By (3), since g_j≥√L−1, the expected number missed over all j is O(2^L). Add one hit per missed stretch. Taking all bundles when cheaper, a group can hit all repeated paths with ≥θL hits at cost

    O(L·2^L min{1,1/(θ j₀)}).                                       (4)

All constants are independent of θ, and j₀=Θ(J).

## 5. All scales in a single net and all thresholds in the sum

Let T_{k,a} be the cost for the tests at scale a only. A union of these nets suffices for τ_k. Always T_{k,a}≤d·2^{d−a} by taking a representative per bundle across all active levels, and T_{k,a}=0 for k>d·2^a. Write u=k/(d·2^a). When 4L/d≤u≤1, a heavy test has ≥ud hit levels. Ignore the one block straddling a and the final short block, at most 2L lost hit levels. Some full block with a≤ℓ has at least uL/2 hits, because there are at most d/L full blocks. Thus (4) with θ=u/2 plus the exceptions gives

    T_{k,a} ≤ O(d·2^{d−a} min{1,1/(u J)}) + Σ_{ℓ≥a} E_{ℓ,a}

where ℓ ranges over full block starts. For u<4L/d the first term alone suffices by the trivial bound. On summing k times the first term over dyadic k at this a, the normalized factor is Σ_{u≤1} min{u,1/J}=O((1+log J)/J). Sum over d choices of a for a total O(d³·2^d (1+log J)/J). For the exceptions the dyadic sum of k at each a is ≤2d·2^a; by (2) the total over scales and blocks is at most 2d²·2^{d+L}/L. This is smaller than the first bound. Since N=Θ(d·2^d), (1) follows.

Run python3 -B check.py for finite consistency controls on matching across scales, arbitrary sparse lists, recovery of subpaths, and the gap charge. These small checks do not establish the geometric hypothesis for arbitrary test lists.

## 6. Arbitrary label deletions, charged at the original size

One may remove **any** subset of the labels first, interpreting selected traces on the survivors and requiring rank five only there. Bound (1) still holds in terms of the original N. Thus for Ω(N) survivors the same asymptotic exclusion applies in terms of the surviving count. No conclusion at a recalibrated sparse size o(N) follows automatically.

At fixed level i and fixed y use a trie reading x from the last bit to the first. A nonempty a-bundle is an occupied node with a free bits. When its sibling is empty buy a surviving representative immediately. The sibling is the entire subtree with x[a+1] flipped and any first a bits. These empty children of occupied parents are pairwise disjoint in the full binary tree: an empty descendant cannot have an occupied parent inside an empty subtree. They cost 2^a leaves each, counting even the formal strings ending in one. For this (i,y) the resulting weighted bill over a<i is ≤2^i, twice the original count, so the global sum of 2^a times such purchases is ≤2N. As in §5 this adds at most 4dN to (1).

Ignore at scale a all tests already hit by those purchases. In each block record as paths only their **occupied** hits. Define repeats using the original selected test list at b, without requiring the b-test to remain unhit. In §3 take any surviving endpoint representatives from their bundles. For an active U on a remaining path its sibling is occupied, so choose one surviving marker there, independent of the path through U. It has exactly the required flipped bit, with no restriction on its earlier bits. The toggle proof therefore works unchanged. Between two occupied endpoint hits, local address bits still determine all intermediate hit bundles and the occupancy check is fixed, so the subpath count still holds. Finally each occupied bundle contributes at most 2^a sites: a k-heavy test requires **at least** k/2^a occupied levels. Both the dense-stretch argument and the trivial bounds remain valid.
