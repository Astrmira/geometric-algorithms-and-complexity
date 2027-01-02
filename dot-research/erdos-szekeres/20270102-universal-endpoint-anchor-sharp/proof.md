# Full sharp sector bound when either extreme endpoint is a universal cap anchor

This is a complete new elementary subfamily, obtained from the exact lower-anchor convex-enumerator theorem. Unlike the earlier non-wide global minimum case, the right endpoint may have arbitrary non-minimal y-coordinate, and the left endpoint need not itself be a global y-minimum.

Assume the actual sector hypotheses: planar general position with distinct x/y projections, ordinary x-cup maximum two edges, rotated (-y,x) cup maximum b edges, C-only cup maximum one edge, and all convex-position subsets of size at most K, where b>=2 and K>=b+2. Let

    M=binomial(b+2,2),   F=M+b(K-b-2).

If no three-point cup starts at the leftmost label a, **or** no three-point cup ends at the rightmost label z, then

    |P| <= F.

Thus the still-unresolved independent direct proof need only consider original single-chord stocks having both a genuine two-edge cup starting at the leftmost label and a genuine two-edge cup ending at the rightmost label, in addition to the already established reductions. The known general bound via the external 4-cup ETV theorem is separate.

## 1. Two ordinary rank counting facts

For x-increasing pairs, write B for positive slope and C for negative slope. Every Bcap of b edges, reversed in rotated coordinates, is a rotated cup of length b; its starting point cannot have a C successor in P, since the corresponding positive rotated edge would extend that cup.

For any substock Q, write c_Q(p) for maximum ordinary incoming cap cardinality. Every equal-c row has only B edges because a final C edge extends every incoming cap. A label starting a two-edge Bcup cannot have a C predecessor in Q (it would prepend to a forbidden four-point cup); hence every incoming ordinary cap into such a label is entirely B, and its cardinality is at most one plus the pure Bcap edge bound in Q. Therefore rows above this height have no such wide labels, and their B chains are caps.

For an ordinary stock with cup bound two edges and cap bound m edges, its exact outgoing ordinary rank ideals in [2] x [m] are injective, giving at most binomial(m+2,2) labels. At equality every such ideal is present. In the additional C-only-cup-free setting the one-column labels U_h=(h,0) for h=0,...,m form a true Bcap of m edges. Here and below a pair (h,k) names the two column heights, not one edge rank. For completeness: Q_h=(h,1) precedes U_h, which precedes U_{h-1}, by strict ideal containment and rank separation. The actual edge Q_h->U_h has rank (cup=2, cap=1) by its singleton ideal difference, so Q_h,U_h,U_{h-1} is cup. Its final edge is necessarily B: B->C cannot be cup and C->C is forbidden as cup. Thus U_h->U_{h-1} is B for every h. Each U_h has ordinary outgoing cup maximum at most one, so these successive B turns give the asserted cap. These are the earlier saturation lemmas, restated for this proof.

## 2. Left endpoint anchor

Suppose no three-point cup starts at a and put Q=P minus {a}. Every cap of Q may be prepended by a, so cmax(Q)<=K-1. Otherwise a would create a cap of K+1 vertices.

Moreover Q has no Bcap of b edges. Suppose one starts at p, with first B edge p->q. If a->p is C, then a,p,q is cup, contrary to the anchor hypothesis. Otherwise a->p is B and by the anchor hypothesis that same turn is cap, so prepend a to obtain a Bcap of b+1 edges. This violates the original rotated budget.

Consequently Q has pure Bcap bound b-1. Its lower stock c_Q<=b has ordinary cap bound b-1 edges and therefore at most binomial(b+1,2) labels. Each higher row c_Q=b+1,...,K-1 is a Bcap of at most b labels by section 1. Its total is at most

    binomial(b+1,2)+b(K-1-b)=F-1.

Restore a to get the sharp bound.

## 3. Right endpoint anchor: genuine two-block shape

Suppose no three-point cup ends at z and put Q=P minus {z}. Every cap in Q can be appended by z, so cmax(Q)<=K-1 as above.

Separate the points into L={p in Q: p.y<z.y} and H={p in Q: p.y>z.y}. All L labels precede all H labels in x, and L is entirely increasing in y. Indeed any earlier point p with y(p)>y(q) for a later q in L would give C->B cup p,q,z, forbidden. Thus any predecessor of a point in L also belongs to L and is below it. In particular every edge within L is B.

No Bcap of b edges can lie entirely within L, since the B edge to z and the anchor property would extend it to b+1. Consequently all incoming ordinary cap cardinalities in Q at points of L are at most b: such caps have only L vertices, all edges B, and at most b-1 edges.

No Bcap of b edges in Q can **start** in H, because that starting point has a C successor z in the original P, contradicting the rotated bound. Therefore every fullheight root of a b-edge Bcap in Q lies in L.

## 4. Count Q and exclude the only possible equality

Its low stock S={p:c_Q(p)<=b+1} has ordinary cap bound b edges, hence size at most M. Every higher row c_Q=b+2,...,K-1 is an all-B strict cap by section 1. It has at most b labels: if b+1 or more, its first label starts a Bcap of b edges and so lies in L by section 3. But every L label has incoming cardinality at most b, contrary to this high row.

There are K-b-2 such higher rows. Therefore |Q|<=M+b(K-b-2)=F. To conclude the desired |P|<=F it remains to exclude equality |Q|=F. Equality requires all the low ideal grid [2] x [b] to be occupied by S, because each summand of the count is at its own upper bound.

By the equality assertion of section 1, its one-column outgoing ideal label U=(b,0) starts a true Bcap of b edges. Hence U lies in L. For every j=1,...,b let A_j be the label of S with outgoing ordinary ideal (b,j), and set A_0=U. Each A_j strictly contains U's ideal, and thus precedes U by ordinary rank separation. All these A_j lie in L because L is an initial x-prefix of Q.

The sequence A_b,A_{b-1},...,A_0 is an actual cap of b edges. Indeed every consecutive edge's ideal difference is the singleton second-column top cell (2,j), so the exact ordinary prescribed-first-edge cup rank is two. Any turn into such an edge must be a cap: a cup turn would extend an actual two-edge cup with that prescribed first edge to a forbidden four-point cup. This proves all its internal cap turns, and all its edges are B because it lies in L.

Now append z to this genuine b-edge Bcap. Its last edge U->z is B, since U belongs to L. The anchor hypothesis ensures the joining turn is cap. We have constructed a Bcap of b+1 edges, contradicting the original rotated cup budget. Thus |Q| cannot equal F, and |P|=1+|Q|<=F.

## Scope

Both endpoint conditions are actual ordinary triangle conditions and require no affine reorientation, symbolic relaxation, or enumeration. The proof covers every b,K in the stated sector regime, including portions of the previously outstanding initial-wide / single-chord geometry. It does not claim that either endpoint must always be an anchor: actual no-four-cup stocks can have a real two-edge cup at both extremes. That remaining configuration must still be addressed for a fully independent unrestricted elementary proof.
