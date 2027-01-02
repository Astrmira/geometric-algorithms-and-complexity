# High fullheight excludes the next height, and the b=3 high-anchor overage cases

This is a direct original-count theorem, not an inference from the stationary deletion scheme. Keep the actual signed plane sector with a=2, negative-only cup edge maximum one, rotated cup edge maximum b, and true convex maximum K=b+2, distinct projections and GP.

## 1. General b: high fullheight forbids any later top of height b-1

Suppose a high (caprank K) label W has actual Bheight b. It is nonwide, is the unique non-wide fullheight label, and is the minimum-y v of the initial wide bank complement. It is the earliest top: any earlier point of caprank K is nonwide and has a B/L edge to W, contradicting the Bcap bound by prepending to W's actual full Bcap. The first two facts follow from the previously proved fixed bank and wide caprank theorems. Every high label is nonwide: if wide, its incoming cap ends B and is entirely B, and has at most b edges, so cannot be high.

Suppose a later top q has h(q)=b-1. Take an actual K-vertex cap ending W and let r be its actual penultimate label. Its last edge r->W is C; otherwise every edge of that strictly decreasing-slope cap would be positive, giving a Bcap of K-1=b+1 edges. Its prefix ending r has K-1 vertices and r precedes the earliest top, so c(r)=K-1=b+1. Thus r is nonwide by the proved low-row theorem: a wide point's incoming cap with b edges is B and any outgoing Bcup2 would either extend this Bcap or create a four-cup on its last edge. (The same low-row conclusion may be read directly from joint-low-deficiency-transport.md.)

If q lay above r, the actual B edge r->q from this nonwide r would prepend q's true (b-1)-edge Bcap and give h(r)=b, inconsistent with the actual C successor W. Hence r is strictly above q.

Replace the final W of the original Kcap by q. Its last edge r->q is C, so the prefix appends to give an actual Kcap with the same first point s and final q. It omits W. We have s<W<q in x. W->q is B because W fullheight has no C successor. If s.y>W.y the triangle s,W,q is a strict C-B lower cup. If s.y<W.y, both edges are B and W nonwide prepends q's h=b-1 cap, giving a full b-edge Bcap from W along W->q. A cap turn on s,W,q would prepend s to that concrete cap, exceeding b. Therefore s,W,q is a cup in this case too. Adding W as a lower vertex to the modified real Kcap contradicts the true convex maximum.

Thus the high row cannot contain height b-1 in addition to its fullheight W. The high row is an actual B/L chain of strictly decreasing Bheights, so it has at most b labels (heights among b,b-2,...,0). This proof needs no hypothesis on the number of low holes and is valid for all b>=2.

## 2. Exact later-prefix lemma for b=3, |N|=5, low R heights 0,1,2

This extracts only the sufficiently high incoming-source prefixes from the independently frozen direct missing-type proofs. It does not need a top of height two, or the absence of an earlier high label. This distinction is needed here, since part 1 has excluded that top.

Assume low S={c<=4} has eight labels, R={c=4} has exactly three with true actual Bheights R2,R1,R0=2,1,0, and N=S minus R has five. Their true x order R2<R1<R0 is a positive L-row. All ordinary caps in N have at most two edges and cups at most two. Its five ordinary outgoing ideals occupy all but one of

    E=(0,0), A=(1,0), H=(1,1), V=(2,0), J=(2,1), F=(2,2).

E,A are its last and penultimate points, so neither is missing. In this subsection letters refer to actual N ordinary rank types. I denotes full-stock incoming ideals, O_S denotes actual low S ordinary outgoing ideals. We will produce one true 3-edge cap prefix wholly in S to R1 with its source's incoming rank >=1 edge, or to R0 with its source's incoming rank >=2 edges.

Useful common facts: E must precede R0 (R0 height zero has no B successor, and a C edge would raise E above the N rank threshold). When A->E is witnessed as the last edge of a cup2 it must be B; then h(A)>=1, so A precedes R1 (a reverse order would force R1 nonwide to B-prepend A's actual cap of height>=1 since a C edge would increase A's cap rank). If R1 precedes E and E->R0 is B, the edge R1->E is B by their true cap ranks. Then R1,E,R0 must be cup since h(R1)=1; this makes R1->E R by no-four-cup and would increase c(E) past the N rank bound, contradiction. So in that order E->R0 is C.

### Missing F or missing J

Let U be the retained F/J. The N triangles H,A,E cup and V,A,E cap follow from the singleton differences giving H->A cup2 and V->A cup1,cap2. They make A->E and V->A B and give I_N(E) full (2,2), so h(E)<=1 in the full stock. U,V,A is cup (otherwise append the actual V,A,E cap), so I(A) secondheight>=1.

If H<V, the true H->V cup rank two gives U,H,V cap; V has incoming rank >=2. Appending E->R0 to V,A,E has a forced cap turn because H,A,E is cup and extending it would make a four-cup. This is the asserted R0 prefix.

If V<H, then V,H,A cap by the ordered true cup ranks one then two; V incoming rank >=1. If E<R1, append E->R1 to V,A,E: either it is C, or h(E)<=1 makes any cap prepend to R1's height-one Bcap impossible, so E->R1 genuinely supports an outgoing cup2 and is R. If R1<E, the B edge R1->E has actual incoming cup2 (not R by caprank), whose exact difference cell requires I(R1) secondheight<=1 since I(E) has secondheight two. Hence A->R1 is R because I(A) already has secondheight>=1. Append to V,H,A. These give the R1 prefix with V incoming rank >=1. No assumption about high labels earlier than some N points was used; each rank witness is a true triangle among the stated labels.

### Missing V

N order F,J,H,A,E gives H,A,E cup and J,H,A and J,H,E caps, since J->H has cup rank one. Thus A incoming rank >=2 and J incoming rank >=1.

If E<R1 and E->R1 is R, append to J,H,E. Otherwise E->R1 is L (incoming cup2), so E,R1,R0 is a true Bcap. The existing H,A,E cup forces A,E,R1 cap (else four-cup), giving A,E,R1,R0 as a true cap3.

If R1<E, A precedes R1 as above. If A->R1 is R, append to J,H,A. Otherwise A->R1 is L and R1->E is B; the common observation E->R0 C then gives A,R1,E,R0 cap3. All branches supply the required source rank and a true low prefix.

### Missing H

N order F,J,V,A,E gives F,J,V cap (the two prescribed-first-edge cup maxima two), J,V,A and J,V,E cups (J->V cap rank one), and V,A,E cap (V->A cap rank two). The cup J,V,A forces V->A B. Thus V has incoming rank >=2, I(A) secondheight>=1 and I(E) secondheight>=1.

If F,A,E or J,A,E is cup, A->E has a genuine incoming cup2 witness; append E->R0 to V,A,E. If E->R0 is C or A,E,R0 cap, the same prefix works. If R1<E, the common observation forces E->R0 C, so this too works.

Otherwise we may assume E<R1, both F,A,E and J,A,E cap, and A,E,R0 cup. If E->R1 is R, append to V,A,E; if A,E,R1 is an actual cap the same path already works. In the only remaining case E->R1 is not R and A,E,R1 cup.

The true non-R edge E->R1 is B/L and prepends R1->R0, so E,R1,R0 cap and h(E)>=2. The actual rank cell of E->R1 lies in I(R1) minus I(E), with I(R1) secondheight<=2. Since I(E) secondheight>=1 and E has caprank exactly three by its N witness, it follows that I(E)=(2,1), h(E)=2. E precedes R2 (otherwise R2's B edge into E would prepend its equal-height Bcap from a distinct non-wide low row label and exceed h(R2)=2). The true equal-height R edge E->R2 and R2,R1,R0 Bcap imply E,R2,R1 is cup: either the final edge of a C-B cup, or a positive cup because otherwise E would prepend the height-two R2 Bcap. Hence E has ordinary cap length two and cup length two in S, and its true complementary bound from I(E) gives exact O_S(E)=(2,1).

The actual A,E,R1 cup gives A outgoing secondheight>=1. Its witnessed I(A) firstheight>=1 and secondheight>=1 imply the complement bound O_S(A) subset (2,2), regardless of any earlier high labels. Since A precedes E, O_S(A) cannot be contained in (2,1) by exact outgoing rank separation. Thus O_S(A)=(2,2). F has the true low cap F,A,E,R2 (assumed first turn cap and E->R2 R); J likewise J,A,E,R2; V likewise V,A,E,R2. Therefore F,J,V all have first outgoing S height three. Their actual order implies strictly decreasing second heights, so the last V has secondheight<=1. The edge V->E consequently has exact first-edge cup rank one (only first-column cell (1,3) can distinguish those types). It prepends E,R1,R0 as a cap. The prefix V,E,R1,R0 has length three, target R0 and source incoming rank>=2, as desired.

This proves the later-prefix lemma for all four allowable missing N types without using the earlier q2 source constructions or a high-free N order.

## 3. Complete b=3 high-fullheight overage exclusion

We now return to true original central b=3,K=5. Let M=10 and delta=M-|S| as before. The already completely proved delta=0 or 1 direct theorem includes both low and high anchor cases, so any overage in the present high-fullheight case must have delta>=2.

Let m be the actual high row size. Its fullheight W has h=3, and part 1 excludes height two. The row is a positive B/L chain with distinct strictly decreasing heights. Thus m<=3. Since an overage means 10-delta+m>10, necessarily

    delta=2, m=3, n=11, |S|=8,

and the three actual high heights are 3,1,0. The low row R is nonwide and cannot contain height three (the unique W is high); hence |R|<=3. N=S minus R has cap/cup bound two and at most six labels. Therefore either |R|=2,|N|=6, or |R|=3,|N|=5.

The first is exactly the previously proved hybrid positive-hole count zero case: its absent actual R heights count is d1=b+1-|R|=2, which equals delta, so d2=0. That independent theorem explicitly handles a high fullheight anchor and counts the missing height-three low type against the high extra anchor.

In the second, R has actual heights 2,1,0 and N is the five-label one-hole stock of part 2. Both later tops of heights 1,0 have low same-height matches. For either matched height h, the low R_h precedes its top q_h: the reverse order would give that non-wide top a B edge into its same-height low Bcap, exceeding its own h. The forward edge is R (actual equal-height terminal extension).

Use the later-prefix lemma to select h=1 or 0 and a true entirely low prefix of three edges ending R_h, with source s and r_s=c(s)-1>=2-h. Append q_h. This gives a genuine Kcap avoiding the high W. W precedes q_h and lies below it. If W precedes s, its actual B edge prepends the cap (W nonwide), contradiction. If s precedes and is above W, triangle s,W,q_h is C-B cup, convex six. Otherwise s<W in y and s->W B; s is wide because W height three, and its real incoming cap is entirely B. Since s->W cannot prepend W's full height-three Bcap, it supports outgoing Bcup2; every preceding turn into that edge is cap (otherwise four-cup). Thus the prescribed Bcap(s,W)<=3-r_s<=h+1. But W nonwide prepends q_h's actual height-h Bcap to length h+1. A cap turn s,W,q_h would therefore give Bcap(s,W)>=h+2, contradiction. The turn is a strict cup and adds W under the actual Kcap, again convex six.

Both original overage row-size possibilities are excluded. Hence the high-fullheight case of the actual b=3,K=5 signed-sector cardinality bound is complete. This is independent of all stationary deletion or lower-parameter convex-bound inductions.

## Scope

Part 1 is valid at every b in the specified zero-slack signed sector. Part 3 closes only the b=3,K=5 high-fullheight overage case. It does not extend to arbitrary positive slack, arbitrary directional cup bounds, or the unrestricted Happy Ending conjecture. Combining this proof with the direct low-fullheight and no-fullheight overage classifications yields the central original signed-sector b=3 bound, once those separate hypotheses have been checked as in the accompanying closure index.
