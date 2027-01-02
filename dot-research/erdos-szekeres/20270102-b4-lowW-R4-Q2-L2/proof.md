# b4 delta2 low W in R4: N hole Q2 or L2 fully excluded

Keep the actual original signed sector a=2,b=4,d<=1,K>=6, strict GP/distinct projections and true convex maximum<=K. Suppose |S|=13, R={c=5} has W=R4 and three of the four ordinary actual heights0,1,2,3. N has nine labels. This note resolves the two exact ordinary N missing-type cases Q2=(2,1) or L2=(2,0), for arbitrary K.

As before an overage forces at least three of the four ordinary high columns complete. If R3 is present, height3 cannot complete by the maximal matched-height low anchor lemma; hence all lower heights0,1,2 complete. If R3 is absent, all three lower heights match R and at most one of them is incomplete. Each low 4-edge cap prefix with earlier N vertices and source original incoming rank at least 3-h qualifies at completed R_h to be extended and contradicted by W.

Use N names U=L3=(3,0), A_i=(3,i) (i=1,2,3), Z=(2,2), Q2=(2,1),L2=(2,0),Q1=(1,1),L1=(1,0),L0=(0,0). All higher sources A_i and U exist in either considered hole. Their actual source-row chain A3,A2,A1,U is an ordinary cap, so c(U)-1>=3, c(A1)-1>=2, c(A2)-1>=1.

## 1. Missing Q2

The one-column N ladder U,L2,L1,L0 is genuinely B: A1,U,L2 is cup because A1->U has actual outgoing cap rank one; Z,L2,L1 is cup because otherwise appending to the actual L2,L1,L0 cap would give a forbidden three-edge cap from Z of outgoing cap maximum two; and Q1,L1,L0 is cup by Q1->L1 caprank one. Thus each ladder edge has a genuine incoming two-edge cup witness. The ladder is an ordinary cap by one-column types.

The true A2,Z,Q1,L1 cap has outgoing cup ranks 1,1-or-2,2; hence I_P(L1) first height three and second>=2 by the actual B ladder. Also I_P(L0)=(3,3), by the actual maximal cap and final incoming cup2 on its last edge. Thus I_P(L1)=(3,2) exactly, by injectivity.

If R0 matches and completes, append R0 to the ladder (L0 before R0 by h=0/c ranks, final ladder edge supports incoming cup2 so the next turn is cap). Source U qualifies and contradicts W.

Suppose R3 exists and R0 lacks its match. Then the actual R row is W,R3,R2,R1. Their incoming second heights are exactly0,1,2,3 by strict increase and the upper bounds b-h. Therefore I_P(R2)=(4,2) contains I_P(L1)=(3,2). The target R2 follows L1 and its edge from L1 universally appends (no new second-column cell). Thus the displayed A2 cap to L1 extends to R2, source A2 having incoming rank>=1; completed height2 gives the anchor contradiction.

It remains if R3 is absent and R0 is incomplete. R2,R1 both complete, and their original incoming second heights satisfy 1<=k2<=2, 2<=k1<=3 (W second0, increasing row).

* If L1 precedes R2, L1->R2 universally appends since I(L1).second=2>=k2; use A2's cap to L1 and completed height2.
* If L1 follows R2, incoming separation forces k2=1. If L0 precedes R1, append R1 to the U ladder (I(L0).second=3>=k1) and source U qualifies at height1.
* Otherwise L0 follows R1, forcing k1=2. Then I(R1)=(4,2) contains I(L1)=(3,2), making L1 precede R1 and its edge appendable. If A1<Z, the genuine A1,Z,Q1,L1 cap (outgoing ranks 1,1-or-2,2) appends R1, source A1 rank>=2, qualified.

For the last position Z<A1, examine Q1 and L2. If Q1 precedes L2, the genuine A2,Z,Q1,L2 cap has outgoing ranks 1,1-or-2,2 (Q1->L2 loses only (2,1) in this actual order). If L2 precedes Q1 and the exact outgoing cup rank of A1->L2 is one, then A1,L2,Q1,L1 is a true cap, of ranks 1,1,2; append R1 as just proved. Otherwise L2 precedes Q1 and A1->L2 outgoing cup rank two. Since Z<A1, the actual A2,Z,A1,L2 cap has successive outgoing ranks1,2,2 (Z->A1 loses the second-column cell (2,2)). We have obtained in either yet-unresolved case a maximal N cap ending L2, with source A2. Its full incoming ideal has first height3, second>=1 from A1,U,L2 cup. Since L2 precedes L1 with full I=(3,2), strict separation forces its second<=1, hence exactly1. I(R2)=(4,1) contains I(L2), forcing L2 before R2 and its edge R. Append to get the qualified A2 prefix to completed height2. Thus every position choice is excluded.

## 2. Missing L2

As in the separate full-R two-hole proof, U must precede Q2: otherwise its actual outgoing cap maximum three could only use all three remaining later candidates Q1,L1,L0, but Q1,L1,L0 is a true cup. Now U,Q2,Q1,L0 is a genuine three-edge ordinary cap (outgoing ranks 1,1, then 1 or 2). The actual cup Q1,L1,L0 and actual cap U,L1,L0 share their last edge. Consequently

    I_P(L0)=(3,t), t=2 or 3.

If R2 matches and completes, I(R2).second<=2<=t and its firstheight4 contains I(L0), so L0 precedes R2 and that edge appends universally. The displayed U cap to L0 gives the qualified height2 prefix.

Otherwise R1 and R0 must both match and complete. Indeed if R3 exists, all0,1,2 complete and failure of matching R2 leaves the other two matches; if R3 absent, all0,1,2 match and incompleteness of height2 forces the others complete. If I(R1).second<=t, append R1 to the displayed U cap and qualify at height1. The remaining case is I(R1).second=3,t=2. Here L0 still precedes R1 by containment. If L0->R1 universally appends, use it. Otherwise it supports an incoming cup2 witness (necessarily rank cell (2,3)). The actual Q1,L1,L0 cup implies L1,L0,R1 cannot be cup, since this would be a four-cup. Thus U,L1,L0,R1 is a genuine three-edge cap. Append R0: the joining turn L0,R1,R0 must be cap due to the actual incoming cup2 on L0->R1. The genuine four-edge U,L1,L0,R1,R0 low cap avoids W and source U incoming rank>=3 qualifies precisely for completed height0. Contradiction by the anchor.

## Scope

These are direct analytic proofs for the stated low-W R4 and N holes Q2 or L2. The earlier four missing-type closures include (2,2),(3,1),(3,2),(3,3); the two other holes U=(3,0) and Q1=(1,1) remain separate in this branch. The actual incoming rank containments are measured in the full stock and outgoing ideals in the original N; the proof never assumes all ordinary cap suffixes from R are B. No external two-interweaved theorem or stationary deletion is used.