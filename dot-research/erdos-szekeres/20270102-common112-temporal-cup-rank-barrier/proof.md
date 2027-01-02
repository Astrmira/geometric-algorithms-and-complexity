# A geometric temporal barrier for long H prefixes and physical ladder concatenation

## 1. Statement

Use a genuine GP common-(1,1,2) stock with increasing x coordinates, L/M/H separated by strict slopes l<h. Its first ordinary cup edge bound is 3, its pure H cup edge bound is 1, and its true directional rank maximum is b. Let Hin(x) denote maximum H-chain edge length ending at a physical point x. A strict H-chain is necessarily a decreasing-slope H cap by the H-only cup bound.

Assume the following actual local motif occurs in the stock. An ordinary maximum-length-three cup A->B->C->D has first slope a=s(A,B) in M. The point B also has a forward M edge B->p with strictly SMALLER slope than a. Finally A has some genuine H successor A' (not necessarily in this cup). Then every point x strictly BEFORE A in increasing x order satisfies

                         Hin(x) <= b-2.

This is a real geometric barrier to placing any source possessing the stated motif after an already nearly complete long H chain. It does not assume a uniform separated-cluster slope, a circular source potential, or a prescribed H-prefix cut. The motif occurs in each of the actual asymmetric persistent ladders of the previous theorem. It is a necessary condition on the full six-rank stock, not an unrestricted prohibition on abstract disjoint H-posets or on translated copies after directional bounds are allowed to change.

## 2. Proof by the actual slope average

Suppose a physical point x before A has Hin(x)>=b-1. If x->A is H, append this H edge and A->A' to a longest H chain into x. The concatenated path has at least b+1 H edges, strictly increasing both dominance coordinates. In a legal common-(1,1,2) stock it is a descending H cap, by the H-only cup bound. As a special case of the third-direction rank witness (empty L/M credits), it contradicts the rank maximum b. If the attempted concatenated geometry contained an H-only cup instead, it already violates a stated pure sector bound.

It follows that the slope r=s(x,A) is non-H. It must also satisfy r>a: if r<a, prepend x->A to the real three-edge increasing-slope cup A->B->C->D to produce a forbidden four-edge ordinary cup. Equality r=a is excluded by GP of x,A,B. Since a is an M slope, these comparisons imply l<a<r<h, so x->A is actually M (not L).

Now the actual slope s(x,B) is the positively weighted average of r=s(x,A) and a=s(A,B), with weights given by the two positive x-interval lengths. Hence

           l < a < s(x,B) < r < h.

In particular x->B is M and its slope is strictly greater than the actual M slope s(B,p)<a. Thus x->B->p is a genuine descending two-edge M cap. Append it to a longest H chain ending at x, then reverse the combined upper chain in the third directional angular window. This gives an admissible rank witness of at least (b-1)+2=b+1 edges even with empty L credit. Its vertices are distinct because the H prefix has x positions <=x while B,p are later. The slopes of its H portion exceed all M slopes, and the H prefix itself is a cap, so the concatenated descending chain is exact. This contradicts b. The proof exhausts both possible sectors of x->A. Therefore Hin(x)<=b-2.

No argument about optimal hitting sets, comparability width, or physical auxiliary-tail elimination was used.

## 3. Application to the real asymmetric ladders

In one asymmetric persistent ladder of parameter m the true six ranks are (3,3,b,0,1,2), b=m+2 and convex maximum b+2. The source A0 has the genuine three-edge ordinary cup A0->B0->E2->E1, whose first edge A0->B0 is M. The actual edge B0->p is M and much steeper negative than the A0->B0 slope (as established by the explicit exponent-coordinate comparisons). Also A0->A1 is H. Hence its A0 is exactly a barrier motif of Section 1. The terminal Bm of another such ladder has Hin(Bm)=m+1=b-1 (via B0, clone B0c, then the B lane).

Suppose one tries to concatenate two same-b copies in separate increasing x intervals, preserving each copy's just-described internal actual sectors and shape, and requiring the union to remain a valid common-(1,1,2) stock with the SAME rank bound b. The left copy's Bm occurs strictly before the right copy's A0, with actual H-in length at least b-1 inherited from its own copy. The right barrier contradicts this. This rules out ALL such x-separated gluing operations regardless of how the cross slopes vary or which sector each cross edge is, provided the internal witness geometry and bound are retained. It is not merely a failure of a constant or asymptotically uniform macro cross slope. A feasible union must change the directional bound or modify/share/interleave geometry enough to avoid these hypotheses. Therefore independent repetition of the true width-two persistent cut obstruction cannot by this simple physical operation manufacture a higher-rank-preserving three-component obstruction to six-point deletion.

For clarity the ladder's internal prefix price three never contradicted its unrestricted prefix price two, and neither one is a six-point counterexample. This gluing theorem gives another genuine structural restriction but does not rule out other multi-lane interactions in the original open geometric problem.

## 4. Native actual illustrations

The replay reconstructs two explicit ladder copies at each listed m and attempts several x-separated translations. It computes exact GP and all six actual ranks for each union (these unions are deliberately NOT legal original-b stocks), identifies which branch of the human barrier proof fires from the actual cross slope of left Bm to right A0, and checks that the corresponding directional restriction fails. A mildly negative cross gives the M-cap extension/rank branch; a very steep negative cross gives the ordinary-four-cup branch; and a positive H cross gives either the H-only cup obstruction or the long-rank obstruction. The native tests demonstrate the alternatives on real coordinates but the all-gluing impossibility is the analytic theorem of Sections 1–3.

    node replay.js small
    node replay.js default
