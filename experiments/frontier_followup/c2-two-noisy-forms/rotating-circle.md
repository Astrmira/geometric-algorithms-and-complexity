# All doubly rotating circle pencils: sharp linear-net powers

Use the spherical signs, absolute margin γ and strong nets of
[the two-form problem](README.md). Fix two independent real Darboux
forms on S³. Suppose they vanish on a round circle, and along it

* their joint differential on the sphere has rank one;
* its **image line** and its **transverse kernel line** both vary.

For the kernel convention, make the circle a great circle by a fixed
projective automorphism of the sphere. Use the two ambient linear
equations cutting it out to measure normal increments. Changing
these equations by an invertible matrix, or changing the projective
normalization, makes a constant projective change of lines: at a
circle point the common projective denominator contributes only a
scalar. The image convention is invariant under an invertible change
of the tested equations, again with common scalar factors immaterial.

In the normal form of §1 compute the binary cubic p(v)=v·q(v).
Use the highest multiplicity k of its **real projective** roots,
taking k=∞ for the zero polynomial. A nonzero real binary cubic always
has a real projective root. The sharp exponent for **linear** cost is

| k | 1 | 2 | 3 | ∞ |
|---|---:|---:|---:|---:|
| β | 2 | 7/3 | 9/4 | 3 |

Precisely, the worst minimum net size is O(R), uniformly over R≥2,
finite labelled lists and 0<γ≤1 subject to residual δ≤b(γ), **if and
only if** b(γ)=O(γ^β) as γ tends to zero. Constants may depend on
the pair and budget. When this fails one can require cost Ω(R α(R)),
where α is inverse Ackermann, even for bounded balls from one fixed
pole depending on the pair. We do not assert a matching upper bound
in the superlinear regime here. The zero cubic includes the pair in
[the guarded-scroll result](guarded-scroll.md). All four types occur;
examples appear in §6.

The nonmonotonicity is deliberate. At a double root the returning
curve gives a **cubic** coordinate at the same scale as a freely
variable height. At a triple root, changing the height in a direction
that reveals the fourth coordinate costs another factor of scale;
§4 proves that the intervening tube does not force a larger exponent.
This is a classification under the two stated rotation assumptions,
not a bound for all two-form pencils.

## 1. Normal form and exact second curve

Use homogeneous coordinates (z,C,D,w), z∈ℝ². A round circle cuts the
Lorentz cone on a 3-subspace of signature (2,1): it contains distinct
future null rays, whose sum is timelike. A Lorentz basis change therefore
takes it to z=0. Return to w=1. This projective map and its inverse
have bounded nonzero denominators on the real sphere. Residuals of
quadrics change by bounded factors. Nonconstant traces have bounded
offset when the linear norm is ≤1, so their homogeneous scores can
also be transformed and renormalized with at most constant margin loss.
Constant traces are harmless. We prove upper and lower power assertions
with arbitrary fixed prefactors, so these changes are allowed, including
for a nonmonotone budget: lower witnesses have margin **at least** the
prescribed γ after transformation, not some compulsory exact margin.

Every quadratic vanishing on the circle can be written, modulo the
cone, as a linear combination of products of coordinates of z with
linear forms: its restriction to z=0 is a multiple of C²+D²−w².
Thus the joint map is N(w,C,D) z plus a vector of quadratics in z.
On substituting

    (w,C,D)=(u²+s²,u²−s²,2us)

the 2-by-2 matrix N has rank one and entries binary quadratics.
Its determinant vanishes identically. Over ℝ[u,s] factor it as a
column times a row: divide a nonzero column by its gcd to get a
primitive homogeneous column; proportionality of the second over
the fraction field then gives a polynomial multiplier by coprimality.
The two factor degrees add to two. Both lines vary, so both degrees
are one and each factor is an invertible linear change of (u,s).
Since w,C,D span the binary quadratics, fixed invertible changes of
the output and of z now give the following form (write v for the
changed z):

    Q(v)+C²+D²=w²,        Q positive definite,
    E=M v+q(v),           M=[[w+C,D],[D,w−C]],                           (1)
    p(v)=v·q(v).

Here and below use ordinary coefficient norms or any fixed equivalent
ones. For instance changing v to coordinates with Euclidean Q when
interpreting a score changes bounds by fixed constants. Rotating
v and the output together conjugates M, rotating or reflecting (C,D).
This preserves the form and the root multiplicities of p.

There are no additional uncontrolled components far from the circle.
Put w=1, v=r n with n unit and r>0. In the orthonormal basis n,Jn
(J is a quarter-turn), M−I has entries [[d,e],[e,−d]], with
d²+e²=C²+D². For residual O(δ) and r bounded below,

    d=−1−r n·q(n)+O(δ),     e=−r Jn·q(n)+O(δ).

The cone equation gives

    r=−2p(n)/(Q(n)+‖q(n)‖²)+O(δ).

Hence these sites are O(δ) from a fixed one-parameter semialgebraic
curve: substitute the displayed leading terms and undo the change of
basis. The approximating signed radius need not be positive.

We will repeatedly use [the projection rules](README.md#1-two-simple-ways-to-pay-only-or):
an O(γ) neighborhood of a fixed affine 3-flat or a fixed-format
one-parameter semialgebraic curve costs O(R). Here O(γ), rather
than a small multiple, is valid by grouping the bounded error vectors
in units of γ into finitely many cells of diameter <1/2, translating
the approximants by one representative per cell, and using the
original labels. This uses [linear 3D halfspace nets](https://arxiv.org/abs/1410.3154)
or constant interval counts in curve order. A bounded number of
groups can each use the original threshold divided by the group count.
Margins bounded below are immediate by a fixed mesh.

## 2. Local coordinates and separation of regimes

Cover the circle by finitely many charts, using rotations in (1).
In a chart set v=2(h,b)/(1+L), C=(1−L)/(1+L), D=2t/(1+L), with
L=t²+Q(h,b). Work with bounded t and h,b small. Up to 4/(1+L)²,
the two equations are

    h+tb+q₁(h,b),       th+Lb+q₂(h,b).                                   (2)

Move h by O(δ) to set the first equation to zero, by its derivative
1+O(|h|+|b|). This changes the other residual by O(δ) and costs
o(γ) for our upper bounds. Write h=b u where

    u=−t−b q₁(u,1),       t=−u−b q₁(u,1).

The bounded branch exists also at b=0, by the implicit function theorem
and uniqueness of the small h solution. Substitution into the second
equation gives the exact residual condition

    |b² [ p(u,1)+b A(u) ]| ≤ C₀ δ,      A(u)=Q(u,1)+q₁(u,1)²>0.           (3)

When p=0, |b|=O(δ^(1/3))=O(γ) suffices at β=3. Where p(u,1) is
bounded away from zero, |b|=O(√δ)=O(γ) for every power in the table.
Both conclusions are slabs. Near each root choose the rotation to
put it at u=0; then |p(u,1)| is comparable to |u|^j for its multiplicity
j. These regions suffice by compactness, since u=−t on the circle.
For b≠0, moving at fixed u to the second curve

    b=−p(u,1)/A(u)

costs O(δ/b²), including the induced changes of h,t. Thus we need
only check the following small-b groups. A root of lower multiplicity
than the maximum occurs only in type 2, where the stronger residual
bound already implies the simple-root hypothesis.

* **Simple root.** Use δ=O(γ²). For |b|≥√γ pay for the second
  curve. Otherwise (3) gives |h|²=b²u²=O(δ|u|+|b|³|u|).
  Equivalently |h|²≤C(δ+|b|² |h|), so |h|=O(γ).
* **Double root.** Use δ=O(γ^(7/3)). For |b|≥γ^(2/3) pay for the
  second curve. Otherwise |h|²=O(δ+|b|³)=O(γ²).
* **Triple root.** Use δ=O(γ^(9/4)). For |b|≥γ^(5/8) pay for the
  second curve. For |b|≤K γ^(3/4) use
  |h|³=O(|b|δ+|b|⁴)=O_K(γ³). Here K is a sufficiently large
  **fixed** constant. The remaining band is treated in §§3–4.

The h and b slabs just used transfer to affine coordinate slabs
of (1), by the bounded chart denominator.

## 3. A real interpolation lemma, including missing real roots

If f is C³ on a compact interval I with |f'''|≥a>0, there are three
nodes x₁,x₂,x₃ in I, allowing repetitions, such that everywhere on I

    |f(t)| ≥ (a/48) ∏ |t−x_i|.                                          (4)

Indeed choose x₁ minimizing |f| and set f₁(t)=[f(t)−f(x₁)]/(t−x₁)
with the continuous value at x₁. Then 2|f(t)|≥|t−x₁| |f₁(t)|.
Also f₁'' has constant sign and magnitude ≥a/3, by writing the
quotient as the integral of f' along the segment, with second
derivative weight s² for 0≤s≤1. Repeat with f₁ and then f₂.
The final f₃ has magnitude ≥a/6, proving (4).

Consequently any C³ function g has a polynomial P₂ of degree ≤2
with

    |g−P₂| ≤ 8 ‖g'''‖∞ |f|/a                                           (5)

on I. Use Hermite interpolation at the three nodes with multiplicities:
the usual remainder bound is ‖g'''‖∞ ∏|t−x_i|/6 by repeated Rolle.
This comparison controls signs even at arbitrarily small values of
f; no complex roots or transversality assumptions are needed.

## 4. Why the triple-root band costs only linear nets

Assume K γ^(3/4)<|b|<γ^(5/8). By (3) and large K we have
|p(u,1)| comparable to |b| since δ/|b|³=O(K^(−3)).
Hence |t| comparable to |u| comparable to |b|^(1/3). The second
curve has an analytic semialgebraic parametrization b=P(t) with

    P(t)=c t³+O(t⁴),    c≠0,      |b−P(t)|≤C₁ γ^(9/4)/|t|⁶.                (6)

Indeed along it t=−u+O(u³), so one can invert analytically. The
distance bound follows from the fixed-u estimate and the bounded
derivative of P. Work on signed dyadic intervals I with s≤|t|≤2s,
assigning boundary labels once. Then

    c₁ K^(1/3) γ^(1/4) ≤ s ≤ C₂ γ^(5/24),    w_s=C₁ γ^(9/4)/s⁶.
    w_s/s³=O(K^(−3)),   s w_s=O(K^(−5/3) γ),   s⁶=O(γ^(5/4)).             (7)

After multiplying a bounded affine score by the positive chart
denominator, it has the form q₀+q₁t+q₂L+A b+B h (letters A,q here
are scalar score coefficients, independent of (3)). Use only
nonconstant signs; all coefficients are uniformly bounded.
Since h=−tb+O(b²), L=t²+O(b²), (6)–(7) let us replace this score by

    f(t)+A e,     e=b−P(t),
    f(t)=q₀+q₁t+q₂t²+A P(t)−B t P(t).                                  (8)

The error, including the O(δ) move in §2, is bounded by
C(s⁶+s w_s+δ). Thus the surrogate has the original signs with
margin ≥c₂γ, for a fixed c₂>0. Choose all fixed constants below
before increasing K and decreasing the allowed γ.

For each score call an occupied interval **exceptional** if

    |A|>M s      and      |f(t)|≤2|A| w_s somewhere on I,

where M is a large fixed constant. Off the exceptional intervals
membership agrees with f(t)<0: for |A|≤M s the change |A e|
is <c₂γ by (7), and the other case follows by definition.

**Only constantly many exceptions per score.** On |A|>M s the
term (A−B t)P(t) is comparable in magnitude to |A|s³. At a point
of exception its sum with the three lower terms is small compared
with |A|s³ by (7). Thus two of

    |q₀|,    |q₁|s,    |q₂|s²,    |A|s³

are positive and comparable within fixed factors: otherwise the
largest actual term would dominate the other three and the error.
Each pair can be comparable at only constantly many dyadic scales
since their exponents differ. Count both signs of t. This does
not require a positive lower bound on any score coefficient.
As f is semialgebraic of fixed format, the positive rows of the
trace off exceptional intervals form O(1) runs in t order (here
positive membership means negative score).

**Each exceptional interval admits 3D halfspace tests on the same
labels.** We have |f'''|≥c₃ |A| on I by (6), since P''' tends to
6c and (tP)'''=O(s); take M sufficiently large. Apply (5) with
g=−B tP(t) to get a quadratic P₂ with error at most C₃ s|f|/|A|.
For |f|≥2|A|w_s this is <|f|/4 by large M, so replacing g by P₂
does not change the sign of (8). For |f|<2|A|w_s the error is
≤2C₃ s w_s<c₂γ by large K. After replacement (8) is simply

    q₀+q₁t+q₂t²+P₂(t)+A b,

a halfspace in the **fixed** coordinates (t,t²,b). Only the
halfspace depends on the test. In particular the argument is not
projecting each query onto a different data set.

Let J bound the number of exceptional intervals plus the number of
remaining runs per score. A trace of size N/R within this band has
either a full run or one exceptional interval contributing at least
N/(JR) labels. Use strides of size ceil(N/(JR)) in t order, and,
in **every** occupied dyadic interval with n_i≥N/(JR), take a linear
halfspace net at absolute threshold N/(JR). The total local cost
is O(∑_i n_i JR/N)=O(R). Smaller intervals cannot be needed for
this charge. Only a bounded number of charts and other groups occur;
decreasing all absolute thresholds by that fixed factor handles traces
spread over groups. This proves the endpoint without a logarithmic
factor from the annuli.

## 5. Matching constructions

Use a fixed hard finite cubic subgraph table from
[38jr §6](../../../notes/38jr_marked_alternations_and_one_sided_repairs.md)
with cost Ω(R α(R)). Its scores are z−p₂(T)−a T³, deg p₂≤2.
Alternatively use [the guarded-scroll transfer §2](guarded-scroll.md)
to get the same table as

    S=q₀+q₁T+q₂T²+(1+l₁T)Y,    l₁>0.

These are finite strict tables. All subsequent constants may depend
on them before taking σ→0. We can use scores in the span 1,t,L,b,h,
since these are precisely affine spherical scores multiplied by
the positive denominator, up to a fixed linear change. In every
construction choose u and b first, then h=b u and
t=−u−b q₁(u,1) using the **first quadratic of (1)** here, so that
the first equation of (2) vanishes exactly. To avoid a notation
conflict below, write d₀,d₁,d₂ for the three polynomial coefficients
of S.

* **Simple maximum, or zero cubic.** Set u=−T, b=σY. Thus t=T+O(σ).
  By (3) the residual is O(σ²), or O(σ³) if p vanishes identically.
  The score σ(d₀+d₁t+d₂L)+b−l₁h is σ S+O(σ²).
* **Double maximum.** Use a double root at u=0. Let
  −p(u,1)/A(u)=κ u²+O(u³), κ≠0. Set u=−σT and
  b=κσ²T²+σ³ z. Now t=σT+O(σ²), L=σ²T²+O(σ³).
  The residual is O(σ⁷) and h=−κ σ³T³+O(σ⁴).
  More precisely L=σ²T²+d σ³T³+O(σ⁴) with
  d=−2κ q₁(0,1), by the formula for t. For p₂(T)=e₀+e₁T+e₂T² use

      b−κL−σ³ e₀−σ² e₁t−σ e₂L+[(a−κ d)/κ]h.

  This equals σ³(z−p₂(T)−a T³)+O(σ⁴); the d correction prevents
  an erroneous common cubic shift.
* **Triple maximum.** Put u=−σT and b=σ³Y. Then t=σT+O(σ³),
  L=σ²T²+O(σ⁴), h=−σ⁴TY and the residual is O(σ⁹). Use

      σ⁴d₀+σ³d₁t+σ²d₂L+σ b−l₁h = σ⁴ S+O(σ⁶).

In every case the coefficients are bounded. For a fixed pole
where all limiting scores are positive, take h=0,t=0,b>0 small
in the first two bullets (so b−κQ(0,b)>0 for the second); in the
last take h<0, t=b=0. The pole is an ambient point, not required
to satisfy (2). It is independent of the finite tables. Thus all
the nonempty caps project to bounded balls from that fixed pole.
Distinct labels are preserved: in the double case b distinguishes
equal-T heights, and for b≠0 the ratio h/b recovers u; for b=0
one has t=−u. The same checks apply to the other cases.

The margins are ≥c_table σ^m and residuals ≤C_table σ^(mβ) with
m=1,3,4 respectively. If b(γ) is not O(γ^β), choose arbitrarily
small γ with b(γ)/γ^β≥C_table/c_table^β, take
σ=(γ/c_table)^(1/m), and obtain the promised lower bound at that
budget. This proves sharpness for the original pair as well.

## 6. Finite verification and scope

In (1) use Q(h,b)=(h+b)²+b². Examples of q(h,b) in table order are

    (h²,hb),    (h²,h²),    (h²,0),    (b(h+b),−h(h+b)).

The corresponding p are h(h²+b²), h²(h+b), h³ and zero. These
share the rotating first-order matrix M, so the distinction is
invisible to that matrix alone. Run
`python3 -B rotating_circle.py | diff -u ROTATING-CHECK.txt -`
for exact checks of (2)–(3), the four constructions including a
nonzero second-order chart shift, and the triple-root scale budget.
Finite tests do not replace the proof.
