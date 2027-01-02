# Double-record permutation Kraft inequality

For any finite sequence of distinct real numbers alpha_x in its given order, let I_x be the longest increasing subsequence ending at x, J_x the longest decreasing subsequence starting at x (counting vertices). Let P_x indicate alpha is a prefix maximum, S_x indicate suffix maximum. Then

    sum_x 2^{-(I_x+J_x-2 + (not P_x) + (not S_x))} <= 1.

Consequently any nonnegative weights bounded termwise by these quantities also have sum <=1. This is an all-size combinatorial theorem, not an empirical permutation claim. It needs no lower bound on exponents; the one-point global maximum attains weight1 and equality.

## Explicit disjoint missing-cell payment

The (I,J) pair is unique: for two points x<z, if alpha_x<alpha_z then I_z>I_x, otherwise J_x>J_z. The infinite positive-integer grid has baseline mass 2^{-i-j} at cell (i,j), total one. Assign to every actual occupied cell its own baseline.

* For each prefix record at (i,j), all other actual points with equal I=i are later in x order (earlier equal-I points would have larger alpha, contradiction). The same-I list is strictly decreasing alpha, hence strictly decreasing J. Thus every slot (i,k) with k>j is unoccupied. Its missing tail capacity sums to 2^{-i-j}, paying one additional baseline to this prefix record.
* Dually, for each suffix record at (i,j), equal J points form a strictly increasing-alpha sequence with increasing I, and the record is its last point (any later one would exceed alpha). Therefore every missing slot (k,j) with k>i is unoccupied, with tail capacity 2^{-i-j}, paying one additional baseline.
* The two kinds of missing tails NEVER overlap. For prefix record A and suffix record B, A occurs at or before unique global maximum and B at or after it. An intersection of A's row-tail and B's column-tail would require I_A>I_B and J_B>J_A. If A<B with alpha_A<alpha_B, then I_B>I_A; if alpha_A>alpha_B, then J_A>J_B. Both rule out intersection. If same record, strict inequalities impossible. Different prefix records have distinct I, different suffix records distinct J, so tails within each kind also disjoint.
* The only double record is the global maximum M. It needs four times its own baseline, not merely three. Two record-tail payments above supply two extras; the third comes from the quadrant i>I_M,j>J_M, whose mass sums to 2^{-I_M-J_M}. This quadrant is genuinely empty: every point before M has I<I_M (append M to its increasing subsequence), every point after M has J<J_M (prepend M to its decreasing subsequence). All prefix records other than M have I<I_M, all suffix records other than M have J<J_M, so their row or column missing tails do not intersect this quadrant. M's own two tails are on its row and column, outside the strict quadrant.

Thus each occupied cell receives exactly its baseline times 1,2 or4 according as it is neither, one or both records, using only disjoint empty-grid capacities. Summed mass cannot exceed one. This is a two-sided extension of the earlier single-record half-run/gap payment, and the nonintersection across the two radial record families is its key new feature.

An elementary native script exhausts all permutations n=1,...,9, verifying the inequality (with minimum exponent2 optionally). The proof is independent of that enumeration.
