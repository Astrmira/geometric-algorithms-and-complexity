# Reversing gaps: hereditary stretched thresholds with arbitrary odd strides in range

Fix 0<α<1, 0<δ≤1 and 0<η<1. There exist one bounded injective
sequence of rational sites in R³ and one countable family of open
unit balls with rational centers all containing B(0,1−η), such that
for all large N the following holds. Put L=log₂ N. Take **any**
nonnegative start, positive odd stride h, and N terms at that stride.
Keep **any** M≥δN terms, with no restriction on the erasures. For
all positive integer k with

    h k ≤ 2^(L^α / 4),

the minimum number τ of survivors hitting every library ball with
at least k survivors obeys

    τ ≥ c_δ N min{1, L^(1−α)/k}.                           (1)

Thus both h and k can range simultaneously through 2^(L^α / 8).
No smoothness of h is needed. The lower bound also applies to the
family of all balls. The library and sequence are independent of
N,h,k, start and erasures. No iid, efficient bit complexity, optimal
leading constant or full single-log C1 claim is made.

The [older stretched odometer](../c1-odometer-stretched/README.md)
has a better amplitude for α<1/2 on consecutive unerased blocks,
but its stretched proof loses a factor L^(2α−1) for α>1/2 and
stops below 2/3. The [stride construction](../c1-odometer-step/README.md)
reaches much larger thresholds in its separate far bank, with a
double-log normalized gain. The [parent spectrum](../c1-parent-spectrum/README.md)
gets an extra log L in designated polynomial-band windows by assigning
different parents to different scales. Here each contributing table
works over the whole indicated range. The new ingredient is a
deterministic estimate for **every restriction** of one product,
not a change to the geometric lifting.

## 1. A hereditary inequality

Take any number of disjoint copies of [H]^d, symbols 0,...,H−1,
total size n. A path chooses one copy, a starting word and a final
word. Update the digits in order, once each. On the current digit
line the move x to y reports the interval (x,y], empty if y≤x.
Reports are distinct: their step is the highest digit differing
from the starting word. Only reports on the surviving subset count.
Write M for the number surviving over all copies. Then

    τ_k ≥ (M − (1+4(k−1)/d) n/H) / (2+4(k−1)/d).            (2)

Proof. Mark any s<M survivors as proposed hits. Start a path at every
unmarked survivor. At each digit the marked points split each line
into gaps; reverse the ordered list of unmarked survivors within
each gap, using this permutation to decide where paths go next.
Deleted slots do not obstruct moves, and no move reports a mark.
The paths again occupy all M−s unmarked survivors exactly once,
so the operation iterates. At each step a gap containing l unmarked
survivors gives exactly floor(l²/4) surviving reports summed over
paths: the forward moves collect the positive differences of
opposite ranks. Different paths may share reports.

There are at most s+n/H gaps per step. By Cauchy and
4 floor(l²/4)≥l²−l the average total over paths is at least

    d/4 · ((M−s)/(s+n/H) − 1).

For a hitting set this is ≤k−1. Rearranging gives (2), also
trivial at s=M. The estimate does not charge one net point per
erasure. In particular it applies to very sparse surviving sets.

On the undeleted product the order Θ(n min{1,d/k}) for
1≤k≤dH/16, H≥4, is exact **for these paths**. For the upper
bound select a smallest residue class of the digit sum modulo
ceil(k/d) over the copies. Every k-heavy path has an interval of
at least ceil(k/d) labels and so meets this class. This upper
argument is not asserted for arbitrary restrictions or all balls.

## 2. Explicit calendar and placement

Take a power of two R≥64/δ, ε=δ/32. The index, starting at zero,
specifies the root by its residue j modulo R. In that tree put
A=R+j, D_i=A·2^i, i≥0. Read the low bits of the quotient in
successive blocks of D_i bits; each block specifies the integer
slot at a parent. The number of previous bits is p_i=D_i−A.
For each large D=D_i put

    b=ceil(D^α), H=2^b, d=floor(εD/(4b)), m=H^d.

Thus d≥1 eventually and m divides 2^D. Make each consecutive
m slots a separate [H]^d table, one child per label, in any fixed
order. Small generations may be placeholders.

These paths are actual unit-ball traces by
[Note 108 §§1,5–6](../../../notes/108_interval_switches.md),
with one table plane, identity switches only, and an additional
lowest digit naming a copy, left unchanged. To recall the formula,
for radices m_i including this extra digit set B₁=1,
B_{i+1}=16·3^(m_i−1)B_i, G(w)=1+Σ 3^(w_i)B_i,
T(w)=Σ C^(−3·3^(w_i)B_i), V(y)=(1−y²,2y)/(1+y²).
The site is (C^(−4G(w)),V(T(w))). For input a, output t, put
u=C^(−4G(a))/16; the center is

    (2u, 2u² V(T(t))) / (1+u²).

The cited strict signs hold for integers C≥256. Taking C large
makes sites close to (0,1,0) and centers close to zero. Each site
also has a private tangent center on the first axis at its axial
coordinate; the other axial coordinates are distinct. Use the
[compact odometer §2](../c1-compact-odometer/README.md) gluing:
at each parent apply a rational orthogonal alignment to its private
unit normal, translate the zero child onto the parent, and shrink
the patch by increasing C before fixing disjoint neighborhoods.
By finite strict margins the new tests avoid all other parents
and all earlier signs persist on every descendant; keep centers'
increments summable within η and diameters tending to zero. Roots
and placeholders use the same finite private tangencies. This gives
the claimed common core and rational eventual-zero addresses;
distinct indices eventually separate. In particular each copy's
paths see only descendants of that copy.

## 3. Erasures cannot remove the whole useful calendar

In each root take the unique generation with p≤L<p+D, so
D≤L+A<2D. Keep roots satisfying L−p≥εL. The others have
(1−ε)L<D≤L+2R. For L large this means D in
((1−ε)L,(1+ε)L]. At scale 2^i such a D has D=A·2^i,
R≤A<2R, so 2^i>(1−ε)L/(2R). The distinct possible D are
all multiples of the smallest participating 2^i, and each D
identifies its root uniquely. Hence fewer than
1+4εR/(1−ε)≤δR/4 roots are discarded. Odd stride visits each
root at most N/R+1 times. Thus for large N there are at least
δN/2 survivors in kept roots, no matter how the deletion was chosen.

Within a kept root each parent is a residue modulo R·2^p, so
receives v=floor(N/(R·2^p)) visits or its ceiling. Successive
child slots advance by h modulo 2^D. There is no repetition as h
is odd and v≤2^D. Also v≥2^(εL)/R−1 whereas m≤2^(εD/4)=o(v).
Unroll the arithmetic progression on the integer line: the number
of m-slot groups it touches is at most vh/m+2, even if several
wraps occur. This uses m dividing 2^D. Hence over all kept parents
the **total ambient size** of touched copies is at most 2Nh.
Keep these copies in (2) and regard every unvisited slot and every
erased visit as absent. Each survivor represents a distinct label
in its own copy. Survivors in discarded roots cannot hit those tests.

The kept roots may have different d,H. In the reversal proof run
only the first d_* = min d steps and then leave all digits fixed.
At every such step the number of lines is ≤2Nh/H_* where
H_* = min H. Thus use (2) with d_* and this line bound. Uniformly
D>L/2 and D≤L+2R, so d_*=Ω_δ(L^(1−α)) and H_*≥2^(L^α/2).
The subtracted term is O(Nhk/H_*)=o(N) throughout the joint range.
The surviving count ≥δN/2 proves (1).

Run python3 -B check.py for exhaustive subset, path, checksum,
rational-sign and calendar controls; asymptotic claims use the proof.
