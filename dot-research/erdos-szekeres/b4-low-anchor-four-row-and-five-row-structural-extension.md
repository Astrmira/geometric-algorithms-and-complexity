# Low fullheight anchor: four-row count extension and full-R position constraints

These are additive consequences of the actual b=4 prefix packets, and a general row geometry lemma. They do not complete b=4's two-hole N frontier.

## 1. Four R labels at delta2 with a low fullheight W

Keep the original actual a=2,b=4,d<=1 stock, K>=6, true convex maximum<=K. Suppose |S|=13, |R|=4 and now the height-four nonwide anchor W lies in R. Besides W, the row has three distinct actual ordinary heights chosen from 0,1,2,3. N has nine labels. The general low-fullheight theorem general-low-fullheight-anchor-max-height-column-exclusion.md shows that if R3 exists, height3 cannot be a complete high column. There is no high fullheight, since W is the unique nonwide fullheight in the entire stock.

For any such N whose actual geometry supplies source-rank-qualified maximal low prefixes for two distinct heights in {0,1,2} whenever their low matches are present, the sharp count follows. By qualified we mean an actual 4-edge cap prefix ending R_h, with all earlier vertices in N and actual source incoming rank c(source)-1>=3-h. If its matched high column is complete, append the true C chain. This cap avoids W. The original fullheight lower-cup argument excludes this true cap for each such matched complete height.

An overage requires at least three complete columns among0,1,2,3. If R3 exists, its height3 is incomplete, hence all heights0,1,2 complete. At most one of these heights has no match in R. At least one of the two qualified heights therefore both matches and completes, contradiction. If R3 is absent, all0,1,2 match R, while at most one of them is incomplete. Again at least one of the two qualified heights matches and completes, contradiction.

The following previously proved actual N prefix packets provide such a two-height set in every x-order, **without requiring the other R heights or no high predecessor to establish their low N prefixes**:

* general-single-interior-N-hole-prefix-gates.md: missing (2,2), heights0 and1.
* b4-two-deficit-upper-source-N-hole-complete-row.md §§1–2: missing (3,2) or (3,3). In its F-prefix regime height0 plus height1 if Z<A, or height2 if A<Z. In the complementary regime heights1 and2.
* b4-two-deficit-source-height-one-N-hole-complete-row.md §§1–2: missing (3,1). In its Q2<U regime heights0 and2; otherwise heights1 and2.

Exactly those previous prefix sections use only N's actual ordinary ranks, the individual matched R_h actual height, and the general caprank/Bheight complement. Their successive ladder, maxcap append and actual source rank proofs remain valid with W in R. They do not use R3/no-high assumptions until their respective later sections; those later arguments are not reused here. Every constructed prefix avoids W by only using N and its final matched R_h.

This extends all four previous missing-N-type closures to **every** R4 delta2 height pattern, including the low W in R, for arbitrary K>=6.

## 2. Arbitrary b: exact incoming row saturation and positioning

Suppose the original low row R={c=b+1} occupies every actual height b,b-1,...,0. It necessarily consists of these b+1 actual labels in that order; W=R_b is the unique nonwide fullheight. For each R_h its original incoming ordinary ideal in [2]x[b] equals

    I_P(R_h)=(b,b-h).

Indeed the common first height b and exact incoming rank separation force their distinct second heights to strictly increase in x-order. These are b+1 integers between0 and b; hence occupy the whole range. This agrees with the I/Bheight complement bound, without asserting that every low N outgoing type equals its full complement.

Let n be any actual N label after R_h. Its incoming first height is <=b-1. Exact incoming pair rank separation forces the second height of I_P(n) to be >b-h, since its first-column cells all belong to I_P(R_h). In particular, the number of such N labels is bounded by the number of possible distinct ordinary incoming ideals with first<=b-1 and second>=b-h+1, which is

    0 for h=0,1,
    binom(h,2) for h>=2.

Indeed sum_{u=b-h+1}^{b-1}(b-u)=1+...+(h-1). This is an exact position bound in the physical x-order, not an assertion on projected or abstract rank slots.

Furthermore for h>0, an actual maximal b-edge low cap ending R_h cannot have its penultimate predecessor in R: any earlier R_j->R_h has exact last-edge cup rank two and last-edge cap rank <=b-h<b, because the first-column cells are all shared and the second heights differ only up to b-h. Thus if such a maximal prefix is taken in the actual low stock S, its penultimate label is in N and has actual full incoming cap length b-1. No claim is made that such a maximal prefix survives arbitrary high deletions; the simultaneous deficiency transport controls that loss separately.

## 3. b=4, delta2, R5 reduction

There are eight N labels here, with two absent ordinary N outgoing types. An overage forces exactly three complete ordinary high columns, and the fullheight low W and R3 exclude highest height3. Thus all heights0,1,2 must be complete and have their low matches. The preceding position lemma gives all N before R1, at most one N after R2 (necessarily of full I_P=(3,3)), and at most three N after R3 (full I_P among (2,2),(3,2),(3,3)). Any low maximal prefix to R1/R2 avoiding W must have its penultimate N label of full incoming cap length three.

If an actual maximal three-edge N cap ends at a label t before R2 with full incoming secondheight>=2 and its source has c(source)-1>=1, then append R2: its secondheight equals 2, so t->R2 is universally R by exact incoming rank separation. The resulting genuine Kcap to the completed height2 final top contradicts the fullheight anchor lower-cup threshold. Likewise any actual maximal three-edge N cap to a label t with full incoming secondheight>=3 and source c(source)-1>=2 yields the same contradiction via R1 (all N before R1, R1 secondheight3).

The remaining problem in this two-hole case is to force such a qualified N prefix or another true geometric contradiction. The position constraints by themselves do not prove that prefix exists. No count claim for R5 is made here.