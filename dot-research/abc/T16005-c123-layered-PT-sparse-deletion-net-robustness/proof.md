# Layered PT ball nets survive arbitrary vanishing global deletions (with top guards preserved)

## Statement

Use the full ordinary 3D layered PT stock P of main49 or independent-scale packet337, with depth l, N=(l+3)2^l/4, row markers and V_i as in341. Delete ANY D labels in advance, retaining the two top angular extreme labels used in341 (one if the row has only one angle). Let S be the surviving actual point set, M=N-D. Then for all C(l+1)<=r<=M, with an absolute C,

 tau_r(S, all ordinary Euclidean balls)
 <= O((M/r)[1+ln ln(4+M/r)] + (D/r)[1+ln(2+D/r)]).

Queries have arbitrarily large radius and arbitrary real centers, open or closed. In particular if D=o(N) and r ranges over any fixed polynomial window N^a<=r<=N^b, 0<a<=b<1, the bound is o((M/r)ln(M/r)) uniformly. This is much stronger than allowing o(r) deletions; D may be much larger than r. But the two actual guard labels must survive. Neither arbitrary positive-fraction deletion nor guard removal is covered. New proof is a global O(D) exceptional-label partition, not a stability assumption on the particular deleted locations.

## 1. Setup and unchanged pieces

Use packet341 §§1–3 verbatim for the original coordinates, two guards, exact ball power, marker spacing, all-angle lift, full-row inner halfspace H_in and top score U. Every proxy family A–D from341 remains a valid net family on arbitrary subsets of labels (circular row traces, fixed angle carrier traces, global synthetic R^3 inner-halfspace traces, and contained synthetic R^3 boxes); rebuild each on S. The total price at t=Theta(r) is O((M/r)[1+lnln(4+M/r)]). This uses true labels, never virtual or removed representatives.

A query missing the two retained guards satisfies all original geometric statements of341, including the U>=100 fine-prefix implication; making the original full stock more sparse cannot produce additional exceptional rows. Fine and transition pieces in341 §4 and negative endpoint/zero-angle pieces in §5.1,5.3 are literal trace decompositions, hence survive restriction to S. The only counting transfers in341 requiring complete rows were the positive late cap dominance (§4) and regular negative child injection (§5.2). We repair them below, using exceptional label sets fixed solely by deletions, before seeing any query.

## 2. Negative bad-label set B_minus of size <=4D

For each original eligible row at level i>=1 define its immediate eligible finer child at (i-1,u), sharing horizontal start u. This valid original row has size at least half the original parent row size. Distinct original parent identifiers have distinct child identifiers. If fewer than half of a child's original labels survive, mark every label of its original parent bad. If C' is that child and d(C') its deleted count, marked parent size <=2|C'|<4d(C'). Global injectivity gives |B_minus|<=4D. We may intersect this set with S for the final net.

For a genuine query, every interior regular negative-hit row which is not already in H_in has that actual finer child ENTIRELY in the true strict inner halfspace, by the exact calculation of341 §5.2. If parent marked, count its surviving hits towards B_minus intersect query. Otherwise it has at most four times the number of surviving labels in its child; all those surviving child labels actually hit the query. The injection still holds, so all unmarked interior regular negative hits total at most 4|S intersect H_in|. Add already-inner negatives, the at most four endpoint rows and at most three angle carriers. Thus the entire negative branch is covered by a constant sum of surviving proxy hit counts and |S intersect B_minus intersect query|. No deletion probability or relative row density hypothesis was used.

## 3. Positive bad-label set B_plus of size <=2D

For each original row (i,u), 1<=i<l (level0 will instead be one carrier), let (j,u_j) denote its NEAREST eligible strictly coarser aligned ancestor. It exists since the unique top row is eligible. Horizontally, eligibility at level h means bit h of the horizontal leaf address is zero; lower bits determine aligned start, higher bits determine the dyadic block. The row at i has bit i=0 and all intermediate bits i+1,...,j-1 equal to 1 by nearest-ancestor definition. Thus for any fixed coarser eligible row (j,u_j) and each gap d=j-i>=1 there is at most ONE directly assigned row at level i. Indeed its upper bits are fixed by u_j, intermediate bits are all 1, bit i is zero, and all lower bits are zero because row starts are aligned. This asymmetric ancestor relation, not the general binary tree, is essential.

An angle w at level i>=1 represents a dyadic vertical prefix of length i-1. Its descendant cell in V_j contains exactly 2^(j-i) original angular labels, including w. These disjoint cells partition V_j for each fixed pair i<j. Mark the original label (i,u,w) bad if fewer than TWO of these descendant representatives survive on its nearest eligible coarser row (j,u_j).

Fix the coarser row and let d_j denote how many of its original labels are deleted. For gap h=j-i, every marked prefix cell has at least 2^h-1 >=2^(h-1) deletions. Because cells disjoint there are at most 2 d_j / 2^h marked labels assigned at this gap (there is just one row at the gap, as above). Sum h>=1 to get at most 2d_j marked labels in all its immediately assigned rows. Sum over coarser rows, each with its own d_j, to conclude |B_plus|<=2D. This is an actual label count, not a measure-weight or a query-dependent total. Neither level0 nor the top row is marked by this rule.

## 4. Positive late-path recurrence on survivors

For a real query missing the guards, all earlier/higher-score cases already decompose into literal fine boxes, constant rows etc. by341. Its low-U late branch chooses the first late nonnegative-hit row and then the nearest full leaf address. Every possible later row with a hit is an eligible ancestor of that leaf. We may use the FULL list of eligible later lower-level ancestors, even if a row has no surviving hits. Between consecutive levels on this list the coarser row is exactly the nearest eligible coarser ancestor in §3. The last row of the list is treated as a literal row trace; the list need not include the top, which is accounted separately. First late hit may be chosen on the original stock, even if it was deleted, because its role fixes the geometry; its actual surviving row becomes an ordinary proxy. If no first original hit, no surviving late hit.

By341 (7), throughout this later eligible list, the actual hit set on each original row contains all representatives in the fixed open angular cap I={b dot v_w>1}, and the difference from that cap has only O(1) labels per row. This is a true containment; it holds even when no representatives happen to survive. Let s_i be the count of surviving I labels on that row. A surviving cap representative whose vertical descendant cell is not wholly within I is one of O(1) boundary-prefix labels. Indeed the sorted angular cap is the union of at most two intervals in the full V_l order, and prefix cells are contiguous and disjoint. This argument uses original full descendant cells, not hypothetical labels.

For each nonfinal row, among its s_i surviving I labels remove the bad labels of B_plus and these O(1) boundary labels. Every remaining label possesses >=2 surviving descendants on the next row, by §3; the descendants lie in I, so all are genuinely inside the query. Distinct labels at this one row have disjoint descendant cells. Consequently, writing b_i for actual surviving bad cap labels on the row,

     s_i <= (1/2)s_next + b_i + O(1).

Sum along the eligible list, excluding final row on the left, to obtain

     sum_i s_i <= 2 s_last + 2 sum_i b_i + O(l+1).

An empty list has zero mass; singleton list trivial. Any level0 row is either the first late or the separately counted fixed-angle carrier. The true cap difference adds O(l+1) surviving labels, so all later positive hits are at most twice a real final-row hit count plus twice the query's surviving B_plus labels and O(l+1). This recurrence does not require uniform retention, or that the final row retain any cap label. In particular totally erased final caps are accounted by previously marked bad labels.

## 5. Final price and scope

Let T=S intersect (B_plus union B_minus), so |T|<=min(M,6D). It is a single fixed subset determined by deletions, independent of query. Purchase an ordinary strong VC net for real balls restricted to T at threshold t=ceil(c r) for small fixed c>0, if |T|>=t. This costs O((|T|/r)[1+ln(2+|T|/r)]); if smaller the family needs no purchased point. (Standard finite VC epsilon-net bound for balls; no assertion of a better net for the exceptional subset.) All its selected labels are in S.

For every real r-heavy query missing guards, the literal surviving proxy pieces of341, plus §§2–4, bound its mass by a universal constant times the sum of a bounded number of surviving true proxy hit counts, |T intersect query|, and O(l+1). Here the original constant number of transitions is absolute; all other constants are independent of precision, lambda, radius, K, sigma, arbitrary D and r. Pick C sufficiently large so the additive debris is at most r/2. At least one surviving proxy trace or T query trace has >=c' r points. The chosen net hits it. Sum prices, include guards, and use |T|<=6D to prove the theorem.

At the polynomial window r∈[N^a,N^b] with fixed b<1, D=o(N) implies M~N and ln(M/r) grows uniformly. Divide deletion cost by (M/r) ln(M/r): it is O((D/M)[1+ln(2+D/r)]/ln(M/r))=o(1), since D<=N and M~N. First cost is also o(1) after normalization. This is a genuine robustness obstruction to full-log C1/C3 attempts via sparse arbitrary pruning of this layered PT stock, provided the two specific guards remain. It does not resolve free C1/C3, nor does it assume deleted labels are random.

Proof and exact rational controls use packet341 as the physical geometric input. Native checks include independently generated dense/adversarial deletion masks, dyadic prefix ancestry and unique target gap, cap propagation on arbitrary angular intervals, exact ordinary ball powers on surviving labels, real negative child transfer and actual late cap recurrence. The proof itself needs no empirical evidence.
