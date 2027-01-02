# b=4, delta=2, one interior N vacancy: full ordinary low-row overage exclusion

This resolves a further exact actual cardinality branch for arbitrary K>=6. Keep a=2, b=4, negative-only cup<=1, and true convex maximum <=K, with strict general position and distinct projections. Write c for actual incoming ordinary cap cardinality and h for actual Bcap height. Assume low deficiency delta=15-|S|=2 with S={c<=5}, R={c=5}, |R|=4 and its true heights exactly 3,2,1,0. Thus |N|=9 for N=S minus R; assume its sole absent ordinary outgoing type in [2]x[3] is the interior (2,2). Assume no high height-four anchor, so all high heights are 0,1,2,3. A low fullheight nonwide anchor, if any, may be in N; it is not excluded by assumption.

Then the overage |P|>15+4(K-6) is impossible.

## 1. Genuine prefix foundations

Use general-single-interior-N-hole-prefix-gates.md with B=3. The nine actual N outgoing types are

    A3=(3,3), A2=(3,2), A1=(3,1), A0=L3=(3,0),
    Q2=(2,1), L2=(2,0), Q1=(1,1), L1=(1,0), L0=(0,0).

The true A3,A2,A1,A0 chain is an ordinary cap, as each successive edge has outgoing cup rank 2. The L3,L2,L1,L0 chain is a true Bcap, each last edge supporting an incoming two-edge cup in N by the Q witnesses. In particular c(L0)=4, its full ordinary incoming ideal is exactly (3,3), and full Bheight h(L0)<=1. Similarly c(L1)=4, its incoming second height >=2. A1 has an actual 3-edge ordinary cap to L1 via Q2,Q1, and another to L0 via Q2,Q1. All stated source and target orders follow from exact nested type inclusion, without a claim about incomparable types.

No high label precedes R3. If one did, its edge to R3 cannot be negative by caprank, since every C edge universally appends. If positive, the nonwide high label prepends R3's actual height-3 Bcap and has height four, contrary to the no-high-fullheight assumption. Also no other R precedes R3 because the same low row's actual heights decrease in x-order. Thus every true maximal cap to R3 has four earlier N vertices.

For every complete matched high column, append its actual same-height C chain to any low 4-edge prefix ending R_h to obtain a genuine Kcap. Overage requires at least three of the four height columns complete. The paired mixed-lacing contradiction has its usual actual threshold c(source)-1+h>=3; for R3 any source qualifies.

## 2. A Kcap to the highest complete column can use a source strictly before A0

Assume height3 is complete. L3=A0 precedes R3: otherwise the nonwide R3 would positively prepend its actual N Bcap height three, exceeding its own height (a C edge in this reverse order contradicts c ranks). A genuine 4-edge cap prefix ending R3 starts at one of A3,A2,A1,A0, because its first three edges form a true 3-edge N cap. If it starts at A3,A2 or A1, retain it. So suppose it starts at A0.

Let T be its penultimate label, the last N label of this prefix. Its actual N incoming cap length is three edges. Ordinary complementary inclusion in the smaller rectangle forces O_N(T) to be one-column. Since T follows A0=L3, it is one of L0,L1,L2.

If T=L0 or L1, we have the genuine alternative 3-edge N prefix from A1 to T given in section 1. Its edge T->R3 universally appends: I_P(T)'s second height is at least 2, while I_P(R3)'s second height is at most 1 from its actual h=3 and ordinary-incoming/B-outgoing complement. An incoming cup2 with the prescribed last edge would need a rank cell in the second column of I(R3) outside I(T), impossible. Thus append the actual alternative N prefix.

If T=L2, the original three-edge N prefix from A0 must have two intermediate labels preceding L2 and following A0. The only possibilities are Q2 and Q1; A3,A2,A1 precede A0 by nesting, while L1,L0 follow L2. Necessarily its order is A0,Q2,Q1,L2. Replace A0 by A1. This is a true cap A1,Q2,Q1,L2, since the three successive exact outgoing cup ranks are 1,1,2: the respective type differences are the first-column cell (1,3), first-column (1,2), and second-column (2,1). The final difference uses the just-established actual order Q1<L2. The turn into R3 stays cap because the last N edge Q1->L2 and its predecessor are exactly unchanged from the original prefix.

Hence some actual maximal prefix to R3 starts strictly before A0. Extend it along height3's complete high column.

## 3. A stronger earliest-source gate if L0 follows R1

Suppose R1<L0 in true x-order. The full incoming ordinary ideal of L0 is (3,3) by section 1, whereas each R_h has first incoming height 4. Exact incoming rank separation for the real edge R1->L0 therefore forces the second height of I_P(R1) to be <=2: otherwise the former ideal would contain every possible rank cell for this edge. The actual row R3,R2,R1,R0 has strictly increasing second incoming heights by the same equal-first-height ideal separation.

These second incoming heights are nonnegative integers. Consequently I_P(R3) has second height zero; indeed the first three are exactly 0,1,2. In particular **every** edge into R3 is universally R, because no actual two-edge incoming cup can end there.

We already know A0=L3 precedes R3. The real cap A3,A2,A1,A0 therefore appends R3, giving a maximal low prefix from A3. If height3 is complete, this gives a genuine Kcap from the earliest N source A3 to its final top. This argument uses the true full-stock incoming ideals, not equality of the deficient N incoming and original incoming arrays.

## 4. Exhaust all at-least-three completed height patterns

The h0,h1 low prefixes from section 2 of general-single-interior-N-hole-prefix-gates.md have sources respectively A0,A1 and are mixed-laced if their columns complete. Thus if both heights0 and1 complete, the paired cap contradiction holds.

Otherwise, at least three complete among0,1,2,3 implies that height3 is complete, and at least one of heights0 or1 is complete.

If height0 is complete, its true mixed-laced cap source A0 is later than the source to height3's final top constructed in section 2. The paired conflict applies, since both sources precede every top and the height3 endpoint precedes the height0 endpoint.

If height1 is complete and height0 is not, consider L0 versus R1. If L0 precedes R1, the maximal B ladder A0,L2,L1,L0 appends R1: the h(L0)<=1 argument of the general prefix gate proves every maximal cap to L0 appends R1. Its actual source A0 has incoming cap length at least three. Hence its extended Kcap is mixed-laced, and the earlier source from section 2 closes the pair with height3.

If L0 instead follows R1, section 3 gives the height3 complete column an actual source A3. The general gate gives height1 the original mixed-laced source A1 (via a maximal N cap to L1). Since A3<A1 and both precede the earliest top, the two true caps again strictly interweave with distinct endpoints, a contradiction by mixed lacing.

Thus every possible overage complete-height pattern in this exact branch is excluded. All paths and rank separations are real geometry; no reduction of a cap/rotated budget is assumed to reduce a true convex cardinality bound.

## Scope

This covers the b=4, arbitrary K>=6, delta=2, |R|=4, R true heights {0,1,2,3}, and sole N outgoing hole (2,2), without a high fullheight. Together with general-single-interior-N-hole-prefix-gates.md §3, it covers also the case of a high fullheight for these same low height/type data, via the separate anchor exclusion proof. R containing the low fullheight, other N holes, other delta2 low sizes, or delta3 remain separate. This is a pure mathematical proof requiring no numeric controls.