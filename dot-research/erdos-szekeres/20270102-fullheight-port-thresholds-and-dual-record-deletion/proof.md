# Exact ordered fullheight ports and dual rank-record deletion

This returns to the original zero-slack signed sector numerical obstruction. It gives a genuine interval-structured incidence graph for mixed rotated-cup anchors and an alternative deletion that complements the earlier cap-only record deletion. A joint deletion of the required size is not yet proved.

Use ordinary cup maximum two edges, negative-only cup maximum one edge, rotated cup maximum b>=2, true convex maximum <=K. Let h(p) be the actual pure-B outgoing cap maximum, and call a label fullheight if h=b. Let I(p) be its exact ordinary incoming ideal, with column heights (r,k), using the rectangle [2] x [K-1]. An incoming cell asserts a common **last edge** supporting its ordinary cup and cap ranks. Incoming rank separation gives pairwise distinct ideals and puts an edge's exact incoming rank in I(later) minus I(earlier). All uses below refer to the actual full stock.

## 1. Every predecessor of a fullheight root gives a common-first-edge cup2

Fix a fullheight label a and any earlier point u. Choose a true b-edge Bcap starting a and let z be its second vertex. If u->a is C, triangle u,a,z is a cup automatically. If u->a is B, that turn cannot be cap because it would prepend u to the witnessed Bcap of b edges and exceed the rotated budget. Hence it is again cup. Consequently every incoming edge u->a supports an actual ordinary outgoing cup2 (using a's genuine Bcap witness).

No two-edge cup can end at a, since its last edge into a could be followed by the just-witnessed outgoing cup2 to give a forbidden four-point cup. Thus a is a cap-only record, I(a)=(r,0), and every earlier label has strictly lower incoming cap cardinality than a, since a may append to its incoming cap. Also a has no C successor: that edge would extend the rotated b-cup obtained by reversing a full Bcap.

For any two fullheight roots a_i<a_j in x, the actual edge a_i->a_j is B (a_i has no C successor) and supports outgoing cup2 by the previous argument applied to a_j. Every preceding turn into this edge must be cap, else it extends that cup2. In particular the fullheight roots form a true Bcap; every fullheight root except possibly the last is wide (its B-edge followed by the first edge of the next root's Bcap gives Bcup2), and every earlier point before such a root is B-related to it and wide. Hence all fullheight roots except possibly the last belong to the initial wide separating bank, as observed in the earlier record reduction.

## 2. Decreasing geometric threshold lines

For every fullheight root a_i that is not the very first x-label define

    m_i=max_{u<a_i} slope(u,a_i),
    g_i(x)=a_i.y + m_i (x-a_i.x).

These maximum slopes exist over actual earlier labels. For two such roots a_i<a_j, one has strictly

    m_j < m_i,    g_j(x)<g_i(x) for all x>=a_j.x.

Indeed every earlier t<a_i has t,a_i,a_j a strict cap (the edge a_i->a_j supports outgoing cup2), so slope(a_i,a_j)<slope(t,a_i). Hence slope(a_i,a_j)<m_i and g_i(a_j.x)>a_j.y=g_j(a_j.x). For any u<a_i, the same cap implies by weighted averaging slope(u,a_j)<slope(u,a_i)<=m_i. For a_i<u<a_j, the edge u->a_j supports outgoing cup2 by section 1, so triangle a_i,u,a_j is cap; weighted averaging gives slope(u,a_j)<slope(a_i,a_j)<m_i. The case u=a_i is already covered. Taking the maximum over u<a_j yields m_j<m_i, and the asserted line dominance follows.

## 3. Real ports and their nested neighborhoods

Call a port a label p with actual h(p)=b-1 and I(p)=(r,1), without requiring that it itself has a C successor.

For a nonfirst-x fullheight root a_i strictly before a port p, the following are equivalent:

    (i)  the edge a_i->p supports an actual incoming ordinary cup2;
    (ii) its exact incoming cap rank is one;
    (iii) p.y>g_i(p.x).

In this situation the edge is B and supports prepending to every actual Bcap starting p; thus it is a first edge of a genuine b-edge Bcap from a_i.

For proof, (i) implies (ii) since the incoming ideal I(p) has second column height exactly one. Given that a_i has at least one predecessor, (ii) means every t,a_i,p is cup and hence an incoming cup2 actually exists. The cup inequalities say slope(a_i,p)>slope(t,a_i) for every such t, which is exactly (iii). The edge is B since a_i is a fullheight root with no C successor and p is later. Any cup turn starting with it would concatenate to the actual preceding two-edge cup in (i), creating a forbidden four-point cup. Consequently every joining turn into an actual Bcap from p is cap, giving the promised fullheight witness.

Defining the root-port graph by this genuine incidence, section 2 shows that for each port, its adjacent roots are a suffix of the nonfirst-x fullheight roots that precede it (possibly empty in an arbitrary prescribed subset, but see below). Indeed once p exceeds an earlier root's line, it exceeds every later such root's line evaluated at p.x.

There is also interval structure on the port side. All labels with I=(r,1) form a strict cap in their x order: by incoming-rank separation any edge between two of them increases the first column height r and has incoming exact cup rank one, since only first-column cells are available in the later ideal minus the earlier. Thus any turn ending such an edge is cap. Ports are a subchain of this actual concave chain. The ports strictly above the affine line g_i form one contiguous interval in port x order (the positive superlevel set of a piecewise-linear concave function minus an affine function is an interval). Further restricting to x>a_i.x still yields an interval. Consequently the graph is doubly interval-structured, with ordered threshold nesting as just proved, not an arbitrary matching instance.

Every port of the full stock has at least one adjacent root: choose the actual last edge a->p of a prescribed incoming cup2 witness. Its final edge is B, since B->C and C->C cannot be cup turns. No four-point cup permits a cup turn into a Bcap from p. Its prepend therefore gives a true b-edge Bcap from a, and the earlier cup witness guarantees a is not first x. This is exactly an adjacent root.

## 4. Successors of a full Bcap or of a longest ordinary cap

Every true full Bcap of b edges from a nonfirst-x root a has second point p a port as in section 3. To see it, any earlier t gives t,a,p cup: if t->a is C this is automatic, and if B the opposite cap turn would prepend to the witnessed full Bcap. Thus the edge a->p (which is B) supports incoming cup2. Its actual Bheight satisfies h(p)>=b-1 by the witnessed suffix. If h(p)=b, prepend a to a full Bcap of p: the joining turn must be cap by avoidance of four-point cup (the actual incoming cup2 into p is already witnessed). This exceeds b. Hence h(p)=b-1. Also I(p) cannot contain a second-column cell of height two: a common incoming cup2 and two-edge cap with that last edge could concatenate to the (b-1)-edge Bcap from p, giving a forbidden cup of three edges if the joining turn is cup, or a Bcap of b+1 edges if cap. The incoming last edge is B because it ends a cup2, and hence the incoming cap is entirely B (no cap changes C to B). Thus the second column has exactly height one, as required.

Now specialize to zero slack K=b+2. For any actual K-cap starting at a label a that is not first x, its second point p satisfies I(p)=(r,1), even if the cap is not pure B. Every t<a gives t,a,p cup, since otherwise prepend t to a K-cap and exceed K. Thus I(p) contains a second-column cell. The suffix from p is an actual ordinary cap of b edges. If I(p) contained the cell (cup=2,cap=2), take its common-last-edge witnesses. A joining cup turn with the suffix's first edge extends the incoming cup2 to three edges; a cap turn concatenates to the b-edge suffix to give b+2 cap edges. Both impossible under cup bound two and ordinary cap bound K-1=b+1. Hence I(p)'s secondcolumn is exactly one. This argument applies even if p is an original high/top label.

## 5. Dual record deletion and its real remaining obstruction

Still at K=b+2, let T1 be all global labels with I=(r,1), 1<=r<=b+1, hence |T1|<=b+1. Let a0 be the first x label, whose incoming ideal is empty.

Deleting T1 union {a0} kills **every original K-cap and every original pure b-edge Bcap**. Any such cap starting at a0 is hit there. For any other source, its second label belongs to T1 by section 4. This is independent of how many K-caps or Bcaps share each source.

A maximal mixed rotated b-cup consists of the reversal of a pure Bcap of b-1 edges from a label p followed by a C successor. Its starting Bheight is exactly b-1 because of the C successor. If I(p) has positive second column, the same actual incoming-cell/complement argument as section 4 forces that height to be exactly one, so p belongs to the deleted T1. Thus the only surviving potential rotated-budget failures under this dual deletion are mixed roots of cap-only record type I=(r,0). This is complementary to the previous T0 cap-only-record deletion (central-source-record-deletion-reduction.md), which killed maximum caps and pure Bcaps but left only I=(r,1) mixed anchors.

The dual set has size at most b+2, and at most b+1 if at least one possible T1 ideal is unoccupied. The target central binomial difference from b,K to b-1,K-1 is b+1. Hence the latter case has the right cardinality budget **provided** one can also eliminate all the remaining I=(r,0) mixed anchors without spending additional unmatched labels. That further representative choice is not yet proved. The deleted-first provision is essential in the stated argument, and T1 must include possible high row labels, not only low ones.

The exact port threshold graph in sections 2–3 may be useful for such an alternating representative or matching argument. Its real interval structure does not automatically prove a suitable Hall condition or eliminate T0 mixed anchors. No complete unrestricted central sector bound is claimed from these partial reductions.
