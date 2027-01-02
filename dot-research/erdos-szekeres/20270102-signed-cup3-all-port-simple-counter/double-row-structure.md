# Low K-only ports: exact double-row budget and earliest-endpoint structure

This is another concrete restriction on the original zero-slack signed sector K=b+2, following the high-port gap and critical cover results. It concerns the only source of duplicate low-row cost in the simple deletion, not a full proof of the general matching budget.

Let the critical eligible T1 ports be those with I=(r,1) and either a true b-edge ordinary outgoing cap (Kport) or actual h=b-1 (Bport). Let mixed roots be labels with h=b-1 and a C successor. The simple all-eligible deletion consists of all eligible T1 ports, all mixed roots, and the first x label a0. It always hits all maximum ordinary caps, full Bcaps and mixed rotated cups for the reasons proved in the critical-source graph theorem.

In a given low incoming-cap row c=r+1, mixed roots are unique if present: equal-c row edges are L and B, hence actual Bheights strictly decrease. There is at most one eligible port P_r by incoming rank separation. The only way the simple deletion can select two labels in the same low row is that its mixed root is A_r=(r,0) and its distinct eligible port P_r=(r,1) is K-only. Indeed a mixed root has incoming secondheight at most one, and if it occupies P_r it is itself the sole Bport. If it occupies A_r, ideal containment forces A_r before P_r; the exact incoming rank of their edge is the singleton secondcolumn cell (2,1), so it supports incoming cup2 and is an L B edge. If P_r were Bport, prepending A_r to its Bcap gives h(A_r)>=b, contradictory to the mixed root height b-1. Thus the other eligible port must be K-only.

Call this a double row. Let d2 count double rows, e0 count low rows with no selected label, and h1 indicate the high T1 eligible port (there is at most one, and no high mixed root). Then the exact simple-deletion size is

    b+1 + d2 + h1 - e0.

Row one includes only the first label, so contributes once regardless of its own root type. This is a useful bookkeeping identity, not a proved inequality d2+h1<=e0 in general. In particular if there is neither a double row nor high eligible port, the simple deletion has the desired size <=b+1, whether low K-only ports occur or not.

## 1. Every maximal suffix from a double-row port has the same earliest top endpoint

Let t=A_r be its mixed root and p=P_r the associated K-only port. The actual L edge t->p prepends to every true b-edge ordinary cap starting at p, giving a K-cap starting t. A K-cap source with a C successor can never end at a non-first top label: every source of a K-cap ending after the earliest top is a suffix y-minimum and has no C successor (nonfirst-top-source-initial-bank-reduction.md).

Thus every such b-edge outgoing cap from p ends at the **same** earliest original top label q. Moreover q.y<t.y: if q were above t, any C successor w of t would either be after q and give a cap extension, or be between t,q and give C-B lower cup t,w,q. Either contradicts the true convex bound. All labels are in strict y position. In particular t->q is itself C.

In fact q is the unique minimum-y label of the whole x-suffix after t: any other later label lower than q would be after q and extend the K-cap by C, or between t,q and form that same C-B lower cup. This applies to any K-cap source with a C successor, not just double-row t. It says the actual suffix minimum, not merely the cap rank of the endpoint, is pinned.

Every critical source incident to this K-only port therefore starts a genuine K-cap ending at q (prepend any one of its actual maximal suffixes). A fullheight source u incident to p must be strictly before t: it has no C out hence u.y<q.y<t.y, and if t<u<p then triangle t,u,q is a C-B lower cup for the K-cap starting t. Thus fullheight incidences to a double row only go forward in incoming-record rank, in agreement with the earlier implication-graph restriction.

More generally if an unforced critical source u after t is incident to p, then u.y>q.y: were it below q, the same C-B lower triangle would arise. It therefore has a C successor q, and since it is unforced in the mandatory-mixed sense, its actual h is <=b-2 (fullheight b is impossible with a C successor). Consequently a backward edge into a double row cannot come from an unforced fullheight or height-(b-1) root; it must come from an ordinary critical K-source of smaller actual Bheight.

## 2. Critical source order

For clarity, the union of K-cap sources and fullheight Bcap sources has the same actual cap-only record and wide/nonwide order structure. Every earlier edge u->a into a nonfirst critical source a supports an outgoing cup2 by its true maximal chain, with final edge B. If a later critical a is wide, an earlier label is B-related to it, and this cup turn makes the earlier label wide too. Thus critical sources consist of a wide initial block followed by a non-wide block; two nonwide sources cannot have a B relation, since the earlier one would start that Bcup2. They are C-related. The entire source sequence is already an actual cap from its cap-only-record property. Wide sources have actual cap-rank upper bound b, and non-wide sources can reach b+1 in the no-high-fullheight model. This is a restriction on the actual geometric root graph, not an assignment of all mixed roots to sources.

## Scope

The exact row-size expression isolates every K-only contribution to the simple deletion offset. The earliest endpoint and source-order restrictions constrain both forward and backward implications at the double rows. However neither the number of such rows nor all their eligible neighbors is yet controlled by empty-row counts; a more flexible minimum-cover selection may be necessary. No general K-only matching budget is claimed.
