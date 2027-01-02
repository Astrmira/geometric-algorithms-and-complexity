# b=4, delta=2, N missing (3,1): complete ordinary low-row branch

Use the same signed sector assumptions as b4-two-deficit-upper-source-N-hole-complete-row.md: a=2,b=4,d<=1,K>=6, true convex bound<=K, strict GP/distinct projections; |S|=13, |R|=4, ordinary actual R heights 3,2,1,0, N=S minus R. Here its single missing **ordinary outgoing N type** is (3,1). No high/fullheight or low/N anchor status is assumed except when splitting those cases. Then overage is impossible.

## 1. Actual N witnesses

Label the nine occupied N types

    F=(3,3), J=(3,2), U=(3,0)=L3, Z=(2,2), Q2=(2,1),
    L2=(2,0), Q1=(1,1), L1=(1,0), L0=(0,0).

The chain F,J,U is cap (successive outgoing cup ranks 2), giving c(J)-1>=1 and c(U)-1>=2. U,L2,L1,L0 is an actual cap by their nested one-column types. J,U,L2 must be cup, otherwise the full U ladder extends left to an impossible four-edge N cap. Thus U->L2 is B and supports an incoming cup2 witness. Q2,L2,L1 and Q1,L1,L0 are cups by their first edges' prescribed cap rank one. Hence L2->L1 and L1->L0 are B with incoming cup2 witnesses. The full U ladder is a real Bcap.

The actual J,Z,Q2,L2 chain is cap (outgoing cup ranks 1,2,2), so I_P(L2) first height three and second>=1. The actual J,Z,Q1,L1 chain is cap (outgoing cup ranks 1, either 1 or 2,2), giving I_P(L1) first height three and second>=2 from the B ladder. The L0 incoming ideal equals (3,3), and L1's full incoming ideal is exactly (3,2) by injectivity against L0. Consequently h(L0)<=1 and h(L1)<=2.

Here the same actual maximal-prefix append gate of b4-two-deficit-upper-source-N-hole-complete-row.md §1 is available for h=1,2, using these I inequalities and actual B ladder. For completeness: L_h before R_h by caprank and Bheight; if L_(h-1) before R_h, its h-bound forces its edge to R_h universally appendable (if positive, support outgoing cup2; if negative already R). If L_(h-1) after R_h, R_h followed by the ladder to L0 is a Bcap of h edges. Incoming cup2 on L_h->R_h would force prescribed incoming cap length >=4-h by I(L_h).second>=3-h, and appending that B suffix would give a forbidden four-edge cap ending L0. Thus the edge is R. All actual maximal N caps ending the corresponding selected ladder label can append R_h.

In particular h2 has a laced prefix from J, since J to L1 and L2 are the actual three-edge caps above, and c(J)-1>=1. Any such low prefix extends to genuine Kcap when its high column is complete.

## 2. Two regimes of actual order

If Q2<U, then F,Z,Q2,U is a true three-edge N cap (outgoing cup ranks 1 or 2,2,2). Hence c(U)-1>=3. Its U ladder ending L0 appends R0 because the last L1->L0 edge has an actual incoming cup2 witness; L0 before R0 by c ranks and h(R0)=0. Thus height0 has a laced low prefix from U. If L0 precedes R1, this same U N cap appends R1 by the gate, and height1 is laced from U.

In contrast if U<Q2, then U,Q2,Q1,L1 is a true three-edge N cap (outgoing cup ranks 1,1,2). Together with the U ladder to L0, it supplies a laced height1 prefix from U in either order of L0 vs R1, using the same gate and c(U)-1>=2. Height2 still has the laced J prefix, with J<U.

## 3. Highest-column earlier/earliest source gates when no high fullheight

In this case no high precedes R3 by caprank/nonwide Bheight (a positive earlier high would prepend R3's height3 Bcap and be high fullheight, and a negative would append to yield an impossible low caprank). No other R precedes it. U precedes R3 because a reverse edge would contradict either ordinary caprank or the nonwide R3's actual height. Every true four-edge low cap ending R3 accordingly has its first three edges in N, starting F,J or U.

If a prefix starts U, its last N label has maximal incoming N cap length three, so is a one-column L_d, d<3, by complementary inclusion. For d=1 or 2, replace its N prefix by the true J prefix to that L_d of section 1. That edge L_d->R3 is universally R because I(L_d).second>=1 while I(R3).second<=1. If instead d=0, L1 is earlier than L0 and hence precedes R3 as well. Use the J cap to L1, whose edge into R3 is R by the same reasoning. Thus any complete height3 column has a laced source strictly before U.

If L0 follows R1, its full incoming ideal (3,3) forces I(R1).second<=2, and the successive R3,R2,R1 second heights strictly increase. Thus I(R3).second=0, making every incoming edge R. In the Q2<U regime the F-origin N cap to U from section 2 appends R3, supplying highest-column source F earlier than J.

In the U<Q2 regime, if L1 follows R2, I_P(L1)=(3,2) forces I(R2).second<=1, hence again I(R3).second=0. Any actual maximal low cap to R3 has last N label U or L2, since its last N label must be one-column and L0,L1 follow R2. If it is U, an actual three-edge N cap to U cannot start J (it would require two intermediate N labels between J and U; only Z could occur there because Q2,U order, nested Q1/L2/L1/L0 positions, and F before J). It therefore starts F. If it is L2, use the true F,Z,Q2,L2 cap (outgoing ranks either 1 or 2,2,2). In both cases append R3 by its zero incoming second height, giving an actual source F for the highest completed column.

## 4. No-high complete-column patterns

At least three of heights0,1,2,3 complete.

If Q2<U, heights0 and2 have laced sources respectively U and J. Whenever both complete their actual caps interweave in the requisite order. Otherwise:
* If height0 and3 complete, use its U source at height0 and the earlier source at height3 from section 3.
* The only at-least-three pattern still unaddressed is 1,2,3. If L0 before R1, pair U at height1 with J at height2. If L0 follows R1, section 3 gives source F at height3 and J at height2.

If U<Q2, heights1 and2 have laced sources U and J, so both cannot complete. If height1 and3 complete, pair U at height1 with the earlier source at height3. The only remaining pattern is 0,2,3. If L1 precedes R2, its real U,Q2,Q1,L1 N cap gives a laced prefix to height2 from U, with the earlier source to height3. If L1 follows R2, section 3 gives highest source F, earlier than the established height2 source J.

In every case the two actual laced sources precede all tops, and the endpoint order is decreasing height. The true mixed-lace conflict disproves the hypothesized cardinality.

## 5. High fullheight

The high W excludes complete height3. At least two among0,1,2 must be complete. If Q2<U, both0 and2 have laced U/J prefixes, so at least one of them completes. If U<Q2, both1 and2 have such prefixes. Each of these actual low prefixes avoids the high W, and the true fullheight anchor lower-cup theorem individually excludes completion of its column. Contradiction.

This concludes only the specified delta2 b4 ordinary full-row missing-(3,1) branch, for arbitrary slack. The frozen proof is fully analytic and does not appeal to stationary deletion of a convex budget or abstract order-type realization.