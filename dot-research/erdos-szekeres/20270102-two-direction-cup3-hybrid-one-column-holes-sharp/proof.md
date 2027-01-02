# Full sharp arbitrary-b bound when all hybrid low-grid holes are one-column

This is a complete arbitrary-multiple-hole subfamily theorem using the joint-low-deficiency-transport machinery. Unlike the zero/one ordinary deficiency theorem, the number delta can be arbitrarily large. The defined low hybrid labeling records actual row heights, not only ordinary outgoing ideal types.

## Statement

Keep the actual a=2,b,d<=1 sector hypotheses, K>=b+2, distinct projections and GP. Let S={p:c(p)<=b+1}, where c(p) is maximum ordinary cap cardinality ending p, M=binomial(b+2,2), and delta=M-|S|. Let R={c=b+1}. For p in S define its full incoming ordinary ideal I(p) in [2]x[b], and D(p)=complement(rotation(I(p))).

As in joint-low-deficiency-transport.md define the injective hybrid type labeling F on S: use the actual one-column B ideal (h(p),0) for p in R, and D(p) otherwise. Write d1 for the number of vacant one-column types of this hybrid census and d2=delta-d1 for the number of vacant positive-second-column types.

**If d2=0**, then

    |P| <= M+b(K-b-2).

The condition is not that all ordinary outgoing holes are one-column. It is the precise, invariant hybrid occupancy condition just stated, with the full-stock incoming rank dual on nonrow labels and the exact actual Bheight on row labels.

## 1. A saturated smaller actual stock appears

Delete all high labels and all R labels, leaving N=S minus R. Because each R label occupies one distinct one-column height of F, |R|=b+1-d1=b+1-delta. Consequently

    |N|=M-delta-(b+1-delta)=binomial(b+1,2).

All N labels have original c<=b, hence ordinary cap length <=b-1 edges in N. Their ordinary cup length remains <=2. Therefore both their incoming and outgoing ordinary ideals fill the entire smaller rectangle [2]x[b-1].

Each N label's full-stock incoming ordinary ideal stays unchanged after deleting R and all high labels. This follows directly from the hybrid monotone transport: in joint-low-deficiency-transport.md, all original vacant F types, and all types freed by deleting R, are one-column. A nonrow label has positive second-column type D, and its new D' contains D. Any strict ascending arrow chain starting at such a type must terminate at an original vacancy or a freed type, all one-column; impossible. Thus every nonrow D is fixed. Equivalently

    I_P(p)=I_N(p) for all p in N.

This is stronger than merely retaining their cap lengths.

## 2. The N one-column B ladder and its exact full incoming data

Put B=b-1. Write T_d for the N label with ordinary outgoing type (d,0), 0<=d<=B. Every such label and the N type (d,1), d>=1, is present.

The actual ordinary edge (d,1)->T_d has exact prescribed cap rank1 (unique type difference (2,1)); its following turn into T_{d-1} must be cup. Its final edge is B by d1, so T_d->T_{d-1} is B for all d. The full T_B,...,T_0 chain is a true B cap of length B in N, because each T_d has ordinary outgoing cup maximum1 there.

The saturated smaller ordinary complementary duality gives

    I_N(T_d)=(B,B-d).
    I_P(T_d)=I_N(T_d)=(b-1,b-1-d).

The latter equality is section 1. Therefore D_P(T_d)=(d+1,1) in the original full rectangle. By the actual ordinary-incoming/B-outgoing complementary inclusion of joint-low-deficiency-transport.md,

    actual full-stock B-height(T_d) <= d+1.

The true suffix of its N B ladder gives the lower bound d, in particular every T_d has full Bheight in {d,d+1}. Its full original ordinary caprank is c(T_d)=b, not b+1.

## 3. Every matching low row label has a real low b-edge prefix through N

Fix p in R of actual Bheight h<b. It is non-wide, and c(p)=b+1.

**Claim:** there is a real ordinary cap of b edges ending p with all earlier vertices in N. Its first vertex is an N source A'_d of ordinary outgoing type (B,d), for some 0<=d<=h. Equivalently the source has actual incoming ordinary cap length r_s=B-d>=b-h-1 in N and in the full stock. We may construct the N prefix by the canonical saturated smaller-grid path from A'_d to T_d. This source's ordinary full low S type is A_k=(b,k) for some 0<=k<=d+1<=h+1, since the extended path has length b, and its original dual incoming ideal is D_P=(b,d+1). Here O_S subset D_P follows by ordinary complementary concatenation: an outgoing low ordinary cap ends in S, so cannot extend an incoming cap beyond b there.

We prove the claim by cases.

**h=0.** T_0 must precede p: if p precedes T_0, their edge cannot be C (it would increase c(T_0) beyond c(p)), so is B, impossible for height0 p.

Use the actual N B ladder T_B,...,T_0. Its prescribed last edge T_1->T_0 has exact incoming ordinary ranks (2,B): the difference I_N(T_0)=(B,B) minus I_N(T_1)=(B,B-1) is the singleton cell (2,B), and incoming rank separation applies. Therefore appending p to this cap must turn cap, otherwise extend the actual two-edge incoming cup with that last edge to a four-point cup. This is the desired prefix with d=0.

**h>=1.** T_h must precede p: if p were earlier, p->T_h could not be C by caprank, hence B. Non-wide p could prepend to T_h's B cap of length at least h, exceeding its own actual height h. Contradiction.

If T_{h-1} also precedes p, use a canonical N cap of B edges ending T_{h-1}, starting at A'_{h-1}. Its final extension to p is cap. If edge T_{h-1}->p is C, this is automatic. If B, note H(T_{h-1})<=h. For the given first edge T_{h-1}->p, turning cap into the actual Bcap of p of length h would exceed T_{h-1}'s height. Thus that prescribed B edge has Bcup maximum2 (a cup-turn into the first edge of p's B cap is forced). Every preceding edge must therefore turn cap into it, or extend to a four-point cup. Append to get the claimed prefix with d=h-1.

If T_{h-1} instead follows p, their edge p->T_{h-1} is B by caprank. Since p is non-wide and the T ladder is a B cap, the path

    p,T_{h-1},T_{h-2},...,T_0

is an actual B cap of h edges.

Use a canonical N cap of B edges ending T_h, starting A'_h. We claim its actual next turn into p is cap. Suppose it is cup. The edge T_h->p then has actual **incoming last-edge cup maximum 2**. If its exact incoming cap maximum is c_*, incoming rank separation puts the cell (2,c_*) in

    I_P(p) minus I_P(T_h).

Write I_P(p)=(b,k_p). The joint ordinary/B complementary inclusion gives h+k_p<=b (equivalently O_B(p)=(h,0) subset D_P(p)=(b-k_p,0)). Also I_P(T_h)=(b-1,b-1-h). Thus the actual last-edge rank2 cell not in I_P(T_h) has c_*>=b-h, and k_p<=b-h. In particular an actual ordinary cap of length b-h ends at p using that prescribed last edge (in fact c_*=b-h). Its last edge also supports an actual two-edge incoming cup.

Now append the real B-cap path p,T_{h-1},...,T_0 of length h. The joining turn must be cap, because a cup would extend the actual two-edge incoming cup to a four-point cup. This is a genuine ordinary cap of length b ending T_0. Contradiction to c(T_0)=b vertices.

Therefore the turn into p is cap, and we get the required low prefix with d=h. The proof of the claim is complete.

Notice that for h>=1 the appending turn in both cases is valid for **every** maximal N cap to the selected T_d, by the same argument. This will allow one alternate source without undoing the proof.

## 4. Two complete high columns with matched low heights cannot both exist (no anchor assumption)

This is a version of the paired-complete-column conflict using the exact N source chain.

Suppose h<j<b are complete high columns and both have low matches p_h,p_j in R. Append their actual C columns to the low prefixes in section 3, producing K-vertex caps with respective starting sources s and a, and top endpoints q_h and q_j. Let their N source indices be d_h in {h-1,h} (0 when h=0), and d_j in {j-1,j}.

We need d_h<d_j. The only possible collision is d_h=d_j=j-1=h (including h=0,j=1). In that case replace the higher target's canonical N cap to its selected T_d (d=j-1) by the alternate prefix from A'_{d+1} to T_d:

    (B,d+1),...,(d+1,d+1),(d,d),...,(d,0),

with the obvious final double-removal for d=0. It has B edges and nondecreasing exact cup ranks (1, then 1-or-2, then2). Section 3's append proof for the higher target, which has j>=1, holds for any maximal N cap to T_d. Thus the alternate source is available; its index d+1<=j and its incoming cap length is still >=b-j-1. The higher prefix excludes the lower source (the N canonical or alternate path has only one source of first-column height B, namely its initial vertex).

We now have s before a in source index order? The x order reverses indices: d_h<d_j means a precedes s. The N source cap chain A'_B,...,A'_{d_j},...,A'_{d_h} is an actual ordinary cap (all second-column reductions have cup rank2). The incoming cap lengths are

    r_s>=b-h-1,     r_a>=b-j-1.

The upper cap avoids s, and the lower cap avoids q_j since distinct high columns and an entirely low prefix.

The top row is B ordered by decreasing height, so q_j is before and below q_h. As in the earlier paired argument, if q_j precedes s its edge to low s must be B (caprank) and the non-wide q_j can prepend to the K cap, impossible. If q_j follows s and is below it, or if s,q_j,q_h is cup, add q_j as a lower vertex to the K cap, impossible. Thus s precedes and is below q_j, and s,q_j,q_h is cap. Since q_j is non-wide, the actual prescribed Bcap(s,q_j) has length >=h+2 by continuing q_h's Bcap h.

If s is non-wide and its original ordinary low source type A_k has k>=1, its low ordinary cup2 must start C (then B). Its middle label is lower than s and q_h, precedes q_h (otherwise a C-edge from top q_h would increase c into a low label), and cannot belong to the cap from s to higher endpoint q_h. This gives another actual lower cup, contradiction. Thus in such a case s must be wide.

If s is wide (including possible original type A0), its N source cap ending s is entirely B. The incoming length r_s>=b-h-1 plus Bcap(s,q_j)>=h+2 forces the last incoming turn into s,q_j to be cup (otherwise length >=b+1). Consequently the edge s->q_j has actual B cup maximum1, since a two-edge B cup beginning there would produce four-point cup. Hence Bcap(s,q_j)>=j+1 by prepending to q_j's maximal Bcap.

The incoming N source cap through a followed directly by s is still all B (ends at wide s), with length r_a+1. If a,s,q_j were cap, concatenate to Bcap(s,q_j) and get length >=r_a+1+j+1>=b+1. Thus a,s,q_j is cup, which adds the missing vertex s to the upper K cap from a to q_j.

The final possibility is s non-wide of ordinary original type A0. The distinct earlier source a has ordinary original type A_l with l>0 (both are ordinary fullheight b because their low caps have b edges, and x order of those nested types is descending l). If a above s, triangle a,s,q_j is C-B cup. If a below s, edge a->s is B and the ordinary exact type difference in S lies solely in column2, so its ordinary cup maximum is 2. This is an actual B cup of length 2 (its prescribed first edge B and its last edge must be B), so a is wide. Its incoming N source cap of length r_a is all B; every last-edge turn from that cap into a->s is cap, otherwise extend the prescribed two-edge cup to four points. Hence actual Bcap(a,s)<=b-r_a<=j+1. Because s is non-wide, s can prepend to q_j's Bcap j; a,s,q_j cannot be cap or would give length j+2>j+1 with first edge a->s. Again it is cup, and s is the additional lower vertex for the upper cap from a.

Every case contradicts convex bound K. Therefore at most one complete high column with a low height match can coexist, even without a fullheight anchor.

## 5. Count when a fullheight non-wide anchor W exists

Any such W is unique. If W is low, then any earlier high point's edge into W cannot be C by caprank and cannot be B (the high point non-wide would prepend to W's Bcap b), so W precedes all high points; it is below them since no C outgoing. If W is high, its own high B row puts it before and below each other present height; every complete column h<b has a point in that row, and its final q remains after/below relation y_q>y_W because no C outgoing from W.

Whenever the matched low prefix of section 3 avoids W, the anchor argument rules out complete column h: appending its actual C column makes K-cap, source s. If W before s, its edge to s is B (no C outgoing) and W can prepend as non-wide. If s before and above W, W gives immediate C-B lower cup. Otherwise s->W B forces wide s because W Bcap b. The actual incoming N source cap is all B, of length r_s>=b-h-1. The turn s,W,z into W's full Bcap must be cup; hence the last incoming turn into s->W must be cap to avoid four-point cup. Concatenation bounds actual prescribed Bcap(s,W)<=b-r_s<=h+1 (if r_s=0 the global bound suffices). Since W prepends to q's Bcap h for length h+1, s,W,q must be cup, adding W to give K+1 convex points.

If W is in R or high, all the N prefixes for h<b avoid W (they include only their final low target from R and no other highs). Thus all matched complete columns are excluded. If W low R, the number of missing low heights h<b is d1=delta and there is no high extra b. If W high, the missing height b in R consumes one of the delta holes, and the number of missing low heights h<b is delta-1; the remaining hole pays the one extra high b label. Either way count suffices.

The remaining possible anchor is W in N, i.e. low but not R. Its ordinary outgoing N ideal is one-column (no C outgoing, no Bcup2). Hence W=T_d for some d; D_P(T_d)=(d+1,1) bounds its Bheight b, forcing d=b-1. So W is T_B, the highest N one-column label.

For any matched h>0 we can choose the prefix in section 3 to avoid W: if its selected N target is T_d with d>0 but d<B, a positive-index canonical source and its path exclude every other N one-column label including W. If d=0 (possible only h=1), use the alternate N cap from A'_1 to T_0, with source incoming length B-1=b-2>=b-h-1, still allowing the anchor argument. If d=B, then h=B and the case requires T_{h-1} after p_h. This is impossible with W=T_B non-wide: W->p_h is B (no C outgoing and W preceding by section 3), then p_h->T_{B-1}->...->T0 is a real B cap of h=B edges. W non-wide could prepend, making an ordinary cap of b edges ending T0, contradicting c(T0)=b. Therefore in that case choose d=B-1, avoiding W.

Thus with W in N all matched complete heights h>0 are excluded. Height0 may survive, but height b is absent in R (occupied by W), and that missing low height is not needed to account for any high extra b (none). It supplies exactly the spare one-hole budget for this possible height0.

In all anchor cases the number of complete high columns h<b plus the count of extra high b labels is at most delta.

## 6. Count without any non-wide fullheight anchor

If there is no non-wide actual height-b label anywhere, there is no high extra b, since all high labels are non-wide. The low row R omits height b as well. Of its delta missing heights, at most delta-1 lack a match in 0,...,b-1. By the paired conflict theorem in section 4, at most one matched high column can be complete. Hence again the total number of complete high columns is at most delta.

## 7. Final bound

All high rows c=b+2,...,K have at most one point per non-wide actual height h. Height b can occur at most once overall; all other highs occupy b(K-b-1) slots. A complete column h<b contributes no vacancy; every other such column contributes at least one vacancy. Let f be number of complete high columns h<b and e the presence indicator of an extra high height-b label. Sections 5 and 6 prove f+e<=delta.

Hence

    high <= b(K-b-1) - (b-f) + e
         = b(K-b-2)+f+e
         <= b(K-b-2)+delta.

Adding |S|=M-delta establishes the exact desired upper bound.

## Scope

This is a full arbitrary-deficiency theorem under the exact hybrid condition d2=0. All cap prefixes and every lower cup are actual geometric chains. In particular the potentially bad interlacing of p_h between T_h and T_{h-1} was excluded by the exact incoming rank inequality and the contradiction cap ending nonrow T0. No exceptional upward jump need be charged. For d2>0, deletion of R leaves a smaller ordinary stock with d2 missing types, so the saturated N prefix proof cannot simply be repeated; the joint transport budget and the present argument provide a natural reduced problem but not the unrestricted closure.
