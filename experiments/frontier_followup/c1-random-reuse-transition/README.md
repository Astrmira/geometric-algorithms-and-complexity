# Sharp transition for independent reuse, including the full interval menu

In the [reuse model](../c1-random-reuse-matching/README.md), let d tend
to infinity, K≥d^4 and B≥d² integers, N=BK. Use d independent uniform
orders of the **same** N labels. Consider two transversal numbers:

* A hits every aligned K-block in every order (B per order).
* F hits every union of ≥dK distinct labels formed by choosing at most
  one contiguous interval per order, all combinations allowed.

Put R=d/ln K. With probability tending to one, **both** numbers are
Θ(B(1+ln⁺ R)), with absolute constants. More sharply:

1. If R→∞, A,F=(1+o(1)) B ln R, each with leading constant one.
2. If R→0, A,F=(1+o(1))B each.

Thus ln K of order d, not d ln d, suffices and is necessary in order
for bounded cost per B. The full-menu gain at r=dK, normalized by
N/r, is Θ(d(1+ln⁺(d/ln K))). For example ln K=d/ln d up to rounding
gives gain asymptotic to d ln ln d. This resolves the independent
model in this regime, **not** the dependent geometric switch problem.
The F upper bound extends to any restrictions on the interval choices
including fixed line breaks. Its lower bound assumes the full menu.

## Uniform intersection, with no upper bound on B

Fix one disjoint block system per order with ≤2B blocks of lengths
≥K/3, fixed in position before drawing orders. For j=1,...,J=ceil(log₂ d),
set p=2^−j and
    l_j=max(1,floor(ln K / (2 ln(3/p)))).
Except with probability o(1), for any ≤l_j distinct orders, choosing
≥p B blocks in each leaves a common label in their respective unions.
The property holds simultaneously for ≤d prespecified such systems
(indexed by offsets; independence is only needed between orders).

Indeed the chosen unions are independent uniform subsets with fractions
≥p/3. For fractions f_i the empty-intersection probability is at most
(1−Π f_i)^N. To see it, induct on the number of subsets: if M is the
size of the preceding intersection, then for 0≤z≤1 the conditional
expectation of z to the new size is ≤(1−f+fz)^M. It is the mean product
in a sample without replacement of M entries from a list of ones and
z's, at most the corresponding with-replacement product (averaging two
unequal entries preserves their sum and increases their product, hence
does not decrease the elementary symmetric sum; iterated max/min
averaging converges to the constant list by variance decrease).
Iterate and take z=0. When l_j=1 the property is automatic; otherwise
each failure costs ≤exp(−B√K), against at most dJ·2^((2B+1)d)
choices, negligible even for arbitrarily large B.

## Buying the residue

For a single system, suppose each order has at most B unhit blocks.
At phase j reduce each order's count a_i to ≤floor(p B). Group
orders with positive excess e_i=(a_i−floor(pB))_+ in decreasing e_i
order into groups of l_j, the last possibly smaller. For each group
buy at most its largest excess in labels: at each step intersect the
remaining above-target orders' unhit block unions. One purchase
removes one block in every such order; incidental hits only help.
Group maxima sum to ≤max e_i + Σ e_i / l_j by charging every but the
first maximum to its preceding group. Finally buy remaining blocks
one by one. Starting with all B aligned blocks gives
    A ≤ B + O(B d/ln K) + dB·2^−J,
using 1/l_j ≤ C(j+1)/ln K and telescoping the integer target drops.
For R→0 take J'=ceil(2 log₂ d) instead, valid by the same union bound,
so the last term is o(B). This proves the near-perfect assertion.

For a system with ≤2B blocks per order one can start with one extra
phase reducing to B using l_1. This gives O(B(1+R)) per system.
A constant number of systems suffices to hit all K-intervals:
take starts on a grid of step h=floor(K/2), beginning at position 1,
with length W=K−h, omitting overrun, coloring successive starts
cyclically by ceil(W/h) colors. Within each color blocks are disjoint;
any K-interval contains a grid block. A dK-heavy union contains a
K-interval by counting with repetitions, proving the bounded-R case.

## Near-perfect F for R→0

Rather than a fine covering grid, target narrow windows around regularly
spaced purchases. Put ε=exp(−1/√R), w=floor(εK), L=K−w.
In each order use disjoint w-blocks starting at 1,1+L,...,
with no overrun. Every K-interval contains one whole such block,
and their count M is between B and (1+o(1))B. Now apply the same
intersection and residue argument with B in the targets replaced by M,
3/p replaced by 2/(εp), J' phases. Indeed each union has fraction
at least p ε/2, since w≥εK/2 for all large d, and the failure bound
is still exp(−B√K) per choice when the group size exceeds one.
The ceiling on the inverse group size is now
C(j+1+1/√R)/ln K. Thus the cost to hit every target window is at most
    M + O(M R(1+1/√R)) + dM 2^−J' = (1+o(1))B.
This proves the second assertion for the full interval menu.

## Sharp upper constant for large R

Take T=ln R sufficiently large, δ=1/√T, h=floor(δK), W=K−h,
and the same grid, now with ≤3√T colors. Use an initial uniform
sample of m=ceil(B(T+5√T)) labels. Each block has miss probability
≤exp(−mW/N)≤exp(−T−3√T). In **each** order and color, with joint
probability 1−o(1), at most Bq blocks remain where q=exp(−T−2√T).
Indeed t=ceil(Bq) specified disjoint blocks are jointly missed with
probability ≤exp(−tmW/N); union over choices costs ≤(2e B/t)^t.
Here Bq≥d^(1−o(1)), so the tail is negligible across colors and
orders. These estimates hold conditional on any realized orders.
The same argument covers A with one color and W=K.

Start the residue phases at j=floor(log₂(1/q))+1. If this exceeds J
buy directly. Otherwise each order starts below the preceding target,
and the same phase bounds give extra cost per color
    O(B q (1+R(1+ln(1/q))) + d B min(q,2^−J)).
The first term follows by summing the geometric tail weighted by
j+1; the last is at most B. Summed over colors this is O(B√T),
so both costs are ≤B(T+O(√T)). All bounds are uniform for sufficiently
large T, not only along diverging sequences.

## Lower bounds and the union-size issue

Deterministically A≥B. If a proposed set has m<(N−dK−K)/(K+1),
then in each successive order, after excluding the <dK already
collected labels, one can find K new labels in a single gap of
the m selected labels: the remaining N−m−dK or more unselected fresh
labels are distributed over ≤m+1 gaps. Take a prefix of this gap
ending at the Kth fresh label. This proves F≥(1−o(1))B.

For large T take m=floor(B(T−6√T)), δ=1/√T and
U=ceil((1+δ)K). In each order use floor(N/U)≥B/2 disjoint U-blocks.
For a fixed proposed m-set the probability it covers all those blocks
in one order is at most
    2 exp(−(B/2) exp(−T+3√T)).
Indeed its occupied positions are uniform. First use independent
Bernoulli positions of probability s=(m+2√m)/N. Their number is ≥m
with probability ≥1/2 by Chebyshev, so monotonicity pays at most two.
Each block is empty with probability (1−s)^U≥exp(−Us/(1−s))
≥exp(−T+3√T), since T≤ln d, K≥d^4 and B≥d².
This also holds for the aligned K-block case.

Union over proposed sets and choices of ceil(δd/4) covered orders.
The log cost is ≤O(BT ln K)+d ln 2 whereas the negative exponent
has order at least δd B exp(−T+3√T)=δ B ln K exp(3√T).
Hence for sufficiently large T no proposal covers so many orders,
with probability 1−o(1). This proves the A lower bound.

For F we must not count duplicates. Uniformly over choices of at most
one prescribed U-block per order, fewer than δdK/4 labels are repeated
occurrences with probability 1−o(1). Expose the chosen blocks in order;
each draw has conditional chance ≤dU/(N−U)≤4d/B of matching an earlier
order. A union bound for t=ceil(δdK/4) repeated positions costs
    (B+1)^d · (e dU/t · 4d/B)^t = o(1),
since B≥d², δ≥1/√ln d, K≥d^4. Thus taking an unhit block in every
available order gives ≥(1−δ/4)d U−δdK/4≥dK distinct labels,
a missed heavy union. If fewer than ceil(δd/4) orders are covered,
the displayed count applies without rounding loss. This proves both
lower bounds. Bounded T uses the deterministic lower bounds and
constant-system upper bound above.

Run python3 -B check.py for exact reduced controls. The asymptotic
probability estimates are analytic, not Monte Carlo claims.
