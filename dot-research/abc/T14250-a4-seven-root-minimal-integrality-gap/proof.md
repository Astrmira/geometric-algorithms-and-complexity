# A4 — actual 13-gon with a minimal seven-root integral fan obstruction

This is an exact finite result on the earlier actual simple-crossing 13-gon with full continuous shaving and no full integer shaving. For a selection R of original roots, require simultaneously that each of the m−4 central fan triangles for each root have unit mass, using a total of m−4 points (integer version), or a line-null nonnegative measure (fractional version), supported strictly in K₂. All points/mass must avoid original chord lines. The triangles and original-order labels are as in A4-two-fan-integer-matching.

The **minimum cardinality of a root subset with no integer matching on this particular stock is 7**. Every subset of at most six roots has an actual physical nine-point matching. Among the 1716 seven-root subsets, exactly two have no such matching:

                         {1,7,8,9,10,11,12},
                         {6,7,8,9,10,11,12},

with zero-based indices in the supplied stock order. The original 52-support strict fractional certificate satisfies all 13 root marginals, and hence these two seven-root systems are genuinely fractionally feasible but integer-infeasible. This differs from an unrestricted lower bound over all possible polygons: a different stock could have an obstruction with fewer than seven roots (two roots are universally feasible by the preceding theorem). It also does not claim failure of continuous A4 or assert infeasibility for relaxed partial root atomic constraints allowing ties.

## 1. Finite exact equivalence

Construct every open arrangement cell inside K₂, with a rational representative strictly inside the cell. Such a cell has exactly one central fan triangle label for each root; line-null points in the same cell have the identical signature. The full arrangement is constructed geometrically, not from an arbitrary multiway incidence system: enumerate every alternating endpoint pair intersection by homogeneous integer determinants, split each chord at all its crossings, construct the circular ordering of actual outgoing edges by exact signed cross products, and traverse all oriented faces. Verify simple crossings, bounded face strict convexity, count the cells and retain precisely those with strict signs inside all ear complements. This gives 651 eligible cells. For each centroid and each root, strict determinant triangle tests find exactly one eligible sector; representatives are actual points off all chord lines. The 651 full signatures are distinct.

For a fixed root subset R, form a set of |R|(m−4) constraint labels (u,i) for each u∈R and its m−4 central triangle indices i. Every eligible-cell signature restricted to R is a row containing exactly one such label per root. Two different cells with identical restricted signature can safely be merged, keeping one representative: in an integer matching neither row can be selected twice, as that would put at least two points in the same unit-mass triangle of each selected root. Precisely an exact cover by these rows gives a physical m−4-point integral matching; selecting one representative per used row produces distinct cells and distinct points. Conversely any physical line-null integer matching must select these rows exactly once. Therefore absence of exact cover is equivalent to absence of actual line-null integer marginal matching, not a bound for an abstract relaxation.

## 2. Exhaustive control

Represent the constraint universe and each row as an exact arbitrary-precision integer bitmask. Given a set M of unfilled labels, choose an unfilled label whose number of compatible rows (row subset of M) is smallest. If none is compatible, return infeasible. Otherwise try every compatible row, recurse on M minus the row, and stop when M is empty or all choices fail. Memoization by M is sound since no previously selected row can be used again (its labels are no longer in M). This recursion exhausts all possible covers, by the label chosen at each state. Every returned witness is checked for exactly nine rows with nine distinct sector labels at every selected root.

For all root subsets up to size 7, the exact table is

|roots|subsets|sum memoized states|distinct-row sum|largest states in one case|integer impossible|
|---:|---:|---:|---:|---:|---:|
|1|13|130|117|10|0|
|2|78|780|3666|10|0|
|3|286|2864|30498|12|0|
|4|715|7612|128973|42|0|
|5|1287|17053|336609|292|0|
|6|1716|34019|590772|764|0|
|7|1716|78552|726804|1776|2|

The last two negatives are exactly the two specified above. The independent fractional verification tests all 52 original positive rational mass centers off every chord and inside K₂, total 9, and all 117 actual fan triangle unit masses (6084 rational membership/mass tests). Everything is exact integer/Fraction arithmetic; no numerical optimizers, epsilon slack or floating rank decisions. The supplied file includes the original integer coordinate stock and fractional mass certificate unchanged. Native output is in replay.json.
