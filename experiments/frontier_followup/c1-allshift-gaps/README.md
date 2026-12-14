# All complete-shift submenus: a logarithmic average cost per shift

Under the assumptions of [the submenu bound](../c1-allshift-submenu/README.md)
(complete word pairs at **any** set A of shifts, common rank-five
signs, arbitrary weighted holes), let H=1+⌈log₂D⌉. We improve to
$$
 \sum_k k τ_A(k)=O(WD H³).
$$
Thus even an irregularly spaced menu can have only O_c(H³)
full-log dyadic thresholds costing ≥c WD/k. No comparable result
is claimed for sparse word-pair selection within the menu or
for arbitrary free 3D balls.

## 1. A local gap schedule

For a∈A and h a power of two up to D, write
$$
 G(a,h)=\max\big(\{0\}\cup\{b-a:b∈A,\ a<b≤a+h\}\big),
 \quad R_a=\sum_h\frac{h}{\max(1,G(a,h))}.
$$
Then
$$
 \sum_{a∈A}R_a=O(DH).                                      \tag{1}
$$
Indeed G≥h/2 costs at most 2 per a,h. Otherwise put c=a+G;
this is the last available shift in [a,a+h]. The gap Δ_c
from c to its successor (use sentinel 2D after the last shift)
is >h/2: a+h≤2D−1. For a fixed c,h the possible G are
distinct integers between 0 and h/2, so the charge is
O(h log(2h)). Summing over powers h<2Δ_c costs
O(Δ_c log(2Δ_c)). The successor gaps telescope to ≤2D.
This proves (1), including a menu containing just one shift.

## 2. Cover one query with O(R_a) path segments

Use the monotone width transition and the dyadic block partition
of [the transition proof §1](../c1-allshift-transition/README.md).
Ignore j and the possible r+1 hit as there. There are at most
16 blocks **per length h**, and a wide block begins at f with
f−j≥h. Narrow blocks retain the original reverse colouring
without any other shift.

For a wide block of length h, take g=G(a,h). When g=0 split
into singleton positions, taking each single hit as its own
path segment. Otherwise split into consecutive subblocks of
length g, possibly shorter at the end. For each subblock
starting at f' use the two-shift wide eligibility and colouring
at a,a+g. Its earlier witness satisfies j≤f'−g, and the
subblock's end is no later than the original wide end, so
the later incomparable witnesses are available. As in the
[submenu proof §1](../c1-allshift-submenu/README.md), the
earlier tests see at least the subblock's maximum tested prefix
length and the auxiliary marker test sees at most its minimum.
This works also for the short last subblock. The number of
subblocks is ≤2h/max(1,g).

Precompute these forests for every aligned h-block and both
types. At one h a given label is charged at most once per type:
there is one aligned block at its level and its subblocks are
a partition. At g=0 use separate single-vertex trees for all
cells. The number of path segments for any hit sequence after
ignoring the two positions is ≤256 R_a, by the bound of seven
colours and 16 blocks per h. At a fixed shift all forests together
have vertex weight ≤2H W.

## 3. Sum the bill

Buy every cell of weight ≥k/8 at shift a, at integrated cost
≤16W since the cells at that shift are disjoint. A still
missed heavy query has ≥3k/4 remaining mass, hence a path
segment of weight ≥k/(512 R_a). Use the truncated lattice
construction of [the transition proof §4](../c1-allshift-transition/README.md)
with B=k/(2048 R_a), ignoring weights <B/D. A vertex of weight
w costs O(R_a H w) integrated: sum k up to 2048 R_a w
geometrically, then at most 1+log₂D higher dyadic thresholds
each cost ≤2048 R_a w. The integrated total at shift a is
therefore O(W H² R_a). Sum over all available shifts using (1).

There is also a pointwise refinement: the
[shared repair](../c1-allshift-repair/README.md) with
R=2DH and B=k/(2048 max_a R_a) gives
τ_A(k)=O((W/k) H max_a R_a), including the initial laminar
purchases. For this formula the last shift has R_a=Θ(D), so
usually it is more useful to restrict the **target** shifts to
ones with small R_a while using the entire available menu for
the auxiliary sign tests. For example, for each fixed c>0,
outside O_c(H²) target shifts, the pointwise union costs
<c WD/k for every k (by (1) and Markov with a sufficiently
small absolute multiple of cD/H as the R_a cutoff).

Run python3 -B check.py for finite checks of gap accounting
and subblock witnesses.
