# Seven constraints: keep the square, drop the linear radial term

In the [rank staircase](rank-staircase.md), take m=7 and any fixed K.
Then, uniformly in the moving orthonormal system,

    δ ≤ K γ^(11/7)    ⇒    τ ≤ C_K min{N,R [1+α(R)]}.

Thus the precise A band extends from [power 5/3](tiled-cubics.md)
to **11/7**. The matching worst order holds for every budget
O(γ^(11/7)) not O(γ²) by the same strict cubic lower bound.
The question between 3/2 and 11/7 remains; this is not a solution
of logarithmic-bit C2.

The improvement comes from changing **one monomial** of the
eight-monomial intersection in [separated-cubics §3](separated-cubics.md).
At first sight replacing L by t² makes no difference since
L=t²+‖Y‖² and the discrepancy is much smaller than the test
margin. But the discrepancy in the *extra equation* must be
far below that margin. Here we make it carry a factor t. For
large t the same factor forces a larger transverse coefficient,
so the nominal loss cancels.

## 1. A small-parameter tube

Put h=√γ, η=h^(8/7). Use the chart and bounded test conventions
of [tiled-cubics §2](tiled-cubics.md). Write Y in ℝ² and assume

    L=t²+‖Y‖²,     ‖Y‖≤Cη,     |t|η²≤C h³.
    F=A₂(t)+d t L+P(t)·Y,      |F|≤C h²η,       |d|≥c₀>0,             (1)

where P is affine and not identically zero, A₂ has degree at
most two, and coefficients are bounded. Then these rows cost
O(R [1+α(R)]).

Indeed group F and ‖Y‖² to fixed small fractions ε of their
respective bounds as in tiled-cubics. Subtracting the latter
representative from L adds an affine term d t times that
representative to A₂, which is allowed. Thus on each group
L=t²+ρ', |ρ'|≤εη² and |F|≤ε h²η, adjusting fixed constants
by refining the grouping. Use exactly the tile nets, determinant
colors, guards and endpoint replacements there. The bound on
individual test slopes b_i is no longer needed. These steps
use only η²=O(γ), not η=h^(4/3). In particular each tile of
length h still costs linearly by its tangent approximation.

On the five resulting nodes, write V,M,R_i,R_j,w_j,W as there.
The polynomial

    D=A₂+d t³−Σ R_l(a_l+b_l t+c_l t²)

still has degree at most three. Crucially,

    |D−V| ≤ ε h²η + ε η² (|d t|+C₁ M)
          ≤ C₂ ε (h³+h² M).                                        (2)

No term with a constant times η² alone is present. Since the
fourth divided difference vanishes and V alternates with
|V|≥c h² M, summing with positive weights w_j and absorbing
for small ε gives

    Σ w_j M(t_j) ≤ C₃ ε h W,    Σ w_j |D(t_j)| ≤ C₄ ε h³ W.

The weighted slope estimate and the largest-weight interpolation
of tiled-cubics §2 yield

    Σ |R'_l| ≤ 4 C₃ ε,            |D₃| ≤ 5 C₄ ε.

But d=D₃+Σ R'_l c_l contradicts (1). The tiled hitting lemma
now proves the assertion. In particular the error h³ in (2)
is paid by the **cubic** coefficient, not by a presumed lower
bound of h on ‖P‖.

## 2. A complementary projection piece

With the same chart and equation F, assume instead

    ‖Y‖≤Cη,    |F|≤C h²η,    ‖P(t)‖≥c₁η,
    |d t| η² ≤ C h² ‖P(t)‖.                                         (3)

Here |d| need not be bounded below. Then replacing L by t² and
orthogonally projecting Y onto

    P(t)·Y' = −A₂(t)−d t³

moves the homogeneous chart row by O(h²). Indeed the cost in
Y is at most (|F|+|d t| ‖Y‖²)/‖P(t)‖. The new rows lie in a
bounded-format one-parameter family of lines. Group common
displacements into a bounded number of cells of diameter much
smaller than the test margin, translating each such family
by one representative vector. Bounded score coefficients then
preserve every sign, so [ruled-surfaces](ruled-surfaces.md)
gives O(R [1+α(R)]). Uniformity needs no lower bound on
‖P‖ independent of η.

## 3. Why the two pieces suffice

Use the escaping-point proof in [rank-staircase §§1,4](rank-staircase.md),
allowing the fixed-format pieces (1) and (3), in the boundedly
changed charts of [separated-cubics §3](separated-cubics.md).
All piece predicates are first-order for fixed constants,
and their row subsets can be arbitrary. As in that proof use
≫ for an infinite ratio, ≪ for an infinitesimal ratio and
O for a standard bounded factor in this section. The base
field is k, the escaping leading scale of t is s≫h. If the
second spatial scale u≥η, the 12-monomial progression proof of
rank-staircase §4 applies unchanged:

    δ/(u w) = O(γ/w).

Otherwise rotate and translate exactly as in separated-cubics
§3. This gives t of scale s, with the valuation of s outside
the base group, ‖Y‖=O(η), L=t²+‖Y‖². The argument there uses
only η≪h≪s and the bounded basis. In particular the leading
classes of 1,t,t²,t³ are distinct modulo the divisible base
group.

From the eight-dimensional homogeneous quadratic space including
the chart relation take its intersection with the **eight**
monomials

    1, t, t², Y₁, Y₂, t L, t Y₁, t Y₂.

Here the first five entries abbreviate homogeneous products
with the constant coordinate where appropriate. The dimension
count 8+8>15 gives a unit coefficient row over k, namely F in
(1), of residual O(h²η). It cannot be just the chart relation.

By distinct leading classes,

    max_j |[t^j]A₂| s^j ,  |d| s³
       = O(h²η + |d|s η² + ‖P(t)‖η).

This notation bounds each listed quantity. Since η≪s the
middle term on the right absorbs into the cubic bound, so

    max( max_j |[t^j]A₂| s^j , |d| s³ )
       = O(h²η + ‖P(t)‖η).                                          (4)

If P were identically zero, (4) and h²η≪s³ contradict unit
norm. If |d| is infinitesimal, ‖P(t)‖ must be at least a
positive standard multiple of s: otherwise its affine
coefficients are infinitesimal by 1,t separation, and (4)
gives infinitesimal A₂ coefficients too since η≪s. Hence
(3) follows from η²≤h². We are left with |d| bounded below.

For s≤h³/η², (1) holds. For s>h³/η² use the exact balance

    (h³/η²)² = η³/h²,          (h³/η²)³ / η² = h^(−1/7).

By (4), since h²η≪s³,

    ‖P(t)‖ ≳ s³/η ≫ η,      s η² / ‖P(t)‖ = O(η³/s²) = O(h²).

Here ≳ means bounded below up to a positive standard factor.
This is (3), completing the contradiction. After returning to
real rows, only boundedly many pieces are needed; divide the
absolute threshold among them as usual.

The equality of scales explains 11/7: for a general η=δ/γ
the small-parameter argument works through h³/η²; direct
projection is available from η^(3/2)/h. Their ranges meet at
η=h^(8/7). This equality is a limit of these two estimates,
not a lower bound on possible proofs.

Run `python3 -B no_linear_L.py | diff -u NO-L-CHECK.txt -`.
The checks are exact finite algebra and scale regressions.
