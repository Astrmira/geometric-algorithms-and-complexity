# Exact weighted partial owner coverage over verified Whitney twist trees by a general matching boundary gadget

## 1. Scope and actual graph representation

Use the preceding verified graph realization and tree of vertex bags with running intersection, adhesions of size at most two, actual factor-clique homes and independently declared allowable Whitney attachment swaps. Its actual labelled cut code and affine source factor interpretation are invariant under each verified twist, with the explicit child-potential complement map and final re-verification as already proved. Here we optimize the actual PARTIAL owner-SDR coverage rather than only full feasibility. This is exact over the particular verified twist family, not necessarily all graphic realizations.

Give each true latent NAE factor i a specified nonnegative weight w_i for being represented by one distinct incident latent owner vertex. Unit weights maximize number of represented factors and minimize ordinary matching deficiency d. Owner weight is not necessarily true MaxSAT cost: unequal original complementary row phase weights and actual bad-sink count have their separate caveats. One may use priority weights to insist lexicographically on more important factor classes when desired, but the DP itself permits arbitrary factors to remain unmatched. No mandatory-match constraints requiring infeasible empty boundary masks are hidden.

## 2. Exact boundary table

For a rooted bag t with parent adhesion B_t, define F_t(M) for each subset M⊆B_t as the maximum total weight of partial owner assignment for all actual factors HOMED in that subtree, with these rules:

- every private subtree vertex available;
- parent boundary vertices in M allowed to be used, those not in M forbidden;
- arbitrary unmatched factors allowed (weight zero);
- all declared internal twists below t allowed, not yet t's own attachment swap.

The value meaning is **allowed subset**, not necessarily exact used vertices. Store a genuine maximizing witness. Every table entry is finite because matching no factors is allowed. F_t is monotone in M, since allowing more boundary vertices cannot invalidate a witness. For a child c with a twistable two-vertex attachment P={u,v}, define its parent-coordinate table
    F'_c(M)=max(F_c(M),F_c(swap(M))),
and retain the maximizing orientation; if no twist is allowed set F'_c=F_c. For singleton/empty attachments no nontrivial swap. Child table values already include all its true factor weights in its own subtree, so they must not be counted again as local rows. Actual factor owner IDs are preserved through chart changes.

## 3. Exact ordinary weighted GENERAL matching parent gadget

For a parent t and a mask M of its own parent boundary, form a finite general graph matching instance as follows.

Right/actual vertices are the actual local bag vertices, excluding any unavailable parent-boundary vertices B_t\M. For each locally homed actual factor add one distinct auxiliary node, adjacent to each of its available true clique vertices by an edge of weight w_i. Selecting such an edge means that factor receives that true owner; these auxiliary nodes are optimization devices only, not source vertices or factors.

Add each child c's baseline F'_c(∅) as a constant to the objective, independent of the matching. To model the additional weight from allowing boundary vertices:
- if its adhesion empty, add no edge;
- if a singleton {u}, introduce one child dummy node adjacent to u with weight F'_c({u})-F'_c(∅), only if u is available;
- if its adhesion P={u,v}, introduce ONE child dummy node with edges to available u and v of respective weights F'_c({u})-F'_c(∅) and F'_c({v})-F'_c(∅). Also add one genuine matching edge directly BETWEEN u,v (with this child ID) of weight F'_c({u,v})-F'_c(∅), only if both endpoints available.

All these increments nonnegative by monotonicity. This pair edge is a general graph matching edge, not a bipartite demand node. It consumes both actual boundary vertices simultaneously. Selecting it is incompatible with this same child's singleton dummy edges because both their endpoints already matched; selecting a singleton dummy edge also forbids the other singleton because they share the one dummy. Thus the exact local choices for this child are: no boundary, u, v, or the pair, with precisely the required table gain. There is NO assumption that table gains are additive, concave, or submodular after maximizing over internal twists. A selected pair mask may permit a child witness using only one or none of those vertices (allowed-mask meaning); reserving both is harmless and retained as its chosen capacity option. A forbidden/unavailable endpoint simply omits the corresponding options. Distinct children may give parallel pair edges between the same actual boundary vertices; keep their actual child IDs, or retain a maximum-weight one with its witnessing child pointer since a matching can use at most one such edge. All other children still contribute their empty-mask baseline.

Compute maximum-weight ordinary general graph matching (classical polynomial weighted matching backend; not a new matching algorithm). Sum its value plus all child baselines. This is exactly F_t(M).

**Sufficiency:** from selected matching edges, take local factors whose auxiliary nodes matched and give them the indicated vertices. For each child read its one exact mask choice (none/singleton/pair), select the stored maximizing F'_c witness and its attachment orientation. That witness uses only the reserved endpoints, possibly fewer. Child private subtree vertices are disjoint and separate by the verified running-intersection property. Thus all these partial owners combine with no conflict, with exactly the matching-plus-baselines objective. Internal twists are independent by the verified tree attachment model.

**Necessity:** take any feasible partial owner assignment in the parent subtree with allowed twists. For each child record its ACTUALLY used shared boundary subset P_c in parent local coordinates. The actual child weight is at most F'_c(P_c). Map P_c to its corresponding none/singleton/pair edge choice. The P_c are disjoint from each other and all actual local owners. Together with local factor-to-owner matching edges these form an ordinary local matching of weight plus baselines at least the given feasible assignment's weight. Thus no larger matching value is a false overestimate (sufficiency), and no actual optimum is missed. Induct from leaves to root.

Compute at most four maximum-weight matching tables per bag, root empty mask. All local weighted general matching instances have polynomial size in true bag vertices, home factors and children; nonnegative rational actual factor weights handled exactly by standard bit-complexity weighted matching. Store selected child edge IDs/masks and orientation pointers, recursively reconstruct the actual twist choices and owner assignment. Verify every actual represented factor's selected owner vertex and uniqueness, recompute actual twisted labelled cut rowspace and signed affine factor projection, then invoke its separately verified C3 owner witness/even-cycle solver on the matched subset. No need to enumerate combinations of local twists.

## 4. Strict improvement context and deficiency interpretation

The preceding eight-factor strict source control already has full direct maximum owner matching size seven on the initial graphic realization, but size eight on the verified twist realization. Under unit weights the exact weighted DP above returns eight (deficiency zero), recovering the same true gain while now also handling arbitrary deficient examples. Root independently enumerated all labelled cut words and original/after signed NAE truth for that example, confirming actual cut-code equality and matching size seven to eight. No extra synthetic stock run necessary.

For the mixed XOR/OR/NAE physical source parser, let m_F be the number of actual retained factor regions. Unit DP gives minimum d=m_F−R over this verified twist family, where R its maximum matched owner count. The actual C3 solver on the matched subset gives bad-sink count L for that chosen representation and matching, and true consistent physical defect upper L+d. Any independently verified disjoint physical supporting W_C row sets yield the previous actual lower L (or weighted packing bound), even cheating on hard XORs. This acquisition optimizes d (or chosen representation weights), **not L**, and does not claim to minimize L+d or true physical OPT_{phys} for deficient cases. If full owner matching d=0, previous exact disjoint-lower criterion can close the actual physical objective; if d>0, exact only the owner-coverage objective is optimized. Different owner matches/twists can change the matched subset and its L. Strategic W-only parity bank still has no true original physical lower unless separately supported by actual rows.

This is the promised exact partial weighted extension beyond the earlier minimum-boundary-demand full-feasibility table. Standard weighted matching used as backend; the actual child singleton/pair alternatives and twist-aware allowed-mask combination are the substantive tree composition. No general all-representations optimization or generic NP claim.
