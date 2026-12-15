# C4: global power-law transition and the cost of a binary grid

Let all translates of axis-parallel ellipses with semiaxes

    a(s)=exp(g(s)+s),     b(s)=exp(g(s)−s)

be available. A primal strong 1/R-net on n planar points selects input
points meeting all ellipses with at least n/R points. A dual net on
n input ellipses selects input ellipses covering **all** planar points
of depth at least n/R. Write P,D for the worst minimum costs, R≥2 real.
Allow open and/or closed tests. No coordinate restriction is imposed.

## 1. Where linearity stops

For **one fixed affine law** g(s)=λs+c on the whole real line,

* |λ|≥3: P,D = Θ(R).
* |λ|<3: D = Θ(R log R) and P = Ω(R log(2+log R)).
  In particular neither side has a linear bound, even when **both
  semiaxes strictly increase** for 1<λ<3.

The constants in these orders are absolute, even as |λ| tends to 3. The span needed
in the construction is not uniform. For λ=±1 the primal order is
actually Θ(R log R) by [36x](../../../notes/36x_multiscale_triangle_packing.md)
after swapping axes if needed and making a common change of units.

**For the other inner slopes this note does not settle the gap to the
primal O(R log R) upper bound.** The transition asserted for P is
linear versus superlinear, not a claim that double log is tight.

The lower results apply already on a half-line pointing toward growing
axis: s≥s₀ when λ≥0, s≤s₀ when λ≤0. For the inner slopes the
dual conclusion with at most t horizontal or vertical center lines
chosen for the instance (integer t≥1) is Θ(R[1+log min{t,R}]); the
primal lower bound becomes Ω(R log(2+log min{t,R})). The upper bound
for D with center lines is from
[the joint center note](../c4-joint-ratio-span-center/README.md).

The outer result is the known direction: by
[38ab §1](../../../notes/38ab_scale_shape_secants.md), three distinct
common boundary points would imply |Δg/Δs|<3. Indeed the three sides
of their triangle, stretched by diag(exp(−s),exp(s)), have product
equal to four times its unchanged area times exp(g(s)). Each log
side length has s-derivative in [−1,1], strictly inside for a
non-axis-parallel side, at least one of which exists. Identical
shapes reduce to circles. This gives pseudodisks, including equality.
For linear nets on both sides use planar support for the two incidence
orientations and the Pyrga–Ray implication, as reviewed in
[arXiv:2507.07269, §1.2.3](https://arxiv.org/pdf/2507.07269#page=5).
One may first reduce to finite traces/patterns. In a homogeneous
open or closed problem a common infinitesimal shrink or expansion
makes the comparisons strict and shifts only c, so tiny disjoint
disks can stand in for the points in the support theorem. Repeated
shapes can be generically translated after strictification. For mixed
boundaries take the union of the two primal nets, or apply the relative
threshold on each of the two dual parts. The universal O(R log R)
bounds use finite VC dimension by the quadratic lift in both
orientations. Separated singletons give the linear baselines, even
with one center line.

For the binary grid used in this proof we can also quantify the
transition near 1. For 0≤λ≤1 and log-parameter span L≥1, the
maximum attainable depth in the Cartesian product model of §5, plus
one, is Θ(1+√L+(1−λ)L) with absolute constants. At and beyond
1 this changes from quadratic span in the depth at 1 to exponential
span for each fixed inner slope above 1.

The new issue is the converse. In
[the earlier fixed-scale construction](../c4-fixed-scale-curves/README.md)
a ladder of rectangles is realized by **oppositely changing axes**.
It cannot directly treat λ=1, much less λ>1. We replace the decreasing
axis by a decreasing **chord** and pay for the resulting thin cap on
the increasing axis. Section 5 proves an obstruction for every
Cartesian product drawing of this grid, even with arbitrary column
and row permutations and independently chosen shape per block.

## 2. A cap that realizes the entire grid

For d≥1 take d+1 prescribed shapes (a_i,b_i), i=0,…,d. Suppose there
exist positive c_i (effective vertical widths) with

    c_i ≤ b_i/8,        c_i ≤ c_{i−1}/8  (i≥1 for the second),
    Δ_i := a_i (c_i/b_i)² ≥ 16 a_{i−1}  (i≥1).                   (1)

Use the same definition of Δ₀. In particular a_i≥8a_{i−1}.
Set N=2^d. Number columns and rows starting at zero; take N or 2N
columns and N rows. Write u_h,v_h for the low-first binary digits.
Use actual positions

    x_u = sum_h 4a_h u_h,         y_v = sum_h 4c_{d−h} v_h.

Use d or d+1 digits for columns as appropriate, d for rows. Both
lists strictly increase. At level i partition into aligned blocks
of 2^i consecutive columns by 2^(d−i) consecutive rows. For **each**
such block starting at column p, row q take semiaxes a_i,b_i and center

    ( x_p + a_i − Δ_i,    y_q ).

The ellipse contains exactly the block, with strict comparisons.
One may even perturb each tested ordinate independently by ≤c_d/100.

Indeed throughout the block the horizontal offset z from x_p is
between 0 and (32/7)a_{i−1} ≤ Δ_i/2 (zero for i=0). The squared
vertical half-chord there is

    b_i² [ 2(Δ_i+z)/a_i − ((Δ_i+z)/a_i)² ],

between c_i² and 3c_i², since Δ_i/a_i ≤ 1/64. The vertical block
offset is at most 4c_i/7 before perturbation. Distinct column block
starts are separated by at least 4a_i: the largest differing bit
dominates the sum of all lower differing bits by at least the smallest
allowed weight, since growth is ≥2. Outside columns thus lie more
than 2a_i from x_p and cannot be admitted. For rows the same argument
gives exterior distance at least (4−4/7)c_i before perturbation, too
large even for the largest of those chords. This proves (1)'s claim.

## 3. What depth d buys

For any ladder (1), if 2^d ≤ min{t,R} (take t=∞ without a restriction),

    D ≥ Ω(R[1+d]),                P ≥ Ω(R log(2+d)).             (2)

One may use different finite inputs on the two sides. We include the
combinatorial details to clarify which orientation gives which bound.

**Dual.** Use N columns and just the blocks with both indices even
(indices are p/2^i and q/2^(d−i)). These are M=(d+3)N/4 ellipses.
By the binary routing of [Pach–Tardos, §2](https://users.renyi.hu/~pach/publications/EpsilonNetAMS041311.pdf#page=5),
in the [36x convention](../../../notes/36x_multiscale_triangle_packing.md),
buying fewer than M/2 leaves a cell of depth >M/N uncovered. At each
level round the two indices down to even to obtain a representative.
Mark the block when the parities agree for an unbought representative
or disagree for a bought one. Exactly half the blocks are marked at
each level, including all unbought representatives and no bought ones.
At a switch (2u+e,v) → (u,2v+f), e,f∈{0,1}, exactly one input and
one output are marked. Join them. The N/2 paths determine cells by
nested column and row blocks, and their average unbought count exceeds
M/N. The ellipses are distinct since their cell sets are.

Use floor(R/N) distant horizontal copies. Depth threshold is at most
M/N, cost is Ω(R[1+d]), and there are at most N horizontal center lines.

**Primal.** Use 2N columns. Let T=d+1 and r=floor((log₂ T)/8) for
T≥256. Start with 4r distinct records per row, n'=4rN in total.
At stage j=1,…,T, form bins by the first j−1 high column bits and
aligned groups of 2^(j−1) rows. Each bin has 4r records. Independently
split each uniformly into two sets of size 2r, assigning the next
column bit. The next stage merges two adjacent row groups, maintaining
the count until the last split. These child sets are precisely the
queried blocks of level i=T−j. After the splits place each record
at the specified column and row with a distinct tiny vertical offset.

For a fixed selection of at most n'/4 records, at least n'/(8r)
bins per stage have ≥2r unselected records. Conditionally on all
earlier stages each such bin gives an entirely unselected left child
with probability at least 2^(−4r). Thus the chance of no miss is
at most exp(−n'T/(8r·2^(4r))). The coefficient T/(8r·2^(4r))
exceeds ln 2 (use √T/log₂ T ≥2). A union bound over at most 2^n'
selections gives splits forcing cost >n'/4 to hit these children.

Here n'/N=4r, so **do not** use the dual replication count. For d≥257
use just the first d−1 shapes in the preceding construction, thus
depth d−2, T=d−1, N'=2^(d−2), and take floor(R/(4N'))
horizontal copies. The threshold is at most r, strictly below 2r,
and the cost is Ω(Rr). There are at most N' center lines. Smaller
d use the linear baseline. All copies preserve strict tests and
exclude cross-copy incidences since the finite ellipses are bounded.
This is the balanced-prefix argument of
[the fixed-scale note §5](../c4-fixed-scale-curves/README.md),
with cap clearances in place of the original axes.

## 4. Extracting ladders beyond affine laws

We give all logs in this section in base 2. Rescale the parameter by
writing t'=s/ln 2, G(t')=g(s)/ln 2, so log₂ a=G+t' and log₂ b=G−t'.
Below x denotes this parameter, **not** a column position. A common
diagonal normalization of the plane sets a₀=b₀=1. Always try

    c_i = 8^(−i−1) min_{j≤i} b_j.                                 (3)

For a power law reflect the parameter and swap axes to take λ≥0,
and put the initial parameter at zero. For 0≤λ≤1 it suffices that

    (λ+1)(x_i−x_{i−1}) ≥ 6(i+1)+4.

For 1≤λ<3, (1) with (3) is exactly

    (3−λ)x_i ≥ (λ+1)x_{i−1} + 6(i+1)+4.                          (4)

There is no depth limit. Taking d=floor(log₂ min{t,R}) when positive
proves §1. Formula (4) explains the number 3 independently of the
pseudodisk argument: the relevant tip radius b²/a must decay while
we keep a positive floor on the actual vertical semiaxes.

**Sparse increasing rays.** More generally any palette on which b has
positive infimum and a/b² is unbounded supplies arbitrary depths.
Indeed put c_i=8^(−i−1) inf b and choose the next actual shape with
a_i/b_i² ≥ 16a_{i−1}/c_i². This includes *every* unbounded-above
subpalette of 1≤λ<3 and even g(s)=3s−log(1+s), s≥0 (natural log).
The latter has slopes approaching the critical slope: a uniform
derivative gap is unnecessary. The corresponding reflected assertion
also holds.

**Full intervals under a secant bound.** For any 0<δ≤3 and *any*
(3−δ)-Lipschitz G on an interval of length L in x units, there is a
ladder of depth d whenever

    L ≥ (128/δ)^(d+1).                                             (5)

Use a closed subinterval of length at least L/2 if necessary. In
one orientation the total increase in A=log₂ a is at least L/2:
the two increases (a forward, b backward) sum to twice the length.
Normalize to A₀=0. Take successive first hits of the positive levels

    A_i = (128/δ)^i,       i=1,…,d.

A is continuous, need not be monotone, and has Lipschitz constant
at most 4. Write B=log₂ b and choose j≤i minimizing B among the
selected stages so far. For j<i,

    A_i−2(B_i−B_j)
      = A_j + (3x_i−G(x_i)) − (3x_j−G(x_j))
      ≥ (δ/4)(A_i−A_{i−1}).

For j=i the same lower bound follows from A_i itself. The right
side exceeds A_{i−1}+6(i+1)+4 (for i=1 it is 32, and thereafter
it is ≥31 A_{i−1}). This is precisely enough in (1),(3).
In particular the inner lower orders in §1 hold for every such
law on an unbounded interval, even if the size reverses direction
arbitrarily often. The constants in (2) do not depend on δ.

**Uniform endpoint for arbitrary prescribed palettes.** If G is
1-Lipschitz and M unit s-bins are occupied, there is always depth
Ω(√M) for M large, *without* a strict gap. Take a parameter from
every other occupied bin. Between successive choices x increases
by at least one, so A increases by at least one or B decreases
by at least one; both coordinates are monotone in the indicated
directions. By swapping if necessary, extract Ω(M) increasing
A-values with gaps ≥1 (retain the right endpoints of favorable
steps and the initial point). Skipping 6(i+1)+4 such steps to
get stage i suffices in (1),(3). Use finite subsets if M is
infinite. Consequently, with absolute constants,

    D ≥ Ω(R [1+min{√M, log t, log R}]),
    P ≥ Ω(R log(2+min{M, log t, log R})).

For P, taking a square root inside this logarithm only changes an
absolute factor. In particular the previous prescribed-palette
primal order for M≤1+ln R and t=∞ now holds also at the **closed**
slope budget |g'|≤1, with the same derivative Lipschitz hypothesis
as [the fixed-scale upper bound](../c4-fixed-scale-curves/README.md).
The lower result itself requires no derivative.

## 5. How much span must this grid pay, even with free reassignment?

Here is a converse for the binary grid, with **no hypothesis on the
assignment of parameters to blocks**. Every even-even label may choose
its own translate and its own parameter in the allowed interval. Even
the coordinates of the N columns and N rows may be permuted arbitrarily.
The only restriction on the N² test points is a Cartesian product
(x_u,y_v) of two lists with distinct entries. Require every even-even
block of §3 to be exactly its ellipse's trace on that product. We
require no other traces and impose no center-line constraint.

Use the power law and replace λ by |λ| by swapping axes and reversing
levels, which preserves the even-even convention. Let L bound the total
parameter span in base-2 units. Normalize by the semiaxes of a
level-zero label with **smallest** horizontal semiaxis at that level.
Writing z for each label's shifted parameter, we have

    a = 2^((λ+1)z),       b = 2^((λ−1)z) = a^β,       |z|≤L,
    β=(λ−1)/(λ+1) ∈ [−1,1).

All level-zero a are ≥1 and the full row-coordinate span is ≤2:
the normalizing label contains every row at one column.

**Ordered subblocks despite the permutations.** At each level the
even column blocks each occupy a contiguous interval of physical
column ranks: fix one included row of an even row block and intersect
the corresponding ellipse with that horizontal line. The same holds
for all even row blocks using vertical lines. Distinct even blocks
on one axis at that level therefore have disjoint physical spans.
Their order need not be their index order. No assertion about odd
blocks is required.

**Two slivers.** If a vertical chord through an included column
has length at most w≤b/4, then for center (h,k) the column coordinate
satisfies

    |x−h| ≥ a sqrt(1−w²/(4 b²)).

Thus if this holds at every included column, their coordinates lie
in two slivers at the horizontal tips, each of width at most
a w²/(4 b²), by 1−sqrt(1−u)≤u. Also the center ordinate is within
w of every included row, so the horizontal chord through each such
row has length at least a. The rotated statement holds too; the
sliver-width part alone only needs w≤2b. One cannot assume that
all included columns occupy the same sliver.

**A common vertical bound, without monotonicity.** Suppose d≥10.
For λ≥1 define m to be the minimum of 1 and the a's of **all**
labels at levels ≥6. Then every such label has b≥m. The entire row
list lies in at most two intervals of length m² each. For m=1 use
the full span bound, splitting at its midpoint. If m<1, choose
a label attaining m. Its column block spans at most 2m and contains
at least three level-zero even columns. One of them has another on
each physical side. Its level-zero ellipse has axes A≥1 and B=A^β
and contains every row on just that column. At every row the two
other columns bracket its horizontal chord, hence the chord is at
most 2m. Applying the rotated sliver estimate gives two intervals
each of length ≤B(m/A)²≤m². This prevents shrinking some later
parameters arbitrarily to evade the estimate.

For 0≤λ<1 put m=1 instead; the two intervals still exist. We do not
then assert b≥1, only b≥2^(−(1−λ)L).

**Narrow row blocks.** At level i≥6 the 2^(i−1) even row blocks
are disjoint in physical order. In this order form disjoint triples
of successive even blocks. If the two covering intervals have a gap,
at most one triple can use both; discard it. If necessary we can
take the intervals disjoint or touching by splitting their union.
The sum of spans of the remaining triples is at most 2m². Thus
some triple has span

    w_i ≤ 2m²/(floor(2^(i−1)/3)−1) ≤ 16 m²·2^(−i).

Choose its middle block. For **each** even column block use the
label at this chosen row block. Its vertical chord at every included
column is bracketed by excluded neighboring rows, hence has length
≤w_i. Call a level usable if i≥6 and each chosen label has b≥4w_i.
All i≥6 are usable for λ≥1 because b≥m. Put z_i equal to the minimum
shifted parameter among the chosen labels at level i.

**Four-level recurrence.** Take i and i+4≤d usable. A chosen label
at level i+4 with parameter z_{i+4} has its columns in two slivers.
Its column block contains eight even column blocks from level i.
Their physical spans are disjoint, so at most one uses both slivers.
At least three are inside a single sliver. For a middle one of these
three, the chosen level-i label excludes the other two column blocks
at every one of its own included rows. Hence a horizontal chord of
length at least 2^((λ+1)z_i) fits inside that sliver. Consequently

    2^((λ+1)z_i) ≤ 64 m⁴·2^(−2(i+4)) 2^((3−λ)z_{i+4}),
    (3−λ)z_{i+4} ≥ (λ+1)z_i + 2i+2 − 4 log₂ m.                  (6)

Here 64=16²/4 comes from the sliver width. The two levels need
not use the same rows. The containment used in
this step is only on their column sets. All arguments work for open
or closed comparisons: even with ties the excluded neighbors bound
the whole chord.

**Approach from below.** For 0≤λ≤1 the maximum depth plus one in
an interval of length L is

    Θ(1+√L+(1−λ)L)                                               (7)

with absolute constants. Indeed take d≥24. If (1−λ)L≥d/8 then
d≤8(1−λ)L. Otherwise every i≥ceil(d/2) is usable: for λ<1 use
b≥2^(−d/8) and 4w_i≤64·2^(−i). Now (6) gives

    (λ+1)(z_{i+4}−z_i) ≥ 2i+2−2(1−λ)z_{i+4} ≥ 3d/4.

Summing along a progression of step four gives L=Ω(d²). In the
other direction the √L term follows from (1),(3). For the third
term take successive gaps 3/(1−λ) when λ<1, so a grows and b
decreases at least eightfold each time. Center the ellipses at
the block starts and use §2's coordinates with weights 2a_h and
2b_{d−h} instead. Normalized offsets in a block are ≤2/7; outside it
one is ≥12/7. This is the ordinary opposing-axis ladder.

For the dual net **lower** bound use the order in (7) in place
of 1+d in (2), capping it by 1+log t and 1+log R. For a prescribed
sparse palette the same lower bound holds with L replaced by the
number M of occupied unit bins: use §4 for √M and take every
ceil(1+3/(1−λ))-th occupied bin (λ<1) for the opposing-axis term. No
sparse-palette converse in M is meant.

**Approach from above.** For λ≥1 we have (λ+1)z_i ≥ log₂ m for
i≥6. Thus the right side of (6) is at least 2i+2−3 log₂ m.
For λ≥3 this is impossible: the left side is at most −log₂ m.
So no such product drawing exists for d≥10. For 1≤λ<3 it forces
z_j>0 at every j≥10. Iterating (6) from i=10 and comparing to
(4), put r=(λ+1)/(3−λ), k=floor((d−10)/4). Uniformly for d≥24
the minimum span obeys

    L ≥ (c/(3−λ)) sum_{j=1}^k j r^(k−j),
    L ≤ (C/(3−λ)) sum_{j=1}^d j r^(d−j)

for absolute positive c,C. At λ=1 the price is **Θ(d²)**;
for each fixed 1<λ<3 it is exp(Θ_λ(d)). This is a matching order
for the *depth* versus span (for fixed 1<λ<3, depth plus one
is Θ_λ(1+log(1+L))), not a matching exponential base.

These converse bounds apply only to realization of the indicated
binary grid on a product. In particular they are **not** upper
bounds on net costs. This distinction matters at λ=1, where the
other orientation in 36x already gives a full logarithm for P.

## 6. Replay and scope

Run `python3 -B check.py | diff -u CHECK.txt -` here. The finite
checks evaluate the full ellipse inequalities on product grids,
including odd blocks, strict row perturbations and exterior tests.
They also run size and sliver controls for the recurrence. These
are arithmetic controls, not a formal proof or a search for optimal
nets. [The earlier preprint](https://arxiv.org/abs/2612.15139) and
the cited binary argument are background; the fixed power transition
does not follow simply by prescribing the ratios in a construction
that can freely change the areas.
