# Non-top one-column N hole: genuine maximum ordinary cap from the highest one-column source to the last N label

This is a new actual source-repair theorem eliminating the one-short source into the last N label left by the earlier one-column missing-type localization. It does not require any assumption about its actual Bheight or about an anchor. It restores an ordinary cap, not automatically a positive Bcap.

Let N be a genuine GP ordinary stock of cup edge maximum <=2 and cap edge maximum <=B, B>=2, with exactly one absent outgoing ideal H=(a,0), 0<=a<B, in the full triangular [2]x[B] type lattice. Let T_d=(d,0), Q_d=(d,1) denote actual outgoing types when present, and let L=T0 for a>0 or L=T1 for a=0 (the last existing one-column label). All positive types are present. The actual source T_B exists, and the exact one-hole localization gives it incoming edge rank B. In the original low N setup its original incoming rank also equals B.

**Theorem.** A real maximum ordinary B-edge N cap exists from T_B to L. Within the original signed low setting all its edges except possibly the final edge are positive.

## 1. Positive missing index a>=1

The actual T_(a+1) has outgoing maximal ordinary cap length a+1 and no outgoing two-edge cup in N. Choose a witnessed cap of that length, whose first successor is v. On the actual first edge T_(a+1)->v the outgoing prescribed cap rank is a+1 (maximality) and cup rank one (the one-column ideal). Its rank cell (1,a+1) must be absent from O_N(v), so the latter's firstheight is at most a. The remaining a edges of this very cap starting at v imply its firstheight is at least a. Hence O_N(v)=(a,j) with j>=1 because T_a is the absent type.

Therefore O_N(v) contains O_N(Q_a)=(a,1); if strict, the nested outgoing ideal order forces v before Q_a, and equality is the actual Q_a label. This proves T_(a+1)<Q_a in actual x-order. Their actual edge has the singleton outgoing ideal difference (1,a+1), hence prescribed outgoing cup rank one; it universally prepends within N.

Use the actual path

    T_B,T_(B-1),...,T_(a+1),Q_a,Q_(a-1),...,Q1,T0.

Every step within the initial T row has outgoing cup rank one. The crossing T_(a+1)->Q_a has rank one by the preceding actual argument. All Q-row edges Q_i->Q_(i-1) have singleton first-column differences, again outgoing cup rank one. The final actual Q1->T0 has nested outgoing types and hence the stated order; its rank may be one or two, but there is no following turn to check. Consequently each nonfinal edge universally prepends in N, and the entire stated sequence is an actual cap. Its length is

    (B-a-1)+1+(a-1)+1=B.

No occurrence of the absent T_a is used.

## 2. Missing lowest index a=0

The last surviving one-column T1 has its outgoing type contained in every other surviving type, so is the last actual label of N.

Choose a genuine two-edge ordinary cap from T2, which exists because its exact outgoing cap length is two. As in §1 its first edge's rank cell is (1,2), forcing the successor's firstheight <=1; its remaining actual second edge forces firstheight >=1. Thus its first successor is T1 or Q1. It cannot be T1 because T1 is last in N and would have no successor. Therefore it is the actual Q1 label. In particular T2<Q1<T1, with the first edge outgoing cup rank one.

Use the actual path

    T_B,T_(B-1),...,T2,Q1,T1.

All old T edges and T2->Q1 have outgoing cup rank one; the final Q1->T1 edge exists by nested outgoing types. Hence this is an actual ordinary cap of length B-2+1+1=B.

This also covers B=2 exactly, with no initial old T-row edges.

## 3. Original signed ranks and positivity

The one-column missing type means the earlier O_N->D_N transport changes only one-column labels. Every Q_i is dual-fixed: I_N(Q_i)=(B-1,B-i). By the independent original incoming pure-vertical transport theorem, each of these positive types has unchanged original incoming ideal, in particular c_P(Q_i)=B=b-1. Every existing T_d has c_P=b by localization. Thus old T-row edges are positive in the original, the crossover T_(a+1)->Q_a (or T2->Q1) reverses original incoming c and is positive, and each Q-row edge connects equal original c and is positive. Only the final Q1->L, increasing original c by one, can be negative.

All assertions of §1–2 are ordinary geometric and do not rely on this sign refinement. The actual ordinary maximum cap is valid even if its final edge is negative.

## 4. Consequence for zero-last-height anchor residuals

In either high-W or low-W-in-R one-positive-hole overage, take the residual from one-column-hole-positive-final-successor-complete-closure.md: a<B and h_P(L)=0. The preceding B-edge N cap starts at actual T_B of original rank B, different from W. Its last point L is higher in y than **every R or high label**, as in zero-final-height-barrier-and-two-high-gap-diag1.md §1.

A matched-complete R0 must follow L (its earlier reverse-rank positive edge into L would violate height zero). Thus L->R0 would be negative, which universally appends the newly repaired maximum cap and gives a real b-edge incoming low cap with source rank B, qualifying even at terminal height zero. Hence if R0 exists, height0's ordinary high column is necessarily incomplete.

This last conclusion is the missing premise for extending the two-high-gap argument of zero-final-height-barrier-and-two-high-gap-diag1.md §2 beyond the small diagonal: for high W and delta=b-2, d2=1, actual R0 present, the incomplete ordinary high columns must be exactly {0,B}, because the highest strictly later gap is independent and the total high vacancy budget is two. First high row heights 1,...,B are all present, so that earlier vacancy-cover proof excludes the overage unchanged. The source of the new cap always lies in N, not W.

At b=5, delta=3, high W, d2=1, the exactly one missing ordinary R height case with R0 absent is separately excluded by the sole-zero-missing laced argument of that same note §3. With R0 present the two-high-gap argument just given covers every non-top one-column hole. The earlier top one-column theorem, positive final successor theorem, all positive interior and top-source cases, and the small diagonal theorem then cover every d2=1 outgoing hole type. This aggregation remains scoped to high W with the stated b,delta,d2 (or the more general delta=b-2,R0-present subfamily), not the whole b=5 original sector.