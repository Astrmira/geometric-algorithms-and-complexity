# A fixed rotating pair: the sharp threshold for losing the full logarithm

Use spherical sites x=(H,B,C,D)∈S³ and γ-separated affine signs, with
τ,R as in the [two-equation theorem](README.md). Consider the fixed pair

    F=(1+C)H + DB,      G=DH + (1−C)B,      δ=max_i ‖(F,G)(x_i)‖₂.

The homogeneous forms have disjoint coefficient supports and equal
norm in the standard coefficient convention. A fixed change to any
orthonormal convention costs only constants. They are coprime on
the sphere: in the stereographic chart in §2 their numerators are
h+db and dh+(h²+b²+d²)b up to constants, and the second modulo the
first is b³(1+d²). The chart boundary is not a common component:
on 1+C=0 in homogeneous notation, DB does not vanish identically
on H²+B²+D²=0. In real points their common zero set is a circle.

**Results.** Absolute c>0 sufficiently small suffices.

1. At δ≤cγ^(3/2), the full logarithm drops to
   **τ=O(min{N,R[1+ln(1+ln R)]})**, without any bit restriction.
   This power is exact: at every β<3/2 there are actual bounded-ball
   instances with F identically zero, δ=o(γ^β), and τ=Ω(R ln R).
   Thus the transition for excluding the full logarithm is fixed even
   though the optimum smaller order is not identified.
2. At δ≤cγ³ we have **τ=O(min{N,R})**. For this pair the *least*
   power sufficient for a linear net is **either 3/2 or 3**. It is
   3/2 exactly if strong nets are linear on the following planar
   family, and 3 otherwise:

       q(t) + y l(t) < 0,     deg q≤2, deg l≤1.                           (S)

   This is a dichotomy, not a proof that one particular side holds.
   The same alternatives hold if only bounded 3D balls under a fixed
   stereographic chart with omitted point (−1,0,0,0) are tested.
3. A linear upper bound at *any* β<3 for this pair would imply
   linear strong nets also for arbitrary cubic subgraphs (§4).

The geometry differs from two transverse equations. Along the common
circle the Jacobian has rank one and the thin direction rotates by a
half-turn. The relevant intermediate surface is the cubic scroll
parametrized by (t,t²,y,ty), not a fixed affine 3-flat.

## 1. Projecting onto the scroll rather than the common circle

Let z=(H,B), r=‖(C,D)‖. The matrix

    M = [1+C   D ; D   1−C]

sends z to (F,G) and has eigenvalues 1±r. Therefore

    δ ≥ (1−r)‖z‖ = ‖z‖³/(1+r) ≥ ‖z‖³/2.

This already gives the assertion at power three: project to H=0
and use [linear halfspace nets](https://arxiv.org/abs/1410.3154).
But the expense of moving to the **kernel direction** is smaller.
At δ≤cγ^(3/2) we have r>0. Replace (C,D) by (C',D')=(C,D)/r
at cost 1−r≤(2δ)^(2/3), and replace z by its projection onto the
1−r eigenline at cost ≤δ/(1+r). This moves the label by <γ/2,
so every affine decision is preserved. The new labels in ℝ⁴ need
not lie on S³. Their transverse vector is annihilated by M(C',D').

Except for (C',D')=(−1,0) the new labels are exactly of the form

    (H',B',C',D') = (−ty, y, 1−t², 2t)/(1+t²).                          (2)

Indeed t=D'/(1+C') and H'=−tB'. The exception gives a line of labels
requiring only linear cost. Multiplication by 1+t² sends every affine
score on (2) to (S), and conversely.

For clarity, (S) has a double-log upper bound by the
[marked packing argument](../one-projection-polynomial-nets/README.md#4-packing-and-net-cost).
Here are the inputs. Strictify first on the finite list. Split each
range into its pieces on l>0 and l<0, and at l=0; when l vanishes
identically the whole range is in the third class. In each class
order the list by t. All vertical slices are nested at any t (prefix,
suffix, or empty/full respectively); which of two ranges has a
strictly larger slice changes only constantly often since the domains,
signs and rational comparisons have bounded degree. Thus a private
alternation between two pieces in a class has bounded length, with
ties harmless.

Apply an additive 1/(6R) VC approximation to the piece classes on
the original list, sampled with replacement, of size O(R⁴). A heavy
range has a piece of sample fraction ≥1/(6R). On this new list of
size m, for piece sizes in [a,2a) starting at ⌈m/(6R)⌉ and doubling,
the cited packing uses all members of a piece as marks and a single
group per class. It gives O((m/a)(1+ln m)^O(1)) representatives
with pairwise overlaps below a sufficiently small constant times a.
Take a maximal such packing. Every piece meets a representative in
at least that many positions; O(m/a) random draws supply a fixed
relative VC net inside each given representative with probability
≥1/2. After O(1+ln(1+ln m)) independent rounds, O(m/a) failures
remain in expectation and can be repaired by constant-size local
nets. Summing the layers and returning the original labels proves
the asserted bound. No claim that this packing proves linearity is
needed.

## 2. Below power 3/2 the full logarithm survives, even with F=0

Use the [strict ellipse tables](../c4-tangent-grid-window/README.md)
with horizontal semiaxis one and vertical semiaxis ≥1 (one may
increase all vertical scales by a common affine stretch), from the
[public lower bound](https://arxiv.org/abs/2612.15139v2). For arbitrarily
large R take a finite planar input with τ≥c₀R ln R on these tests.
Write one test on (u,v) as

    P=A u² + E v² + I u + J v + K < 0,    A≥E>0.

Use the following local coordinates **centered at C=1**; this auxiliary
chart need not omit the same pole as the final ball projection:

    b=σ(u+v),    d=σ(u−v),    h=−db,
    Q=h²+b²+d²,  x=(2h,2b,1−Q,2d)/(1+Q).

Then F=0 and G=4b³(1+d²)/(1+Q)². In particular δ=O(σ³).
Set λ=(A+E)/4, μ=(E−A)/2, m=σ(I+J)/2, n=σ(I−J)/2.
The affine score

    [λ(1−C)+μH+mB+nD+σ²K(1+C)]/2
        = [σ²P+λh²]/(1+Q)

has the required signs for all sufficiently small σ by strictness.
Its value at the fixed pole (−1,0,0,0) tends to (λ−μ)/2>0.
Thus every nonempty negative cap projects to a **bounded open ball**
from this same pole. Normalize the finitely many coefficients to
linear norm ≤1. We retain margin ≥c_table σ². Let σ tend to zero
sufficiently fast for each successive finite table; then δ/γ^β→0
for every prescribed β<3/2. The constants may depend on the finite
table before choosing σ. No short-bit bound is asserted.

## 3. Converse transfer all the way up to power three

Take **any** finite instance of (S). One may use one representative
per distinct nonempty trace, make all decisions strict, and perturb
the coefficient of ty slightly so it is nonzero. On the parameter
points (2), denote coordinates by (h,b,c,d) and scores by

    a h + e b + i c + j d + k,      a≠0.

Split these scores by sign of a. One class alone has transversal at
least half the original since nets for the classes can be united.
By replacing (h,b) by (−h,−b) and (a,e) by (−a,−e) when needed,
use a<0 on that whole class. The kernel condition is unchanged.

For all sufficiently small σ>0 take actual spherical labels

    x=(σh,σb,r c,r d),      r=√(1−σ²(h²+b²)).

The transverse vector is an eigenvector of M of eigenvalue 1−r;
hence δ=O_table(σ³). Use the affine tests

    a H + e B + σ(i C + j D + k).

Their scores are σ times the old ones plus O_table(σ³); after
normalization they have margin ≥c_table σ. They are positive at
the fixed pole for small σ since a<0, so again they are actual
bounded balls. Consequently for any β<3 the residual can be made
arbitrarily small relative to γ^β while retaining at least half the
original cost. If (S) has no uniform linear nets, no such β suffices.
If it has linear nets, (2) already gives linear nets at β=3/2,
and §2 precludes anything lower.

## 4. A concrete consequence for cubic graphs

For any finite planar labels (t,z) and strict scores
p₂(t)+a t³−z, deg p₂≤2, put y=t²+η z for one sufficiently small η>0.
Then

    t² + η p₂(t) + (−1+η a t)y
        = η[p₂(t)+a t³−z] + η² a t z.

This is an (S) score with all signs preserved. It works for any
finite number of cubics simultaneously. This implication is about
the actual trace families, not about envelopes or pairwise crossing
counts, and does not assert the converse.

Run `python3 -B scroll.py | diff -u SCROLL-CHECK.txt -` here for
exact algebra, rational spherical lifts, and sample sign tests.
