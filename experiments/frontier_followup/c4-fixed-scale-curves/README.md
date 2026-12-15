# C4: one scale per aspect, and the sharp dual law on prescribed palettes

Consider translates of axis-parallel ellipses with semiaxes

    a(s) = exp(g(s)+s),      b(s) = exp(g(s)−s).

Thus the horizontal/vertical ratio is exp(2s). The set S of allowed s
is arbitrary, finite or infinite, and nonempty. On an interval containing
it assume

    |g'| ≤ 1−δ,        |g'(u)−g'(v)| ≤ |u−v|,        0 < δ ≤ 1.

One scale is specified at each aspect. This includes **any prescribed
list of equal-area shapes** (g constant), all power laws g(s)=λs+c,
|λ|<1, and nonaffine C¹ laws. No lower bound on gaps or log-span
regularity of S is imposed. Put

    M = #{ floor(s) : s in S }.

One may equivalently count occupied dyadic aspect buckets or use the
maximum length of a sublist separated by any fixed positive log gap;
these statistics agree up to absolute factors for a fixed bin convention.
Let R≥2 be real. If desired, constrain centers to a union of at most t
horizontal or vertical lines, t a positive integer. The lines are chosen
for the instance; take t=∞ to remove the constraint.

**Theorem.** For every S and every such g, the worst minimum number D
of input ellipses covering all points of depth at least n/R in a finite
n-ellipse input is

    D = Θ_δ( R min{ M, 1+ln t, 1+ln R } ).

In particular **no inverse-Ackermann term survives at bounded span**,
even for infinitely many available ratios. At M≫ln R and t=∞ the
unrestricted order R ln R survives even though each aspect has exactly
one allowed size. At δ=1 this gives absolute constants simultaneously
for every prescribed equal-area palette. The upper constant is absolute
for every δ above, and the local upper arguments also work with |g'|≤1.
The quantitative loss in the lower proof as δ→0 is O(1/δ); no assertion
of sharp dependence on δ is intended.

There are also primal conclusions. For t=∞ let P be the worst minimum
number of input points meeting every ellipse of such a shape containing
at least a 1/R fraction. Then

    Ω_δ( R [1 + ln min{ M, 1+ln R }] )
        ≤ P ≤ O( R [1 + ln min{ M, R }] ).

Hence P too is classified when M≤1+ln R, for **every** such fixed
palette and scale law. In particular M≈ln R yields the order R ln ln R
primal versus R ln R dual, without any opportunity to retune the scales
after seeing the data. For many more occupied bins the general primal
gap remains. Both orientations allow open or closed ranges; the lower
tests use strict signs and strictly heavy missed queries. No global
precision or common stabbing point is imposed.

The main new ingredients are a uniform local cut for this class of
C¹ scale laws, its use on **dual** envelopes, and a direct packing lemma
for marked sets that need not be intervals. They strengthen the local
primal secant method of [38ab](../../../notes/38ab_scale_shape_secants.md)
and [38aa](../../../notes/38aa_equal_area_ellipse_nets.md). A free-radius
bound for a narrow bucket alone would leave a nonconstant overhead.

## 1. Arbitrary marks: a direct interval sweep

Let C_i be m subsets of an ordered set of n rows, B_i⊆C_i any marks,
and t₀ a positive integer. Suppose

* |B_i ∩ C_j| < t₀ for each ordered distinct pair;
* there is no increasing sequence of four rows alternating between
  B_i ∖ C_j and B_j ∖ C_i, either orientation.

Then

    Σ_i |B_i| ≤ n + (6t₀−3)m.

No assumption on the unmarked intersections or on VC dimension is
needed. In particular one must **not** replace the forbidden pattern
by an assertion about the marks alone without proof.

Discard columns with ≤3t₀ marks for the sweep. For each remaining
column let L_i be its t₀-th mark and I_i the closed interval from
its (2t₀+1)-st through its (|B_i|−t₀)-th mark. If L_i≤L_j then

    B_i ∩ I_i ∩ I_j ⊆ C_j.

Indeed for x in the left side but outside C_j, take a true private i
from its first t₀ marks, a true private j from marks t₀+1 through
2t₀, then x, then a true private j from its last t₀ marks. They are
strictly ordered even at equal L's. This is the forbidden pattern.

Insert intervals in **decreasing** L order. Maintain any list of old
intervals representing their union. At insertion of I_i discard all
listed intervals contained in it; their number totals at most m over
the sweep. Of the remaining old intervals meeting I_i, their intersection
with I_i is covered by at most two of them, one extending farthest
from each endpoint (one suffices if it spans I_i). Add I_i. Thus the
marks in I_i on already covered rows cost at most (t₀−1) per discarded
interval and at most 2(t₀−1) more per insertion. Newly covered rows
cost at most n in all. The omitted end marks and short columns cost
at most 3t₀m, proving the claim. The same proof applies to an ordered
list with repeated coordinates by any fixed tie rule respecting the
hypotheses.

## 2. A uniform two-color cut for local upper arcs

Work within one unit s-bin. Normalize by a diagonal stretch using a
representative shape. This only translates s and g by constants,
preserving the hypotheses. Swapping the axes replaces g(s) by g(−s)
up to translations, also allowed. Both semiaxes lie within absolute
constant factors of one, since each log semiaxis is 2-Lipschitz.

We first prove the following local fact. Suppose the shapes are
within O(ξ) of unit semiaxes and the centers within O(ξ) of the
origin. Work in a horizontal coordinate interval of length O(ξ) around
sin φ₀, 0≤φ₀≤π/4, with all upper arcs

    f_H(x)=k_H+b_H sqrt(1−((x−h_H)/a_H)²).

Here (h_H,k_H) is the center. For sufficiently small **absolute** ξ
place one cut on each arc at

    c_H = h_H + a_H sin φ*_H,    −cos(2φ*_H)=g'(s_H)/3,  0<φ*_H<π/2.

No four increasing abscissae can have strict alternating winners E,F,E,F
if each witness lies on the same named side of its own cut (all left
or all right). A cut may lie outside the working interval.

For completeness consider three distinct intersections at r₁<r₂<r₃
in the three gaps. Equal s would give translates of one shape with
at most two intersections unless identical. For the three common chords
of slopes m_ij, the triangle identity of 38ab §1 is

    Σ_{i<j} average_{u between s_E,s_F}
       [ tanh(log|m_ij|+2u) − g'(u)/3 ] = 0.                  (1)

For zero slope use tanh(−∞)=−1. To derive it, the determinant-one
map diag(exp(−s_H),exp(s_H)) sends the triangle to one of circumradius
exp(g(s_H)). Its area is unchanged, so its three side lengths have
product proportional to this radius. The log derivative of each
transformed length in u is the displayed tanh. Subtract the two
log products and divide by the parameter difference.

At either endpoint H the tanh equals −cos(φ_i^H+φ_j^H), where
φ_i^H=arcsin((r_i−h_H)/a_H)=φ₀+O(ξ), by the chord formula. The
parameter difference is O(ξ). Hence (1) forces

    −cos(2φ₀) = g'(s_H)/3 + O(ξ)   for both H.

The critical angles and all actual angles are therefore within O(ξ)
of one another and uniformly away from 0 and π/2. In particular on the
whole parameter interval the tanh values have modulus ≤1/3+O(ξ).
This also rules out a horizontal chord in this case.

For each chord the integrand in (1) is absolutely continuous. Almost
everywhere its derivative lies between 13/9−O(ξ) and 7/3, since it is
2 sech²(log|m_ij|+2u) − g''(u)/3. Its average is a convex combination
of the endpoint values with **each weight between 0.42 and 0.58**
for small ξ. To verify, scale the interval to [0,1]. The two weights
are the means of x and of 1−x under density proportional to the
derivative. If the density ratio is ≤1.7 (as here for small ξ),
the minimum possible mean is ≥1/(1+sqrt(1.7))>0.42: integrate x−q
against the maximum density below q and the minimum above q, with
q=1/(1+sqrt(1.7)). Reflection gives the other bound. This argument
does not require a modulus of continuity for g''.

Each endpoint integrand equals

    −cos(φ_i^H+φ_j^H) + cos(2φ*_H).

Expanding by two applications of the mean-value theorem writes this
as a positive combination of r_i−c_H and r_j−c_H, both coefficients
equal to sin(2φ₀)/cos φ₀ + O(ξ). Thus (1) is a zero sum of the six
distances r_i−c_H, each occurring twice, with positive coefficients
whose global ratio is <2. For right-side witnesses c_E≤x₁ and
c_F≤x₂; only r₁−c_F can be negative. If so, both r₂−c_E and r₃−c_E
strictly exceed its absolute value. This contradicts the sum. For
left-side witnesses c_E≥x₃ and c_F≥x₄ the reversed argument applies.
This proves the local fact. Merely saying every pair crosses at most
twice would be false, even at equal area (38aa §6).

## 3. Dual: linear union complexity on one bin

Group the ellipses in one normalized bin by center squares of small
constant mesh and s-subintervals of small constant length. Smooth
dependence of the axes (uniform Lipschitz suffices) allows each group,
after translating and stretching by a group representative, to meet
the O(ξ) hypotheses of §2. Another group can contain an ellipse
meeting a member of this group only for O(1) choices of the other
group: the original bin normalization bounds diameters and there are
constantly many s-subintervals. **Within-group counts alone would
not count intersections across groups.** To cover every intersecting
pair by a close-parameter chart, do the following instead.

For each pair of nearby groups (including a group with itself), bound
the union complexity of their combined family by merging the two
individual unions. Within a group, all boundaries lie in a thin annulus
about the unit circle. Cover the annulus by constantly many small
square patches, each of diameter O(ξ), centered within O(ξ) of a unit
direction. Rotate by coordinate swaps and reflections so this direction
is (sin φ₀,cos φ₀), 0≤φ₀≤π/4. In its horizontal projection all the
upper arcs are defined and the patch lies above all lower arcs. The
group boundary in this patch can only be the upper envelope. Cut
the winner sequence at each winner's own c_H, giving at most two
labels per ellipse, and compress adjacent repeats. By §2 each color
of labels avoids ABAB. For this step also split each label at the
horizontal center h_H and use four colors (cut side and center side).
No ABABA is possible: four crossings between the first and last
occurrences of one label would all be in one closed quadrant of that
ellipse. Substituting its eccentric angle θ in the other ellipse gives
A+B cos θ+C sin θ+D cos(2θ). If D=0 there are at most two roots
unless identical; otherwise the four unit roots in exp(iθ) would have
product one, impossible for four distinct angles in one quadrant.
This is the quadrant argument of [38e](../../../notes/38e_quadrant_union_bound.md).

The word is linear: greedily form maximal distinct-letter blocks.
At a cut repeating A, the last letter B of the preceding block is
a first or last occurrence since B A B A B is impossible (otherwise
use the B before the block and the B after the repeated A). Thus
there are O(n_g) blocks for a group of n_g ellipses. Each color
projection loses at most one symbol per nonempty block join on
compression, and its compressed length is at most twice its alphabet
size by the elementary order-two bound. The latter follows by
splitting at all occurrences of the first letter: other letters
cannot recur in different gaps. Summing over four colors gives O(n_g)
arcs per patch, hence over all patches (clipping one ellipse arc to a
square adds at most a constant number of pieces).

To justify the merging step rigorously, use the common center of the
first group's annulus as polar origin. Its boundary is a radial graph
of O(n_g) ellipse arcs there. For a second group with a *different*
origin, a radial line can meet its union many times, so a polar
merge without further work is not justified. Instead use **tangent
directions**. Split all exposed arcs of each group into a constant
number of pieces by the outward normal angle falling into one of,
say, 16 equal bins. In either group's *original normalized bin*
coordinates, the outward normals of all members close to any one
point of its boundary differ by O(ξ), since the shapes and centers
are close and the normalized gradients are bounded away from zero.
For a fixed pair of normal bins choose a direction u making absolute
scalar product at least 1/2 with every normal in their union (bisect
the shorter arc between the two bin centers modulo π). Each normal
bin separately has constant sign of that product.

For each group, its selected pieces have **bounded projection
multiplicity** on the line perpendicular to u. In fact, on a line
parallel to u any hit with such a normal is a transverse endpoint
of the interval of an individual ellipse. All such individual intervals
have length at least a fixed constant, by the quadratic formula:
for (p−c)ᵀQ(p−c)=1 the second root distance at p in that direction
is 2|uᵀQ(p−c)|/(uᵀQu); eigenvalues of Q are bounded above and away
from 0. Exposed hits are endpoints of union components of at least
this length inside a bounded-diameter group. Thus only O(1) such
hits occur (use one-sided limits at vertices). Consequently each
group's pieces are graphs on intervals of bounded overlap. The two
interval lists have O(n_g+n_h) overlapping pairs, by charging each
overlap to its later start. Each pair has at most four crossings.
There are constantly many bin pairs. This bounds the cross-group
vertices by O(n_g+n_h) as required. Every exposed vertex of the
full union remains exposed within the corresponding group(s).
Summing over boundedly many neighbors proves O(n) union complexity
hereditarily within the aspect bin.

As usual work first in general position. To transfer the bound on
shallow **types**, keep one witness per realized type, and within
a homogeneous open or closed input use one common infinitesimal
shrink or expansion, respectively. This adds a constant to g and
makes all finite tests strict. Translate centers generically to avoid
tangencies and triple points while keeping these tests. For mixed
boundaries use separate net problems on the two parts at the same
relative threshold; a deep point must be relatively deep in one
part. There is no need to preserve center lines for this upper bound.

For specificity, [130 §3](../../../notes/130_uniform_dual_ellipse_aspect_bound.md)
turns hereditary O(n) union complexity into an O(R) dual net. On
a sample of size u the number of traces of bounded depth is O(u):
an intersection under at most K others is exposed with probability
at least 2^(−K−2) in a half-sample, and faces without vertices add
O(u). Repeated sample positions can be merged. On a depth layer
[k,2k), r=n/k, a maximal list of traces with pairwise intersections
<k/4 has O(r) members. Indeed the weighted unit-distance-graph proof
in 130 §3.1 retains ≥half the list as distinct constant-depth traces
on O(r) sampled ellipses. Each representative has a constant-size
local net at relative threshold 1/8 by bounded VC dimension
(the quadratic coefficient lift), hitting all its neighbors. Summing
dyadic layers starting at ceil(n/R) proves the claim.

Split the input by occupied bins, with the same relative threshold
on each nonempty bin. This costs O(RM). The general VC bound gives
O(R[1+ln R]); [the center-line bound, §3](../c4-joint-ratio-span-center/README.md)
gives O(R[1+ln t]) independently of scales. These are the desired
three upper bounds.

## 4. Primal packing and sampling

For each weight layer [k,2k) of traces on n data points, choose a
maximal family with pair intersections below ζk, ζ a small absolute
constant. Empty layers are ignored. We may assume k larger than an
absolute constant, otherwise select all points. In a bin use the
same small groups as §3. The data points covered within the groups
have total count O(n) by bounded overlap. If a group's common inner
disk contains ≥ζk points, there is at most one representative in it.
Otherwise every representative has ≥(1−ζ)k points in the annulus.
Use the same bounded covering by patches as before. Give each
representative marks in a patch and on one side of its cut containing
at least γk true points, for an absolute γ>0 independent of ζ≤1/2.
Within one patch and side, ordered by the chart's horizontal
coordinate, four genuine private alternating marks would imply
the four winners forbidden in §2. Ties cannot alternate contrary
winners. Apply §1 with t₀=ceil(ζk), choosing ζ≤γ/24 and k≥24/γ.
This bounds the number of representatives by a constant times the
group point count divided by k. Summing proves O(Mn/k) representatives.

As in [finite-ellipse-palette §2](../finite-ellipse-palette/README.md),
a round of O(n/k) independent global draws has probability ≥1/2 for
each fixed representative of giving a net inside it for all restricted
traces of relative mass ≥ζ/2. Indeed conditional on the draw count
inside it the draws there are uniform; bounded VC dimension gives
constant sample size at this threshold. After O(1+ln M) rounds
only O(n/k) representatives fail in expectation, each repairable
at constant cost. Maximality covers all queries in the layer.
Sum dyadic layers and take the minimum with general VC sampling.
For mixed queries split open and closed families and unite the nets,
so the general-position convention is harmless here as well.

## 5. Lower bounds without a scale adjustment

Keep every J-th occupied bin in increasing order, with
J=1+ceil((ln 8)/δ), and choose one actual parameter from each.
Use a finite subset if S is unbounded. Successive parameters differ
by ≥(ln 8)/δ, so a grows by a factor ≥8 and b shrinks by a factor
≥8. Thus we can take any needed length up to L=ceil(M/J).

**Dual.** Use d=min{L−1,floor(log₂ t),floor(log₂ R)}, ignoring
infinite bounds. If d≥1 take d+1 successive shapes, N=2^d.
The construction and path proof of
[the binary profile note §§3–4](../c4-prescribed-binary-profiles/README.md)
only use these two gap properties. Namely use x_u=Σ 2a_h u_h and
y_v=Σ 2b_{d−h} v_h for h=0,…,d−1 and low-first binary digits.
At level i take aligned blocks of width 2^i and height 2^(d−i)
whose two block indices are even; use one actual level-i ellipse
centered at each lower-left cell. Inside the normalized offsets
are ≤2/7 each; outside one is ≥12/7 by the dominant digit. Among
M'=N(d+3)/4 labels, buying fewer than half leaves a cell of depth
>M'/N avoiding the purchases: in every 2-by-2 parity group mark
equal parities for unbought labels and opposite ones otherwise.
At each binary switch exactly one input and one output block are
marked. The resulting N/2 paths give cells by nesting, carrying all
unbought labels and no bought ones. Take floor(R/N) distant vertical
copies. This preserves the ≤N center x-coordinates and costs Ω(Rd).

**Primal.** Reverse the selected shapes. Use
T=min{L,floor(log₂(R/2))} stages and r=floor((log₂ T)/8) when
T≥256. The [balanced-prefix argument](../c4-prescribed-spacing/README.md)
uses n'=4r·2^(T−1) records in 2^(T−1) vertical groups. At stage i each
aligned bucket of 2^(i−1) groups and horizontal prefix of length
i−1 holds 4r records. Split them independently and uniformly into
two sets of size 2r by the next horizontal bit. Every fixed selection
of ≤n'/4 records has at least n'/(8r) cells per stage with ≥2r
unselected records. Each independently produces an all-unselected
left child with probability ≥2^(−4r), conditional on earlier
stages. Since T/(8r·2^(4r))>ln 2, a union bound over ≤2^n'
selections gives an assignment with net cost >n'/4 for these children.

Use indices i=1,…,T and decreasing a_i, increasing b_i. Give each
record x-coordinate Σ 2a_i bit_i and its vertical group with
low-first bits v_j the y-coordinate Σ_{j=0}^{T−2} 2b_{j+1} v_j,
plus a distinct tiny offset in (0,b₁/100). Center each stage-i
query at the prefix sum through i and the group sum retaining j≥i−1.
The normalized tails are ≤2/7 horizontally and ≤2/7+1/100 vertically;
a wrong prefix in either direction costs ≥12/7−1/100 by the same
dominant digit bound. Thus every test is strict with exactly the given
semiaxes. Take floor(R/2^T) separated copies for global threshold
≤r and cost Ω(Rr). Bounded parameters in both lower proofs use
ceil(R)−1 separated ellipses of one allowed shape, on one vertical
center line, and their centers as sites. This completes the bounds.

## Boundary and replay

The [earlier preprint](https://arxiv.org/abs/2612.15139) and
[Pach–Tardos](https://arxiv.org/abs/1012.1240) are background, not
sources for the new uniform cut or the prescribed scale-law upper
bounds. The ordered sweep does not need an external planar support
theorem. It requires actual private alternations to be absent;
ordering marks along just one wing and treating all other true
elliptic tests as if the opposite wing did not exist is invalid.
Nothing here resolves the large-M primal gap or the free 3D sample.

Run `python3 -B check.py` and compare with CHECK.txt. The checks are
finite controls, not a formalization of the asymptotic results.
