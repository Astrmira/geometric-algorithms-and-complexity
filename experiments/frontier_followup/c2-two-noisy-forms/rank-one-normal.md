# A repeated normal factor, and the remaining constant-line case

This completes the circle analysis for **constant image**. Take
two independent quadratic restrictions vanishing on a round circle
in S³, with joint spherical differential of rank one at every point
of the circle, and with constant projective image line there.
Use the [normalization](rotating-circle.md#1-normal-form-and-exact-second-curve)
and [budget conventions](fixed-kernel.md). Once the circle is
H=B=0, an output combination has zero derivative there. Thus the
pair has the form

    F=H A(C,D)+B E(C,D)+q(H,B),         G=Q(H,B),

where A,E are affine with no common zero on the circle, q,Q are
homogeneous quadratics and Q≠0. Indeed each equation is a sum of
H,B times affine functions; if its derivative vanishes on the
circle both coefficients vanish there and so are in span(H,B).

For each entry (ℓ,β) the worst minimum strong-net cost for R≥2
and residual ≤b(γ) is Θ(R) for b(γ)=O(γ^β), Θ(R α(R)) for
b(γ)=O(γ^ℓ) but not O(γ^β), and Θ(R ln R) otherwise, with all
budget conditions near zero. The middle band is empty if ℓ=β.
The orders hold for all spherical signs with signed margin γ and
also for bounded open balls from a suitable fixed pole per pair.
They impose no relation between R and γ.

## 1. Varying kernel: rank-one Q

Suppose A,E are nonproportional. Definite Q (up to sign) was
treated in [quadratic-scroll §4](quadratic-scroll.md), and indefinite
Q in [indefinite-normal](indefinite-normal.md) and
[flat-contact](flat-contact.md). The remaining Q can be put in
the form H² by an orthogonal change and scaling. Write

    F=H M+B L,     M=A+mH+nB,    L=E+dB,    G=H².

Contacts are the zeros of E on the original circle. If E has none,
look also at L on the two-sphere H=0. A tangent zero means the plane
L=0 meets that two-sphere at one point p.

| Condition | ℓ | β |
|---|---:|---:|
| Any contact, including a flat one | 2 | 2 |
| No contact, tangent zero p with M(p)≠0 | 4/3 | 2 |
| All other no-contact cases | 1 | 2 |

Taking Q=H², examples in order are F=H+B(1−C), F=H(1+D)+B(1−B),
and F=HD+B(1−B). The last two have the same tangent zero B=1.
The second row shows that inspecting **only the original circle**
would give a wrong full-log threshold.

**Bounds common to all rows.** At δ=O(γ²), H is in an O(γ)
slab, giving a linear net. The height-scaled pencil construction
of [quadratic-scroll §4](quadratic-scroll.md) only needs that Q is
quadratic and gives the inverse-Ackermann lower bound whenever
b(γ) is not O(γ²). We use the arbitrary-budget substitution in
[fixed-kernel §4](fixed-kernel.md), the common-error rule from
[rotating-circle §1](rotating-circle.md), and the finite strict
axis-parallel ellipse tables of
[Cao, Xiao and Zhao v2](https://arxiv.org/abs/2612.15139v2).
These tables concern unrestricted ellipses, not the powers here.

**Contacts.** At a nonflat contact the lift in
[indefinite-normal](indefinite-normal.md) has h=O(σ²), F=0 and
margin Ω_table(σ²). Thus G=O(σ⁴), a stronger conclusion than for
two distinct factors. At a flat contact the [displaced cubic](flat-contact.md#6-a-displaced-cubic-gives-the-other-side)
uses h=O(σ³), F=0 and margin Ω_table(σ³), hence G=O(σ⁶).
Both give the full logarithm whenever b(γ) is not O(γ²).
Since there is no middle band, only the ellipse lift and isolated
circle labels are needed.

**No contact.** For δ=O(γ), |H|=O(√γ). At small |B|, compactness
gives |L| bounded below, so |B|=O(√γ). The pencil projection of
[quadratic-scroll §4](quadratic-scroll.md) uses only H²+B²=O(γ)
and F=O(γ), giving O(R α(R)). Away from B=0, |L|=O(√γ).
Only neighborhoods of the zero set H=L=0 need be considered.
If that set is an ordinary circle, normalize this **second**
circle to a great circle. The two independent equations H,L
become its normal coordinates, up to a common projective factor
and a fixed nonsingular linear change. Their squares are O(γ)
and F still has residual O(γ). The differential of F does
not vanish there since B is nonzero and the two normals are
independent. The same projection therefore applies: if the
resulting pencil has proportional coefficients, the projected
rows lie in a single normal hyperplane instead.

In the tangent case B(p)≠0. Use the chart at p with normal h
in the H direction, tangent coordinates x,y within H=0, and
Z=x²+y²+h². Multiply affine forms by (1+Z)/2, denoting the
images of M,B by a,b. Then H maps to h and L to c Z with c≠0
by tangency (L is independent of H as a coordinate). Thus

    |h a+c b Z|=O(δ),        h²=O(δ),       b(0)≠0.                    (1)

If M(p)=0, then a=O(√Z), so Z=O(δ+√(δ Z))=O(δ). This is a
slab at δ=O(γ). If M(p)≠0, first Z=O(√δ), then for
κ=−c b(0)/a(0) we have

    h−κZ=O(δ+Z^(3/2))=O(δ^(3/4)).

This is a slab at δ=O(γ^(4/3)). Each chart-linear slab is a
spherical affine slab by division by the bounded chart multiplier.

**No-contact lower bounds.** A power-one full-log lift always
exists at an original circle point by [quadratic-scroll §4](quadratic-scroll.md):
use t=σX, y=σ²Y, h=σ²Y² and the positive h coefficient for the
second square. In the exceptional tangent case solve the first
equation of (1) exactly. The analytic solution satisfies

    h=κZ+Z(u x+v y)+O((x²+y²)²),    (u,v)≠(0,0).

Indeed h=O(x²+y²) and the linear term comes from −c b/a.
If it vanished, M−M(p)B/B(p) would vanish at p and have zero
differential on the tangent plane of the two-sphere H=0.
Every such affine form belongs to span(H,L) by tangency;
restricting to the original circle would make A proportional
to E, impossible. Rotate x,y to write u x+v y=ρ y with ρ≠0.

Use [flat-contact §6](flat-contact.md#6-a-displaced-cubic-gives-the-other-side)
with t=x, L there replaced by Z, and its h/κ replaced by
(h−κZ)/ρ. This is a linear chart score substitution. The
identical displaced cubic calculation gives margin Ω_table(σ³)
while now h=O(σ²), so G=O_table(σ⁴). The common pole may be any
fixed chart point with small nonzero h and x=y=0 for which
(h−κZ)/ρ>0. For the power-one case choose H>0 instead.
Both choices have nonzero H, sufficient for the height-scaled
inverse-Ackermann witness by the [pole sign choice](indefinite-normal.md).
This proves the table, including arbitrary nonmonotone budgets.

## 2. Constant kernel as well as constant image

Now A,E are proportional (including a zero coefficient). Rotate
to E=0, so |A| is bounded below on the circle. Write

    F=H M+d B²,    M=A+mH+nB,      G=Q(H,B).

The following table uses the multiplicity j of the factor H
in Q, taking j=0 when H does not divide Q.

| Condition | ℓ=β |
|---|---:|
| j=0 | 1 |
| j=1, d≠0 | 3/2 |
| j=2, d≠0 | 2 |
| j=1, d=0 | 1 |
| j=2, d=0, M has no zero on the two-sphere H=0 | 1 |
| j=2, d=0, M has a zero on the two-sphere H=0 | 2 |

In the last three rows F,G share H. Here M cannot vanish on
the original circle, but may vanish elsewhere on H=0. In the
last row the triple set for the shared factor is nonempty
and singular, as in [factors](factors.md).

For j=0 near the circle one has H²+B²=O(δ). Otherwise take limits
of the direction (H,B)/√(H²+B²) with the normal radius tending to
zero and δ/(H²+B²) tending to zero. The limit has H component zero
by F, contradicting Q(0,1)≠0. Hence H=O(δ) by F.
Away from the circle a definite Q excludes the rows, and for
indefinite Q one factor is bounded below, so the other is O(δ).
For a repeated factor write Q=±U², rotating to normal coordinates
U,V. Since j=0, H=aU+bV with b≠0. Write F=H A+q'(U,V).
Here U=O(√δ), |V| bounded below, and B is no longer the second
normal coordinate. Polynomial division by H gives

    F=H(A+L')+k U²

for a linear L' in U,V. Thus A+L'=O(δ) is a fixed affine slab
(or empty for small δ). This proves the first upper bound.

For j≥1 and d≠0 the residual forces B²≤C(|H|+δ). When j=2,
|H|≤C√δ suffices. When j=1, Q=H(a H+b B), b≠0. Away from the
circle one factor is bounded below. Near the circle, either
|H|=O(δ), or B² is comparable to |H| by F and |M| bounded
below. Then |a H+b B| is comparable to √|H| and |H|=O(δ^(2/3)).
The desired powers give slabs in each case.

When d=0 and j=1 there is no triple zero of H,M,aH+bB, since
H=B=0 forces M≠0. For j=2 and d=0 the triple test was given
above. If there is no triple zero, some factor is bounded below
at every point, so linear nets follow at δ=O(γ); otherwise
δ=O(γ²) suffices by H².

For the matching lower bounds use the same power-one lift as in
§1 when the entry is 1. For j≥1 and d≠0 solve F=0 at a circle
point in the usual chart. Then h=c y²+O((|t|+|y|)³), c≠0.
Set t=σX, y=σY; the score I Z+(J−I)h/c+σ(U t+V y)+σ²W
with Z=t²+y²+h² transfers each finite ellipse table with
margin Ω_table(σ²) and G=O_table(σ^(2+j)). The chart pole
is positive by I>0. Finally if j=2,d=0 and H=M=0 at p, take
a tangent direction there killing both differentials. With
the power-one lift centered at p along that direction, H,M
are O_table(σ²), so both residuals are O_table(σ⁴) with
margin Ω_table(σ²). This proves all entries using only bounded
balls from an appropriate pole and the usual VC upper bound.

## 3. Completeness under the circle hypothesis

For clarity, the powers in [shared factors](factors.md) apply
also to arbitrary budgets in this setting. Its upper proof uses
slabs and caps and hence works with arbitrary fixed prefactors
by grouping bounded common errors. For lower bounds, at a
common zero choose a unit tangent direction killed by both
differentials for power one. At a triple zero take a tangent
direction killed by the shared linear factor for power 3/2;
at a singular triple zero take one killed by all three linear
forms for power two. In a chart with that first axis, set
t=σX, y=σ²Y, h=σ²Y², Z=t²+y²+h². The score
I Z+J h+σU t+V y+σ²W transfers any fixed strict hard ellipse
table with margin Ω_table(σ²) and positive chart pole.
The residual is respectively O_table(σ²), O_table(σ³) or
O_table(σ⁴) by Taylor expansion. This yields the arbitrary-budget
logarithmic side without any bit-length condition.

Together with [fixed-kernel](fixed-kernel.md),
[the doubly rotating result](rotating-trichotomy.md) and
[shared factors](factors.md), this exhausts the two projective
line choices under the **everywhere rank-one on a common circle**
hypothesis, not arbitrary pairs of Darboux equations.

Run `python3 -B rank_one_normal.py | diff -u RANK-ONE-CHECK.txt -`
for finite rational checks of the additional singular and regular
models. These are regression checks, not a proof by sampling.
