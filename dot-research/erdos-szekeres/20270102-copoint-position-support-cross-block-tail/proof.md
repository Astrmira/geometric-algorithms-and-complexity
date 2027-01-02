# Cross-block positional tail inequality and the two-axis suffix peeling boundary

Use the concrete per-degree support groups C(t,r,j) from ordinal exit dominance. For a fixed cell t, rotate so p=t_r and the other two degree values are b,q. Let m be the full stock's height of the ordinary role-r rectangle at the canonical cut of b,q. For an arbitrary partition of actual roots into blocks B_i, suppose every pair of roots of C(t,r,j) in DISTINCT blocks is ordinary role-r comparable (equivalently no F_r comparison crosses blocks inside this support group). This is an actual geometric order condition; it does not assert the partition is obtained from any particular graph.

## 1. Exact full ray tail, not just one unit per block

Let h_i be the largest first degree h such that (h,b,q) is a degree cell of B_i, taking h_i=0 if no positive first degree is possible. If h_i>=p, its actual h_i-chain can be witnessed in the old full-stock canonical role-r rectangle, by the same ordinal dominance for other-degree exits. Its chain positions j through h_i-p+j, inclusive, are all in C(t,r,j): each has an ending rank at least j and starting rank at least p-j+1 in the old rectangle. This gives an ordinary role-r chain in C intersect B_i of length h_i-p+1.

The union of these chosen chains over different blocks is itself a chain: roots within each chosen chain are comparable, and every cross-block pair in C is comparable by hypothesis. It may interleave blocks, which is harmless. Its length is H=sum_i max(0,h_i-p+1). If H>0, concatenate an ending j-chain at its first root and a starting (p-j+1)-chain at its last root, yielding an actual chain of length p+H-1. Thus in all cases

    m-p+1 >= sum_i max(0,h_i-p+1).

This is exactly the difference of positive suffix ray cardinalities of the degree bodies, nonnegative along the selected r-axis. If B=S minus U with C contained in U, all old ray cells (p,b,q),...,(m,b,q) disappear after deletion U by the concrete position support theorem. Overlap of rays associated with different degree cells is NOT resolved by this local inequality.

A special full-family partition is immediate and useful. If selected support groups for EVERY degree cell have no cross-block F-edge, the base cell (1,1,1) has support group equal to all roots of S regardless of selected role. Its chosen role r0 makes every cross-block pair ordinary r0 comparable. Any other chosen group spanning blocks must then use r0, since each distinct root pair has an ordinary comparison in exactly one of the three roles. In fact the full volume inequality follows directly from this uniform cross-block comparison condition: for each fixed other two degrees b,q, concatenate actual maximizing role-r0 chains of the blocks in the full S canonical rectangle, obtaining m_S>=sum_i h_i. Sum over b,q to obtain V(S)>=sum_i V(B_i). This proof is entirely actual and does not apply to a proper cell subfamily without the base slot. In particular a graphic-rank/Hall condition for arbitrary selected cell subfamilies still remains open.

## 2. Two-dimensional suffix peeling lemma

Let D be a finite downset in positive integer coordinates (x,y), and f:D->R any signed real array, zero off D. Suppose at each cell (x,y) at least one of its positive horizontal/vertical suffix sums is nonnegative. Then sum_D f>=0.

Proof: retain the restriction to an upper-right coordinate rectangle [x0,infinity) x [y0,infinity). If its lower-left cell is absent from the original downset, the remaining domain is empty. Otherwise the horizontal suffix through that cell is the whole first row of the remaining domain, the vertical suffix is its whole first column. The premise chooses a nonnegative one. Remove that complete first row or column. The remaining domain is again such an upper-right restriction, and every positive-axis suffix based at a remaining cell is untouched. Induction over finitely many removed rows/columns proves the result.

In an actual 3D degree body, suppose for each fixed third-degree slice, every cell can choose a cross-block support from one of the OTHER TWO coordinate roles (a fixed omitted role for that decomposition into slices). Apply Section 1 to the signed array 1_D - sum_i 1_Di on each actual downset slice and use the 2D lemma. This proves V(S)>=sum_i V(B_i) in that restricted circumstance. If one omits low cells and works only with a skew family J, the lemma cannot be applied without further accounting: the lower-left missing cell need not imply emptiness, and perpendicular suffixes can both pay from one corner.

## 3. Exact abstract three-axis obstruction

The unrestricted 3D ray-suffix version is false even for two component bodies. Take

    D={(1,1,1),(1,1,2),(1,2,1),(2,1,1),(2,2,1)},
    D1=D2={(1,1,1),(1,2,1),(2,1,1)}.

All are downsets. Along the third-coordinate ray at the base, the signed suffix sum 1_D-1_D1-1_D2 is zero; at (1,2,1) the first-axis suffix sum is zero; at (2,1,1) the second-axis suffix sum is zero. At the two positive cells some axis has nonnegative sum. Thus every cell satisfies at least one axis condition. Nevertheless |D|=5<6=|D1|+|D2|. Removing the base's vertical ray first leaves two incomparable minima whose suffixes both spend the same corner. The example is abstract, not a physical volume counterexample. In particular the full-family actual base support condition in Section 1 forbids using different cross-block ordinary comparison roles this way. A proper J missing the base does not have that restriction.

## 4. Actual shared-corner payment can occur, with additional ray capacity

Take these seven actual integer (a,y) coordinates (scores a,y-a,-y):

    (3228,83419),(87711,30587),(97591,31390),
    (81923,89762),(24978,44076),(52565,81823),(55927,65644).

Partition A={1,2,3} and B={0,4,5,6}. Their exact degree-body volumes are 3 and 6. Both bodies contain t=(1,1,2) and u=(1,2,1), neither contains w=(1,2,2). In S, C(t,role1,position1) has root set {0,3,4,5,6,} (bitmask 121), height 3, and C(u,role2,position1) has root set {0,1,2,4,5,6} (bitmask 119), height 4. (The first set actually has labels 0,3,4,5,6; the second 0,1,2,4,5,6.) Each has no F edge crossing A/B in its selected role, so both distinct shared cells may pay via their respective axes to the SAME w. However their actual rays extend farther: the first reaches (1,3,2), the second reaches (1,2,4), as forced by the exact height bound, so the literal two-arm single-extra-corner model does not apply. Full actual V(S)=12, greater than 3+6. This stock refutes an unqualified prohibition of real shared-corner payers, not any general direct count conjecture. It suggests proving a quantitative additional ray capacity condition, not assuming geometric overlap never occurs.

## Replay

check.js constructs exact position groups and actual physical degree bodies, checks the cross-block tail inequality for all qualifying groups under every proper bipartition of 70 small stocks, and checks the uniform full-cross partition volume inequality. The exact abstract deficit and actual overlap with additional ray heights are included, along with direct finite signed-array checks of the proved 2D peeling procedure. No universal 3D tail-sufficiency or general proper-subfamily graphic-rank statement is claimed.
