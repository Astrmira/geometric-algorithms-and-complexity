# Geometric marker payment beyond supported coarser runs

Keep the shift-widening model and notation from
[coarse runs](../c1-allshift-coarse-runs/README.md):
D=d+1 levels, address Y of length i and X of length d−i at
level i, a-cell horizontal length max(0,d−i−a), total original
label weight W. Witnesses and targets have strict common
rank-five forms (e.g. actual positive-inside ball powers
f(p)=R²−||p−c||²), and targets can be clipped to level
intervals only after computing the full-level trace.
The numerical forms may be scaled by any positive constant.
This theorem concerns the prescribed traces, not all balls.

Fix positive integers G≤H. Choose one representative of
each nonempty cell. For each nonflat a-cell U choose one fixed
marker m_U in its (a+G)-parent but outside U. A cell whose
shift would exceed d is not called nonflat. For a target at a
and three distinct ordered hit cells X,U,Y with U nonflat,
say (X,U,Y) is paid if a nonnegative linear combination of
the target form and any selected coarser forms with
G≤b−a≤H is positive on all of x,y,m_U, where x,y are
the chosen representatives of X,Y. This includes slack
payments with no selected coarser test taking both endpoints.
The combination need not be a selected test.

Call a consecutive run of actual hit cells paid when every
such triple in it is paid. Singletons and pairs vacuously
qualify. The test may use different coarser forms per triple.
For the union of all targets admitting at most R paid runs,
write τ(k) for the minimum number of original labels hitting
its k-heavy targets. As G→∞ with RH=o(D),
```
 Σ_{k dyadic>0} k τ(k) / (W D²)
   = O( G^(−1/2) + [log(D/(RH))]^(−1/3) ).
```
The prior supported-run condition implies the paid condition
using one coarser form, since coarser membership at both endpoints forces
membership at U and at m_U. Below is a genuinely disjoint
example showing the converse fails for the path even with
exact 3D balls and one coarser form per triple.

## 1. Linear sparsity with optional blockers

Use the [common-marker graph lemma](../c1-head-sparse/README.md#1-the-geometric-counting-primitive):
if two strict forms for each edge select its endpoints only
among graph vertices and have opposite signs on a common
separate marker, the simple bipartite graph has ≤193 vertices'
worth of edges. More generally suppose one form is exact and
the other selects at most b extra vertices and has the
opposite marker sign. Independently retain every vertex with
probability 1/2; retain every edge whose endpoints both survive
and whose indicated blockers all disappear. Each edge survives
with probability ≥2^(−2−b), so the expected counts and the
original lemma give |E|≤193·2^(2+b)|V|. Strictness of the
positive combination on all remaining nonendpoints holds in
the application below because all its used terms strictly
exclude these nonendpoints, not by merely assuming zeros are
counted as negatives.

## 2. Count paid stretches

Put L=floor(D/R), J=floor(log₂(L/H)/2) and
ε=max{G^(−1/2),J^(−1/3)} for large enough D. Handle the
last G shifts separately by buying one representative per
a-cell of weight ≥k/D. At each such shift geometric summation
charges at most 2D times the total cell weight W; this adds
O(WDG), negligible since G≤H, RH=o(D) and in particular
G/D≤L^−1H=O(2^(−2J)). With the shift horizon now available,
use the prior flat-cell and inclusion-minimal heavy-cell buys,
and partition levels into blocks of length L. An unhit heavy path has at
least (1−ε)εD nonflat hits of weights [εk/D,k/(εD)).
Intersect its ≤R runs with the blocks: ≤4R pieces result
and one contains ≥εL/8 of these hits. In a block and
fixed a, count only this class of cells, of total count n.

A stretch is a contiguous part of the filtered list inside
a paid piece. The endpoints determine the whole stretch.
For first/last level separation s>4h and successive
gaps ≤h, split at the last hit at or before the midpoint
as previously: the pivot is interior and the two subspans
are ≤floor(s/2)+h. At fixed pivot U make the bipartite
graph of endpoints of the stretches. For each edge choose
its paid certificate. There are always at most **three**
terms needed in the combination: evaluate every form at
(x,y,m_U) and apply conic Carathéodory in R³ to the
particular strictly positive value vector. Explicitly, if
more than three terms have positive coefficients, a
dependence of their value vectors has some positive
coefficient after a sign choice. Subtract a maximal
nonnegative multiple of the dependence, keeping all
coefficients nonnegative while eliminating at least one
term. This does not require preserving the combination as
a function on other vertices. Group edges by largest gap of an
involved coarser form and the bits forgotten at each
endpoint across that gap; at most H·2^(2H) groups.

Inside a group the target form selects both endpoint
representatives and misses all other vertices and the
fixed marker. Each coarser form selects at most one
vertex at either endpoint level. Indeed the prefix used
by that form is at least as long as the shortest prefix
in the group; two same-level vertices which both match
it have the same shortest prefix and vertical address,
and the group conditioned their remaining bits to be equal.
This claim does not require that either selected vertex
is actually one of the edge endpoints. The positive
combination therefore has at most six blockers and selects
both endpoints and the marker. Section 1 gives linear
edge bound with factor 193·2^8.

Every vertex together with U determines one sub-stretch
of a paid piece, so summing vertex counts at a fixed pivot
level costs at most twice the maximum for the subspan.
An absolute constant C in the recurrence suffices:
```
 F(s) ≤ n·2^(4h) + C L H · 2^(2H) F(floor(s/2)+h).
```
For span ≤4h the earlier cell fixes the horizontal prefix
of the later and limits its possible vertical extensions
to ≤2^(4h). Use h_j=floor(L/2^j), 1≤j≤J. Recursion depth
is O(j+1), and even after summing the at most L² endpoint
level pairs the stretch count is
n·2^[4h_j+O((H+log L)(j+1))] ≤ n·2^(5h_j) eventually.
Indeed H J=o(sqrt(LH)), log²L=o(sqrt(LH)),
and h_J≥sqrt(LH)−1.

The rest is exactly the gap charge and random repair from
[coarse runs §3](../c1-allshift-coarse-runs/README.md#3-sampling-and-integration).
In brief, some h_j stretch has ≥εJ h_j/24 hits since the
total of h_j times the number of pieces at that cutoff
is ≤3L. Sample each cell at rate min(1,192/(εJ)):
in the nontrivial case the expected number of such
missed stretches is ≤n Σ_j exp((5 log 2−8)h_j)
=O(n/J). One repair per missed stretch gives O(n/(εJ))
cost. A cell of weight w contributes only at k≤Dw/ε;
sum dyadically then over all D shifts for
O(WD²/(ε²J)). The flat and large purchases cost
O(WD²/(εG)+εWD²) as before. This proves the claim.

## 3. Exact geometric dual at a failed payment

For strict target ball form f, coarser form g with g(m)>0,
a sufficient condition at both endpoint representatives is
```
 g(m)/(-f(m)) > max(0,-g(x)/f(x),-g(y)/f(y)).
```
Choose the relative target coefficient λ between the two
sides; then g+λf is positive at all three. The criterion is
invariant under individual positive rescalings. It even
certifies the selected endpoint signs when g is negative on
the entire target hit list except at U.

More generally a triple is **unpaid if and only if** some
probability vector w on (x,y,m) has
```
 Σ w_i f_T(p_i) ≤ 0    for the target and every allowed coarser T.
```
Indeed the cone of evaluation vectors and the open positive
orthant are disjoint. Separate them by a nonzero functional:
it is nonnegative on the orthant and nonpositive on the
cone by homogeneity, so can be normalized to Σ w_i=1.
The converse follows by evaluating any putative positive
combination. The target signs force w_m>0 and, with
δ=−f(m)>0, η=min(f(x),f(y))>0, they force
1−w_m≤δ/(η+δ).

For actual Euclidean balls, put p_w=Σ w_i p_i and
V_w=Σ w_i||p_i−p_w||². By expanding squared distance, the
same condition is exactly
```
 R_T² ≤ ||c_T−p_w||² + V_w    for every allowed ball T and the target.
```
Equivalently one point in the affine lift triangle of
(x,y,m) has nonpositive interior power for all these
balls, and its elevation above the paraboloid is V_w.
Thus a failed marker payment gives a simultaneous geometric
certificate on three actual sites, not just a statement
about omitted trace patterns. This uses the positive-inside
orientation; normalization of any individual form by a
positive scalar does not change it.

Consequently an appropriate strengthening of the
[residual inverse](../c1-allshift-inverse/README.md) is:
at all but o(D) of the hard thresholds, retain a subfamily
still costing at least half the assumed bound whose
filtered paths need >R_j paid runs at every H_j on that
proof's grid with the same R_j. Define paid
runs on the filtered lists with the fixed original marker
and representative choices, allowing all selected
coarser witnesses. This follows by the identical union of
nets. This is NOT a
pair incompatibility statement: a failure involves
three hits, and the interval-packing equality used in
the original inverse does not apply to paid triples.

## 4. A real sequence with no coarser two-hit witness

Fix d≥4, take target a=0, any b∈[1,d−2], G=H=b.
At levels i=0,…,d−b use two labels P_i,M_i. Their Y is
0^i; P_i has X=0^(d−i); M_i differs by flipping the bit
in position d−i−b+1, counting from one. The target's
words are zero. For each j use a single later test at b
whose t is zero except bit j+1 (available as j≤d−b),
and s is zero except bit d−j−b+1. Its trace is exactly
{P_j,M_j}: at i<j the horizontal prefix tests the flipped
bit, at i>j the vertical prefix tests the flipped bit, and
at i=j both flipped bits are beyond the tested prefixes.
The only coarser witness of any hit is the corresponding
singleton hit, so the support number is the full path
length, and there is no coarser test taking two path hits.

Put s_i=i/(10d), u_i=((1−s_i²)/(1+s_i²),2s_i/(1+s_i²),0).
Then ||u_i−u_j||≥1/(6d) for i≠j. Set ρ=1/(100d),
η=ρ^4/100, P_i=(1−ρ/2)u_i, M_i=(1+η)u_i.
The unit ball about the origin realizes the target. The
ball of radius ρ about u_j realizes the j-th later test:
its own two distances are ρ/2 and η, other distances are
at least 1/(6d)−ρ/2>ρ. All coordinates and radii are rational.

For every triple P_i,P_j,P_k, the j-ball pays the marker
M_j: g(M_j)≥ρ²/2, −f(M_j)≤3η, f(P_i),f(P_k)≥ρ/2,
and |g(P_i)|,|g(P_k)|≤4. Hence a ratio ≥ρ²/(6η) pays
against endpoint ratios ≤8/ρ. The full path is one paid
run. The gap or path length can grow with d subject to
the displayed index ranges; this is a separation of
certification conditions, not a full-log hard sample.
