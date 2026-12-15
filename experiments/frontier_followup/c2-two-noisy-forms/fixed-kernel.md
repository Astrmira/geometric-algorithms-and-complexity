# Constant transverse kernel, rotating image: another complete circle classification

This is the complementary rank-one case to
[the doubly rotating pencils](rotating-trichotomy.md), **not** a
specialization of their binary cubic. Keep their problem, worst
minimum strong-net size W(R), margin γ and residual budget b(γ),
with the same convention for transverse lines after making a
round circle a great circle. Fix two independent quadratic
restrictions on S³ which vanish on that circle. Suppose the joint
spherical differential has rank one everywhere on the circle,
its **transverse kernel is constant**, and its **image line varies**.
We treat pairs not sharing a common linear factor; the shared case
has [a separate classification](factors.md).

There is a basis and an orthonormal normal pair H,B such that

    F=H A+B²,          G=H D,                                           (1)

with A,D affine linear on S³, nonproportional on the circle and
nowhere simultaneously zero there. The table gives two powers ℓ≤β.
At a simple zero use the cubic coefficient ν defined below; at a
tangent zero, D_B means the coefficient of B in D.

| D restricted to the circle | ℓ | β |
|---|---:|---:|
| No zero | 1 | 1 |
| Two simple zeros, ν=0 at both | 3/2 | 3/2 |
| Two simple zeros, ν≠0 at either | 3/2 | 5/3 |
| One tangent zero, D_B≠0 | 3/2 | 2 |
| One tangent zero, D_B=0 | 2 | 2 |

**Theorem.** Every row occurs. For arbitrary budgets and R≥2,

* W(R)=Θ(R) if b(γ)=O(γ^β);
* W(R)=Θ(R α(R)) if b(γ)=O(γ^ℓ) but not O(γ^β);
* W(R)=Θ(R ln R) if b(γ) is not O(γ^ℓ).

As before, orders refer to the worst case over all finite lists
and all margins; budget conditions are near zero. The orders are
unchanged for bounded open balls from one suitable fixed pole per
pair. The middle line uses the branch's inverse-Ackermann upper
bound for ABABA-free traces and lower bound for strict cubic
subgraphs, [38jr §6](../../../notes/38jr_marked_alternations_and_one_sided_repairs.md).
Full-log lower bounds use hard axis-parallel ellipses from
[Cao et al.](https://arxiv.org/abs/2612.15139), not a claim that
the public paper proves these residual thresholds. The class with
constant image and varying kernel is **not** treated here.

## 1. Normal form and the cubic test

The normalization in [rotating-circle §1](rotating-circle.md)
preserves all orders up to constants, including the lower witnesses
for arbitrary budgets. Choose orthonormal normal coordinates H,B,
with B in the fixed kernel direction. A quadratic restriction
vanishing on the great circle is a sum of H and B times affine
forms. The coefficient of B vanishes on the circle by the kernel
condition and so lies in the span of H,B. Hence both equations
are of the form H times affine plus a constant times B². At least
one constant is nonzero by the no-common-factor assumption. Scaling
and eliminating gives (1); the properties of A,D follow from the
image and rank conditions. In particular D is not identically zero
on the circle.

At each zero make it the chart origin and write

    (H,B,C,E)=(2h,2b,1−L,2t)/(1+L),       L=t²+h²+b².

Multiplying linear forms by (1+L)/2, write A,D in the chart as

    a=a₀+aₜ t+aₕ h+a_b b+a_L L,   d=dₜ t+dₕ h+d_b b+d_L L.

Then F,G up to 4/(1+L)² are ha+b² and h d, with a₀≠0. After
an O(δ) move in h set ha+b²=0 exactly, so

    h=b² u(t,b),        u(0,0)=c=−1/a₀ ≠ 0,       |b|² |d|≤Cδ.          (2)

The function u is analytic semialgebraic by the implicit function
theorem. The letter b in (2) denotes a coordinate, not the budget.

At a simple zero dₜ≠0. On (2) use x=b and y=d as analytic
coordinates, solving for t. Write h₀(x),L₀(x) for h,L along y=0.
Put m=−d_b/dₜ. Then

    h₀=c x²+O(x³),          L₀=(1+m²)x²+O(x³),
    J=L−(1+m²)h/c,          J₀(x)=ν x³+O(x⁴).                            (3)

This is the cubic test used in the table. Equivalently, with
n=−[dₕ c+d_L(1+m²)]/dₜ and t=m x+n x²+O(x³) on y=0,

    ν=2mn−(1+m²)(aₜ m+a_b)/(a₀² c).

It uses only the curve on the second plane D=0, not the noisy
input. The vanishing of ν means that this curve has no third
independent direction in its first three derivatives in that affine
3-flat. Indeed its coordinates there are x,h,L in our projective
chart, and h₀''≠0. Reparametrization with nonzero derivative and
invertible projective basis changes preserve the rank of the
homogeneous jet through order three, by triangular changes of its
columns.

## 2. Upper bounds

Use the [projection rules](rotating-circle.md#1-normal-form-and-exact-second-curve):
O(γ) slabs about affine 3-flats cost O(R), and O(γ) errors in common
site coordinates may be absorbed by finitely many translations
after grouping their errors into small cells. The latter works
directly for the local coordinates below, because all nonconstant
scores are bounded linear combinations of the chart coordinates
and 1, with margin ≥c'γ after the positive chart multiplier.
Uniformly bounded margins away from zero are trivial by a mesh.
Take γ small. The O(δ) move to (2) also fits the common-error rule.

At power 2 the product H D alone suffices: one factor is O(γ).
For the other upper bounds δ=O(γ) or smaller. Away from the circle,
either |H| is bounded below, giving D=O(γ), or (1) excludes the
rows for small δ since B² cannot be cancelled when H is too small.
Around the circle away from the zeros of D, we have H=O(γ).
This proves the no-zero row and leaves just the zero charts.

Suppose δ=O(γ^(3/2)). In (2) the part |b|≤K√γ already gives
h=O(γ), so take |b|>K√γ. Here K is a sufficiently large fixed
constant. Then

    |d|≤C γ^(3/2)/|b|²,     |d|/|b|≤C/K³,     |b d|≤C γ/K.               (4)

**Simple zeros.** Use x,y of §1. The changes in h,L from their
values at (x,0) are O(|x y|+y²)=O(γ), since t changes by O(y),
t(x,0)=O(x), and h=x²u. Thus we may use the common coordinates
x,y,h₀(x),L₀(x); the original t is a linear combination of
x,y,h,L. If ν=0, use the J slab for |x|≤γ^(1/4) by (3), and the
D slab for |x|≥γ^(1/4) by (4). If ν≠0 and δ=O(γ^(5/3)), make
the same split at γ^(1/3): on the small side J₀=O(x³), on the
large side |y|≤Cγ^(5/3)/x²=O(γ).

For ν≠0 at power 3/2, a combination of 1,x,h₀,J₀ has at most
three distinct zeros locally unless identically zero. Indeed h₀''
is nonzero and (J₀''/h₀'')' is nonzero by (3); apply Rolle twice
and use strict monotonicity of the ratio. For nonzero height
coefficients of the same sign, comparing two y thresholds therefore
forbids five private alternations in x order. Equal x cannot supply
opposite private rows. Coefficient zero gives boundedly many runs.
The ABABA-free bound costs O(R α(R)).

**Tangent zero with d_b≠0.** Now dₜ=0 and d_L≠0. Use x=t,y=d,
solving for b. On y=0 we have

    b₀(x)=m x²+O(x³),      m=−d_L/d_b ≠0,
    L₀(x)=x²+O(x⁴),        h₀(x)=c m² x⁴+O(x⁵).                         (5)

As b−b₀(x)=O(y), (4) gives |b| comparable to |x|². At fixed x
the changes in h,L are O(|b y|)=O(γ). Use x,y,h₀,L₀ again, with b
now linear in x,y,h,L. On each side of zero L₀'' is nonzero and
(h₀''/L₀'')' has strict sign by (5); its leading term is
12c m² x. The preceding argument proves the same O(R α(R)) bound.

The tangent case d_b=0 only requires the power-two upper bound.
All partitions have bounded size; adjusting absolute heaviness
thresholds by that fixed factor completes the upper bounds together
with the general VC upper bound.

## 3. Full-log witnesses

The following lifts apply to each fixed finite strict hard ellipse
table with scores I X²+J Y²+U X+V Y+W, I,J>0. Constants in the
asymptotics may depend on that table. Work first at a simple or
tangent zero and set t=σX, b=σY, h=b²u(t,b) as in (2). The test

    I L+(J−I)h/c +σ(U t+V b)+σ² W

equals σ² times the desired ellipse score up to O(σ³). It is an
affine spherical sign after multiplying by 2/(1+L). The residual
is O(σ³), improving to O(σ⁴) at a tangent zero with d_b=0 because
there d=dₕ h+d_L L. The omitted chart pole is positive for every
score since the coefficient of L is I.

If D has no zero, use an arbitrary chart origin on the circle
instead, setting t=σX, b=σ²Y, h=σ²Y². Both residuals are O(σ²).
Use the score I L+J h+σU t+V b+σ² W, again with positive pole.
This proves the required full-log lifts in every row.

## 4. Inverse-Ackermann witnesses

Begin with a finite strict cubic subgraph table with scores
Y−p₂(X)−a X³ and cost Ω(R α(R)).

**Simple zero with ν≠0.** Use x=σX, y=σ³Y in §1. For
p₂=e₀+e₁X+e₂X² use

    y−σ³ e₀−σ² e₁x−σ e₂ h/c−(a/ν)J.

Because h−h₀=O(x² |y|) and L−L₀=O(|x y|+y²), this is σ³
times the target up to O(σ⁴). The residual is O(σ⁵). For the
same pole as in §3, arrange d_L−a/ν>0 in every column by adding
one common multiple of X³ to all row heights and all cubics.

**Tangent zero with d_b≠0.** First transfer the table to quartic
scores Y'−q₂(X')−a' X'⁴ on positive X'. Set X'=1+ηX,
Y'=η³Y, a'=a/4 and

    q₂(X')=η³ p₂((X'−1)/η)
             −a'[1+4(X'−1)+6(X'−1)²].

The new score is η³ times the old one minus a'η⁴ X⁴, hence has
the same signs for small fixed η>0. Drop the primes and write
q₂=e₀+e₁X+e₂X². Choose the sign of D so d_L>0. With x=σX,
y=σ⁴Y as in (5), use

    y−σ⁴e₀−σ³e₁x−σ²e₂ L−[a/(c m²)] h.

This gives σ⁴ times the quartic score up to O(σ⁵), with residual
O(σ⁸) and positive coefficient of L for small σ. In both cases
the chart labels are distinct for distinct starting rows.

In each lift the coefficients are bounded for a fixed table; normalize
the spherical linear norms to ≤1 by fixed positive factors. A lift
with guaranteed margin ≥c_table σ^k and residual ≤C_table σ^(kp)
works whenever b(γ) is not O(γ^p): take arbitrarily small γ with
b(γ)/γ^p≥C_table/c_table^p and set σ=(γ/c_table)^(1/k). This also
absorbs all fixed chart and basis changes. The nonempty negative caps
give bounded open balls from the stated pole. For the linear lower
bound isolate floor(R) labels on the original circle, avoiding the
pole. This completes the theorem.

## 5. Models and checks

The following chart pairs (a,d) in (1) realize the five rows in order:

    (t,1+L),     (1+L,t),     (1+L+b,t),     (1+L,L+b),     (1+L,L).

They have no shared factor: H does not divide F, and a common factor
D would force F=D E with E a multiple of H (restrict to the circle,
then use the kernel condition), violating independence. The two simple
zeros in the second and third pairs exchange under C↦−C, preserving
the other coordinates. At the origin ν=0 and ν=1 respectively.

Run `python3 -B fixed_kernel.py | diff -u KERNEL-CHECK.txt -` for
exact rational checks of these models, including the two middle-band
lifts. The calculations are finite tests of the constructions, not
proofs of the asymptotic claims.
