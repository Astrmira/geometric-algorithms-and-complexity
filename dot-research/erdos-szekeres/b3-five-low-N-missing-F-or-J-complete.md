# Direct b=3 overage exclusion with N one-hole missing F or J

This is a genuine cardinality proof, not an induction via stationary deletion. It handles one exact portion of the b=3,K=5 overage analysis.

## Scope and type notation

Assume b=3,K=5,a=2,d<=1 usual actual general position sector, no high fullheight and no non-wide fullheight anywhere, low deficiency delta>=2 and overage n>10. Then the ordinary top row contains at most three labels, so necessarily n=11,delta=2 and its three labels have true heights 2,1,0 in that x order. Write them q2<q1<q0 by height. Let S be the eight low labels (incoming cap cardinality <=4), R its cardinality-four row, and N=S minus R. Assume |R|=3, |N|=5. Then R has the three actual heights 2,1,0 in that x order, denoted R2<R1<R0: there is no actual non-wide fullheight by hypothesis. (The case |R|=2,N saturated has the separate hybrid one-column-hole theorem.)

In N the ordinary cap and cup edge bounds are both two; its exact ordinary outgoing ideals in [2]x[2] inject into six types. Write them with column heights (cap height in first U-column, cap height in second U-column):

    E=(0,0), A=(1,0), H=(1,1), V=(2,0), J=(2,1), F=(2,2).

These are *ordinary N rank types*, not full-stock B types. E and A must be the last and penultimate N labels because those have zero and exactly one later possible edge. Assume the one missing type is either F or J. Write W for the other of {F,J}. All the labels W,V,H,A,E exist and are distinct. Exact inclusion forces W first in N and hence first in P (every earliest P point is in N), V and H both before A, and A before E. The H/V relative order is not assumed.

For each height h=0,1,2, R_h precedes q_h. Otherwise q_h (a top with no C successor) has a B edge to the later R_h; q_h is non-wide and could prepend its later equal-height Bcap and increase its own height. Their edge R_h->q_h is genuinely R by the actual equal-height cap-extension lemma. Thus any true 3-edge cap prefix ending R_h can append q_h to yield a K=5 cap. The prefix source can then be used in the exact mixed-lacing conflict (mixed-lacing-row-minimum-transfer.md §2).

## 1. Exact ordinary N witnesses

H->A has prescribed-first-edge ordinary cup rank two by its singleton second-column ideal difference. A has the unique later N label E, so H,A,E is a genuine two-edge cup and A->E is B (the last edge of a strict two-edge cup cannot be negative in this sector). Consequently W,H,A is cap: if it were cup, W,H,A,E would be a forbidden four-point cup.

V->A has exact prescribed-first-edge cap rank two and cup rank one by its singleton firstcolumn difference, so V,A,E is an actual two-edge cap; the V->A edge must be B because its following A->E edge is B and the turn is cap. These two triples H,A,E (cup) and V,A,E (cap) use the same true terminal edge A->E. Therefore the incoming ordinary N ideal of E is the full (2,2); in particular its full-stock Bheight is <=1 by the exact incoming/Bheight complement in [2]x[3].

W,V,A is a cup: if cap, the actual cap V,A,E would extend it to W,V,A,E, forbidden in N which has ordinary cap length <=2. Therefore the true incoming ideal of A has second height >=1. These are actual triangles even though the corresponding ranks were initially computed within N; adding points cannot remove those witnesses.

## 2. The earliest top q2 always has a mixed-laced Kcap from W

R2 is the earliest member of the actual low row R. Its witnessed 3-edge incoming cap therefore has three earlier labels in N. Its source must be W or V, the only N outgoing types with cap height two. If W, retain this actual prefix.

If V, the first two edges of that prefix are in N and hence two N labels follow V before R2. The only possible N successors of V are H (if V<H), A and E; thus A necessarily precedes R2. The true edge A->R2 is R: h(R2)=2 gives incoming second height <=1 by the [2]x[3] ordinary-incoming/Bheight complement, while A has incoming second height >=1. An edge with incoming cup2 would require its exact cell (2,1) in I(R2) absent from I(A), impossible. Append A->R2 to the already established actual cap W,H,A.

In either case a true 3-edge cap starts W and ends R2. Append its R edge to q2 to obtain a Kcap from W to q2. This cap is mixed-laced, since c(W)-1+h(q2)=0+2=b-1. No assumption about which original cap witness to R2 was initially chosen is needed.

## 3. If H precedes V, the later top q0 has the second mixed-laced cap

When H<V, the edge H->V has exact cup rank two (H minus V is its second-column cell). Thus W,H,V is a cap by the nondecreasing prescribed-first-edge cup-rank rule. In particular c(V)-1>=2 in the full stock.

The last N label E must precede R0: otherwise R0->E could not be B because h(R0)=0, and could not be C because appending a C edge to a witnessed incoming 4-vertex cap of R0 would force c(E)>=5, contrary to E in N.

Use V,A,E, and append E->R0. Its joining turn is cap because A->E has a real incoming cup2 witness H,A,E (a new cup would produce H,A,E,R0 four-cup). This is a true 3-edge cap from V to R0. Append R0->q0 to obtain a Kcap mixed-laced by c(V)-1+h(q0)>=2+0=b-1.

The first Kcap's actual source W is before V, and q2 is before q0. Also V precedes q2 (indeed V is a true source before R0 and the source-before-first-top theorem applies to the just-constructed Kcap; alternatively the actual B ladder V,A,E gives h(V)>=2, so V before R2, since a reverse order would give the non-wide R2 a B edge to V of height>=2, contradiction). Thus W<V<q2<q0. The two genuine mixed-laced Kcaps are strictly interweaved, contradicting the original true convex bound K by mixed-lacing-row-minimum-transfer.md §2.

## 4. If V precedes H, the later top q1 has the second mixed-laced cap

When V<H, the edge V->H has first-edge cup rank one (only its first-column difference), while H->A has first-edge cup rank two. Hence V,H,A is a true cap. Also c(V)-1>=1 because W precedes V.

If E precedes R1, append E->R1 to V,A,E. A negative edge appends automatically. If B, recall h(E)<=1 and actual h(R1)=1; a cap turn from E->R1 into R1's genuine Bcap would give h(E)>=2, impossible. Therefore E->R1 supports an outgoing ordinary cup2, so every preceding turn into it is cap. This proves the required prefix.

If instead E follows R1, the B ladder implies h(A)>=1, so A precedes R1: a reverse order would require a B edge from the non-wide R1 to A of height>=1 (the edge cannot be C by their c ranks), giving h(R1)>=2. The actual R1->E edge is B and supports incoming cup2 (an R edge would append to the incoming 4-vertex cap at R1, exceeding E's rank). Exact incoming rank separation therefore forces I_P(R1)'s second height <=1: I(E)=(at most 2,2) in full P, so a cell (2,c*) in I(E) absent from I(R1) must have c*<=2 and cannot exist if I(R1)'s second height is two or more. A has second height at least one, so A->R1 is R by the same cell argument as in section 2. Append it to the actual V,H,A cap.

Thus in either x-order there is a real 3-edge cap from V to R1. Append its R edge to q1. The resulting Kcap is mixed-laced by c(V)-1+h(q1)>=1+1=b-1. The earlier source W of the q2 Kcap precedes V, and V precedes q2 by the global source-before-earliest-top theorem for its Kcap. Thus W<V<q2<q1, giving two actual strictly interweaved mixed-laced Kcaps and the same contradiction.

## Scope

This closes all x-orders of the N one-hole cases with missing F or J and the stated original R/top/anchor assumptions. No abstract pattern is presumed realizable. The genuine elementary ingredients are the N rank separation, forced actual triangles, ordinary-incoming/B-outgoing complement, real R extensions and mixed-lacing pair contradiction. The missing-H and missing-V N patterns, the cases with a non-wide fullheight anchor, and other original overage branches still require separate attention. This conclusion makes no convex-bound induction inference from a stationary deletion.
