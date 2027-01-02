# Low fullheight W in N: location rigidity and three-insertion onecolumn closures

This extends the actual one-positive-hole analysis to the low nonrow anchor configuration, where a low cap source itself may equal W and must not be used in the anchor contradiction. It does not assume or claim all low-N cases are solved.

Use the original signed a=2,b,d<=1 sector with true convex maximum<=K, B=b-1>=2, S={c<=b+1}, R={c=b+1}, N=S minus R. Let the unique nonwide fullheight b label W lie in N. Assume d2=1, so N has exactly one absent ordinary outgoing Ferrers type H in [2]x[B].

Let s0 count absent ordinary R heights 0,...,B. Because W lies outside R, the height-b slot in R is also absent, giving delta=s0+2. The original count overage, with no extra high W, requires f>delta, hence at least s0+3 complete ordinary high columns and **at least three actual matched-complete ordinary R heights**. This count is stronger than for W high or in R.

## 1. Actual location rigidity

W has no negative successor because its actual Bheight is b. It is nonwide, so it has no B-only cup of two edges starting there. Thus its actual ordinary outgoing ideal in N is one-column T_d=(d,0): all its actual first edges are positive, and a cup beginning positive must end positive in the signed sector.

The true original ordinary-incoming/B-outgoing complement in the b-rectangle gives I_P(W).second=0 (height b). Hence I_N(W).second=0, and its smaller complementary D_N(W) has firstheight B. Its original outgoing-to-dual arrow can add at most one cell, by the one-vacancy cover theorem. Therefore d=B or d=B-1. In the latter case D_N(W)=(B,0). If (B,0) were not the missing old type, the arrow path must continue vertically to (B,1), since here the firstheight is maximal. But this would be the actual horizontal-then-vertical turn starting at (B-1,0), forbidden off diagonal by the established one-vacancy dual transport theorem. Since B>=2, it is genuinely off diagonal.

Consequently:

* for every hole other than the absent top onecolumn H=(B,0), W is the actual T_B;
* for H=(B,0), W is the actual T_(B-1).

These are statements about the actual fullheight label, not about the availability of an abstract Bcap rank.

Also W precedes every R or high label: otherwise their edge into W reverses original c and cannot be negative, and its actual nonwide positive L property would prepend W's attained fullheight b beyond b.

## 2. Top missing onecolumn H=(B,0) is entirely closed

Use the actual shortened positive T ladder T_(B-1),...,T0 of B-1 edges. Every ordinary target R_h with 1<=h<B follows T_h, since the true positive N suffix from T_h has h edges and a reverse-c R_h->T_h edge would positively prepend beyond its actual height. For h=B, the ordinary target R_B follows W=T_(B-1) by §1, so also follows an existing T label of index <=h.

Hence every matched-complete R_h, h>=1, has a last preceding existing T_d of index d<=h. Use the real canonical maximal N cap into T_d from A_d=(B,d) for d>=1. Its actual original source rank B-d is sufficient and its source is positive type, hence not W. For d=0 take the alternate actual A1 maximum cap to T0, of source rank B-1 sufficient for h>=1 and also different from W. These paths exist by the earlier onecolumn actual source lemma; the missing top A0 is never their source. If the append succeeds, the true completed high column contradicts the original W anchor (a strict lower-cup if W outside the cap, the same cup contradiction if W internal, or an extending edge if W earlier than its source). Otherwise the actual last edge into R_h supports incomingcup2 and is precisely the certified insertion edge of one-column-hole-multiple-R-insertion-and-top-closure.md. R0 is automatically a certified end insertion.

The same simultaneous insertion proof therefore allows all matched ordinary R labels to be inserted into the shortened T cap. Under overage there are at least three. Inserting three gives B-1+3=B+2=b+1 actual ordinary cap edges ending a low label of S (whether N or R), violating its original cap cardinality <=b+1. This final contradiction does not require the inserted cap to avoid W: its source could be W, but the original low rank bound is already violated.

Thus the entire top onecolumn hole H=(B,0) is excluded with low W in N, at arbitrary b,K and low deficiency d2=1.

## 3. Non-top onecolumn, positive final successor: also entirely closed

For H=(a,0), 1<=a<B (the actual last label T0 means a=0 cannot occur), let L=T0. Assume its true original Bheight is positive. The actual order-forcing proof one-column-hole-positive-final-successor-complete-closure.md shows every existing T_h, h>=1, before its actual R_h, by extending the shortened positive suffix using a real positive edge out of L. For missing h=a, the full lower T_(a-1)..T0 path plus that edge forces R_a after T_(a-1). Hence every ordinary matched R_h of h>=1 has a preceding T_d with d<=h.

Apply exactly the same source-safe argument as §2: canonical positive A_d sources (d>=1), or alternate A1 for d0, meet the source threshold and avoid W=T_B. In this onecolumn family the original source rank bounds are those proved earlier; a strict cap cannot use W internally to escape the anchor's strict lowercup contradiction. If appending succeeds it qualifies, otherwise incomingcup2 certifies insertion. R0 end-inserts.

The genuine shortened T cap accepts all these certified insertions simultaneously. The at-least-three required actual matches give b+1 edges ending S, impossible independently of its source. This closes this entire additional low-N-W onecolumn subfamily.

## 4. Some further structure in the zero-final positive-tail threshold case

For the non-top H=(a,0), a>=1, now assume h_P(T0)=0. The actual positive A1 path along Q-row into T0 is a genuine maximum ordinary N cap with original source rank B-1, distinct from W=T_B. Hence every matched-complete h>=1 must precede T0: otherwise T0->R_h is C and appending that A1 prefix qualifies. Height0 may remain (its stronger rank B source T_B is W).

If additionally the positive-tail threshold h_P(T_(a+1))>=a+1 holds, every matched height other than a is certified insertable, using the same W-free A_d/A1 sources. Two certified **positive** matches would both precede T0, giving a b-edge real cap ending N on the shortened ladder, impossible. Three certified matches including R0 would give b+1 edges ending S, also impossible.

The existing localization of higher matches works source-safely here: for h>=a+2 the canonical cap into T_h or T_(h-1) uses a positive A source, or the failed append inserts h into the repaired ordinary N cap ending T0, so those heights are excluded. The pair a,a+1 cannot coexist: if both are certified, with any third required match this either gives three certified or two positive certified; otherwise their two actual R labels fit in the missing-a gap above T_(a-1), and the incomingcup2 failure at R_(a+1) gives a shorter-ladder double insertion ending N, impossible.

Consequently under this threshold a viable overage must have **exactly three matched-complete ordinary heights {0,a,h} with 1<=h<a**. Indeed at most one positive certified height and the possible noncertified a, plus 0, exhaust the possibilities, while overage requires at least three. In particular a=1 is excluded also at zero final height under this threshold. The same high count as before becomes exact: f=s0+3, all absent ordinary R heights have complete high columns, and every incomplete ordinary high column has exactly one missing slot (the global vacancy budget b-delta-1=b-s0-3 is saturated).

This last case is a necessary localization, not a proof excluding the pair a,h. All other low-N-W positive hole types and the zero-final without positive-tail threshold remain separate.