# C4: an exact joint regularity threshold for a fixed carrier and a fixed shape law

Fix an integer m≥3 and 0<β≤1. On a compact interval of log aspects s
take one shape per aspect, with semiaxes

    a=exp(g(s)+s),   b=exp(g(s)−s),   g ∈ C^{1,β}.

Translations are arbitrary. Fix a compact regular C^m parametrized plane
arc Γ (regular means nonvanishing velocity). No embeddedness, definability or curvature condition is required.
Functions may be extended a little beyond their parameter intervals.
Use n finite labels and R≥2. In the primal direction select input points
of Γ hitting every allowed ellipse containing ≥n/R points. In the dual
direction select input ellipses covering every point **on Γ** of depth
≥n/R. Open, closed, and mixed conventions are allowed.

**Theorem.** In each line the inequality is necessary and sufficient
for **every fixed pair** (Γ,g) in the indicated class to admit O(R)
strong nets, separately in each direction:

| Class | Threshold |
|:--|:--|
| No additional restriction | β(m−4) ≥ 2 |
| Γ nowhere tangent to a coordinate axis | β(m−3) ≥ 1 |
| No restriction on Γ, but \|g′\|∞ < 3 | β(m−3) ≥ 1 |

The upper constants can depend on the pair. Equality is included.
Below each threshold there exists **one fixed pair** giving the full
bounded-bucket worst orders Θ(R α(R)) primal and Θ(R log(2+α(R)))
dual for all R, where α is inverse Ackermann. The same pair works in
both directions; both lower witnesses can be taken in arbitrarily small
endpoint neighborhoods with strict inequalities. Sites and queries can
be reselected for each R. In rows two and three one counterexample
meets both extra restrictions, even with arbitrarily small sup |g′|.

For example C^{1,1} shape laws require C^6 in the unrestricted class
(C^5 can fail), whereas C^4 suffices away from axial resonance
(C^3 can fail). For both failures the constructed shape law can
even be C².
A fixed smooth arc and a fixed smooth shape law **together** always
give linear nets, even with flat contact and infinite oscillation.
Neither alone does: compare [the fixed-carrier result](../c4-convex-ellipse-carriers/README.md)
and [38ae](../../../notes/38ae_one_smooth_shape_curve_contains_all_cubic_traces.md)
with [the cubic bounds](../../../notes/38jo_transposed_tables_and_sharp_dual_nets.md).
This concerns two restrictions on a *pair*, not a criterion on the
carrier alone, and not uniformity over different laws or carriers.
The previously treated [small Lipschitz constant](../c4-fixed-scale-curves/README.md)
on g′ is **not** assumed.

## 1. Local reduction and identification by derivatives

It suffices to handle finitely many rectangular patches in the product
of the arc and the three ellipse parameters. Indeed centers that reach
the arc lie in a fixed compact box. A finite open product cover can be
refined into a finite grid of parameter boxes, each inside one patch,
by a Lebesgue number. Choose one parameter per point. In either
orientation a heavy trace has a relatively heavy part in one input box.
Take the union of the local nets. Mixed boundaries can be separated in
the same manner. For infinite query sets retain one query per different
trace when necessary.

Off contacts the incidence is constant locally. At a boundary contact
with nonparallel tangents, the defining function along the arc has
nonzero first derivative, so the traces are intervals locally. At any
tangent contact, swapping axes and reflecting if needed, take a local
upper graph f of the ellipse and a C^m graph h of Γ. Membership here
is h<f (or h≤f), strictly above the lower branch. Swapping sends s
to −s and reflects the argument of g. If any derivative through m of
f−h is nonzero at the base contact, Rolle's theorem gives at most m
zeros throughout a product neighborhood, so traces are unions of O(m)
intervals. Such traces have linear nets in both orientations: in the
primal take evenly spaced points, and in the dual split the ellipses
into intervals and repeatedly cover the leftmost uncovered heavy
position by the incident interval reaching farthest right. Its ≥n/R
incident intervals cannot be charged again. Finite test sets suffice
and endpoint ties cause no problem.

At a remaining contact, on an arbitrarily short common x-window I,
we have, uniformly in the local parameters,

    |(f−h)^(m)| ≤ η,                                      (1)

for any prescribed η>0 after shrinking. Also h is strictly concave
since h'' agrees with f''<0 at the base. We can split I into two
monotone subarcs. All constants C below are fixed on an initial small
neighborhood, independent of subsequent shrinking and η.

Write v=f′, L=A v²+B, A=exp(2s−2g/3), B=exp(−2s−2g/3).
On any common upper chart direct differentiation gives

    f''   = −L^{3/2},
    f'''  = 3v A L²,
    f'''' = −3A L^{7/2} −12v² A² L^{5/2}.                 (2)

Consider two arcs E,F with three distinct intersections in I. Put
D=f_E−f_F, Δ=|A_E−A_F|. Since D′,D'' each have a zero, (2) gives

    ||D′||∞+||D''||∞ ≤ C |I| ||D'''||∞
                      ≤ C' |I| (Δ+||D′||∞+||D''||∞).

Here and below |I|≤1, L is read from f'', and norms are on I. Hence
the left side is O(|I|Δ). At fixed v,L the fourth derivative in
(2) is strictly decreasing in A with derivative bounded away from
zero. Away from v=0 the third derivative similarly identifies A.
Absorb the O(|I|Δ) error, obtaining at **every** x in I

    Δ ≤ C |D^(d)(x)|,     d=4 generally, d=3 if v stays off 0.   (3)

Use p=2 when d=4 and p=1 when d=3. If Δ=0 the two graphs coincide
in the three-intersection case and cannot have strict alternating
winners.

## 2. A cut with a quantified cost of crossing

For three common points with increasing abscissae r₁<r₂<r₃ let
m_ij be their three actual chord slopes. As in
[38ad §1](../../../notes/38ad_finite_shape_thresholds.md), one has

    ∏_{i<j}(A_E m_ij²+B_E) = ∏_{i<j}(A_F m_ij²+B_F).

Indeed diag(exp(−s),exp(s)) preserves the triangle area and maps
it to one of circumradius exp(g). Use the side-product formula for
circumradius and cancel the abscissa differences. If Δ>0 this implies

    u = −(B_E−B_F)/(A_E−A_F) = Σ_{i<j} w_ij m_ij²,          (4)

where the weights sum to one and are bounded below by a positive
constant. Subtract the log products and apply the mean-value theorem
to log on each pair of positive factors; the resulting reciprocal
factors are uniformly bounded above and below.

If A′=0 at the base, B′≠0 there, and (4) is impossible locally
by bounded chord slopes and the mean-value theorem. Otherwise set

    U(s)=−B′(s)/A′(s),      T(s)=sqrt(max(0,U(s))).

Since A′ is bounded away from zero and U is β-Hölder, (4) gives

    |u−U_E|+|u−U_F| ≤ C Δ^β.                              (5)

If U at the base is different from the squared contact slope, (4)
is again impossible locally. Notably, at a horizontal contact with
|g′|<3 we have U>0. In any patch with three intersections excluded,
no four exclusive members alternate, by continuity. Such a patch
needs no trimming or splitting in the next step.

In the remaining patches, for each arc cut the full upper graph at
the horizontal tangent and at slopes ±T. The four pieces are called
left/right and inner/outer (inner has |v|≤T). Ties are assigned
consistently. For a piece let c be its cut at slope of magnitude T,
possibly outside I. Consider four increasing exclusive marks
x₁<x₂<x₃<x₄ of E,F,E,F, with each mark on the **same named piece**
of its own ellipse. Reflect x if necessary and relabel so both are
on right pieces. Three intersections r_i lie in successive gaps.
On the right, −v is increasing with derivative at least κ>0, even
up to c outside I (the entire ellipse has −f''≥b/a²).

* Outer: set x=x₁, y=x₂, H=E, J=F. All −m_ij exceed T_E
  by evaluating on E; specifically −m₂₃ exceeds T_E by at least
  κ[(x₁−c_E)+(x₂−x₁)], and exceeds T_F by at least κ(x₂−c_F)
  by evaluating on F.
* Inner: set x=x₄, y=x₃, H=F, J=E. All −m_ij are positive
  by evaluating on E to the right of x₁, and below T_F by evaluating
  on F to the left of x₄. In particular T_F−(−m₁₂) is at least
  κ[(c_F−x₄)+(x₄−x₃)], and T_E−(−m₁₂) is at least κ(c_E−x₃).
  A nontrivial inner piece requires positive U.

Put W=|x−c_H|+|y−c_J|+|x−y|. By (4),(5),

    W^p ≤ C Δ^β.                                           (6)

In detail, the three squared slopes are all on the same side of U_H,
so each differs from U_H by O(Δ^β); (5) gives the same for U_J.
Replacing a negative U by zero only decreases these differences.
Squaring the slope gaps above proves (6) with p=2. In the nonaxial
chart all relevant absolute chord slopes are bounded away from
zero, giving p=1. This comparison uses the first **two** marks or
the last **two**, not the span of the whole quadruple.

## 3. Trimming by genuine carrier zeros

For each ellipse and piece scan from c toward the point z being tested,
clipping the segment to I. Call z good if this segment contains at
least m distinct zeros of f−h, otherwise bad. On each piece the bad
region is an initial interval in this scan and contains at most m−1
zeros. Consequently the actual bad members form O(m) intervals,
including possible singleton endpoints. Accumulating or identically
zero contacts are allowed. On a patch excluding three intersections
just declare everything good and use one color.

Suppose all four same-piece exclusive marks of §2 are good. The
segments from c_H to x and from c_J to y used for goodness lie,
after clipping, in a common subinterval of I of length ≤W. For
each of H,J, repeated Rolle and (1) bound the absolute d-th derivative
of its residual **throughout that subinterval** by η W^{m−d}:
every lower derivative has a zero there. Combining (3) and (6) gives

    0 < W^p ≤ C η^β W^{β(m−d)}.                             (7)

In these patches U agrees with the squared contact slope at the base,
so the corresponding cut tends to the contact abscissa (use the
appropriate sign of v; in a nonaxial patch only that side occurs).
Hence W≤1 by shrinking. If β(m−d)≥p, (7) is impossible for sufficiently
small η, including equality. Thus **same-color good marks cannot
alternate as actual private members**. This does not claim the good
subsets alone are ABAB-free: an unmarked incidence of the other
ellipse is not a private member.

## 4. Linear nets, including the dual

**Primal.** If ≥half a query's mass is bad, a bounded number of
intervals carry this mass; use the interval net. In each remaining
weight layer [k,2k), starting at ceil(n/R) and doubling, take a
maximal subfamily with distinct pair intersections <t=ceil(ζk)
for small absolute ζ>0. Each representative has ≥k/8 good marks in
some one color. For each color apply the ordered sweep of
[the fixed-scale note §1](../c4-fixed-scale-curves/README.md) to
the *actual* traces and the indicated marks. Its hypotheses are
exactly the private-alternation exclusion and pair intersection bound.
For b representatives of that color it yields
bk/8 ≤ n+(6t−3)b, hence b=O(n/k) for small ζ and k sufficiently
large (for bounded k simply take all points). A constant-size
relative ζ/2-net inside each representative hits every trace
overlapping it in ≥t points by bounded VC dimension, via the
(x,y,x²,y²) lift. Sum the geometric series.

**Dual.** We prove a hereditary bound O(n l²) on the number of
different depth-at-most-l membership patterns along the local arc,
l≥1. Work on a monotone piece of the strictly concave graph. Here
two ellipse traces cannot alternate in five true exclusive positions,
by [the crossing-chord proof §1](../c4-convex-ellipse-carriers/README.md):
an exclusive ABAB forces one strict order of their squared aspect
ratios from the crossing diagonals, whereas BABA forces its reverse.

Fix depth k≥1. Order one witness per distinct k-element pattern.
Each adjacent pair differs in both directions. Choose one label
private to each side. If either private occurrence is bad, the pair
crosses an endpoint of that label's bad-member intervals. This
accounts for O(mn) pairs, counting changes in a discrete ordered
list even for open or singleton intervals.

Keep labels independently with probability 1/(2k). A remaining pair
has probability Ω(1/k²) of retaining both chosen labels and no other
labels of the two patterns. Make a word from all positions with
exactly one retained incident label whose occurrence there is good;
record that label decorated with its piece color, then compress
consecutive equal decorated letters. A successful pair contributes
a different transition. Distinct retained labels cannot alternate
in five positions, since singleton witnesses are truly private
to one another. Two decorations of the same label occupy disjoint
ordered pieces and cannot alternate either. Within each color there
is not even a four-term alternation by §3.

For clarity the compressed word has linear length in the number of
retained labels. Greedily cut into maximal blocks of distinct letters.
When the next block starts with a repeated A, the preceding block's
last letter B differs from A and must be its first or last occurrence;
otherwise B A B A B occurs, using a B before the block and another
after the new A. So the number of blocks is linear. Project onto each
color and compress: the order-two word has length ≤ twice its alphabet
size, by splitting at the first letter's occurrences (other letters
cannot recur in two gaps). This projection loses at most one letter
per nonempty block join, since within blocks all letters are distinct.
There are at most four colors. Thus the expected transition count is
O(n/k), giving O(mn+nk) original adjacent pairs. Sum over depths
through l and include the empty pattern. The proof works on every
subfamily. By the shallow-cell epsilon-net theorem
([Mustafa–Dutta–Ghosh, Theorem B](https://lipn.fr/~mustafa/Research/Papers/simpleproofepsnets.pdf#page=2))
this gives O(R) dual nets. We counted changes between distinct
patterns, **not** zeros of an envelope: a single label may have
infinitely many contacts.

## 5. Sharpness with one fixed pair

Use p=1 for the nonaxial construction and p=2 for the axial one.
Suppose β(m−p−2)<p. Choose q with

    max{0,m−p−2} < q < p/β,  ρ=t^q,       t↓0.                (8)

We realize every finite strict cubic table by the same pair of
functions, not by a different smooth pair at each threshold.
Enumerate the countably many realizable finite Boolean tables
y_i<P_j(x_i), with every table recurring infinitely often. For each
occurrence fix strict witnesses with x_i distinct in (1,2) and
P_j(x)=a_j x³+b_j x²+c_j x+d_j with distinct negative a_j.
Indeed raise the ordinates slightly to remove boundary equalities,
perturb abscissae, affinely normalize, add the same large negative
cubic to all columns and row ordinates, and perturb coefficients
inside strict slack. Constants below may depend on this finite table.

Use the upper unit circle f₀(x)=sqrt(1−x²). Put

    p=1:  x₀=1/√2,   g₀(s)=(3/2)log cosh(2s),   A*_j=−a_j/4;
    p=2:  x₀=0,      g₀(s)=−3s,                 A*_j=−a_j/2.

Set X=x₀+t, ℓ=λt with 0<λ<1/10 a small constant chosen per table,
H=ρ t^{p−1}, s_j=ρ A*_j. The desired data are

    (X+ℓ x_i, f₀(X+ℓ x_i)+Hℓ³ y_i).

Write v₀=f₀′(X), K₀=f₀''(X). Prescribe heights, slopes and second
derivatives for upper ellipse graphs at X by

    f_j(X)=f₀(X)+Hℓ³ d_j,    v_j=v₀+Hℓ² c_j,    K_j=K₀+2Hℓ b_j.

At aspect s_j the unique required log scale is obtained exactly by

    B_j = (−K_j)^{2/3}/(1+exp(4s_j) v_j²),
    g_j = −3s_j − (3/2) log B_j,          A_j=exp(4s_j) B_j. (9)

Horizontal translation sets the slope and vertical translation the
height. These are genuine positive-axis ellipses converging to the
unit circle. In both cases

    g_j−g₀(s_j)=O(ρ t^p),    f_j'''(X)−f₀'''(X)=6H a_j+o(H). (10)

Here is the calculation. First use unperturbed v₀,K₀, so that
L=1+v₀² and B=(1+v₀²)/(1+exp(4s)v₀²). With v₀² replaced by 1
(p=1) or 0 (p=2), (9) gives g₀ exactly. The derivative of log B
in v₀² is O(s), and the squared-slope discrepancy from its endpoint
is O(t^p). Restoring v_j,K_j changes log B by O(Hℓ)=O(ρ t^p).
For the unperturbed jets, (2) gives the third derivative increment

    3 v₀ (1+v₀²)² (exp(4s)−1)/(1+exp(4s)v₀²).

Since v₀ tends to −1 or satisfies v₀∼−t respectively, this is
−24s+o(s) or −12ts+o(ts). Restoring the jets changes it by
O(Hℓ)=o(H), proving (10).

All actual shape and translation parameters differ from those of the
unit circle by O(ρ), uniformly for λ≤1/10 and t small. This follows
from (9) and smooth dependence of the graph point of prescribed slope.
Thus the **difference** of fourth derivatives is O(ρ) throughout
the row window. Taylor expansion yields

    [f_j(X+ℓ x)−f₀(X+ℓ x)]/(Hℓ³)
        = P_j(x) + o(1) + O(λ t^{2−p}),           1≤x≤2.

The last constant is independent of λ. First take λ sufficiently
small compared with the finite sign margin (essential when p=2),
then t sufficiently small. All strict signs are correct and the
lower branches are far below. In particular the quartic term in
the axial chart was not discarded on a window comparable to X
without first buying a small constant factor.

### Freezing the scales

Use one fixed smooth cutoff supported in (−1,1), equal to one at
zero. In the graph h start from f₀ and add bumps of heights Hℓ³ y_i
at the stated abscissae, widths a small table-dependent multiple of
t. In g start from g₀ and add bumps of heights g_j−g₀(s_j) at s_j,
widths a small table-dependent multiple of ρ. Distinct abscissae
and distinct positive A*_j allow disjoint supports within each list,
bounded away from its accumulation point. The graph perturbation has
C^m norm O(ρ t^{p+2−m}); the law perturbation has C^{1,β} norm
O(t^p ρ^{−β}), by rescaling the cutoff and its derivative. Both
tend to zero by (8). At stage j of the enumeration take t small enough
that supports avoid all preceding supports, approach the endpoints,
all signs hold and both norms are below δ·2^{−j}. The sums converge
in the stated norms. For β=1 the same bound controls the full C²
norm, so even this stronger regularity holds. At the endpoints the reference
jets through the stated classical orders persist. Restrict to fixed
short compact intervals with left endpoints x₀ and 0. For small δ
the graph remains strictly concave, and for p=1 it stays away from
axis tangencies and sup |g′| can be made arbitrarily small.

Apply the cubic primal and dual tables used in
[the carrier result §2](../c4-convex-ellipse-carriers/README.md);
the exact incidence transfer preserves all hitting and covering
values. The bounded aspect upper bounds there apply as well (or use
the general bounded-bucket bounds). This proves sharpness. The axial
example needs g₀′=−3 at the endpoint; it does not disprove the third
line of the theorem.

## Evidence boundaries

The [earlier ball/ellipse preprint](https://arxiv.org/abs/2612.15139)
is background. The joint threshold, residual-zero trimming and paired
construction above are arguments on this branch, not results attributed
to that preprint or claims of publication priority. Run
`python3 -B check.py | diff -u CHECK.txt -` with assertions enabled.
The exact controls (Python 3, SymPy) exercise the jet formulas, both chart limits,
the strict interpolation signs, exponent boundaries and the
combinatorial counting step. They are not a formal proof of (1)–(10)
or an exhaustive test of smooth functions. The rational test uses
exp(4s)=1+4ρA* and exact Pythagorean coordinates with the same
first-order limits. A deliberately coarse t=2^(−12) flips 11 signs
in chart 1, so that scale is **not** a certificate. The three smaller
scales 2^(−32), 2^(−40), 2^(−56) pass all 17,094 strict tests.
These are individual jet-chart controls, not one jointly interpolated
finite table (the check may reuse abscissae with different heights).
