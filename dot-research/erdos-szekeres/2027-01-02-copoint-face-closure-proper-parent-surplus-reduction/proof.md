# Exact proper-parent surplus identity and face-closed reduction

## 1. Arbitrary macro scope

Let C be any finite directed macro class system on roots v, with classes C[v,w]∈{0,1,2} for distinct roots and C[v,w]≠C[w,v]. This condition holds for all pair-generic actual tropical macros (argmax/argmin of distinct coordinate differences), and for the established common weak-order rank systems. In fact the proof below needs only this opposite-class inequality, no transitivity or realizability of the macro. Where the statement is applied to actual geometry, the earlier strict-rank assumptions guarantee that condition.

Each D_v is a nonempty compact nonnegative downward body in three coordinates, or a finite nonnegative integer downward set. Include the origin as usual. Let F_C(D) denote the exact face-union parent: select a subset of roots and sum child vectors, requiring that every selected child's coordinate C[v,w] vanish for every other selected w. One may omit zero summands without loss. Define the **proper parent** P0(D) by the same rule, with the additional restriction that each contributing child vector lies in at least one coordinate-zero face (has at most two positive coordinates).

Define the pairwise-face closure
E_v = {x∈R_+³: x with coordinate r zeroed belongs to D_v for each r=0,1,2}.
In the integer version restrict x to the integer lattice. This is a compact nonnegative downward set (it is a closed intersection and bounded by original coordinate widths), contains D_v, and has *exactly* the same three coordinate-zero faces and axis intervals. Indeed if a coordinate of x is zero and x∈E_v, the test zeroing that same coordinate implies x∈D_v. The converse follows from downwardness. Thus P0(E)=P0(D), write it simply P0.

## 2. Exact decomposition and multiplicity localization

If a feasible contributing child v has three positive coordinates, then no distinct selected root can coexist: such a root w would force its coordinate C[v,w] to zero, a contradiction. Hence any feasible full-parent witness either uses only proper-face child vectors, or has one full-positive child alone. Conversely all proper-parent and individual child vectors are feasible. Therefore

F_C(D)=P0∪⋃_v D_v,
F_C(E)=P0∪⋃_v E_v.

For distinct roots u,v let i=C[u,v] and j=C[v,u], with i≠j. If x∈E_u∩E_v, the vector obtained by zeroing x_i lies in the proper face of D_u, and the pure coordinate-i vector x_i e_i lies in D_v (its axis interval is unchanged). Since i≠j, this pure axis vector obeys the face restriction imposed at v by u. These vectors sum exactly to x and satisfy both mutual masks. Their contributions use at most two positive coordinates each, so x∈P0. This is a direct actual feasible witness, not a bound.

Thus outside P0 the sets E_v are pairwise disjoint, and likewise the D_v. In particular every duplicated child count point must lie in P0. For any fixed nonnegative measure μ on the domain (finite count on positive integer triples, Lebesgue volume, weighted density, or restriction of either to a measurable region) with all terms finite, disjointness outside P0 gives the exact identities

μ(F_C(D))−Σ_v μ(D_v) = μ(P0)−Σ_v μ(D_v∩P0),
μ(F_C(E))−Σ_v μ(E_v) = μ(P0)−Σ_v μ(E_v∩P0).

Since D_v⊂E_v, the first surplus is at least the second. More precisely their difference equals Σ_v μ((E_v\D_v)∩P0). Equivalently the parent-volume increase from closing all child faces is the sum of the added child volumes *outside* the proper parent, where they cannot overlap.

Consequently the arbitrary-child count/volume superadditivity conjecture can be reduced without loss to **pairwise-face-closed children** E_v. This is an exact structural reduction; it is not a proof of the remaining inequality. The same reduction applies simultaneously to the stronger upper-set-measure dominance inequalities: for any upward subset U of the integer count space, use μ equal to counting restricted to U. If the parent of all E_v satisfies every corresponding Hall count inequality then the parent of the original D_v does as well. In the continuous setting the same holds for any nonnegative measurable weight/density; no assertion of a continuous transport map follows merely from finite controls.

A useful equivalent formulation for face-closed children is to prove the proper-parent payment
Σ_v μ(E_v∩P0)≤μ(P0).
Outside P0 no payment is needed because roots' bodies are already disjoint. The unproved global problem is precisely how to compensate overlaps of the face-determined bodies *inside* the proper-parent union. This removes arbitrary 3D interior variation as an independent difficulty.

## 3. Why the hypothesis matters

If C[u,v]=C[v,u]=i, the pairwise overlap argument can fail, because neither selected child can supply the i-th coordinate in their joint contribution. With two identical unit-box children and symmetric forbidden role i, the proper parent has no positive triple from their joint selection; each child's own proper faces also have no positive triple, while both E_u and E_v contain (1,1,1). Their intersection is therefore not contained in P0. The distinct opposite-class constraint is essential. By contrast the full-triple-alone decomposition uses only that each distinct other root imposes some forbidden coordinate, not cyclic orientation or strict rank.

## 4. Exact replay

Run node check.js; compare structural JSON with control.json. For random actual macros and arbitrary finite downward children with small widths, compute the entire proper parent by exact subset/mask face union, the full parent both before and after explicit integer pairwise-face closure, and compare the exact set identities/projection faces. Check the surplus identities for ordinary counting and several independent upper orthants/weighted densities in each case. Also check the explicit symmetric-class counterexample. Proof applies to arbitrary sizes and compact downward sets, regardless of finite controls.
