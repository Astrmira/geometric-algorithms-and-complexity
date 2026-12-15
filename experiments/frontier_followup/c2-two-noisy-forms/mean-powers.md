# From constant pointwise cost to sharp powers under mean residuals

Use the [rank staircase](rank-staircase.md) model: N labelled sites on
the unit S³, affine signs with spatial norm at most one and absolute
margin at least γ on every label, 0<γ≤1. Write τ for the minimum strong
net size using original labels at threshold N/R, R≥2. Let δ_i be the
maximum absolute residual at site i of m orthonormal quadratic
restrictions (allowed to vary), M_q=(Σ_i δ_i^q/N)^(1/q), q>0.

The powers in this note start at the **constant-cost**, not linear-cost,
pointwise thresholds. Put

| m | a (pointwise constant-cost power) | corresponding singular value |
|---|---|---|
| 10 | 2 | s₅ |
| 11 | 2 | s₄ |
| 12 | 1 | s₃ |
| 13 | 1 | s₂ |

**Theorem.** For every fixed q>0, K>0 and p≥a, under M_q≤Kγ^p
the worst order as a function of R, taking the supremum over all
tables and margins, is exactly

    Θ( R^(3/(3+2pq)) ).                                               (1)

The same law at q=2 holds under s_(15−m)≤Kγ^p, using singular values
of the fourteen-column evaluation matrix divided by √N as in
[mean-staircase](mean-staircase.md). In particular at p=a the orders
are Θ(R^(3/11)) for s₅,s₄ and Θ(R^(3/7)) for s₃,s₂. Under pointwise
residual ≤Kγ^a the corresponding orders were all Θ(1).
There is no logarithmic factor in (1). The lower bounds use actual
bounded open balls. They only need a dilute cloud of singleton traces;
this is not an unrestricted C2 construction.

Two ingredients matter for the upper bound. One must approximate the
support of **centroids of k labels**, not merely the support of the
individual sites. Also a width-ρ neighborhood of a line on the sphere
has the relevant support complexity O((ρ/γ)^(3/2)) even though its
longitudinal extent can be of order √ρ rather than ρ. Uniform scaling
by the diameter would give the wrong answer.

## 1. Approximating top-k support gives a net with a shifted logarithm

In a group of n labels use absolute threshold b>0. Write k=⌈b⌉ and
skip if k>n. Give each relevant test the orientation u·x+c>0 for hits.
Take the mean of its top k labels in direction u with arbitrary tie
breaking. This attains support on the convex hull of all k-subset
means, the classical [k-set polytope up to scale](https://link.springer.com/article/10.1007/s00493-023-00062-3).
Suppose one can choose H k-subsets whose means approximate this
support **from below** to additive error at most γ/2 in each required
direction. Every relevant test then contains at least 3k/4 labels of
one of the H sets. Indeed pair each missing hit of the top k with a
replacement, first matching the replacements outside the trace:
each outside replacement loses at least 2γ and the rest lose
nonnegative amounts. A high average score without the top-k comparison
would not have this implication.

For r=n/b≥1 the resulting net costs at most

    C min{H, r log(2+H/r)}.                                          (2)

Take a constant-size relative 1/2 halfspace net on each selected
k-subset for the first alternative. For the second take
⌈A r log(2+H/r)⌉ independent uniform labels. On any given k-subset
the expected local sample size is at least A log(2+H/r). Conditional
on size, the local draws are uniform independent there. A binomial
tail and the [Haussler–Welzl random net bound](https://doi.org/10.1007/BF02187876)
at fixed relative threshold 1/2 give failure probability at most
C exp(−c A log(2+H/r)), including multiplicities. Repair each failed
subset by a constant-size local net. The expected additional cost is
O(r) for A large. Retain original labels, ignoring duplicate draws.
For nonempty tests with constant score one label suffices.

Here and below an upper bound on H may replace H in (2). In particular
for unrestricted labels in a bounded ball of ℝ⁴, §2 below gives
H=O(γ^(−3/2)). Thus the ordinary VC upper bound can also be intersected
with

    O(min{γ^(−3/2), R log(2+γ^(−3/2)/R)}).                          (3)

The normalization of γ is important. This is an upper bound with no
matching logarithmic lower bound asserted for arbitrary R,γ.

## 2. A support packing with one thin coordinate

We give the required elementary parallel-body argument. Let a finite
cloud of candidate means P in ℝ⁴ have bounded coordinates and fourth
coordinate bounded by B d, 0<d≤1. Suppose the directions of interest
have bounded norm and fourth coefficient bounded by B. For 0<η≤1,
assume after *multiplying the fourth coefficient by √d* (and keeping
the other coefficients unchanged), each direction still has norm
bounded below by a positive constant. Then at most

    C η^(−3/2) (√d + √η)                                             (4)

members of P suffice for additive support error η. Constants depend on
the fixed coefficient and coordinate bounds. When d=1 the lower norm
assumption is unnecessary: normalize nonzero directions first.

Indeed divide fourth coordinates by √d and multiply the corresponding
coefficients by √d. Normalize the new directions to unit vectors v;
their fourth component is O(√d). For a support point z∈P in these
coordinates mark z+v. For two marks the squared distance is

    ‖z−z'‖²+‖v−v'‖²+2 [v·(z−z') + v'·(z'−z)].

Both bracketed summands are nonnegative. A cover of the marks by
distance c₀√η with centers among the marks therefore supplies the
claimed additive support approximation after undoing normalization,
for sufficiently small c₀. To count centers, split unit normals into
eight classes by a largest absolute component and its sign. In a class
projection dropping that component is bi-Lipschitz on the marks:
each supporting inequality v·((z'+v')−(z+v))≤0 bounds one side
of the omitted difference by a constant times the projected distance,
and the other normal bounds the opposite side. If the fourth component
is dropped, d is bounded below and a bounded three-box suffices.
Otherwise the projected marks lie in a bounded three-box with one
side O(√d). Packing the projections gives (4). This proof works for
a finite list of directions; one test per trace is enough.

## 3. Elongated near-line clouds on S³

**Lemma.** If the n labels lie within distance ρ of a single affine
line in ℝ⁴, γ≤ρ≤1, then for every k≤n one can take

    H ≤ C (ρ/γ)^(3/2)                                                 (5)

in §1, allowing a split into at most two disjoint groups with their
own k if necessary. Equivalently the net bound (2) holds on the
original group with this H: divide b by two on the groups and use
that x log(2+H/x) is increasing. The same convention works for
boundedly many lines by assigning each label to just one.

When ρ is bounded below use §2 directly on the original means.
Otherwise rotate to write the line as (t,0,0,D), D≥0, and the sites
as (t,y,h), y∈ℝ², |y|≤ρ, |h−D|≤ρ. Split into the two signs of t.
Since |t²−(1−D²)|≤Cρ, the span of t on a group is O(√ρ).
If D≤1/2 it is O(ρ), so §2 after uniform scaling by ρ suffices.
Otherwise h is positive and

    h = g(t)+O(ρ²),     g(t)=√(1−t²),

on an interval where g has bounded first and second derivatives.
Choose t₀ in the span and replace h by

    e = h−g(t₀)−g'(t₀)(t−t₀).

We have |e|≤Cρ, and the derivative of the corresponding function
of t without the O(ρ²) error is O(√ρ). Test directions now have
the form (λ,v,c) on (t,y,e), with all coefficients bounded. Denote
the coordinates of a candidate k-subset mean by T,Y,E. Put
η=γ/ρ≤1. We approximate support to error γ/2.

**Moderate slopes.** For |λ|≤√ρ, use the coordinates
((T−t₀)/√ρ,Y/ρ,E/ρ) and divide the scores by ρ. The directions
are bounded, so (4) with d=1 costs O(η^(−3/2)).

**Larger slopes.** Reflect t if needed, and consider
Λ≤λ/√ρ<2Λ for dyadic Λ≥1. Write (T_*,Y_*,E_*) for the mean of
the k largest t values. A crucial transport estimate for *all*
candidate means is

    |E−E_*| ≤ C√ρ (T_*−T)+Cρ².                                      (6)

Indeed match the selected t's in decreasing order with the k largest.
All differences have the same sign so their mean absolute difference
is T_*−T. Use the derivative bound before averaging. Replacing T_* by
the largest individual t would not justify the next localization.

By comparison with the starred mean, every support winner has
T_*−T≤C√ρ/Λ since |Y|,|E|≤Cρ. Restrict the candidate list to this
window. In the coordinates

    ( Λ(T−T_*)/√ρ,  Y/ρ,  (E−E_*)/ρ )

the last coordinate is O(1/Λ+ρ) by (6). Dividing scores by ρ
leaves first coefficient between 1 and 2. Thus (4) with d=1/Λ
works since Λ≤C/√ρ implies ρ≤C/Λ. For Λ≤C₁/η the cost is
O(η^(−3/2)/√Λ) with constants depending on C₁. The dyadic sum
is O(η^(−3/2)).

**All remaining slopes together.** For Λ>C₁/η we have
ρ≤C/Λ, and the E displacement in (6) on every winning mean is
at most C₂ γ/C₁. Choose C₁ large enough that any pair of such
winners differ in E by at most γ/(4(1+sup|c|)).
Process the finite list of these winners in order of decreasing
T, keeping a winner when its Y/ρ is farther than c₁ η from the
convex hull of previously kept projections; always keep the first.
If not kept, a convex combination of earlier projections approximates
the current projection to c₁ η. The earlier T values are all at
least as good and the E losses are small. Choosing c₁ small, some
previously kept mean therefore loses at most γ/2 for this test.

There are O(η^(−3/2)) insertions. The planar projections lie in a
bounded disk. On each insertion after the first the area of their
convex hull plus the unit disk increases by at least c η^(3/2).
Indeed a separating normal gives a fresh unit-disk cap of height
c₁ η beyond the old parallel body's support line; its area is at
least a constant times the height to power 3/2. Total area stays
bounded. This is why an unbounded number of slope bins costs no
logarithm. Combining the three ranges proves (5).

## 4. The moment calculation

For the four rows of the theorem the geometric proof of
[rank-staircase §5](rank-staircase.md) gives the following statement
at any small length scale ρ:

    δ_i≤ρ^a  ⇒  the sites so constrained lie within O(ρ)
                 of a bounded number of lines.

For m=10,11 this is the six-product argument there, not merely
the affine slab conclusion. For m=12,13 use the intersection with
the affine rows. The lists of lines may depend on the system and
ρ. At larger ρ the same statement follows by bounded diameter.
Consequently (2) holds at each ρ≥γ with H=C(ρ/γ)^D, D=3/2,
by (5), enlarging constants when the neighborhood exceeds unit
width.

Set

    L=max{1, (R M_q^q / γ^(aq))^(1/(D+aq))},     ρ_j=2^j γ L.

Take group 0 with δ_i≤ρ₀^a and group j≥1 with
ρ_(j−1)^a<δ_i≤ρ_j^a. Pay group 0 at half the absolute threshold
using the H alternative, at cost O(L^D). Divide the other half of
N/R among j≥1 in proportions 2^(−aq(j−1)/2), normalized to sum to
one. If n_j is the group size and b_j its assigned threshold,

    r_j=n_j/b_j ≤ C_q R M_q^q (γ L)^(−aq) 2^(−aq(j−1)/2)
                 ≤ C_q L^D 2^(−aq(j−1)/2).

With H_j≤C 2^(Dj)L^D, monotonicity in (2) bounds the cost by
O_q(L^D (1+j) 2^(−aq(j−1)/2)). Groups below threshold cost zero.
The thresholds sum to N/R, so every heavy trace is hit. We get

    τ ≤ C_q min{ N, γ^(−D), 1+(R M_q^q / γ^(aq))^(D/(D+aq)) }.       (7)

Here the global γ^(−D) alternative is (3).
For M_q≤Kγ^p, p≥a, compare γ with R^(−1/(D+pq)). Above that
scale the second term suffices; below it use the third, which
is nondecreasing in γ after substitution. This proves (1) from
above. The last m right singular vectors give M₂≤√m s_(15−m),
so the same bound holds under the corresponding spectral budget.

## 5. Matching diluted sphere packings

Choose γ=R^(−1/(D+pq)) and N=⌊R⌋. Fix an anchor x₀∈S³ and any
m orthonormal restrictions vanishing there, possible since the
evaluation functional has a 13-dimensional kernel. The joint
Euclidean residual of this fixed family on S³ is at most a
constant B. In a fixed patch away from x₀ choose

    J=⌊c γ^(−D)⌋

sites with chord separation at least 3√γ, possible for small
fixed c and large R: take a grid in three spatial coordinates
and complete to the sphere on a fixed hemisphere. Pad the other
labels by x₀. Then M_q^q≤B^q J/N≤2c B^q γ^(pq), so take c small
enough depending on the budget. At q=2 the same estimate for
the mean squared **joint** residual gives s_(15−m)≤B√(J/N)
by min-max on the m-dimensional span. Repeated anchors are
permitted; alternatively use distinct arbitrarily close sites
with slack in the budget.

For each of the J sites u use the affine score u·x−(1−γ).
Only u has positive score and every absolute score is at least γ.
All caps miss the common pole x₀ even on their closures, hence
give bounded open balls under stereographic projection. Since
N/R≤1 every such trace must be hit. This gives J=Ω(R^(D/(D+pq)))
and proves (1). Singleton tests here are intentional: duplicating
all labels equally keeps the heavy-trace condition and allows
arbitrarily large absolute thresholds. No claim is made that
every input attains the power.

## 6. Consequences and boundaries

* For m=12 the entire pure-power diagram for every q>0 is now
  Θ(R ln R) for 0<p<1 and (1) for p≥1, with the same statement
  at q=2 for s₃. The former lower bound is the pointwise
  [full-logarithm lift](rank-staircase.md); the corresponding
  spectral implication follows by min-max.
* For m=10,11 put a_lin=1; for m=13 put a_lin=1/2. For **all**
  q>0 the strip a_lin<p<a has order Θ(R). Indeed split at
  pointwise residual γ^a_lin and use the linear pointwise theorem
  below the split. Above it the fractional size is
  O(γ^(q(p−a_lin))); at half threshold use (3) with the outlier
  group's parameter r, skipping r<1. The cost is bounded by
  C r log(2+γ^(−3/2))=O(R). Use the pointwise linear examples
  for the lower bound. For p<a_lin the full-logarithm examples
  apply. This argument works for any positive gap in the powers,
  not at equality.
* At p=a_lin<a, [mean-staircase](mean-staircase.md) still supplies
  linear cost when q>1/a_lin. In particular **s₂=O(√γ) is not
  resolved here**. The order Θ(R^(3/7)) above requires s₂=O(γ).
  The unrestricted C2 precision problem is separate.

Run `python3 -B mean_powers.py | diff -u POWERS-CHECK.txt -`
for exact regression checks of support losses, the transport
inequality, slope sums, moment exponents and diluted cap lifts.
They do not formally verify the covering or asymptotic proof.
