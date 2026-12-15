# The critical power for strong nets of congruent balls

Use the setting of [radial pairs](radial-pairs.md): finite lists of points
and open balls in three dimensions, with point diameter ≤D, center
diameter ≤A, 0<D,A≤1. Each radius belongs to an interval of width
B≤A in [1,2]. **All** point-to-sphere distances are ≥η, 0<η≤1/64.
Select original points hitting every heavy ball, or original balls
covering every heavy listed point. Heavy means incident to ≥N/R of
the N selectable labels, R≥2. Write

    P=AD,    H=1+P/η,    J=1+P²/η,    W=1+BD²/η,    L=log(2+J).

**Candidate theorem.** For one common radius, let F be the worst net
size at the given budgets in either direction. Then for every fixed
0<ε<1/8 there are absolute c,C and a constant C_ε such that

    F ≥ c min{H, R [1 + min{log R, √log(2+J/R²)}]},                     (1)
    F ≤ C min{H, R log(2R), R log(2+L+√J/R)},                            (2)
    F ≤ C_ε R log(2+J^(1/2+ε)/R).                                      (3)

In particular for **arbitrary** diameter budgets and any fixed δ>0:

* When J≤R^(2−δ) the worst order is Θ_δ(min{H,R}).
* When J≥R^(2+δ) the cost can be Ω_δ(R√log R). If the budgets
  allow unit balls and A=D=1, this already holds at
  η=R^(−2−δ) with **O_δ(log R) bits** on both sides and exactly
  N=⌈R log₂(2R)⌉ selectable labels. All witness balls have a common
  interior point; every required incidence is strict. At any
  J≥R²(log R)^β, β>0 fixed, the lower gives Ω_β(R√log log R).
* When J≤R²(log R)^O(1), the upper is O(R log log R), even if
  H is much larger than R². For example, A=D=R^(−1/2),
  η=R^(−7/2) gives H≈R^(5/2) but J≈R^(3/2), hence linear cost.
  At the same diameters η=R^(−9/2) gives J≈R^(5/2) and a
  superlinear lower.

This locates the **power** transition, not the exact endpoint J≈R².
The lower is for one threshold at a time. It does not give R log R
on a polynomial grid or settle unrestricted C1/C2. It uses different
small tables, not a compressed full depth-log R product table.
[Note 68](../../../notes/68_spread_ball_nets.md) already obtains a
square-root-log lower for spread using variable balls in isolated
spatial regions. Here we keep radius one, physical clearance on all
pairs and both diameter budgets. A simpler specialization with a
common tangent line is in §4.

For varying radii we also obtain, **in either direction**,

    τ ≤ C R log(2+L+W+√J/R),                                            (4)
    τ ≤ C_ε R log(2+W+J^(1/2+ε)/R).                                    (5)

For the dual problem with free choice of up to k radii in the interval,
including k=∞, this gives the exact worst order for J≤R^(2−δ):

    Θ_δ(min{H, R log(2R), R log(2+W), R log(2+√(HW)/R), kR}).          (6)

## 1. A local unit-ball table with independent apertures

The point and center apertures σ,h must be allowed to shrink
**independently**, paying only their product squared in clearance.
In particular, charging log(1/h) at every digit of
[Note 49](../../../notes/49_congruent_balls_tangent_to_a_line.md)
would not give this statement. We use its offset idea with a different
quadratic coefficient, in the spirit of
[Note 91](../../../notes/91_quadratic_table_to_unit_balls.md) and
[diameter product §3](diameter-product.md).

Take d≥1, n=2^d. A row is an aligned rectangle of width 2^i,
height 2^(d−i), lower left (u,w), 0≤i≤d, on the n×n integer grid
starting at zero. Column (s,t) must hit just its containing rectangles.
For a binary integer s let [s]_b read the same digits in base b. Set

    b=2^(12+6d),   X_s=[s]_b/b^d,    y_t=1+[t]_8/8^d,
    θ=b^(i−d)/16,  l_i=8^(−i),       m=4+d log₂ b+3d,
    g=X_u+θ,       a=θ² y_w,          T=θ²(y_w²−l_i²/4).

The row parameters are g,a,T and the column parameters X=X_s,
y=y_t. All have absolute value ≤2; g,X,a,T are ≤1. We need the sign of

    F=y²(g−X)²−2ay+T
     =θ²[(y−y_w)²−l_i²/4 + y²(x²−2x)],   x=(X_s−X_u)/θ.             (7)

In the horizontal block 0≤x≤16/(b−1)≤l_i²/128; outside, |x|>15
by the leading differing digit. In the vertical block |y−y_w|≤l_i/7;
outside, |y−y_w|≥6l_i/7. Hence F is negative exactly on matches and

    |F| ≥ θ² l_i²/8 ≥ 2^(−2m)/8.

Unlike using (g−X)² with a fixed coefficient, the factor y² allows
both axes of the table to be gated after a very small angular pull.

Here is a rational unit lift. For 0<σ,h≤2^(−m−20) put

    U=1+σ²g²/4,      Q=1+h²y²,
    p=(σg/U, σ²h a, −σ²g²/(2U)+σ²h²T),
    c=(2σh²Xy², 2hy/Q, −(1−h²y²)/Q−σ²h²X²y²).

Write e=(0,0,1). The offsets satisfy ‖p‖≤4σ, ‖c+e‖≤8h. Crucially

    |‖p+e‖²−1| ≤ 8σ²h²,      |‖c‖²−1| ≤ 32σ²h².                       (8)

In fact, with Z=−g²/(2U)+h²T and V=(1−h²y²)/Q, the normalized
power (‖p−c‖²−1)/(2σ²h²) equals

    T(1−σ²g²/(2U))+σ²h²T²/2+σ²a²/2
      + X²y² V + σ²h²X⁴y⁴/2 + 2h²X²y⁴
      − 2gXy²/U − 2ay/Q − Z(2y²/Q−σ²X²y²).                          (9)

The first two lines are the two powers of (8) after division.
This follows by expanding the squares, using the unit lengths of
the two unperturbed rational-circle vectors. At σ=h=0 the polynomial
in the reciprocals in (9) gives (7); the difference is bounded by
1000(σ²+h²), using |1−1/U|≤σ², |1−1/Q|≤4h² and |1−V|≤8h².
Thus the unit-ball signs are correct and every absolute power is
at least σ²h² 2^(−2m)/8. There is no σ²/h² error.

## 2. Two-dimensional packing even at extreme diameter ratios

For t₀≥1 copies let ρ=2^(−⌈log₂√t₀⌉). First replace D,A by the
largest dyadic powers not exceeding them, losing at most a factor
four in P. In this section use the reduced values. Choose t₀
distinct vectors v on the first-quadrant square grid of step ρ/64
with indices 0,…,1/ρ−1 in each coordinate. With Δ=A−D set

    u_v=(v, Δ‖v‖²/2)/(1+Δ²‖v‖²/4),
    p_v=D u_v,      c_v=−e+A u_v,     n_v=c_v−p_v.

Then ‖n_v‖=1 and, for distinct v,j, writing s=‖u_v−u_j‖,

    ρ/128 ≤ s ≤ 1/8,      ‖p_v−c_j‖² = 1 + P s².                       (10)

Indeed 2e·u_v=Δ‖u_v‖². The lower bound on s follows already
from the first two coordinates: the Jacobian of
v↦v/(1+Δ²‖v‖²/4) has both eigenvalues ≥1/2 here.

At each v use a rational orthogonal map O_v taking −e to n_v
(e.g. minus the reflection normal to e−n_v). Use the local copies

    p_v+O_v p,            c_v+O_v(c+e),
    σ=λDρ,     h=λAρ,     λ=2^(−m−20).

Both diameter constraints have slack; the centers are all within
1/4 of −e, and all the sites within 1/4 of zero. For a cross pair
let a'=O_v p, b'=O_j(c+e). The change from the base power in
(10) is **exactly**

    [‖p+e‖²−1] + [‖c‖²−1]
        + 2(c_v−c_j)·a' − 2(p_v−p_j)·b' − 2a'·b'.                    (11)

The bracketed terms use the local coordinates of their own copies.
By (8), its absolute value is at most

    40σ²h² + 8Asσ + 16Ds h + 64σh < P s²/2,

using ρ≤128s. Merely bounding ‖a'‖² and ‖b'‖² separately would
lose the estimate when A/D tends to zero or infinity. Every cross
pair therefore misses. By (9)–(11), dividing by the distance plus
one (at most 3), and restoring the original P, the minimum physical
clearance is at least

    2^(−6m−100) P²/t₀².                                               (12)

All quantities so far are rational of O(d²+log(2t₀)+log(2/P)) bits
per number, by fixed-depth rational operations on the digit data and
grid indices. Sites are distinct because their full column incidences
differ. Centers are also distinct on the full table. Rounding both
sides to a common dyadic grid of the same bit order retains half
the clearance: use (12), round before deleting any rows, and note
that distinct incidence strings cannot merge.

## 3. Strong-net lower bound

Use n=2^d≤R and t₀=⌊R/n⌋. In each copy keep the rows with both
block indices even, M=(d+3)n/4. If fewer than M/2 rows are chosen
in some copy, [Cao–Xiao–Zhao v2, Lemma 2.1](https://arxiv.org/html/2612.15139v2#S2)
gives an unhit cell containing **more** than M/n rows.
This is greater than the global threshold t₀M/R. Thus the cost
is at least t₀M/2=Ω(Rd). The same construction with sites regarded
as ball centers and query centers as listed points gives the dual
bound after swapping A,D.

It is enough by (12) that

    J−1 ≥ 2^(6m+103) R².

Whenever J/R² and R are larger than sufficiently large absolute
constants, we can take d of order min{log R,√log(J/R²)} since
m=6d²+15d+4. The remaining baseline Ω(min{H,R}) is the singleton
packing of [diameter product §2](diameter-product.md). This proves
(1). A prescribed common radius r in [1,2] works as well by scaling
D,A,η down by r and the construction back up by r; for the stated
bit claim we take r=1.

To have exactly N=⌈R log₂(2R)⌉ labels take n≤R/4 and
t₀=⌊R/(2n)⌋ instead. Distribute N labels as evenly as possible
among the t₀M sites. Each site gets at least N/(2t₀M) labels,
so the avoiding cell is still strictly heavy. Perturb copies to
distinct sites within 1/8 of the guaranteed clearance, using
O(log(2N)) more bits and retaining the slack in the clearance
and diameter bounds. In the dual version perturb the selectable
centers instead. When η=R^(−2−δ), A=D=1, d=Θ_δ(√log R) works,
and all the bit costs above are O_δ(log R). In particular the
lower imposes no large denominator on the radius itself.

## 4. A common tangent line for the fixed-diameter example

For A=D=1 the same order can even be achieved with all witness
unit spheres tangent to **one line**. Use
[Note 49 §§2–3](../../../notes/49_congruent_balls_tangent_to_a_line.md)
at K=8, retaining its notation there for its parameters B,D and
common pre-normalization radius. Replace that radius by

    R'=1024 t₀ D B^d.

The normalized first coordinates now have absolute value below
1/(256 t₀), and all normalized perpendicular site coordinates have
norm ≤1/(256 t₀)². The angular parameters are unchanged; the
last negative term of Note 49 (3) only decreases in magnitude.
Its margin proof gives minimum physical clearance
≥2^(−O(d²))/t₀². Translate the copies along the tangent line by
j/(4t₀), 0≤j<t₀. On a cross pair the first coordinate difference
exceeds 1/(5t₀), while the squared perpendicular distance is at
least 1−2/(256 t₀)². Thus all cross pairs miss with slack
Ω(1/t₀²). Both diameter budgets and a common interior point persist.
The bit bound is O(d²+log(2t₀)); for fixed N perturb the selectable
**points**, not the witness centers, as in §3. The tangent-line
assertion here is for the primal problem. The two-aperture argument
of §§1–2 does not assume a common tangent line.

## 5. Keep the cost of starting a tree separate

We prove (4)–(5) by using two different ways to group the **widths**
in [radial pairs §§1–7](radial-pairs.md). In both cases the cost of
**starting** a tree of repeated witnesses will be charged to the
sample, not a one-dimensional winner bound. We give the details
because using the new cost across a growing number of widths without
paying for that growth would incorrectly give a linear endpoint.

As there work in one small chart and a band m≤|I|<2m on n labels,
q=n/m (m,n now denote band parameters). The chart score is in
units of P. A hit and a miss have advantage at least g=η/(2P);
depth is signed score above the threshold. Use the notation

    f=BD/A,   l=√(W/J),    d₀=c₃/√W,

with c₃ the small constant in that note. It suffices to consider
J large and W<√J: otherwise the O(R log(2+J+W)) bound of
[clipped wins](clipped-wins.md) suffices. For primal selection,
first split the radius interval into O(W) pieces of width at most
a small constant times η/D² and replace each by the equal-tangent
chart of [radial pairs §1](radial-pairs.md). The whole sign table
in each piece survives with clearance up to an absolute factor.
Use the dual counting proof per piece at W'=1 and interchanged
A,D. Keep q and the original absolute threshold; only the number
of possible witnesses is multiplied by O(W), not the final net
cost. In particular we take the maximal low-intersection family
**before** splitting. Below W is the local value.

For a uniform O(q)-label sample, let S denote the selected labels.
Use the sample-and-clip argument of radial pairs §7: take a maximal
family in the band with intersections ≤κm, κ a sufficiently small
fixed constant. Clip each member to a bounded-VC subset of size
≥c m with c≫κ, so different clips have symmetric difference Ω(m).
The unit-distance sampling lemma and Markov on the original traces
let us count one witness per distinct nonempty clip restriction
with full restriction size ≤s, for a fixed s: the expected number
is at least a constant fraction of the family size. Take the sample
constant and s depending on c,κ; if m is too small, take all labels
instead. At the end, a family bound K(q+Y) with K≥1 gives a cost

    O(q log(2+K+Y/q))                                                 (13)

by independent draws and constant-relative-threshold VC repair
inside poorly sampled members. Indeed a member contains ≥κm labels
of each trace assigned to it. The repair-failure probability for
each member is at most C exp(−c' times the number of draws divided
by q), and log(K(1+Y/q))≤2 log(2+K+Y/q). All implied constants
may depend on c,κ. Summing (13) over the geometric bands up to
q=O(R), and using the constant patch reduction there, replaces q
by R. In primal the O(W) pieces multiply K by O(W).

**Proof of (4).** Repeat radial pairs §7 with the same dyadic
widths, cuts, clips and sample. On the initial grid of side d₀
there are O(W) squares, so the count of (sampled label, occupied
initial square) is at most C W|S|. Use this instead of
O(|S|+√(HW)) in **both** places: the small-width count, and the
number of groups for starting the separated trees in a nondeep
clip. These are the only terms containing √H in the final count.
Indeed the deep wide marks and deep narrow incidences use depth
c₃ J^(−1/2), costing O(√J) and O(|S|+√J) per width, respectively;
the tree interiors use O(√J) times a polynomial in L, by the
radial anchor at the true g. Thus family size per piece is

    ≤ C L^C(Wq+√J).

In primal W'=1 here, followed by the O(W) multiplier. This proves
(4) by (13); for W=1 this and the H and VC estimates give (2).

## 6. A constant number of width groups

To prove (5), let M=J^(ε/4) and assume J is sufficiently large
depending on ε. Descend through u=1,1/M,1/M²,… to l, truncating
the last step. There are O_ε(1) levels. Start with the whole hit
list as core, inside a unit disk of gradients by the patch choice.
At width u the core consists of ≥c₁m hits in a gradient disk of
radius u. If u>l and a disk at the next width contains ≥c₁m/100
hits of this core, descend with those hits and replace c₁ by c₁/100.
Thus c₁ stays bounded below by a positive constant depending on ε,
and the core has bounded VC dimension (a bounded number of disks,
even without nesting). Choose κ and the small-band cutoff accordingly.
When the descent stops above l, every gradient disk of radius u/M
contains <c₁m/100 core hits. In particular **each** core hit has
Ω_ε(m) partners in the same trace at gradient distances between
u/M and 2u. This one-sided condition avoids multiplying the
cost of the initial groups by a power of J.

At l take the whole core as clip. Above l set

    δ₀=c₃/(u√J),       h*=c₃/(M√J).

If ≥c₁m/8 core hits are at depth ≥h*, call the member deep.
Otherwise use the nondeep core hits as clip. The full hit test,
disk cuts and depth cut have bounded VC dimension, as in
[bracketed depth §2](bracketed-depth.md). We count as follows.

* **Local counting.** The l clips cost O_ε(W|S|), as in §5.
  For all other clips use squares of side δ₀≤d₀. As in radial
  pairs §7, each restricted clip within a square fits a constant
  neighborhood of direction bins at scale u. The 3D halfspace
  approximation error in units of η is O((Ju²+W)δ₀²)≤O(c₃²).
  Count the full restrictions within a neighborhood on the
  participating sampled labels, then at most 2^s subsets per
  restriction. Thus we only need the incidences of sampled
  clipped labels with occupied squares. This uses **diameter**
  O(u) but no lower bound on the clip diameter.
* **Deep.** For u≥J^(−1/4) the mark bound of bracketed depth §2,
  with spread a small constant times u/M and depth h*, pays
  O_ε(M/(u√h*))=O_ε(M^(3/2)√J) members directly. Its hypotheses
  hold on the deep core by the c₁m/100 bound on every disk.
  For u<J^(−1/4) take the deep core hits as clip. Then δ₀ is
  at least a constant times √h*. Half-sampling to isolate a
  clipped hit, the win count of [clipped wins §2](clipped-wins.md)
  at the **larger gap** h* pays
  O_ε(|S|+1/(δ₀√h*))=O_ε(|S|+√M√J). This applies to the wins
  after half-sampling since every other retained label at that
  witness is an original miss.
* **Nondeep.** For each sampled clipped label keep one witness per
  δ₀-square and group by d₀-squares. Starting the separated trees
  of radial pairs §3 costs O_ε(W|S|) **once per u**. Use exactly
  its three local witnesses and one remote witness in a charge.
  For the partner selection in radial pairs §7 take at each local
  witness the distant partners in its **core**, not necessarily
  in its clip. Removing the other three hit lists deletes at most
  3κm candidates by distinctness of the witnesses, leaving Ω_ε(m).
  The sector choice, frame and two color samples there therefore
  succeed with probability bounded below depending only on ε.
  At a successful charge the selected median x and its partner j
  both hit; the retained red label i beats the other reds and all
  blues at the other three witnesses. These are the comparisons
  needed for the radial proof.

Here are all scale changes in that last argument. Bin the actual
partner gap at v≤gap<2v, so u/(2M)≤v≤2u. In radial pairs §§3–6
use v for the gradient scale and keep **δ₀** for the square side
and leaf scale. Then

    h*≤2vδ₀,   f≤C W/H,    f/v≤C M√(W/J)=o(1),    f d₀²≤C c₃² g.      (14)

The first bound gives eligibility (7) of that proof. The second
and third retain the O(vT) changes over the large cut at scale T
in its (3) and §4. Order transport (9) there only needs
fT²≤C c₃² g, as T=O(d₀). When v is less than l one must **not**
assume f≲P v². Instead in the radial comparison at the short cut
(scale b, b≤8T), keep the positive g term:

    G_i−G_k ≥ g−C f bT ≥ g/2,
    G_j−G_k ≥ g−C(P v²+f)bT ≥ −C P v² bT.

Both follow from its (4) and (14), choosing c₃ small. Thus the
short-cut count there is still ≤1+C√(P v bT Δλ/g), with Δλ
measured on the large cut. All cuts are inside a constant
neighborhood of the initial square, so the absorption is uniform.

The interval recursion in radial pairs §6 now pays per derivative
bin O(T/δ₀ + L v T√J). After O(1/v) bins and O(1/T) cuts this
is O((M+L)√J), since 1/(vδ₀)≤2M√J/c₃. The scales v and T each
have O(L) choices. These bins are taken **after** building the
trees and assigning their charges; the initial W|S| term is not
repeated per v or T. Thus the family count per piece is bounded by

    C_ε [W q + (M^(3/2)+(M+L)L²)√J]
       ≤ C'_ε (W q + J^(1/2+ε)).

The constant number of u groups is essential in front of q.
Apply (13), again with the primal piece multiplier if necessary,
to prove (5), and (3) for one radius.

## 7. Dual consequence

Let J≤R^(2−δ), reducing δ to at most 1 if necessary. Choose ε>0
small enough that J^(1/2+ε)≤R. Then (5) gives the W term in (6).
For the √(HW) term use [bracketed depth §7](bracketed-depth.md)
when H≥J^(1+σ), where σ>0 is fixed and small in terms of δ.
Otherwise √H J^ε≤R by choosing both σ and ε sufficiently small,
so (1) of that note gives the same term. For k finite split the
absolute threshold equally among the k radius classes. Apply (3)
per class and use the concavity argument of
[moving lifts](moving-lifts.md) with Σq_i=kR to get
O_δ(kR log(2+J^(1/2+ε)/R))=O_δ(kR). The other bounds in (6)
are the standard VC and H bounds.

The matching lower is the [dual span §§3–4](dual-span.md)
construction as used in [common shrinkage §4](common-shrink.md).
Its constraints depend on H,W,k,R only, not on an upper bound on J.
It chooses the radii in the interval, not in an arbitrary prescribed
discrete palette. We do **not** infer (6) for primal selection.

## Reproduction

Run `python3 -B unit_aperture.py | diff -u UNIT-APERTURE-CHECK.txt -`.
The deterministic checks use integer distance comparisons after
dyadic rounding, rational expansions and scale controls. They do not
formally verify the asymptotic packing or the cited lemmas.
