# Final low-W R4 delta2 missing-Q1 signature: direct actual closure

Keep the actual a=2,b=4,d<=1,K>=6 signed sector, strict GP/distinct projections and true convex maximum<=K. Suppose |S|=13, R has W=R4 plus three ordinary heights from0,1,2,3, and nine N labels with sole absent ordinary outgoing type Q1=(1,1). Then overage is impossible. This handles the last missing-type signature of the low-W R4 delta2 branch, with the separate missing-L2 replacement and missing-U addenda retained.

The standard overage count gives >=3 completed ordinary high columns, and if R3 matches then height3 is incomplete. Thus if R2 fails to match or complete, both R1 and R0 match and complete. If R2 matches and completes but R0 fails, R1 matches and completes.

## 1. Actual N ranks and a strong order constraint

All A_i=(3,i) (i=1,2,3), U=(3,0), Z=(2,2), Q2=(2,1), L2=(2,0),L1=(1,0),L0=(0,0) are occupied. The real A3,A2,A1,U source-row cap gives c(U)-1>=3 and c(A2)-1>=1.

The actual U,L2,L1,L0 one-column cap has length three. Q2,L2,L0 is a true cup because Q2->L2 prescribed caprank one; U,L2,L0 is a cap. They share their last edge, so I_P(L0)=(3,t0), t0>=2. Moreover A2,Z,Q2,L2 is an actual maximal N cap (outgoing ranks1,2,2). A1,U,L2 is a real cup (A1->U caprank one), so I_P(L2)=(3,t2), t2>=1. The edge U->L2 supports incoming cup2.

**L2 precedes every ordinary original R_h.** Otherwise take an ordinary R_h before L2. Its edge to L2 must be B, since C would append to its original c=5 cap and contradict L2's membership in N. It is L by nonwide R_h. W precedes it in the same R row, also with L edge. Thus W,R_h,L2,L1,L0 would be a genuine four-edge cap ending in N, forbidden. This argument does not depend on the individual B/C signs within L2,L1,L0.

We use the following rank rules throughout: if an earlier L_i's full incoming secondheight covers that of R_h, its edge is R. A reverse R_h->L_i cannot R by caprank, so supports incoming cup2; and the next turn after every such actual incoming cup2 edge is cap because no four-cup.

## 2. R2 matched and complete

If L0 precedes R2, I(L0).second>=2>=I(R2).second, so append R2 to U,L2,L1,L0. Source U incoming rank>=3 qualifies, and its extended complete column is contradicted by W.

Suppose R2 precedes L0. We already know L2 precedes R2. If L2->R2 is R, append it to the genuine A2,Z,Q2,L2 cap, source A2 rank>=1 qualifies at height2. If not R, its incoming cup2 rank cell forces I(R2).second>I(L2).second>=1. Since R2 secondheight<=2, it equals2. The reverse edge R2->L0 then forces I(L0).second=3.

If R0 matches and completes, the genuine chain

    U,L2,R2,L0,R0

has all three turns cap by actual incoming cup2 respectively on U->L2, non-R L2->R2, and reverse R2->L0. Its source U rank>=3 qualifies at height0; extend that true complete column. Otherwise height1 matches and completes. Its second incoming height must be3 because the same row follows R2 second2. Thus I_P(L0)=(3,3) is strictly contained in I_P(R1)=(4,3); L0 precedes R1 and its edge R. Append the U cap to L0 to give qualified height1.

This closes all R2-completed cases.

## 3. R2 not matched or completed

R1 and R0 both match and complete.

If L0 precedes R1 with R edge, the U ladder cap appends and qualifies at height1. If L0 precedes R1 with non-R edge, the actual U,L2,L0,R1,R0 chain is cap: U,L2,L0 cap by the nested one-column types, L2,L0,R1 cap by actual incoming cup2 on L2->L0 (Q2 witness), and L0,R1,R0 cap by incoming cup2 on the non-R edge. U rank3 qualifies at height0.

For the remaining R1 before L0, we know L2 before R1 by §1. If L2->R1 is non-R then use U,L2,R1,L0,R0, all joins cap by incoming cup2 on U->L2, L2->R1, and the reverse R1->L0. Source U qualifies at completed height0.

Otherwise L2->R1 is R. Then A2,Z,Q2,L2,R1 is a genuine four-edge low cap, source A2 rank>=1. There is a missing ordinary height j in the R row whose high column is complete:

* If R2 is absent, R3 is present, and high heights0,1,2 complete (height3 cannot complete). Thus j=2.
* If R2 is present but incomplete, R3 is absent; high heights0,1,3 complete, so j=3.

Let z_j be the first node (c=6) of this actual complete high column.

If R1 precedes z_j, their actual edge must be C: a positive edge from nonwide R1 would prepend z_j's height j>=2 Bcap, exceeding h(R1)=1. Append that true edge and the rest of its high C column to the displayed A2-maxcap into R1. This yields a genuine Kcap with source A2 incoming rank>=1, qualifying for either j=2 or3. It avoids W and contradicts the fullheight lowercup theorem.

Now suppose z_j precedes R1. Their edge must be B by ordinary caprank, hence L from nonwide z_j. The actual R1,L0,R0 is a two-edge cap (incoming cup2 on the reverse R1->L0). We need a one-edge prepend before z_j.

### j=2 (R3 present)

No high precedes R3 (an earlier high would contradict caprank if negative or become a second nonwide fullheight by positively prepending R3's height3 Bcap). Thus R3<z2<R1.

If R3->z2 is B, it is L, and R3,z2,R1,L0,R0 is a genuine four-edge cap by that L edge, the L edge z2->R1, and the actual incoming cup2 on R1->L0. Its source R3 incoming rank4 qualifies at completed R0. Extend R0's real C column. W precedes the source R3 with L edge, giving a K+1 cap immediately.

If R3->z2 is C, use the genuine A2,Z,Q2,L2 prefix to R3 instead. The exact full incoming secondheight of R3 is1 (W second0 precedes it; upper bound 4-h=1). L2 precedes R3 by §1 and I(L2).second>=1, making its edge R. Thus append R3, then the C edge R3->z2, then the remaining complete high height2 column. Source A2 incoming rank>=1 qualifies, contradicting W.

### j=3 (R2 present but incomplete)

If z3 precedes R2, its positive L edge into R2 can prepend the genuine chain R2,R1,L0,R0: R2->R1 is same-row L, and R1->L0 reverse c supports incoming cup2, so it is a true three-edge ordinary cap. Prepend z3 to get four low-ending cap edges to R0, and extend the complete height0 column. W precedes the actual high source z3, and its positive L edge prepends this Kcap to contradict the budget.

Suppose instead R2 precedes z3. Since their actual heights are2,3 and R2 is nonwide, its edge into z3 is C. Take any genuine maximal cap ending R2 (length four), append z3, then the remaining actual complete height3 column, obtaining a Kcap. Any source before or after W leads to the established anchor contradiction for height3: its source-rank threshold is zero. This also covers W as an internal cap point, since the same strict cup triangle contradicts an actual cap's subsequences. Thus its only possible source is W. But no high precedes R2 in this subcase: such a high must positively prepend R2's height2 Bcap (negative edge contradicts caprank), giving height at least3, and because W is unique nonwide fullheight its height must be exactly3. The first actual high height3 label is z3 (the column completes, equal-height order is increasing c), which follows R2. Nor is there another low R between W and R2 in this row. Hence the four-edge cap from W to R2 has first successor in N. The previously established genuine low-fullheight-source first-step obstruction (general-low-fullheight-anchor-max-height-column-exclusion.md §2) forbids a Kcap from W whose first successor is N. Contradiction.

All possible actual orders are closed, with no unproved transfer from ordinary chain budgets to true convexity. Together with the previous seven N missing-type proofs this completes the low-W R4 delta2 branch for arbitrary K. Full R and full ordinary R anchor cases were separately proved without enumeration; no no-anchor claim is made here.