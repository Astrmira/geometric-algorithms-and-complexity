# C4: sharp joint moduli for a fixed carrier and a fixed shape law

In the [fixed-pair problem](../c4-joint-smoothness/README.md), let ω, Ω
be arbitrary continuous increasing (nondecreasing suffices) concave
moduli vanishing at zero and positive elsewhere. Only their germs at
zero matter. Write C^{m,ω} for m continuous derivatives with m-th
derivative increments bounded by a constant times ω of the distance.
The constant need **not** be small, and no little-o condition is imposed.

Fix a compact regular parametrized plane arc Γ of class C^{m,ω},
m≥3 an integer, and a compact interval of log aspects with g∈C^{1,Ω}.
Take arbitrary translates of the axis-parallel ellipses of semiaxes

    a(s) = exp(g(s)+s),     b(s) = exp(g(s)−s).

For R≥2, the primal net selects input points of Γ meeting every ellipse
containing ≥n/R of the n points. The dual net selects input ellipses
covering every point **on Γ** of depth ≥n/R among n ellipses.
Boundary conventions can be open, closed or mixed.

**Theorem.** In each row below, every fixed pair admits O(R) strong
nets, separately in each direction, **if and only if**

    m ≥ d   and   Ω(t^{m−d} ω(t)) = O(t^p)     as t ↓ 0.        (1)

| Class | p | d |
|:--|:--:|:--:|
| Unrestricted pair | 2 | 4 |
| Γ nowhere tangent to a coordinate axis | 1 | 3 |
| sup |g′| < 3 | 1 | 3 |

If (1) fails, **one fixed pair** realizes every finite cubic strict
subgraph table, and hence the worst orders for that pair are
Θ(R α(R)) primal and Θ(R log(2+α(R))) dual, α inverse Ackermann.
The same pair works for both directions, with strict signs in
arbitrarily small endpoint neighborhoods. For p=1 it meets both
extra restrictions. The data may be reselected at each threshold.
This is a class criterion, not a test deciding each given pair.

* For ω(t)=t^a and Ω(t)=t^β, 0<a,β≤1, the threshold is
  **β(m+a−d) ≥ p**, equality included. For a Lipschitz g′ the
  unrestricted guarantee starts at C^{5,1}, not just C⁶;
  away from axial resonance C^{3,1} suffices, not just C⁴.
* For 0<a,β<1 take ω(t)=t^a log(e/t)^b, Ω(t)=t^β log(e/t)^c
  near zero. At power equality the sharp test is **βb+c ≤ 0**.
  For instance C^{6,1/2} versus Ω(t)=t^{4/5} log(e/t)^c in
  the unrestricted class is linear for c≤0 and can have the full
  nonlinear orders for every c>0. The moduli are increasing and
  concave on a sufficiently short interval by differentiation.
* The upper constants are uniform on classes with fixed compact
  parameter intervals, bounded norms (including the indicated
  seminorms), positive speed floor and, where required, a fixed
  positive margin in the angle or g′ condition.

The old proof trimmed from a tangent cut and used small oscillation
of a *continuous highest derivative*. At the new endpoint its two
estimates at the same length scale only say 1≤C. Instead we trim
from **actual membership anchors**, using an idea of
[38hg §2](../../../notes/38hg_endpoint_anchors_and_pair_capacity.md).
A private alternation then forces a long crossing span but permits
both jets to be estimated in an arbitrarily small fraction of it.
The anchors are guarded ranks for primal packing and are recomputed
from the sampled singleton word for dual counting.

## 1. Shape detection and a crossing cost

Use the local reduction of
[the integer note §§1–2](../c4-joint-smoothness/README.md).
Here are details specifying what is needed. Centers reaching the
arc lie in a compact box. Split the product of the arc parameter
and ellipse parameters into finitely many small product boxes.
Off contact the sign is locally constant; at transverse contact
members form intervals. At a tangent contact swap coordinate axes
and reflect as needed for an upper ellipse graph f above its lower
branch and a carrier graph h on a common small x-window I. Swapping
axes changes g to g(−s), preserving the modulus. Reparametrization
as a graph preserves C^{m,ω}: the chain and inverse derivative
formulas have bounded denominators away from zero and a Lipschitz
change of parameter; ω(Ct)≤max(1,C)ω(t) and ω dominates t locally.

If h'' differs from f'' at the base, the residual has at most two
zeros locally by Rolle, so the traces are bounded unions of intervals.
Otherwise h is strictly concave locally, since f''<0. Split at its
possible horizontal tangent so h is monotone. On this ordered graph
no two ellipse traces have five alternating private members: the
[crossing-chord argument §1](../c4-convex-ellipse-carriers/README.md)
forces one fixed strict order of the two aspect ratios for ABAB,
and the opposite for BABA. Private means a true member of one
actual trace and not of the other. For the local arguments use a
single boundary convention, so private marks are strict winners
between the two upper graphs even when one hits the carrier exactly.

Write v=f′ and

    A=exp(2s−2g/3),   B=exp(−2s−2g/3),    L=A v²+B.

Then f''=−L^{3/2}, f'''=3v A L² and
f''''=−3A L^{7/2}−12v² A² L^{5/2}. For two graphs E,F with three
distinct intersections in I, put Δ=|A_E−A_F| and D=f_E−f_F.
The following bounds hold uniformly in a sufficiently small patch:

    Δ ≤ C |D^(d)(x)|    at every x∈I.                         (2)

Indeed D′,D'' have zeros, so the supremum norms of both are
O(|I|) times that of D'''. Read L from f'' and use the third
derivative formula to absorb these two norms, obtaining their sum
O(|I|Δ). At fixed v,L the fourth derivative is strictly decreasing
in A with derivative bounded away from zero; the third also detects
A when |v| stays away from zero. Shrink I to absorb the error.
For p=1 the only horizontal contact needing discussion is excluded
just below. Δ=0 with three crossings would force identical graphs
by the same estimates, incompatible with alternating private marks.

For any three intersections r₁<r₂<r₃, with chord slopes m_ij, the
[circumradius identity](../../../notes/38ad_finite_shape_thresholds.md)
gives

    u = −(B_E−B_F)/(A_E−A_F) = Σ_{i<j} w_ij m_ij²,           (3)

where the weights sum to one and are bounded below by a positive
constant. Indeed the products of A m_ij²+B agree for the two shapes
by area-preserving diagonal scaling to circles. Subtract the logs
of the products and apply the mean-value theorem to log on each
factor; the resulting reciprocal weights are uniformly comparable.

At a base with A′=0, B′≠0, and bounded u excludes three crossings
locally. Otherwise take U=−B′/A′ and T=sqrt(max(0,U)).
A′ stays away from zero, so U has modulus O(Ω), and the Cauchy
mean-value theorem yields

    |u−U_E|+|u−U_F| ≤ C Ω(Δ).                                (4)

If U at the base differs from the squared contact slope, (3) again
excludes three crossings locally. This includes a horizontal contact
with |g′|<3 since then U>0. Thus in both p=1 settings we can take
|v| bounded away from zero whenever (2) is needed. Where three
crossings are excluded one needs no further cuts or trimming.

Divide each upper graph at the horizontal tangent and at slopes ±T,
with consistent ties. The four pieces are left/right, inner/outer
(inner means |v|≤T). Suppose private marks x₁<x₂<x₃<x₄ alternate
E,F,E,F on the same named piece of their respective graphs. Take
**any** intersections r_i in the three successive gaps. Then

    (r₃−r₁)^p ≤ C Ω(Δ).                                      (5)

Reflect the horizontal axis and relabel if needed so both are right
pieces. All −m_ij are positive by evaluation on E after x₁.
For outer marks all exceed T_E, and −m₁₃ exceeds T_E by at least
κ(r₃−r₁)/2 by integrating −f_E''≥κ>0. For inner marks all are
below T_F by evaluation on F before x₄, and T_F−(−m₁₃) is at
least κ(r₃−r₁)/2. Thus in (3) all squared slopes differ on the
same side of the relevant T², and the long chord alone pays the
square of the span (the span itself away from zero slope). Clipping
negative U to zero can only decrease |u−U|. This proves (5).
Unlike a bound on only the first two marks, (5) can exploit a
distant endpoint guard.

## 2. Anchors and the two scales

Give each label H two x-anchors l_H≤r_H enclosing its eligible marks,
with width D_H=r_H−l_H. We require that for an alternating private
quadruple x₁,x₂,x₃,x₄ of E,F,E,F among these marks,

    x₁ < l_F,    r_E < x₄,

and that crossings in the three gaps can be chosen with

    r₁ ≤ l_F,    r₃ ≥ r_E.                                  (6)

Both applications below give a private F at or before l_F and
a private E at or after r_E. By no-five these witnesses must be
strictly after x₁ and before x₄ respectively. This proves (6)
by continuity, since l_F≤x₂ and r_E≥x₃.

Fix 0<θ<1/4, to be chosen sufficiently small. Color eligible marks
by their piece and by normalized position (x−l_H)/D_H: first θ,
last θ, or a bin of width ≤θ/2 in the remaining middle. Use a
fixed tie convention. Width-zero labels cannot participate twice.
In the first bin keep a mark x only if [l_H,x] contains at least
**m+1 distinct zeros** of f_H−h. Use [x,r_H] in the last bin.
Keep all middle marks. The removed true members of the first and
last bins belong to O(m) intervals of true membership per label:
the low-zero region of each scan is an initial interval in its
scan order with at most m distinct zeros. This includes isolated
members and causes no problem for infinite zero sets.

**Claim.** No four retained marks of one color alternate privately.

In a middle bin, x₂−x₁>θD_F but x₃−x₁≤θD_E/2.
Also x₄−x₃>θD_E but x₄−x₂≤θD_F/2. Impossible.
For the first bin, both zero scans for x₁,x₂ lie in
J=[l_E,x₃] of length ≤θD_E by (6). Meanwhile

    r₃−r₁ ≥ r_E−x₂ ≥ (1−θ)D_E.

On J each of the two residuals has a zero of every derivative
through m by repeated Rolle. Its m-th derivative has modulus O(ω),
including the uniformly smooth ellipse term. Integrating down to d
and using (2) gives

    Δ ≤ C |J|^{m−d} ω(|J|).

Combining (1),(5) and concavity of Ω yields

    (1−θ)^p D_E^p ≤ C′ |J|^p ≤ C′ θ^p D_E^p.                 (7)

The constant is independent of θ. Choose θ small enough to contradict
(7); the last bin follows by reversing x and exchanging E,F.
This is why a bounded ratio, not a vanishing one, suffices in (1).

## 3. Turning the claim into both nets

**Primal.** Work on n ordered input points. For a layer [k,2k) of
query sizes, first hit every interval containing ≥k/(100(m+1))
points, at cost O_m(n/k) by evenly spaced points. Among the unhit
traces choose a maximal subfamily with pair intersections <t,
where t=ceil(ζk) and ζ>0 is a sufficiently small fixed constant.
For each representative remove the first and last t members as
guards and use the extreme remaining members as anchors. Against
any other representative each t-guard list has a private member;
this is exactly (6). For bounded k take all points instead.

In each representative the low-zero deletions of §2 cost <k/4:
each scan has at most 2m+1 true intervals, and each such interval
is short by the first step. After guards there remain ≥k/2 marks,
hence ≥k/(2b) in some color, b the fixed total color count.
Assign each representative one such color. On each color apply
[the ordered sweep §1](../c4-fixed-scale-curves/README.md) to the
original traces with only these marks designated. It requires
pairwise marked-vs-actual intersections <t and absence of private
ABAB, not absence of ABAB on the marks alone. For N representatives
of one color it gives Nk/(2b)≤n+(6t−3)N, hence N=O(n/k) for
ζ<1/(48b) and sufficiently large k. In each representative a
constant-size VC net at relative threshold ζ/2 hits all remaining
traces intersecting it in ≥t points, by the (x,y,x²,y²) lift.
Maximality covers every unhit trace. Sum over doubling layers
starting at ceil(n/R).

**Dual.** On any subfamily of n input ellipses, take one ordered
witness per different depth-k pattern on the local carrier, k≥1.
Every adjacent pair differs in both directions. Choose one private
label on each side. Retain labels independently with probability
1/(2k); with probability Ω(1/k²) both chosen labels survive and
all other labels of these two patterns do not.

In the ordered list of singleton witnesses of the retained sample,
write down the unique retained label at each such witness. The two
successful adjacent witnesses produce a distinct transition in this
word for each successful pair. Use the first and last occurrences of
each letter as anchors: they are automatically private against every
other letter in the word, giving (6). Discard one-occurrence letters
and apply the trimming rule of §2. Each removed true interval of H
contains only H in the singleton word, so this loses O(m) transitions
per retained label even when the interval contains many occurrences.
This argument trims **after** sampling and counts transitions lost,
not the number of singleton witnesses lost.

Decorate the remaining letters with their colors and compress
adjacent repeats. The resulting word has no ABABA: distinct base
labels are private at their singleton positions, and decorations
of one base occur on separate consecutive pieces. Within one color
it has no ABAB by §2. It therefore has linear length in the retained
alphabet. Indeed, greedily cut maximal distinct-letter blocks. When
the next block starts with a repeated A, the preceding block's last
letter B is its first or last occurrence in the word, else BABAB
occurs. Thus there are linearly many blocks. Project onto each color
and compress: at most one letter is lost per nonempty block join,
and a compressed ABAB-free word has length at most twice its
alphabet size (split at successive occurrences of the first letter).
There are only b colors. Taking expectations gives O(n/k)
transitions and hence O(nk) different depth-k patterns, counting
the possible first pattern. Summing to depth l gives O(nl²)
hereditarily for l≥1. Apply
[Mustafa–Dutta–Ghosh, Theorem B](https://lipn.fr/~mustafa/Research/Papers/simpleproofepsnets.pdf#page=2)
to obtain O(R) dual nets.

For patches with three crossings excluded the same arguments apply
with one color and no deletion, by continuity. For bounded unions
of intervals one can directly take interval nets in the primal;
in the dual, split into intervals and greedily cover the leftmost
uncovered heavy witness with the incident interval extending farthest
right. Its incident intervals cannot be charged a second time.
Only finitely many witnesses (one per pattern) are needed.
Unite nets over the finite product boxes and the two boundary
conventions: a heavy query has at least its global relative mass
in some input part. This also handles nonembedded arcs by choosing
parameters for input sites. For the asserted uniformity, the norm-
bounded classes with the stated closed margins have compact closure
in C^m × C¹ by Arzelà–Ascoli. The local strict inequalities and
bounds above persist in a neighborhood of each limiting pair, with
the same modulus budgets. Use a finite subcover in this product
with the parameter boxes. In particular no uniform number of
critical tangencies is assumed.

## 4. Sharpness when the ratio is unbounded

First suppose m≥d. Put W(t)=t^{m−d}ω(t). Choose t↓0 along a
sequence for which M(t)=Ω(W(t))/t^p → ∞, and set

    ρ=W(t)/sqrt(M(t)).

Then ρ→0, ρ/W(t)→0 and t^p/Ω(ρ)≤1/sqrt(M(t))→0 by concavity.
For the only m<d case (p=2,m=3), instead take ρ=t:
ρ t^{d−m}/ω(t) and t^p/Ω(ρ) both tend to zero since each modulus
dominates a positive multiple of t.

Use [the integer note §5](../c4-joint-smoothness/README.md) with
this ρ instead of a power. We recall the transfer and verify which
estimates are uniform in this change. For a strict finite table
y_i<P_j(x_i) use distinct x_i∈(1,2), distinct negative leading
coefficients a_j and remaining coefficients b_j,c_j,d_j. This is
possible by strict perturbation and adding a common cubic also to
the ordinates. Start from h₀(x)=sqrt(1−x²), and take

    p=1:  x₀=1/√2,   g₀(s)=(3/2)log cosh(2s),   z_j=−a_j/4;
    p=2:  x₀=0,      g₀(s)=−3s,                  z_j=−a_j/2.

At X=x₀+t set ℓ=λt with λ small and fixed per table,
H=ρt^{p−1}, s_j=ρz_j. Put the data at abscissae X+ℓx_i,
heights h₀(X+ℓx_i)+Hℓ³y_i. Prescribe the height, slope V and
second derivative K of ellipse j at X by adding to the reference
jets Hℓ³d_j, Hℓ²c_j and 2Hℓb_j respectively. The required log
scale is exactly

    g_j=−3s_j−(3/2)log[ (−K)^{2/3}/(1+exp(4s_j)V²) ].

Translation fixes the other two jets. As in §5 there,

    g_j−g₀(s_j)=O(ρt^p),    f_j'''(X)−h₀'''(X)=6Ha_j+o(H).

Indeed before perturbing V,K the scale correction is O(s_j)
times the change in the reference squared slope from its endpoint,
and the third-derivative difference is
3V(1+V²)²(exp(4s_j)−1)/(1+exp(4s_j)V²). Perturbing the jets
changes these estimates by O(Hℓ). All ellipse parameters differ
from the reference by O(ρ), so the fourth derivative **difference**
is O(ρ) on the row window. After division by Hℓ³ the Taylor error
is o(1)+O(λt^{2−p}). First fix λ small enough and then t small;
no comparison between ρ and any other power of t is needed.
This preserves all signs, including for p=2.

Interpolate the prescribed ordinates and scales by disjoint smooth
bumps of widths comparable, per table, to t and ρ respectively.
A bump of height B and width w has C^{j,ω} norm
O(|B|/(w^j ω(w))): use the increment bound proportional to
min(1,|x−y|/w) and concavity. Thus the added norms are

    C^{m,ω} carrier:    O(ρ t^{d−m}/ω(t)),
    C^{1,Ω} scale:      O(t^p/Ω(ρ)).

Both tend to zero. Enumerate the countable finite Boolean tables
with strict cubic representations, repeating each infinitely often.
At step i take t so small along the sequence that both lists of
supports approach their respective endpoints, avoid all earlier
supports and the endpoints, and both norms are ≤δ2^{−i}.
The two series converge in the required classes, retaining the
reference endpoint jets. For small δ the carrier remains strictly
concave and regular. For p=1 it stays nonaxial and sup |g′| can be
made arbitrarily small on a sufficiently short fixed interval.
The [cubic lower tables and convex-carrier upper bounds](../c4-convex-ellipse-carriers/README.md)
now give the claimed orders for this one pair.

## Evidence boundary

This extends [the branch's integer smoothness result](../c4-joint-smoothness/README.md),
not a theorem attributed to the
[earlier broad ball/ellipse preprint](https://arxiv.org/abs/2612.15139).
It neither settles free simultaneous samples of 3D balls nor gives
a criterion for an individual carrier. Run
`python3 -B check.py | diff -u CHECK.txt -` (standard library only,
assertions on). Checks use exact integers and fractions: guarded
anchor and scale accounting, deletion of singleton transitions,
the critical budgets and an actual two-chart incidence transfer on
non-power scales. They are controls, not a formalization of the
universal estimates.
