# Missing-L2 order-sensitive replacement: b4 delta2 low W in R4

This replaces the withdrawn assertion of b4-lowW-R4-missing-Q2-or-L2-complete.md §2, together with its explicit rank-containment erratum. Q2 §1 is unchanged. The proof below covers every actual x-order for the missing L2 signature.

Keep the actual signed a=2,b=4,d<=1,K>=6 stock, true convex bound<=K, |S|=13, R={c=5} containing W=R4 and three ordinary heights chosen from0,1,2,3, N of size nine with only ordinary outgoing type L2=(2,0) absent. Every completion/anchor assertion below is under the hypothesized overage: at least three ordinary high columns complete, and if R3 matches its column is incomplete (highest matched height excluded). Thus if R2 fails to match or complete, both R1,R0 match and complete. If R2 matches and completes but R0 fails, R1 matches and completes.

## 1. Actual ranks and caps

All four source types A3,A2,A1,U=(3,0) are present, with true cap A3,A2,A1,U (source-row outgoing cup ranks2). In particular U has original incoming rank3. The true ordinary outgoing N cap maximum of U is three. Since L2 is absent, U must precede Q2=(2,1), else the only possible three later labels for such a cap are Q1,L1,L0, and Q1,L1,L0 is cup (Q1->L1 prescribed caprank one), impossible. Thus both

    U,Q2,Q1,L0    and    U,Q2,Q1,L1

are genuine three-edge caps by outgoing ranks1,1, last either1/2 or2 respectively.

The actual cup Q1,L1,L0 and the actual cap U,L1,L0 share the last edge. Also A1,U,L1 is a true cup because A1->U prescribed outgoing caprank one. Therefore I_P(L0) and I_P(L1) have firstheight3 and strictly increasing second heights t0>t1>=1, t0>=2. The prescribed U->L1 and L1->L0 edges have actual incoming cup2 witnesses. Finally I_P(U) has firstheight3 and second<=1, by the real incoming source-row cap and ordinary complementary inclusion with its outgoing cap3 in N (all outgoing witnesses end low). The original R_h secondheight k_h<=4-h and the row's actual k sequence strictly increases, starting W's 0.

Correct order and append rules: if t_i<=k_h then I(L_i) subset I(R_h), so L_i precedes R_h. If it precedes R_h and t_i>=k_h, the edge R universally appends. If R_h precedes L_i, rank separation forces t_i>k_h and that edge supports incoming cup2 (non-R, because a maximal cap ending R_h cannot append into N). On any actual path, the turn after an edge supporting incoming cup2 must be cap, else four-cup.

## 2. R2 matched and complete

If L0 precedes R2, t0>=2>=k2, so its edge appends and the displayed U cap to L0 qualifies (incoming rank3) at height2.

Suppose instead R2 before L0, forcing t0>k2.

If L1 precedes R2 and the L1->R2 edge is R, use U's maximal cap to L1 and append R2. If L1 before R2 but non-R, then k2>t1>=1 forces k2=2,t1=1,t0=3. If R0 matches and completes, take the actual low chain

    U,L1,R2,L0,R0.

The three turns are cap by incoming cup2 respectively on U->L1 (A1 witness), L1->R2 (non-R), and R2->L0 (reverse original caprank). Source U has rank3, qualifies at completed height0. If R0 does not match/complete, R1 must match and complete. Its k1>=3 and t0=3, so equality forces L0 before R1 with appendable edge. The displayed U cap to L0 qualifies at height1.

If R2 precedes L1 instead, then k2<t1<t0<=3 and k2>=1 force k2=1,t1=2,t0=3. R3 cannot match (W,R3,R2 would force k2>=2). Therefore R ordinarily matches precisely0,1,2 (as well as W).

If height1 is complete, then either L0 precedes R1, its edge R by t0=3>=k1, or R1 precedes L0 forcing k1<3 and hence k1=2. The latter gives L1 before R1 with its edge R by t1=2. Use the corresponding displayed maximal cap from U and append R1.

It remains in this subcase that height1 is incomplete. Since at least three ordinary columns complete, heights0,2,3 all complete. The actual I_P(U).second<=1=k2 and firstheight3 force U before R2. If U->R2 is non-R, the chain U,R2,L1,L0,R0 is a genuine low four-edge cap: three joins cap because of incoming cup2 on U->R2 (non-R), R2->L1 (reverse c), L1->L0 (Q1 witness). Source U rank3 qualifies at completed height0.

If U->R2 is instead R, take the original cap A3,A2,A1,U and append R2, obtaining a genuine maximal low cap from A3 to R2 avoiding W. Let z3 be the first true high node of the complete but unmatched height3 column, so c(z3)=6 and h(z3)=3. If R2 precedes z3, their edge is C: if B the nonwide R2 would prepend z3's height3 Bcap, exceeding its own height2. Thus append this actual edge and the rest of the height3 complete high C column. This is a true Kcap from A3, whose source qualifies at h=3 even with incoming rank zero. W gives the forbidden lower cup.

If z3 precedes R2, its edge into low R2 must be B by original caprank, hence L from nonwide z3. The chain R2,L1,L0,R0 is a true three-edge cap: the two joins are cap by incoming cup2 on R2->L1 (reverse c) and on L1->L0 (Q1 witness). Prepend z3 using its L edge, giving a genuine four-edge cap ending low R0. Its source z3 is high, with actual incoming rank>=5. Now append the completed height0 high C column. This is an actual Kcap avoiding W; indeed W before every high label positively universally prepends it, already a contradiction. Allowing this genuine high source in the low-ending cap is legitimate because the cap bound is on the final low label's **original** incoming rank, not on membership of earlier cap labels in S. No auxiliary point or high label is invented; the selected z3 is an actual required node of the completed unmatched column.

This closes every R2-completed case including the formerly difficult reverse positions.

## 3. R2 not matched or not complete

Then R1,R0 both match and complete. If L0 precedes R1 and the edge R, append the displayed U cap to L0, qualifying height1. If it precedes R1 but edge non-R, the actual chain U,L1,L0,R1,R0 is cap: U,L1,L0 cap by one-column nested types, L1,L0,R1 cap by incoming cup2 on L1->L0, L0,R1,R0 cap by incoming cup2 on the non-R edge. U rank3 qualifies height0.

If R1 precedes L0 then t0>k1>=2 (W and one ordinary R, either R3 or R2, precede R1), hence t0=3,k1=2. Since t1<=2, L1 precedes R1. If L1->R1 R, append the displayed U cap to L1. Otherwise take the genuine chain U,L1,R1,L0,R0, whose successive turns are cap by incoming cup2 on U->L1 (A1 witness), L1->R1 (non-R), and R1->L0 (reverse c). Source U rank3 qualifies completed height0.

All displayed Kcap extensions avoid W and are contradicted by the original true fullheight-anchor lowercup theorem (or actual W prepend). Thus all missing-L2 original orders are excluded for any K>=6 under the stated low W R4 delta2 assumptions. This restores the withdrawn conclusion by explicit new before/after branches, not by correcting only the prose. No inference of order from incomparable ideals is made, and no external lacing/interweaving theorem is used.