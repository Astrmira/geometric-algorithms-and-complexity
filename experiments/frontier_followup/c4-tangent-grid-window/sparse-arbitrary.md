# Sparse C4 criterion with no shape regularity at all

The concavity hypothesis in [sparse.md](sparse.md) can be removed,
including both slope restrictions. Let S be any nonempty set of
real B-values. At each B prescribe a horizontal semiaxis a(B), with
sup a/inf a ≤ 2, and vertical semiaxis 2^B. Then in the same
transposed tangent model

    1 + d*(S) = Θ(1 + h(S)),

with absolute constants, using exactly the metric tree of that note.
In fact one can allow **any nonempty menu of horizontal axes at each
B**, under the same global twofold bound, and choose independently
per row (not per column within that row). Only the necessity needs
proof. Unrestricted strong-net upper bounds do not follow from the
drawing obstruction.

Normalize all horizontal axes into [1,2]. It is generally false that
the accepted rows must be contiguous in B order with this much
freedom. We first thin to well-separated row scales **without losing
a constant fraction of the depth in the resulting bound**.

## 1. Restricting rows with both parity conventions preserved

Given any nonempty subset U of the original binary row indices of
a depth-d drawing, there is a drawing of depth l using only rows
from U, with

    |U| ≤ sum_{i=0}^l binom(d,i).                                  (1)

Use the synchronized split argument of
[the binary profile note](../c4-prescribed-binary-profiles/README.md)
on the **original index bits**, not on the exponents. Namely, a
profile is a decreasing list of bit positions at which to split
recursively, with both children using the same remaining positions.
Within a node all higher bits are common before the split. The number
of profiles is |U|: at the high bit, the union of the child profile
families accounts for skipped splits, their intersection for retained
ones. Induct from one word per leaf. Taking the longest profile proves
(1), cf. [Walker, Theorem 1.3](https://arxiv.org/abs/2203.12211).

Write the positions of this profile **in increasing order** as
j_0,…,j_{l−1}, and append j_l=d. Pick one actual row per leaf,
indexed by its selected bits. At new row level i use old row level
j_i. Each new row block lies in an old block of the indicated size
and no selected row outside belongs to it: fixed higher selected
bits specify the node, whose higher original bits agree. For i<l
the original block parity is precisely selected bit i. The root
block is even in both grids.

Embed a new column s by placing bit l−i of s at original position
d−j_i for i=1,…,l, and putting zero elsewhere. Then at level i>0
the original column block of width 2^(d−j_i) fixes exactly the
required high i bits and its parity is correct. At i=0 all these
columns are in the first original block. Thus both-even labels
restrict to both-even labels and all sites and comparisons are
inherited. No metric property of U or assumption of sorted original
row indices was used.

## 2. Separation and an explicit constant

If all successive sorted B-values differ by at least 4, then

    d ≤ 14 h(S)+13.                                                (2)

Indeed for a label at Y>0 the squared half-chord is
a²(Y/b)(2−Y/b). For b≥Y this lies between Y/b and 8Y/b, so
strictly decreases on successive such rows. Between Y/2 and Y
there is at most one row before that tail. Hence the accepted ranks
form an interval as before. Y=0 is handled exactly as in
[the chord argument](README.md). Every even row block is therefore
contiguous in physical rank.

Repeat that argument with m=7, j≥m and j<d. For a j-block [w,z]
with w>0, every label height satisfies Y>b_{w−1}, since otherwise
the chord was larger on the excluded previous row than at w.
Also Y≤2b_w≤b_z. Thus each child half-chord at z has square at
least b_{w−1}/b_z. Inside any even horizontal block at level j−7
there are 64 even horizontal j-blocks. The selected-column argument
gives D²≥62² b_{w−1}/b_z for its physical span D. For an even
(j−7)-row block [q,r] the parent gives D²≤64 b_q/b_r using
Y_parent≤2b_q. Thus

    B_z−B_{w−1} ≥ B_r−B_q+4.

The extraction in sparse.md now groups 14 levels instead of 17:
use 64 even (p−7)-blocks, the middle 62 to pay the gap between
two extreme (p−14)-subblocks. This proves (2).

## 3. Dense clusters cannot prevent separation

Use the existing [fixed-aspect-bucket primal upper bound](../../../notes/38jv_formal_sharp_bound_in_every_fixed_ellipse_bucket.md),
also summarized in [the repository overview](../../../README.md).
Only o(R log R), not the precise inverse-Ackermann order, is needed.
In any interval [c,c+4) of row exponents, after a common vertical
rescaling all aspect ratios lie in [1/16,2] (horizontal over
vertical). Therefore a table using only such rows has depth bounded
by an absolute D₀. Otherwise the path bound in [§1](README.md)
at R=2^d would contradict that upper bound. For closed ellipses
the finite comparisons can first be preserved by tiny common
expansion, using the same aspect ratios.

By (1) the number of original rows in **any** such half-open
interval is at most

    Q(d)=sum_{i=0}^{min(d,D₀)} binom(d,i).

Greedily take the least remaining exponent and discard all rows in
the next interval of length four starting there. This leaves a
separated selection of at least 2^d/Q(d) original indices. Apply (1)
again, now to this selection. Since Q is polynomial, for sufficiently
large d the selection has size ≥2^(d/2), and its retained depth l is
at least d/16. Indeed for 0<l≤d/16 the binomial sum is at most
(ed/l)^l≤(16e)^(d/16)<2^(d/2); l=0 is immediate. Apply (2) to the
retained grid, whose row scales still belong to S. Bounded d costs
only an absolute additive constant. This proves the assertion.

Thus the positive and negative sparse examples also survive
adversarial variation of the horizontal axes throughout [1,2].
The explicit d≤33 for the constant-axis double-exponential example
in sparse.md used its stronger order properties. For its arbitrary
menus first restrict to B≥4 if desired; the theorem here requires
no numerical value of D₀.

## Check

Run `python3 -B row-projection.py | diff -u ROW-CHECK.txt -`.
The finite checks exhaust every row subset through depth four,
including nonconsecutive split coordinates and skipped low bits.
They compare the images of all retained block traces to the original
even-block traces on both axes and test (1). They do not verify the
imported fixed-bucket theorem.
