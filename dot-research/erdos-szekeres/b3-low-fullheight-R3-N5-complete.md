# Direct b=3 overage exclusion with a low fullheight anchor in R, R3 and N5

This closes an additional original-count branch, without stationary induction. Assume the usual actual a=2,b=3,K=5 signed sector, no high fullheight, and an overage with delta>=2. Thus n=11,delta=2 and the top row's actual heights are 2,1,0. Let R be the low row of ordinary incoming caprank four, N the other low labels. This packet assumes |R|=3, |N|=5, and R contains the unique non-wide fullheight anchor W of actual h(W)=3. As usual W is the minimum-y complement of the initial wide bank, has no C successor, precedes all high labels, and the low R row is an actual positive B row with strictly decreasing Bheights. Hence W is its first label.

The two other low row heights are two of 0,1,2. Write R_h for each present height and q_h for its actual same-height top. R_h precedes q_h and their edge is C: otherwise top q_h preceding R_h would B-prepend its equal-height Bcap (q_h nonwide and no C out); or a forward B edge from low nonwide R_h to equal-height q_h would increase h(R_h). In particular their true edge appends every cap.

## 1. The actual anchor lowercup criterion

Let an actual 3-edge ordinary cap from s to R_h omit W (all its labels may otherwise be any low stock points). Append its edge to q_h, giving a Kcap. If W precedes s, W's B edge into s prepends every ordinary cap because W is nonwide, giving a forbidden K+1 cap. Otherwise W lies strictly between s and q_h (it precedes all high labels). If s is above W, the actual triangle s,W,q_h is C-B cup and adds W beneath the cap. If s is below W, its B edge to W forces s wide (else prepend W's full Bcap to give height four), so any actual incoming cap at s is entirely B. Further s->W must support an outgoing Bcup2, since it cannot prepend W's full Bcap. Thus every preceding turn into that edge is cap, or a four-cup results. With r_s=c(s)-1, this gives the prescribed Bcap bound Bcap(s,W)<=3-r_s.

If s,W,q_h were cap, W's nonwideness prepends q_h's actual Bcap, and the first edge s->W would support Bcap length at least h+2. Consequently the lower cup is forced, and convex six is contradicted, whenever

    r_s>=2-h.

In particular for h=2 *any* W-avoiding low cap3 prefix suffices. These are actual lower cups/splices, not a claimed virtual rank path.

## 2. If R contains height two, the overage is impossible

The height-two label R2 is necessarily immediately after W in the order of R. Take a true incoming cap of three edges ending R2, all low since a high predecessor cannot come before this low point with an R edge (and any cap source after a top is not needed here); more directly every high label occurs after W and the first high cannot precede R2 of height equal to a top before it unless further geometry is checked. We justify the all-low prefix as follows: a high point before R2 has no C out, is nonwide, and h at most two. The first top has h=2 but later tops may smaller; any of them before R2 would prepend its Bcap of h(R2)=2, giving height >=3, excluded by no high fullheight. Thus R2 precedes every high label.

If this cap omits W, section 1 with h=2 contradicts. If W is interior on it, its first label s precedes W. Since W->R2 is B, s,W,R2 must be a strict cap as a subsequence. If s above W, it is instead C-B cup. If s below W, both edges are B and the cap turn prepends s to W's genuine full Bcap starting W,R2 (same-row L and height two at R2), giving Bcap length four. Contradiction. Hence W can only be the source of the actual prefix.

W itself has incoming cap3 entirely in N: it is the first R label and no high precedes a low fullheight nonwide W (previous anchor property). Thus at least three N labels precede W. Since N has five labels and the source-W prefix ending R2 needs two intermediate N labels (no R label intervenes), it must be exactly W,A,E,R2, where A and E are the ordinary outgoing N types of its penultimate and final labels. In particular both A,E precede R2, and A,E,R2 is a genuine cap.

If N contains V=(2,0), its exact V->A cap rank two yields the actual cap V,A,E. Replacing the source W gives V,A,E,R2, avoiding W. If N lacks V, then it contains J,H,A,E and J->H exact cup rank one gives the cap J,H,E. H->A exact cup rank two gives H,A,E cup, so I(E) second height>=1. Since h(R2)=2, I(R2) second height<=1. Therefore E->R2 is genuinely R by incoming rank-cell separation, and J,H,E,R2 is an actual W-avoiding prefix. Section 1 again contradicts. This handles every N type and either missing actual row height other than two.

## 3. The remaining row heights W3,R1,R0: N missing F or J

Use the ordinary N ideal notation from the previous direct proofs. Let U denote the retained F or J (not the actual anchor W), and note U is first in N/P. E and A always exist. The true triangles are:

* H,A,E cup (H->A exact cup2 and unique later E of A), so A->E is B;
* V,A,E cap (V->A exact cap2), hence V->A is B as well;
* U,V,A cup (otherwise extend V,A,E beyond N capmax), giving I(A) secondheight>=1;
* I_N(E)=(2,2) by the same terminal A->E cup/cap witnesses; hence h(E)<=1.

E precedes R0 (h(R0)=0 forbids a B successor E and a C edge would extend its full rank four to E). If H<V, the true H->V cup rank two makes U,H,V a cap, so c(V)-1>=2. Append E->R0 to V,A,E: a cup turn would extend H,A,E to a four-cup. This is the needed h0 prefix with adequate source rank.

If V<H, the true V->H cup rank one and H->A cup rank two give V,H,A cap, and c(V)-1>=1. If E<R1, append E->R1 to V,A,E: either it is C, or its positive turn into the actual R1 Bcap cannot be cap because h(E)<=1=h(R1), so it is R. If R1<E, then A<R1 since h(A)>=1 and the nonwide R1 could not B-prepend a later A of at least equal height. R1->E is B and supports incoming cup2 (it cannot be R due its incoming caprank four into N). Its actual rank cell gives I(R1) secondheight<=1, so the secondheight>=1 of A forces A->R1 R. Thus in the required order use V,H,A,R1 with source rank at least one. These real prefixes avoid W and section 1 gives convex six.

## 4. Remaining heights W3,R1,R0: N missing H

The nested N order F<J<V<A<E gives F,J,V cap (V incoming rank>=2), J,V,A cup, V,A,E cap, I(A) secondheight>=1 and I(E) secondheight>=1 from J,V,E cup. For clarity all these ranks are ordinary N witnesses or their monotone full-stock consequences.

If A->E has an actual incoming cup2 witness from F or J, then V,A,E,R0 is cap3 by no-four-cup. The same is true whenever the turn A,E,R0 is cap, in particular E->R0 C. If R1<E and E->R0 were B, the actual R1->E B edge (by caprank) followed by E->R0 would have to cup since h(R1)=1. That makes R1->E R by no-four-cup, impossible (c(E)<=3<c(R1)=4). Hence E->R0 C in this order, already solved.

We may assume F,A,E and J,A,E are caps, E<R1, and E->R1 non-R: if it were R, V,A,E,R1 is cap3 and suffices by V's rank. The non-R edge is B/L, so E,R1,R0 cap with h(E)>=2. The rank difference into R1 (secondheight<=2), and I(E) secondheight>=1, yield I(E)=(2,1) and h(E)=2.

We claim W follows E. Otherwise W precedes E but has three earlier N labels (incoming cap3), forcing at least F,J,V before W. As the actual non-wide minimum, W->E is B and prepends E,R1,R0 to give an all-B cap3 within S. Thus O_S(W)=(3,0). Since I(V) firstheight>=2, its ordinary S outgoing secondheight is at most one by complementary incoming rank. The edge V->W has only a second-column difference, necessarily rank (2,1), i.e. caprank one. W before E implies all its N predecessors are among F,J,V,A. The only cap2 triple among those four is F,J,V: F,J,A is cup since J,A,E is cap2 (otherwise extend to cap3 in N); F,V,A and J,V,A similarly are cups because V,A,E is cap2. Therefore W's actual incoming cap3 would be F,J,V,W, but the turn into V->W with cap rank one cannot be cap after J. Contradiction.

So W follows E and precedes R1. The turn E,W,R1 is cup: if E->W is C, automatic; if B, a cap turn would concatenate the actual W,R1,R0 Bcap and give h(E)>=3. Therefore E has a two-edge ordinary cup in S, as well as its Bcap2 E,R1,R0. Its complementary bound I(E)=(2,1) gives exact O_S(E)=(2,1). V precedes E and O_S(V) secondheight<=1; separation thus forces its firstheight three, and the actual edge V->E has exact cup rank one. It prepends to E,R1,R0 as a true cap, giving V,E,R1,R0. This prefix avoids W and has source incoming rank at least two, so section 1 contradicts with matched top q0. This closes all missing-H orders.

## 5. Remaining heights W3,R1,R0: N missing V

The nested order F<J<H<A<E gives the real H,A,E cup, J,H,A cap and J,H,E cap (J->H cup rank one). The ordinary incoming ranks of J and A have at least one and two edges respectively. Again E before R0 is forced by h(R0)=0 and caprank.

If E<R1 and its edge to R1 is R, use J,H,E,R1. Otherwise that edge is L and E,R1,R0 is a true Bcap. The turn A,E,R1 is cap because H,A,E is a actual cup and a further cup would give four-cup. Thus A,E,R1,R0 is an actual cap3. The former targets h1 at source J, the latter h0 at source A, and both prefixes are entirely free of W.

If R1<E, A<R1 as already shown using h(A)>=1. If A->R1 is R, use J,H,A,R1. Otherwise that edge is L; R1->E is B by rank, and E->R0 must be C (if B, the cup R1,E,R0 forced by h(R1)=1 would make R1->E universally R, violating its caprank comparison). Hence A,R1,E,R0 is a true cap3. These also satisfy the exact anchor source-rank budgets and avoid W.

All four orders give convex six via section 1.

## Conclusion and scope

For the original b=3, K=5, n=11, delta=2, no-high-fullheight overage analysis, the case |R|=3, |N|=5 and W in R is fully excluded, no matter which one of h=0,1,2 is missing in the low row and which of the four allowable N types is absent. The already proved addendum covers a low fullheight anchor in N when R heights are 0,1,2; the saturated N |R|=2 case has its separate hybrid theorem. The |R|=4, |N|=4 and high fullheight branches remain distinct. All low prefixes and lower convex witnesses here are actual, and no stationary deletion reduction of true convex maximum is invoked.
