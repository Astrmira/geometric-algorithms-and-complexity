# b=4, delta=2, missing N type (3,2) or (3,3): full ordinary row branch

This is an actual cardinality exclusion for arbitrary K>=6 in the signed a=2,b=4,d<=1 sector, with true convex maximum <=K and strict distinct x/y projections. Assume the low row R={c=5} has four actual heights 3,2,1,0, the total low stock S={c<=5} has |S|=13, and N=S minus R has nine labels. Its sole missing ordinary outgoing type in [2]x[3] is (3,2) or (3,3). Neither case can have an overage |P|>15+4(K-6), with or without a high fullheight anchor. A low nonwide fullheight anchor may be in N.

Use the established high-column count and actual C-chain extension. There are at least three complete columns if no high height-four anchor; if a high anchor exists, height3 is not complete and overage requires at least two complete among 0,1,2.

## 1. True N types and maximal-prefix append gates

Write F for the retained type among (3,2),(3,3). The other eight labels are

    A=(3,1), U=(3,0)=L3, Z=(2,2), Q2=(2,1),
    L2=(2,0), Q1=(1,1), L1=(1,0), L0=(0,0).

These denote outgoing types of the actual N restriction only. F is before A and Z by inclusion, A before U, Z before Q2 and L2, Q2 before Q1 and L2. All ordered nested comparisons and exact pair ranks below use the real type-difference rule. The chain F,A,U is cap (both successive outgoing cup ranks 2), so c_P(A)-1>=1 and c_P(U)-1>=2.

All L_d and Q_d exist, with Q3=A. As proved in general-one-column-source-exchange-and-incoming-saturation.md, the actual L3,L2,L1,L0 chain is a Bcap with incoming two-edge cup witnesses on its successive edges. The actual A,Q2,Q1,L1 and A,Q2,Q1,L0 chains are 3-edge ordinary caps (first two outgoing cup ranks 1, last rank 2 or 1/2 respectively). Therefore

    I_P(L0)=(3,3), I_P(L1)=(3,2).

The former follows from full incoming cap and cup witnesses on the B ladder. The latter has first height three and second at least two by the displayed cap to L1 and ladder last-edge witnesses; an increase of second to three would collide with the full I_P(L0), impossible. Hence h(L0)<=1 and h(L1)<=2.

For the chosen maximal N prefix U,L2,L1,L0, appending R0 is a cap: L0 precedes R0 by caprank and h(R0)=0, and the chosen final L ladder edge has an actual incoming cup2 witness. This is sufficient for this specific prefix; no universal R property is asserted for arbitrary prefixes. In what follows the R0 prefix always uses U,L2,L1,L0.

For h=1 or 2, the following gate applies whenever the needed maximal N prefixes exist. L_h precedes R_h by the actual B ladder height>=h and nonwide R_h. If L_(h-1) precedes R_h, every maximal N cap to L_(h-1) appends R_h: a C edge universally appends; with a B edge a cap turn into R_h's actual h-edge Bcap would exceed h(L_(h-1))<=h, so the edge supports an outgoing cup2 and universally appends by no four-cup. If L_(h-1) instead follows R_h, then R_h,L_(h-1),...,L0 is a true Bcap of h edges. Suppose a B-edge N cap to L_h exists (here B=3). Its I_P(L_h) secondheight is >=3-h, by the B ladder and incoming cup witnesses. If L_h->R_h supported an incoming cup2, exact rank separation and I(R_h).second<=4-h would give incoming cap4-h on that very last edge. Append the actual h-edge B suffix to L0; the join cannot cup because of incoming cup2, obtaining a forbidden four-edge ordinary cap ending L0 in N. Hence the edge is R and every maximal cap to L_h appends. This is a universal append statement, not merely the survival of a chosen prefix.

## 2. Two actual source-order regimes

Call the first regime the F-prefix regime if either Z<A or Q2<U in true x-order.

If Z<A, the chain F,Z,A,U is an actual 3-edge cap: the final two outgoing cup ranks are 2 (Z minus A, then A minus U), while F->Z has rank 1 or 2. It also gives c(A)-1>=2.

If Q2<U, the chain F,Z,Q2,U is an actual 3-edge cap: the two final outgoing cup ranks are 2, and F->Z is 1 or 2. (For Q2->U the difference is the second-column cell (2,1).)

Thus in either F-prefix case we have an actual cap of three edges from F to U, so c(U)-1>=3. The R0 prefix from U gives a mixed-laced Kcap for complete height0. If L0 precedes R1, the same source U and its one-column ladder to L0 give the mixed-laced height1 prefix by section 1.

We will also use the following two unconditional alternatives in either regime.

* If Z<A, the height1 prefix can use source A and is laced: A has incoming length>=2, and the two maximal N caps to L0 or L1 displayed in section 1 provide it in either order.
* If A<Z, the height2 prefix can use source A and is laced. If L1 precedes R2 use the displayed cap from A to L1. Otherwise A,Z,Q2,L2 is a real 3-edge cap: exact outgoing cup ranks 1,2,2 (A->Z loses only cell (1,3); Z->Q2 only (2,2); Q2->L2 only (2,1)). The gate of section 1 applies to L2. The incoming length of A is at least one.

In the complementary regime neither Z<A nor Q2<U holds, so A<Z and U<Q2. The chain U,Q2,Q1,L1 is a true 3-edge N cap, by outgoing ranks 1,1,2. For height1, if L0 before R1 use the U ladder to L0; otherwise use this cap to L1. Both give laced source U by c(U)-1>=2. Height2 always gives the laced source A by the preceding bullet. Their source order is A<U.

## 3. No high fullheight: highest completed column bypass and earliest source

No high precedes R3, because a C incoming edge from a high contradicts caprank and a B edge from a nonwide high would prepend R3's height3 Bcap and become high fullheight. No other R precedes R3. Thus every maximal cap to R3 has four earlier N labels, starting F,A or U. Also U precedes R3 since in the reverse order the edge must be B and the nonwide R3 would prepend U's three-edge Bcap.

If a maximal low prefix to R3 starts U, its N penultimate label has maximal incoming N cap length three, so by ordinary complementary inclusion it is some one-column L_d with d<3. The first-column source exchange (general-one-column-source-exchange-and-incoming-saturation.md §1) replaces U by A; for d>0 it preserves the final prescribed N edge and hence the turn into R3. For d=0 use the alternate A,Q2,Q1,L0 path; L0->R3 is R since I(L0).second=3 while I(R3).second<=1. Consequently every complete height3 column admits a laced prefix source F or A, strictly before U.

If L0 follows R1, compare their full incoming types: R1 first height4, L0=(3,3), hence I(R1).second<=2. Along R3,R2,R1 these heights strictly increase, forcing I(R3).second=0. Then in the F-prefix regime the actual F cap to U appends R3, giving a genuine height3 source F, earlier than A.

In the complementary regime, suppose L1 follows R2. Then I(L1)=(3,2) forces I(R2).second<=1, and again I(R3).second=0. If U already admits an F-originating N three-edge cap, that cap appends R3. Otherwise take any actual 4-edge cap to R3. Its last N label is one-column and has actual N incoming cap length three. Since R3 precedes R2 and L1 follows R2, this last N label is U or L2 (L0 later still). If U, its attained N maximal prefix must start F or A; but this may be the source A. We can obtain an earlier F prefix to U in this subcase by the separate elementary construction below.

**Additional F-to-U case:** in the complementary regime U<Q2 and A<Z. If a true three-edge N cap ends at U, its possible first label is F or A (the only full firstheight types other than U). A-origin prefix would require two intermediate N labels between A and U; the only candidate is Z, since Q2,Q1,L2,L1,L0 all follow U (Q2 by regime, Q1 follows Q2, L2 by nesting). This is impossible. Thus the actual witnessed prefix starts F, as required.

If the last N label is L2, use instead the true F,Z,Q2,L2 cap (outgoing ranks 1 or 2,2,2). Since every incoming edge to R3 is R, this appends. In every such subcase the highest complete column has actual source F.

## 4. Exhaust the no-high overage

At least three height columns complete. If height3 is absent, all 0,1,2 complete. In the complementary regime use the laced pair A to height2 and U to height1. In the F-prefix regime use U to height0, and either A to height1 if Z<A, or A to height2 if A<Z. Each pair is strictly interweaved because endpoint order is by decreasing height, sources precede every top, and A<U.

If height3 and height0 complete, the F-prefix regime is excluded by height0 source U and the earlier height3 prefix of section 3. In the complementary regime if height1 complete, pair height3's earlier source with U to height1. Otherwise height2 must complete. If L1 precedes R2, the actual U,Q2,Q1,L1 cap yields laced height2 source U (its incoming length>=2 suffices), and pair with the earlier height3 source. If L1 follows R2, the earliest-source gate of section 3 gives height3 source F and height2 source A, a laced pair.

If height3 complete but height0 absent, heights1,2 must both complete. In the complementary regime the A/U pair closes. In the F-prefix regime, if L0 precedes R1 use U to height1 and the earlier height3 source. Otherwise section 3 gives height3 source F; use A to height1 if Z<A, or A to height2 if A<Z. The relevant latter witness is laced by section 2. Each pair violates the original mixed-lacing theorem.

## 5. High fullheight anchor

A high W excludes a complete height3 column, so at least two among heights0,1,2 must be complete. Each qualifying laced low prefix in sections 1–2 avoids W, and the fullheight anchor lower-cup theorem individually excludes its completed column. In the complementary regime both heights1 and2 qualify, so at least one of the two completed columns is excluded. In the F-prefix regime height0 qualifies. If it is not complete, then both1,2 complete, and either Z<A gives a qualifying height1 source A, or A<Z gives a qualifying height2 source A. Again contradiction.

## Scope

Only the stated full R ordinary heights and N boundary holes (3,2),(3,3) are handled, in addition to the earlier interior-hole theorem. All cap prefix and mixed-lace witnesses use actual strict geometry. No arbitrary larger-b closure, no other N missing type, no R row containing low height4, and no stationary-deletion inference about true convex size is asserted.