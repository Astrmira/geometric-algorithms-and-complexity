# C4: sharp joint costs of ratios, aspect span and center lines

For axis-parallel ellipses write ρ = horizontal/vertical semiaxis.
Fix a real R ≥ 2. Impose **all** of the following budgets:

* at most s distinct ratios, each in [1/c,c], c > 1;
* centers on a union of at most t axis-parallel lines (just vertical
  lines suffice for the lower bounds).

Here s,t ≥ 1 are integers; either can be ∞, i.e. that budget is dropped.
P is the worst minimum number of **input points** meeting all ellipses
containing at least a 1/R fraction of the input. D is the worst minimum
number of **input ellipses** covering every point of depth at least a 1/R
fraction of the input size. In either problem the input is finite and
nonempty. Take the worst case also over the palette and lines; the primal
palette and lines are common to all queries on that instance. This is not
a lower bound for every prescribed placement. The two problems can use
different witnesses.

**Theorem.** With absolute constants, for U = min{s,t,R},

    P = Θ(R [1 + α(U)       + min{ln U, ln(1 + ln c)}]),
    D = Θ(R [ln(2 + α(U))   + min{s, ln t, ln R, ln c}]).

Use [38jn's inverse](../../../notes/38jn_formal_proof_and_second_moment_for_full_2b.md):
A₁(j)=2j, Aᵢ₊₁(1)=2, Aᵢ₊₁(j+1)=Aᵢ(Aᵢ₊₁(j)), α(x)=min{i:Aᵢ(3)≥x}.
At c=1 both answers are Θ(R), separately. Bounds allow open or closed
ranges, and either strict or non-strict heaviness. All lower witnesses
have strict finite signs, strict heaviness for a missed query and, when
c>1, ratios in the interior. Unbounded span means take the supremum
over c. Only centers are constrained by lines, not input or test points.

In particular:

* **Cardinality and span jointly** (t=∞) answer the restricted-span
  worst-over-palettes part of [C4](../../../notes/132_research_frontiers.md#c4).
  Taking the minimum of the old cardinality and interval bounds alone
  would lose the replacement α(R) → α(min{s,R}) in the narrow regime.
* At unbounded span the center-line cost is logarithmic on **both**
  sides, whereas the ratio cost is logarithmic for P but linear for D
  until saturation. For s=t=⌈ln R⌉, both orders are R ln ln R
  asymptotically; without the line budget D has order R ln R.
* Inside one fixed bounded bucket and with t=∞ the finite **prescribed**
  progressions of the [lacunary note](../c4-lacunary-ellipse-ratios/README.md)
  (geometric or arithmetic offsets there) have exactly the two displayed
  orders with the span terms omitted, even for α(s) ≪ α(R). This holds
  after the obvious axis scaling, uniformly in the offset parameters:
  the ratios lie between b and 2b. This conclusion does not classify
  arbitrary prescribed palettes. The sharp upper bound here applies to
  them, but the matching narrow-palette lower bound uses special choices.

The key is a local alphabet bound, proved next including its sharp
leading coefficient for **words**, not for nets.

## 1. Order-three sequences with bounded repeated alphabet

Let W be a nonempty word with no equal consecutive letters and no
subsequence ABABA on distinct letters. Its alternation graph joins two
letters if either orientation of ABAB occurs as a subsequence. Put h(W)
equal to the largest number of letters common to three successive disjoint
intervals of W, using zero if there are no such intervals. Equivalently
maximize over a single middle interval, counting its letters also seen
strictly before and strictly after it. Equivalently this measures the
widest subsequence of three consecutive permutations of the same symbols.
For a pair of those symbols the three permutations must alternate their
relative order: AB | AB | BA already contains ABABA, and the cases
with either repeated consecutive order follow by reversing and renaming.
Thus they have the form π | reverse(π) | π. In particular

    h(W) ≤ clique number ≤ chromatic number.

Directly, if A precedes B on the left, follow these two letters by A
in the middle and B on the right to get an edge.

**Lemma.** For n distinct letters and 1 ≤ w ≤ n, the maximum length under
**any one** of the three caps h(W) ≤ w, clique number ≤ w, or chromatic
number ≤ w, is

    2 n α(w) + O(n)

with an absolute error constant. In particular a proper coloring by w
colors always gives O(n (1+α(min{n,w}))) even when w>n.

**Proof.** Mark first and last occurrences, once at a singleton. Cut just
after every w-th mark. There are at most 2n/w+1 nonempty pieces. Within
each piece every distinct letter either has a mark there or occurs
on both sides as well. So the piece has at most 2w different letters,
and the sum of its alphabet sizes over all pieces is at most 6n.
Applying the ordinary order-three bound here already gives the claimed
big-O, but not yet the coefficient.

In a piece on d letters, cut greedily into blocks of distinct letters,
starting a new block on each repeat. There are at most 2d+1 blocks:
at a cut the repeated letter A occurs earlier in the block, its last
letter B differs from A, and the next letter is A. If B occurred on
both sides of the block we would have B A B A B. Thus B is a first
or last occurrence within the piece. Here and below these cuts are
only for counting.

Partition its alphabet into local (occurs only in this piece), first
(also later but not earlier), last (also earlier but not later) and
middle (also on both sides). Project onto each class and compress
adjacent repeats. For each class this loses at most 2d positions
because the distinct-letter blocks contribute at most one duplicate
per join, ignoring empty projections. The compressed first sequence
has no ABAB, since a later A would complete ABABA. The last case
is symmetric. Middle has no ABA, by prefixing and suffixing B.
So the three nonlocal lengths together are O(d), using the usual
order-two bound 2d−1. Only local letters pay a full order-three cost;
if there are l>0, this is at most 2l α(l)+O(l) by
[Pettie, Theorem 1.2 and §5.2.1](https://arxiv.org/pdf/1204.1086).
Sum using Σl ≤ n, l ≤ 2w and α(2w) ≤ α(w)+O(1).

Conversely partition n into ⌈n/w⌉ nearly equal parts. Each has size
between w/3 and w (for w≤3 use the trivial lower bound 1; for w≥4
use floor(w/2)). Concatenate extremal order-three words on disjoint
alphabets of these sizes. Cross-part pairs have no ABAB, so the graph
is w-colorable. The ordinary [Nivasch lower bound](https://arxiv.org/abs/0807.0484)
on each part gives the matching coefficient, since scaling the argument
of α by a fixed factor changes it by O(1). This proves the lemma.

For convention checking, Aᵢ₊₁(3)=Aᵢ(4)≥2Aᵢ(3) for i≥2. Pettie's
table B₁(j)=2^j, Bᵢ(1)=2, Bᵢ(j)=u Bᵢ₋₁(u) with u=Bᵢ(j−1) satisfies

    Aᵢ₊₁(j) ≤ Bᵢ(j) ≤ Aᵢ₊₁(3j).

The lower side is induction. For the upper side i=1 is immediate;
j=2 uses Bᵢ(2)=2^i ≤ Aᵢ₊₁(6). For i≥2, j≥3 one has u≥4 and
u Aᵢ(3u) ≤ Aᵢ(4u) ≤ Aᵢ(Aᵢ(u)) by doubling and 2^u≥4u.
Two more applications of Aᵢ fit into the three reserved indices.
Thus Bᵢ(3) ≤ Aᵢ₊₁(9) ≤ Aᵢ₊₂(4)=Aᵢ₊₃(3), sufficient even for the
additive O(n) error. The argument uses classical local/global splitting;
no external priority claim for the refinement is intended.

## 2. Keeping both budgets in local geometry

First handle centers on ≤t **vertical** lines. Horizontal lines follow
by exchanging axes and inverting ratios. For mixed orientations assign
each ellipse to one type. Unite the two primal nets on the same sample.
For the dual split the input and use the same relative threshold on
each nonempty part; any deep point is relatively deep in at least one
part. Thus mixed directions cost at most a factor two.

We may use one primal query per nonempty heavy trace, or one test point
per realized dual type. In either finite table strictly separate all
memberships by slightly shrinking open ellipses and enlarging closed
ones, about their own centers. Holding centers and ratios **fixed**,
vary each common scale slightly further to ensure no coincident curves,
tangencies or triple boundary intersections. Indeed, against a previous
curve only critical values of the new quadratic on that curve cause
tangency. Its restriction is a trigonometric polynomial, with finitely
many critical values even when constant. Previous pair intersections
forbid finitely many more scales. The strict signs persist, and the
dual types of each subfamily are preserved by restriction. Primal
point copies may be moved into general position after this step.
In particular neither ratios nor center lines have been bought through
general-position assumptions.

**Primal window.** In the ordered windows of
[129 §2.2, §4](../../../notes/129_uniform_ellipse_aspect_bound.md)
after a common exchange/reflection of axes, every true test on a row
(x,y) is y<fᵢ(x), with

    fᵢ(x) = kᵢ + bᵢ sqrt(1−((x−hᵢ)/aᵢ)²).

All graphs are defined throughout the row window. Positive marks are
restricted to x≥hᵢ. In the single-winner word obtained from the
two samplings of 129 §4.4, every recorded winner has such a mark, and
every other retained column is genuinely false there (not merely
unmarked). Hence the corresponding full functions compare strictly.
The word excludes ABABA by 129 §2.2. In addition:

* Equal ratios forbid ABAB: three distinct forced intersections are
  impossible for two homothetic ellipses, by stretching to disks.
* Equal kᵢ forbid ABAB: squared ordinates relative to this common
  height are quadratics in x. Equal hᵢ also forbid ABAB: all four
  winning rows and the three forced intersections are in x≥hᵢ.
  There, x is single-valued given y and the squared horizontal
  displacement is a quadratic in y. Distinct ellipses do not have
  identical such quadratics.

Thus both the ratio and the center-line index separately give proper
colorings of the ABAB graph. Within a window each original vertical
line is transformed into a vertical or horizontal line. The lemma uses
the **smaller**, not the product, of the two color counts.

**Dual window.** In a subfamily with a common interior point, follow
the radial maximum about that point and cut each ellipse into eccentric
quadrants plus the linearizing cut, at most five labels per ellipse;
see [38e §2](../../../notes/38e_quadrant_union_bound.md). Each label
occupies an interval of directions. Use strict winning directions and
compress adjacent repeats. ABABA would force four intersections within
one eccentric quadrant of A, impossible by the four-root product
in 38e. Equal ratios again forbid ABAB. Color also by the pair

    (center-line index, left/right half of the quadrant).

To verify this second coloring, in an ABAB the first two intervening
crossings are within the A label's angular interval, and the last two
within B's. If the colors agreed all three would be on the same side
of the common center line, contradicting the quadratic comparison in y.
Two labels on the same ellipse cannot alternate because their intervals
are disjoint. The half bit matters: concentric ellipses with semiaxes
(2,1) and (1,2) alternate around the whole turn. We have proved a common
interior union bound O(n[1+α(min{s,t,n})]) with absolute constant,
since the label count is at most 5n and the color counts at most s and
2t. If both budgets are dropped use the ordinary word bound.

## 3. Upper bounds and where uniformity enters

Write a(u)=1+α(u). We specify the changes to the existing proofs to
avoid treating any constant depending on s,t,c as absolute.

**Primal, span-sensitive.** Use exactly the single LP layer in
[129 §2](../../../notes/129_uniform_ellipse_aspect_bound.md) with
W=n/k≤R and integral/fractional ratio G maximized over nonempty
subfamilies. Its original hitting cost is at least GW/3. By 129 §3
the dispersed part costs O(W[1+ln(1+ln c)]); that proof only required
an enclosing interval. If this pays at least GW/6 we are done with
this branch. Otherwise the concentrated part costs ≥GW/6. The
repair and second-moment argument of 129 §§4.1–4.4, up to the last
word estimate, gives the following for any 0<δ<1 if G>C/δ:

* among ≤C'W chosen columns a subsample has ≥c₀W/δ distinct marked
  depth-two pairs, each within one ordered window;
* for each group g of m_g retained columns the number of those pairs
  is at most 1 plus 16 times a possible compressed single-winner
  length, by half-sampling these columns again.

Here C,C',c₀ are absolute; a row for such a pair has **only those
two full traces** among the first subsample. The second estimate
uses one representative row per pair in group order. Adjacent
distinct pairs have probability ≥1/16 of yielding different unique
winners by retaining one exclusive member of each and no others in
their union. This is why the §2 comparisons remain true after
the second sample, even though earlier marks used interval truncations.

The resulting upper count is O(Σ_g m_g a(min{s,t,m_g}))=O(W a(U)),
since Σ_g m_g≤C'W. Taking δ a sufficiently small absolute constant
divided by a(U) contradicts the lower count. This is the only
order-three payment in 129. Consequently

    P ≤ O(R [a(U) + ln(1+ln c)]).

**Primal, span-independent.** We have O(R[1+ln s]) from the
[finite-ratio argument](../finite-ellipse-palette/README.md), and
also O(R[1+ln t]) by the following replacement in the same argument.
Within one vertical center line X, membership is

    (x−X)² < aᵢ² − (aᵢ/bᵢ)² (y−kᵢ)².

Order all points by y. Two such traces cannot have four alternating
exclusive memberships: the difference of the right sides is quadratic,
and ties in y cannot produce opposite strict comparisons. For a
maximal family on the LP copy layer with pairwise intersections
<k/12 and sizes in [k,2k), the ABAB-free packing bound of 129 §2.1
gives ≤2n/k per line, so ≤2tW representatives. Every other trace
meets a representative in at least k/12 points. As in 129 §3.4, each
round of O(W) random draws repairs any fixed representative and all
these neighbors with probability ≥1/2 by constant-threshold VC
sampling within the representative. After O(1+ln t) rounds, repair
the expected O(W) survivors separately at constant cost each.
Projecting a successful copy net back to the original points gives
the claimed bound via GW/3. Intersecting the three estimates with
the ordinary VC bound O(R[1+ln R]) proves the primal upper bound.

**Dual, span-sensitive.** Use the quantitative four-crossing cover
of [130 §2](../../../notes/130_uniform_dual_ellipse_aspect_bound.md).
On every n-element subfamily the sum of common-interior group sizes
is O(c^41 n); each exposed four-cross vertex is exposed in some group.
Using §2 above instead of the unrestricted word estimate, and the
same [Pach–Sharir bound](https://doi.org/10.1007/PL00009424) for
exposed two-cross vertices, gives hereditary union complexity

    O(c^41 n a(min{s,t,n})).

**Dual, independently of span.** There is a different hereditary
union bound O(t n). On one vertical line X, the horizontal section
of its union at height y is empty or one interval, centered at X,
of squared radius

    maxᵢ {aᵢ² − (aᵢ/bᵢ)² (y−kᵢ)²}.

Compare with zero to detect emptiness. The upper envelope of these
full quadratics and zero has O(n_X) pieces by the order-two bound,
where n_X is the number of ellipses on this occupied line. Thus both
endpoints are specified on O(n_X) intervals. Overlay two such height
partitions; there are O(n_X+n_Y) intervals and breakpoints. Within
each interval the two endpoint pairs can meet only at actual
intersections of the two fixed supporting ellipses, at most four.
Each breakpoint has only constantly many endpoints. Every exposed
intersection across lines occurs this way, since it must be exposed
within each line subfamily. Same-line boundary switches and caps
cost O(n_X) per line, including empty gaps, by the same envelope.
Summing over occupied pairs proves O(t n). This argument needs a
common orientation of center lines; the earlier two-way split of
**the net problem** handles mixed orientations, without claiming this
union bound for a mixed family.

**Turning either union estimate into a net.** To be explicit about
the dependence, for complexity O(n Φ(n)), with Φ≥1 nondecreasing,
the proof of 130 §3 first bounds the number of distinct traces of
depth at most fixed K on u sampled ellipses by O_K(u Φ(u)). Half-sample
to expose each shallow intersection with probability ≥2^(−K−2);
charge shallow faces to their incident vertices, adding O(u+1) for
faces without vertices. Strict test witnesses suffice. Repetitions
in a sample are harmless by merging repeated indices. On a layer of
depth [k,2k), r=n/k, its maximal set of representatives with pairwise
intersection <k/4 has size O(r Φ(Cr)) by 130 §3.1: the weighted
unit-distance graph argument retains a constant fraction as distinct
constant-depth traces on ⌈8(v+1)r⌉ random entries, v the absolute VC
bound. Every neighbor contains a ≥1/8 fraction of a representative.
O(1+ln Φ(Cr)) global rounds of O(r) draws and O(r) local repairs
in expectation suffice. Summing dyadic layers starting at ⌈n/R⌉ uses
Σ r≤2R. Therefore the bounds just proved give respectively

    D ≤ O(R [ln(2+α(U)) + ln c]),      D ≤ O(R [1+ln t]).

Finally D ≤ O(Rs) by taking relative nets on the s separate disk
families after stretching, and D ≤ O(R[1+ln R]) by VC sampling.
Taking the minimum yields the asserted upper order. At c=1 a single
ratio gives linear bounds on both sides.

## 4. Lower bounds with the two finite budgets kept simultaneously

The baseline Ω(R) uses ⌈R⌉−1 disjoint equal disks centered on one
vertical line, testing at their centers. We may assume the desired
additional factor is large; bounded factors are absorbed by this case.

**Local term in any positive width.** The important point is to count
the entire single-copy ellipse family *before* replicating. Use the
single-copy table and half-sampling lemma of
[38jn §§2–4](../../../notes/38jn_formal_proof_and_second_moment_for_full_2b.md)
and [38jo §§2–3](../../../notes/38jo_transposed_tables_and_sharp_dual_nets.md).
With column length r, port width m, number of ports f and L=mf columns:

* primal: r=α(U)−6, m=2·2^r. Use the rows as V vertices and the
  columns as edges of size l=r. Here V≤4rf;
* dual: take p largest with 2^p≤α(U)−6, r=2^p, m=4p². Use all
  L columns as V vertices and the full rows as edges of size l=p.

In both cases for sufficiently large α(U), 4m≤Aᵣ₊₁(4) and
f≤Aᵣ₊₁(4m)≤Aᵣ₊₂(4)=Aᵣ₊₃(3). In particular **both** L and
8V are ≤ Aᵣ₊₄(3) < U: with X=Aᵣ₊₃(3), both are at most 32X²,
absorbed by Aᵣ₊₄(3)≥2^X. For the displayed 4m bound use
Aᵢ(4)≥8·2^(i−1), and 4p²≤2·2^r for large p. The cited count
and sampling lemmas provide a nonempty retained vertex set in which
every selection of ≤V/100000 misses an edge containing ≥l/4 retained
vertices. Realize the whole finite table by ellipses with ratios
strictly in (1/c,c) by 38jn §6. Distinct columns are distinguishable
on the full table since r≥2 and pair overlaps are ≤1.

Make q=⌊Rl/(8V)⌋ **vertical translates of this one realized table**,
including its tests, far enough apart to have no incidences between
copies and no collisions of points or ellipses. Only now restrict
to the retained vertices in each copy. This uses at most L ratios
and at most L different center x-coordinates, not qL of either.
Global threshold ≤qV/R≤l/8 forces >qV/100000 selections, which is
Ω(Rl). This realizes the first term of each bound. Replication need
not preserve a common interior point, which is not required here.
In particular this step does not require the lattice refinement of
the previous note.

**Span terms.** We use the binary grid of
[the prescribed-palette construction, §§2–4](../c4-prescribed-binary-profiles/README.md).
At depth d≥1, N=2^d, the cells are (a,t')∈{0,…,N−1}². At level
i select the aligned blocks of width 2^i, height 2^(d−i) whose two
block indices are even. There are M=(d+3)N/4 selected blocks in all.
Choosing fewer than M/2 blocks leaves a cell avoiding the choices
and incident to >M/N blocks. Indeed in every level round each block
index down to even and mark blocks with equal index parities if that
representative is unchosen, opposite parities otherwise. Each binary
switch between consecutive levels joins a unique marked input to a
unique marked output. The N/2 paths determine actual cells by nested
intervals, and the mean number of unchosen selected blocks on a path
is >M/N. This is the same combinatorial guarantee for both problems.

*Primal geometry.* Use the cells as queries and the selected blocks
as input points. Here is an explicit specialization requiring no
search through a broad palette. Put G_j=16·8^j and Z₀=0, with

    Z_l−Z_(l−1) = G_{ν₂(l)},      1≤l<N,

where ν₂ is the exponent of 2. An aligned block of height 2^j has
internal Z-span at most Σ_{k=0}^{j−1} 2^k G_{j−1−k} < G_j/6
and external gaps at least G_j when present. With B_l=2^Z_l the
cell ellipse has center (A_a,B_t'²) and semiaxes (1,B_t'²), where
A₀=1 and A_l−A_(l−1)=2^(−G_{d−ν₂(l)}/4).
Thus it uses N center x-coordinates and N ratios, all with
|ln ρ| < (ln 4)G_d/6. To recall strictness, for a selected block
[u,v]×[w,z] at level i put j=d−i,

    Y=B_w·2^(−G_j/2),  η=Y/B_z,  σ=2^(−G_j/4),
    point=(A_u−η/4,Y²).

Then 2^(−2G_j/3)≤η≤σ². On the horizontal block the total A-span
is at most Σ_{k≥0}2^k 2^(−2G_j·8^k) ≤2^(1−2G_j)≤η/4. Off it
the step at the first boundary is ≥σ. The absolute horizontal
displacement Δ lies between η/4 and η/2 inside, and is ≥σ−η/4
outside. For h=Y/B_t' membership is Δ²<h²(2−h²). On the vertical
block η≤h≤σ²; before it h≥2^(G_j/2); after it h≤η·2^(−G_j).
These give exactly the desired signs. Choose d maximal with

    2^d ≤ U,           (ln 4)·16·8^d / 6 ≤ ln c.

Whenever min{ln U, ln(1+ln c)} is large, d is at least an absolute
positive multiple thereof. The strict span inequality also holds at
equality in the budget.

*Dual geometry.* Use cells as test points and selected blocks as input
ellipses. Put X_u=Σ_{h=0}^{d−1}2·8^h u_h, where u_h is bit h of u,
least significant first. Use (X_a,X_t') for the cell. For a block
with lower-left index (u,w) at level i use center (X_u,X_w) and
semiaxes (8^i,8^(d−i)). Inside, each normalized offset is ≤2/7.
Outside, at least one is ≥12/7: distinct block starts differ by
at least twice that axis length by the highest differing digit,
and the offset within a block is ≤2/7. Ratios range from 8^(−d)
to 8^d, taking d+1 values, and there are at most N center
x-coordinates. Choose d maximal with

    d+1 ≤ s,      2^d ≤ min{t,R},       2d ln 8 ≤ ln c.

Thus d=Ω(min{s,ln t,ln R,ln c}) when this minimum is large.

In either construction different selected blocks are distinguished by
their cell sets. Use ⌊R/N⌋ vertical copies, keeping both budgets.
The global threshold is at most M/N, so at least ⌊R/N⌋M/2 ≥
R(d+3)/16 selectable objects are necessary. Taking the maximum
of our separate local and span witnesses proves the sum up to
absolute constants. The two terms do not have to be witnessed on a
single sample.

## Source and audit boundary

The proof composes earlier **internal** results identified above with
the new word estimate, budget-preserving geometry and counting. The
[public earlier preprint](https://arxiv.org/abs/2612.15139) is not
a source for the present joint law. The binary relation draws on
[Pach–Tardos](https://arxiv.org/abs/1012.1240); for the VC and packing
background see [Mustafa–Varadarajan](https://arxiv.org/abs/1702.03676).
No claim is made about leading constants of the net bounds, optimal
integer precision, free 3D-ball samples, or formal verification of
the new steps.

Run `python3 -B check.py` and compare with [CHECK.txt](CHECK.txt).
The standard-library checker covers 40,582 canonically named words
(all n≤5, also n=6 up to length 11), 2,765,127 interval tests, and
15,408 exact point-ellipse signs including cross-copy exclusions on
the two grids at d=1,2,3. It verifies the three-permutation ordering,
charges, global projections, every purchase below M/2 at these depths,
and the need for a half-plane guard on radial comparisons. The center
count comparison also checks that a large **horizontal** copy shift
can triple that count. These are finite controls, not independent
certifications of the sampling or asymptotic theorems.
