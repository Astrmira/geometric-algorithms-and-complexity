# Sparse palettes: synchronize **bands of gaps**, not individual bits

[The flat-window note](README.md) permits every parameter in an
interval. Here let S be **any** nonempty set of real B-values, and
prescribe the shapes (a,b)=(2^f(B),2^B), B∈S. Assume f extends to a
concave law with secants in [−1,1/2) on an interval containing S,
and osc_S f≤1. The main case is a=1, with no constraint at all
on the spacing of the vertical axes. Only shapes in S may be used.

Define h(S) by the following test on real numbers. Seek an ordered
full binary tree of height h with 2^h distinct leaves in S in
increasing order, and common numbers D_0=24,D_1,…,D_h. At every
node of height j≥1 the span of its leaves is at most D_j, and
the gap between the last leaf of its left child and the first of
its right child is at least 8D_{j−1}. Height zero is always allowed.
Take the supremal h.

For the transposed tangent drawing of [§1](README.md#1-model-and-reduction-to-actual-strong-nets),
with arbitrary row and column orders and arbitrary data points,

    h(S) ≤ d*(S),       1+d*(S) = Θ(1+h(S)).

If all secants are ≤1/4, in fact d*(S)≤17 h(S)+16. Constants are
absolute. For actual primal strong nets

    P(S,R) = Ω(R [1 + min{log R, h(S)}]).

This net lower bound only requires the twofold variation of a on S,
not a concave extension. The net upper bound for general inputs is
not asserted in terms of h(S). In particular failure of the tree
test alone is not a linear-net result.

## Sufficiency

Take a witnessing tree of height d. Put the leaves in row order and
choose the actual shape prescribed at each leaf. Rescale horizontally
to 1≤a≤2. Use the construction in [§2](README.md#2-sufficiency-with-arbitrary-variation-inside-the-window)
with G_j=8D_j instead of 192·3^j, keeping the definition of x, H,
ρ, X and Y but using the actual B_l. Here G_0=192, G_{j+1}≥8G_j.
Every aligned j-block has internal span C≤G_j/8 and each outside
row gap is ≥G_j by the first ancestor where the two leaves split.
Those are stronger than the inequalities used there, so all strict
incidences follow unchanged. Truncate a larger witness to a complete
subtree when necessary. The replication proof gives the net bound.

## Necessity

First let all secants be at most 1/4. For any drawing of depth d,
let M_i be the largest B-span among its even row blocks of height
2^i, for 0≤i≤d. Thus M_0=0. These blocks are intervals in physical
rank order by [§3](README.md#3-the-converse-packing-small-column-chords-into-one-large-chord).
For any even j-block [w,z] in ranks with w>0 and 10≤j<d, apply
(4) of that section with [q,r] attaining M_{j−10}. Substituting
K(B)=B−2f(B) and using osc_S f≤1 gives

    B_z−B_{w−1} ≥ M_{j−10} + 4.                                  (1)

For each p≥17, p≤d, each even p-block contains 64 even
(p−7)-blocks. Order them physically. The interval between the
first and last contains the 62 middle ones **together with the
gap immediately preceding each**. These augmented intervals have
disjoint interiors and none starts at rank zero before augmentation.
Their combined span by (1) is at least

    62 (M_{p−17}+4) ≥ 8 max{24,M_{p−17}}.

In the two extreme blocks take any even (p−17)-subblocks as children.
Repeat from an even root block at p=17 floor(d/17), stopping at
singletons. The same D_i=max{24,M_{17i}} works simultaneously at
height i in the resulting tree. Thus h(S)≥floor(d/17). In particular
it is unnecessary that any one microscopic gap in the original
ordered list be large: entire intervening blocks can pay for it.

If slopes can be larger, split the extension into its initial
secants-≥1/4 part and its remaining secants-≤1/4 part by concavity.
As in §5 of the flat-window note, for d≥3 take an intact row
subblock giving depth d−3 in one of these two parts. On the first,
§4's separated-slope bound with η=1/4 makes this depth absolutely
bounded. On the other apply the preceding argument. This completes
the upper bound.

## A separation and a negative control

* Let f=0. Number all 2^h−1 internal nodes of a perfect binary tree
  in breadth-first order, starting from one. Give node number i the
  bit p_i=10(2^h−i). Each leaf contributes the integer B obtained
  by summing 2^p over nodes at which its path takes the right edge.
  Thus b=2^B, with enormous, highly irregular prescribed ratios.
  The resulting 2^h-element S has h(S)=h. Indeed at each height j
  take D_j twice the largest bit **weight** there. All lower weights
  sum to at most 1/1023 times the current weight, and the smallest
  weight of a tier is ≥1024 times the largest one of the next tier.
  This verifies the gaps, including the bottom where 1024≥8·24.

  But the synchronized binary split count in the
  [earlier profile method](../c4-prescribed-binary-profiles/README.md)
  for this full palette at its own normalization is **one**. Its
  integer bins are B/2, shifting all these bits down by one.
  Each pair of words first differs at the node where their paths
  split; the two subtrees below that split have disjoint possible
  further split bits. This compares the full-palette statistics,
  not all possible reanchored subpalettes. The band method yields
  Θ(R [1+min{log R, h}]) for the actual primal net cost by the
  [finite-palette upper bound](../finite-ellipse-palette/README.md).
  The same lower bound holds if the horizontal axis is chosen
  **arbitrarily in [1,2] independently at each of these B**.
* In contrast S={2^k:k=0,1,…} has h(S)=1. Height two would put
  two leaves u<v in the right child with v−u≥u. Its sibling gap
  is ≤u but must be ≥8D_1≥8(v−u), impossible. For a=1 this means
  d*≤33 despite infinitely many shapes and unbounded span.
  Ordinary equally spaced B-values on an infinite ray give
  unbounded h(S), by choosing children far enough apart successively.

Run `python3 -B sparse-check.py | diff -u SPARSE-CHECK.txt -`.
Exact arithmetic checks the tree statistics and gap conditions, not
theoretical orders by finite extrapolation. The prior ingredient
is binary routing [Pach–Tardos §2](https://users.renyi.hu/~pach/publications/EpsilonNetAMS041311.pdf#page=5);
the metric extraction is from the chord estimate, not a claim about
the binary Sauer–Shelah bound.
