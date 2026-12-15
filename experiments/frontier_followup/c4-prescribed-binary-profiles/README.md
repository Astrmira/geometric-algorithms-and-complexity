# Prescribed ellipse ratios: extract synchronized splits before drawing the grid

Let S be a **given** nonempty finite set of s positive vertical-to-horizontal
semiaxis ratios (reciprocate the paper's convention). For R≥2, write P(S,R)
for the worst minimum size of a strong 1/R-net on a finite planar point set
for axis-parallel ellipses with ratios in S; D(S,R) for the dual worst
minimum, selecting input ellipses to cover all points of depth at least
the input size divided by R. The lower bounds use open ellipses, strict
incidences on all tested pairs and strictly heavy missed queries. The upper
bounds cited below also allow closed ranges.

Only S is prescribed. For each (S,R) the primal example may choose a new
point set and its witnessing ellipses; the dual may choose a different
ellipse family and test points. Centers and common dilations are free.
A subpalette suffices; unused ratios need not occur. Neither result
asserts hardness on a prescribed layout or on one sample for all R.
The primal witnesses below even have horizontal semiaxis one and a
common bottom tangent, while the dual input ellipses all have equal area.

## Results

Divide every ratio by the same ρ₀=min S so the smallest becomes 1.
This is only to index the bins: the primal drawing restores ρ₀ on the
vertical axis and the dual drawing uses the original ratios directly.
Put

    Z(ρ) = log₄(ρ/ρ₀),     F = {floor Z(ρ) : ρ ∈ S},
    m = |F|,                H = bit length of max F.

Read F as binary words of **common** length H (zero-pad at the left).
For a nonempty set of words let b be the largest number of synchronized
branching levels as defined below. With absolute constants,

    P(S,R) = Ω(R [1 + min{b, log₂ R}]).
    b ≥ [log₂ m] / [4(1 + log₂(H / log₂ m))]                  (m ≥ 2).

For m=1 we have F={0}, H=0 (zero has bit length zero), the sole word
is empty, and b=0. No expression dividing by log₂ m is used. This gives
only a linear lower bound, not an upper bound for many ratios in one
bin. For m≥2, H≥log₂ m since m≤2^H. The bound may also be applied to
any subpalette, renormalizing first. It can therefore ignore outliers.
In particular:

* **Arbitrary gaps, polynomial log-span.** If m≥2, H≤C log₂ m and
  s≤m^C for a fixed C, then

      P(S,R) = Θ_C(R [1 + ln min{s,R}]).

  Indeed b=Ω_C(log s), and the upper bound holds for every s-element
  palette by [finite-ellipse-palette](../finite-ellipse-palette/README.md).
  Equivalently the span of the log-ratios may be polynomial in the number
  of occupied bins, with polynomially many ratios in total. No lower
  bound on the smallest actual gap or uniformity of the occupied bins is
  required. A fixed geometric progression of any ratio greater than one
  is an example (constants can depend on the progression ratio).
  If m≥R^δ and H≤C log₂ m, fixed δ>0, the fully logarithmic primal
  order holds even **without** the restriction on s, by the VC upper bound.
  This removes the log-log R ceiling of the earlier
  [primal prefix × interval construction](../c4-prescribed-spacing/README.md)
  in these regimes.
* **Dual, no upper gap restriction.** If S contains t ratios with successive
  quotients at least 64, then D(S,R)=Ω(R min{t,1+ln R}). In particular

      D(S,R) = Θ(R min{s,1+ln R})

  for **every** such separated palette S of size s, not just the freely
  chosen geometric progression in [the ellipse paper, “A finite choice
  of aspect ratios”](../../../paper/ellipse-nets/main.tex). The paper's
  upper bound partitions by the exact ratio and uses disk nets, then
  takes the minimum with the general VC bound. Since taking every fourth
  occupied base-4 bin gives quotients >64, the dual lower bound also
  holds with t replaced by m, up to an absolute constant.

This does not settle all prescribed palettes. A log-ratio set concentrated
on powers of two may have very few synchronized levels, and one occupied
bin can contain arbitrarily many close shapes. No converse bound in
terms of b alone is asserted.

## 1. From leaf count to useful geometric gaps

A profile is a decreasing list of bit indices, numbering the units bit 0.
At every internal node of a witness binary tree, all words below it agree
above the current profile index, and the two children take opposite values
of this bit. Both subtrees realize the remaining **same** list. The bits
skipped between splits may depend on the previous choices. Nonempty sets
realize the empty profile. Thus b is the leveled tree dimension; the
counting step is the binary tree Sauer–Shelah bound, cf.
[Walker, Theorem 1.3](https://arxiv.org/abs/2203.12211).

Here is a direct proof. At the most significant bit, if the suffix
profile families of the two children are A,B (empty family for an empty
child), the profiles skipping this bit are A∪B. Those using it prefix the
bit to A∩B. Hence the total number of profiles is the sum of the children's
counts and equals the number m of leaves by induction. Consequently

    m ≤ Σ_{j=0}^b binom(H,j) ≤ (eH/b)^b                          (b>0).

The second bound follows by weighting with (b/H)^j in the binomial
expansion. For x=log₂ m, y=H/x≥1 and v=x/b, this gives v≤log₂(eyv).
If v≥4 use log₂ v≤v/2; otherwise v<4. Both give the stated estimate.

The loss in passing from m to b is real for this method. Take the
ratios 4^k for all H-bit integers k of Hamming weight ≤ℓ, where
1≤ℓ≤H. Then b=ℓ: taking the 1-child at every split spends at least one
set bit each time, and varying the last ℓ bits freely attains ℓ.
Here m is exactly the displayed binomial sum. This is sharpness of the
profile count, **not** an upper bound on P(S,R).

**Do not just take opposite children.** The two integers on opposite
sides of a high-bit split can be consecutive. Instead take any

    1 ≤ d ≤ floor(b/5),    N=2^d,

and a witness with 5d ordered split bits (truncate a longer one). Group
the bits from most to least significant in fives. In each group use the
first two positions p>q: keep the 00 and 11 grandchildren, one per side;
on each of those branches fix the next three choices to 000. Repeat in
the surviving subtrees. For each of these N leaves use an actual ratio in
its bin, ordering the resulting real log-ratios Z₀,…,Z_{N−1} increasingly.
The subscript 0 on Z need not mean Z₀=0.

Number the groups from j=d−1 at the top to j=0 at the bottom. Set
G_j=2^(q+1) using that group's second split q, and G_d=2^(H+5).
Then G₀≥16 and G_{j+1}≥8G_j. Every aligned block of 2^j leaves satisfies

1. its internal Z-span is ≤G_j/6;
2. any immediate neighbor outside the block has gap ≥G_j at the
   corresponding boundary (no external comparison for the full block).

Indeed, at a split p the common prefix determines a midpoint in the
real Z-axis. A 00 grandchild lies at least 2^q below it and a 11
grandchild at least 2^q above it, even with arbitrary fractional parts
of Z. The two adjacent leaves across a block boundary split at this or
a higher group. Inside each retained child the next split p' is ≤q−4,
so all descendants have Z in a single interval of length 2^(p'+1)
≤G_j/16. Singletons and the top span <2^H satisfy the same required
inequality. This buffering step turns a combinatorial tree into actual
clearance, without rounding or replacing the prescribed ratios.

## 2. Realize the transposed incidence table with these very ratios

We use the binary label grid of [Pach–Tardos, §2](https://users.renyi.hu/~pach/publications/EpsilonNetAMS041311.pdf#page=5)
in its even-label form from [Note 36x, §§2–5](../../../notes/36x_multiscale_triangle_packing.md).
Here the row heights are *not* chosen by the original recursion.
Only the two gap properties above and the growth of G are needed.

At level i=0,…,d partition the N by N grid, cell indices (a,t) starting
at 0, into aligned rectangles of width 2^i and height 2^j, j=d−i.
Use just those with both block indices even as labels. There are
M=(d+3)N/4 labels. Put B_t=2^(Z_t), A₀=1, and

    A_l − A_{l−1} = 2^(−G_{d−ν₂(l)}/4),      1 ≤ l < N.

The query at (a,t) has center (A_a,ρ₀ B_t²) and semiaxes (1,ρ₀ B_t²);
its ratio is exactly the prescribed value. For a label with inclusive
indices [u,v]×[w,z] put

    G=G_j,    σ=2^(−G/4),   Y=B_w 2^(−G/2),    η=Y/B_z,
    X=A_u−η/4,              site=(X,ρ₀ Y²).

The exact inclusion test is Δ² < h²(2−h²), where Δ=A_a−X and h=Y/B_t.
The vertical span bound gives 2^(−2G/3)≤η≤σ². Both external horizontal
gaps, where present, are ≥σ by divisibility. Within the horizontal
block the total change of A is at most

    Σ_{k≥0} 2^k 2^(−2G·8^k) ≤ 2^(1−2G) ≤ η/4.

Indeed the block has 2^k internal steps of valuation i−1−k for
0≤k<i; for the last two inequalities use 8^k≥1+k and G≥16.
Thus on the block η/4≤Δ≤η/2, off it |Δ|≥σ−η/4, and in all columns
|Δ|≥η/4.

* For w≤t≤z, η≤h≤σ², so membership is strict exactly in the horizontal
  block: η/2≤h/2 and σ−η/4>√2 σ².
* For t<w, h≥2^(G/2)>2, excluding the whole row.
* For t>z, h≤η 2^(−G), again excluding the whole row.

All sites are distinct since the corresponding sets of cells differ.
The point side here is the **labels**, not the cells. Unlike a primal
rectangle trace representation, this orientation allows a full log R
factor. Neither the exact prescribed ratios nor the coordinates are
subject to a bit-complexity restriction.

## 3. Dual construction, using the opposite orientation

Take d=min{t−1,floor(log₂ R)}≥1, N=2^d, and d+1 given ratios in
decreasing order r₀,…,r_d with r_i/r_{i+1}≥64. Put a_i=1/√r_i and
b_i=√r_i. Thus horizontal semiaxes increase at least eightfold per
level and vertical ones decrease at least eightfold. For cell (u,w)
with bits u_h,w_h (least significant first) set

    x_u = Σ_{h=0}^{d−1} 2a_h u_h,     y_w = Σ_{h=0}^{d−1} 2b_{d−h} w_h.

For each level-i label with lower-left cell (u,w) use the ellipse centered
at (x_u,y_w) of semiaxes (a_i,b_i). Its ratio is r_i. In the block the
coordinate offsets are respectively ≤2a_i/7 and ≤2b_i/7, so the point
is strictly inside. Two distinct horizontal block starts differ by ≥2a_i:
the largest differing bit dominates the sum of the smaller ones by at
least the first block-bit weight (telescope using growth ≥2).
An outside horizontal coordinate therefore differs by ≥12a_i/7.
The same argument on the vertical axis gives ≥12b_i/7. This proves
strict exclusion and also distinguishes the ellipses by their traces.
Now the ellipse side is the **labels**, and the cells are test points.

## 4. Routing and all real thresholds

For either orientation, if fewer than M/2 labels are bought, there is
a cell avoiding all bought labels and incident to **more** than M/N
labels. Recall the proof: in each level round both block indices down
to even, giving the representative label. Mark blocks of equal index
parities if this label is unbought and of opposite parities otherwise.
This marks all unbought labels and no bought ones. At each switch between
levels, the two input blocks have indices (2a+e,b) and the two output
blocks (a,2b+f) for e,f=0,1. Exactly one input and one output are marked.
Joining them gives N/2 paths through all levels. Each determines a cell
by its first horizontal and last vertical coordinate, since horizontal
blocks expand and vertical ones shrink. The average unbought label count
on these paths is (M−#bought)/(N/2)>M/N, as claimed.

In the primal construction use d=min{floor(b/5),floor(log₂ R)}. For
either construction take k=floor(R/N) separated translates of the same
finite witness including its queries. All ellipses are bounded, so
cross-copy incidences can be avoided by horizontal translation.
The threshold kM/R≤M/N forces at least kM/2≥R(d+3)/16 purchases.
For d=0, ceiling(R)−1 separated singleton tests give a linear baseline
in both orientations. This proves all the bounds including noninteger R.

## Audit

Run `python3 -B check.py` and compare with [CHECK.txt](CHECK.txt).
The program tests the profile recursion, adverse unbuffered splits,
exact primal and dual incidences, the routing claim and rounding of
the threshold. It is finite arithmetic verification, not a formalization
of the asymptotic proof. The tree count, the label routing and the
free-choice upper bounds are existing ingredients. The new point here
is to extract synchronized splits from a prescribed, potentially irregular,
palette with guaranteed metric clearance and to realize the grid without
changing its ratios; the dual extension allows nonuniform gaps directly.
