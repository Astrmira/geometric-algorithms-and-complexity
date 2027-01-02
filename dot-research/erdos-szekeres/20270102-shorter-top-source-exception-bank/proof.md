# Structure of the single surviving shorter-cap source exception

This is an independent addendum to mixed-lacing-row-minimum-transfer-erratum.md. It does not eliminate the real exception exhibited there.

Let P satisfy the true convex bound K>=b+2 in the signed sector. Suppose c=K is attained, its earliest such label is q, and h(q)<b. Choose the universal L/R extension labels of the mixed-lacing note, with all C edges R. Delete the earliest label x_i of every original incoming cap cardinality i=1,...,K-1 to obtain P'. As corrected in the erratum, P' has maximum ordinary cap cardinality K-1 and pure-Bcap length at most b-1. Any surviving (K-1)-cap source is either strictly before q, with the rigorous stated lifting, or q itself. Consider the exceptional latter case: D is an actual (K-1)-cap in P' starting q.

The label q is non-wide in the original stock because c(q)=K>b+1, and a wide label has every incoming cap entirely B of at most b+1 vertices. It has no C successor in original P, because any such C edge extends an incoming K-cap; thus every point following q is above q. Non-wideness then also excludes every ordinary two-edge cup starting q (the first edge is B, and the second is either B or C).

All surviving incoming edges p->q in P' must have extension label R: if one were L it would prepend p to D and produce a forbidden K-cap in P'. In particular no ordinary two-edge cup in P' ends at q.

For any surviving B predecessor p<q, let r be the second label of D. Since q has no C successor, q->r is B. The turn p,q,r must be cup (otherwise prepend p to D to exceed capmax(P')). Thus p actually starts a Bcup2 in P', and is wide. Such a p has no C predecessor in P'. Therefore the surviving B predecessors of q form an initial contiguous prefix J: if a higher point preceded a later p below q, its C edge into this wide p would be forbidden. The entire J is strictly y-increasing by their no-C-incoming property; every surviving predecessor of q outside J is higher than q, while every follower of q is also higher than q. Consequently every J label lies below all surviving later labels, and J is an actual initial wide separating bank within P'.

So q is exactly the non-wide minimum-y label of P' minus this initial bank J. If J is empty, q is the actual global minimum and the lower-anchor correspondence applies to P'. In general q is an initial-bank remainder minimum, with no cup as initial or terminal point in P' (though it need not be an internal global lower-hull vertex when J is nonempty).

This reduction does not assert that P' satisfies rotated cup bound b-1: the separate mixed rotation defects of the erratum can remain. Nor does it say deleting q rather than a row-first preserves the otherwise proved cap and rotation estimates. Its purpose is to identify the sole shorter-source exception as a precisely constrained actual bank geometry, instead of assuming it cannot occur.
