# b4, delta2, full R with two N holes: ten configurations excluded by three retained ladder types

Assume the original actual signed sector a=2,b=4,d<=1,K>=6, strict GP/distinct projections and true convex maximum<=K. Suppose |S|=13, R={c=5} has all five actual Bheights 4,3,2,1,0, and N has eight labels. Thus W=R4 is the unique nonwide fullheight. A hypothesized overage requires all heights0,1,2 complete as true high columns, since height3 is excluded by the matched-highest fullheight lemma.

The extreme ordinary N outgoing types L0=(0,0), L1=(1,0) are always occupied (the last and penultimate N points). Suppose additionally that these three N types are occupied:

    U=L3=(3,0), L2=(2,0), Q1=(1,1).

There are then five possible positions for the two missing distinct ordinary N types, namely (3,1),(3,2),(3,3),(2,2),(2,1); all ten unordered pairs among these positions are excluded.

## 1. Full incoming endpoint at the last N label

The actual nested one-column chain U,L2,L1,L0 is a true ordinary three-edge cap irrespective of its slope signs, because every prescribed outgoing cup rank on these edges is 1. The true Q1->L1 edge has exact cap rank one, so Q1,L1,L0 is a true cup. Consequently the terminal edge L1->L0 supports an incoming cup of two edges, and also an incoming cap of three edges by the displayed chain. Since L0 is in N, its original incoming ideal is exactly I_P(L0)=(3,3).

By full R row saturation (b4-low-anchor-four-row-and-five-row-structural-extension.md §2), every N label precedes R1, whose full I(R1)=(4,3) contains every possible incoming N rank cell. The edge L0->R1 universally appends since no incoming cup2 rank cell at R1 is outside I_P(L0). Thus U,L2,L1,L0,R1 is an actual four-edge cap prefix.

If at least two of the three higher sources A_i=(3,i), i=1,2,3, are occupied, their ordered chain to U is a true two-edge ordinary cap, as every source-row edge has prescribed outgoing cup rank two. Hence c(U)-1>=2. The actual low prefix just built is qualified for height1: append its true complete C column and use the fullheight anchor W lowercup threshold c(U)-1>=4-1-1=2. The prefix avoids W because its only R label is R1. This contradicts the true convex bound.

This excludes all seven missing-pair signatures for which at most one of those three sources is missing.

## 2. The three other signatures: two higher sources missing

Here only one A_i is occupied besides U, and all nonsource types are occupied, in particular Z=(2,2) and Q2=(2,1). The remaining A_i precedes U, giving c(U)-1>=1.

If Q2 precedes U, then Z,Q2,U is a genuine two-edge ordinary cap. Indeed Z->Q2 has sole difference cell (2,2) and Q2->U sole (2,1); both outgoing cup ranks 2. Thus c(U)-1>=2 and the height1 prefix of section 1 again contradicts the anchor.

Otherwise U<Q2. The actual U,Q2,Q1,L1 chain is a three-edge ordinary cap (outgoing cup ranks 1,1,2 by the exact type differences). Also L2->L1 has an actual incoming cup2 witness Q2,L2,L1, since Q2->L2 exact prescribed caprank one. Together with the first two edges U,L2,L1 of the ordinary L ladder, this gives I_P(L1)'s first height three and its second at least two. It is exactly (3,2), since (3,3) is already occupied by L0.

The full I_P(R2)=(4,2) contains I_P(L1); by original incoming edge separation R2 cannot precede L1. Moreover L1->R2 universally appends, because there is no second-column rank cell in I_P(R2) not contained in I_P(L1). Append the just-built maximal N cap to get U,Q2,Q1,L1,R2, a genuine four-edge low cap. Its source U has actual incoming rank>=1, enough at height2. Append the complete height2 column. The fullheight anchor W, outside this prefix and before all high points, supplies the true lowercup contradiction.

This excludes the other three signatures with the specified three retained types.

## Scope

The assumption that U,L2,Q1 are occupied is an exact ordinary N outgoing condition, not a hybrid incoming-dual condition. No other two-hole signatures are asserted solved by this lemma. The proof only uses actual ordinary rank separation, one real terminal incoming cup2 witness, the full-R original incoming saturation, and the actual fullheight lowercup theorem. It does not require the entire one-column ladder to be B, any invariant N/full I array beyond the two specifically established terminals, or an induction on true convex cardinality.