# Exact low-cost conversion on a real no-four-cap subclass (extreme-slope clones)

The general no-four-cap row-potential theorem proves the weighted inequality whenever every cost is at least two. The following exact geometric operation extends it to a further genuine mixed-cost class:
* All t_i>=1, and every cost-one point has actual outgoing cap rank at most one.
* More generally, the cost-one points can be divided into low-clone points preceding all high-clone points in x order. Every high-clone point has outgoing cap rank at most one; every low-clone point has incoming cap rank at most one and satisfies E_j>=U_ij+1 for all later j, and F_p>=C_pi+1 for all earlier p. These last rank-slack conditions hold automatically for a cost-one point i with E_i>=2 and F_i>=2 by the original pair inequalities.
* In the first all-high case one may also allow a single zero-cost point if it is the actual final point; it is treated by two successive clone rounds.

These are sufficient conditions only, not a solution for arbitrary mixed low costs. The extra slack for low clones is essential to the individual-rank argument; endpoint pair conditions alone do not supply it in general.

## 1. The clone transformation
Replace each selected vertex i by two infinitesimally close copies i0<i1. For a low clone the internal edge slope is below every cross edge slope; for a high clone it is above every cross edge slope. Choose perturbations sufficiently small that every orientation of triples from three distinct original vertices is unchanged. All within-copy triples involve only two original groups and have strict unequal internal versus cross slopes, so the new stock is actual GP.

Assign first-copy labels (E_i,F_i+1), second-copy labels (E_i+1,F_i). Both new costs equal t_i+1. Every nonselected point retains its labels. The ambient D is unchanged and the total weight is exactly unchanged, because the two new weights sum to the original.

For distinct original vertices i<j, let delta_source=1 if the source is the first copy of a split point, otherwise zero, and delta_target=1 if the target is the second copy, otherwise zero. An increasing cup crossing different original groups can use an internal low edge only in its first group, or an internal high edge only in its last group. Likewise a cap can use an internal high edge only in its first group or an internal low edge only in its last group. Removing such internal edges gives an original cup or cap, since all triples on distinct original groups preserve orientation. More precisely:
[
U'\le U+1[\text{source low, first copy}]+1[\text{target high, second copy}],
]
[
C'\le C+1[\text{source high, first copy}]+1[\text{target low, second copy}].
]
Thus H'-1<=H-1+delta_source+delta_target. The new F source and E target increase by exactly those two endpoint allowances, proving every cross pair inequality. Inside one split group U=C=1 and its new labels trivially satisfy the pair inequality.

For individual incoming cups, an internal high edge in the final target is paid by its E increase when present. A possible extra low edge in the initial source requires original E_j>=U_ij+1 for that low source i, which is precisely the stated slack. Analogously, an internal high edge at the initial source of a cap is paid by its F increase; an internal low edge in the final target requires original F_p>=C_pi+1. With no low clones these extra slack requirements vanish. For a cost-one low clone, E_i>=2 implies S_i=E_i-1>=1, hence E_j>=S_i+H_ij-1>=U_ij+1; F_i>=2 gives the other slack similarly.

Every new cap across groups can gain an internal edge only from a high source or low target. The common cut prohibits gaining both, because all low clones precede all high clones. If it gains a high-source edge, the corresponding original cap starting at that point has at most one edge by eligibility. If it gains a low-target edge, the corresponding original cap ending there has at most one by eligibility. Thus all new caps still have at most two edges (an internal cluster alone has only two points). No-four-cap is preserved.

This verifies all actual individual and full pair legality, not only a restricted pair relaxation. It also handles arbitrary fixed nonnegative costs at clone sites satisfying the geometric and slack conditions.

## 2. Consequences for mixed costs
Clone every cost-one point with the specified orientations. The resulting stock has identical mass and D, all costs>=2, and actual maximum cap rank two. The earlier row-potential theorem therefore proves mass<=D+1 for the original stock.

If one also has a zero-cost point that is the actual last point, first clone just that point in the high orientation, which is allowed since its outgoing cap rank is zero. The two new costs are one; the two outgoing cap ranks are at most one, because they are now the last two adjacent points. Every previously existing cost-one point retains outgoing cap rank at most one: a cross cap cannot gain the high local target edge. Then clone all cost-one points in a second all-high round as above. This proves the asserted terminal-zero extension. It does not generalize to an arbitrary leading or interior zero by this argument.

## 3. Integer realization and controls
For original integer coordinates, let C be the maximum absolute coordinate, M=4C+100 and Q=100(C+M+1)^3. Scale every original coordinate by Q^2. A clone's first copy stays at its center; its second adds (Q,+MQ) in the high case or (Q,-MQ) in the low case. Relative to the original coordinates this is an offset (1/Q,+/-M/Q). Cross slopes differ negligibly from their original values, whose absolute magnitudes are bounded by 2C for distinct integer x. Thus every high/low internal slope lies strictly on the required side. A determinant on three distinct original integer points has absolute value at least one; its perturbation error is less than one under this Q (each offset magnitude is at most (M+1)/Q, and bilinear determinant errors are bounded by a constant times C(M+1)/Q plus its square). Hence orientation signs persist. All remaining triples are strict by internal versus cross slope separation. General real finite GP inputs admit the same construction by sufficiently small real offsets.

The native exact replay checks 1,902 all-high legal mixed tables, 1,585 legal common-cut mixed tables including 780 with actual low clones and checked rank slack, and 2,014 terminal-zero two-round tables. In total 7,515 clone operations with 13,503 selected vertices preserve original mass, D, cap bound, and all new individual and pair inequalities (228,463 nonzero determinant checks and 122,574 legal pair checks). These are controls independent of the symbolic proof.
