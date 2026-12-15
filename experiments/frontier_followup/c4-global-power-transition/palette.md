# An intrinsic grid criterion for arbitrary comonotone palettes

A strengthening of [§5 of the power-law note](README.md#5-how-much-span-must-this-grid-pay-even-with-free-reassignment).
Here the input is any nonempty palette S of pairs (a,b) of positive
semiaxes, possibly infinite, satisfying

    a ≤ a′    implies    1 ≤ b′/b ≤ (a′/a)².                       (A)

In particular this holds with b=a^β, 0≤β≤2, on **any** sparse
subset. It allows non-power laws, kinks, long flat stretches, and
families where b/a need not be monotone. Centers are unrestricted.

Let d(S) be the supremal depth for which the even-even block traces
of §3 are realizable on a Cartesian product, exactly as in §5.
Permutations on both axes, shapes and centers for individual blocks
are free. Depth zero is always possible. Define h(S) by the following
test **using only S**. Start with any (a₀,b₀) and count the number
of subsequent entries possible in a chain

    a_i > a_{i−1},     a_i / b_i² ≥ 2^(6i+10) a_{i−1} / b₀²,
                                                               i=1,…,h.  (B)

Take the supremum of h. Then

    h(S) ≤ d(S) ≤ 4 h(S) + 13.                                     (C)

This is a constant-factor test of 1+d(S), not of general strong-net
size. On the feasible side (2) of the main note applies with any
depth up to h(S). In particular h(S)=∞ forces maximal-order dual
nets and at least double-logarithmic overhead for primal nets.

## Proof

For the lower bound take c_i=8^(−i−1)b₀. By (A) these satisfy
c_i≤b_i/8, and (B) gives precisely Δ_i≥16a_{i−1}. Apply §2.

For the converse suppose a drawing of depth d≥14 is given. Scale
both coordinates to normalize a level-zero label of least a at
that level to (1,1). The conditions (A) and (B) are unchanged under
this common diagonal transformation. Write m≤1 for the minimum of
1 and the a's of the labels at levels ≥6. Two consequences of (A)
now suffice:

* Every label with a≥1 has 1≤b≤a². Every label with a≤1 has
  a²≤b≤1. Hence all labels at levels ≥6 have b≥m².
* The row coordinates fit into two intervals each of length m².
  As in §5, if m=1 split the span of at most 2 in half. Otherwise
  a label attaining m contains a column block of span ≤2m. The
  level-zero ellipse at an interior even column bracketed by two
  other even columns of this block has axes A≥1 and B≤A². Its
  horizontal chords at every row have length ≤2m, so the rotated
  slivers each have width ≤B(m/A)²≤m².

The narrow row triples of §5 have w_i≤16 m²·2^(−i)≤b/4 for every
label at level i≥6. Choose that level's row block as there. Write
(A_i,B_i) for the shape of a least-a label among the even column
blocks with that row block. For every i≥6 with i+4≤d, the smaller
sliver argument of §5 gives

    A_{i+4}/B_{i+4}² ≥ 2^(2i+2) A_i / m⁴.                         (D)

More explicitly, each tip sliver of the chosen minimizer at level
i+4 has width ≤64m⁴·2^(−2(i+4)) A_{i+4}/B_{i+4}². Of the eight
even level-i column blocks it contains, at least three have all
their columns in a single one of the two slivers. A full horizontal
chord of the middle such level-i block, of length ≥A_i, fits
between columns of the other two. No order of assigned shapes
was used.

The right side of (D) is strictly greater than m^(−3). If
A_{i+4}≤1 then A_{i+4}/B_{i+4}²≤A_{i+4}^(−3)≤m^(−3), impossible.
So for every j≥10 we have A_j>1, B_j≥1. Now start at the
normalizing label (1,1), and for k=1,…,floor((d−10)/4) take

    (a_k,b_k)=(A_{10+4k},B_{10+4k}).

Equation (D) with i=6+4k has exponent 14+8k≥6k+10. For k=1
use A₁₀>1 and thereafter A_i=a_{k−1}. Thus (B) holds and the
a's strictly increase since b_k≥1. This proves (C).

## Evaluation and an asymmetric pair of infinite palettes

On n shapes sort by a. For each possible start, repeatedly choose
the first larger a passing (B). This finds h(S) exactly in O(n²)
arithmetic comparisons. With the start fixed the least feasible
next a is no larger than the corresponding entry of any competing
chain, inductively, so it cannot make a later step harder. The
threshold strictly increases, hence no skipped candidate needs to
be revisited. No claim of unit bit cost for real arithmetic is needed.

For a concrete application take the very same power law in base-2
parameters as in the main note, with 1<λ<3. Choose q>1 satisfying

    q ≥ (λ+1)/(2(λ−1)).

On x=+q^j, j=0,1,…, the depth is unbounded since a/b² is unbounded
and b is bounded below. On x=−q^j, j=0,1,…, the depth is at most
**17**. Indeed, from any start x₀<0 the next larger parameter
satisfies x₁−x₀≥(1−1/q)|x₀|. A second step in (B) would require

    (3−λ)(x₂−x₀) ≥ (λ+1)(x₁−x₀)+22 > (3−λ)|x₀|,

impossible. Thus h≤1, and (C) applies. The logarithmic aspect
palettes are reflections, with the same gap sizes. It is the
prescribed coupling to size that gives this difference. The example
does not assert a linear net upper bound for the negative ray.

Run `python3 -B palette-check.py | diff -u PALETTE-CHECK.txt -`.
The controls compare the greedy rule with exhaustive subsequences
on irregular comonotone palettes and check extraction using abstract
recurrences; they do not replace the geometric proof.
