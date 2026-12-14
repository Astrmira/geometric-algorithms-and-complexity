# Beyond global rectangles: oblique linear constraints and local menus

Use the [sparse Cartesian model](../c1-allshift-rectangles/README.md)
but choose the full-level tests at shift a by an arbitrary relation
F_a between the two d-bit query words. Require common rank-five
strict signs only for these tests on the surviving weighted labels.
As before, contiguous clipping is permitted afterward.

**Corollary.** Fix any linear subspace V of the paired word space
over GF(2). At each shift independently either take no tests or take
**all** pairs in a translate of V, allowing the translate to vary
with the shift. For D=d+1, H=log(2D), total weight W and τ(k)
hitting the whole menu, we have
$$
 \sum_{k∈2^{ℤ}} kτ(k) = O(WD² (H⁴/D)^{1/11}).
$$
Thus at most O_c(D^{10/11} H^{4/11}) dyadic thresholds have
τ(k)≥cWD/k. Examples include t=Ms+b_a with arbitrary common
binary matrix M, and arbitrary systems of linear equations with
common coefficients on both words. An invertible matrix has 2^d
pairs, with no nonempty rectangle containing two of them. The
argument does not require a sparse matrix or a common offset.

The common linear **direction**, not just low-dimensional word
sets at each shift separately, is used. Arbitrary deletions of
word pairs within a translate need not satisfy the argument.
There is no assertion about unrelated ball traces or unrestricted C1.

## 1. A local menu estimate

Partition levels into consecutive blocks [f,e] of length L, with a
possibly shorter final block. Select any exceptional (shift,block)
pairs whose **sum of block lengths**, over pairs, is U. On every
other pair project F_a to
$$
  (s[:l_f(a)], t[:e]).
$$
Group this projection by the exterior (s[:l_e(a)], t[:f]).
Assume that within every fixed exterior the remaining relation is
a union of at most K Cartesian rectangles, K≤D. The rectangles
may depend arbitrarily on the exterior and the pair; the number
of different exteriors is not bounded. For integers 1≤g≤B≤L,
$$
 \frac{\sum_k kτ(k)}{WD²} =
 O\left(\frac{U}{D²}+\frac{g}{B}
       +\frac{K B²}{L}+\frac H g\right).                 \tag{1}
$$
All projected pairs in a rectangle have an actual full test extension
by definition of the projection; no common rule for extending them
is needed. Hence they have the required signs on the block.

To verify (1), let n_a be the exceptional length at a. At that shift
buy all cells of weight ≥k/(4n_a) on the exceptional levels, skipping
this step for n_a=0. This costs at most 4W n_a/k. Simply buying the
distinct complete addresses for k≤W/(D2^d) leaves O(D) dyadic k;
that count by itself would cost too much here. Instead **integrate
each exceptional cell directly**: a cell of weight w costs at most
8n_a w by the dyadic geometric sum. Thus this step costs ≤8WU.
Missed tests lose less than k/4 from those levels.

On every block use the rectangular proof with exceptional pairs made
empty at that block. A label at level i and shift a fixes its block
and its unique exterior, so it is in at most K rectangles there.
Admissibility still depends only on its tested prefixes. A label is
exceptional for lack of any later admitted shift with gap in [g,B]
at most O(Dg/B) times, just as in §1 there. Buying such cells of
weight ≥k/(4D) costs O(WD²g/B) integrated, losing <k/4 on a miss.

Along a fixed target path in a block, at each candidate shift b only
**one exterior** can apply, given by the target words truncated to
l_e(b), f. Thus at most KB auxiliary rectangles must be considered.
Their admissibility intervals give O(KB) runs. Apply the pair proof
inside this block, using q-blocks of length g starting at its left
endpoint (the last q-block may be shorter). More explicitly, restrict
to the roster simultaneously admissible for the two local rectangles.
On that roster the earlier and later witness words at both shifts
can be chosen independently within the respective rectangle, exactly
as in §3 there, because only the block projections of the tests are
used. In computing widths, eligibility and forests use only levels in
this block. The sparse proof therefore discards O(KB²) positions and
uses O(⌈L/g⌉) segments in it. This works if the entire block is
shorter than B by discarding all its positions.

Over all blocks there are O(KB² D/L) discarded positions per query
and O(D/g) retained segments. Precomputing all relevant forests
still costs at most 2(DK)² W total vertex weight: each label belongs
to a single block and at most K rectangles per shift, regardless
of how many other exteriors occur. The collective laminar purchase
at k divided by four times the discarded-position bound, and the
shared path repair at a sufficiently small constant times kg/D, hit
all remaining heavy queries at cost
O((KB² D/L + DH/g)W/k). Sum over the O(D) relevant thresholds,
absorbing the small-address cutoff, to obtain (1).

## 2. Why one arbitrary affine direction suffices

Let r(p,q) be the rank of the coordinate functionals on V from
the first p horizontal and q vertical positions. Form the array
$$
 c_{ij}=r(i,j-1)+r(i-1,j)-r(i-1,j-1)-r(i,j)
 \quad (1≤i,j≤d).
$$
Entries are nonnegative integers because adding the i-th horizontal
functional cannot become more valuable when more vertical functionals
are known. The whole sum telescopes to
r(d,0)+r(0,d)−r(d,d)≤d.

For (a,[f,e]) sum this array over
$$
 l_e(a)<i≤l_f(a),\qquad f<j≤e .
$$
When the sum is zero, each nonempty exterior gives a Cartesian
product in the projected relation. Indeed, after fixing the exterior,
the logarithms base two of the two projected cardinalities are
r(l_f(a),f)−r(l_e(a),f) and r(l_e(a),e)−r(l_e(a),f).
The logarithm of the joint cardinality is r(l_f(a),e)−r(l_e(a),f).
Their difference (sum of marginals minus joint) equals the array
sum. This uses elementary fiber dimensions for affine maps; changing
the translate has no effect. Since the joint set is contained in
the product, equality of cardinalities proves the assertion.

Each (i,j) can be charged in at most one block by j, and there
at at most L shifts since d−e−i<a≤d−f−i. Thus at most dL pairs
have a positive array sum; declaring those exceptional gives U≤dL².
Use (1) with K=1 and, for sufficiently large D,
$$
 δ=(H^4/D)^{1/11},\quad L=⌈(D^5 H^2)^{1/11}⌉,\quad
 g=⌈H/δ⌉,\quad B=⌈g/δ⌉.
$$
Indeed L²/D, g/B, B²/L and H/g are all O(δ).
This proves the corollary. More generally the same proof works for
different directions whenever the nonzero entries of their arrays
jointly occupy O(D) positions. Even non-affine menus are covered by
(1) under its explicit local projection hypothesis.

Run python3 -B check.py for exact finite projection and accounting
checks. No rank-five assumption is needed for those controls.
