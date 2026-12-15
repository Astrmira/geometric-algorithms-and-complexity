# Radial anchors: a shallow-pair bound at quadratic aperture

Use [four witnesses](four-witnesses.md). Points in three dimensions
have diameter ≤D, ball centers diameter ≤A, 0<A,D≤1. The open balls
have radii in an interval in [1,2] of width B≤A. Distance from every
point to every sphere is at least η, with 0<η≤1/64. The N labels
available for selection are the points (primal) or the balls (dual).
Hit every trace of size at least N/R using original labels, R≥2. Write

    P=AD,   H=1+P/η,   J=1+P²/η,   W=1+BD²/η,   L=log(2+J).

**Candidate theorem.** In either direction the minimum strong-net
size satisfies the following bound, proved in §8:

    τ ≤ C R log(2 + L + √(HW)/R).                                    (13)

First we prove the simpler bound in §§1–7:

    τ ≤ C R log(2 + L + W + √H/R).                                    (1)

In particular, at one common radius and H≤R²(log R)^O(1), this is
**O(R log log R)** as R grows, in place of the square of the
iterated logarithm. The same holds with W≤(log R)^O(1). For H=J=R² and
W=exp(√log R), (1) costs O(R√log R) without the extra iterated
logarithm. Keep the previous bounds where stronger, including
the fixed-power linear regimes of [bracketed depth](bracketed-depth.md).
For **dual selection with freely chosen radii in the interval**,
at H=J=R² and W=(log R)^β for any fixed β>0 we consequently get
the matching worst order **Θ(R log log R)**. See §8 below.
This does not prove linear cost at H=J=R² and W=1, a matching
superlinear lower for that case, or a general theorem for
O(log R)-bit input.

The estimate below is about **all shallow pairs**, not just a
sparse-intersection family. In one small chart of the dual problem,
on any h retained labels, join labels co-occurring in some trace
of restricted size ≤s. For fixed s the number of edges is

    O_s( (h+√(HW)) L + √J L³ ).                                       (2)

For primal selection the same chart bound holds at a common
radius; in general one can sum the W=1 version over ≤⌈W⌉ groups.
No global pair bound across separated patches is used.

Two ideas remove the small-quantile loss. First isolate exact pairs;
at repeated occurrences of a label i, its partners are then different.
We need only **one** partner, not two opposite arms. Second, order
the repeated winners on a transverse cut at a large scale T. At a
second cut a distance b above a lower endpoint, use a radial anchor
and a common squared shrinkage of order D²bT. This confines a
whole group of later winners to an interval of length O(Pu bT),
where u is the normalized gradient gap of the pair. A recursion
on **intervals** makes the surviving subgroups spend disjoint
portions of the original derivative budget at each tree depth.
Grouping just by location would not ensure this disjointness.

## 1. Chart and radial motion

Use the constant patch reduction and charts of
[four witnesses §1](four-witnesses.md). As there, divide the
absolute threshold over label patches and unite choices over
patch pairs; take care of trivial tests separately. For primal
selection, for counting in §§1–7 only, split the query
radii into ≤⌈W⌉ intervals of width ≤η/D². Within a group use
the equal-tangent substitution there, preserving the entire sign
table with clearance at least η/2 in the vertical comparison, and
interchange A,D. We now have the dual chart with actual local
parameters (in primal B=0 and W=1; P,H,J unchanged).

The normalized scores on a fixed sufficiently small patch are

    F_i(x,t) = (S_i−z_i)/P,    S_i=√(R_i²−t−‖w_i−Dx‖²),
    p_i=(w_i−Dx)/S_i,         G_i=F_i+G_common.

Here x is the horizontal query in normalized units, (w_i,z_i)
the center and R_i the radius. Use t≥0 for the decrement of
squared radii. We have ‖w_i‖≤cA, ‖x‖≤c, |z_i−z_j|≤cA, with
arbitrarily small absolute patch constant c. At t=0 hits beat
misses by at least g=η/(2P). We may take H≥2: if H<2, gradient
differences are bounded, and witnesses of two different exact
pairs have separation Ω(g) by comparing opposite hits and misses.
The sampling in §2 then suffices. Write f=BD/A=(W−1)/(H−1).

The common term is the reference-cap subtraction and fixed quadratic
of [shrinking arms §1](shrinking-arms.md), giving Hessians ≥Id
and bounded gradients and Hessians for the G_i, also on a slightly
larger patch. Differences of gradients have norm

    b_ik = ‖p_i−p_k‖/A ≍ ‖(w_i−Dx)/R_i−(w_k−Dx)/R_k‖/A   (at t=0).

We use the following estimates, including for arbitrarily small
gradient gaps. Over a displacement O(T) and a change in t of
O(D²T²), starting anywhere with small t, the change of the
**vector** gradient difference and of the score difference is

    O((b_ik+f)T),        O((b_ik+f)T),                                 (3)

respectively, with b_ik measured at the start. Indeed at fixed t
the derivatives in x of p_i are −D(Id+p_i p_iᵀ)/S_i. Their
difference divided by A is O(b_ik+f), since
1/S_i=√(1+‖p_i‖²)/√(R_i²−t). Likewise the t derivatives of p_i
are p_i/(2S_i²); multiplying by D²/A yields differences
O(b_ik+f). The t derivatives of F_i are −1/(2P S_i), giving
the same bound for their differences after multiplication by D².
Integrate along the segment, or use the elementary differential
inequality for b_ik+f. All O(T) constants hereafter are fixed
before taking the patch small enough.

Here is the sharper estimate at the anchor. Move x to x(t)
by following the radius of sphere i towards its center:

    D x(t)=w_i+√(1−t/R_i²)(Dx−w_i).

Thus x'(t)=p_i S_i/(2D (R_i²−t)), where p_i is constant on this path.
Write Δ_k=F_k−F_i. Then

    2P dΔ_k/dt = (p_k−p_i)·p_i S_i/(R_i²−t) − (1/S_k−1/S_i).
    −C(P b_ik²+f) ≤ D² dΔ_k/dt ≤ C f.                                (4)

Indeed the right side of the equality is minus the convex Taylor
remainder of p↦√(1+‖p‖²)/√(R_i²−t), up to O(B). The upper
bound has **no** b_ik² term. Just keeping the horizontal
coordinates fixed at positive t would not give (4).

We also use two elementary chart facts from the preceding notes:

* If i wins against a list of competitors by ≥g at some witnesses,
  take convex combinations of the 3D points on its lower cap above
  them. At their horizontal average and t equal to their 3D variance,
  i still wins against that list by ≥c₁g. This is the affine
  difference-of-powers identity of [common shrinkage §2](common-shrink.md).
* For grid side d≥c₂/√H, the number of label-square incidences
  witnessed by such a win over all other retained labels is
  O(h+√H/d), by [clipped wins §2](clipped-wins.md). This also
  counts occurrences in exact pairs up to a constant: half-sample
  the labels to isolate the label of an incidence.

## 2. Reduction to repeated pairs at one gradient scale

It suffices to count traces consisting of exactly two labels.
Indeed each shallow edge becomes such a trace under independent
half-sampling with probability ≥2^(−s), using one witness.
Take just one witness per distinct exact pair.

Put l=√(W/J). For pairs with gradient gap b≤l use grid side
d=c₃/√W. For larger gaps group by dyadic u≤b<2u starting at l,
and use

    δ = c₃/(u√J) ≤ d.                                                  (5)

Throughout take c₃ small enough; the chart can be made small
independently. There are O(L) groups. In a nonsmall group

    f ≲ P u²,    uδ=c₃/√J,    g ≍ P/J,                                (6)

since then J is large (b is small in these patches) and
(J−1)/(H−1)=P. All sides are at least c₄/√H.

In either case exact pairs witnessed in one square cost at most
a constant times the number of participating labels there.
Indeed at a representative x₀ of the square bin the directions
(w_i−Dx₀)/R_i at side Al or Au, respectively. Partners lie
in nearby bins since direction differences in normalized units
change by O(fd) or O(fδ), respectively, and f≲l when l≤1
(and f≤1 always). Use each bin with a constant neighborhood.
In such a neighborhood the two-sided approximation
[clipped wins (5)](clipped-wins.md) gives a 3D halfspace test
on labels with error in units of η bounded by
O((J l²+W)d²) or O((J u²+W)δ²). Take c₃ sufficiently small.
Thus ordinary linear 3D halfspace pair counting applies to each
neighborhood; see [paired projections §1](paired-projections.md).
The small group now costs O(h+√(HW)) by the chart fact above.

For a nonsmall group call i **eligible** at its witness x paired
with j if

    F_j(x,0)−F_i(x,0) ≥ −C₀ uδ.                                        (7)

Both-eligible pairs can therefore be counted by eligible
label-square incidences, using only those pairs in the preceding
local argument. Each remaining pair is charged just to its lower
scoring label, which is eligible. It is the only pair of that
lower label in that square: by (3) the higher label stays above
it throughout the square if C₀ is large. Thus we need only bound
the incidences with (7), **not** the repeated visits of an
arbitrarily deep winner whose partners might all be far below it.

## 3. Three local witnesses and one remote witness

For each eligible i take one such witness per δ-square, grouped
by side-d squares. The number of nonempty groups is
O(h+√(HW)) by the win count. Take a maximal δ-separated set
in each group; one chosen witness accounts for O(1) original
squares. Use the separated tree in
[four witnesses §5](four-witnesses.md): at scales δ,2δ,…
take a maximal twice-separated subset and assign each removed
point to a nearby survivor. Apart from O(1) per group it suffices
to count branching parents with at least three original descendants
and group diameter more than a sufficiently large absolute multiple
of the current scale. Indeed branching is bounded by planar packing,
parents with exactly two descendants use disjoint pairs of leaves,
and only a bounded number of survivors remain when the diameter
cutoff first fails.

For such a parent take three original witnesses, including two
child representatives, and order them y,x,z in coordinate 2,
reversing that coordinate so the shorter chord from the median
is [y,x]. Use dyadic r,T from the grid based at δ with

    r≤‖x−y‖<2r,   T≤‖z−x‖<2T,    δ≤r≤T,
    x₂−y₂≥c₅ r,   z₂−x₂≥c₅ T,    ∂₁(G_j−G_i)(x,0)≥c₅ u.              (8)

Here j is the partner at x. One of constantly many orthonormal
frames works: avoid near-zero projections of all three chords
on axis 2 and of all three partner gradient differences on axis 1,
then choose signs. A fine constant angular grid suffices by the
union bound on the forbidden arcs. T is comparable to the
tree scale. Also choose an original witness o at distance
S≥C₁ T from x, where C₁ is a sufficiently large absolute constant.
Every one of the four witnesses has a **different** partner,
by the original exact-pair choice.

Use a cut x₂=a on a grid of step c₅ T/16 in the middle half
of the interval [x₂,z₂]. For fixed T and frame, color charges
with constantly many colors so that same-i medians in a color
are farther apart than C₂ T, for any fixed C₂: their tree
parents are separated at scale comparable to T in each side-d
group, and any disk of radius O(T) meets O(1) such groups.
Finally color all labels independently red, blue or white.
Keep the charge when i is red, j blue, the other three partners
white. This has constant probability. Henceforth take any fixed
coloring and use just these surviving charges on one cut in one
frame and charge color, at fixed u,T. The shorter scales r may differ.

## 4. Common lifts and the large-cut order

For each charge use **only y,z,o** in forming convex combinations.
Then i wins by Ω(g) over all other red and all blue labels at
the resulting lifted positions. In particular the blue partner
of *any* surviving charge loses there, even if it is shared.
At the original x, i and j both beat every other red label by ≥g.

Here are two uses of the common-variance trick, with uniform
absolute constants.

1. On the cut a and each of a±c₅ T/16 one may prescribe the
   same t₀=C₃ D²T², getting positions within O(T) of x.
2. At any second coordinate a' with a'−y₂ comparable to b,
   0<b≤8T, and z₂−a'≥c₅ T/8, one may prescribe
   t₁=C₃ D²bT, getting a position within O(b) of y.
   Here comparability can be taken between b/2 and 3b.

Indeed interpolate y,z to the given coordinate. In case 1
both weights are bounded below; in case 2 the weight of z is
comparable to b/T and that of y is bounded below. The starting
variance is at most a constant times D²T² or D²bT, since the
physical cap map is Lipschitz with constant 2D. Choose C₃ larger.
Give o weight s and adjust the other two weights preserving
coordinate 2 and total mass; the changes are O(sS/T). Increase
s from zero to C₄ T²/S² or C₄ bT/S², respectively. With C₄
sufficiently large depending on C₃, and C₁ sufficiently large
depending on C₄, positivity persists and the y,o term alone
in the pairwise variance formula exceeds the target. Continuity
and the same weight estimates give both assertions. The patch
and c₃ are small enough that all caps remain in the chart.

At the main cut a with t=t₀ let the lifted positions be
(q_i,a) and put λ_i=∂₁G_i((q_i,a),t₀), indexing charges for
now by their red labels. Order by q_i. Then λ_i are strictly
increasing: distinct labels have opposite wins and strong
convexity, and equal labels have separated positions. Bin
λ at width εu, with a sufficiently small fixed ε. There are
O(1/u) bins by the bounded derivative range.

**Localization in one bin.** For charges i before k, (3),(7),(8)
give at (q_i,a),t₀

    G_j ≥ G_i−C₆ uT,             ∂₁G_j ≥ λ_i+c₅ u/2,

using the blue partner j of i. At the later position G_k>G_j,
and at the earlier position G_i≥G_k. Compare the lower tangent
of G_j from the earlier position with the lower tangent of G_k
from the later one. Equivalently,

    (λ_i+c₅ u/2−λ_k)(q_k−q_i) ≤ C₆ uT.

Thus q_k−q_i≤C₇ T. Taking C₂ sufficiently large in the coloring
excludes a repeated red label within a bin.

**Transport of order.** For any i before k in the bin, at
(q_i,a),t₀ put b=∇(G_k−G_i). Throughout the O(T) neighborhood
containing all the positions used for this bin, 0≤t≤8t₀,

    0 < ∂₁(G_k−G_i) ≤ C₈ (λ_k−λ_i),    ‖∇(G_k−G_i)‖ ≤ C₈ εu.         (9)

To verify this, use the wins of i on the two offset cuts and
of k at (q_k,a), all at t₀. Taylor subtraction about (q_i,a)
and (3), with horizontal displacements O(T), give

    c₅ T |b₂|/16 ≤ C |b₁| T + C(‖b‖+f)T² − c₆ g.
    b₁(q_k−q_i) ≥ c₆ g − C(‖b‖+f)T².

The second comparison uses the two wins on the main cut.
As fT²≲g W d², take c₃ small enough to absorb that error.
Hence ‖b‖≤C|b₁|, and b₁>0: more precisely the first-component
derivative varies by at most C|b₁|T+C fT, and the positive
mean derivative along [q_i,q_k] is at least c₆ g/(C₇ T).
Taking the patch small and c₃ small makes this variation
at most half the mean (absorb the |b₁|T term first).
Finally b₁≤λ_k−λ_i by convexity of G_k along the cut. This
proves (9), with constants independent of ε once ε<c₅/4.

## 5. Radial anchor and the short cut

In one derivative bin use subscripts x_i,y_i,z_i for the
**horizontal witnesses** of charge i in this section, not the
vertical center parameter. Let i be any charge, with blue partner
j at x_i. Consider any collection of later charges k for which

    b ≤ (x_i)₂−(y_k)₂ < 2b,        0<b≤8T.

Their z_k all have second coordinate at least a+c₅ T/4, and
(x_i)₂≤a−c₅ T/4. Let Δλ be the span of the collection's λ values.
We claim its size is

    ≤ 1 + C₉ √(P u bT Δλ / g).                                        (10)

Move x_i radially towards its own center as in (4), to squared
shrinkage t₁=C₃ D²bT. Call the result X. Its displacement is
O(D bT), smaller than b/4 and c₅ T/8 by the patch choice.
At the cut of second coordinate X₂ use §4 case 2 for all k,
with exactly this t₁. Write their positions (v_k,X₂). They are
within O(T) of X, all in the neighborhood used in (9).

At x_i before moving, i and j each beat every k by ≥g.
Throughout the radial motion the gradient gap of i,j is O(u),
by (3),(6). Integrating (4) for k and j therefore gives at X,t₁

    G_i−G_k ≥ g−C f bT ≥ g/2,
    G_j−G_k ≥ g−C(P u²+f)bT ≥ −C' P u² bT.                            (11)

Here f bT≲g W d² with sufficiently small c₃; the last step
also uses (6). In the second comparison subtract the two changes
**relative to i**. No assumption that j nearly ties i to
accuracy g at x_i is needed.

By (9), G_k−G_i increases strictly along this part of the cut;
since k wins at v_k, we have v_k>X₁. Also ∂₁(G_j−G_k)≥c₅u/2
by (8),(3),(9), taking ε and the patch sufficiently small.
But j is blue, so loses to k at v_k. Thus (11) implies

    X₁ < v_k ≤ X₁+C₁₀ P u bT.

For any two such charges k before m, the opposite wins and (9)
force v_k<v_m and

    (v_m−v_k)(λ_m−λ_k) ≥ c₇ g.

Apply Cauchy–Schwarz to consecutive increments within the collection
to obtain (10). The derivative increments are from the **main cut**,
even though the winning positions were taken at the second cut.

## 6. Disjoint derivative budgets by interval recursion

For every charge in the bin use the trimmed interval

    [(y_i)₂+ρ, (x_i)₂−ρ],      ρ=c₅ δ/4.

By (8) these intervals have length ≥2ρ and all lie inside
[a−8T,a]. Recursively bisect that domain, with the following rule
on a node of length h₀ and midpoint m. At this node the remaining
charges are in their main derivative order and their trimmed
intervals lie inside the node. Write Λ for their derivative span.

Take the **first** charge i whose trimmed upper endpoint is ≥m.
If none exists, recurse left with the whole list. Otherwise
recurse left with the prefix before i. Pay one for i, and
charge here all later k whose trimmed lower endpoint is ≤m.
Recurse right on the remaining suffix subsequence. Each k
charged here satisfies

    2ρ ≤ (x_i)₂−(y_k)₂ ≤ h₀+2ρ.

Bin this difference dyadically starting at 2ρ and apply (10)
to each bin, using Δλ≤Λ. The sum of the square roots of the
scales is O(√h₀), so the node costs

    O( 1+log(h₀/ρ) + √(P u h₀ T Λ / g) ).

A node shorter than 2ρ is empty. The child derivative spans lie
in disjoint intervals of the parent span, regardless of how the
removed charges interleave with the right child. At any depth
ΣΛ≤εu and Σh₀≤8T. Hence by Cauchy–Schwarz the radical terms
cost O(u T √(P/g)) at that depth. There are O(L) depths by (5).
The nonradical terms sum to O(T/δ) over the whole binary tree,
by summing 2^k times the remaining height at depth k. Since
√(P/g)≍√J, the bin costs

    O(T/δ + L u T √J).

There are O(1/u) derivative bins and O(1/T) cuts. By (5) a
fixed u,T thus costs O(L√J), including the constant number of
frames and colors and taking expectations over label colors.
Summing the O(L) values of T for each u, restoring the initial
O(h+√(HW)) groups per u, and summing O(L) values of u proves
(2). No multiplicative grid over the shorter gaps r was used.

## 7. Nets: repeat the argument with just one distant partner

The additive term in (2) means one cannot just claim a low
degeneracy on tiny restrictions and count cliques. We apply the
**incidence argument** above a second time, now with a constant
fraction of each trace as a clip. Put M=2+L+W. In a band
m≤|I|<2m on n labels write q=n/m. Take a maximal family with
pairwise intersections ≤b₀=⌊m/10⁶⌋, assuming m larger than a
sufficiently large absolute constant (else take all labels).
It suffices to show its size is

    ≤ M^C(q+√H).                                                       (12)

Here and below we absorb absolute factors by increasing C.
Count separately by primal query radius group, as in §1. Bounded
J or W≥√J can be skipped for (1), by the known
O(R log(2+J+W)) bound. Thus in this proof take J large, W<√J,
in particular l≤J^(−1/4). Use one witness per member.
Depth means the normalized signed score above its threshold.

**A large clip with one-sided arms.** In each of the two gradient
coordinates discard a=⌊m/32⌋ smallest and a largest hits, using
the original hit list for both coordinates and index ties. Retain
the hits not discarded in either, at least 7m/8 labels. Let w be
the larger width of the two retained coordinate intervals (after
separate trimming). For every retained i, in the wider coordinate
there are ≥a hits at distance ≥w/2 from i to one side, by taking
the discarded group on the farther side. There is **no upper
bound in terms of w** on those distances.

Call hits of depth ≥c₃ J^(−1/2) deep. When w≥J^(−1/4) and ≥m/8
retained hits are deep, pay for the member now. There are
O(√J) such members, by the mark estimate of
[four witnesses §2](four-witnesses.md): the two discarded groups
are separated by ≥J^(−1/4), and the depth cutoff is c₃ J^(−1/2).
For clarity, averages use the top b₀ hits, another b₀ deep hits
and b₀ variable hits; shared hits are paid by the top group,
so opposite advantages are Ω(J^(−1/2)). The variable third gives
a segment of marks of length Ω(J^(−1/4)), and distinct members'
marks are separated by Ω(J^(−1/4)). The mark proof only uses
this positive depth cutoff and not its relation to g.

For w≤l take all retained hits as the clip. Otherwise if ≥m/8
retained hits are deep take those as clip (now w<J^(−1/4)).
In all other cases take the retained nondeep hits. The clips are
of size Ω(m) and bounded VC dimension: they use the original
test, two gradient intervals with index ties and at most one
depth cut, fixed-format semialgebraic comparisons. Their pairwise
symmetric differences are Ω(m).

**Sampling and local counting.** As in
[four witnesses §4](four-witnesses.md) take a uniform sample S
of size ⌈C₁₂ q⌉ with C₁₂ a sufficiently large constant.
The VC unit-distance argument and Markov on full traces give in
expectation a constant fraction of members with nonempty distinct
clip restrictions and full restricted size ≤s for an absolute s.
More precisely, retain one per distinct nonempty clip restriction
among members with that size bound; the expected fraction with
empty restriction is at most exp(−Ω(C₁₂)).
For each realized sample consider just those representatives.

Use grid d for w≤l and otherwise bin w dyadically with ceiling
w₀∈[w,2w] and use grid δ=c₃/(w₀√J). With the same affine
approximation as §2, restricted clips cost O_s(1) times the
incidences of sampled clipped labels with these squares. Indeed
each clip has gradient diameter O(w), so in its query square
it meets a constant neighborhood of direction bins at the
corresponding scale. On the participating labels of that
neighborhood, the full restriction is a 3D halfspace trace of
size ≤s and hence has O_s(1) times the number of labels as its
count of possibilities. It has at most 2^s subsets. We only need
the full restriction **inside** that neighborhood, since the
whole restricted clip is there.

For w≤l the win count, half-sampling to remove the other ≤s−1
hits, costs O(|S|+√(HW)). For the deep clips δ≳J^(−1/4);
the same win count at normalized win gap c₃ J^(−1/2) costs
O(|S|+J^(1/4)/δ)=O(|S|+√J) per bin. This uses the chart win
estimate with the actual larger gap, not a new all-pairs clearance.

**Nondeep clips.** For each sampled clipped label i take one
witness per occupied δ-square, so these witnesses belong to
different members. Use exactly the groups, tree and charges
of §3, paying O(|S|+√(HW)) for initial groups by half-sampling.
At each of the three local witnesses, among ≥a distant partners
discard those hitting any of the other three witnesses (including
the remote one). At most 3b₀ are discarded. Preselect a narrow
angular sector containing Ω(m) of the remaining directions there,
by a constant angular partition. In choosing the frame avoid
near-zero first projections for all three selected sectors,
as well as near-zero second projections of the three chords.
This works by taking the sector width small compared with the
constant excluded angles, and those angles small enough to leave
an arc for the grid. After choosing signs we have the median x
and Ω(m) candidate partners j at x, all with positive first
projection ≥c₅ times their gradient distance.

Half-sample S to obtain red labels, asking that i survive and
all other sampled hits on the four witnesses be deleted.
Independently take each original label blue at rate 1/m, asking
that exactly one candidate j and no other hit of any of the
four witnesses be taken. Both events together have probability
bounded below by a positive absolute constant since the full
traces have size <2m. The two samples may overlap away from
these hits, which causes no difficulty. At successful charges
i wins over other red and all blue at y,z,o; i and j beat all
other red at x. These are exactly the comparisons used in §§4–5.

Bin the actual gradient gap of i,j dyadically at u. It is ≥w/2
and <2u, so u≥w₀/8. Consequently f≲P u², uδ≳1/√J, and (7)
holds with an absolute constant because i is nondeep and j hits.
Including c₃ in the nondeep cutoff keeps this constant independent
of how small c₃ is taken in (9) and (11).
The proof of §§4–6 applies unchanged with these inequalities:
the only use of (5) in the final bin cost is T/δ≲uT√J.
Thus each fixed w₀,u,T costs O(L√J) in expectation, allowing
all shorter scales r. Only O(L) choices occur for each of the
three indices. This proves (12), with room for the primal groups.

Finally each trace meets its assigned member in at least b₀ hits,
a constant fraction of that member. Take
O(q log(M+√H/q)) independent draws with a sufficiently large
constant. As in [paired projections §1](paired-projections.md),
the binomial lower tail and the bounded-VC sampling bound at
constant relative threshold make the probability of failing
inside any one member at most (M+√H/q)^(−C−2). Repair each
failure by a constant-size local net there. By (12) the expected
repair cost is O(q). Summing over bands with q decreasing
geometrically from O(R), and over the constant patches, proves (1).

## 8. Radius windows enter only via the geometric mean

The stronger form of (1) is

    E=√(HW),       τ ≤ C R log(2 + L + E/R).                           (13)

In the dual case simply track §7 more closely. The W dependence
for a band is confined to the initial groups with cost
O(q+√(HW)) per scale and the w≤l clips with the same bound;
the number of scales is O(L). There are no query radius groups.
Thus (12) improves to L^C(q+E), absorbing constants since L≥log 3.
The band repair gives O(q log(2+L+E/q)). Here and in the primal
case W≥√J already follows directly from
[clipped wins (1)](clipped-wins.md), and the case of bounded J
with W<√J is immediate.

In primal selection one must not pay for ⌈W⌉ groups. On a
patch in the original coordinates write the points as (v_i,h_i)
and the ball centers as (w,z), using the notation of
[primal triangles §1](primal-triangles.md). For this band set

    d_* = min{1, max{1/√W, √H/q}}.

First cover traces without m/16 hit labels in some horizontal
disk of radius Dd_*. If d_*=1 there are none; otherwise
[primal triangles §§2–5](primal-triangles.md) costs
O(√H/d_*)=O(q). Indeed those sections need only
d_*≥1/√(J+W) and absence of such a cluster; their final
sum before substituting the scale is O(√H/d_*).

Take the maximal sparse-intersection family on the rest.
For each member choose ≥m/16 hits in a witnessing disk, using
**all hits inside** it as a core. For counting the family split
the radius interval into subintervals of width at most

    c₁₃ η/(D² d_*²).

Use the fewest such subintervals, O(1+Wd_*²)=O(1+(E/q)²).
Use their respective left endpoints r₀, with c₁₃ a sufficiently
small fixed constant. At a witness of radius r in a subinterval,
pick any horizontal core point v and put

    λ=r₀/r,    w'=λ w+(1−λ)v,
    z'=z−(r−r₀) S((w−v)/r),      S(a)=√(1−‖a‖²).

Replace the test by the common-radius chart at w',z'. As in
[bracketed depth §1](bracketed-depth.md), the change in signed
vertical score is a **loss** between zero and
C(r−r₀)‖v_i−v‖² by concavity and Taylor's theorem. Thus every
original miss stays below by ≥η, and every core hit stays
above by ≥η/2. Other hits need not keep their original signs.
The chart still lies in a small patch since 1−λ≤B≤A.

Apply the proof of §7 inside this subinterval with interchanged
A,D, working at W'=1 (one radius) and with the **core** in
place of the hit list for trimming, depth cuts and arm choices.
Use a=⌊m/512⌋ for trimming and m/128 for the deep-count
cutoff. Thus ≥m/16−4a hits survive trimming and each distant
group has ≥a≫3b₀ labels. The clips still have size Ω(m) and
bounded VC dimension, with the core disk and the transformed
test as additional parameters. Pairwise intersections, and all
sample-size and deletion conditions concerning full traces,
refer to the **original traces**. To see why these substitutions
are sufficient:

* In the mark proof a competing average's ≤b₀ labels that are
  positive here may include noncore hits with higher scores
  than the core. Therefore saturate the top b₀
  **among all transformed positives**, then take b₀ other deep
  core hits and b₀ variable core hits. This leaves ample core
  labels in both distant groups. All transformed positives are
  original hits, so the same shared-mass argument applies.
* In each local affine approximation the restricted clip survives,
  and every original miss stays negative. Thus the auxiliary
  3D halfspace trace contains the restricted clip and has size
  ≤s, even if it drops some other hits. The subset count is
  unchanged.
* In the color and win counts, all needed wins compare a core
  hit with an original miss; in (7) both labels are core hits.
  The required gaps and depth cutoffs hold for the transformed
  scores. Coincident transformed horizontal queries of two family
  members cannot cause ambiguity: the higher threshold's entire
  core would be in the other's original trace.

Consequently the count per subinterval is L^C(q+√H).
After multiplying by O(1+(E/q)²), the same random repair costs
O(q log(2+L+E/q)). Summation over bands proves (13).

In particular, where E/R≥(log(2+J))^δ for any fixed δ>0, the
extra L can be dropped with a δ-dependent constant. This includes
ratios only polylogarithmically above one; it does not require
a fixed power gap between H and J.

**Matching dual window.** For the worst case with radii freely
chosen in the allowed interval, [dual span §§3–4](dual-span.md)
gives the lower bound

    Ω(min{H, R log(2R), R log(2+W), R log(2+E/R)}).

As checked in [common shrinkage §4](common-shrink.md), the tiled
lower uses only the budgets H,W,R, not P²≤η. Its combinatorial
ingredient is [Cao–Xiao–Zhao v2, Proposition 2.3](https://arxiv.org/html/2612.15139v2#S2).
For H of order R² we have E/R of order √W, so if W≥L^δ for
any fixed δ>0 the new upper, together with the standard VC bound,
matches that minimum up to constants depending on δ. In particular,
A=D=1, η=1/(R²−1), B=((log R)^β−1)η, for fixed β>0 and large R,
give H=J=R² and worst order Θ_β(R log log R). The lower uses
chosen radii, not every prescribed discrete palette, and selects
**balls**. It is not a lower for point selection.

## Reproduction

Run `python3 -B radial_pairs.py | diff -u RADIAL-PAIRS-CHECK.txt -`.
These finite controls exercise the radial sign, common variance,
order transfer, tangent pull and interval accounting, not a formal verification
of the geometric or asymptotic theorem.
