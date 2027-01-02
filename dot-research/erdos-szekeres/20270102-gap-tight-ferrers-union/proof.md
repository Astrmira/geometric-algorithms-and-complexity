# Mixed-rank Young words and arbitrary Ferrers gap-tight amalgamation

This theorem extends exact arbitrary-order rectangular virtual
merging to a substantial nonrectangular class. It gives a genuine
union-shape operation for ANY two gap-tight words, and hence all
finite families of such actual virtual suppliers. It does not
claim every non-tight, or every reverse-tight Ferrers word, is
gap-tight.

For a scalar permutation P and root at position i put
p_i=LDS-starting rank and f_i=LIS-ending rank. The mixed slot
pairs (p_i,f_i) are all distinct: for i<j, decreasing values
imply p_i>p_j and increasing values imply f_i<f_j.

## 1. The mixed frontier and exact gap-tight classification

For an integer row coordinate k define
 F_P(k)=min over gaps g with LDS(P suffix after g)<k
                         of LIS(P prefix before g).
The final gap is always admissible, and the first admissible gap
attains this minimum because prefix LIS is nondecreasing.
The resulting row lengths describe a Young downset F_P;
set all unused rows to zero.

Precisely,
 F_P(k)=max{f_i:p_i>=k}, or zero if no such root exists.     (1)

Indeed the first admissible gap is immediately after the last
root y whose p_y>=k: the suffix's decreasing height is the
maximum of the original p ranks of its remaining roots.
Its prefix LIS is the maximum of f_x over positions up to y.
Any earlier x with f_x>f_y cannot have d_x<d_y, since then
appending y would increase the rank. Hence d_x>d_y, implying
p_x>=p_y+1>=k. Thus the prefix maximum is attained at some
root with p>=k; conversely all high-p roots are in that prefix.
This proves (1). Equivalently F_P is the downset closure of
the mixed rank-code image S_P.

By the already proved RSK final-tableau mixed-slot dominance,
each Young box of λ(P) has a distinct slot dominating it.
Thus λ(P)⊆F_P, while |S_P|=|λ(P)|=|P|. The following are
equivalent:
- F_P=λ(P);
- |F_P|=|P|;
- the mixed slot image S_P is itself a Young downset.
Call these words gap-tight. For a gap-tight word the mixed
slot set is literally its RSK diagram.

**Two-order classification.** In every word the original
position order on distinct mixed slots extends signed product
order (p descending, f ascending): if p>=p' and f<=f',
the first slot cannot occur later, because the opposite
position order would force respectively an increase of f
or a decrease of p in conflict with those inequalities.
The d order extends ordinary product order (p ascending,
f ascending): if p<=p',f<=f' and distinct, d must be smaller
at the first slot. To check the latter, if its position is
earlier but d larger, its p would be strictly greater;
if its position is later but d larger, the earlier other
root increases to it, forcing its f strictly greater.

Conversely, on ANY full Young downset F choose independently
a linear extension of signed position order (p descending,
f ascending), and a linear extension of ordinary d order
(p ascending,f ascending). Assign distinct scalar ranks by
the latter and read cells in the former order. The exact
mixed ranks of each cell are the given p,f. Indeed any
increasing pair in the word must have f strictly increasing,
and any decreasing pair p strictly decreasing; otherwise
the two assumed order relations contradict its actual
position or d order. This bounds the two ranks by the
cell coordinates. Along a fixed f column, cells down to
p=1 occur in descending p, descending d and increasing
position, attaining the decreasing-start rank p. Along a
fixed p row, cells from f=1 to f occur in ascending f,
ascending d and increasing position, attaining the
increasing-ending rank f. The diagram is a downset, so these
complete chains exist. This proves the converse.

For any non-gap-tight word, complete its actual mixed slots
to the full downset F_P. Extend both given original total
orders on the occupied slots to the corresponding two
linear extensions of all F_P cells. Such an extension
exists whenever a linear order on a subset extends its
induced partial order (topologically sort after adding
the given subset's pair-order constraints; a cycle would
compress to a contradiction on the subset). The full
word given by the converse has exactly the original
mixed ranks at the old roots and preserves both old
relative orders. This is an abstract completion, allowing
new filler roots in gaps, NOT an actual virtual certificate
for the original stock. Filler roots must never be counted
as actual roots in the geometric application.

## 2. All-gap insertion for an arbitrary old and high-d new word

Let A be a virtual word and B a strictly higher-d supplier
word, over actual stocks with all cross F0 pairs incomparable.
At a gap g of A put w_g=LDS(A suffix), h_g=LIS(A prefix).
A B root with original mixed ranks p,f is eligible for gap
g if p>w_g and f>h_g. Retain EVERY B root with some eligible
gap, equivalently f>F_A(p), by the definition of the frontier
(with F_A=0 for p beyond its width). The eligible gaps of
each root form an integer interval [ell_i,u_i], since w_g
decreases and h_g increases.

They admit a nondecreasing choice of gaps in the original
B order. Indeed if earlier eligible root i and later j
had ell_i>u_j, their individual feasibility implies
ell_i>ell_j and u_i>u_j. Hence p_i<p_j (smaller decreasing
reserve forces a later earliest gap), and f_i>f_j
(larger increasing reserve allows a later last gap).
But an earlier/later scalar pair has either decreasing
values (forcing p_i>p_j) or increasing (forcing f_i<f_j).
Contradiction. Thus greedy g_i=max_{j<=i} ell_j is always
<=u_i, and retains the full original B order.

Every resulting interval mixed increasing chain crosses
only from A to B. At its crossing B root, f>h_g supplies
enough original B increasing predecessors to replace the
whole A prefix within the same scalar interval. Likewise a
mixed decreasing chain crosses only from B to A; p>w_g at
the last B root supplies enough original B successors to
replace the old suffix. All replacements preserve the
appropriate virtual F order and scalar interval because
the whole B d range is higher. Thus the merge is physically
interval-profile dominated.

In the final word the mixed ranks of old A roots are
unchanged: a decreasing chain starting at a low A root
cannot use a higher B value; an increasing chain ending
at a low A root cannot have a higher B predecessor.
Every new B root's global mixed ranks are <= its OWN
original mixed ranks. For its decreasing-start chain,
if a later B crossing root enters an A suffix, replace
that suffix with original B successors; these occur
after the crossing pivot, so preserve the B segment
already starting at the root. For its increasing-end
chain, replace any old A prefix with original B
predecessors of the first crossing B root, before the
B segment up to the root. This proves the rank bounds.

In fact, whenever both input virtual words are independently
interval dominated relative to disjoint subfamilies of
supplier stocks, and one word's retained restriction to any
of its subfamilies is so dominated, the resulting merge
retains that stronger subfamily invariant: restricting
any old or new block only weakens its available chain
lengths in the replacement arguments. For the immediate
finite-family theorem below each new B is one supplier,
so induction on arbitrary supplier subsets applies directly.

## 3. Closure: frontier bound and exact full-Young merging

For the above all-gap merge V, even for arbitrary A and B,
the frontier satisfies

                      F_V ⊆ F_A union F_B.                (2)

Fix an integer k. In the merged position order take the gap
immediately after the last retained root (from either input)
whose ORIGINAL p_start>=k. If no such root exists, take
the initial gap. Every remaining root has original p<k,
and global p no larger, so the suffix's decreasing height
is <k. We bound the prefix's increasing height by
max(F_A(k),F_B(k)). Every root's final f is no larger
than its original f.

If the last high-p root belongs to A, the old A prefix up
to it has maximum f<=F_A(k) by (1). Any earlier retained
B root must itself have original p>=k: if its p<k, its
old-A insertion gap precedes a retained original A root
with p>=k, so w_g>=k, contradicting its eligibility p>w_g.
Thus all these B roots have f<=F_B(k), again by (1).

If the last high-p root is a B root b, every retained B
root before or at it in original B has f<=F_B(k): the
prefix ending at this high-p root is included in the
prefix used for the original B frontier (1), whether or
not additional high-p roots were discarded. Every old A
root before b is in A's prefix at b's selected gap, whose
height h_g<f_B(b)<=F_B(k) by eligibility. Thus in this case
also the whole prefix obeys the bound. The empty-prefix
case is immediate. This gap proves (2).

**Main theorem.** If A and B are gap-tight, the above
selection and merge is gap-tight as well, and

                   λ(V)=F_V=λ(A) union λ(B).             (3)

In fact every retained root keeps its exact original
mixed rank slot. All A roots stay, and from B exactly the
roots whose original slots do NOT lie in λ(A) stay.
Indeed F_A=λ(A), F_B=λ(B), and their mixed slot sets
equal these diagrams. Thus eligibility is exactly
membership outside λ(A). The resulting word length is
therefore the area of their union. By (2) and universal
λ(V)⊆F_V, both λ(V) and F_V are contained in this union.
But |λ(V)| equals the word length, so both are literally
the union. The final mixed slots are exactly this downset.
At each retained root the two ranks did not increase,
and the sum of either coordinate over all final slots
equals the same sum over the original retained slot set
(which was the union, without duplicates). Thus every
coordinate bound is equality at every retained root.
QED.

The binary operation can be iterated through ANY finite family
of gap-tight virtual suppliers in increasing actual d order,
with literal final Young shape their union and the stronger
interval-profile invariant for arbitrary subsets of the
supplying stocks. The earliest d supplier of any occupied
mixed grid cell supplies that representative. For each child's
original legal used colors contained in its Young diagram,
leave the actual coloring unchanged, append the common
F-dominating parent to the merged virtual word, and use its
new RSK box as the new parent color. The result is a virtual
Young-supported legal coloring even for a nonmandatory parent.
The new parent word is not asserted gap-tight automatically.

This strictly generalizes the rectangular supplier theorem:
rectangles are gap-tight, but so are many nonrectangular
Ferrers words, characterized exactly by Section 1. It does
not require the gap-tight word also be reverse-rank tight
in the original decreasing-start/increasing-start model.

If A is gap-tight and higher-d B arbitrary, all-gap selection
still gives |V| >= |λ(A) union λ(B)|: each λ(B) box outside
λ(A) has a distinct dominated mixed slot outside the downset,
which is retained. Frontier (2) additionally holds. If the
original B mixed-slot set is contained in λ(A) union λ(B),
then B slots outside λ(A) have exactly the number of new
λ(B) boxes (inequality above and the target area upper
bound), and (2) gives exact union shape and gap-tightness.
This is a precise further conditional nonrectangular case.
Without such closure one may only infer the length bound,
not arbitrary literal union shape.

Finally, the abstract completion of Section 1 can preserve
real rank constraints, but it cannot simply solve the general
case: filler cells must not be counted in the merged virtual
sequence; when a real higher-d root has its mixed slot inside
an old filler hole, the gap-tight merge may omit it. The
general non-gap-tight virtual supplier existence and actual
inside-core mandatory growth obligations are still unresolved.

Dependencies: actual interval rank trims/append
617779ffd0b4348f5093ab5030b27a50aa1b5c5a4702f8d33055c8e0ec2bff9b;
RSK final mixed-rank lemma
fddb42e94e86446739418a10e3c61f27f916382a2b0fb26658f0f04325f2e909;
earlier all-gap replacement geometry
91550727c1ac07d7a353b143370c139f434c9c0c0d089d8731a32d6d479e5758.
The double order idea is parallel to C67's reverse-rank code
classification; the mixed frontier identity, exact mixed-rank
union operation, and nonmandatory geometric transfer above
are proved here. No false arbitrary-subword shape-monotonicity
or unbounded dynamic conflict hypergraph claim is used.