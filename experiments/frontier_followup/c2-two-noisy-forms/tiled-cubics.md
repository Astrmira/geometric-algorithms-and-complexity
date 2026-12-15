# Sharp seven-equation nets through residual power 5/3

In the [rank staircase](rank-staircase.md), let m=7. For every fixed K,

    δ ≤ K γ^(5/3)    ⇒    τ ≤ C_K min{N, R [1+α(R)]}.

Thus in that note's table **replace 7/4 by 5/3** in the A column.
In particular the worst order is exactly A under any budget
O(γ^(5/3)) that is not O(γ²), by the strict cubic lower bound there.
This sharpens [the earlier sublogarithmic result](separated-cubics.md)
at the same power. We make no unrestricted C2 claim.

Two issues with the earlier proof are coupled. A cubic can have
unreliable signs at some of the comparison nodes; one cannot afford
to delete even one of five. And one cannot simply discard or reorder
rows with nearby parameters: arbitrary private alternation can
occur inside one short interval. We use a weighted divided difference
in the first step and retain whole parameter tiles throughout the
fractional hitting argument in the second.

## 1. A tiled hitting lemma

Let a finite ordered set of rows be partitioned into consecutive
tiles. For a bounded-VC family of actual traces suppose that on
**each tile**, on any list of copies of its rows, strong nets of
size O(r) exist at relative threshold 1/r for r≥1. Call a sequence
separated if its tiles are strictly increasing.

Use the counting layer of [38jq §1](../../../notes/38jq_mixed_cover_sampling_and_linear_repairs.md),
on copies, with B=C (actual traces), k≤|C_i|<2k, n copies and W=n/k.
Copying preserves tile membership and order, ties by any fixed rule.
Assume in any such layer we may pay O(W) rows, then for each
remaining trace choose one of a constant number g of colors and
an interval J_i of rows, with

    B_i = C_i ∩ J_i,      |B_i| ≥ ρ k

for fixed ρ>0. For two columns of the same color suppose no
**separated** sequence of five rows alternates between B_i outside
C_j and B_j outside C_i. Here and below k may be taken arbitrarily
divisible; we may decrease ρ to a positive rational.

Then the integral hitting cost on the original family of nonempty
traces is O(τ* [1+α(τ*)]), where τ* is its fractional hitting
number. In particular at threshold N/R this is O(R [1+α(R)]).
We give details because the usual five-letter condition is *not*
assumed at consecutive rows.

### 1a. Counting on tiles

Suppose in one color there are m selected columns with some marked
rows, each such row hit by **exactly two** selected columns, both
marking it. A row can be omitted altogether. Assume each pair
accounts for at most z rows, and each column has at most z marked
rows in any single tile. For s=2 or 3 assume no separated
alternation of length s+2 between marks of one column outside the
other actual trace and vice versa. Then the total number of these
rows is

    O(z [m + λ_s(m)]),                                               (1)

where λ_s is the ordinary Davenport–Schinzel extremal function.
The same statement holds if the ambient traces used for exclusions
are larger than the marks but smaller than the target traces, as
long as exactly two such ambient traces hit each row.

Independently keep each column with probability 1/2. Each tile
gives a block consisting of the distinct surviving winners of its
rows (exactly one kept hit). No length s+2 alternation across
distinct blocks is possible. The **sum of block sizes minus one
per nonempty block** is O(m+λ_s(m)). To see this, list each block
most-recently-seen first, updating recency by this very listing.
Omit each symbol's first occurrence and collapse equal neighbors.
For any two symbols this order inserts no extra alternation:
a two-symbol block following either symbol lists the last one
first. More precisely in the full two-symbol projection, a switch
inside a double block can be represented by its second symbol,
the previous run being already represented in a prior block.
The only exception is the very first nonempty projected block
if double; its first symbol is removed, and the second is also
removed there. Thus after deletion the number of alternating
runs is no greater than obtainable from distinct blocks.
Collapsing removes at most one symbol per nonempty remaining
block, since each block lists distinct symbols. This is the
two-orientation recency argument, related to
[Pettie, Theorem 4.1](https://web.eecs.umich.edu/~pettie/papers/FH-J.pdf);
here we forbid both orientations. We use the standard
[order-three bound](https://arxiv.org/abs/1204.1086).

In a tile with d≥3 distinct endpoints among its pairs, the expected
excess over one winner (positive part) is Ω(d). For d≥8 each
endpoint has probability at least 1/4 of winning on an incident
edge, so the expected excess is ≥d/4−1. For 3≤d≤7 choose two
different edges. With probability ≥1/16 they produce two different
winners (kill a shared endpoint if there is one). Each such tile
has at most dz rows. The block bound proves (1) for these tiles.

In tiles with only two endpoints take one representative per
**distinct pair**, ordered by tile. Distinct pairs necessarily
give distinct tiles here. Each consecutive pair of representatives
has probability ≥1/16 of producing two different singleton
winners, by the same argument. The singleton winners after
collapsing have length ≤λ_s(m), so there are at most 16λ_s(m)+1
different pairs, each of total mass ≤z. This proves (1).

### 1b. The local linear lemma with tiles

In [38jq §4](../../../notes/38jq_mixed_cover_sampling_and_linear_repairs.md)
assume four-letter exclusion between non-neighbors only on
separated rows. Require in addition linear nets on copies in a
single tile for the **actual targets**, even when the fractional
supports are smaller. Its conclusion
still holds.

Indeed in that lemma's own counting layer pay tile nets at
absolute threshold ξk for a small fixed ξ, cost O(W/ξ); omit
tiles with fewer copies. Every surviving support then has <ξk
copies per tile. Use its original conflict relation (neighbors
or support intersection ≥ξk), repaired for O_ξ(1) by the same
VC argument. Unless the claimed linear bound already holds,
38jq §2 still gives m=⌈4W⌉ sampled columns, no conflicts and
second moment ≤640·4² n. To check constants: if G, the maximum
target/support ratio of §1 there, exceeds 12 times the preliminary
cost divided by W and 48·4 times the per-column repair cost, the
remaining integral cost before each selection is ≥GW/6, since
the initial cost is ≥GW/3. Even using GW/12 instead gives the
stated moment bound via conditional probability ≤12/W.

At least (4−1)n repeated support incidences occur after deducting
one per row. As in 38jq §3 discard degree >H for a sufficiently
large absolute H, losing at most 640·4² n/H. Thus Ω(n) rows
have at least two hits and degree ≤H. Designate two per such
row and subsample independently at probability 1/2. Some
subsample has Ω(n) rows hit by exactly the designated two,
using **support hits**, not targets. Their per-pair and per-tile
per-column counts are <ξk. Now (1) at s=2 gives O(ξ k W) rows,
a contradiction for small fixed ξ. No hidden dependence on ξ
enters the moment or the subsampling constants.

### 1c. Repair and global conclusion

In the original layer additionally pay tile nets at threshold
ζk, cost O(W/ζ), for ζ small. Trim q=ρk/8 marks from each end
of B_i, obtaining D_i. Fix μ=ρ/64 and require ζ<μ/10. As in
[38jr §§1–4](../../../notes/38jr_marked_alternations_and_one_sided_repairs.md),
repair conflicts with E from actual intersection ≥μk or
same-color |D_E∩D_F|≥ζk. The former cost O(1) by a VC net on
C_E. In B_E choose the first and last rows a,b and every
max(1,⌊ζk⌋)-th row. For any missed conflict F the first and last
common trimmed rows u,w enclose a selected z strictly between
them. Thus a<u<z<w<b, with a,z,b outside C_F.

Put t₀=q/2. If F has fewer than t₀ marks before a and fewer
than t₀ after b, there are at least t₀ marks in (a,u) and at
least t₀ in (w,b). In the first set avoid C_E and the tiles of
a,z; in the second avoid C_E and the tiles of z,b. This is
possible since μ+2ζ<t₀/k. With a,z,b these violate separated
five-letter exclusion. Thus F extends by at least t₀ marks on
one side. Treat the right side, reversing order for the other.

Use on Y=B_E the supports R_F=Y∩C_F∩[min D_F,∞), contained
in B_F by the interval property, of size ≥ζk. Two such supports
with actual intersection <μk cannot alternate privately on four
distinct increasing tiles: for F,G,F,G the last three positions
are actually private, since both suffix starts have been passed.
Prepend a B_F mark before min D_F and append one beyond b, each
outside C_G and avoiding the tile of the respective adjacent
retained position. There are q and t₀ candidates respectively;
μ+ζ<t₀/k. This gives the forbidden five. Apply §1b with neighbors
defined by actual intersection ≥μk. Suffix restrictions preserve
bounded VC dimension. The tile
assumption of §1b is on targets: an actual net at threshold ξk
on each tile hits every target whose support has ≥ξk copies
there, regardless of suffix starts. The neighbors
are repaired by a constant-size VC net as above. Giving each
row of Y weight 1/(ζk) costs ≤2/ζ, proving O(1/ζ) total repair.

Finally let G be the maximum integral/fractional ratio on the
original family. For fixed A≥8g/ρ, unless G=O_A(1/ζ), the same
conditional sampling argument as in §1b gives m=⌈AW⌉ mutually
nonconflicting columns of second moment ≤640 A² n. The trimmed
marks number ≥3ρAn/4. Deduct at most gn first marks per color
and row. Discard rows of degree >H with H sufficiently large
depending only on A,ρ. As in §1b, for one color a subsample
retains Ω(n) rows with exactly two actual hits, both marking.
Apply (1) at s=3 with z=ζk to get

    Ω(n) ≤ O(ζ n [1+α(τ*)]).

All implicit constants are independent of ζ. Taking ζ a small
fixed multiple of 1/[1+α(τ*)] proves the tiled hitting lemma.
Every preliminary payment and repair on copies projects back
to original labels.

## 2. Five nodes suffice in the noisy tube

Use [separated-cubics §§2–3](separated-cubics.md) with h=√γ and
η=h^(4/3). We recall the exact estimates needed. There are
boundedly many groups; in each,

    L=t²+ρ',   |ρ'|≤ε η²,   |t|≤C√η,   ‖Y‖≤Cη,
    F=A(t)+(c+d t)L+P(t)·Y,   |F|≤ε γη,

after subtracting representatives, for an arbitrarily small
**fixed** ε>0. The coefficients are bounded, A,P are affine,
P not identically zero, and either |d|≥c₀ or ‖P(t)‖≥η
at all rows. Actual hits have negative scores

    S_i=a_i+b_i t+c_i L+v_i·Y,

with bounded coefficients and absolute margin ≥c₀γ, adjusting
c₀ after the generic perturbation of v_i there. Tiles have
length h; each admits linear nets on any copies by replacing t²
by its tangent and grouping O(γ) offsets before taking
[3D halfspace nets](https://arxiv.org/abs/1410.3154).

Work on even and odd tiles separately so distinct tiles in
one list have gaps ≥h. On each counting layer pay the two
extreme rows and tile nets at threshold k/100. Then every
survivor has

    |b_i| ≤ C₁ (√η + η/h) ≤ C₂ η/h

by the monotone polynomial argument of separated-cubics §2.
Pay also every k/100-th row as guards. Each survivor has ≥k/3
hits of one fixed sign of det(v_i,P(t)), in an interval flanked
by guards of that same sign: indeed the affine determinant
changes sign at most once, its zero rows are in at most one
tile, and trimming the initial and final partial guard gaps of
each sign costs at most 2k/100 per sign. Use the chosen sign as
color and that guard-bounded interval as J_i. If P vanishes
at some rows the determinant is still nonconstant unless
identically zero, excluded by genericity for a list containing
any row with P≠0. A list without such rows is already one tile.

For a hypothetical separated alternation i,j,i,j,i of private
marks, write

    P=R_i v_i+R_j v_j,   M=|R_i|+|R_j|,

with R_i,R_j affine. On the middle three nodes the determinants
have the chosen common sign. If at the first node j has a
different sign or zero, replace this node by the preceding
flanking guard of i. The determinant for j is now strictly of
the opposite sign by affinity (the following j mark has the
chosen sign); both scores are positive. Do the symmetric
replacement at the last node if needed. The gaps remain ≥h.
Consequently on the resulting five nodes the values

    V=−R_i S_i−R_j S_j

alternate strictly with |V|≥c₀ γ M. Indeed, at an i-private
node the sign is that of R_i, whose sign is given by the j
determinant up to a fixed factor. On a replacement guard R_i
has flipped and R_j has not, giving that same desired sign
for V. In particular M>0 at every node.

Put B=c+d t−Σ R_l c_l and

    D=A+(c+d t)t²−Σ R_l(a_l+b_l t+c_l t²)=V+F−Bρ'.

Writing D_j for its coefficients, B₁=D₃, B₀=D₂+Σ R'_l b_l.
Thus at all five nodes, with U=Σ |R'_l|,

    |D−V| ≤ E := C₃ ε [γη + η² |D₂| + η^(5/2) |D₃| + γ h U],        (2)

since η³/h=γ h. No lower bound on the distance to a determinant
root is used.

Let w_j=1/∏_{l≠j}|t_j−t_l|, W=Σ w_j. The fourth divided
difference of D vanishes, with alternating signs matching V up
to a common sign. Hence

    c₀ γ Σ w_j M(t_j) ≤ Σ w_j |V(t_j)| ≤ E W,
    Σ w_j |D(t_j)| ≤ 2 E W.                                         (3)

Choose r with maximal w_r≥W/5. Interpolate D on the other
four nodes. Their cubic leading-coefficient weights are
w_j |t_j−t_r|. Each is ≤h^(−3), but we need the weighted bound

    W max_{j≠r} |t_j−t_r| ≤ 5 h^(−3).

This follows by cancelling the indicated factor from w_r.
As all nodes are O(√η), (3) and Lagrange interpolation give

    |D₃| ≤ 10 E h^(−3),      |D₂| ≤ C₄ √η E h^(−3).

Conversely w_r≤W/2 by the alternating identity on constants.
For any affine R, the weighted average of |R| is at least
h|R'|/4: at most one node is closer than h/2 to its root.
Thus (3) implies γ h U≤4E/c₀. Since η^(5/2)≤h³, all but the
first term in (2) absorb, giving

    E ≤ 2 C₃ ε γη.

If ‖P‖≥η, then M≳η, contradicting (3) for ε small. Otherwise
|d|≥c₀, yet |d|≤|D₃|+C U=O(E/h³)=O(ε η/h), again impossible.
This proves exactly the separated five-letter exclusion.
Apply §1 and sum over the bounded groups and tile parities
with divided absolute threshold.

## 3. Geometric scope and checks

The proof of [separated-cubics §3](separated-cubics.md) covers
the entire seven-equation residual set by these tubes and pieces
of linear cost, uniformly even for moving systems. Its use of
η=γ^(2/3), the large-u progression argument and the bounded
coefficient normalization are unchanged. Copies in §1 are used
only **after** the geometric covering. In particular no tile
counts or integral hitting predicates enter that covering argument.

Run `python3 -B tiled_cubics.py | diff -u TILED-CHECK.txt -` here.
These finite exact checks are regressions, not the asymptotic proof.
