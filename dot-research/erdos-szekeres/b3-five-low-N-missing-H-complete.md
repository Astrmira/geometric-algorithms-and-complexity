# Direct b=3 overage exclusion with N one-hole missing H

Use the exact setup and actual top/low rows of b3-five-low-N-missing-F-or-J-complete.md: no non-wide fullheight anywhere, b=3,K=5,delta=2,n=11, |R|=3 with true heights R2,R1,R0, |N|=5; tops q2,q1,q0 of the same heights in x order. R_h precedes q_h and its equal-height edge appends every cap, so a true 3-edge prefix to R_h yields a real Kcap to q_h. Work with ordinary N outgoing rank types, and write full-stock incoming ideals as I. In this packet the missing N type is H=(1,1).

The actual N order is nested

    F<J<V<A<E,

where F=(2,2), J=(2,1), V=(2,0), A=(1,0), E=(0,0) are ordinary N outgoing ideals. F is the first label of P. Their exact edge differences give F,J,V cap (both edge cup ranks two), J,V,A and J,V,E cup (J->V has exact cup rank two, cap rank one), and V,A,E cap (V->A has exact cap rank two, cup rank one; A has only later E). Also F,V,A is cup: otherwise the actual V,A,E cap would yield a forbidden three-edge cap in N. Thus I(V) incoming first height at least two and I(A) second height at least one. J,V,A cup has B final edge, so V->A is B. J,V,E cup similarly makes V->E B and witnesses I(E) second height at least one. V,A,E witnesses its incoming first height two.

## 1. The q2 cap has source F or J, never a necessary V source

R2 is the earliest R label; its 3-edge incoming cap starts at F, J or V because those are the only N labels of outgoing ordinary cap height two. If F or J, keep it. Otherwise the N part must be V,A,E, hence E lies before R2.

If J,A,E is cap, append E->R2 to J,A,E. This actual edge is R, because h(R2)=2 gives I(R2) second height <=1, whereas E has second height >=1, so an incoming cup2 cell cannot be in I(R2) minus I(E). Thus J,A,E,R2 is a true cap.

If J,A,E is cup, the prescribed edge J->A supports outgoing cup2 in N. Then F,J,A is cap (otherwise F,J,A,E four-cup). The existing incoming second height of A similarly forces A->R2 to be R. Append to get F,J,A,R2.

Hence in all cases a Kcap to q2 has source F or J, earlier than V. It is mixed-laced automatically: c(source)-1+2>=2=b-1. The remaining arguments produce a second such cap from V to q1 or q0, whose actual incoming cap at V has two edges. True source-before-first-top order and q2 before the later endpoint give the strict interweaving needed for the geometric mixed-lacing contradiction.

## 2. Easy true prefixes to R0 and R1

E precedes R0 as usual: h(R0)=0 excludes an outgoing B edge to E, and an outgoing C edge appends to its real incoming 4-vertex cap, impossible for E in N.

If J,A,E or F,A,E is cup, the actual A->E terminal edge supports incoming cup2. Append E->R0 to V,A,E (a cup turn would create a four-point cup with that witness). This gives a true cap3 from V to R0 and the required Kcap with endpoint q0.

Otherwise both J,A,E and F,A,E are caps. If E->R0 is C, or the turn A,E,R0 is cap, the same prefix V,A,E,R0 works. In particular if E->R0 is R it works.

If R1 precedes E, their edge R1->E is B by actual caprank. If E->R0 were B, the turn R1,E,R0 would have to be cup (a cap gives h(R1)>=2 despite h(R1)=1). That would make the edge R1->E itself R by no-four-cup. But appending this edge to the actual incoming 4-vertex cap at R1 would force c(E)>=5, impossible. Hence E->R0 is C in this order, which is already solved.

Thus E precedes R1 in the remaining case. If E->R1 is R, append it to V,A,E and then R1->q1, giving the needed mixed-laced cap from V. We may therefore assume E->R1 non-R in the only still-unchecked case. Note also that in this difficult case F,A,E and J,A,E are both actual caps as assumed above.

## 3. Exact full-stock rank rigidity in the difficult case

Since E->R1 is not R, it supports an actual incoming cup2 and thus is B and universal L. It prepends to the true one-edge Bcap R1->R0, so

    E,R1,R0 is an actual Bcap of two edges, h(E)>=2.

R1 has I first height three and actual h=1, hence incoming second height <=2. The incoming cup2 edge E->R1 requires its rank cell in I(R1) minus I(E), so I(E)'s second height is strictly smaller than that of R1. Since E already has second height >=1, this forces

    I(E)=(2,1), h(E)=2, I(R1)=(3,2), I(R0)=(3,3).

Here the first coordinate of I(E) is two because E is in N and already has a witnessed incoming two-edge cap. The equality h(E)=2 uses the full-stock incoming/Bheight complement; and I(R0) secondheight three follows the strictly increasing second heights along the equal-caprank R row.

E must precede R2. Indeed a reverse order R2->E would require B by actual incoming caprank, and the non-wide R2 would prepend the genuine Bcap of height two from E, giving h(R2)>=3, impossible. Thus every N label precedes every R label, and the full low S order is exactly

    F,J,V,A,E,R2,R1,R0.

Now use exact ordinary **outgoing ideals in S** (denote these O_S), bounded by the complement-rotated full-stock incoming ideals in [2]x[3]; the usual actual rank separation holds within S. In this hard case we determine only the following necessary types, enough for the final true cap.

**E has O_S(E)=(2,1).** Its real Bcap E,R1,R0 gives first height >=2. The equal-full-Bheight E and R2 have a true R edge between them, and the turn E,R2,R1 must be cup: if E->R2 is C this is immediate; if B and the turn were cap, prepend to the actual R2,R1,R0 Bcap and obtain h(E)>=3, impossible. Thus an actual cup2 from E exists within S. Its complement-rotated bound from I(E)=(2,1) is precisely (2,1), yielding equality.

**A has O_S(A)=(2,2).** In the remaining case A,E,R1 is cup if its turn is cap, then V,A,E,R1 itself already gives the required mixed-laced cap (and we can stop). So its outgoing ordinary second height is positive. The full-stock I(A)=(1,1): all its only earlier labels F,J,V form cups ending A (F,J,A cup because J->A has cap rank2 when J,A,E cap; F,V,A and J,V,A cups proved above), hence no incoming three-vertex cap ends A and one incoming cup2 does. There are no earlier R labels, by the just-established S order, nor earlier top labels that could change this conclusion: every top has only B outgoing edges and is non-wide; an earlier top before E, whose actual h=2, would prepend E's Bcap and have h>=3, the excluded high fullheight. Thus the complement-rotated upper bound on O_S(A) is (2,2). Since A<E with O_S(E)=(2,1), exact outgoing rank separation forbids O_S(A) being contained in (2,1). The only remaining ideal under the bound is (2,2), as asserted.

**F,J,V each have full first height three.** The N type F already has (2,2) in O_S(F); it cannot equal O_S(A) because these are distinct x-ordered labels, so its first height must be three. Both J and V have the actual cap3 through A,E,R2: respectively J,A,E and V,A,E are caps, and E->R2 is the actual equal-height R edge. Hence both have cap rank at least three in S. All low cap ranks are at most four vertices, so all three first heights equal three.

With equal first height, their strict outgoing ideal separation in the actual order F<J<V forces strictly decreasing second heights. Three distinct such heights in 0,1,2,3 imply the last, V, has second height <=1. This is an exact S-type result, not an assumption of unchanged N or full-stock types.

## 4. Forced final mixed-laced cap pair

As O_S(V)=(3,k) with k<=1 and O_S(E)=(2,1), the actual edge V->E has prescribed-first-edge cup rank one: the only possible difference cell is the first-column cell (1,3). The actual cap E,R1,R0 proved in section 3 can therefore be prepended by V, giving

    V,E,R1,R0

as a genuine 3-edge cap. Append its R0->q0 edge. Its incoming source V has c(V)-1>=2 as proved in N, so this is a mixed-laced Kcap.

For the earlier q2 cap we can use source F itself: the actual F,A,E cap in this remaining case and the equal-height R edge E->R2 give

    F,A,E,R2,

and append R2->q2. This is mixed-laced by h(q2)=2. Both caps are real and strictly interweaved F<V<q2<q0, by the actual source-before-earliest-top theorem applied to the V cap. This is precisely the forbidden mixed-laced pair and contradicts the original true convex bound.

Thus the missing-H case is entirely excluded within the original specified no-nonwide-fullheight 11-point overage branch. No claim follows about the missing-V case, the fullheight anchor cases, or the complete sector until they too are handled. The proof never invokes a reduction of true convex cardinality by stationary deletion.
