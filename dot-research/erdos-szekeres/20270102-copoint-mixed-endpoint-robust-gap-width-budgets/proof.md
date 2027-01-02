# Strong robust gap, arbitrary direction, and mean-width budgets from mixed-role endpoint trees

## 1. Setup and arbitrary mixed choices

Assume a hypothetical smallest unit counterexample with n actual strict-stage roots, V=n−1 original compatible slots, and its previously proved simultaneous endpoint-support inequality. Fix any one rolewise IN/OUT convention vector (one choice per role, fixed over the slot family). For each slot t and role r write H_(t,r) for the corresponding endpoint-restricted canonical root set. These sets have maximum the specified actual endpoint and their global F-cover/star graphs are connected.

The earlier theorem says that for ANY independent role selection c(t) for the slots, we can choose one actual star (or full-stock F-cover) edge within each H_(t,c(t)) forming a spanning tree on all actual roots. This is not an arbitrary independent endpoint (IN/OUT) selection per slot.

## 2. Robust gap Hall for every vertex order

Give the n roots any distinct real scalar values φ(x), and order them z_1<...<z_n. For a slot t, role r, let Γ_(t,r) be the set of consecutive root-score gaps wholly contained in the scalar span [min_(x∈H)φ(x), max_(x∈H)φ(x)]. This is an interval of gap indices, nonempty because H has at least two roots in a smallest counterexample.

For ANY subset G of the n−1 consecutive gaps (not necessarily contiguous),

    #{slots t : Γ_(t,r) intersects G for EVERY r} >= |G|.

Proof. For each slot not satisfying the displayed all-role property, choose a role whose scalar span avoids G; at the other slots choose any role. By the mixed-role tree theorem there is a representative spanning tree. Each tree edge's scalar span is contained in that slot's chosen Γ. By the proven tree-to-gaps Hall theorem, there is a perfect allocation of the n−1 distinct consecutive gaps to the n−1 tree edges, each allocated gap inside that edge span. For completeness, any subfamily of forest edges has union of its gap intervals split into consecutive index blocks; a block of k gaps has k+1 consecutive vertices and supports at most k forest edges. Thus Hall gives the allocation. Every allocated gap in G must belong to a slot whose chosen Γ hits G. By the choices of roles these are precisely the unanimous slots; all |G| allocated gaps use distinct slots. This proves the robust statement.

The argument applies to any distinct scalar vertex order, in particular any generic ordinary linear projection direction and each of the three actual stage score orders.

## 3. Genuine full-gap coverage inside actual cut projections

For one actual stage s_r, choose the fixed endpoint conventions to be IN in role r and OUT in role r−1 (the third role arbitrary). Write the true slot-cut projection endpoints as

    A_r(t)=max(lo_r,−hi_(r+1)−hi_(r+2)),
    B_r(t)=min(hi_r,−lo_(r+1)−lo_(r+2)),

so the projection of B_t is exactly [A_r,B_r].

The role-r IN set has all stage-r root scores in [A_r,hi_r], and the role-(r−1) OUT set has all stage-r root scores in [lo_r,B_r], by the defining canonical and endpoint inequalities. Thus if a stage-r gap belongs to both of those H spans, it is wholly contained in the true intersection [A_r,B_r].

Apply robust gap Hall to the singleton G={g}. Some slot has its gap g in all three permitted spans; in particular the two indicated spans contain g. Hence EVERY actual consecutive stage gap is wholly contained in the TRUE cut-plane projection of at least one actual compatible slot. This improves the older conclusion of separately covered gap points from separate IN and OUT matches.

It does not assert a perfect assignment of all gaps wholly contained in the true projection intervals, and does not synchronize gap choices across three stages into simultaneous zero-sum points. Robust Hall counts each span separately hitting a target subset, which may yield different gaps when that target has more than one member.

## 4. Weighted gap budget and arbitrary ordinary direction width

For any nonnegative weights p_g on the consecutive gaps of a scalar order, choose at each slot the role minimizing Σ_(g∈Γ_(t,r)) p_g. The representative tree for these choices has a distinct-gap allocation of every gap. Its assigned gap at each slot belongs to the chosen Γ. Thus

    Σ_t min_r Σ_(g∈Γ_(t,r)) p_g  >=  Σ_g p_g.

For a linear functional φ(x)=u·x on the actual plane, choose gap weights equal to the actual consecutive projection differences (if all are distinct). The inner sum then equals the directional width w_u(H_(t,r)), and total gap sum equals the directional width w_u(S). Thus

    Σ_t min_r w_u(H_(t,r)) >= w_u(S).

This holds for every direction, including projection ties, by continuity; alternatively choose the role minimizing width directly and use the path in the representative tree connecting a minimum-projection root to a maximum-projection root. The projection difference of the path is at most the sum of its absolute edge projections, hence at most the sum of all chosen-role widths. The same argument therefore needs no unique projection order for the width statement.

Writing ordinary Euclidean unit direction as u_θ=(cos θ,sin θ), and normalizing mean width as

    W(A) = (1/(2π))∫_0^(2π) w_(u_θ)(A) dθ,

we obtain the exact necessary inequalities

    W(S) <= Σ_t (1/(2π))∫ min_r w_(u_θ)(H_(t,r)) dθ
         <= Σ_t min_r W(H_(t,r)).

Mean width here is that of the ordinary convex hull of the finite set in the original actual plane; no Euclidean invariance under an arbitrary projective stage chart is assumed. This is a direct geometric budget from the representative-tree theorem. It is compatible with the mean-width viewpoint of Euclidean tensor geometry elsewhere, but is not a new transfer of any particular asymptotic tensor-spectrum price theorem.

More generally, for any nonnegative physical edge costs one may bound the minimum spanning-tree cost on the complete root graph by the sum over slots of the minimum across roles of the maximum edge cost in its chosen connected actual star/cover graph. Choose those minimizing roles and their representative tree. Cut metrics of partitions recover the earlier simultaneous k−1 crossing-slot constraint. No external tensor result is needed for these inequalities.

## 5. Essential scope: complete compatible family, not an arbitrary slot subfamily

The above conditions, even all mixed-role tree inequalities together, do NOT by themselves contradict n−1 slots for an arbitrary subfamily. Here is an exact guard using the genuine six-root fully redundant stock

    (21482,78896),(67630,84314),(95059,47964),
    (33227,9747),(752,33259),(87710,27099).

The full original slot count is eight. All the relevant critical arcs are loops. In root-index order, these FIVE actual compatible triples of loop labels form a strict subfamily:

    (5,1,4), (5,1,3), (5,0,4), (2,1,3), (2,0,4).

They have exactly n−1 members and satisfy the simultaneous endpoint hyperforest inequalities for all 63 nonempty root subsets and all eight convention vectors. The checker reconstructs the actual canonical endpoint sets, verifies each such g(Z)<=|Z|−1, and also directly checks 6,944 robust gap Hall inequalities across 28 realized scalar orders (three stage orders included), all eight endpoint conventions and every nonempty gap subset. Consequently the abstract representative tree and width budgets are consistent on this noncomplete family. Its actual full stock remains volume eight, not five. It is neither a direct-count counterexample nor a claim that its unselected triples may be discarded.

Thus any final contradiction must use the fact that the true volume counts the COMPLETE Cartesian arc product restricted by actual compatibility, or additional genuine geometry of the complete fiber families. It cannot follow merely from the abstract tree/width conditions that also hold for this deliberately incomplete subfamily.
