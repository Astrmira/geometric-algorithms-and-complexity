# C7: same-donor ("sandwich") marks have sharp asymptotic coefficient 2; forward-only internal-core obstruction to a purely combinatorial proof

## 1. Exact upper for a natural subclass

An ordinary strict owner run i is called a sandwich if its immediate entering and outgoing donors coincide, H≠i: the compressed strict winner word has consecutive pattern H i H. This uses ordinary distinct switches, not an isolated same-label tangency breaking a run.

For a forward marked pair (a,b),(c,d) as in C7, suppose both the old and new run are sandwiches, with respective donors H,J (these need not be the same label). Just after b and before d, old winner H and new winner i imply d_i<d_H. Just before c and after a, old winner i and new winner J imply d_J<d_i. These follow by subtracting the strict comparisons. Thus every such mark has a lower-offset new donor and a higher-offset old donor.

In any DS3 word, the center occurrence i of H i H must be its first or last occurrence: if there were an earlier i and a later i, they extend H i H to i H i H i, impossible. Hence each label has at most two sandwich runs. Also the same donor H cannot sandwich the same label i twice, since two distinct H i H patterns imply the pair projection H i H i H (even if sharing the middle H).

Consequently for sorted distinct offsets, a label at rank r (0-based among N labels) can have at most

    min(2,r,N-1-r)

such doubly-sandwich marks: at most two owner occurrences, distinct lower new donors and distinct higher old donors. Summing gives 0 for N<=2, 1 for N=3, and

    M <= 2N-6  for N>=4.

The unrestricted 2N-8 double-guard replacement construction in c7-double-guard-replacement-near-two-n consists ENTIRELY of doubly-sandwich marks (old donor replaced by a new donor in each band). It is therefore asymptotically sharp for this subclass, with lower/upper differing by two additive marks for N>=5. We do not claim the exact additive optimum or a bound for arbitrary distinct-donor marks.

For a union scope, marks with a sandwich in the old bank alone have at most 2N-5 total for N>=3: each owner is nonextreme by the standard strict offset inequality, has at most two sandwich runs, and has distinct higher old donors. The second-highest label has at most one, and the min/max labels zero. The symmetric new-bank bound is 2N-5. Hence at most 4N-10 marks can have a sandwich in either bank; any superlinear behavior must come from mostly distinct-donor marked runs in both.

## 2. Further internal hard-core reduction

Any ordinary forward mark, without same-donor assumption, consumes one old outgoing offset ascent i->R_old and one new entering offset ascent H_new->i. This is the same strict comparison argument above. Thus no offset-extreme label can own a mark.

Discard marked pairs for which the owner is first or last occurrence in either compressed strict word. At most 4(N-2) marks are discarded because each nonextreme label has at most two such occurrences per envelope and disjoint spans cannot reuse a strict owner run. Next discard any remaining mark for which any of its four adjacent donor occurrences (two old and two new) is first/last in its own word. Each first/last occurrence of any label is adjacent to at most two marked owner runs, one on either side, hence at most 8N further marks are discarded across the two words.

Every remaining mark then has fully interior owners and adjacent donor occurrences, distinct entering and exiting donors in each word, and offset ascents at old exit/new entry. A useful extra property of any adjacent interior occurrences X,Y in a DS3 word is

    first(Y)<first(X),  last(Y)<last(X).

Indeed there is an earlier Y and later X, giving Y X Y X. If the first X precedes the first Y, appending that earlier X at the front yields five runs; if the last Y comes after the last X, appending it at the end yields five. Hence these adjacencies descend both first- and last-occurrence orders. In particular the two required offset ascents are inversion edges relative to both of these orders in their respective banks.

This reduction shows that same-donor, boundary-owner, and boundary-donor cases contribute only O(N), and a genuinely superlinear equal-width obstruction must lie in the fully interior distinct-donor core.

## 3. Width equality cannot be replaced by merely combined-word ascent conditions

There exist actual cubic stocks with a superlinear strict envelope word length L=Omega(N(1+alpha(N))); see the monograph's C7 full-axis lower and its proof in 04-many-pairs.tex. Start with one such finite compact segment of strict runs, perturb to generic rational coefficients preserving the strict sample winners, and retain its actual ordinary simple switches. The monograph already uses the same rational perturbation and interior-adjacency observation in the preceding lower-bound construction.

Choose distinct offsets ordered increasingly in reverse order of first occurrence of each label in this strict compact word. Every adjacent pair of interior occurrences is then an offset ascent by section 2. Discard each run whose owner or one of its neighbors is first/last occurrence, losing at most 6N plus the two end runs. For each remaining run, both old entering and exiting transitions are offset ascents.

Add a sufficiently small positive scalar lambda times these offsets. Every relevant old strict switch persists to a unique nearby new simple switch, preserving the same actual neighboring winners. Its time moves strictly forward if its transition is an offset ascent: at entering H->i the difference p_i-p_H has negative derivative and receives positive constant lambda(d_i-d_H), moving its zero right; at exiting i->R the difference p_i-p_R has positive derivative and receives negative constant, also moving its zero right. This follows either directly by local strict monotone crossings or by implicit differentiation. Keeping lambda small ensures each selected old/new run pair overlaps as a<c<b<d.

Choose a subset of eligible owner runs no two adjacent in the old order, possible with at least half of the eligible runs by a path greedy independent-set selection. Their old spans are separated by a strictly positive gap; choosing small enough lambda preserves pairwise disjoint closed combined spans. The count is at least

    (L-6N-O(1))/2,

superlinear in N. Both words retain the same local donor labels, all selected owner/donor occurrences remain interior (with witnesses to earlier/later occurrences within the compact sequence), and every required old/new ascent condition holds. Their widths, however, NEED NOT be equal.

Thus purely combinatorial first/last span order, retained donors, rank ascent, interior restriction and strict forward-overlap conditions are insufficient to prove a universal linear number of marks. A proof for C7 must use the exact equal-width equations in a genuinely substantive way. This control is not an equal-width construction and does not disprove the linear conjecture.

## 4. Controls

Run node combinatorial-check.js. Exhaustively enumerate all maximal DS3 words over 2..6 labels (canonical relabeling), check every H i H occurrence for first/last extremality and unique donor, and all adjacent interior occurrence pairs for the two strict first/last order inequalities. At n=6 there are 2491 maximal words, 20,444 sandwich patterns and 2,934 interior adjacencies, all satisfying the claims. SHA beb40df5415f3053f4c56076a83f83839e524dade837204daf4dbe802ed5f672. This is redundant finite verification of analytic statements.

Run python forward-check.py forward-data.json (SymPy). Six actual hard ten-label cubic stocks are taken from our separate rational witness inventory. Isolate every real comparison root in both old/new stocks, prove simplicity and pairwise disjointness of all root intervals, evaluate literal winners across the entire real axis, and compare exact rational root brackets. The selected fully interior triples have retained distinct donors and 18 strict forward-overlap disjoint pairs. All 18 are proven UNEQUAL width by rational interval signs (both positive and negative width differences occur), not merely approximate. All six use lambda=1 in the integer-scaled coefficient units. SHA 331e8d9e8147debe333981e3208ade7fa5119176c22de56a35b38ef7d081f75f. The analytic family argument, not extrapolation from these small examples, proves the superlinear forward-only obstruction.
