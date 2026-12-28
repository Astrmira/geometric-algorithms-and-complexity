# Incremental exact shared-dual cost of adding one subspace to a fixed bank

2026-12-28 Graph–C3. Pure finite-dimensional addendum to C3's established intrinsic shared dual Z_* identity and our exact private cap deficit criterion. Given an already measured family, computes the exact shared-rank cost of adding one specified candidate from its overlap projections. No generic greedy optimality or favorable bank claim.

Let E be finite-dimensional over F2 (proof any field), U_1,…,U_h supplied subspaces. Let Z0 be their intrinsic minimum shared quotient-directness subspace from C3:
 Z0=Σ_i (U_i∩Σ_{j≠i}U_j).
Every shared space making old quotient images direct must contain Z0. In particular the minimum shared space of any extended family also contains Z0, because its feasibility includes the old family.

Pass to E'=E/Z0. The old private quotient subspaces V_i=(U_i+Z0)/Z0 are mutually direct. Let V=⊕_i V_i with canonical coordinate projections π_i:V→V_i. For a new specified subspace U≤E define U'=(U+Z0)/Z0 and overlap W=U'∩V. Then the extended family's EXACT minimum shared quotient in E' is
 Z_new' = ⊕_{i=1}^h π_i(W).
Consequently its exact total minimum shared dimension is
 dim Z_new = dim Z0 + Σ_i dim π_i(W).

Proof: use C3 intrinsic overlap identity on the quotient family V_1,…,V_h,U'. The new item's overlap with all old ones is W. For each old item i,
 V_i ∩ (U'+Σ_{j≠i} V_j) = π_i(W).
Indeed if v_i=u'+sum of other components, then u' lies in V as well as U', hence W, and its i-projection is v_i. Conversely for u'∈W, its i-projection equals u' minus its other components, hence lies in that intersection. Their collective sum is ⊕π_i(W) (old V_i direct), and it already contains W. Thus quotient minimum is exactly as displayed. Since Z0 mandatory, preimage of this quotient minimum is the actual whole extended family's minimum, not merely a bound from a particular chosen lift.

The resulting private dimensions are also exact:
 old item i retains dim V_i−dim π_i(W),
 new item retains dim U'−dim W.
For the new item, U'∩Z_new'=W because Z_new'⊂V and contains W; for old ones use directness. Every quantity is mechanically obtainable by Gaussian elimination: quotient basis, intersection W, direct-sum coordinates, ranks of its projections. No new arbitrary subspace optimizer.

This may evaluate candidate additions under a small shared-budget cap. But incremental cost is NOT generally dim W: a one-dimensional overlap spanning nonzero coordinates in h independent old private lines has all h nonzero projection ranks, hence added shared cost h. Explicit example add span(e_1+…+e_h) to old coordinate lines. This is the same sharp circuit mechanism as the prior deficiency obstruction. Conversely overlap in just one block has added cost exactly dim W. Thus projection geometry, not overlap dimension alone, determines the exact marginal cost.

The formula more generally holds relative to ANY supplied Z0 making old quotient images direct, if the question is minimum shared EXTENSION constrained to contain that chosen Z0. If Z0 included extra private rank-cutting directions, unrestricted minimum for new family might choose to discard some of those; do not conflate the two. One may additionally impose the prior exact per-item private rank caps after the new intrinsic quotient, but if old local cap-subspaces were chosen noncanonically they may affect future overlaps. No greedy-optimal bank acquisition or hereditary low shared rank follows.
