# b=4 delta2, no anchor, ordinary R4 and one N hole: all filtered tail discrepancies excluded

This closes the ordinary/B-tail transfer for the remaining b4 no-anchor single-N-hole frontier, by the independent matching theorem and pseudo-anchor, and then gives a scoped final cardinality proof using the published two-interweaved-lace theorem. It is not a new independent proof of Baek's theorem.

Use a=2,b=4,d<=1,K>=6, true convex maximum<=K, strict GP/distinct x/y. Suppose no nonwide fullheight exists, |S|=13, R={c=5} has all four heights3,2,1,0, N has nine labels (one ordinary outgoing N ideal missing in [2]x[3]). Overfill requires at least three completed ordinary high columns.

If an original high label of height3 exists anywhere, or x=R3 has a C successor, use no-anchor-filtered-tail-source-sign-gate.md. It already excludes filtered tail discrepancies. Thus consider only the residual x nonwide with no C successor and no high of height3 anywhere. Exactly heights0,1,2 are complete. Filter the low S by deleting original R3 (its column incomplete), obtaining T=N union {R2,R1,R0}, of size12.

## 1. Any filtered tail defect would make x a pseudo-anchor, forcing two late defects

If some R_h retained in T has actual ordinary outgoing cap length t>h, restoring every higher ordinary R label as a true prependable L row chain creates an actual 4-edge low cap starting x and ending at a strictly later retained R. As proved in the sign gate, extending this cap's terminal along its completed high C column gives an actual Kcap source x. Since x nonwide and has no C successor, it then satisfies nonwide-maxcap-source-pseudo-anchor-lemma.md: any true Kcap avoiding x to a later high endpoint with original mixed lacing would yield K+1 convex positions.

Apply the independently proved distinct-terminal lacing theorem to T, whose actual ordinary bounds are cup<=2 and cap<=4 and whose size is binom(5,2)+2. It gives two distinct actual terminal labels in retained R, each with a true laced four-edge cap. If either had actual T outgoing cap length <=its full Bheight h, its laced low prefix would extend along that matched complete column, yielding a mixed-laced Kcap avoiding x (which is deleted from T). The pseudo-anchor contradiction follows. Thus both endpoints would have ordinary outgoing tail length >h.

R0 cannot have such a defect: restoring all earlier ordinary R points to any longer-than-zero outgoing cap would yield a four-edge low cap with a later retained R endpoint, whereas R0 is the last retained R label. Consequently the two distinct defective endpoints must be R2 and R1.

In particular R1 has a true ordinary 2-edge cap R1,n,R0 in T. To see its structure, restore the two earlier ordinary R labels R3,R2 to any outgoing cap longer than its actual height1; the total is >=4, and no cap ending in low S has >4 edges. Thus its length is exactly two and its endpoint must be R0 (the only later retained R). Its middle n is in N (no other retained R between them). The first edge R1->n is B, because an original C successor would universally append the maximal incoming cap ending R1 of cardinality5 to yield c(n)>=6, impossible. The second edge n->R0 is C: otherwise this actual ordinary cap is a two-edge Bcap from R1 of height1, impossible.

The positive edge R1->n cannot be R (same caprank append contradiction), so supports incoming cup2. As I_P(R1) firstheight=4 but I_P(n) firstheight<=3, exact incoming rank separation gives I_P(n).second>I_P(R1).second. Along the actual R3,R2,R1 row second heights strictly increase, so I_P(R1).second>=2. Since n in N permits second<=3, this forces

    I_P(R3).second=0, I_P(R2).second=1, I_P(R1).second=2,
    I_P(n)=(3,3).

The last equality uses first>=second and first<=3. Moreover n is the LAST N point in actual x-order, since any later N label would have its whole incoming ideal contained in I_P(n) and contradict exact incoming rank separation. Thus n is the mandatory ordinary N outgoing type L0=(0,0). This is an actual physical row saturation effect caused by the hypothesized defect, not a dual-grid assumption.

## 2. Every one-hole N stock supplies the needed qualified prefix against this residual

Write U=L3=(3,0), A_i=(3,i) for i=1,2,3, Z=(2,2), Q2=(2,1), L2=(2,0), Q1=(1,1), L1=(1,0), L0=(0,0). N occupies nine of these ten ordinary outgoing types, and L0,L1 always exist. We exhibit an actual low four-edge cap avoiding x, qualified either at R0 or R2. The target's complete high column and pseudo-anchor x then contradict the true convex bound.

### Case A: U,L2 and all three higher sources occupied

This includes the missing Z, Q2 or Q1 possibilities. The actual source chain A3,A2,A1,U is a cap, so c(U)-1>=3. Its nested one-column chain U,L2,L1,L0 is cap of three edges. Since n=L0 and n->R0 is actually C from section 1, append R0 universally. The actual source U qualifies for height0, and extension is a true mixed-laced Kcap avoiding x.

### Case B: one higher source missing, or U missing

Q2,Q1,L2,L1 and Z exist. If A1 exists, use its true 3-edge cap A1,Q2,Q1,L1 (outgoing cup ranks 1,1,2). Its original incoming source length is at least one, since some higher source precedes it. If A1 is missing, A2 exists with A3 preceding, and use A2,Z,Q1,L1 (outgoing cup ranks 1, either 1 or 2,2). Again the actual source incoming length is at least one.

The actual last edge L2->L1 has incoming cup2 witness Q2,L2,L1, because Q2->L2 prescribed caprank one. Thus I_P(L1) firstheight=3 by the displayed maxcap and secondheight>=1 by this witness. Section 1 has I_P(R2)=(4,1). If R2 preceded L1 the original incoming rank separation could not hold when secondheight=1, and if secondheight>=2 we instead use that followed-order possibility: in this defect scenario L1 precedes L0=n after R1, and secondheight could theoretically exceed1. We must exclude the latter-order case separately as follows.

If L1 follows R2, the edge R2->L1 cannot R and its prescribed incoming cup2 cap rank is at least 2. Because R2 is nonwide and L1->L0 is an actual B edge (Q1,L1,L0 cup), R2,L1,L0 is a Bcap of two edges. If the maximum incoming cap into R2 on some previous edge had incoming cup2, appending this suffix would overshoot the N caprank, but this observation alone does not force L1 before R2. Therefore we treat this subcase using the real position of n and the full I(L0) below.

Since I_P(L0)=(3,3) and I_P(L1) firstheight3, its second is <=2 (distinct). If L1 follows R2, exact incoming rank separation on R2->L1 forces its second to be 2. In the original stock the real R2->L1 incoming cup2 witness then has prescribed incoming cap rank exactly 2, and appending L1->L0 by L yields actual cap3 ending L0, consistent. But L1 is also after R2 and before n=L0 after R1; the actual cap R2,L1,L0,R0 is a three-edge cap (last C from n->R0), since R2->L1 and L1->L0 are B, R2 nonwide, original R2->L1 L; and C universally appends. Prepend x=R3 by the same-R L to R2 to form a four-edge cap already known to be avoidable only with x. This does not itself contradict pseudo-anchor. We therefore do NOT claim this branch closed by the previous simple argument alone.

If L1 precedes R2, however, since I(R2).second=1 and I(L1).second>=1 the real edge is R, so append the displayed maximal N cap and complete height2. Its source rank>=1 qualifies (h=2). This gives the pseudo-anchor contradiction.

### Case C: L2 missing

All higher sources, U,Q1,Q2 exist. U must precede Q2, otherwise its only possible three successors for a prescribed maximal cap are Q1,L1,L0, and Q1,L1,L0 is cup. Thus U,Q2,Q1,L0 is a true three-edge N cap (outgoing ranks 1,1, and 1 or 2). Its original source rank>=3 via the full higher source chain. Since L0=n, append the true C edge n->R0, yielding a qualified height0 prefix.

## 3. Exact proved scope, and the remaining position subcase

Cases A and C are fully resolved under the filtered defect hypothesis. In Case B if L1 precedes R2, the same conclusion follows. When L1 follows R2, the previously proposed immediate rank-containment argument is NOT valid: the direction of incoming rank separation only forces secondheight2, not impossibility. This latter x-order subcase is retained as open in this note. Thus the filtered tail discrepancy is excluded in the stated A,C and B-before cases, but NOT in all nine-type one-hole stocks as a whole.

Whenever the discrepancy has been excluded, applying Baek's external two-interweaved-laced-cap theorem to T size12, reflecting cup/cap convention and using n=6, gives two actual interweaved laced caps with transfer valid to real mixed-laced complete-high-column caps. The resulting original contradiction proves those scoped no-anchor cardinality branches. No claim is made for the B-after subcase or that the final two-laced input has been independently proved.