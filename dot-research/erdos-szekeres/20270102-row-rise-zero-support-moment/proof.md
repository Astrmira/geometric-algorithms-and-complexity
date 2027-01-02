# Row-rise zero-support budget and a staircase moment constraint

This is a general necessary condition for distributed high excess, not only saturated classes. Work in the real GP d1 extra-Xcap sector, Xcup≤a, rotated cup≤b, Xcap≤b+1, convex size≤K=a+b. Let U be an upset with h missing boundary types, and D an occupied small type of excess e≥3. By the original local debt e≤h. Put k=h−e.

Write D's row widths d_1≥...≥d_b=0 and define d_0=a−1. Let M_j=S_j(W(D),D) be its own canonical nonouter source slots, whether or not they are occupied, 1≤j≤b−1. For each r∈{1,...,b−1} set

    g_r=d_(r−1)−d_r≥0,
    s_r=number of missing M_j with j<r,
    lambda_r=max(0,e−2−s_r).

A **zero-support hole for D** is a missing boundary type that occurs on none of D's simultaneous-interlaced source/sink spines, including their outers. The original local debt implies that the total number of these holes is at most k, since every simultaneous choice misses them and can account for at most h minus their number.

For every 1≤m≤g_r, consider E_(r,m) obtained by increasing only row r of D by m cells. It is a valid small ideal. Let B be the number of these raised outer types W(E_(r,m)) that are missing. Let P be the set of remaining (r,m) with present outer.

**Theorem.**

    B + sum over (r,m)∈P of lambda_r ≤ k.                       (1)

No independence between holes is assumed. Zero-support blockers for different raise choices are pairwise disjoint.

In particular, if no outer hole is missing, then

    sum_r g_r (e−2−s_r)_+ ≤ h−e.                              (2)

Let J_1,...,J_(e−2) be the indices of the first e−2 missing own source slots in increasing order; pad with b−1 if there are fewer. Equation (2) is the exact **staircase moment inequality**

    sum_(q=1)^(e−2) (a−1−d_(J_q)) ≤ h−e.                       (3)

Even when outer holes are allowed, the weaker unweighted consequence holds:

    a−1−d_(J_(e−2)) ≤ h−e.                                    (4)

Thus high excess forces the early missing source-slot rows to lie close to the maximal small width, not just the bottom row. In particular if no outer is missing then bottom-width slack times e−2 is at most h−e; with outer holes allowed bottom slack is at most h−e. This recovers maximal-width saturation as the case k=0 and extends it to arbitrary high-density but nonsaturated defects.

## 1. Exact source cap for each raised row

For a fixed (r,m), the raised inner differs from D in just one row, so all normalized source removals from its outer W(E) to D are strict. By the arbitrary-inner interval-group theorem, the only rank-bad cut occurs at source slot index r (the added row). Merge that cut; all others remain rank-safe.

For source indices j<r, the normalized states equal the canonical M_j, so their absent count is exactly s_r. For j=r the state also equals M_r, but it is already at the merged bad cut and incurs no additional loss. For every j>r, the state strictly exceeds W(D) in exactly row r+1, by the amount m: its retained outer prefix includes the raised row's successor, and every other row is unchanged from W(D) or reduced to D's tail. Therefore any missing source state at such an index is a zero-support hole for D. Indeed every simultaneously interlaced inner is ≤D, so its entire outer and all source or sink states are ≤W(D); none can contain this raised cell.

The raised outer itself likewise strictly exceeds W(D) in just row r+1 by m, so if missing it is a zero-support outer hole. Moreover for two different choices (r,m), all such strictly raised source states and outer starts are distinct: the unique exceeded row and its exact amount identify the pair, and a source slot is not an outer type.

## 2. Actual blocking budget

If W(E_(r,m)) is present, let z_(r,m) count the missing raised source states with index>r along its normalized spine. After merging the rank-bad cut and all these absent states and the s_r unchanged absent states, the actual source cap to the first D label has

    b−1−s_r−z_(r,m)

edges. This is an actual geometric cap by the interval-group theorem and the full-width roles. Appending the e negative equal-type edges cannot exceed b+1, hence

    z_(r,m)≥e−2−s_r,

and of course z_(r,m)≥0. Thus every present raised outer requires at least lambda_r distinct zero-support source blockers. Every absent raised outer itself provides one distinct zero-support outer blocker. All these holes are disjoint over choices by Section 1, so their total number is at least the left side of (1) and at most k. This proves (1).

If no outer is missing, every raised choice is present and there are g_r choices in row r, proving (2). For any outer pattern, every choice with lambda_r>0 must still have at least one distinct zero-support hole: either its own missing outer or at least one required missing source slot. Therefore the sum of g_r over r with s_r<e−2 is at most k.

## 3. Telescoping to the moment inequality

Put q=e−2>0. For each row r≤b−1, the quantity (q−s_r)_+ equals the number of the first q indices J_l that are at least r (including the padding index b−1). Hence

    sum_r g_r (q−s_r)_+
       = sum_(l=1)^q sum_(r=1)^(J_l) (d_(r−1)−d_r)
       = sum_(l=1)^q (a−1−d_(J_l)).

This proves (3). Similarly s_r<q holds exactly through r=J_q, so the unweighted sum of gaps is a−1−d_(J_q), proving (4).

An additional sharpening is available when there is any present simultaneous-interlaced outer: its source cap plus e C edges already forces at least e−1 missing source slots on that choice. If h_s is the total number of missing source types in U, there can be at most h_s−e+1 zero-support source holes. In particular with no missing outer, all blockers used in (2) are source holes, and (2),(3) may use the smaller right-hand side min(h−e,h_s−e+1). Also J_(e−2) then needs no padding because the own source path must hit at least e−1 holes.

These inequalities hold without assuming full small occupancy, antichain holes, or a saturated class. They are additional necessary constraints for the actual distributed-excess problem. They do not resolve its global matching.

The independent native checker enumerates every row-raise choice over finite rectangular ideal inventories, verifies the exact rank-bad cut index, unchanged earlier states, zero-support later states, and disjoint raised blocker identities; it separately checks all first-hole-index moment identities including padding. The proof supplies the arbitrary-dimensional actual geometry, while the control independently checks its shape and summation formulas.
