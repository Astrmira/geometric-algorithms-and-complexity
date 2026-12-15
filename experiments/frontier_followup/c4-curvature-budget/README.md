# C4: the sharp curvature budget for a prescribed scale law

Fix 0 < λ < 3, μ ≥ 0. Consider all translates of axis-parallel ellipses

    a(s)=exp(g(s)+s),    b(s)=exp(g(s)−s)

on a log-aspect interval of length ≤1. The scale law is prescribed;
the centers and planar data are unrestricted. One can further restrict
s to any subset for all upper bounds. A primal strong 1/R-net on n
points selects input points meeting every ellipse with ≥n/R points.
A dual net on n ellipses selects input ellipses covering **all planar
points** of depth ≥n/R. R≥2; allow open and/or closed tests.

**Theorem.** Among laws g of class C^{2,1} (Lipschitz second derivative)
with |g′| ≤ λ and |g″| ≤ μ, every fixed law has linear primal nets,
and equivalently every fixed law has linear dual nets, exactly when

    μ ≤ μ*(λ) := 6 − 2λ²/3.

* For μ < μ* the constants are uniform in λ,μ in the sense that
  only their values are needed. In fact C^{1,1} with the second
  derivative bound almost everywhere suffices.
* At μ=μ* the constants can additionally depend on Lip(g″). No
  third derivative at a resonant endpoint is required. We do not
  settle equality for arbitrary C^{1,1}.
* For every μ > μ*, **one fixed C^∞ law on one short interval**
  realizes every finite strict cubic subgraph table. For this same law
  the worst orders are Θ(R α(R)) primal, Θ(R log(2+α(R))) dual.
  The lower witnesses can be confined to arbitrarily short endpoint
  neighborhoods. The samples may change with R.

Thus for |g′|≤1 the exact class threshold is **16/3**, compared with
the earlier sufficient budget 1 in [the fixed-scale note](../c4-fixed-scale-curves/README.md).
This is a worst-over-laws threshold, not necessity for each law.
One-sided g″≤μ with any fixed finite lower bound gives the same
upper conclusions (replace absolute derivative budgets in constants).
λ=0 is exceptional and trivial: g must be constant. For λ≥3
the analogous threshold is 0. Indeed every positive μ permits
the same counterexample by taking 0<r<3 close enough to 3 in
§5. If μ=0, g is affine. Slopes of magnitude <3 are covered
by the strict case for a smaller λ. At magnitude ≥3, A and B
are monotone in the same direction, one strictly so and the
other possibly constant. The product identity in §2 directly
excludes three crossings (the three chord slopes cannot all
vanish), and the same local counting works with one color.

For λ>0 the theorem classifies the statements “every law has a
linear bound” on the two sides separately; it does not assert
that the two sides are equivalent for each individual law.

The endpoint issue is real: the local curvature gap can vanish and
its relative variation need not become small under subdivision.
We use a **guarded two-column cut** in the intrinsic shape coordinates
of [38ad](../../../notes/38ad_finite_shape_thresholds.md).
The secant may be arbitrarily biased up to a fixed balance constant,
not just in the middle third. [38hk](../../../notes/38hk_terminal_slopes_and_balanced_shape_laws.md)
uses three columns for a related balance condition in coordinates
involving the vertical center; that condition is not imposed here.
Unlike [the joint carrier theorem](../c4-joint-moduli/README.md),
no derivatives of a carrier, or even a carrier, are available.

## 1. The intrinsic balance condition, including equality

Within a unit bin normalize by a common diagonal change of coordinates
using one shape. This just shifts s and g by constants. Swapping axes
replaces g(s) by g(−s), preserving all derivative budgets. Thus
normalized semiaxes and their inverses are bounded in terms of λ.
Write

    A=e^(2s−2g/3),  B=e^(−2s−2g/3),   U=−B′/A′=e^(−4s)(3+g′)/(3−g′).

A′, −B′, U are bounded above and below by positive constants.
For two distinct parameters,

    S = −(B₂−B₁)/(A₂−A₁)

is the A′-weighted mean of U between them. We claim that U is
nonincreasing and for some fixed δ>0,

    S = w U₁ + (1−w) U₂,                  δ ≤ w ≤ 1−δ.       (1)

This also suffices locally on parameter intervals of a fixed positive
maximum length. An interval with U constant meets (1).

Indeed, almost everywhere,

    −U′ = 6U/(9−g′²) · (6−2g′²/3−g″).

In the strict case −U′ is between positive constants. In the equality
case write H=Lip(g″), m=μ*>0, q=λ−|g′| and

    h = 6−2g′²/3−g″ = (m−g″) + (2/3)(λ+|g′|) q ≥ 0.

Here h is Lipschitz with constant K=H+4λm/3 (use the corresponding
larger derivative bound for a one-sided budget). On an interval I
of length l≤1 there are two cases. If min h ≥ m/4, its middle half
carries a fixed fraction of its integral. Otherwise take I so short
that Hl ≤ m/4. Then g″ ≥ m/2 throughout I, and at every point of
its middle half the bounds −λ≤g′≤λ imply q≥ml/8 by integrating
toward both endpoints. Thus on the middle half,

    h ≥ max{min_I h, λml/12},           max_I h ≤ min_I h + Kl.

Again the middle half carries a fixed positive fraction of the total,
uniformly. This argument includes an endpoint where |g′|=λ and
g″=m simultaneously. The same middle-mass property holds for −U′
by bounded positive multipliers. Integrating U against A′, the
differences from the two endpoint values are each at least a fixed
fraction of the total drop: every unit of drop in the middle half
has at least a fixed fraction of the A′-mass on either side. This
proves (1), also after a coordinate swap.

## 2. A local crossing estimate independent of the data

Group nearby centers and parameters and use a short upper-arc
chart, after axes swaps and reflections as necessary. Here all
tests are y < f(x) (or all ≤), with

    f(x)=k+b sqrt(1−((x−h₀)/a)²).

All arcs are defined on the same x-interval I with uniformly bounded
slope and −f″ bounded above and away from zero. Only the window
where the lower arcs are strictly below all data is used. Constants
below are uniform by working on short charts with the bounds just
stated. For a pair with three distinct intersections r₁<r₂<r₃,
necessarily the two shapes are different unless the curves coincide:
translates of one shape reduce to circles. With m_ij denoting the
three chord slopes, one has

    S = Σ_{i<j} w_ij m_ij²,    Σw_ij=1,    w_ij≥c>0.           (2)

In fact the area-preserving diagonal map diag(e^(−s),e^s) sends
the three points to a triangle of circumradius e^g. The squared
transformed chord lengths are (r_j−r_i)² e^(2g/3)(A m_ij²+B).
Using the product of side lengths equals four times area times
circumradius, the products of the three factors A m_ij²+B agree
for both shapes. Subtract their logarithms and apply the mean
value theorem to each log; the reciprocal weights are uniformly
comparable. This proves (2). In particular slopes on both arcs
must be bounded away from zero and have a common sign when I is
short: S is bounded below, and on either arc all chord slopes
and derivatives differ by O(|I|). If this is impossible, no
alternating private quadruple can occur.

Take alternating private members at x₁<x₂<x₃<x₄ of E,F,E,F;
private means **inside the actual test of one and outside the
actual test of the other**. Then D=f_F−f_E has signs −,+,−,+.
Let σ be minus the common sign of the slopes. We claim

    σ(A_F−A_E)<0,        σ(U_F−S)≥0,       σ(S−U_E)≥0.          (3)

To check the first sign, put v=f′, L=A v²+B. Directly,
f″=−L^(3/2) and f‴=3v A L². Since D′ and D″ have zeros,

    ||D′|| + ||D″|| ≤ (|I|²+|I|) ||D‴||,

with supremum norms. Reading L from f″ gives uniformly
D‴=3v_E L_E²(A_F−A_E)+O(|I| ||D‴||). Absorb the error to get
||D‴||=O(|A_F−A_E|); shorten I once more to fix its sign.
A positive third divided difference at the four witnesses forces
D‴ positive somewhere. This proves the first sign; monotonicity
of U gives the other two. Also **five private alternations are
impossible** by applying the first sign to both quadruples.

Give each label H anchors l_H≤r_H enclosing its marked members.
Require that for an alternating marked private quadruple as above

    x₁<l_F≤x₂<x₃≤r_E<x₄,

and allow the three crossings in the successive gaps to be chosen
with r₁≤l_F and r₃≥r_E (here numeric subscripts denote crossings).
This follows if F has a private member at or before l_F, and E one
at or after r_E: five alternations are impossible. Write d_H=r_H−l_H.
Use only the first θ-fraction of each span for now, 0<θ<1/4.
Then r₁,r₂ and both left anchors are in [l_E,l_E+θd_E], while
r₃≥l_E+d_E and r₃<x₄. Put e=r₃−l_F. Thus

    e ≥ (1−θ)d_E,      x₂−l_F ≤ θd_E,      x₄−l_F > e.

For H=E,F define κ_H=f_H′(l_H)². There are constants 0<c<C
independent of θ small enough such that

    c e ≤ σ(S−κ_H) ≤ C e.                                     (4)

Indeed on either graph (f′²)′ has sign σ and magnitude between
two positive constants. The short chord slope is within O(θe)
of f′(l_H); each long chord slope differs from f′(l_H) by
the average of the slope change along an interval from within
O(θe) of l_H to l_H+e+O(θe). By the bounds on −f″, this average
is negative with magnitude comparable to e. Squaring changes its
sign according to σ and preserves comparability. Apply (2), taking
θ sufficiently small to absorb the short chord's possible error.

## 3. A single terminal cut for a possibly biased secant

For the first θ-bin color each mark according to

    T_H=σ_H (U_H−κ_H),       σ_H=−sign f_H′(l_H),

distinguishing T_H≤0 from T_H>0, and in the positive case
distinguishing the two sides of the cut

    l_H + δ T_H/(4C).

Here C is increased if necessary in (4). For an alternating pair
both signs σ_H equal σ. By (3) and (4), T_F≥ce. So in a same-color
alternation both T's are positive. Equation (1) now gives

    δ T_F ≤ w T_E+(1−w)T_F
          = w σ(S−κ_E)+(1−w)σ(S−κ_F) ≤ C e,

taking w for E. The cut on F is at distance in [δce/(4C),e/4]
from l_F. Choose θ so small that θ/(1−θ)<δc/(4C). The two marked
F occurrences straddle that very cut, a contradiction. It is
essential that the endpoint **farther in the direction of the
secant change** is F, the label with the long return. This is
why an arbitrary order of the two endpoint thresholds would not
suffice for the argument.

Reflect x and exchange the labels for the last θ-bin. Divide the
remaining middle into relative bins of width at most θ/2. In one
middle bin an alternation would give x₂−x₁>θd_F but
x₃−x₁≤θd_E/2, and x₄−x₃>θd_E but x₄−x₂≤θd_F/2. Impossible.
Zero-span labels need one color only and cannot alternate twice.
We have obtained a constant number of colors with **no same-color
private ABAB**. Each label uses each color in one consecutive
piece of its marked list. Endpoint tie choices may be fixed
arbitrarily but consistently.

## 4. Globalizing without a union-complexity assumption

After normalization, partition centers in a small fixed mesh and
parameters into sufficiently short intervals. Per group of labels,
all ellipses have bounded diameter and are close to one template.
Partition its enlarged bounding box into a bounded number of small
squares. On each square either membership is constant across the
whole product or the local graph conditions of §2 hold, including
a uniform gap above the lower branch. To see this, at a template
boundary point the normalized gradient is bounded away from zero;
choose the graph coordinate by its larger component and reflect
outward. The graph bounds persist on a fixed neighborhood by
compactness of normalized shapes and boundary positions. Away
from those neighborhoods the sign persists. Take the meshes small
enough; there are uniformly boundedly many parameter intervals,
and each point belongs to O(1) enlarged boxes **over all groups**.
Physical translations are unrestricted. Separate open and closed
families. For a finite problem strict comparisons within either
family can also be arranged by one common small scaling (adding
a constant to g) before choosing charts; point ties can be broken
by small perturbation. One may first keep just one query per trace
or one dual point per realized pattern.

**Primal on a square.** On n local points, use a doubling layer of
trace sizes [k,2k). Take a maximal family of representatives with
pairwise intersections <t=ceil(ζk), for sufficiently small fixed ζ.
Remove t members at each end in x-order from each representative,
and use the extreme remaining members as anchors. Every guard list
contains a private member against every other representative.
Take all remaining members as marks. At least k/(2b) marks of one
color remain per representative, b the total number of colors, for
k sufficiently large. Choose that color for the representative.
For N representatives assigned one color, the
[ordered sweep, §1](../c4-fixed-scale-curves/README.md) gives

    Nk/(2b) ≤ n+(6t−3)N.

It uses marked versus **full** intersections <t and forbids exactly
the private ABAB proved above. Taking ζ<1/(48b) and k large gives
O(n/k) representatives, including all colors. In each representative
a constant-size local VC net at relative threshold ζ/2 hits every
neighbor intersecting it in ≥t sites; the VC bound follows from
the (x,y,x²,y²) lift. Maximality covers all ranges of this layer.
For bounded k take all points. Summation over doubling layers gives
O(n/k) cost for all sizes ≥k.

**Dual on a square.** In any subfamily of n ellipses take one
ordered witness per distinct depth-k pattern, k≥1. Each adjacent
pair of patterns differs both ways. Choose one exclusive label
on each side. Sampling labels independently at rate 1/(2k) yields
these two labels and no other from their union with probability
Ω(k^(−2)). Each success gives a different adjacent transition of
the ordered singleton word (keep only witnesses with exactly one
sampled incident label). Use each label's first and last singleton
occurrences as anchors: these are private automatically. Decorate
letters by §3's colors and compress adjacent repeats. No ABABA is
possible, since two different base letters are private and two
decorations of one letter occur in disjoint consecutive pieces.
Each color projection after compression is ABAB-free. Therefore
the word is linear in the sampled alphabet: greedily partition
into maximal distinct-letter blocks. At a block join the last
letter B of the preceding block must be first or last in the
word; otherwise with A the repeated letter starting the next
block one gets BABAB. Hence linearly many blocks. Each color
projection loses at most one letter per nonempty block join
on compression and has compressed length at most twice its
alphabet size by the elementary order-two bound. Sum over
the bounded number of colors.

Taking expectations gives O(nk) depth-k patterns, thus O(nl²)
patterns of depth at most l≥1 hereditarily. This implies O(n/k)
dual net cost for threshold k by
[Mustafa–Dutta–Ghosh, Theorem B](https://lipn.fr/~mustafa/Research/Papers/simpleproofepsnets.pdf#page=2),
as in [the joint-moduli note §3](../c4-joint-moduli/README.md).

**Summing.** Write K=n_global/R. For primal a heavy ellipse has
≥K/J members on one of its group's at most J squares. Sum the
local costs at this absolute threshold: total local point count
is O(n_global) by bounded box overlap. For dual a deep point sees
labels from at most D groups (including boundary types), and is
covered to depth ≥K/D by one of them. Sum the individual group
costs over the bounded number of squares per group at that
absolute threshold, using that group sizes sum to n_global.
Skip thresholds above the local population and round other
thresholds up. Both costs are O(R). This avoids inferring
global union complexity from within-group bounds.

## 5. Sharpness above the budget

Take 0<r<λ so close to λ that 6−2r²/3<μ, choose c with
3 tanh c=r and for s in a short right neighborhood of zero set

    g₀(s)=(3/2)log cosh(2s+c),
    g(s)=g₀(s)+exp(−1/s²) sin(1/s²),       g(0)=g₀(0).

The perturbation is flat at zero; the two strict budgets persist
on a short closed interval since g₀′(0)=r and g₀″(0)=6−2r²/3.
For v=exp(c) the unperturbed L=A v²+B equals 2exp(c), so the
upper graphs with prescribed slope v and height 0 at the origin
have common second derivative K<0 and third derivative
M(s)=3v A L² with M′ bounded below by a positive constant.

For clarity we give the adaptation of
[38ae](../../../notes/38ae_one_smooth_shape_curve_contains_all_cubic_traces.md).
Take any finite strict table y_i<P_j(x_i), with
P_j(x)=a_j x³+b_j x²+c_j x+d_j. Let t↓0 and ρ=t².
At slope v choose nominal parameters with M(s_j)=M(t)+6ρa_j.
They are t+O(ρ). Around each, find two successive opposite
extrema of the sine factor within O(t³), by its phase derivative.
On that intervening interval vary the actual parameter, prescribing
height ρl³d_j and slope v+ρl²c_j at zero by translation. Choose
l>0 so tiny that l=o(ρ) and ρl is little-o of the minimum of
exp(−1/s²) over these intervals. The resulting second derivative
is K exp(−(g−g₀))+O(ρl²), hence attains K+2ρl b_j. At that
choice the third derivative is M(t)+6ρa_j+o(ρ). With f_* the
unperturbed reference at t, evaluate the actual graphs at lx_i
against f_*(lx_i)+ρl³ y_i. Taylor's formula gives the prescribed
strict table because the fourth derivatives are uniformly bounded
and l⁴=o(ρl³); the lower arcs stay strictly below the data.

The [full-cubic lower tables](../../../notes/38jn_formal_proof_and_second_moment_for_full_2b.md)
and [dual transposition](../../../notes/38jo_transposed_tables_and_sharp_dual_nets.md)
therefore apply. The bounded-bin upper orders follow from
[129](../../../notes/129_uniform_ellipse_aspect_bound.md) and
[130](../../../notes/130_uniform_dual_ellipse_aspect_bound.md)
after a common diagonal normalization. The same g works for all
finite tables, not just one g for each R. This also shows why the
strict-side C^{1,1} budget cannot be increased past μ*.

## 6. Beyond one bin and scope

Under the linear-side hypotheses, let M count occupied unit bins
of s in an arbitrary interval, with the same uniform budgets.
For |g′|≤λ<1, the dual and primal statements of
[the fixed-scale note](../c4-fixed-scale-curves/README.md) now
extend to these curvature budgets: for arbitrary prescribed
palettes the dual order is Θ(R min{M,1+ln t,1+ln R}) with
at most t axis-parallel center lines (∞ allowed). Without the
line restriction the primal order is Θ(R [1+ln M]) for
M≤1+ln R. Indeed §4 already supplies O(M n/k) primal
representatives for an absolute threshold up to constants:
use one layer per square and take the maximal family **globally**
in a layer, assigning each representative a square with ≥k/J
members, reducing ζ correspondingly before the local sweep.
Apply the global sampling and repair argument of that note §4,
and its unchanged lower constructions (which use only the
first derivative gap). In the dual, use the binwise relative
threshold and the independent center-line and VC bounds as there.
The large-M primal gap is **not** resolved.

The [earlier preprint](https://arxiv.org/abs/2612.15139) is
background, not a source for this threshold. No claim is made
about free 3D simultaneous samples. Run
`python3 -B check.py | diff -u CHECK.txt -` with assertions on.
The checks use exact fractions for 108 actual ellipse pairs
through three rational circle points, enclose intrinsic secants
by rational bisection, then stress the terminal cut algebra with
assigned endpoint values satisfying (1) and (3), not a claim
that every assignment comes from a common scale law. They also
exercise the endpoint estimate on piecewise-linear g″ examples.
These are controls, not a formal proof of the asymptotic results.
