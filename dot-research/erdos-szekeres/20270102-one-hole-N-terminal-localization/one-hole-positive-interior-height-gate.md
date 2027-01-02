# One missing positive interior outgoing type: improved actual Bheight bound and a diagonal gate

This refines one-positive-hole-N-terminal-localization-theorem.md. It provides arbitrary-b genuine append witnesses for many low R heights, and an exact alternative controlled by one actual prescribed edge. It does not close every one-hole configuration.

Use its notation: B=b-1, N has all ordinary outgoing types (i,j), 0<=j<=i<=B, except H=(a,k), and T_d=(d,0), A_d=(B,d). Here assume k>=2, so all the ordinary T_d and Q_d=(d,1) for d>=1 exist. Every edge T_i->T_j for i>j is actually positive by the witnessed Q_i,T_i,T_j cup. The entire descending one-column sequence is thus a real positive Bcap.

## 1. All good one-column labels satisfy full height <=d+1

For every d!=a, the earlier localization lemma gives b-vertex maximal incoming ordinary N cap, firstheight B also in the original full incoming ideal, and D_N(T_d)=(e_d,0), where e_d=d for d>a and e_d∈{d,d+1} for d<a. Hence h_P(T_d)<=d+2, with <=d+1 for e_d=d. We improve the uniform <=d+2 to

    h_P(T_d) <= d+1.

If not, a violating good index d necessarily has d<a and h_P(T_d)=d+2. Since the full one-column ladder is an actual positive cap and every T_i has ordinary outgoing cup maximum one in N, its successive positive edges may not start a two-edge Bcup in N. To prepend the full-stock Bcap at T_d using an edge T_(d+1)->T_d, however, one needs the **full-stock** universally prepending property, not just that in N.

This last point is verified as follows. For a good T_i with i>a, the bound <=i+1 is already known, while for other good T_i we must check whether it can be wide in the original stock. A positive edge whose prescribed cap cannot prepend the true high Bcap may support a full-stock Bcup2 even if not in N. Consequently the following propagation is valid under the explicit additional sufficient condition that each emitting label T_(d+1),...,T_a on the required upward ladder segment is *nonwide in the original stock*. Under that condition all their positive edges universally prepend the original full-stock Bcap. Hence h_P(T_a)>=a-d+h_P(T_d)>=a+2.

But by the one-hole ordinary transport in N, every strict monotone enlargement O_N(T_a)⊆D_N(T_a) must terminate at the old missing H=(a,k); starting firstheight a cannot increase above a along this chain. Thus D_N(T_a).first=a, regardless of whether T_a has its full maximal incoming rank. Equivalently I_N(T_a).second=B-a. The original incoming/positive-outgoing complementary inclusion gives h_P(T_a)<=b-I_P(T_a).second<=b-(B-a)=a+1, contradiction.

Therefore the uniform improved Bheight bound for all good d is rigorously established **if the original T labels up through the exceptional index are nonwide**. Without that extra condition, the earlier d+2 bound remains and this propagation alone must not be asserted; an outgoing cup absent in N may exist in the full stock. This conditionality is essential.

## 2. Actual source prefixes for lower-height matches under the improved bound

Continue under the just-stated nonwide-ladder hypothesis (or whenever the needed individual h_P(T_(h-1))<=h is independently known).

Let p=R_h, h>=1 and h<b, with complete high height column. If d=h-1!=a and T_d precedes p, the localization theorem gives a genuine maximal B-edge ordinary N cap ending T_d, with source incoming rank in N >=B-d-1=B-h. If T_d->p is negative, append it. If positive, were its turn into the true h-edge Bcap of p cap, T_d would have actual positive cap height at least h+1, contradicting h_P(T_d)<=h. Thus that edge supports an actual outgoing two-edge Bcup. Every preceding turn into it must be cap, lest there be a four-cup. In particular the genuine N cap ending T_d appends to p. The resulting b-edge low cap has source rank >=B-h and qualifies for the high W fullheight-anchor test after the complete actual column is appended.

If h>=a+2, the conclusion in fact needs no additional original-ladder nonwide assumption. The good indices h and h-1 both lie strictly above a, giving the improved fixed-scale bound h_P(T_(h-1))<=h directly from §2 of the localization theorem. Also the full true B ladder implies T_h precedes p: its Bcap suffix in N has h edges and nonwide p could not positively prepend it while having own height h, and a reverse-c negative p->T_h is impossible.

If T_(h-1) precedes p use the preceding paragraph. Otherwise its position after p yields an actual B-edge path from p through T_(h-1),...,T_0 of length h, by nonwide p and the true B ladder. Use the genuine canonical B-edge cap to T_h from A_h. Since H firstheight a<h, it misses neither its path nor its preceding source row, and gives source rank >=B-h. If the append into p failed by a cup turn, that edge supports incoming cup rank two. Because I_P(T_h).second>=B-h (e_h fixed equals h), exact incoming rank separation against I_P(p) requires its prescribed incoming cap rank at least B-h+1. Append the actual h-edge Btail from p to the genuine cap ending p with that last edge; the join must cap by its incomingcup2 witness. This yields a forbidden cap length >=B+1=b ending the original N point T0 of caprank at most b vertices. Therefore the append succeeds, and p qualifies.

The result for h>=a+2 is unconditional here, as is the first append case whenever the individual T_(h-1) positive height bound is known. It closes those actual matching heights under high W without relying on the external lacing theorem. Lower shifted heights and the exceptional vicinity still need further control.

## 3. Exact one-diagonal gate for an interior missing positive cell

Assume additionally a<B. Let

    X=(a+1,k), Y=(a,k-1).

Both true N outgoing types exist. Their nested difference consists of the first-column cell (1,a+1) and the second-column cell (2,k). Their actual edge X->Y has prescribed outgoing rank either (cup2,cap k) or (cup1,cap a+1).

If the actual edge has cup rank two, use the following path avoiding H:

    A_(a+1)=(B,a+1),...,(a+1,a+1),
    (a+1,a),...,(a+1,k)=X,
    (a,k-1)=Y,(a,k-2),...,(a,0)=T_a.

It has B edges. The first horizontal edges have cup rank one, the vertical and the diagonal X->Y cup rank two, and the final vertical ranks two. Thus it is a true ordinary cap ending T_a. Its source A_(a+1) has actual incoming rank at least B-a-1 within N, witnessed by the source row (the missing cell is interior a<B). This resolves the exceptional incoming-maximality of T_a in that true rank case.

If instead X->Y has cup rank one, its exact outgoing cap length is a+1. Choose that actual cap from X beginning at Y. Prepend the true horizontal L chain from A_k=(B,k) down to X (stopping before the missing H), of length B-a-1. The resulting genuine cap has B edges, and its source A_k has actual incoming N rank at least B-k from its complete preceding source row. Its actual terminal is some one-column N label T_d since a maximum incoming cap B can only end a one-column ordinary type by complementary inclusion. No claim that d necessarily equals a or obeys an unproved relation to k is made.

Thus either the actual exceptional T_a receives a canonical-style maximal N cap, or a maximum N cap starting at the high-rank source A_k through this specific diagonal edge is available. This is a true geometric gate, not a rank assignment assumed possible in both branches. It may assist the remaining lower-height prefix construction.