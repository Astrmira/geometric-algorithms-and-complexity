# Direct b=3 overage exclusion with N one-hole missing V

Use the exact original overage setup of b3-five-low-N-missing-F-or-J-complete.md: b=3,K=5, no non-wide fullheight anywhere, n=11,delta=2, three actual top labels q2<q1<q0 and three actual low row labels R2<R1<R0 (subscripts denote actual Bheight 2,1,0), and N of five points which has ordinary cap/cup edge bound two. Each R_h precedes q_h and their same-height actual R edge appends to a 3-edge prefix, giving Kcap. All arguments below apply to true original convex maximum five, not a stationary-deletion induction.

The missing ordinary outgoing N type is V=(2,0). The five actual N labels occur in nested x order

    F=(2,2), J=(2,1), H=(1,1), A=(1,0), E=(0,0).

The notation of these named points uses their ordinary N outgoing ideals; I always denotes full-stock incoming ordinary ideals. The first label F in N is first in P. In N, J->H has exact cup rank one and H->A has exact cup rank two, with actual next A->E the only N successor of A. Hence H,A,E is cup (and A->E is B). Both F,H,A and J,H,A are cap (otherwise append E for a four-cup). Also J,H,E is cap by J->H cup rank one. In N the F,J,H turn is cup: otherwise prepend the first F->J edge to an actual two-edge cap starting J->H, exceeding N capmax. In particular the real incoming prefixes to J and A give c(J)-1>=1 and c(A)-1>=2 in P. E has incoming second height at least one by H,A,E; if either F,A,E or J,A,E is cap, E's ordinary incoming ideal is full (2,2) in N, using the same last edge A->E.

The desired contradictory pair consists of two actual Kcaps to distinct tops with increasing source order and increasing top endpoint order, each satisfying c(source)-1+h(endpoint)>=2. The mixed-lacing theorem already proves such an interweaved pair impossible in the full original geometry.

## 1. Sources for the earliest top

Because R2 is the earliest R point, its witnessed 3-edge cap prefix uses three earlier N labels, and the source must be F or J (only they have ordinary cap height two in N). So q2 always has a mixed-laced Kcap from F or J.

We record conditions ensuring F itself is such a source, replacing a J-prefix if necessary.

If a real J-prefix is J,H,A,R2, replace J by F (F,H,A is cap). Otherwise E is before R2 and the J-prefix is J,H,E,R2 or J,A,E,R2.

* If J,A,E is cap, the turn F,J,A is cup: otherwise prepend F to that actual two-edge cap after J, exceeding the ordinary N cap bound. Thus I(A) second height >=1. Because h(R2)=2, I(R2) second height <=1. Since A precedes R2, the actual A->R2 edge must R by the incoming rank cell separation. Append it to F,H,A.
* If F,A,E is cap instead, the same-edge cap/cup H,A,E yields I(E) second height >=2. Even I(E) second height >=1 suffices to make E->R2 R, so append E->R2 to F,A,E.
* If F,H,E is cap, append E->R2 to that cap by the same R argument (I(E) second height >=1).

If E follows R2, the only possible J-prefix is J,H,A,R2, so F's prefix is available regardless. The sole remaining possible obstruction to an F-prefix therefore has E<R2 and all of F,A,E; J,A,E; and F,H,E cups. Under this obstruction A has incoming second height zero: if it had positive second height, A->R2 would be R and F,H,A,R2 would work. We will explicitly use this additional restriction only in the final hard case.

## 2. If E follows R1, the later Kcap is immediate

A precedes R1: it has actual Bheight>=1 (A->E B), so the reverse order would force R1 non-wide to prepend A's Bcap by its B edge (not C by their caprank), exceeding h(R1)=1. Also E precedes R0 as usual (R0 h0 cannot have a B successor, and a C successor E would get an incoming cap of at least five vertices).

If A->R1 is R, use J,H,A,R1 and append q1, giving source J and mixed lacing 1+1>=2. Here F's prefix to R2 is guaranteed because E follows R1 and hence R2.

If A->R1 is not R, it supports actual incoming cup2 and is universal L. R1->E is B by actual cap ranks. The edge E->R0 must be C: if B, R1,E,R0 would have to be cup (else h(R1)>1), giving R1->E an outgoing cup2 and therefore R; R at that edge would append R1's witnessed incoming 4-vertex cap to E, impossible. Hence

    A,R1,E,R0

is a real 3-edge cap (first turn forced by A->R1 L, next by last negative edge). Append q0; source A has c(A)-1>=2. Together with the earlier F source to q2, this yields forbidden interweaving. This handles the entire E-after-R1 order.

## 3. If E precedes R1 and E->R1 is non-R

The actual E->R1 incoming cup2 makes it universal L and B. Prepend to the actual R1->R0 Bcap to get E,R1,R0 cap and h(E)>=2. As h(R1)=1, I(R1) second height <=2; its actual rank cell on E->R1 must lie in I(R1) minus I(E), so I(E) second height <=1. Since E already has second height>=1 and first height two if it is reached this high, the exact height bound h(E)<=b-1=2 follows directly from I(E) second height one (and h>=2). Thus h(E)=2.

E precedes R2: otherwise the non-wide R2, via its compulsory B edge to E (not C by caprank), would prepend E's height-two cap and exceed h(R2)=2. Every N label is therefore before R2. E,R2 has equal-height R; E,R2,R1 is cup (if E->R2 is C automatic; if B, a cap turn into the full R2,R1,R0 cap would violate E's height two). The true ordinary S outgoing ideal of E has first height >=2 from E,R1,R0; second height >=1 from E,R2,R1. Its actual first height in full incoming I(E) is indeed two: in the present N, E has an incoming two-edge cap J,H,E, and no 3-edge cap. The full I(E)=(2,1) and its complement-rotated upper bound give exact O_S(E)=(2,1).

If the actual turn A,E,R1 is cap, append R0 to E,R1 (universal L) to get A,E,R1,R0, and then q0; A source is laced (incoming length at least two), later than either F or J's available q2 source. Done.

If that turn is cup, A has ordinary outgoing S second height >=1. Since I(A) first height is two (J,H,A cap), the complement bound on O_S(A) has second height at most one. Also A before E forces O_S(A) not contained in O_S(E)=(2,1); hence its first height must be three, second one. Thus A really has an ordinary cap3 in S. After A the only labels in S are E,R2,R1,R0. Such a cap3 cannot end at R2 (too few positions), and if it ends at R1 it would have to be A,E,R2,R1, whose last turn E,R2,R1 is known cup. Therefore its actual endpoint is R0. Appending q0 yields the required laced Kcap from A. This excludes the entire non-R E->R1 branch, without needing to force source F for the earlier q2 cap.

## 4. The remaining order E<R1 and E->R1 R

In this case J,H,E,R1 is always a genuine cap3 prefix and gives the mixed-laced Kcap from J to q1. If a q2 source F is available by section 1, the contradictory pair is immediate.

We can therefore assume no F-prefix to R2 exists. By section 1 this forces

    E<R2, all F,A,E / J,A,E / F,H,E cups, I(A).second=0.

Here the actual J-prefix to R2 must be J,H,E,R2. In particular J,H,E is cap. The true F,H,E cup and J,H,E cap share the same terminal edge H->E, so I(E) is full (2,2). Its complement-rotated bound in S is (1,1). Since E,R2,R1 is necessarily cup (else an ordinary cap2 from E exceeds that bound), O_S(E)=(1,1). Moreover all N labels are before the earliest R2, so the full low S order is

    F,J,H,A,E,R2,R1,R0.

If A has ordinary outgoing S cap height three, a real 3-edge cap from A ends R1 or R0 (the only labels after A before R2 are E, so cannot end R2). In fact it cannot end R1 either using E,R2,R1, but not needed: either endpoint gives a later-top mixed-laced Kcap from A, whose actual incoming cap length is at least two. That is later than the available F/J source to q2 and gives the contradiction. Hence assume A's S capheight <=2.

Now all the following O_S types are forced by actual rank separation:

- E as above is (1,1).
- R2,R1,R0 are precisely (2,0),(1,0),(0,0): they form a Bcap of two edges and have only their displayed later row labels as possible S successors.
- A precedes E, so its ideal cannot be contained in (1,1). Its capheight is at most two and I(A)=(2,0) (first two from J,H,A; second zero by the hard subcase). Its complement gives secondheight at most one. It must therefore have firstheight two. It cannot equal R2's (2,0), so O_S(A)=(2,1).
- H->A has actual outgoing cup rank two (H,A,E cup). Because O_S(A) has secondheight one, the prescribed rank cell of that edge at u=2 requires O_S(H) secondheight at least two. The incoming I(H)=(1,1), from its only earlier pair F,J and actual cup F,J,H; its complement bounds both heights by two. Hence O_S(H)=(2,2).
- Both J,A,E and F,A,E are cups, so the prescribed first edges to A require secondheight at least two in O_S(J) and O_S(F). Neither can equal H's (2,2), so both have firstheight three. The full incoming I(J)=(1,0), so its S secondheight is at most two, giving O_S(J)=(3,2). F precedes J and their first heights coincide, forcing O_S(F)=(3,3).

Thus in the sole rigid hard branch the actual low ordinary outgoing ideals are exactly

    F:(3,3), J:(3,2), H:(2,2), A:(2,1), E:(1,1),
    R2:(2,0), R1:(1,0), R0:(0,0).

The two absent low O types are (3,0),(3,1). These statements concern actual S ranks and are not an assumed combinatorial realization.

## 5. Geometric completion of the rigid branch

The true edge H->A has exact prescribed-first-edge rank (2,2), because (2,2) is its only ideal difference. Thus a real cap of two edges starts H,A,z for some later z in S. Since H,A,E is cup, its final point is one of R2,R1,R0.

On the other hand the actual edge A->R2 has exact rank (2,1), its only ideal difference. Hence both A,R2,R1 and A,R2,R0 are strict cups, which by the weighted chord slope identity give

    slope(A,R1)>slope(A,R2),  slope(A,R0)>slope(A,R2).

If H,A,R2 were cup, both H,A,R1 and H,A,R0 would then also be cups, contradicting the exact two-edge cap witness on H->A. Therefore H,A,R2 is cap. As F,H,A is the actual cap already established by no-four-cup, F,H,A,R2 is a legitimate 3-edge cap. Appending q2 produces an earlier-source mixed-laced Kcap from F.

The real J,H,E,R1 cap from section 4 appends q1 to make the later mixed-laced Kcap from J, incoming rank one or more and h(q1)=1. Global source-before-first-top geometry and F<J ensure the caps are strictly interweaved F<J<q2<q1. The real mixed-lacing pair theorem contradicts the original convex bound five.

## Scope

This closes the last missing-V case of the specified 11-point, delta=2, no-nonwide-fullheight, |R|=3 and |N|=5 overage branch. Together with the missing-F/J and missing-H direct proofs and the |R|=2 saturated N (hybrid positive-hole count zero) proof, this exhausts the no-nonwide-fullheight branch under those original overage counts. The non-wide fullheight low/high cases remain separate. No stationary reduction of convex maximum is assumed.
