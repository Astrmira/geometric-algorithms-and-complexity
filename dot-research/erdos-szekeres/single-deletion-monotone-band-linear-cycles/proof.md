# Single-root deletion sensitivity: monotone interval band, but linearly many alternating cycles

## 1. Setup

For a permutation word a_0,...,a_(n-1) with distinct values, let H(i,j) be the ordinary increasing-chain length of entries of positions ≥i and values ≤j. Delete one position x, keeping the original threshold axes, and let H' be the new height function. Write Δ=H−H'. Since any chain loses at most the deleted root, Δ∈{0,1}; it is zero unless i≤x and j≥a_x.

These are exactly the role-specific co-point height tables after sorting by the input score and ranking the output score. The unit critical partial matching F has one nonzero per positive mixed difference, with at most one per input row and output column (existing exact critical-arc theorem). Its cumulative quadrant ranks are H, and similarly F' gives H'. All arguments below work for actual arbitrary distinct real scores via order ranks.

## 2. Patience deletion invariant and single intervals

Consider any stream of distinct numbers, deleting exactly one element; let O and N be the increasing patience tails arrays obtained at each prefix from the original and deleted stream, padding both by ∞ beyond their finite tails. The update of a finite stream value y replaces the first tail greater than y by y (possibly appending); patience tail array length equals LIS length. This elementary rule follows by retaining for each chain length the smallest possible terminal value.

At every prefix O_i≤N_i coordinatewise. More precisely, either arrays agree, or their differing indices are one finite interval [l,r], each strictly O_i<N_i there, satisfying

    N_i=O_(i+1) for l≤i<r; N_r≤O_(r+1).

Before the deletion arrays agree. At the deleted event originally writing position t, only O_t changes, giving the singleton interval [t,t] and the displayed inequality (including ∞ in a possible new final slot).

Now insert the same new value y in both arrays. Let i be its insertion index in N, k its index in O. Coordinatewise O≤N gives k≥i. If i outside the difference block, k=i since O_i=N_i and the preceding O tail is no larger than the preceding N tail (with the obvious missing-first-tail convention). If i inside the block, N_i≤O_(i+1) gives k≤i+1. Values are distinct, so all comparisons to finite existing tails are strict. For k=i+1 the updates write N_i=O_(i+1)=y; if i<r this maintains the shifted internal block, and if i=r it extends the block to r+1, with the new final inequality from the increasing unchanged tails (or ∞ padding). For a common index k=i inside the block, i must be l: if i>l, N_(i−1)=O_i would require simultaneously y>N_(i−1) and y<O_i. The update therefore removes the left end, shrinking [l,r] to [l+1,r] or eliminating the block. Updates at common indices outside the block preserve its inequalities; in particular an update at r+1 lies above N_r. Thus induction proves the invariant, including array growth and ∞ padding.

The difference of finite lengths is either 0 or 1. It equals 1 exactly when the right end r of the difference block is the original array's last finite index and N_r=∞. Once at length difference 1, a return to equality of lengths requires a common write at index r (N appends, O does not); by the previous argument a common write within the block can only be its leftmost, so then l=r and the block disappears entirely. Both arrays agree forever after. Therefore the prefixes with original LIS length larger by 1 form a single consecutive interval, possibly empty, or a suffix with no recovery.

Fixing an input cutoff i in H, scan output scores increasingly; the stream of input positions of roots with position≥i, sorted by output, has LIS equal to H(i,j). Deleting x removes one element of exactly this stream, so the positive Δ row is a single interval. Fixing an output cutoff and scanning input positions decreasingly, use negated output scores (reversing an increasing chain); the identical argument proves every column's positive set is a single interval.

## 3. Monotone band and mixed rectangle completion

For thresholds including x, the maximal chain through x has length

    T(i,j)=A(i)+B(j)−1,

where A(i) is the maximal chain ending at x with input≥i, and B(j) the maximal chain starting at x with output≤j. Their independent witnesses concatenate in actual ordinary order, sharing x only. Every through-x chain splits this way; this formula is exact. Removing x from a maximal through-chain gives H'(i,j)≥T(i,j)−1. Also H=max(H',T). Thus Δ=1 iff W(i,j)=H'(i,j)−T(i,j)=−1, the global lower bound of W on this rectangle.

The quadrant supermodular inequality for H' (the existing mixed-difference nonnegativity theorem) remains true for W because the subtracted T is separable. If i<i', j<j' and Δ(i,j')=Δ(i',j)=1, the two cuts are nested and both include x; all four corners therefore include x. The Monge inequality gives

    −2 = W(i,j')+W(i',j) ≥ W(i,j)+W(i',j') ≥ −2,

forcing Δ(i,j)=Δ(i',j')=1. This is an exact crossed-corner completion property. In particular, among nonempty rows, both the left and right endpoints weakly increase as input cutoff i increases. A violated endpoint inequality would supply two crossed positive points and a contradicted mixed corner. Combined with §2, the deletion sensitivity consists of a monotone interval band, possibly with empty gaps.

Moreover the cumulative signed difference of critical matching row i is exactly Δ(i,·)−Δ(i+1,·). Because F and F' are partial matchings, this difference is either zero or one signed interval (possibly a suffix): a row change has at most one + and one − mixed derivative. Hence consecutive nonempty row intervals must be nested; when both endpoints are monotone, at most one endpoint can move in a step. This is an exact structural restriction, but it does NOT imply boundedly many components or forbid alternating cycles.

## 4. Explicit linearly many independent alternating cycles after one deletion

Take integer t≥2, m=2t−1 and K=3t. Use abstract labels SW_1,...,SW_m, NW_(k,l) for 1≤k≤m,1≤l≤3, the distinguished x, NE_1,...,NE_m, SE_1,...,SE_K. The input position order is

    NW_(1,1),NW_(1,2),NW_(1,3),SW_1, ..., NW_(m,1),NW_(m,2),NW_(m,3),SW_m,
    x, NE_1,...,NE_m, SE_1,...,SE_K.

The output value order is

    SE_1,...,SE_K, SW_1,...,SW_m, x,
    NE_1,NW_(1,1),NW_(1,2),NW_(1,3), ..., NE_m,NW_(m,1),NW_(m,2),NW_(m,3).

Assign consecutive zero-based ranks in each order. This yields n=5m+K+1=13t−4 actual distinct roots: e.g. give root at input rank i with output rank j the physical scores ((n+1)i,j,−(n+1)i−j), whose three coordinates are all injective and sum exactly zero. Delete x.

A cut containing x includes A remaining SW labels and B initial NE labels, all of each in their own increasing chains. The longest chain through x has T=A+B+1. A chain using SE labels can only use SE labels, because they occur after every other label and have output values below all other labels. Their maximal chain length K is always available at a cut containing x. A chain avoiding x and using neither NW nor SE has maximal A+B. Finally a chain using NW labels cannot use SE or return to SW once the first NW is used. Its maximal length is A+B plus the maximum NW gain

    #chosen NW − #remaining SW after the first chosen NW − #initial NE below the last chosen NW.

NW labels themselves form an increasing chain. For consecutive NW labels in input order, at most one SW lies between; for consecutive NW labels in output order, at most one NE lies between. Thus extending the chosen NW interval to include all available NW labels can never decrease gain (the additional NW pays at least the additional skipped SW or NE). The best NW chain indeed uses all available NW between its first and last eligible labels. If none are eligible, the no-NW option A+B suffices.

The sensitivity is therefore Δ=1 precisely when A+B≥K and the best NW gain is ≤0. The actual computations of that gain are as follows (write k for the input block and b for the last included NE, so A=m−k+1,B=b). At a cutoff starting at NW_(k,l), l∈{1,2,3}, and output threshold exactly NE_b (i.e. before the three NW values in that output block), provided the eligible NW interval is nonempty, the earliest and latest NW ranks among NW labels are 3(k−1)+l and 3(b−1), respectively. There are 3(b−k)−l+1 available NW, skip A SW and B−1 NE, and the gain is

    2(A+B)−3(m+1)−l+2.

At a cutoff starting at SW_k, the earliest NW rank is 3k+1, skip A−1 SW and B−1 NE; the gain equals 2(A+B)−3(m+2)+2, the same as the preceding l=3 case. When the output threshold additionally includes j=1,2,3 NW labels above NE_b within that output block, add j−1 to the gain (the first new NW also skips the newly included NE_b). Increasing the number B never reduces the best gain: each new NE beyond the last NW can be appended to the old bypass, and any eligible NW extensions add at least the skipped NE. These formulas cover all relevant cuts with A+B≥K, since B≥K−A≥t+1 and b−k=A+B−m−1≥t, so the indicated NW interval is nonempty.

Now K=3t and m+1=2t give 2K−3(m+1)=0. At A+B<K, the SE chain K already matches or beats T. At A+B≥K+1, even the smallest possible NW gain (starting at l=3 or SW_k and ending exactly an NE threshold) is at least 1, so Δ=0. Thus only A+B=K is possible. This requires k=1,...,t−1, with B=b=t+k (since A=2t−k and B≤m). There the gain at exact NE_b is 2−l for NW_(k,l), and −1 for SW_k. Therefore row NW_(k,1) has no positive entry. Row NW_(k,2) has exactly the two positive output thresholds NE_b and NW_(b,1). Rows NW_(k,3) and SW_k have exactly the three thresholds NE_b,NW_(b,1),NW_(b,2). All other rows, including all outside the cut containing x, have zero entries. This gives precisely t−1 positive components of 8 cells each, with at least one blank row and column between consecutive ones, and all strictly interior in the threshold grid.

Take mixed differences of one component. Writing its three nonempty rows as r,r+1,r+2 and its three nonempty columns as c,c+1,c+2, the signed F−F' entries are

    row r−1: (c,−), (c+2,+);
    row r: (c+2,−), (c+3,+);
    row r+2: (c,+), (c+3,−).

There are no other entries. This is a single alternating 6-cycle on three input and three output vertices. The blank row and column gaps make these cycles pairwise disjoint. Consequently one root deletion changes 6(t−1)=Θ(n) critical arcs in t−1 separate alternating cycles. Both old and new global ordinary heights remain unchanged (Δ at the full cut is zero). Trivially the difference has at most 2n edges, so this is linear-order sharp. No constant-number-of-paths or constant-recourse update theorem is possible for these partial matchings.

## 5. Additional smaller counterexample and independent controls

The 11-label permutation [1,4,6,3,8,5,9,7,10,0,2], deleting index 5 of value 5, has nonempty row runs [5], empty, [7,8],[7,8], empty, [10]. Its mixed difference graph has three connected components, including the alternating 4-cycle on rows 1,3 and columns 7,9. The physical score embedding (12i,a_i,−12i−a_i) is genuine. This smaller example refutes bounded-two-component or acyclic conjectures suggested by testing n≤7 alone.

Native replay exhausts every permutation n=2,...,7 (5912 permutations, 40318 deletions, 276326 patience state checks, 627788 crossed-corner tests), confirming the interval/monotone statements. In that small bank alone the component count is ≤2 and no cycle occurs; the explicit large family disproves both empirically suggested extensions. The native independently computes old/new H tables and mixed differences for the 11-point stock and t=2,...,9 family, verifying the closed form positive cells, exact count and disjoint 6-cycles. This is a standalone deletion geometry theorem, useful for co-point volume flux; no unrestricted co-point count or ES closure is asserted.

Related literature for context only: Tiskin, “Semi-local string comparison: algorithmic techniques and applications” (arXiv:0707.3619) develops unit-Monge/seaweed representations for LIS/LCS. We use the simple independent patience-tail proof above and do not claim novelty of all foundational LIS/Monge machinery. The co-point critical-matching difference theorem here uses the previously established mixed-difference positivity (manifest e14256aadbcb0838ec35ab0be9693c222939d3dd84a00bcf8f54d4ff0efb1e56).
