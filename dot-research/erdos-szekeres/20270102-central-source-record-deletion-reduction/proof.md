# Zero-slack cap-only-record deletion: exact residual mixed-cup obstruction

This is a deletion reduction for the central K=b+2 sector with no high non-wide fullheight b label. It precisely identifies why a natural induction decreasing both b and K works for pure caps but can fail for mixed rotated cups. The residual is actual geometric and linked to the deleted record labels.

Use the established a=2,b,d<=1 stock, true convex maximum <=K=b+2, and assume no non-wide height-b label has c>=b+2. Define T as all low labels whose full incoming ordinary ideal has zero second column:

    T={p in S: I_P(p)=(r,0) for some 0<=r<=b}.

There are at most b+1 labels in T by exact incoming rank separation. Each is an actual strict cap-rank record (no ordinary incoming cup2). Delete T.

Every global K-cap source belongs to T: its full ordinary outgoing cap maximum is K-1, so the global complementary rank inclusion forces I_P secondheight zero, exactly as in global-maximum-cap-source-order.md. Furthermore every source strictly precedes the earliest caprank-K endpoint by the touching obstruction of sector-laced-cap-induction-bridge.md. Hence it has c<=K-1=b+1 and is low. Thus the retained stock has ordinary cap maximum at most K-1.

Every actual Bcap-b source also belongs to T. Such a label is low by the no-high-fullheight assumption if non-wide, and by its actual wide status otherwise. The complementary ordinary-incoming/B-outgoing inclusion in [2]x[b], and the full Bheight b, force its incoming secondheight zero. Hence deleting T also reduces the pure Bcap maximum to b-1.

If the original size exceeds M=binomial(b+2,2), the retained size is at least M-b, strictly above the smaller central target binomial(b+1,2)=M-(b+1). An induction on b would therefore have sufficient cardinality **if** the rotated cup bound were also reduced to b-1. The following identifies its exact remaining obstruction.

Suppose a mixed rotated b-cup survives. In original coordinates it consists of a reversed Bcap of b-1 edges from an anchor p, followed by a C edge leaving p (the C-only cup maximum is one). Since p survives, its original Bheight is exactly b-1; height b would make it a deleted fullheight root. It has a C outgoing edge, so its original incoming cap cardinality cannot be K (that C edge would extend a K-cap). Thus p is low.

Because p was not deleted, its full incoming ordinary ideal has positive secondheight. The exact ordinary-incoming/B-outgoing complementary inclusion gives

    second_height(I_P(p)) <= b-h(p)=1.

It is therefore exactly one, and I_P(p)=(r,1). In particular an actual incoming ordinary cup2 ends p. Choose a prescribed last edge a->p of such a cup. That edge must be B: if C, appending the first B edge of p's actual Bcap of b-1 edges would make a forbidden four-point cup. The prescribed edge supports an actual incoming cup2, so its turn into any Bcap starting p must be cap. Hence a can prepend to the surviving Bcap of b-1 edges starting p and obtains a true full Bcap of b edges.

Thus a is one of the deleted cap-only records in T. Moreover the actual edge a->p cannot begin a Bcup2, since its preceding cup witness would extend to a four-point cup.

**Exact conclusion:** every surviving maximal mixed rotated cup has an actual low noncap-only anchor of incoming secondheight one, with a deleted earlier fullheight cap-only predecessor a whose B edge a->p permits prepending to every Bcap from p. The retained stock has no maximal pure Bcap and no ordinary K-cap; only these precisely linked mixed-cup anchors can prevent the proposed induction on the zero-slack central phase.

This is not yet a proof that a different selection of at most b+1 deletions can simultaneously hit all these mixed cups, and that assertion is not assumed. In particular simply deleting the fullheight predecessors does not delete the mixed cup anchored at p. The unresolved problem is to use the genuine source/anchor relation and the true convexity budget to repair the deleted representative selection.
