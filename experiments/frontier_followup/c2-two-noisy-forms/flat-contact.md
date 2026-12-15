# Flat contacts have a distinct full-log threshold, 4/3

This finishes [the indefinite-normal table](indefinite-normal.md).
Keep its fixed pair, hypotheses and definitions. When the contact
set is nonempty and **all** contacts are flat, the missing entry is

    (ℓ,β) = (4/3,2).

Thus for the worst minimum strong-net size over finite labelled
inputs and all spherical margins γ, at threshold N/R, R≥2, we get

* Θ(R) for budgets b(γ)=O(γ²);
* Θ(R α(R)) for b(γ)=O(γ^(4/3)) but not O(γ²);
* Θ(R ln R) for b(γ) not O(γ^(4/3)).

This holds too for bounded open balls from one suitable fixed pole.
The [linear endpoint and middle lower bound](indefinite-normal.md)
already apply. We prove the new upper endpoint and the matching
full-log lift. In particular for F=H+B(1−C), G=HB, the powers 3/2
from a nonflat contact and 1 in the absence of contacts would
**both** predict a wrong transition.

## 1. A thin horn, not just a projection to the circle

Put σ=γ^(1/3), so both equations are O(σ⁴). It suffices to work
as σ tends to zero. Away from H=B=0 the product G gives a slab
of thickness O(σ⁴) in one of its two factors. On compact parts
of the circle away from contacts, H²+B²=O(σ⁴) near the circle
as in [the no-contact proof](indefinite-normal.md), so use the
[quadratic pencil projection](quadratic-scroll.md#4-consequence-for-constant-image-and-definite-normal-form).
We use the [common-error rule](rotating-circle.md#1-normal-form-and-exact-second-curve):
errors O(γ) in a fixed number of common site features with bounded
test coefficients are harmless. Partition the errors into finitely
many cells of diameter sufficiently small compared with γ, restoring
a representative by changing the test constant in each group. This
preserves signs and a fixed fraction of the margin. A slab uses
[linear halfspace nets in three dimensions](https://arxiv.org/abs/1410.3154).

Use the chart at a flat contact, rotating normals as in the table:

    (H,B,C,D)=(2h,2y,1−L,2t)/(1+L),     L=t²+y²+h².

Since the coefficient of B on the circle has a double zero and
the B² coefficient vanishes, up to fixed nonzero factors and the
common chart multiplier the equations are

    h a(t,y,h,L)+e y L,        h(y+u h),                            (1)

where a is affine, a(0)≠0 and e≠0. Move h by O(σ⁴) to set the
first equation exactly to zero by the implicit function theorem.
Locally |h| is comparable to |y|L and |y+u h| to |y|. Thus

    y² L ≤ M² σ⁴,        |y| ≤ √M σ,      |ty| ≤ M σ².                (2)

For |t|≤Kσ, h=O_K(σ³) gives a slab. Reflect t if needed and take
Kσ≤t≤t₀ small, with K a sufficiently large **fixed** number.
We have a horn of width B(t)=Mσ²/t. Set

    a₀(t)=a(t,0,0,t²),     r(t)=−e t²/a₀(t).

Then L=t²+y²+O(σ⁴) since h²=O(y²L), and
h=r(t)y+O(|y|³+y²t²)=r(t)y+O(σ³) by (1),(2).
The affine spherical tests, multiplied by the positive chart
denominator, therefore reduce by the common-error rule to

    P(t,y)=q(t)+(A+D r(t))y+C y²,    q=q₀+q₁t+C t²,                (3)
    |y|≤B(t),     |P|≥cσ³,

with uniformly bounded coefficients (constant traces can be
discarded). Importantly the two square terms have **the same**
coefficient C. Simply dropping C y² for all tests would be wrong.
But if |C|≤σ we can drop it for K large since |C|B(t)²≤M²σ³/K².
The resulting tests are the [quadratic denominator pencil](quadratic-scroll.md)
on rows (t,y/a₀(t)), with denominators in span(a₀,t²).
Their cost is O(R α(R)). We treat |C|>σ below.

## 2. Monotone vertical slices and marking

Here and below a strip is |y|≤B(t) on a t-interval. Suppose the tests
are strictly increasing in y throughout the strip, with positive
derivative, or all decreasing (reflect y). First take a **common**
interval for all tests. On any open interval where a test i has
its root f_i(t) in the strip, consider the restrictions of

    1, t, t²+y², y, r(t)y

to this graph. Their span has dimension at most four by (3).
There is a subdivision into O(1) intervals on each of which a
nonzero linear combination in this span has at most three distinct
zeros. To see this, these functions are analytic and semialgebraic
of bounded format. Choose an independent ordered basis of the span.
All its initial Wronskians are nonzero as functions: for analytic
independent germs one can triangularize Taylor series to distinct
leading degrees, whose Wronskian has nonzero Vandermonde leading
factor. Split at the zeros of those Wronskians, numbering O(1) by
uniform semialgebraic finiteness (derivatives up to order three
are obtained by implicit differentiation). On each open piece
divide by the first basis function, differentiate, and induct by
Rolle: the new initial Wronskians of length m equal the old ones
of length m+1 divided by the first function to power m+1.
Include subdivision points as singletons. The root domain itself,
and the remaining intervals with constant membership on the whole
vertical strip, likewise have bounded complexity.

We use the marked criterion of [38jr §§1–5](../../../notes/38jr_marked_alternations_and_one_sided_repairs.md).
The **full** traces have bounded VC dimension by the five features,
also when intersected with a prefix. In each counting layer order
the copies by t and mark the interval of the subdivision containing
most hits for each test. This retains a fixed positive fraction
of the layer threshold, even after arbitrary reweighting. With a
common interval, five alternating private rows i,j,i,j,i (positive
in the mark, absent from the opposite full trace) are impossible.
Neither mark can be an all-hit interval, as its two hits would
enclose an opposite private row. Equal t cannot supply successive
opposite private rows by nested slices. Over the span of the five
rows, the chart of i is regular and P_j(t,f_i(t)) has signs
+,−,+,−,+, giving four zeros, impossible.

For clarity the fraction 1/8 in 38jr is inessential. For retained
fraction θ≤1/8 a fixed inverse power of two, use trimming q=θk/8,
t'=q/2, copying all rows if needed to ensure integrality. The
trimmed marks have ≥θk/2 rows, and the overlap constant in that
proof is taken <θ/16. Its §§2–4 use only q=2t', overlaps <t'
and a constant lower bound on t'/k. In §5 take the sampling
constant A there large enough that n≤θAn/4 for a single group;
repetitions are ≥θAn/4 so b there can be θ/4. Only constants
in the repair and packing estimates change. Consequently the
cost is O(R α(R)), using uniform fractional weights R/N
on the heavy traces. We will also use this argument for **different**
prefixes, but only after addressing the extra endpoint in §4.

## 3. Individual dyadic cells

On each single cell s≤t<2s (intersect with the horn), the cost is
O(r₀ α(r₀)) at any local parameter r₀≥2. If |C|B(s)²<cσ³/2 drop
C y² and use the quadratic pencil again. Otherwise

    |C| σ ≥ c' s².

Thus if |A|>C₁ |C|σ, the term A dominates D r(t)+2Cy on the
strip for C₁ sufficiently large. Use §2 by sign of A. In the
remaining case the terms involving y are O(|C|σ²). Outside
|q(t)|≤C₂ |C|σ² membership is constant on each of O(1) runs.
The exceptional t set lies in O(1) intervals of length O(σ):
factor the monic quadratic over the complex numbers; t must
be within √C₂ σ of the real part of at least one root.
Hence only O(1) cells of a fixed mesh of spacing σ are needed
**per test**. Inside any such mesh cell replace r(t)y by r(v)y
with v a fixed parameter in the cell. The common error is
O(s σ B(s))=O(σ³) since r'=O(s). This leaves just three
nonconstant features t,t²+y²,y. Take linear halfspace nets
in every mesh cell, plus strides in t order for the runs.
The local costs sum linearly in r₀ by disjointness, using an
absolute threshold divided by a sufficiently large constant
and skipping cells below it.

## 4. A prefix ending in an empty or full band

To avoid paying once per scale for a **single** test define its
balance scale T by

    max(|q₀|,|q₁|T,|C|T²) = |A| B(T),                                 (4)

taking T=0 if A=0. The left side is nondecreasing and positive
at positive T; the right side decreases from infinity to zero
for nonzero A. Call a slice partial if (3) has a zero in the
closed vertical strip, even if that zero changes no row.

For t≥L₀ T and t≥Kσ, the absolute sum of the y terms in (3),
relative to max(|q₀|,|q₁|t,|C|t²), is at most

    1/L₀ + O(σ/t + σ⁴/t⁴).

Indeed use |C|>σ, r=O(t²), and (4). Take K,L₀ large. Thus a
partial slice requires two nonzero monomials of q comparable
within a fixed factor. Since the degrees are distinct, this
happens on O(1) dyadic cells in total. This also proves that
for T≤Kσ there are O(1) cells with partial slices in the
entire horn, including the bounded ratio up to L₀Kσ.

For T>Kσ choose a cutoff S between L T and Λ T with
**no partial slices in [S/2,S]**, where L is arbitrarily
large fixed (≥2L₀) and Λ depends only on L and the preceding
cell bound. This is possible by testing consecutive doubling
bands and allowing an extra band at shared endpoints. Here
we may extend the horn up to ΛT: indeed |C|T³≤M|A|σ² and
|C|>σ imply T=O(σ^(1/3)) uniformly. Choose K sufficiently
large after L,Λ, using the same preliminary cell bound.
The main trace for this test is now its actual membership
**restricted to t≤S**, empty thereafter. Beyond S, or for
tests with no main trace, partial slices occur on O(1) cells
per test. The remaining all-hit portions have O(1) runs by
semialgebraic finiteness.

Throughout the prefix the derivative in y has the sign of A.
In fact, using (4), |C|>σ and T>Kσ,

    |D r(t)|/|A| = O(Λ² σ/T),      |C| B(Kσ)/|A| = O(K^(−4)).

So apply the marking in §2 to the main traces, separating signs
of A. Consider i,j,i,j,i as there. The first four rows are before
both cutoffs, so if the fifth is also there we are done. Otherwise
put s=S_j. The fourth row is at t<s/2, because j's marked interval
is partial. The last row is at t>s. Thus i has a root in the strip
throughout [s/2,s], and s≤S_i. We show the two root functions cannot
have three crossings before s. This extra check is essential:
cutting arbitrary monotone tests at unrelated times does not
preserve the marked exclusion.

Write x=t/s and z=y/B(s). Dividing by A_k B(s), for k=i,j, gives

    Q_k(x)+(1+u_k(x))z+v_k z²,     Q_k=q_k(sx)/(A_k B(s)),
    u_k=D_k r(sx)/A_k,             v_k=C_k B(s)/A_k.

The maximum absolute coefficient norm of Q_k is ≤Λ³ by
s≤ΛT_k and (4), and that of Q_j is ≥L since s≥L T_j.
Uniformly on [0,1], the C² norm of u_k is O(Λ²/K) by the
same estimate as above (r has a double zero and bounded
second derivative); |v_k|=O(K^(−4)). On [1/2,1], the i root
has |z|≤2, so |Q_i|≤4 there. By interpolation at 1/2,3/4,1
its coefficient norm is bounded by an absolute constant.
Choose L larger than twice that constant.

As K increases the two scaled equations have root branches
on [0,1] uniformly close in C² to −Q_k, by the implicit
function theorem on this compact coefficient set (Λ is fixed).
Equivalently use the branch −2Q_k divided by
1+u_k+√((1+u_k)²−4v_k Q_k). Any in-strip root on the original
prefix belongs to that branch: its vertical derivative after
division is positive, which distinguishes the two roots.
The branch difference cannot have three distinct zeros on [0,1]
for sufficiently large K. Otherwise a subsequence would converge
in C² to a nonzero quadratic of degree at most two with at least
three zeros counting multiplicities, by Rolle even if roots
coalesce. But the first four rows give three such zeros by the
alternating signs of P_j(t,f_i(t)); at those zeros both roots
are in the strip. This contradiction completes the marked proof.

## 5. Assembly

A heavy test has, up to a constant threshold loss, a heavy main
trace, an all-hit run, or heavy membership on one dyadic cell by
§4. Include strides for runs, the §4 main nets, and §3 nets on
every cell of size n_s at least the reduced absolute threshold
k'=N/(C₃R), using local parameter max(2,n_s/k'). Their total
is O(R α(R)) since ∑ n_s≤N and the argument of α increases by at
most a constant factor. There is no bound on the number of dyadic
cells and no relation required between R and γ.

## 6. A displaced cubic gives the other side

In (1) the leading term of h is κ y(t²+y²), κ=−e/a(0)≠0.
Take a finite strict hard ellipse table from
[Cao, Xiao and Zhao, v2](https://arxiv.org/abs/2612.15139v2),
with scores I X²+J Y²+U X+V Y+W, I,J>0. By one common vertical
compression ensure J>I for every column. Fix η>0 sufficiently
small for this table, set

    t=σηX,    y=σ(1+ηY),

and solve the first equation in (1) exactly. The residual in
the second is O_table(σ⁴). Use the chart score

    λσ(L−2σy+σ²) + μ(h/κ−3σ²y+2σ³)
      + σ²η[U t+V(y−σ)] + σ³η²W,
    λ=(3I−J)/2,        μ=(J−I)/2>0.

Dividing by σ³η² gives the desired score plus
μηY(X²+Y²)+O_table,η(σ), since the Hessian of y(t²+y²)
at (0,1) has diagonal (2,6). Choose η then σ to preserve
all signs. Coefficients are bounded for each table; the margin
is Ω_table(σ³). All scores are positive at any one fixed chart
point with h/κ>0 for small σ. This is also an available pole
for the middle lift by [the sign choice there](indefinite-normal.md).
Thus the lifts give bounded open balls from a common fixed pole.
Apply the [arbitrary-budget substitution](fixed-kernel.md#4-inverse-ackermann-witnesses)
with exponents 3 and 4. The ordinary VC upper bound gives the
full-log order. The middle-order input 38jr is a branch theorem,
not attributed to the public unrestricted ellipse preprint.

Run `python3 -B flat_contact.py | diff -u FLAT-CHECK.txt -`
for finite arithmetic checks; they do not replace the asymptotic
argument. The result does not address logarithmic-bit coordinates.
