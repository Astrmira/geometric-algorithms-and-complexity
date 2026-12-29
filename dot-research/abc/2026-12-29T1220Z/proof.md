# The first obstruction to prescribing cubic-envelope switch times occurs at twelve runs

**Theorem.** In the class of no-equal-neighbor order-three Davenport–Schinzel words satisfying the necessary common-tail condition (equal tails exclude all contracted alternating pairs ABAB), every word of at most eleven runs is realizable as a whole-axis cubic upper envelope at every prescribed strictly increasing schedule. No analogous statement holds for twelve runs. Specifically, the five-letter twelve-run word
\[
W=\mathrm{ABCDBDAEACED}
\]
cannot be realized at the eleven unit-spaced switch times \(t_i=i\), \(1\le i\le11\). The infeasibility persists on a nonempty open neighborhood of this schedule. This lowers the monograph's explicit thirteen-run timing obstruction by one and establishes the exact minimum run length of an admissible-word obstruction at a prescribed schedule, in arbitrary alphabet size. It does not, by itself, establish that this particular twelve-run word has any feasible schedule.

## 1. The universal lower threshold of eleven

Use the new complete four-letter universality theorem in c7-four-universal, including its direct common-tail quadratic construction and singleton insertion. The tail insertion extends to an arbitrary alphabet. Suppose the whole word has distinct tails and a tail letter X occurs at most twice. Remove X, contract identical consecutive neighbors, and put hidden switches inside erased runs if the neighbors differ. If the reduced word has equal tails H and contains one or more alternating pairs, insert a single tail run inside the eliminated tail region as follows. For an erased left tail, prepend the earliest-occurring label Z different from H in the reduced word; for an erased right tail, perform the reversed operation, appending the last-occurring non-H label. In the left-prepend case, every pair involving Z and another non-H label has old contracted projection starting with Z by the choice of earliest first occurrence, hence gains no alternation. The old Z,H projection starts and ends H, and as an order-three projection has at most three runs; prepending Z therefore leaves at most four. All remaining pairs are unchanged. The new reduced word has distinct tails. This repair handles arbitrarily many alternating pairs without having to choose one. The polynomial insertion formula from c7-four-universal (one or three boundary roots of a cubic with positive prescribed-side signs, plus a bounded-degree interpolant g and sufficiently large positive multiple of that cubic) is unchanged for an arbitrary number of old polynomials, as is bounded-singleton insertion.

For exactly five active letters and length at most eleven, either some letter appears once or some tail letter appears at most twice: otherwise each tail appears at least three times and all other three labels at least twice, requiring at least twelve runs. Remove one such letter, repair the tail when necessary, and use the four-letter universal theorem on the reduced admissible word (its length is immaterial). Reinsert the deleted letter at the prescribed times. If the original tails agree, the common-tail assumption means no ABAB, and the direct common-tail quadratic induction already gives every schedule for any alphabet size.

For six or more active letters and length at most eleven, a singleton exists since twice the alphabet size exceeds the length. Removing an internal singleton reduces length by at least one and preserves distinct tails. Removing a tail singleton reduces length by one and, if necessary, the repair just described adds at most one, so the resulting length is still at most eleven. In each case the alphabet shrinks by one. Induction reduces to the five- or four-letter results. All inserted switches are simple with only their incident winners tied, by the insertion arguments.

## 2. A small integer certificate at twelve runs

Each two-letter contracted projection of W has at most four runs. Directly in lexicographic pair order AB,AC,AD,AE,BC,BD,BE,CD,CE,DE, they are
\[
 ABA,\ ACAC,\ ADAD,\ AEAE,\ BCBC,\ BDBD,\ BE,\ CDCD,\ CECE,\ DED.
\]
The tails are A and D, so W satisfies the common-tail condition. Suppose p_A,...,p_E are degree-at-most-three real polynomials realizing W at t_i=i. Let \(L_i=p_{W_i}(i)-p_{W_{i+1}}(i)\), so every L_i is zero. Denote \(XY(t)=p_X(t)-p_Y(t)\), and let X_3 denote the cubic coefficient of p_X. The following six scalars must be nonnegative:
\[
G=(B_3-A_3,\ DC(4),\ BD(29/6),\ AC(13/2),\ AE(17/2),\ D_3-E_3).
\]
The first and last follow from A winning the negative infinite tail and D winning the positive infinite tail. At switch 4, D and B tie for the maximum, hence D>=C. The three other points are strict interior times in B's second run (4,5), A's middle run (6,7), and A's later run (8,9), respectively. Thus these gap inequalities are necessary even if isolated additional maximum ties are allowed.

Here is a coefficientwise exact rational linear identity:
\[
 (2925,140,7128,128,1080,1335)\cdot G
 =(10,-145,-320,-1663,5620,-35,-280,-1235,208,115,-10)\cdot L.
\]
All six weights on the left are strictly positive, so all six G must vanish. Independent exact row reduction after subtracting the common A polynomial gives rank 11 for the L rows, rank 16 for the stacked L and G rows. Hence every other polynomial equals A, incompatible with five distinct active labels and the specified twelve-run envelope. This rank argument avoids requiring strict gaps exactly at the rational sample points. The identity uses only rational evaluation rows; the attached small checker verifies it over the rationals separately for each polynomial coefficient and independently checks both ranks.

The obstruction persists on an open neighborhood of the unit schedule. Use the same six gap rows, replacing DC(4) by DC(t_4); the three fixed interior sample times stay strictly within their designated intervals in a sufficiently small neighborhood. The two leading-coefficient rows are unchanged. After eliminating the full-rank switch rows, their six projections have rank five, and the space of dependencies is one-dimensional, spanned by the strictly positive vector just displayed. Nonvanishing minors preserve the ranks and give a continuous normalized generator of the dependence line (e.g. signed five-by-five minors in a continuous choice of quotient coordinates). Its entries remain strictly positive on a sufficiently small neighborhood. Therefore all six gaps again vanish, the stacked full rank forces all polynomials identical, and the same word is impossible at every such schedule.

## 3. Finite independent controls and interpretation

The small exact checker independently enumerates canonical five-letter distinct-tail order-three words, obtaining 16823 in all, length histogram 1,9,56,258,871,2120,3652,4321,3373,1645,458,58,1 for lengths 5,...,17. It verifies that all words up to length eleven possess a removable singleton or a tail label occurring at most twice. At twelve runs, 4053 of 4321 are already covered by that deletion criterion, leaving 268 (of which 21 have an ordinary two-pocket deletion from the companion four-letter proof; this disjoint count is a supplemental control, not needed for the minimum theorem). The displayed obstruction is one of the remaining 247. The minimum-length conclusion itself rests on the deletion induction and the exact six-row identity, not on sampling schedules or on the enumeration.

This result concerns the minimum length of a word satisfying the known necessary combinatorial conditions but failing universality in the switch schedule. The twelve-run negative example could conceivably fail at every schedule. A proof that the same word is feasible on a different nonempty open set would distinguish the minimum length for genuine schedule-dependence from the minimum length for failure of universality; the present result does not assume such a proof.
