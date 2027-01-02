# Complete the low-W R4 missing-U branch: explicit later-order gates

This supplies the deliberately retained later-order cases of b4-lowW-R4-missing-U-complete.md. Keep all its hypotheses and N nomenclature. In particular U=(3,0) is the only missing N type, the actual A1,Q2,Q1,L0 and A1,Q2,Q1,L1 are maximal three-edge N caps from a source of incoming rank at least two, and A2,Z,Q2,L2 is a maximal N cap with source rank>=1. Each of L2,L1,L0 therefore has full incoming firstheight3. Q2,L2,L1 cup and Q1,L1,L0 cup are actual. Write t_i=I_P(L_i).second. Then

    0<=t2<t1<t0<=3, t0>=2, t1>=1,

by original incoming type separation and the displayed cap/cup witnesses. Each original R_h has first incoming height4 and second k_h<=4-h, strictly increasing in its actual x-order. For any R_h with k_h<=t_i, the edge L_i->R_h if in this actual order is R by absence of a new second cell. If t_i<=k_h, incoming rank containment forces L_i before R_h. These are different implications; equality gives both. A reverse edge R_h->L_i, if it exists, is necessarily non-R because its starting caprank5 exceeds its ending caprank4, hence supports real incoming cup2.

We repeatedly use the following simple cap concatenation: if the preceding edge of a genuine path supports incoming cup2, every next turn is cap (else four-cup). The real Q2,L2,L1 and Q1,L1,L0 witnesses supply this on L2->L1 and L1->L0. Also if a tested L_i->R_h is non-R it supplies its own incoming cup2, so the next turn is cap.

## 1. R2 matched and complete, but R2 before L0

Otherwise the before-order argument of the original note suffices. Exact separation gives t0>k2, and k2>=1 (W precedes R2).

If L1 precedes R2 and its edge is R, append it to the true A1 maxcap to L1. Its source rank>=2 qualifies at height2. Suppose instead L1 precedes R2 and the edge is non-R. This requires k2>t1>=1, so k2=2,t1=1,t0=3.

If R0 matches and completes, use the actual low chain

    L2,L1,R2,L0,R0.

The first joining turn is cap by Q2,L2,L1 incoming cup2; the next by non-R L1->R2 incoming cup2; the final by reverse R2->L0 incoming cup2. Its true source L2 has original incoming rank3, qualifies at completed height0, avoids W. If R0 does not match/complete, R1 must match and complete (overage counting and if R3 matches, height3 is excluded). Then k1>=3, t0=3, so L0 before R1 and its edge R by equality. The actual A1 maxcap to L0 appends R1, source rank>=2 qualifies at height1.

The remaining order is R2 before L1, requiring k2<t1. Thus k2=1,t1=2,t0=3. R3 cannot occur in R, because W then R3 then R2 would force k2>=2. So R ordinary heights0,1,2 all match, and at least one of R1,R0 completes.

If R1 completes, then if L0 before R1 append its A1 cap (t0=3>=k1). Otherwise k1<t0=3 and k1>k2=1, so k1=2; L1 before R1 by equality and edge R. Append its A1 cap, qualifying height1.

If R0 completes instead, then L2 precedes R2 because t2<t1=2 makes t2<=1=k2. If L2->R2 is R, append the genuine A2 cap to L2, source incoming rank>=1 qualifies at height2. If it is non-R, use the real chain L2,R2,L1,L0,R0. Its three joining turns are cap by incoming cup2 respectively on L2->R2 (non-R), R2->L1 (reverse c), and L1->L0 (Q1 witness). Source L2 rank3 qualifies at completed height0. In all these constructions W is omitted.

## 2. R2 does not match or complete, and R1 before L0

As in the original note, R1 and R0 then both match and complete. (If height3 matches it is incomplete and all heights0,1,2 complete, so absence of R2's match leaves both others; if R3 is absent all three lower match and at most one incomplete.) If L0 precedes R1 the original direct proof covers it.

For the present reverse order t0>k1, and k1>=2 since W and one other R label precede R1 (R3 if matched, otherwise R2). Thus t0=3,k1=2. Also t1<=2, so L1 precedes R1 by containment direction.

If L1->R1 is R, append the A1 cap to L1, source rank>=2 qualifying completed height1. Otherwise use the actual chain L2,L1,R1,L0,R0. Its turns are cap respectively by incoming cup2 on L2->L1 (Q2 witness), on L1->R1 (non-R), and on R1->L0 (reverse c). The source L2 again has incoming rank3 and qualifies for completed height0.

All chosen prefixes omit W and extend by the corresponding actual complete high C column; the established fullheight lowercup argument contradicts the original true convex bound. This completes all missing-U low-W R4 single-hole orders, using no external interweaving theorem. It does not address the separate missing-L2 position caveat or any other hole.