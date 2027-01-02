# b4 delta2 low W in R4, N missing U=(3,0): full direct closure

Keep the actual signed a=2,b=4,d<=1,K>=6 sector with true convex maximum<=K. Suppose |S|=13, R={c=5} has the low fullheight W=R4 and three of ordinary heights0,1,2,3, with N=S minus R of size nine. Its unique missing ordinary N outgoing type is U=(3,0). Overfill would require at least three completed ordinary high columns; if R3 exists, height3 is excluded from completion by the actual low anchor theorem. Every matched qualified low prefix to a completed h extends by its real C column and is contradicted by W, provided its earlier vertices are N and/or other R labels avoiding W and its actual source rank is >=3-h.

All A_i=(3,i) for i=1,2,3 exist, along with Z=(2,2), Q2=(2,1), L2=(2,0), Q1=(1,1),L1=(1,0),L0=(0,0). The actual A3,A2,A1 row source cap has length two, so c(A1)-1>=2. The genuine N cap

    A1,Q2,Q1,L0

has three edges (outgoing ranks 1,1, then 1 or 2). Thus I_P(L0) firstheight=3. Its actual cup Q1,L1,L0 and cap L2,L1,L0 share the last edge (Q1->L1 prescribed cap rank one; the L ladder edges prescribed cup rank one). Hence I_P(L0)=(3,t) with t>=2.

In addition the actual A2,Z,Q2,L2 is a true three-edge N cap (outgoing ranks 1,2,2). Thus c_P(L2)-1=3. This source can furnish the following late-row bypass.

If R2 matches and its high column completes, I_P(R2)=(4,k) with k<=2 by ordinary-incoming/B-outgoing complementary inclusion. It is contained in the reverse sense I_P(L0) subset I_P(R2) if t=2,k=2, while if t>k they are incomparable in first/second columns. We need actual order before appending:
* If R2 follows L0, its edge from L0 is R since I(R2).second<=I(L0).second. Append the displayed A1 cap to L0. Source A1 rank>=2 qualifies at height2.
* If R2 precedes L0, original incoming rank separation forces I_P(L0).second>I(R2).second. It does not alone prohibit this order; we handle it in the additional rank gate below.

If R2 does not match or complete, then ordinary heights0 and1 must both match and complete (same complete-column count as in b4-lowW-R4-missing-Q2-or-L2-complete.md). If L0 precedes R1 and its edge to R1 is universally R, append the A1 cap to L0; source rank>=2 qualifies at height1. If L0 precedes R1 but the edge is not R, its actual incoming cup rank is two. Then the actual cup Q1,L1,L0 forces L1,L0,R1 cap, and the incoming cup2 of L0->R1 forces L0,R1,R0 cap. Consequently the actual low chain

    L2,L1,L0,R1,R0

is a genuine four-edge cap avoiding W, with source L2 incoming rank three, exactly enough at completed height0. This bypass does not use U.

The remaining order cases are:
- matched completed R2 preceding L0 (with strict incoming secondheight gap);
- if R2 not matched/completed, R1 preceding L0.

They cannot be excluded merely by rank containment in the wrong direction: when I_P(L0).second is larger than the target's secondheight, the two ideals are incomparable, so separation does not force L0 earlier. This note therefore only claims the actual **before-order** cases above. A complete proof of this missing-U branch requires handling these later-order possibilities, or building a qualified prefix via earlier N label L1/L2. The stated low caps and bypass are unconditional genuine witnesses in the listed orders; no full closure of the branch is claimed here.