# One threshold, with error: a rank obstruction for 3D balls

Put q=p·p and lift a 3D point to the unit sphere in four dimensions:

    x = (2p, 1−q)/(1+q) ∈ S³.

Allow an arbitrary finite set of labelled sites on S³ (even the missing pole).
A trace is γ-separated if it is a strict negative set of an affine functional
a·x+d with ‖a‖₂≤1 and |a·x+d|≥γ **at every site**, 0<γ≤1. Different
traces can use different functionals. In particular we may take any collection
of ball traces admitting these certificates. Let R≥2, k=N/R, and τ be the
least number of original labels meeting each trace of size ≥k.

**Theorem.** There is an absolute c>0 such that if any one quadratic
F on S³ with sup |F|=1 satisfies

    max_i |F(x_i)| ≤ c γ^(5/2),                                        (1)

then, for all γ-separated traces,

    τ ≤ C min{N, R [1+ln min{R, 1+ln(1/γ)}]}.                         (2)

Constants are uniform over the coefficients, including repeated eigenvalues
and singular or near-empty zero sets. One may take c=2^(−32). This is a
pointwise result, not an average over k. Large multiplicities and very large
R relative to the precision are allowed.

The restriction space has dimension 14: multiply F(x(p)) by (1+q)² to
get the span of

    1, p₁,p₂,p₃, p₁²,p₁p₂,p₁p₃,p₂²,p₂p₃,p₃², p₁q,p₂q,p₃q,q².

Indeed the change of homogeneous lift from (1,p,q) to (x,1) is invertible
up to positive scaling; the only quadratic relation on the ambient cone
is the sphere equation. These are Darboux forms, not arbitrary quartics.

**Exact short sites.** Suppose the evaluation matrix of these 14 columns
has rank <14 and the Cartesian data have rational numerators and
denominators of at most B bits. Every ball trace, open or closed, admits
γ=2^(−O(B)) with an absolute constant: strictify on the finite sample,
use the bounded-coefficient rational margin in
[principal §5](../c1-principal-curvature-missing-scale/README.md), then
divide the score by 1+q and use the fixed linear change above. Thus for
**all balls at every single threshold**

    τ ≤ C min{N,R [1+ln min{R,B}]}.

In particular O(log² R) bits still give only O(R log log(4R)) here.
By contrast free 3D sites already achieve the single log with that many
bits, and [the older Darboux result](../c1-darboux-closure/README.md)
for general polynomial bits bounds the *sum* over thresholds. Neither
bound subsumes the other for all B.

**Limit.** The exponent 5/2 in (1) cannot simply be replaced by an
arbitrarily small positive power. For **every fixed β<2**, there are
single-log hard examples with residual o(γ^β) and log(1/γ)=O_β(log² R);
see §4. We do not settle β in [2,5/2). In fact the obstruction at β<2
already uses the square of a linear functional.

## 1. Move the regular sites to only three levels

Write F(x)=xᵀAx+2b·x+d, A symmetric, δ=2^(−32)γ^(5/2), h=γ/8.
On the open geodesic cap of radius h about x_i consider the three levels
−2δ,0,2δ. If one of them has both a strictly lower value and a strictly
higher value on that cap, assign i to one such level. Otherwise put it
in the flat class. A flat site satisfies |F|≤2δ throughout its cap: it
starts in [−δ,δ] and cannot go beyond either outer level. We need not
classify tangencies or assume that a zero set meets every cap.

Fix a nonempty level class. The sign pairs show that one may perturb
its homogeneous symmetric matrix by an arbitrarily small amount so that
the Lorentz operator has simple spectrum and a zero remains within h of
**each** site. Indeed the discriminant does not vanish identically on
symmetric matrices (use distinct diagonal entries in a Lorentz frame);
preserve all finitely many strict signs and join each pair inside the
connected cap. Write L=diag(1,1,1,1,−1) for the cone form on y=(x,1).
The perturbed equation is yᵀMy=0 and the operator is L⁻¹M.

Here and below no height assumption is made on the original sites, scores,
matrix, level witnesses, or its spectral gaps. Round each original x_i to
a dyadic box of diameter ≤h/4, with O(1+log(1/γ)) bits per endpoint.
For each occupied box require **one** spherical zero within 2h of its
center, and use that same zero for all labels in this class and box.
The preceding perturbation proves feasibility. Impose a common M and
simple spectrum; all equations and inequalities have fixed degree. By
[simultaneous sampling §4](../c1-uniform-rational-meridians/README.md)
the common parameters and each local witness can be taken to have
individually bounded algebraic degree and logarithmic height O(B₀),
B₀=1+ln(1/γ). In brief, eliminate one box's bounded local variables at
a time, then sample a common sign cell in fixed dimension: projection
combines a bounded number of coefficients at each of a bounded number
of stages. The number of boxes affects the number of polynomials, not
the maximum height. Finally lift each local witness separately. Include
normalized real or complex eigenframes in the common variables if
necessary. Every label moves <3h in Euclidean distance, preserving
every original sign by its margin. The zeros are auxiliary labels for
a net argument; the output consists of the original sites.

## 2. The single-threshold transfer on these exact sections

We give the details of the change to the earlier integrated argument.
For one such class, write n for its number of labels and r≥1 for a local
inverse fraction. We claim cost O(r[1+ln B₀]) at threshold n/r, for
all affine signs on the new labels. First compress multiplicities.
There are K≤exp(O(B₀)) distinct assigned boxes. If r≥K take one label
per box. Otherwise give a box of mass μ (fraction of n) exactly
ceil(Kμ) copies. The new list length m is at most 2K; every heavy
trace has at least K/r≥m/(2r) copies, and selected copies project
back. In particular 1+ln m=O(B₀) even when n has no such bound.

Here are the geometric inputs from the branch, stated to make the
dependency on earlier written proofs explicit. Use
[real chambers §§1–4](../c1-darboux-real-simple-spectrum/README.md)
and [conjugate chambers §§1–4](../c1-darboux-complex/README.md):
the simple Lorentz spectrum has either all real roots or one conjugate
pair, by signature (4,1). They apply to strict linear signs on the
homogeneous cone, so changing the frame from (1,p,q) to (x,1) is harmless.
Use the chart decompositions there, **before** the integrated net step.

* A query is covered by O(1) included pieces. The preassigned label lists
  have total size O(m), including alternative coordinates, orientations
  and exceptional-annulus boxes. The annuli charged for a query may
  depend on that query, but only constantly many of them are charged.
  Global angular charges are one-sided slices in a common order,
  with bounded exclusive alternation. In axis charts the remaining
  pieces are rectangles, boundary intervals, or, after reflections,

      u≤s≤v,       l<t<f(s),      f(u)=l, f(v)=w, f increasing.

  Endpoints may be included where appropriate. The graphs and inverse
  graphs have bounded comparison complexity, even with clips.
* For every subarc in its assigned coordinates, halfway across the
  horizontal extent the increase is at least η times the total vertical
  increase, η>0 absolute. This is the central rectangle input of
  [principal §§3–4](../c1-principal-curvature-missing-scale/README.md),
  [paired poles §2](../c1-uniform-two-sheet-hyperboloids/README.md)
  and [signed modes §2](../c1-darboux-complex/README.md), and the
  derivative estimate of [long arms §4](../c1-uniform-one-sheet-hyperboloids/README.md).
  In particular we use the coordinates **after** the pole choices; it
  would be unjustified to impose this on arbitrary unprepared arcs.
* Each list has log spread O(B₀) in both axes. In the cited chart
  constructions coordinates are obtained by a bounded number of
  bounded-degree algebraic operations from common parameters and local
  witnesses, including the half-angle coordinates rather than angles.
  Nonzero differences have magnitude between exp(−O(B₀)) and
  exp(O(B₀)), by the bounded-degree root bound. Dyadic normalizations
  of occupied annuli have exponents O(B₀) by the same observation.
  No bound on the precision of the endpoints of query-specific clips
  is required.

For clarity, these inputs give the claimed cost as follows. Work on
each preassigned list with the same absolute threshold a=m/(C₀ r),
C₀ sufficiently large to pay for all pieces of a heavy trace.
Empty obligations can be skipped. We can use a finite collection of
piece traces. Restrict a graph piece to the sampled coordinate hull;
split at its crossings with the top and bottom of that hull and remove
the bottom rectangle up to the new left endpoint height. Retain boundary
lines separately. This costs O(1) pieces, and ensures both extents of
the graph lie within the sampled spans. A nonzero extent smaller than
the corresponding least positive coordinate gap gives a trace on a
single row or column, handled as a rectangle. Constant axes are likewise
immediate. The subarc property survives the clipping.

Handle graph traces of size in [b,2b), b doubling from ceil(a).
First hit axis rectangles of size at least b/4, by the
[rectangle net theorem](https://doi.org/10.1137/090762968) (break ties
preserving unequal orders). On a list of size m' this costs
O((m'/b)[1+ln B₀]), since ln(2m')=O(B₀). In an unhit graph,
the right half of its s interval crossed with the bottom η/2 fraction
of its t interval is an included rectangle, so at least 3b/4 hits
are in the left half or above that bottom fraction. Use the original
open/closed choices on the clipped sides. At least 3b/8 hits are on
one such arm. On the left arm use aligned dyadic s cells of length
between (v−u)/16 and (v−u)/8; on the upper arm use t cells of length
between η(w−l)/16 and η(w−l)/8. Some one cell contains Ω(b) hits.
Mark these, grouping by the actual cell, axis and level. Each label
is available in O(B₀) groups, by the two log spreads.

For the s cells every mark lies to the left of every grouped graph's
right endpoint. At fixed t all slices on this common half-line are
suffixes in s. For t cells all marks lie above every grouped graph's
bottom endpoint; at fixed s the vertical slices are prefixes there.
Bounded graph comparison gives bounded exclusive alternation in the
other coordinate. Thus [marked packing §4](../one-projection-polynomial-nets/README.md)
gives O((m'/b) B₀^O(1)) representatives with pairwise **complete**
overlap below a sufficiently small constant times b, and the local
VC repairs there hit all traces in O((m'/b)[1+ln B₀]) labels. The
global one-sided slices use the same argument with one group. One
uses bounded VC for the actual trace classes, not for arbitrary unions
of marks. All constants are uniform by the fixed chart formats. Summing
over the doubling layers and lists proves the claim, with no factor for
the number of occupied boxes or annuli. The ordinary VC bound also
gives O(r[1+ln r]).

## 3. Flat sites cost only a linear net

This is where a residual band rather than a geometric distance to the
surface is important. Let x be flat. For each unit tangent v evaluate F
on z(t)=((1−t²)x+2tv)/(1+t²). The polynomial

    g(t)=(1+t²)² F(z(t))

has degree ≤4 and absolute value ≤8δ for |t|≤h/4. The exact derivative
formula at zero with step a=h/8 has numerator
g(−2a)−8g(−a)+8g(a)−g(2a) and denominator 12a. Since
g'(0)=4v·(Ax+b), this implies

    λ_x=x·(Ax+b),       e_x=Ax+b−λ_x x,       ‖e_x‖≤24δ/h.
    b·x+d+λ_x=F(x).

In particular e_x is tangent. For flat sites x,y of chord distance s,
symmetry of A gives

    |λ_x−λ_y| s²/2 ≤ 2δ + 48δs/h.                                    (3)

Indeed subtract x·(Ay+b) from y·(Ax+b), and use the scalar equations;
the error products are (y−x)·e_x and (x−y)·e_y. Omitting tangency
would lose a power in this estimate.

If the flat class has diameter <√γ/2, all its sites lie within γ/8 of
the tangent affine hyperplane at one of them, since 1−x·y=s²/2.
Otherwise take a diameter pair. Each site is at distance ≥√γ/4 from
one member. Comparing also the pair itself in (3), with λ₀ the value
at the first member,

    |λ_x−λ₀| ≤ 2(64δ/γ + 384δ/(h√γ)) ≤ 6272 δ/γ^(3/2).

For every flat site we therefore have

    ‖(A−λ₀I)x+b‖ ≤ 6500 δ/γ^(3/2) < γ/1000.

For the matrix M with first four rows [A−λ₀I, b] and last row
[bᵀ,d+λ₀], also |(M(x,1))₅|<γ/1000. Yet ‖M‖op≥1/2 since
(x,1)ᵀM(x,1)=F(x) on S³ and sup |F|=1. A row (u,v) has norm
≥1/(2√5); |v|≤‖u‖+γ/1000 from any flat site, so ‖u‖≥1/10.
All flat sites are within γ/100 of the **same** affine 3-flat.

In either case orthogonal projection into the indicated affine space
preserves every γ-separated sign. On projected labels these are ordinary
3D halfspace tests, with linear strong nets by
[Har-Peled, Kaplan, Sharir and Smorodinsky](https://arxiv.org/abs/1410.3154).
Projection need not map to the sphere. Return the corresponding original
labels. In each of the at most four classes (including §1) use threshold
k/4, skipping classes of size below it. Summing §2 and this linear cost,
and also allowing all N labels or ordinary VC sampling, proves (2).

**A stronger diameter-sensitive variant.** If the flat class defined
using δ has diameter ≥D, 0<D≤1, the proof only needs
δ≤2^(−32)γ²D and D≥√γ/2. If it has small diameter, that diameter
must be for the **flat class**, not the whole sample, to use its tangent
plane. There is no general conclusion at δ proportional to γ² from
this observation.

## 4. Small residual does not suffice below power two

Use the even-even retained table from
[parallel planes](../c1-sharp-data-shells/README.md), **before** the
concentric replacement, with a single copy. To spell out the parameters:
at depth d≥2 put M=2^d, D=4^d, B=4096D², E=B^d, W=64ED².
At level i=0,…,d take aligned lower corners u,w of binary blocks with
widths 2^i,2^(d−i), respectively, on the M by M grid, and keep those
where both block indices are even. Put A_s=[s]_B, T_t=D+[t]_4, reading
binary digits in the indicated bases. With θ=B^i/(16D), V=4^(d−i) and

    a=floor(256D sqrt(T_w²−V²/4))/(256D),

take data and grid-cell tests

    P=(A_u+θa, θ² T_w/E, θ²/E),
    C=(A_s, E T_t, −E T_t²/2),      ρ²=C₂²+C₃².

The integer inequalities and routing proof in the cited note give
N=M(d+3)/4 distinct retained sites, with each cell hitting precisely
its blocks; fewer than N/2 selected sites miss a test of size >N/M.
The absolute powers exceed 1/(4096 D²), and both vector norms are <W.
Take R=M. After dividing P,C,ρ by W call them p,c,r and put
b=r²−‖c‖²=−A_s²/W². Now use the small sites σp, 0<σ≤1 and likewise
scale all centers and radii. In sphere coordinates x=x(σp) the score

    [σ c·x₁:₃ + (σ² b/2)(1+x₄) − (1−x₄)/2] / 2
        = σ² (r²−‖p−c‖²) / [2(1+σ²‖p‖²)]

has linear coefficient norm ≤1. Negate to select the negative side.
Consequently the same witnesses have margin at least

    γ=σ²/(16384 D² W²).

Take F(x)=(1−x₄)²/4, normalized to sup one; its residual is ≤σ⁴.
For a fixed β<2 take σ=2^(−K d²) for a sufficiently large constant
integer K=K(β), since log₂(16384 D² W²)=O(d²). Then σ⁴=o(γ^β),
while 1+ln(1/γ)=O_β(d²). All data, centers and squared radii use
O_β(d²) bits. The actual cost is Ω(R ln R), whereas (2) would
give O_β(R ln ln R). This shows failure for every such β; it uses
no assumption about the true best margin or the true least residual.

**Exact rank 13 is different.** For comparison the double log in
the short-bit upper bound cannot in general be removed. Use the
parabolic cylinder construction of
[one-projection §5](../one-projection-polynomial-nets/README.md)
with the full even-even table of depth e and D=2^e. Its two data
parameters both need O(D²) bits. For an explicit short-bit copy
regime take R=D⁴ and R/(4D) copies translated in x by an integer
gap of O(D²) bits, large enough to miss all other copies, and take
just the unreplicated M=(e+3)D/4 sites per copy. The gap can be
chosen this short since all centers and squared radii have O(D²)
bits by the same quartic transfer. Thus Cartesian B=O(√R), not yet
logarithmic. To get **B=O(log R)** instead take R=2^(D²), keeping
R/(4D) copies and the same gap. The copy translations now cost only
O(D²+log R) bits. Any net paying fewer than M/2 sites in any one
copy misses a test of size >M/D>N/R, so the total lower bound is
Ω(R ln D)=Ω(R ln ln R) in the latter regime. In the first regime
it is Ω(R ln R). These sites have rank ≤13 by the cylinder equation,
and eventually exactly 13, since rank ≤12 has linear nets by the
[rank lemma](../c1-darboux-rank-obstructions/README.md). Rational
separation also gives the matching margin upper-bound regimes.

## 5. A consequence for testing proposed free constructions

Let a union of J tubes of type (1), with different normalized F but
the same γ, cover all except a fraction μ of the sample. Give each
tube an assigned disjoint share of its covered labels. Allocate threshold
k/(2J) to each share and k/2 to the uncovered labels. By (2) in its
uncapped form and ordinary VC nets on the uncovered labels,

    τ ≤ C R [ J(1+ln(1+ln(1/γ))) + μ(1+ln R) ].                       (4)

Thus at γ≥exp(−(ln R)^A), with A fixed, a cost ≥c₀ R ln R forces
a fraction bounded below outside **every** union of up to
c₁ ln R/ln ln R such tubes, for c₁=c₁(c₀,A)>0 sufficiently small
and R large. This includes any fixed polynomial bit budget in ln R
after taking A large enough. In particular, there is also a positive
probability for 14 independent uniform draws of labels to have a
well-separated evaluation matrix: take any fixed basis of the
14-dimensional quadratic restrictions on S³. After fewer than 14
draws a nonzero quadratic annihilates them, and by (4) the next
evaluation row has distance Ω(γ^(5/2)) from their span with conditional
probability Ω(1). Use equivalence of the fixed coefficient norm and
sup norm. Gram–Schmidt gives an absolute determinant Ω(γ^35) with
probability Ω(1); constants may depend on the fixed basis, c₀ and A.
This is a necessary condition, not a sufficient criterion for hardness.

## Scope and checks

This is a written proof building on the branch's cited geometric
decompositions, not an independent formal verification of those results.
The [public preprint](https://arxiv.org/abs/2612.15139) concerns related
ball and ellipse nets and is not being cited for the residual theorem.
The near-surface guarantee uses a **single common spherical frame**
and a uniform signed margin for the traces being tested, not Cartesian
distance to a variety or a bare floating-point singular value.
The unrestricted logarithmic-bit C2 question remains open.

Run `python3 -B check.py | diff -u CHECK.txt -` here. It checks the
flat-cap identities, homogeneous lift ranks, finite signed hard tables,
and residual exponents with exact arithmetic. Finite checks do not
establish the asymptotic net bounds.
