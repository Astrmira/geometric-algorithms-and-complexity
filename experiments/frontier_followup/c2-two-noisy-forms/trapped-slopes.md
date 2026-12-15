# Equal radii: a strict power gain by trapping slopes at repeated wins

Use [clipped wins](clipped-wins.md) for **one common radius** r∈[1,2],
in either selection direction. Thus 0<A,D≤1 bound the two diameters,
every point has physical distance ≥η from every sphere (0<η≤1/64),
and we must hit all traces of depth ≥N/R, R≥2. Set

    H=1+AD/η,     J=1+(AD)²/η,      T=√H J^(1/4),     Z=J^(1/512).

**Candidate theorem.** For the minimum number selected,

    τ ≤ C R log(2 + T/(ZR)).                                           (1)

Thus even if T/R grows like J^(1/512), the worst cost is still
Θ(min{H,R}) by the known H bound and singleton lower. We prove a
power gain, not an optimal exponent or a matching superlinear lower.
For example H≍J≍R^(4/3) (log R)² now gives linear cost instead
of the O(R log log R) estimate from T alone.

The core observation is that a label i in the **middle** of a thin
trace cannot keep reappearing freely. Between two occurrences, other
hits on both sides in slope space must almost tie i, unless i itself
has a large margin. On a transverse cut these almost ties force a
detectable slope increase for the sum of the top k affine scores,
for some bounded k. We count repeated labels only, not all the
labels of a patch on every fine square.

## 1. Three scales and two reductions

By symmetry select points with diameter budget D. We may assume J
large enough, as bounded Z follows from [clipped wins](clipped-wins.md).
Write

    L=J^(−1/4)=Z^(−128),  d=Z L,  l=L/Z,  w=L/Z^64,
    g=η/(AD)≍1/H,   h₀=w d.

In particular d²=o(w), d/l=Z² and H≥J. Use the small fixed patches,
coordinates and band t≤|I|<2t on n labels from that note; q=n/t.
Write u_i=v_i/D for horizontal label locations and x for the horizontal
query coordinate divided by A. We prove a band cost
O(q log(2+T/(Zq))). Constants below are fixed and independent of J.
When t is bounded by a sufficiently large fixed constant take all labels.

If some l-disk in u contains ≥t/4096 hits, clip to one grid square
of side l containing ≥c t hits. Use query squares of side d.
Exactly as in [clipped wins §§1–3](clipped-wins.md), the number of
nonempty restricted clips with restricted **full** depth ≤s on
m labels is O_s(m+√H/d): the win incidence bound uses d, and
J l² d²=1 makes the local halfspace approximation valid after a
constant subdivision of the query square. No pulling is needed.
The packing and repair proof there gives the desired cost since
√H/d=T/Z.

For all remaining traces, take a maximal family with pairwise intersections ≤b
where b=⌊t/2^18⌋. It suffices to show its size is O(q+T/Z).
Each member has <2t hits, and an assigned trace meets it in >b
or is itself a member. The usual sampling and local VC repair at
constant relative threshold thus costs O(q log(2+T/(Zq))).

At the query of a member saturate the b highest hits with weights
1/(2b), completing to mass one with any other b hits with the same
weights, allowing mixtures. Normalize scores by AD, subtract a
common cap term and convexify by adding a common fixed quadratic
in x. As in [clipped wins §4](clipped-wins.md) the first and second
derivatives are bounded, and each such average G beats every average
from another member at its own query by ≥g. The convexity inequality
thus separates marks x+∇G by ≥2√g between different members.
The marks are bounded. Within a member the variable part of the mark
is half a convex combination of b-subset means of the optional hit
gradients. For a fixed query the map u↦gradient is uniformly
bi-Lipschitz with bounded second derivatives, since the mixed Hessian
of the cap on the patch is uniformly definite after normalization.

If there is no d-disk as above, some two marks of this member
are separated by Ω(d): otherwise in each coordinate the b-th
smallest and b-th largest optional gradients would be within a sufficiently small
fixed multiple of d, comparing
bottom and top b-subsets. Trimming ≤4b leaves a d-cluster, impossible.
Packing along the segments of length Ω(d) gives O(1/(√g d)) such
members, as desired.

## 2. Selecting the middle of a thin trace

Each remaining member has a core of all hits in some d-disk (≥t/16),
but every l-disk contains <t/4096 hits. Restrict optional choices
to this core. Again its mark set has diameter Ω(l). If it contains
a triangle of area ≥l w, charge it by area: their number is
O(1/(l w))=O(T/Z), since √H≥Z^256. Otherwise take a diameter
segment of the compact mark set. The set is in a strip of width
O(w) about this segment by the area bound. Project on its normal.
Comparing extreme b-subsets and deleting ≤2b optional hits, the
remaining core gradients lie in a strip of width O(w). On the d-disk
their map from u is an invertible affine map up to O(d²)=o(w),
with bounded inverse linear part. Thus ≥t/32 original hits lie
in a strip of width O(w) in u inside the core.

Order these hits along the strip. Take as clip the middle quarter
of this order, and as its two **arms** the first and last eighths.
Rounding endpoints is harmless for large t. Every clipped i is
separated along the strip by ≥c l from every arm label: any interval
of length l within the strip and core fits in an l-disk, containing
<t/4096 hits. The clip and both arms have size ≥c₀ t with c₀=1/512.
For clarity order all original core hits in this strip, including
any discarded or mandatory hits there. Ties use a fixed label order.
The clips have bounded VC dimension: intersect the full trace with
a disk, a strip and a projection interval with ties settled by index
(equivalently perturb by an arbitrarily small multiple of the index
for each finite order). The shatter function is polynomial.

## 3. Sampled incidences and repeated cells

Use a Bernoulli sample S with probability C₀/t for a large fixed
constant C₀ (assume t>2C₀). In expectation a constant fraction of
the thin family has all of these properties:

* a nonempty restricted clip;
* at most s=8C₀ full hits survive;
* the restricted clip is distinct among the thin family.

Indeed the clips have pairwise symmetric differences ≥c₀ t. The
unit-distance argument in [paired projections §1](paired-projections.md)
on a uniform sample of size ⌊C₀q/2⌋ gives expected loss of distinct
restrictions O(1/C₀) times the family size, with constants depending
on c₀ and the VC bound. Use monotonicity in the size with the binomial
tail and the fact that a collision of k members loses k−1 restrictions.
The first two failures cost fractions ≤exp(−c₀C₀) and 1/4 in
expectation.

Retain such members. Group by a coarse d-grid square of the core
center in u and a coarse d-grid square of the query x. There are
O(d^(−2)) occupied pairs. Between different members choose a core
hit in each outside the other, possible by sparsity. Their opposite
score advantages give

    (u−u')ᵀ M (x−x') > 0,        ‖r M−Id‖≤1/4,

by the mixed difference of the cap, as in
[primal segments §2](primal-segments.md). Thus u+x controls both
distances. Replacing u by its core center moves it by ≤d.
Only constantly many grid pairs can have their representative sums
in the same d-square.

Charge **all** surviving clipped labels i of each retained member.
The number of distinct incidences of i with coarse pairs is
O_s(|S|+√H/d), by the full-depth half-sampling win argument of
[clipped wins §2](clipped-wins.md): the u-square is within O(d)
of u_i and the x-square is the actual query square.

Within a coarse pair use the whole neighborhood of labels within
4d of the u-square. Grid x finely at side c₁ l for a small absolute
c₁. By (5) of [clipped wins](clipped-wins.md) all true tests on the
neighborhood per fine square are ordinary 3D halfspaces since
J d² l²=1. Thus retained members per fine square cost O_s(1) times
the number of distinct clipped labels appearing there: on the union
of those labels every retained full restriction is shallow and
each of its subsets has at most 2^s possibilities. The clips are
distinct. For each i if the witnessing queries have diameter <c₁ l
they use O(1) fine squares. Otherwise fix two of its witnesses at
distance ≥c₁ l; bound the total number of these repeated labels
per coarse pair and multiply by O(Z⁴), the total fine squares per pair.

## 4. Projecting a repeated label onto a cut

Work in one coarse pair and split its u-neighborhood into O(Z⁴)
bins of side c₃ l, choosing c₃ sufficiently small. Count repeated
i in one bin. Use (5) of [clipped wins](clipped-wins.md) with v₀
in that bin, p_* from the coarse query square, and query variable
y=(p−p_*)/A. This changes query distances by bounded factors.
The affine scores a_j(y), normalized by AD and dropping common
terms, have gradients

    b_j = V₁(v_j−v₀)/D = u_j−u₀ + O(d²),       u₀=v₀/D.

This follows by differentiating F=p·u+O(‖u‖²) there. Their errors
against the true scores with the same common subtraction are

    ≤ C d⁴ on the whole neighborhood,        ≤ g/8 in this bin.

Indeed before normalization the error is O((AD)² d⁴) or
O((AD)² c₃² l² d²); use J l² d²=1.

For i let y₁,y₂ be its two witnesses, distance ≥c₄ l, and cut
their segment in its middle half by a coordinate grid line, at
p'=(1−θ)y₁+θ y₂, 1/4≤θ≤3/4. Use the coordinate having larger
change and spacing c₄ l/8, so O(Z²) cuts suffice for the bin.
Let e be a unit vector parallel to this cut. Write h₁,h₂ for
the positive true depths of i above the respective thresholds in
units of AD and h=h₁+h₂. At p' the affine score a_i exceeds a_j for
every label in the bin missing from both traces by at least

    c (g+h).                                                         (2)

This follows by interpolation of the true endpoint advantages,
using the g/8 errors. For every label in the neighborhood missing
from both, it is at worst C d⁴ **below** a_j.

The first witness has an arm on either side of i. Pick a label j
in the first arm **outside the second trace**, and k in the other
arm also outside the second. These exist as b<c₀t/2. For either
a=j,k we have

    (b_a−b_i)·(y₂−y₁) ≤ h+C d⁴.

Indeed at y₁ it is a hit and at y₂ a miss. The two gradient
differences are opposite multiples of the strip direction,
of magnitudes between c l and C d, up to O(w+d²). Thus for the
unit chord direction f,

    |strip_direction · f| ≤ C (h + d⁴ + w d)/(l ‖y₂−y₁‖).

If h≤h₀, this is o(1) since h₀/l²=Z^(−61).
Consequently |(b_j−b_i)·e|≥c l. The same estimates bound the
absolute change of a_j−a_i along the chord by C Z² h₀
(use d/l=Z²). Since the endpoint differences are ≥−h−C d⁴
at the first and ≤h+C d⁴ at the second, it follows that

    |a_j(p')−a_i(p')| ≤ C Z² h₀.                                     (3)

Here d⁴=o(h₀). For h>h₀ we will use (2) alone.

## 5. Summing the slope changes

Fix one cut, parametrized by its varying coordinate. The cut interval
has length O(d), and every affine derivative there is O(d).
All counts in this section are per bin and cut. First observe:
in any subinterval of length a, the number of the repeated i whose
comparisons (2) have gap ≥G is

    O_s(1+√(a d/G)).                                                 (4)

In fact direct edges from each i to the other counted labels appearing
in either of its restricted full traces; outdegree is ≤2s. Color the
underlying graph with ≤4s+1 colors by degeneracy. In a color distinct
labels have opposite advantages ≥G at their two cut locations, so
ordered locations have increasing derivatives. Consecutive location
and derivative increments have product ≥2G. Sum square roots and
apply Cauchy–Schwarz. Thus labels with h>h₀ cost O_s(1+d/√h₀)
on the whole cut.

For h≤h₀ we need a sampled j in (3). Use an **independent** Bernoulli
sample S' of all labels at rate C₀/t after fixing S and these witness
choices. For each repeated label there is probability bounded below
that its first arm outside its second trace contributes to S', and
that ≤16C₀ labels of the two full traces enter S'. This follows
from the arm size ≥c₀t−b, Markov on the two traces, and large C₀.
Count the successful i on the same cut and take expectations
conditional on S. These counts will therefore bound all such i up
to constants, without ever assuming that a particular original
sample preserved arms.

Use the common collection (S∪S') in the **whole neighborhood**.
At p', at most 2s+16C₀ of these affine scores exceed a_i(p')+C d⁴
by §4. Let B be precisely the labels above this cutoff.
There is some bounded positive integer k such that two k-subsets
have sums at p' within E=C₅ Z² h₀ of the maximum k-sum and
derivatives differing by ≥c l. Indeed if j∉B use B with either
i or j appended, and if j∈B use B or B with j replaced by i.
In either case use (3). All successful labels use the same list
of affine functions.

For each k the largest k-sum is convex piecewise linear with slope
range O_s(d) on the **whole line**, even beyond the patch.
Since both affine sums support it from below to within E at p', its
slope increases by ≥c l/2 across [p'−a,p'+a] for a=4E/(c l):
use the larger slope to the right and smaller to the left, then
compare secants. Thus O_s(1+d/l) intervals of length 4a cover
all these locations, by a maximal disjoint packing for each k.
By (4) at G=c g this bounds the successful count, hence the
conditional expectation gives the total bound per cut

    O_s(1+d/√h₀ + (1+d/l)(1+√(H d Z² h₀/l))).

Here the locations and the affine chart of the bin are fixed
before drawing S'; only the covering intervals depend on S'.

## 6. Accounting

Since d/√h₀=Z^(65/2) and d Z² h₀/l=L² Z^(−59), the last
bound is O_s(Z^33 + √H L Z^(−27)). There are O(d^(−2))
coarse pairs, O(Z⁴) bins and O(Z²) cuts per pair and bin.
Pay also O(Z⁴) fine squares for each repeated label. The extra
cost is at most

    O_s(L^(−2) Z^8 (Z^33 + √H L Z^(−27))) = O_s(T/Z),

since √H L≥Z^128. Together with the coarse count and
E|S|=C₀q this proves the required thin family bound. Section 1
now gives the band cost; geometric summation over doubling t
and the constant patch unions prove (1).

## Checks

Run `python3 -B trapped_slopes.py | diff -u TRAPPED-SLOPES-CHECK.txt -`.
These are finite controls on arm trapping, near-optimal k-sums and
the exponents, not a formal proof.
