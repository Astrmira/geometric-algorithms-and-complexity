# Simultaneous inverse: nested packs of hits that no coarser test can join

Take arbitrary changing paired lists in the
[forward reuse model](../c1-allshift-coarse-runs/README.md),
with its common rank-five signs and arbitrary positive weights.
Suppose at ≥αD positive dyadic thresholds k the full-menu net
cost is ≥cWD/k for fixed α,c>0, D→∞. The following conclusions
are conditional on that hypothesis; no such geometric roster is
asserted to exist.

Put
$$
 t=\log₂ D,\quad Δ=⌈t^{4/5}⌉,\quad G=⌈t⌉,\quad ε=Δ^{-1/3}.
$$
At **all but o(D)** of these thresholds one can retain a single
subfamily of k-heavy tests still costing ≥cWD/(2k) such that
every retained path at its shift a has the following property.

For **every integer** G≤H≤D·2^{-3Δ}, it contains a set P_H
of hit cells of size at least
$$
 \frac{D}{2H·2^{2Δ}} .                                           \tag{1}
$$
These sets can be nested: P_{H'}⊆P_H when H'≥H. The cells
have distinct levels and weights in [εk/D,k/(εD)). No selected
full-level test at any shift b with G≤b−a≤H, even outside the
retained family, hits two members of P_H. Thus picking any one
actual label of each marked cell gives the same conclusion. We
can require a≤d−⌊D·2^{-3Δ}⌋ so that the windows do not overrun
the shift axis. Empty menus inside a window are of course
permitted. No assertion is made about unlisted geometric queries.

## 1. A common residual family

Buy all cells of weight ≥k/(εD) by inclusion-minimality,
at cost ≤εWD/k; buy also all distinct flat cells at gap G
weighing ≥εk/D. As in the forward proof the integrated second
cost is O(WD²/(εG)). Cover the last ⌊D·2^{-3Δ}⌋ target shifts
separately with cells weighing ≥k/D, at integrated cost
O(WD²·2^{-3Δ}). On remaining paths use the list of nonflat
hits in the stated weight band: its length is ≥(1−ε)εD.

Take grid gaps H_j=G·2^{jΔ}, starting at j=0 and stopping at
the first ≥D·2^{-3Δ}, so H_j≤D·2^{-2Δ}. There are O(t^{1/5})
grid values. At H_j put R_j=⌊D/(H_j·2^Δ)⌋. On the filtered list
of each target form the intervals cut out by **every** selected
coarser test at gap in [G,H_j], adding singletons. These are
intervals because endpoint coverage forces intermediate coverage,
even after filtering. Buy nets for paths admitting a cover by
≤R_j such intervals.

For clarity the proof of the forward result applies directly to
these filtered lists. Partition the cover into consecutive pieces
by going from the leftmost uncovered position to the end of a
covering interval; one may use the given R_j intervals in this
procedure since each chosen interval is spent once. Intersect
the pieces with blocks of L_j=⌊D/R_j⌋ levels. Since the filtered
length is ≥(1−ε)εD, some piece in one block has ≥εL_j/8
recorded entries. It is nonsingleton and therefore witnessed.
Every stretch inside it is contiguous in the fixed band/nonflat
filter, which is precisely the property used to recover stretches
from endpoints. In §§2–3 of the forward result the parameter
⌊(log₂(L_j/H_j))/2⌋ is Θ(Δ) uniformly over this grid. The
integrated sampling price per grid point is therefore
O(WD²/(ε²Δ)). Summing gives o(WD²) since t^{1/5}Δ^{-1/3}=o(1).
This argument pays the large-cell and flat purchases only once.
The final grid value may exceed the distance from a to the end
of the bank; the same proof uses just the actually available b.

At all but o(D) of the stated hard thresholds these purchases
cost in total <cWD/(2k), by summing their k-weighted prices.
Take as residual family the paths they did not hit. Otherwise
a cheaper net there would contradict the assumed cost for all
paths. Each residual filtered list has interval cover number
>R_j for **every** grid value.

## 2. Nesting at constant loss

In a finite ordered list with intervals including singletons,
the minimum number covering it equals the maximum number of
positions no two of which share an interval. Indeed repeatedly
cover the leftmost uncovered position by an interval reaching
farthest right. The chosen leftmost positions are pairwise
incompatible, proving equality.

Moreover **every inclusion-maximal** incompatible set has at
least half the optimum size. Each of its positions can account
for at most two optimum positions lying with it in some intervals:
at most one strictly to each side, since any farther one would
also cover the nearer one. If the position itself is optimal
it accounts only for itself. Maximality accounts for every optimum
position.

Start at the largest grid gap and go down, extending the previous
set to any maximal incompatible set. This is possible because
the interval families only shrink. The resulting grid sets have
size >R_j/2 (in fact ≥(R_j+1)/2). For any intermediate integer
H use the set at the smallest grid gap ≥H. This loses a factor
of at most 2^Δ and gives (1), preserving nesting and all
incompatibilities. These packs are per path and may differ
between paths; they are not a common hitting set.

Run python3 -B check.py for exact finite interval, maximality,
grid and nesting controls.
