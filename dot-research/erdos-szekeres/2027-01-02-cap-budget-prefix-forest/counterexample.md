# Actual no-four-cap counterexample to the cap-budget prefix forest conjecture

The previously proposed universal forest conjecture is **false**. The recursive separated-stock forest representation, its converse, and the associated weighted theorems remain valid on their stated geometric class. The counterexample below satisfies the original weighted inequality with equality; it also does not refute the conjectured sharp minimum-cost envelope.

Use the following nine actual integer points in x order:
[
(-3,18),\ (-1,11),\ (0,5),\ (3,5),\ (6,0),\ (9,11),\ (12,10),\ (15,10),\ (18,13).
]
Their costs are t=(0,2,2,2,2,2,2,2,2). Exact slope-order DP verifies all 84 nonzero triple determinants, actual outgoing cap ranks at most two, and a legal table at D=2 (computed from the coordinatewise minimum E recurrence; the exact labels and ranks are in the replay). The total mass is exactly 1+8/4=3=D+1.

The alleged forest for B=2,D=2 has two budget-one roots and one budget-two root. At depth zero its single cost-zero word consumes a root, and the optimal choice is a budget-one root (consuming the budget-two root is even worse). There remain a budget-one and a budget-two root, with at most S_1(2)+S_2(2)=3+4=7 distinct depth-two words. But the histogram needs eight depth-two words. Thus no prefix forest exists; equivalently no recursively slope-separated stock with the same cap bound and D can realize this exact cost multiset, by the inverse equivalence.

This obstruction is stronger than the prior purely abstract failed histograms: it is a small exact legal actual geometry, at weighted equality. It was found by inserting a point into a seven-point uniform-r=2,D=1 sharp stock preceded by a zero-cost point, enumerating exact rational cells of the arrangement of pair lines and vertical x boundaries, then simplifying the integer coordinates. The displayed small coordinates alone constitute the certificate; the search is not needed for verification.

Conclusion: the universal geometric-normal-form conjecture preserving cost multiset, D and cap bound is false, as is the stronger cap-budget prefix-forest conjecture. Neither the original weighted conjecture nor the sharp minimum-cost envelope is refuted. The separated recursive family results, general vector cardinality bounds, and rank-only Kraft lemma stand unchanged.
