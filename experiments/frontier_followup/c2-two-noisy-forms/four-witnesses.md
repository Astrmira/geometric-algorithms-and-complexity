# Four witnesses and unequal arms at quadratic aperture

In the model of [bracketed depth](bracketed-depth.md) the selectable
labels are either input points (hit each heavy ball) or input balls
(cover each heavy listed point) in three dimensions. Heavy means
incident to at least N/R of the N labels, R≥2. Point diameter is
≤D, center diameter ≤A with 0<A,D≤1. Radii lie in one interval
in [1,2] of length B≤A. At **every** ball-point pair assume the
distance differs from the radius by ≥η, 0<η≤1/64. Write

    H=1+AD/η,      J=1+(AD)²/η,      W=1+BD²/η,
    M=max{e, log(2J), W, √H/R},       L=log M.

**Candidate theorem.** In both selection directions the minimum size
of a strong net satisfies, with an absolute constant,

    τ ≤ C R L [1+log(1+(log J)/L)].                                   (1)

Take the minimum with the prior bounds; (1) is aimed at the
quadratic endpoint, not at replacing all the linear regimes.
In particular:

* For H≤R² (log R)^O(1) and W≤(log R)^O(1), the bound is
  O(R (log log R)²) as R tends to infinity. This includes one
  common radius and A=D=1, η=R^(-2).
* For H≤R^(2+o(1)) and W≤R^o(1), the bound is **o(R log R)**.
  Indeed L=o(log R), J≤H, and x log(1+1/x) tends to zero
  as x decreases to zero.

The earlier fixed-ε result does not imply either statement at
H=J=R², W=1. No linear upper there, no matching superlinear lower
and no solution of unrestricted logarithmic-bit realizability are
claimed. The result concerns a clearance on all pairs, not just a
precision chosen when reporting the data.

There are two separate losses to avoid. On the query side charge
a branching node whose descendants contain **three** witnesses.
Even if two are arbitrarily close, use the longer chord for the
cut and a **fourth** witness only for the variance. The shorter
chord costs a ratio in the trap, but the cut count pays for it.
On the label side transfer the trap to the **longer** of two
opposite arms, not the shorter. This makes the relevant width
their geometric mean. A one-dimensional quantile argument then
needs only O(1+log(1+log J/L)) blocks, not a succession of
constant-factor thinnings through O(log J/L) levels.

## 1. Charts and parameters

If M≥J^(1/256), the known O(R log(2+J+W)) bound from
[clipped wins](clipped-wins.md) gives (1). Hence assume

    log(2J)≤M<J^(1/256),    d=M^(-32),    l=1/(d√J),
    K=20+4⌈log₂(1+log J/log M)⌉.

Take J sufficiently large; any bounded remainder follows from the
same known bound (or H, W when applicable). Thus l<d, K≪log M,
and 2^O(K) is polynomial in M. Here and below a bound written
poly(M) has absolute exponent, and ≪ denotes a constant multiple.

Use the fixed small patches of [clipped wins §1](clipped-wins.md).
Divide the threshold among the bounded number of label patches,
and take unions over patch pairs. Pay at most one label for all-hit
tests and handle trivial pairs as there. Write

    P=AD,   g=η/(2P)≍1/H,   f=BD/A≤2Wg≤2M/(2(H−1)).

For selection of balls we have local label scores

    (√(r_i²−t−‖w_i−Dx‖²)−z_i)/P,

with horizontal centers w_i of norm ≤cA, radii r_i, vertical
coordinates z_i of oscillation ≤cA, and normalized horizontal
queries ‖x‖≤c for a sufficiently small fixed c. At t=0 the
signed scores after subtracting a query threshold are ≥g on
hits, ≤−g on misses. Call a positive signed score a depth.

For selection of points, split the **queries** into ≤⌈W⌉ radius
groups with widths ≤η/D². Keep the original traces and count
members of a packing separately per group, not separate nets.
Within each group [equal tangent (8)](equal-tangent.md) gives
the same chart with A,D interchanged, a common radius and f=0:
replace horizontal query w by (r₀/r)w and shift its vertical
threshold to agree at transverse point coordinate zero. The
mixed cap values then differ by O(|r−r₀| c²D²)≤η/2, since the
first derivatives agree there. Label intercepts are unchanged.
The new normalized horizontal patch may be twice as large,
still a sufficiently small constant. Thus it suffices to work
in the displayed chart; parameters in that chart are denoted
by their post-interchange names. H,J,g are unchanged.

As in [shrinking arms §1](shrinking-arms.md), subtract the same
reference cap and add the same quadratic in x so that scores
G_i(x,t) are strongly convex in x with Hessians ≥Id and bounded
first and second x derivatives. Adjust the common threshold.
Write b_i(x)=∇G_i(x,0). We use three chart facts:

1. Gradient distances are comparable to
   ‖(w_i−Dx)/r_i−(w_j−Dx)/r_j‖/A. For Δ_j=G_j−G_i at t=0,
   b=b_j(x)−b_i(x), there is a chart Y(a)=a−x+O(‖a−x‖²),
   the **same for all j**, such that

       Δ_j(a)−Δ_j(x) = b·Y(a)+O((P‖b‖²+f)‖a−x‖²).                    (2)

   For ‖p−x‖≤3T and t=8D²T², the difference gradient at (p,t)
   differs from b by O((‖b‖+f)T). These are (4),(5) there.
2. If at a bounded set of witnesses a the same label i hits at
   depths in [V,2V], combine their points on sphere i with
   convex weights β_a, setting p=Σβ_a a and t equal to the
   three-dimensional variance of those sphere points. At (p,t)
   any label missing all those traces loses to i by ≥c₁V.
   For any j, |G_j−G_i| there is ≤C₁ Σβ_a |Δ_j(a)|. This follows
   from the affine difference of powers and factoring as in
   [common shrinkage §2](common-shrink.md); the variance identity
   works for any number of points.
3. The incidences of winning labels with query grid squares of
   side δ'≥c'/√H on h retained labels cost O(h+√H/δ') for a fixed
   c'>0, by [clipped wins §2](clipped-wins.md). The same count
   times 2^s holds if instead of winning, the label hits in a
   trace of restricted size ≤s, by independent half-sampling.
   Here our gap g merely changes the clearance by a factor two.

## 2. One band and a depth cutoff independent of arm balance

In a size band m≤|I|<2m on n labels put q=n/m. We may assume
m≥C₀ K for an arbitrarily large absolute C₀, else use all labels.
Take a maximal family with pairwise intersection ≤b₀=⌊m/(1000K)⌋.
We show that its size is

    ≤ poly(M) (q+√H).                                                  (3)

As in §1 we can count separately in each query radius group.

Here is a useful mark estimate. Suppose every member being counted
has two groups of ≥10b₀ positive labels separated in a common
coordinate within that member by ≥s₀, and ≥4b₀ hits anywhere
of depth ≥h₀, 0<h₀≤1. Then their number is O(1/(s₀√h₀)).
Indeed take equal weights on 3b₀ labels: the top b₀ positives,
another b₀ deep positives, and any other b₀ positives. Allow
mixtures of the last choice. Each average at its own query beats
any average of another member by ≥h₀/3: the mandatory top part
pays all shared hits and a full third is deep. The marks x+∇G
of these averages are bounded and separated by Ω(√h₀) between
members by convexity and the two opposite gaps, just as in
[bracketed depth §2](bracketed-depth.md). Varying the last third
gives a segment of length Ω(s₀); pack separated points on it.
**The deep third need not supply the segment.**

For each member remove its top 4b₀ labels for the moment. Among
the others choose an axis from a fixed grid of ⌈M⌉ directions in
[0,π) so that at most O(m²/M) ordered pairs have first-coordinate
distance less than 1/M times their gradient distance. Indeed
each nonzero difference is bad for O(1) choices. Call a label
bad if it has more than m/(100K) such partners. There are
O(K m/M) bad labels. Sort by first coordinate, with index ties,
and take K consecutive blocks of size a=⌊m/(2K)⌋. Let s₀ be the
gap between the last of block 1 and the first of block K.
Blocks 2 and K−1 will be the two arms. All coordinates here are
gradient coordinates in the chosen axes, which can also be used
for x, (2) and the cuts.

If s₀≥d, the mark estimate with h₀=g costs O(√H/d).
If l≤s₀<d, pay also for members with ≥4b₀ hits of depth at
least d²g/s₀², by the same estimate in dyadic s₀ bins (use
the lower endpoint for separation and upper endpoint for the
depth denominator). This costs O((√H/d) log(2J)); h₀≤1 since
gJ is bounded. Every remaining label in the K blocks when
s₀≥l now has depth at most d²g/s₀².

## 3. Quantiles for an asymmetric bracket

Use interior blocks 3,…,K−2. If one has first-coordinate width
≤l, use that block for a small clip. This includes s₀<l.
Otherwise there is an interior block of width w with gaps
a₋,a₊ from the two arms satisfying

    w ≤ M√(a₋a₊),        a₋,a₊≥l.                                     (4)

To see this choose a widest interior block of width U, and
walk on its longer side towards the end of the interior list.
For a candidate block j on this walk, excluding the widest and
the last one, the gap back to the corresponding arm contains
the widest block, and the other gap contains the next block.
If (4) always fails, the successive widths obey

    w_next < w_j²/(M² U).

Starting with w_j≤U, after h failures this forces a width
≤U M^(-2(2^h−1)). There are at least (K−5)/2−1 candidates;
this contradicts widths >l, since U≤d and d/l≤√J.

In the chosen block take one nonbad label. Intersect that block
with the gradient disk about it of radius M w, using w=l in
the small case. This **clip** has ≥a−m/(100K) hits because the
representative is nonbad. It is a bounded-VC test on labels:
the block is a projection interval with index ties inside the
full trace after a single top-depth cut with index ties.
These, the disk, and the full test are bounded-complexity
semialgebraic inequalities. We have **not** imposed a bad-degree
test in the clip definition.

For any nonbad clipped i in the nonsmall case, all but m/(100K)
labels of the two arms have good projections relative to i.
Choose one good j and k on opposite arms, writing u≥v for the
two distances to i in gradient, and naming j the longer one.
Then

    l≤v≤u≤M s₀≤M d,       w≤M√(uv),
    |(b_j−b_i)₁|≥u/M,    |(b_k−b_i)₁|≥v/M                            (5)

with opposite signs. These inequalities need **no** control of
u/v.

## 4. From sampled signatures to occupied squares

Use a uniform sample S of size ⌈C₂ K q⌉ for sufficiently large
absolute C₂ (and larger C₀). A constant fraction of the family
in expectation have nonempty distinct clip restrictions and
full restricted size ≤s=C₃ K. In fact clip symmetric differences
are Ω(m/K) by the intersection bound. Apply the VC unit-distance
argument of [paired projections §1](paired-projections.md)
and Markov on the full traces, then discard an empty signature
if necessary (or use its exponentially small probability in C₂).
Discard also any member whose sampled clip includes a bad label:
the expected fraction lost is O(K²/M)=o(1). Retain one member
per remaining signature.

For a nonsmall clip, bin w dyadically, writing w₀∈[w,2w] for
the bin ceiling. For a small clip take w₀=l. Group by the
chosen axis, small/nonsmall and this bin, at cost poly(M).
Take a query grid of side

    δ = c₂/(√J M w₀)

for a sufficiently small absolute c₂. In each square bin label
directions (w_i−Dx)/r_i at its representative at side A M w₀.
A clip meets O(1) neighboring bins by the distance comparison,
since normalized direction differences change by O(fδ) and
f≪l². Group by such a bin and its constant neighborhood. The
two-sided affine approximation of [clipped wins (5)](clipped-wins.md)
within the group in units of the clearance costs

    O((J M² w₀² + W)δ²) < 1/4.

In the common-radius chart take W=1 in this estimate. Thus on
participating sampled labels (those in at least one restricted
clip of this group), full traces are true 3D halfspace tests
of size ≤s. On h such labels there are O(2^s h) possibilities:
after generic perturbation preserving the finite strict tests,
each nontrivial sign cell of the affine coefficient planes in
three query parameters has a vertex in its closure for h≥3
(the normals span, hence no line). At most eight cells per
vertex. Each defining triple with ≤s planes strictly above
becomes a triangular upper hull facet in coefficient space
with probability ≥2^(-s−3) by half-sampling, so Euler's bound
suffices, counting a lone triangle also. The cases h<4 are
immediate. Each full restriction yields at most 2^s subsets.

Consequently distinct restricted clips cost poly(M) times
the number of incidences (i, query square) with i a sampled
clipped hit; each incidence participates in O(1) groups for a
fixed grid. For small clips δ=c₂d/M and chart fact 3 proves
(3) in expectation. Otherwise subdivide **incidences** further
by a dyadic depth bin [V,2V] of i, keeping one witness per
incidence per bin. This costs O(log(2J)) bins since depths are
between g and d²g/l². The depth bin matters even for the
remote fourth witness.

## 5. Charge branching nodes only once

Fix an axis, grid and depth bin. For each sampled label i,
group its witnesses by query squares of side d. The number of
nonempty groups is ≤poly(M)(|S|+√H) by chart fact 3. In each
group take a maximal δ-separated set of witnesses; each selected
one accounts for O(1) fine squares. We charge its cardinality
except O(1) per group as follows.

At r=δ,2δ,… replace the current r-separated set by a maximal
2r-separated subset, assigning each removed point to a surviving
parent within 2r and each survivor to itself. Stop at one root.
This is a tree with bounded branching. At the step r, each
parent's original descendants are within 4r of it. Count only
branching parents, and ignore those with just two original
descendants. The latter use disjoint pairs of leaves; the tree
identity leaves at least (number of leaves)/2−1 in the sum of
(degree−1) over the other branching parents. We may also ignore
all steps where the initial group's diameter is ≤2^20 r: from
the first such step only O(1) separated points remain and hence
O(1) branchings.

At every counted parent choose three distinct original witnesses
among the descendants, including the representatives of two
children separated by ≥r. Let x be the median in coordinate 2,
and z the farther of the other two from x, y the remaining one.
Pick dyadic T from the grid δ,2δ,… with T≤‖z−x‖<2T. Thus

    T≍r,   δ≤‖y−x‖≤‖z−x‖,    (y₂−x₂)(z₂−x₂)≤0.

Take a fourth original witness o in the same group at distance
S₁=‖o−x‖>8192T (use a diameter endpoint). All distances are
≤2d. Use a grid cut spaced T/8 normal to the larger displacement
coordinate of [x,z], crossing its middle half. Apply exactly
[common shrinkage §2](common-shrink.md) to **x,z,o**, obtaining

    β_x,β_z≥1/8,  0≤β_o≤128 T²/S₁²,   p=β_x x+β_z z+β_o o,
    ‖p−x‖≤3T,      t=8D²T².

Here p is on that cut and t the prescribed variance. Witness
y is used only for the bracket, not the lift.

At fixed r and T color charges for each label with O(1) colors
to make same-color x's more than 10T apart. Indeed each is
within 4r of a 2r-separated parent in its group, and a disk of
radius 10T meets O(1) of the side-d groups. Thus same-label p's
are more than 4T apart within a color. Throughout,

    V ≤ d²g/s₀² ≤ d²g/w² ≪ M²d²δ² ≪ T².                               (6)

Independently half-sample S, keeping a charge if i survives and
all other sampled hits at x,y,z,o are deleted. Each survives with
probability ≥2^(-4s−1). On the same cut and color these surviving
labels win by ≥c₁V at their p by chart fact 2. Consequently the
number of such charges on any k intervals of total length a is

    O(k+√(a/V)).                                                       (7)

As in [bracketed depth §4](bracketed-depth.md), ordered increments
in location and winning derivative have product ≥c₄V by convexity
and opposite gaps for distinct labels, or by strong convexity,
separation and (6) for equal labels. Derivatives are ordered
even across the gaps of the union. Sum by Cauchy–Schwarz using
the **one** bounded derivative budget.

## 6. Asymmetric interpolation in both coordinates

At each charge there are Ω(m/K) good choices from **each** arm
of its trace at x that miss the other three traces y,z,o: at
most 3b₀ are shared and ≤m/(100K) have bad projections. The
four traces belong to distinct family members because the four
witnesses are distinct queries with the same repeated i. Take
a further independent sample of all n labels at rate C₅ K/m.
With constant probability it supplies both choices and has
O(K) hits on those four traces together, by the two empty-set
bounds and Markov. For a surviving successful charge choose
one such pair and use (5); bin u,v dyadically, costing poly(M).
All subsequent counts hold for the realized samples. No particular
dyadic bin was required to carry a positive fraction in advance.

First if V≥M^(-8) vδ then u≪δ. Indeed using (5), (6),

    M^(-10) w²δ/u ≤ V ≤ M²d²g/u²,

hence u≪M^14 d²δ by Jg≪1 and the choice of δ. By (7) on each
whole cut and O(1/T) cuts, this case costs

    O(M⁴/(T√(vδ))) ≪ M⁴/(δ√(uv)) ≪ M⁶√J.                            (8)

Otherwise V<M^(-8) vδ. Let j be the longer arm in (5). Write
B₁,B₂ for the **unit vectors** along the gradient differences
to j,k, respectively. For a=y,z,o set R_a=‖a−x‖. Then for
both unit vectors B we have

    B·Y(a) ≤ C₆(V/v + u R_a²).                                        (9)

Indeed the arm label hits at x but misses at a. Its score
difference from i at x is ≥−2V, at a it is negative. Apply
(2), divide by its own gradient distance and use f≪l²≤uv.
The right side is O(M^(-8) R_a) since R_a≥δ, u≤Md,
R_a≤2d. The first components of the unit vectors have opposite
signs and magnitude ≥1/M. Hence |Y(a)₂|≥c₇ R_a/M; otherwise
one of the two dot products is too large. Since Y(a) differs
from a−x by O(R_a²), its second component preserves sign.
In particular y and z are on opposite sides.

For each a choose h from y,z on the opposite side of x.
In Y(a)+λY(h) cancel the second coordinate, so
0<λ≤C M R_a/R_h. Applying (9) to **both** unit vectors bounds
the absolute value of the remaining coordinate by

    C M [V/v+u R_a² + λ(V/v+u R_h²)].

Subtract λ times (9) to get a lower bound for B₁·Y(a); combine
with the direct upper bound. As R_h∈[δ,2T] this yields

    |B₁·Y(a)| ≤ C M²[(R_a/δ)V/v + u(R_a²+R_a T)].                     (10)

In particular at z, (2), (10), Δ_j(z)≤0 and Δ_j(x)≥−2V give
|Δ_j(x)|≤C M² F, where

    F=(T/δ)(u/v)V+u²T².

At the remote witness o the right side in (10) may be much
larger. But β_o≤128 T²/S₁², so multiplying its score loss
from (2),(10) by β_o gives O(M² F) again. By chart fact 2,

    |G_j−G_i|(p,t) ≤ C M² F,
    |∂_cut(G_j−G_i)|(p,t) ≥ c₈ u.                                    (11)

For the derivative, (10) at z and the chart error imply
|B₁·(z−x)|/T≪M²[V/(vδ)+uT]+T=o(1).
A unit vector nearly normal to this chord has a component
bounded below along the cut, by choice of its normal axis.
The derivative change to (p,t) is O((u+f)T)=o(u). This is why
we used the **longer label arm** and **longer query chord**.

## 7. Count along the cuts and repair

Use the union of the two later samples (the half-sample of S
and the further sample of all labels). At p only O(K) scores
can exceed i by chart fact 2 and the sample conditions. As in
[bracketed depth §6](bracketed-depth.md), the set above i,
adjoining i or j, gives two equal-size sums within O(M² F)
of optimal with slope difference ≥c₈ u. If j is already above
i, use the set above i and exchange j for i instead.

For each such size, the maximal sum is convex with derivative
range O(K). The supporting tangents of the two near-optimal
sums imply a derivative increase Ω(u) in an interval about p
of radius C₉ M² F/u: compare the two outward secants with
the tangents. This radius is o(T) by the small-V condition.
Extend the cut slightly in the fixed chart as needed. For
fixed dyadic u,v bins these radii are comparable. Take maximal
disjoint intervals per size and dilate by a constant; over
the O(K) sizes this covers the successful positions by

    O(K²/u) intervals of total length O(K² M² F/u²).

Apply (7), still valid in the original half-sample, to the
union. The cost per cut is ≤poly(M) √(F/V)/u. Multiplying by
O(1/T) cuts gives

    poly(M) [1/√(uvTδ) + 1/√V] ≤ poly(M) √H,                           (12)

since T≥δ, w≤M√(uv), δ≍1/(M w√J) and V≥g. This cancellation
does not require either ratio T/‖y−x‖ or u/v to be bounded.

Take expectations, losing at most 2^O(K) for the two later
samples. All dyadic counts above are O(log(2J)) each (including
depth bins, by the relative bound following §4). There are a
fixed number of such indices. Thus the tree charge bound,
(8),(12), and the initial side-d groups bound all incidences by
poly(M)(|S|+√H). By §4 and |S|=O(Kq), including the mark count
and the at most ⌈W⌉ primal query groups proves (3).

Finally, every trace assigned to a maximal-family member meets
it in at least b₀ labels, a fraction ≥c₁₀/K. Draw

    ⌈C₁₁ q K [log M + log(2+√H/q)]⌉

labels independently, repairing failed relative c₁₀/K-nets
within each member. For detail, the mean local count is between
D₀ and 2D₀ with D₀ the draw count divided by q. A binomial
lower tail and the usual VC double-sampling bound on the first
⌊D₀/2⌋ local draws give failure probability at most
C(1+D₀)^C exp(−c D₀/K), since the full traces have bounded
VC dimension. A deterministic local repair costs O(K log(2K))
by the same bound. As K=O(log M), (3) gives expected repair
cost O(q) for sufficiently large absolute C₁₁. Summing the
band costs with q halving from O(R), and using √H/R≤M,
proves (1).

## Reproduction

Run `python3 -B four_witnesses.py | diff -u FOUR-WITNESSES-CHECK.txt -`.
The integer/rational controls check the quantile recurrence,
branch charges and asymmetric cancellations, including failures
of the balanced substitutes. They do not certify the asymptotic
argument or its novelty.
