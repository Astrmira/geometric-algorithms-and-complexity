# Arbitrary Pareto rectangle merging: exact union Young shape

This theorem removes the separable-width-order restriction for
tight rectangular virtual suppliers. All roots are actual and
the physical interval dominance is proved, including for arbitrary
subfamilies of the supplying blocks. No general nonrectangular
supplier theorem is asserted.

## 1. Tight rectangular code facts

For a scalar sequence with true virtual pair body D, its reverse
rank pair (p_i,q_i) consists of longest decreasing and increasing
subsequences starting at its i-th root. The pairs are distinct:
for any two roots in order, their scalar increase implies a
strict decrease in q and their scalar decrease a strict decrease
in p. Each pair is in D at the cut of the root's d value, using
its two starting chains on the two sides of that cut.

For a tight full rectangular word with D=[W]×[H] and length WH,
the reverse pair image is therefore exactly the rectangular grid.
If two grid cells have p>=p' and q>=q', with distinct cells,
the former comes earlier in the actual word: the opposite order
would violate the strict rank decrease of one of the two
coordinates. Likewise if p<=p' and q>=q', the former must have
strictly smaller d, with the analogous argument considering
either possible actual word order. Thus the original position
order extends reverse product order and the original d order
extends signed product order (p ascending, q descending).

These two-order facts also show that ANY rectangular translated
subgrid of the reverse rank code, restricted to its actual
roots in their original sequence order, is itself tight with
reverse ranks given by the corresponding translated coordinates.
Indeed the strict decreases of p or q along any monotone chain
give upper bounds on chain lengths. A whole retained row,
traversed in decreasing q, is increasing in d and increasing
in position. A whole retained column traversed in decreasing p
is decreasing in d and increasing in position. These attain
the two starting ranks at each root.

For a tight rectangle of size W,H the ending ranks are also
exact: LIS-ending is H−q+1 and LDS-ending is W−p+1.
The same-row predecessor chain attains the increasing ending
bound, and the same-column predecessor chain attains the
decreasing bound. Conversely an ending chain concatenated with
a starting chain through the same pivot has length at most the
global height of that sign, giving the matching upper bound.
These exact extreme rectangular facts agree with the C67
double Young order description; the proof above is self-contained.

## 2. Full arbitrary-order rectangle merge

**Theorem.** Let finitely many supplier stocks be cross
F0-incomparable, with strictly separated complete scalar d ranges.
Each has an actual interval-profile dominated tight virtual
rectangle, R_j=[W_j]×[H_j]. There is an interval-profile
dominated virtual subsequence merge whose Young shape is exactly

                          M=union_j R_j.

No condition on the suppliers' relative d order is needed.
The same merge's restriction to ANY chosen subset of suppliers
is physically interval-profile dominated by the union of the
original stocks of that subset (its shape need not equal that
subset's rectangle union). In particular all local actual
F comparisons are preserved.

Proof. Ignore duplicate and nonmaximal rectangles, retaining one
supplier per distinct Pareto maximal rectangle. This preserves M;
for the resulting actual virtual certificate it is harmless to
omit all roots of ignored suppliers. The retained dimensions
are pairwise distinct, and increasing W corresponds to strictly
decreasing H.

Process the suppliers in increasing actual d order. When a new
supplier B of rectangle W,H is reached, let

  w=max{earlier supplier widths strictly below W}, default 0,
  h=max{earlier supplier heights with width strictly above W},
    default 0.

The earlier narrower rectangles are all taller than H, hence
their overlap with this R is exactly [w]×[H].
The earlier wider rectangles are all shorter than H, hence
their overlap with R is exactly [W]×[h]. Thus the area newly
contributed to the union is (W−w)(H−h).

In the original tight virtual sequence of B retain exactly
the roots with reverse rank-code coordinates p>w and q<=H−h.
This selected rectangular subgrid has size (W−w)(H−h) and,
by section 1, is a tight subword of translated rectangle
(W−w)×(H−h). Its own decreasing-start rank at retained root
(p,q) is p−w, its own increasing-end rank H−h−q+1.
In the original full B the decreasing-start and increasing-end
ranks at the same root are p and H−q+1 respectively.

The virtual merge is obtained by concatenating whole
selected supplier words in order of DECREASING original
width W, irrespective of their d order. Within each supplier
keep original position order. Equivalently, as we process
suppliers by increasing d, insert the new high-d selected
B block after the older wider blocks and before the older
narrower blocks. Its retained order preserves all true F
comparisons (none cross suppliers).

We prove the stronger interval-profile invariant for every
subset of the already processed supplier blocks, by induction
on the d-processing order. For a subset not including the
new B, it follows immediately from the previous invariant.
Consider a subset including B. Any monotone chain in this
restricted merge that avoids B is bounded by induction;
a chain wholly within B is already supported by the original
B virtual word and true B stock.

All earlier processed blocks have lower d than B. Thus a
mixed increasing chain can only cross from the older wider
prefix into B, never from B into the older suffix. The
older wider prefix is itself a restriction to earlier supplier
blocks, whose true global increasing height is <=h by
induction and the definition of h (cross-F0 incomparable real
stocks have no cross role2 chain). Its part of the mixed
chain has at most h roots. At the first retained B root b,
q<=H−h, so the original B increasing-ending rank
H−q+1 is at least h+1. Replace the old chain prefix by
enough original B increasing predecessors of b. This
replacement is within the same scalar interval: its lower
endpoint admitted an old low-d root, so it admits all
B predecessors, and they are no higher than b. Thus the
mixed chain length is bounded by the true interval chain
height in B (which itself dominates the original virtual B).

Likewise a mixed decreasing chain can only cross from the
new B into the older narrower suffix. That suffix restriction
has true global decreasing height <=w by the stronger
induction. At the last retained B root before the crossing,
the original decreasing-start rank p>w supplies enough B
decreasing successors to replace the whole old decreasing
suffix within the same scalar interval (the upper endpoint
admits the crossing root, and the lower endpoint admits an
old low-d root). No monotone chain can use B and both sides
of older blocks, because B has larger d than ALL older
blocks. This proves the all-subsets physical invariant.

The total retained length is exactly |M| by the incremental
rectangle area count. We now prove literal RSK shape equality,
not just cardinality. Fix any retained B root with original
code (p,q), and consider the FINAL full concatenation in
decreasing widths. Any decreasing chain starting at this
root can use its own B subword then only blocks that are
narrower AND earlier in actual d (otherwise either the
position or the decreasing scalar order is violated). All
these narrower earlier-d blocks existed at B insertion;
by the stronger invariant their collective decreasing
height is <=w. Its own subgrid decreasing-start rank is
p−w. Thus the final decreasing-start rank of this root
is at most p.

Similarly an increasing chain ending at the root can come
from blocks that are wider AND earlier in actual d; their
collective increasing height is <=h. Its own subgrid
increasing-ending rank is H−h−q+1, so its final global
increasing-end rank is at most H−q+1.

The target cell (p,H−q+1) lies in the newly contributed
rectangle [w+1,W]×[h+1,H] of the original union M.
Therefore every final mixed rank slot
(LDS-start,LIS-end) of the merged permutation is
coordinatewise <= a true M cell, hence belongs to M
by downward closure. These mixed slots are distinct
along any scalar word, and the earlier RSK mixed-rank
tableau lemma maps every final Young box coordinatewise
into such a mixed slot. Consequently λ(merge)⊆M.
Their cardinalities are both |M|, hence λ(merge)=M. QED.

## 3. Nonmandatory reverse-F parent transfer

If each original child has a legal coloring with used
colors contained in its tight rectangular virtual
profile, all original child used colors lie in M.
Ignore non-Pareto or duplicate suppliers only for
the virtual merge; leave their legal colorings unchanged.
The theorem constructs an interval-profile dominated
virtual sequence with exact λ=M, for ALL orderings
of these rectangular profiles. Append the actual
common F-dominating parent x. Its added RSK recording
box lies in its true local pair body and is outside
M, hence a new legal parent color distinct from all
descendants' used colors. The resulting actual parent
has a legal coloring supported by its own virtual
Young diagram even when nonmandatory, with no
ordering or separability requirement.

The same conclusion applies when the target assigned
Pareto profiles are full rectangles that can be
cropped from larger tight or nontight suppliers by
the already proved exact rectangle extraction. It
does NOT automatically handle one child assigned
several incomparable nonrectangular Pareto corners
whose actual F order cannot be split into freely
reordered suppliers. The general inside-core
nonmandatory virtual supplier problem remains open.

Prior dependencies: RSK mixed-rank final tableau
dominance fddb42e94e86446739418a10e3c61f27f916382a2b0fb26658f0f04325f2e909;
true physical interval replacement and append
617779ffd0b4348f5093ab5030b27a50aa1b5c5a4702f8d33055c8e0ec2bff9b.
The tight grid two-order idea was independently obtained
in C67's current reverse-chain work; its rectangular
facts are proved explicitly in Section 1. The arbitrary
order, all-subsets physically valid merge and exact
union Young shape are new here.