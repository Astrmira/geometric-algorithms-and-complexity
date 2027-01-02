# Sharp a=2,b bound with a removable single wide global minimum

Complete additional elementary result for every b>=2, K>=b+2. It strengthens the non-wide-minimum theorem arbitrary-b-nonwide-min-sharp.md and addresses part of the initial-wide case without changing any coordinates.

## Statement

Under the actual planar a=2,b,d<=1 hypotheses of arbitrary-b-nonwide-min-sharp.md, put

    F = binomial(b+2,2)+b(K-b-2)
      = 1+bK-b(b+1)/2.

Let L be the globally minimum y point (distinct coordinate projections). The sharp bound |P|<=F holds if either:

1. L has no original B-only two-edge cup starting there (proved in arbitrary-b-nonwide-min-sharp.md); or
2. the stock P minus {L} has no original B-only two-edge cup anywhere.

In particular condition 2 holds when L is the only start of a genuine original B-only two-edge cup in P. The result also covers any initial-wide L whose original B-only cap maximum is <=1 (proof in section 4).

## 1. Reduction and the full elementary rank grid

We only need consider condition 2 and a wide L, because condition 1 is already proved. Any C-edge entering L would be a negative edge preceding its B-only two-edge cup, creating an ordinary cup of length 3. Thus L has no C-incoming edge. Since it has minimum y, this forces L to be the global minimum x label too. Every other point is northeast of L, so all L's edges are B.

Set P'=P minus {L}. By condition 2, every B-B and C-C turn in P' is a cap, every B-C turn is a cap, and C-B turns are cups. Its B cap maximum is <=b in edges. Its convexity bound is still K.

Let v be the minimum y point in P'. It is non-wide in P'. By section 1 of arbitrary-b-nonwide-min-sharp.md, T=P' minus {v} then has
- no ordinary cap on K vertices;
- no B-only cap of b edges.

These arguments depend only on the two directional bounds and non-wide v, so work without further assumption on P'.

In T, define t(p) as the maximum number of vertices of an all-B chain ending p and c(p) as the maximum number of vertices of an ordinary cap ending p. Every all-B chain is a cap in P', hence in T. Thus 1<=t(p)<=b and t(p)<=c(p)<=K-1. For B p->q, t strictly increases; for C p->q, c strictly increases by appending the negative edge to an arbitrary cap. The pair (t,c) is injective.

There are bK-b(b+1)/2=F-1 possible pairs. Therefore |P'|=|T|+1<=F and |P|<=F+1.

## 2. Equality forces a single extremal label with a long B cap

Assume the undesired |P|=F+1. Then T occupies every possible pair (t,c) exactly once.

The t=1 labels number K-1, in caprank values c=1,...,K-1. In original x-order they form a true C cap, since any B-edge into another would increase t. These are exactly the prefix minima of their y ranks. Their last x label w is the global minimum y label of T: the global minimum necessarily has t=1 and is the smallest y among them. Their c ranks increase strictly along the C chain, so c(w)=K-1.

The row c=K-1 contains exactly b labels of t=1,...,b (K>=b+2). All pairs in increasing x within the row are B (a C-edge would increase c), so their order is strictly increasing t. It begins at w, and every B-B turn is a cap. Hence w has an actual B-only cap of b-1 edges in T.

## 3. One swapped cap forces the forbidden original B cap

Exchange coordinates (x,y) to (y,x). Strict C chains reverse their order, and their cup/cap turn signs are preserved by the two reversals of determinant and chain order. The t=1 chain of T is therefore, in the exchanged observation, a C cap of K-1 vertices with first point w. The point v is the minimum y in P', i.e. the minimum new x coordinate, so prepend v to this cap. The first new edge v->w in exchanged coordinates may be B or C; either followed by the C-chain is a cap turn (a B-C sign change or the hypothesis on C-C turns). Consequently

    v,w, ... (reversed t=1 chain)

is an actual cap of K vertices in exchanged coordinates.

The point L is first in both original and exchanged x coordinates, and its edge to v is B in both. If v.x>w.x in original coordinates, then v->w is C in the exchanged observation. Prepending L to the displayed cap is automatically a cap turn (B-C), giving K+1 convex-position vertices, impossible.

If v.x<w.x originally, then v->w is B in both coordinates. To prevent the same forbidden (K+1)-vertex cap, the exchanged triangle L,v,w must have a cup turn. Since all its points are ordered the same way in both observations (all B), exchanging axes reverses the determinant sign but not the chain order. Thus L,v,w is an original B-cap turn.

Now take the actual B cap of b-1 edges starting w found in section 2. Prepend v: it precedes w by a B edge, and P' has no B-only two-edge cups, so the new turn at w is cap. Prepend L using the already proved original cap turn L,v,w. This gives an original B-only cap of b+1 edges in P, violating the rotated cup bound b. This last equivalence is the ordinary reversal of a positive-slope cap under rotation (-y,x).

Both possibilities contradict |P|=F+1. Therefore |P|<=F.

## 4. Corollary when the initial L's B cap maximum is <=1

It suffices to justify that, if L has original B cap maximum <=1, P' has no original B-only two-edge cup. Exchange x,y. The full swapped cup and rotated cup budgets become b and 2 respectively; the C-only cup condition remains invariant. The point L has no swapped B-only two-edge cup, since B caps and cups exchange under the coordinate swap with no order reversal. The exact argument of section 1 in arbitrary-b-nonwide-min-sharp.md (which uses only absence of a two-edge B cup at the minimum and the rotated cap budget, not the numerical first observation cup budget) then shows that deleting L removes every swapped B cap of length 2: a point to the left of L could not have a C-edge out and a full B cap, while for a point to its right prepend L using its no-B-cup2 condition. In original coordinates this means no B-only two-edge cup remains. Condition 2 applies.

This corollary includes the case where L is the lowest and leftmost label, has an outgoing B-only length-2 cup, but has B-cap maximum 1.

## Scope

The theorem is a fully sharp upper bound for these exact physical subfamilies, with the lower b-block construction already given in arbitrary-b-core-sharp.md. It uses no external theorem, computation, shear, or projective change; coordinate exchange is an ordering symmetry used only on actual convex subsets. The remaining full-sector obstacle consists of an initial L that has both original B-cup length 2 and B-cap length at least 2, with another actual B-only two-edge cup in the rest of the stock. No claim of its exclusion is made here.
