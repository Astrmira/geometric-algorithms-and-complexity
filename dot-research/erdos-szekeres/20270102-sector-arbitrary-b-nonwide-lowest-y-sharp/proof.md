# Full a=2,b,d1 sharp upper under a non-wide lowest-y point

Complete elementary theorem in the same geometric sector, stronger than the common-small-only theorem. It includes all actual stocks whose global minimum y point is not the leftmost x point. The only excluded case is when the global minimum is leftmost and itself has a B-only two-edge cup starting there.

## Statement

Let P be planar in general position with distinct x and y projections. Use B/C to mean positive/negative slope in increasing x-order. The original cup length is at most 2; the rotated (-y,x) cup length is at most b; the C-only cup length is at most 1. Here b>=2, and K>=b+2 is an integer such that all convex-position subsets have at most K points.

Let L be the globally minimum y label. If no B-only cup of length 2 starts at L, then

    |P| <= M + b(K-b-2),       M=binomial(b+2,2).

This is sharp within this subfamily by the common-small block realization in arbitrary-b-core-sharp.md. The hypothesis on L is automatic if L is not the first x label: any earlier label has a C-edge into L, and prepending that edge to a two-edge B cup would make an ordinary cup of length 3.

## 1. Two improvements after deleting L

A B-only cap has length <=b, as reverse and rotation transform it into a cup. If a point has a C outgoing edge and a B-only cap of length b starting there, reverse that cap into a rotated cup of b negative-slope edges and append the C edge (now positive slope), contradicting the rotated bound. Thus every point from which a B cap of length b starts has no C outgoing edge.

Any K-vertex cap must contain L. If its last vertex lies before L, append the C-edge to L; all C-C turns are caps, as are B-C turns. If its first vertex lies after L, prepend the B-edge from L; the turn B-C is a cap, and if the next edge is B the turn must also be a cap because no two-edge B cup starts at L. Either would give a forbidden cap of K+1 vertices. If L lies strictly between the endpoints' x-coordinates, and is not already included, the lower cup through L adds a strictly extreme vertex below the cap chord, giving K+1 points in convex position. This is the common-chord criterion of sharp-proof.md. Endpoint equality is inclusion. Therefore P' = P minus {L} has no cap of K vertices.

Also P' has no B cap of length b. Its first point p would have no C outgoing edge in the original stock (the witness cap is an original-stock cap). If p is left of L, the C-edge p -> L contradicts that restriction. If p is right of L, prepend L to the B cap; the resulting first B-B turn must be a cap by the hypothesis on L, so the B cap has length b+1. Both are impossible.

## 2. Actual incoming cap-rank rows

For a point p of P' let c(p) be the largest number of vertices of an ordinary cap ending at p. Thus 1<=c(p)<=K-1. A C edge p -> q implies c(q)>c(p) because appending such an edge to any cap gives a cap (initial case of a singleton is automatic). Consequently any row of equal c is entirely B increasing.

Any point from which a B-only cup of length 2 starts cannot have a C incoming edge, by the ordinary cup bound. Such a point is a prefix y-record in P': every preceding label is below it. Every cap ending at a prefix y-record has only B edges. Indeed its last edge is B, and a cap can never have a C-edge immediately followed by a B-edge; any C edge in the path would force such a transition before the final B. Since P' has no B cap of length b, such a point has c<=b. In particular all rows c>=b+2 contain no such points, so every B-B turn between their labels is a cap. Each entire equal-rank row is thus a B cap, containing <=b vertices in P'.

It remains to count the low stock S={p in P': c(p)<=b+1}. This actual substock has no ordinary cap exceeding b+1 vertices (its caps also occur in P'), no ordinary cup of length 3, no C-only cup of length 2, and no B cap of length b.

## 3. Equality obstruction for an ordinary cup-cap grid

We prove a general lemma with no external theorem.

**Lemma.** An ordinary planar stock with maximum cup length 2, maximum cap length b (both in edges), and C-only cup length <=1 has at most M=binomial(b+2,2) points. At equality the stock necessarily contains a B-only cap of length b.

For each x-ordered edge p -> q (of either sign) define its exact first-edge ranks u(p,q),v(p,q) as its maximum ordinary cup and ordinary cap lengths, including that prescribed edge. Let S_p be the union of their downsets in [2]x[b]. For a point with no successors the ideal is empty. For every edge p -> q its exact rank lies in S_p minus S_q: if in S_q, a common first edge q -> r supports both ranks at least as large, and the strict cup or cap turn of p,q,r extends one of them. This is precisely the rank separation argument of section 1 of sharp-proof.md, now with no restriction to B.

The ideals are therefore distinct. An ideal in [2]x[b] is determined by its two column heights h>=k>=0, h<=b. There are M possibilities. At equality every ideal occurs exactly once.

For h=0,...,b let P_h have the one-column ideal (h,0). For h=1,...,b let Q_h have the ideal (h,1). Ideal containment implies

    Q_h.x < P_h.x < P_{h-1}.x,

because every edge from a smaller ideal to a containing larger ideal would violate rank separation. Moreover S_{Q_h} minus S_{P_h} consists of exactly the cell (2,1). Thus the exact ranked edge Q_h -> P_h has cap maximum length 1. The three-point chain Q_h,P_h,P_{h-1} must be a cup (a cap would give length 2 with that first edge). Every two-edge cup has last edge B: B-C cannot be a cup by slope signs and C-C is forbidden. Therefore P_h -> P_{h-1} is B for all h=1,...,b.

Finally all turns of P_b,P_{b-1},...,P_0 are caps, since each starting one-column ideal has ordinary cup maximum at most 1. This is an actual B cap of length b, proving the equality assertion.

Apply the lemma to S from section 2. Equality is excluded because P' has no B cap of length b. Hence |S|<=M-1.

## 4. Count

The high rows of P' have c=b+2,...,K-1, a total of K-b-2 possible rows, each of size <=b. Adding the low stock and restoring L gives

    |P| <= 1 + (M-1) + b(K-b-2),

as asserted.

## 5. General cap rank bound (without the additional L condition)

For any actual a=2,b,d<=1 stock whose maximum ordinary cap size is m>=b+1, the same c-row argument, without deleting L, yields

    |P| <= M + b(m-b-1) + 1.

Indeed low rows c<=b+1 have at most M points by the lemma. High rows c>=b+2 contain no start of a B-only two-edge cup, since any such start is a prefix y-record whose terminal cap is all-B of size <=b+1. Each high row is thus a B cap of <=b+1 points. If it has b+1 points, its first point has B cap length b and B cup length at most 1, so its exact outgoing B ideal is the one-column height-b ideal. There is at most one such point in the actual stock: two such points cannot be joined by B by B-rank separation, or by C because the earlier one cannot have C outgoing. Thus at most one high row exceeds b.

For m<=b+1 the usual M bound already applies. Neither this auxiliary estimate nor the principal theorem claims a resolution of the case where the globally minimum y label is the leftmost x label and has B cup length 2. That initial-wide case is the remaining full-sector obstacle.
