# Robinson–Schensted budgets for non-tight reverse-F suppliers

Unit setting. All roots have distinct actual scalar coordinates
(a,c,d), with (a+c+d=0). A reverse-F0 tree is a real stock in
which (a\uparrow,c\downarrow) comparability is exactly ancestry.
Every root has the pair-component list of its own descendant stock.
Child stocks are pairwise F0-incomparable, hence have strictly
separated d ranges. A virtual sequence consists of distinct actual roots,
preserves every actual F0 comparison, and is dominated on each scalar
d interval by actual role1/role2 decreasing/increasing chain heights.
The four virtual rank trims, two-sided trim geometry, arbitrary parent
extension, outside-range one-axis growth, and canonical pair-coloring
criterion are the previously established tools (see Dependencies).
For a scalar permutation sequence P, define its ordinary pair body

    D(P) = union_t [1,LDS(P restricted to d<=t)]
                       × [1,LIS(P restricted to d>=t)].

Empty rectangles contribute nothing; all cuts may be taken at a value
of P. Its coordinates are y=decreasing height, z=increasing height.
For virtual P, D(P) is contained in its host's true pair body.

## 1. Young diagram budget and simultaneous mixed-rank slots

Write λ(P) for the row-insertion Young diagram of P, with row and column
coordinates (y,z). We use the classical Schensted theorem (LDS = number
of rows, LIS = number of columns); Knuth equivalence with the bottom-up
row-reading word of the insertion tableau; Schensted's full insertion
tableau transpose under reversing the sequence; and Greene's theorem
on the maximal cardinalities of unions of k increasing/decreasing
subsequences. Primary references at end.

**Theorem 1.** For every finite distinct scalar sequence P:

* λ(P) is contained in D(P), and has cardinality |P|.
* The single box added at insertion of each root is in the pair body of
  that prefix. Its row is at most the decreasing subsequence ending rank
  of that root and its column at most the increasing ending rank.
  In particular actual F0-chains have legal nested-list colorings using
  exactly their Young diagram, with no tightness hypothesis.
* There exist coordinatewise-dominating bijections from the fixed box set
  λ(P) to each of the four root-indexed pairs of ranks: (both ending),
  (both starting), (LDS-start,LIS-end), (LDS-end,LIS-start).
  For the first two use recording boxes in the indicated direction;
  for the first mixed pair use the final insertion-tableau value in each
  box. These are separate bijections, not one bijection simultaneously
  satisfying all four.

Proof. The insertion tableau T restricted to entries <=t is precisely
the tableau of the restricted word P<=t. Indeed insertions with value
>t affect only entries >t. An insertion with value <=t follows the same
bump path in the restricted entries until the first bumped value >t,
where it stops on restriction; all subsequent bumps affect only >t.
This proves commutation with restriction.

Knuth-equivalent words remain equivalent after filtering to any interval
of values. The elementary moves replace x z y by z x y, or y x z by
y z x (x<y<z), or reverse these moves. If all three entries are retained
the same move applies; otherwise an interval cannot retain x and z but
omit y, so the retained local words coincide. Consequently P restricted
to >=t and the corresponding restriction of the bottom-up row-reading
word of T have the same shape.

For a nonempty row y of T, choose t to be its first entry. The <=t
subtableau has at least y rows, so its word has LDS>=y. The >=t
row-reading word contains the whole row y in increasing order, so by
Knuth-equivalence its word has LIS>=λ_y. Thus (y,λ_y) belongs to D(P);
downward closure gives λ(P)⊆D(P).

Every insertion adds exactly one box. Its first-row position is the
LIS-ending rank of the inserted value: the entries in the first row
are the least possible final values of increasing subsequences of
lengths 1,2,..., updated by precisely this insertion. Successive bump
columns weakly decrease: the entry in the next row at the same column,
if present, is larger than the bumped value by column monotonicity;
if absent, the next free column is at most the old column. Thus the
new box's column is at most LIS-ending. Suppose the new box lies in row
r. In the old tableau, the values bumped from rows 1,...,r−1 strictly
increase, each greater than the inserted value x. They occur in reverse
(decreasing) order in the old bottom-up row-reading word. Restricting
old values to >x preserves Knuth equivalence, and hence preserves LDS.
Append x to such a decreasing subsequence in the old actual word.
It follows that LDS-ending(x)>=r. This proves the two ending bounds.
Since the prefix Young diagram lies in the prefix pair body, using
the new box as the root's color proves the chain assertion.

Reverse the word. Schensted's full-tableau identity P(reverse)=P^T
gives the transpose of the original Young diagram. Reverse-word recording
boxes, transposed back, satisfy both original starting bounds: increasing
ending in reverse is decreasing starting in original, and conversely.

In the full ordinary insertion tableau, every value v stays at a column
no larger than its column when first inserted in the first row: later
bumps move it down along weakly leftward columns. Thus the final column
is <=LIS-ending(v). In the reversed word's full insertion tableau that
same value's final column is its original final row, and this is
<=LIS-ending in reverse = LDS-start in original. Therefore each box
is dominated by its own value's mixed rank slot (LDS-start,LIS-end).
For the other mixed slot, negate all values, so Greene's theorem gives
the transposed shape (unions of increasing and decreasing chains
exchange); apply the first mixed bound and transpose back. QED.

## 2. Two crop facts, with primary attribution

Greene's theorem gives the maximum size A_W of a union of W increasing
subsequences as sum of the first W rows of λ, with λ_i=0 after its
last row. In particular an optimal W-increasing subsequence has
length A_W and decreasing height <=W.

The following rectangular extraction is due to Adin and Roichman
(Shape Avoiding Permutations, Theorem 4.4). If λ(P) contains the
W×H rectangle R, P has a subsequence of shape exactly R. For clarity,
the short derivation uses Greene twice: take an optimal W-increasing
subsequence Q of length A_W(P). Its shape μ has at most W rows, and
the first W−1 rows of μ sum to <=A_(W−1)(P); hence μ_W>=λ_W>=H.
A largest union of H decreasing subsequences of Q then has exactly
WH elements by Greene (the first H columns of μ all have length W).
That subsequence has LDS<=W and LIS<=H and cardinality WH. Its
Young diagram is exactly R, and consequently its pair body is also
exactly R by Section 1 and its global LDS/LIS bounds. No claim
about extracting arbitrary subdiagrams of ordinary nonrectangular
Young diagrams is used (and that general assertion is false).
All these subsequences preserve interval-profile dominance.

## 3. Two-sided rank trim without tightness

Recall the already proved two-sided physical trimming construction.
For an old virtual sequence A of decreasing/increasing heights W,H,
and a new virtual sequence Q with strictly higher d range, let
p_i=LDS-start, f_i=LIS-end on Q. Cut Q immediately before the first
i with p_i<=W and f_i>H, or after all roots if no such i. Place retained
prefix roots with p>W before A, followed by retained suffix roots
with f>H. The prior exact interval-replacement argument proves every
true interval chain height is respected, every actual F0 order is
preserved, all old roots remain, and combined global heights do
not exceed the coordinate maxima of the old and new sequences.
The simple selection argument is independent of tightness: any
later p_j>W following the first low-p high-f root i must have d_j>d_i
(otherwise p_i>=p_j+1), and hence f_j>H. Thus every root with either
p>W or f>H is retained. By Section 1's mixed-rank tableau bijection,
at least |λ(Q) \\ ([W]×[H])| roots are retained. If Q lies below A, use
the dual mixed rank slots and the exchanged trim. This removes
tightness from the previous two-sided area guarantee when the budget
is λ(Q) rather than D(Q).

## 4. Parent-coloring and mandatory growth for arbitrary RSK suppliers

**Theorem 2.** Suppose a reverse-F0-tree node x has child stocks
B_j with legal local pair-list colorings, used color sets U_j, and
interval-profile dominated virtual sequences σ_j of actual B_j
roots satisfying

                    U_j ⊆ λ_j := λ(σ_j).

No relation of |σ_j| to the full pair-body area is assumed.
There is no restriction on their shape, d order, or x's d value.
Then the full parent stock admits legal restricted-list coloring.
If it is mandatory-full (every legal restricted coloring uses
every actual pair cell), the full parent has an interval-dominated
virtual sequence of length exactly its true pair-body area. Its
body strictly grows upon addition of any further common F-dominating
root. The mandatory-full sequence also has λ equal to its full true
pair body by Section 1, so is a valid supplier at the next level.

Proof. Put M=union_j λ_j, S=union B_j, T=S+x. Each λ_j lies in its
true child's pair body. Lowercase maximal corners below mean the
coordinatewise maximal cells of M. If S is empty, color x with
(1,1); its singleton is the required certificate. If D12(S) has a
cell outside M, x can take that cell, without changing any child's
legal coloring: there are no F0 comparisons between children.

Otherwise D12(S)=M. For each maximal corner of M select any child
whose λ contains it. Order the maximal corners by increasing y
(and hence strictly decreasing z). If two corners (w,h),(w',h')
satisfy w>w', h<h' and the former's child is strictly below the
latter in d, then they give the true cross rectangle corner (w,h')
outside M, using the two real chains in separated ranges. This
is impossible when D12(S)=M. Thus in increasing child d order,
every assigned maximal width for a child precedes all those for
each later child (corners of a child form contiguous assigned blocks).

The following construction applies whenever the selected maximal
corners have no such inversion, even if S has additional pair cells.
Ignore children with no assigned maximal corner. For each remaining
child j let W_j be the largest width of its assigned corners, and
let L_j be λ_j truncated to its first W_j rows. The union of the L_j
is M (all maximal corners survive). Process j in increasing d order;
W_j strictly increase. Every cell of L_j at width <=previous W_prev
already belongs to the earlier union: dominate it by a global
maximal corner. If that corner was assigned earlier its rectangle
already covers the cell. Otherwise its width >W_prev and height
less than that of the assigned corner of width W_prev, which thus
covers the cell. The new area of this L_j is exactly its strip
of rows W_prev+1 through W_j.

Instead of cropping to a tight pair profile, take a Greene-optimal
W_j-increasing subsequence Q_j of σ_j, of length A_(W_j)(σ_j)=|L_j|,
with LDS<=W_j. Suppose the already merged virtual sequence A has
LDS w<=W_prev. Since Q_j is strictly higher in d, keep just those
roots of Q_j with LDS-start>w, and put them before A. This is the
established one-direction interval trim. Roots removed from Q_j
form a union of at most w increasing subsequences of Q_j (each
equal LDS-start level is increasing), hence of σ_j. Greene bounds
their total count by A_w(σ_j)<=A_(W_prev)(σ_j). The retained count
is consequently at least

      A_(W_j)(σ_j) − A_(W_prev)(σ_j) = |L_j new strip|.

At the initial step take all of Q_1. Throughout, LDS of the merge
is <=W_j by the trim's global-height guarantee. This proves the
count induction, without claiming any exact Young diagram or pair
profile for the cropped/merged sequences. The final virtual length
is at least |M|. Append actual x in F-increasing order; the existing
external-parent extension argument preserves interval dominance
for arbitrary d_x. Its length is at least |M|+1, so by Section 1
the true T body has a cell outside M. Use it as x's color. If T
is mandatory-full, this coloring has at most |M|+1 distinct used
cells, so its actual area and the final virtual length must both be
exactly |M|+1, giving the full certificate.

This settles the no-inversion case of coloring and mandatory
growth. To settle remaining mandatory growth, assume T mandatory-full.
Any coloring above gives at most |M|+1 used cells, so D12(T) has
area <=|M|+1. For an inversion of distinct maximal corners (as above),
the distinct missing NE cells (w,h') belong to D12(S). Hence if an
inversion exists there is exactly one, and

                        D12(T)=M∪{b}.

The inverted corners must be adjacent by width order (any
intermediate width creates another inversion), and their width
and height differences must both be one (otherwise the cross
rectangle fills multiple absent notch cells). Thus write

     a=(w+1,h) in lower-d supplier A0,
     e=(w,h+1) in higher-d supplier B0,
     b=(w+1,h+1).

For ANY selected maximal corner v supplied by a child whose true
d interval excludes d_x, external-parent one-axis growth implies
v+(1,0) if x lies below, or v+(0,1) if x lies above, is in the true
T pair body and outside M. This new cell must equal b. Thus every
other maximal corner is supplied by the unique possible child Y
whose d range contains x. If such another corner exists, Y must
equal A0 or B0: otherwise the shifts of a and e imply d_x is
between the whole A0 and B0 d ranges. Y's range is then strictly
between them. To avoid another inversion any distinct corner
from Y would have to have width >w+1 compared to A0 and <w
compared to B0, impossible.

If no other maximal corner exists, let R be the full rectangle
of a, taken from A0, and use λ(B0) for the other supplier diagram;
their union is exactly M. If other corners exist, let R be the
rectangle of the unique selected corner from the child other than
Y, and use λ(Y) as the other supplier diagram, again with union
M. Section 2 supplies an actual virtual subsequence having full
rectangular RSK shape and pair body R, even if its original
virtual diagram was not tight. Starting with this full rectangle,
add the other original virtual sequence using the two-sided trim
of Section 3, with the appropriate lower/higher d direction.
The retained count is at least its Young-diagram area outside R.
Consequently the resulting interval-dominated virtual sequence
has length >=|R|+|λ(other)\\R|=|M|. Discarding all other suppliers
does not obstruct any interval bound in the larger true stock.
Append actual x as above. Length >=|M|+1 and true pair area
=|M|+1 force equality. Its λ equals D12(T) because both have this
cardinality and λ⊆D12(T). This proves the theorem. QED.

The new statement strictly generalizes the earlier tight virtual
supplier theorem: λ=the full true virtual pair body when tight,
but arbitrary actual F0-chain children always have RSK-budget
colorings even if their pair bodies have surplus cells. More
general non-tight child stocks qualify if they independently
admit their color sets inside a virtual Young diagram.

**Scope limit.** A nonmandatory parent with a new color outside M
is not automatically known to admit a virtual Young diagram covering
its resulting used colors. This is the remaining recursive issue
for arbitrary reverse-F0 tree depth. In particular no claim is
made that arbitrary virtual rank trimming preserves every row of
an RSK shape, that arbitrary subdiagram extraction is possible,
that the full co-point body conjecture is solved, or that the
Erdős–Szekeres conjecture is solved.

## Dependencies (previously established exact tools)

- interval_trim_and_tree_profiles_proof.txt, prior frozen
  interval-trim packet, SHA256 manifest
  617779ffd0b4348f5093ab5030b27a50aa1b5c5a4702f8d33055c8e0ec2bff9b.
- two_sided_trim_arbitrary_rectangle_merge.txt, prior two-sided
  trim packet, SHA256 manifest
  29e36d7a1e6886b3dd8f35e58ea00408d4f478ad26310f1e1661d3eeb7536992.
- tight_virtual_suppliers_complete_growth_and_mixed_ranks_final.txt,
  prior sharp one-cross supplier geometry, SHA256 manifest
  2d492460088f0b759f500389c3e5f157df3be65788550872d67e32f39c9141d8.
- reverse_tree_and_dilation_manifest.json, prior true reverse-tree
  pair-list and mandatory growth packet, SHA256
  183f0701b54142af15523fb36691ba348db57c2eb065e8a922ca9f9ae74637d6.
- virtual interval-profile growth certificate packet, SHA256 manifest
  f8df1017c0ce4bec07a9ac4f683228b2e21f54814e665748d9ac13406cc19944.

## Primary sources for the classical tableau tools

C. Schensted, Longest Increasing and Decreasing Subsequences,
Canadian Journal of Mathematics 13 (1961), 179–191,
DOI 10.4153/CJM-1961-015-3, Theorems 1 and 2 and Lemma 7
(full insertion tableau transpose under reversal).
https://www.cambridge.org/core/services/aop-cambridge-core/content/view/B5098D9BC8B226C575402B971852C05E/S0008414X00013146a.pdf

D. E. Knuth, Permutations, Matrices, and Generalized Young Tableaux,
Pacific Journal of Mathematics 34 (1970), 709–727,
DOI 10.2140/pjm.1970.34.709, Theorem 6, pp. 723–724.
https://sites.math.washington.edu/~billey/classes/561.fall.2021/past.articles/Knuth.1970.pdf

C. Greene, An Extension of Schensted's Theorem, Advances in
Mathematics 14 (1974), 254–265, Theorems 2.2–2.4 and 3.1.
https://www.sciencedirect.com/science/article/pii/0001870874900310
DOI 10.1016/0001-8708(74)90031-0.

R. M. Adin and Y. Roichman, Shape Avoiding Permutations,
arXiv:math/9912119v2 (2001), Theorem 4.4, Section 4.
https://arxiv.org/pdf/math/9912119v2

The new contributions are the geometric RSK-budget containment
and four compatible rank assignments, and their use to remove the
tightness assumption in the specified physical supplier composition.
The classical Greene/Adin–Roichman cropping identities are explicitly
attributed and are not claimed new. 
