# Actual two-cap height conflict for an initial wide bank

This is an independent geometric obstruction within the remaining arbitrary initial-bank deficit problem. It does not assert that the two cap witnesses always exist.

Assume the ordinary sector hypotheses, with original ordinary cup length at most two, rotated cup length at most b, no negative-only cup of length two, and true convex-position maximum K. Let I be a nonempty initial bank of points all preceding and below the remainder. Let v be the non-wide minimum-y label of the remainder, T the other remainder labels, and B=b-1. As in the initial-bank reduction, all outgoing B-only ranks in T are unchanged from the original stock.

Suppose I contains two labels a<a' in x order. The following two witnesses cannot coexist in T:

1. an actual strict cap on K-1 vertices, ending at a point q of Bheight B-1=b-2, whose first edge supports an actual ordinary cup of length two in T;
2. an actual strict cap on K-2 vertices, ending at a point w of Bheight B=b-1, whose first edge supports an actual ordinary cup of length two in T.

Both first-edge properties are actual common-first-edge ranks; a separate cup somewhere in T does not suffice.

## Proof

If a cap has the stated first-edge cup property, then it can be prepended by any bank point. Indeed, the bank point precedes that edge. If the joining turn were cup, prepend it to the two-edge cup with that very first edge, obtaining a forbidden three-edge ordinary cup.

Apply this first to witness 1 and prepend a'. The resulting K-point cap from a' to q avoids v. If v were after q, its lower y would give a C-edge q->v, whose turn extends any cap, hence a forbidden (K+1)-cap. Therefore v precedes q. The edges a'->v and v->q are B. If their turn were cup, v would be a lower vertex for the K-cap from a' to q, yielding K+1 convex-position points. Thus a',v,q is an actual Bcap turn.

Because v is non-wide, the B-edge v->q may prepend to every actual Bcap starting at q: a B-B cup turn would contradict non-wideness. Consequently a',v,q followed by a longest Bcap of q has length 2+(b-2)=b. The triangle a,a',v must therefore be cup: if cap, prepend a to this witnessed b-edge Bcap and violate the rotated cup budget.

Now take any T point of height B=b-1 that follows v, if one exists. Its B-edge from v and the non-wideness of v extend its actual Bcap to length b starting at v. Hence a',v,w must be cup; otherwise prepend a' to this witnessed Bcap. Together with the preceding cup triangle a,a',v, this produces the forbidden four-point ordinary cup a,a',v,w. Thus **every T point of Bheight B must precede v**.

Finally use witness 2 ending at such a w. Prepend a by its prescribed first-edge cup property and append v by the C-edge from w to the lower-y v. This gives an actual cap on (K-2)+2=K vertices with endpoints a and v. It omits a', which lies strictly between them in x. But a,a',v is a strict cup, so adjoining a' to that cap gives K+1 convex-position vertices. This is the contradiction.

In the last step the lower triangle and upper cap share exactly their actual left and right endpoints. Strict cup and cap interiors lie on opposite sides of the chord, so all union vertices are extreme.

## Scope and potential use

The proof remains valid if either first-edge cup condition is replaced by the direct actual ability to prepend the particular bank label used in that step (a' for the first witness, a for the second). It does not presume all rank cells of T are present, does not require the original lower hull to be a single chord, and does not use any false generic existence of laced cap pairs.

With a nearly saturated rank grid of T, a height-B cap with one missing level is often exactly witness 2. The outstanding geometric part is to force witness 1, or a suitable actual alternative, at height B-1. In particular a full incoming cap row alone does not logically imply the first prescribed edge supports a cup of length two. No unrestricted rank-vacancy count or full sharp theorem is claimed from this obstruction alone.
