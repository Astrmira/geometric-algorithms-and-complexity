# Stronger internal-lower-hull anchor uniqueness

This simplifies the proof of any-internal-lower-hull-sharp.md, section 4. The previously stated arbitrary-deficiency theorem is unchanged, but its distinct fullheight-anchor case is actually impossible. In particular the theorem does not need to appeal to the earlier small-deficiency classifications.

An actual non-wide height-b point U has no C outgoing (by the rotated cup bound), so **no ordinary cup of two edges starts at U**: its first edge, if any, is B, and its second-edge B-B and B-C possibilities both make caps.

Let W be the internal lower hull vertex. As already proved, no ordinary two-edge cup starts at W either. If U differs from W and W precedes U, using a first B edge of U's full Bcap gives a strict C-B cup from W if W->U is C, or lets W prepend to the b-edge Bcap if W->U is B. Both impossible. Thus U must precede W.

Choose any point z strictly after W, which exists because W is an internal lower hull vertex. Then the true lower hull cup U,W,z contradicts the absence of any ordinary two-edge cup starting U. Thus **if a non-wide actual height-b label exists, it is W itself**.

Combine this with the deletion count already given for U=W or for absence of U. It establishes the full arbitrary-deficiency internal-lower-hull theorem without the now-vacuous distinct-U branch or any appeal to delta0/1. In particular it also shows that two distinct internal lower hull vertices would exclude all non-wide height-b labels, but the no-four-point-cup hypothesis here allows at most one internal lower hull vertex anyway.

The same first-step uniqueness mechanism can apply to an almost-lower-hull anchor W exposed after deleting a global endpoint, provided its no-ordinary-cup2 property is verified in the full stock and a strict cross cup U,W,z remains available. That further endpoint-deletion geometry is separate and is not assumed in this clarification.
