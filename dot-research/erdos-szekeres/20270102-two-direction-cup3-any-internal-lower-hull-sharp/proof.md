# Full sharp arbitrary-b sector bound whenever the global lower hull has an internal vertex

This strengthens all lower-hull anchor conditions previously established. It imposes no Bheight, suffix-minimum, or low-grid occupancy assumption on the internal lower hull vertex. It leaves precisely the one-edge lower hull as the new geometric obstacle, combined with the other already proved subfamilies.

## Theorem and setup

Keep the actual planar a=2,b,d<=1 sector with distinct x and y projections and strict GP, ordinary cup length <=2 edges, rotated (-y,x)-cup length <=b, C-only cup length <=1, maximum true convex size <=K, b>=2, K>=b+2. Set

    M=binomial(b+2,2), F=M+b(K-b-2).

If the global x-monotone lower convex hull of P contains any vertex W strictly between its leftmost and rightmost endpoints in x, then |P|<=F.

This result is the exact required upper over all such stocks. It does not assert that the previously given sharp lower construction itself has an internal lower hull vertex for every parameter.

## 1. An internal lower hull vertex is a universal ordinary cap anchor

For every actual ordered pair p,q with p.x<W.x<q.x, the triangle p,W,q is a strict cup, because W is strictly below the chord pq (the global lower hull property and GP).

For every ordered pair s,t strictly after W, the triangle W,s,t must be a cap. Otherwise choose any earlier p; the two successive turns p,W,s and W,s,t are cups and give a forbidden four-point cup p,W,s,t.

Symmetrically, for every ordered pair p,s strictly before W, the triangle p,s,W must be a cap: append any later q to two consecutive cup turns if it were not. In particular W starts no ordinary two-edge cup at all, hence is non-wide.

Now any actual K-cap that avoids W yields a forbidden (K+1)-point convex subset:

* If all its vertices precede W, append W: the joining turn is cap by the preceding last-vertex property.
* If all its vertices follow W, prepend W: the joining turn is cap by the first-vertex property.
* If its endpoints lie on opposite sides of W, the actual strict lower cup through W shares the cap endpoints, and adding W gives a convex (K+1)-gon.

Nor may a K-cap contain W internally: that ordered triple of the source, W and the endpoint would be both a strict cap and a strict cup. Thus every K-cap, if one exists, has W as its first or last point. This statement is entirely independent of the B/C sign restrictions except for the ordinary absence of a four-point cup.

## 2. General low/high bookkeeping

Recall c(p)=maximum ordinary incoming cap cardinality, S={c<=b+1}, R={c=b+1}, N=S minus R, delta=M-|S|. In the exact hybrid census of joint-low-deficiency-transport.md, the one-column types record actual Bheight h(p) of R. Let d1 be their vacancy count and d2 the other vacancy count, so d1+d2=delta.

For h<b call its high column complete if every row c=b+2,...,K contains the non-wide actual height-h label. The label is unique within each row, and the sequence for a complete column is an actual C cap in increasing c/x order. Thus any retained low R label p_h of the same actual height, with an actual b-edge ordinary cap ending there avoiding a chosen deleted set, can append this entire high column to form a K-cap.

Write f for the number of complete h<b columns and e for the presence indicator of an extra high height b. As already established,

    |P minus S| <= b(K-b-2)+f+e.

It suffices to show f+e<=delta.

We also use the extended simultaneous deletion bound proved in lower-hull-anchor-and-source-spectrum.md: after deleting any A subset R, J subset N, and any outside-S labels, at most d2+|J| retained R labels lose their actual cap cardinality b+1. This is one common deletion and one joint positive-vacancy budget, not a sum of separate tests.

## 3. No non-wide fullheight b label exists

If the full physical stock has no non-wide actual height-b label, then e=0, and the low R row omits height b. Thus at most d1-1 complete h<b columns lack a matching low R label.

Delete all high points and delete W if low. For any retained matching low R target whose cap cardinality survives, append the high column. Provided this column itself does not contain W, the resulting actual K-cap avoids W, contradicting section 1.

There are three disjoint possibilities for W.

* W in R: deleting W removes at most one matching target (its height). All other lost retained-target ranks number at most d2 because the released type is one-column. Thus f<=d1-1+1+d2=delta.
* W in N: the released type is positive-second-column. No matching target itself is removed, and at most d2+1 retained targets lose their cap ranks. Thus f<=d1-1+d2+1=delta.
* W high: at most one appended high column can contain W, namely its actual height. Leave that one column uncharged if necessary. The retained low ranks have at most d2 losses, with no extra low deletion. Thus f<=d1-1+1+d2=delta.

This proves the full sharp estimate in this case, with no restriction on W's height or its outgoing slope signs.

## 4. A non-wide fullheight b label U exists

There is only one such U: equal non-wide actual B types cannot be B-related, and a label starting a Bcap of length b cannot have any C outgoing by the original rotated cup bound. Thus U has no C outgoing.

If U=W, it is exactly condition (A) of the already proved lower-hull-anchor-and-source-spectrum.md. Its full arbitrary-deficiency conclusion follows directly. Alternatively, section 1 permits the same single deletion argument: if U in R its deleted type is the unused h=b, if U in N its extra positive deletion is paid by absent low height b, and if U high its extra high label is paid by absent low height b. In no case does a complete h<b column contain W itself.

If U differs from W, U must precede W in x. Suppose W preceded U. If W->U is B, the fact W starts no ordinary cup2 lets us prepend to U's b-edge Bcap, creating a Bcap of b+1 edges. If W->U is C, the first B edge of U's full cap makes a C-B cup starting W, again impossible by section 1. Both signs contradict a genuine hypothesis.

Consequently U strictly precedes W and, since U has no C outgoing, U is below every later point, in particular all points after W.

There can now be no K-cap ending after W. This is the predecessor-replacement theorem of lower-hull-predecessor-replacement.md, whose simple proof is restated here. The only possible such K-cap by section 1 would begin at W. Replace that first vertex by U: its B edge to the old second point and its non-wide status ensure the actual new first turn is cap. This is a K-cap with endpoints U,q avoiding W. Add W as the strict lower cup between these actual endpoints to get K+1 convex points, impossible.

There is also no K-cap ending before W by section 1. Hence the entire top cap-rank row c=K is empty except possibly W itself. In the high census, at most one h<b column can be complete (the one whose top endpoint is W, if any). Therefore f<=1, and e<=1 always. For delta>=2 this immediately gives f+e<=delta, the sharp bound.

For delta=0 or 1 invoke the previously proved complete zero/one ordinary-low-deficiency theorem (zero-one-low-deficiency-complete-index.md, with paired-conflict-source-clarification.md incorporated). It covers these deficits without any hull hypothesis. This finishes all delta in the distinct U case and completes the theorem.

## 5. Exact remaining hull geometry

Because the ordinary cup budget is two edges, the global lower hull has at most three vertices. Thus the sole possibility not handled by this new theorem is that it is exactly the single chord from the leftmost label L to the rightmost label Z (all other points strictly above it). Combined with the previous non-wide global minimum theorem, any still-unresolved actual stock in this direct elementary line has L as the unique global minimum-y point, L wide, a single-edge lower hull, ordinary maximum cap size K, delta>=2, d2>=1, and the remaining numerical vacancy range already specified. Other previously proved subfamilies still apply where appropriate.

No conclusion is drawn about arbitrary single-chord lower hulls. In particular this theorem does not invoke or re-prove the external general 4-cup extremal theorem. It closes the actual internal-lower-hull geometry using only strict cup/cap turns, one exact integer vacancy transport, and the prior elementary small-deficiency cases.
