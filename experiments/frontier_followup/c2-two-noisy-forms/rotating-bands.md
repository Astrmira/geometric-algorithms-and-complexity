# The full logarithm has the same cutoff for every doubly rotating pencil

Use exactly the assumptions and normalization of
[the circle classification](rotating-circle.md). Let W(R) be the
worst minimum strong-net size subject to residual δ≤b(γ), taking
arbitrary margins and finite lists at each R≥2. The following
complements the sharp linear exponents β=2,7/3,9/4,3 obtained there.

1. If b(γ) is **not** O(γ^(3/2)) then W(R)=Θ(R ln R).
2. If b(γ)=O(γ^(3/2)) then W(R)=O(R[1+ln(1+ln R)]).
3. In the second case, if the binary cubic vanishes identically
   **or** b(γ)=O(γ²), the upper bound improves to O(R α(R)).
   It is exact whenever b(γ) is not O(γ^β). In particular we now
   have the full [three-regime classification](guarded-scroll.md)
   for **every** identically-zero binary cubic, and sharp
   inverse-Ackermann bands at powers [2,7/3) and [2,9/4) in types
   two and three, respectively.

Constants can depend on the pair and the budget. The full-log
lower bound and the superlinear lower bounds can use one and the
same fixed pole for bounded open balls. This leaves a gap between
α(R) and 1+ln(1+ln R) in the intervening band for nonzero cubics.
No relation between precision and R is imposed.

## 1. Reduce the high-precision data to a scroll and a ruled surface

Away from the circle use the one-parameter projection in
[§1](rotating-circle.md#1-normal-form-and-exact-second-curve).
Near the circle use (2)–(3) there. Write b for the local transverse
coordinate (not the budget function). After moving the first equation
by O(δ) in h, we have

    h=u b,       t=−u−a b,       L=u²+2u a b+A b²,
    a=q₁(u,1),    d=q₂(u,1),    p=u a+d,    A=Q(u,1)+a²,
    |b²(p+b A)| ≤ C δ.                                                  (1)

All parameter intervals are bounded and A is bounded below by a
positive constant. We may use O(γ) errors with arbitrary fixed
constants: the original points are recovered by the homogeneous
map (h,b,t,L) ↦ (2h,2b,1−L,2t)/(1+L) in the changed coordinates.
This is uniformly Lipschitz in a neighborhood of the actual data.
Translate the approximants **after** this map as in the earlier
classification. Affine signs on each translated group remain linear
homogeneous tests in the five coordinates 1,h,b,t,L, since 1+L is
positive also for the approximants.

* For |b|≤K√γ one may replace h by −tb and L by t², both within
  O_K(γ), by (2) of the classification. Here the resulting scores
  have the form q(t)+b l(t), deg q≤2, deg l≤1. Use
  [guarded-scroll §1](guarded-scroll.md) for O(R α(R)) cost.
  When p vanishes identically, (1) puts every local site in this
  case with fixed K at δ=O(γ^(3/2)).
* For |b|>√γ put b₀=−p/A and e=b−b₀. By (1),
  |e|≤C' δ/b². At δ=O(γ²) this is O(γ), so project to the
  second curve b=b₀ at linear cost.
* For the same group at δ=O(γ^(3/2)), we only have |e|=O(√γ).
  **Keep the linear displacement**: h,b,t are already affine in
  e at fixed u, and
  `L=L₀−2d e+A e²`. Discard only A e². The constant terms are

      (1,h₀,b₀,t₀,L₀)
        =(A, −u p, −p, −u Q(u,1)+a d, u² Q(u,1)+d²)/A,

  by (1), and the direction is (0,u,1,−a,−2d). Thus after multiplying
  by A every affine test on this auxiliary surface has form

      f(u)+e A(u) g(u)<0,     deg f≤4,    deg g≤2.                        (2)

  Relabel the second coordinate y=e A(u). It is important to use
  the same row scaling for all tests. The displacement in original
  coordinates was O(γ), as required.

For clarity, (2) gives O(R[1+ln(1+ln R)]) nets without any precision
limit. This is the [exclusive packing argument](../one-projection-polynomial-nets/README.md#4-packing-and-net-cost)
with one group per class, as in [the original scroll note](scroll.md).
Order rows by u and split each trace into its three restrictions
g>0, g<0, g=0. In any class the vertical slices are nested at each
u. Along u, two pieces can change the order of their slices only at
zeros of g_i,g_j,f_i,f_j and f_i g_j−f_j g_i. Ignore identically zero
polynomials and allow each zero as a singleton. Thus the private
alternation length is absolutely bounded, including ties. Each
piece class has bounded VC dimension by its fixed linear features
and the constant number of sign conditions.

In detail, take an additive 1/(6R) VC approximation for the classes
on the original list with m=O(R⁴) positions sampled with replacement.
Some piece of each heavy trace has ≥m/(6R) sample positions. On a
dyadic size layer [a,2a), starting at ceil(m/(6R)), take a maximal
packing with intersections <c a for a sufficiently small absolute c.
The cited argument with all member positions marked bounds its size
by O((m/a)(1+ln m)^O(1)). Every layer member overlaps a representative
in ≥c a positions. In one round of O(m/a) independent uniform draws,
a given representative receives a relative c/2-net for restrictions
to it with probability at least 1/2 by the constant-threshold VC net
theorem. After O(1+ln(1+ln m)) rounds only O(m/a) representatives
fail in expectation; repair each by a constant-size local net. Sum
the geometric series and return original labels. This proves 2–3,
with sharpness in 3 from the [cubic witnesses](rotating-circle.md).

## 2. Every real root admits the full-log construction

Choose a real projective root of p, arbitrary if p=0. Normalize
it to u=0, so q₂(0,1)=0. Use t,b as the local coordinates, solving
the first equation of (2) in the classification **exactly** for h.
For t,b=O(σ),

    h=−tb−a₀ b²+O(σ³),   L=t²+c₀ b²+O(σ³),
    a₀=q₁(0,1),    c₀=Q(0,1)>0.

The second residual is O(σ³) since th,Lb are of that order and
q₂(h,b) has no pure b² term. The pencil of leading quadratics

    U=t²+c₀ b²,      V=−tb−a₀ b²

has one positive definite member and one indefinite member. Rescale
the b axis and apply a fixed orthogonal change to obtain coordinates
x,y in which U=x²+y² and V=ρ₊ x²+ρ₋ y² with ρ₊>0>ρ₋.
For any A₁,A₂>0 write

    A₁ x²+A₂ y²=λ U+μ V.

Here λ=(ρ₊ A₂−ρ₋ A₁)/(ρ₊−ρ₋)>0 and |μ|≤C₀ λ with C₀ depending
only on the pencil. Start with any strict finite hard table of
[axis-parallel ellipses](https://arxiv.org/abs/2612.15139v2) with
scores A₁ X²+A₂ Y²+I X+J Y+K. Such tables cost Ω(R ln R) for
every R≥2. Set x=σX,y=σY and in chart coordinates use the test

    λ L+μ h +σ(I x+J y)+σ² K.

Its value equals σ² times the desired score up to O_table(σ³).
It is an actual affine sign after division by 1+L. Normalize by
bounded constants for each fixed table. The common guaranteed margin
is ≥c_table σ² and residual ≤C_table σ³. All label maps are injective.

Any pole with t²+Q(h,b)>C₀ |h| in this chart has strictly positive
limiting test scores. With the root chosen as in
[the linear lower bounds](rotating-circle.md#5-matching-constructions),
h=0 and b>0 small, t=0 works simultaneously in types one, two and
infinity. For type three use h<0, b=0 with t a sufficiently large
fixed number: the limiting linear-obstruction scores are −l₁h>0
independently of t. Thus one fixed pole suffices. All surviving
nonempty caps give bounded balls. If b(γ) fails the stated O-bound,
take γ arbitrarily small with b(γ)/γ^(3/2)≥C_table/c_table^(3/2)
and σ=√(γ/c_table). This proves 1 using the usual VC upper bound.

Run `python3 -B rotating_bands.py | diff -u BANDS-CHECK.txt -` for
exact arithmetic checks of the ruled reduction and the two leading
forms. These checks are independent of the asymptotic arguments.
