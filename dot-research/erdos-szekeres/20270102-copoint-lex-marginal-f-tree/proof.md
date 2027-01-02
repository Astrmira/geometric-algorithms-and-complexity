# Exact marginal ray loss and genuine mixed F-edge trees for every lexicographic role scheme

This proves a stronger least-counterexample structural condition than the earlier augmented-body zero-debt argument. No assumption about the low ideal, disjoint component body volumes, supermodularity of V, or replication of missing cells is used. The original global count remains unresolved by this packet.

Use the established actual degree-cell support C(t,r,j) from per-cell ordinal exit dominance (unit chain tables, additive distinct stage scores). If p=t_r and m is the full role-r height in the old canonical rectangle for t's other two degrees, C consists of roots with end rank >=j and start rank >=p-j+1 in that exact rectangle. The nonempty support group accepts every position j in any true p-chain there. If the target degree cell survives a root deletion, the corresponding actual chain after deletion is contained in the old rectangle, as established by ordinal exit order and monotone canonical cuts.

## 1. Exact height of a positional support

The ordinary role-r chain height of C(t,r,j) is exactly

    h_r(C)=m-p+1.

The old longest m-chain has its consecutive middle segment at positions j,...,m-p+j entirely in C, length m-p+1. Conversely any h-chain in C can be extended by a j-chain ending at its first root and a (p-j+1)-chain starting at its last root. These fragments concatenate strictly in ordinary order; only the deliberately shared endpoints overlap. The resulting length p+h-1 cannot exceed m. This gives the two exact bounds. In particular the whole middle height, not only a selected bridge pair, matters.

## 2. Marginal component losses along this entire degree ray

Let U_i be any disjoint vertex blocks partitioning a superset U of C. Suppose every cross-block pair of roots in C is ordinary role-r comparable, equivalently there is no F_r edge of C between distinct U_i. Then

    h_r(C)=sum_i h_r(C intersect U_i),

because longest subchains from distinct blocks are all pairwise ordinarily comparable and their union is a total ordinary chain (blocks may interleave in the order). The reverse bound follows by restricting any chain to blocks.

Consider now deleting JUST ONE block U_i from S. Let H_i=h_r(C intersect U_i). For any degree p' >= p, if the degree cell with this first coordinate and unchanged other two degrees survives in S minus U_i, its true p'-chain at the new canonical cut lies in the old canonical rectangle, by the same per-cell ordinal dominance (roles b,q fixed). The chain's middle positions j,...,p'-p+j are all in C, and none is in U_i. Thus

    p'-p+1 <= h_r(C minus U_i)
            = m-p+1-H_i.

In particular all H_i highest cells on the old ray (first degrees m-H_i+1,...,m, others fixed) disappear upon deleting U_i. This holds simultaneously for each block's individual deletion, not merely for deletion of their union or for hypothetical augmented bodies. Summing the number of guaranteed disappeared cells over individual block deletions along this ray gives exactly sum_i H_i=m-p+1, its entire length. The same degree cell may disappear under two DIFFERENT deletions; those are separate loss counts, which is appropriate here.

## 3. Disjoint lex rays and the graphic Hall rank condition

Fix ANY priority permutation of the three roles. For every non-base degree cell select the first role in this priority whose degree is >=2. For the base (1,1,1) select the LAST-priority role. Within every selected role choose ANY chain position j independently at each cell, as permitted by that degree. Form a family J of any selected cells. Let U be the union of their supports, and H be the ordinary undirected graph on U containing every F_r-comparable pair in the support of each cell of J, using that cell's chosen role. Let U_1,...,U_b be its connected components. Inside each selected support, cross-component pairs are ordinary-comparable in THAT selected role, by definition of the graph components and general-position stage comparisons. Thus Sections 1--2 apply to every chosen support.

From J form R, the union of full selected-axis rays, from each cell up to its old canonical height. The priority rule partitions the whole degree body into disjoint slabs: first-priority coordinate>=2; else it equals1 and second-priority>=2; else both equal1 (the remaining last-axis slab includes the base). All chosen rays stay within their slab along exactly one fixed axis. Within each slab, rays of different other coordinates are disjoint. For each fixed ray take the least starting degree p of a selected cell of J: its full suffix through m covers every other suffix on that ray. This partitions R into disjoint actual integer ray segments, each with the support group of that lowest selected cell. The positions in other cells can be arbitrary: no inherited choice or shift assumption is needed.

Apply Section 2 to each disjoint ray and each individual deletion U_i. The guaranteed lost cells for a FIXED deletion are in disjoint rays, hence may be added without any intersection subtraction. Summing over components gives the unconditional exact lower bound

    sum_i [ V(S)-V(S minus U_i) ] >= |R| >= |J|.

In a hypothetical least-cardinality counterexample V(S)=n-1 and every proper nonempty deletion U_i loses at most |U_i|-1. If all components are proper, then

    |J| <= sum_i (|U_i|-1) = |U|-b.

If a component equals S, there is only one component, and its graphic rank n-1 is already at least |J| because there are only n-1 degree cells total. Thus in every case the rank of the graph edge union of an arbitrary J is at least |J| (the rank of the graphic matroid on these actual roots is |U|-b). No deficiency normalization is necessary. The preceding augmented-body positive-debt problem is bypassed entirely for this lex scheme.

By the elementary independent-transversal theorem for a matroid (Rado's theorem, here the graphic matroid), every family of available edge sets indexed by all the degree cells admits distinct independent edges, one per cell, iff every subfamily's edge-union rank is at least its cardinality. The condition just proved holds for every J. The selected independent edge set therefore has exactly n-1 edges on the n actual roots and is a spanning tree. Every edge is a genuine F-comparable pair in its chosen actual support group and selected role. One may use the standard graphic-matroid Rado theorem, or its elementary exchange proof; no real-coordinate straight embedding of this tree is asserted.

This is a **necessary condition for a least counterexample**: every priority permutation, and every independent choice of positions at every degree cell under that scheme, admits the real mixed F tree. It is not a claim of arbitrary role assignment outside the lex priority scheme, nor a direct proof of absence of counterexamples.

## 4. Extreme-root leaf and full non-base-tree consequence

Choose any global extreme root x (minimum or maximum in one stage). It is forced to an endpoint of every chain in each ordinary role (possibly both endpoint restrictions in degenerate extremal patterns). At every non-base cell the lex-selected degree>=2, so choose a chain position excluding x. This may be done independently at all non-base cells. The base group is all S and its chosen role is the last-priority role. By Section 3 the resulting actual F spanning tree has no edge incident to x except the single base-cell edge. Its other n-2 edges form a spanning tree on S minus {x}, respecting the chosen mixed roles and position supports. The base edge must be a real F-comparable pair of its priority role. Root x is a leaf. This is much stronger than merely connected union of the earlier lex support components.

The same proof works for any number of components, including the earlier positive-debt obstruction b>=3, because it charges individual component deletions rather than repeatedly using a single augmented-body corner. Integrating the proof with arbitrary non-lex axis selection would require preventing overlap of selected-axis rays for each deletion; no such extension is claimed here.

## Replay

check.js uses direct integer longest-chain tables and actual cut enumeration, generates every one of the six lex role permutations with arbitrary root position choices, covers random subfamilies and the complete degree family, checks exact support heights, additive heights across actual F-edge graph components, the loss of EACH guaranteed top ray cell after each separate component deletion, the aggregate marginal lower bound, and the extreme-root position exclusion. Minimal-counterexample assumptions are only used in the proof of the graphic-rank implication, never in the replay stocks.

### Elementary independent-edge selection argument
For completeness the required independent-transversal criterion follows by induction on the number of edge groups in a graphic matroid, or any matroid. If there is a nonempty proper tight group family J (edge-union rank=|J|), first choose its independent representatives inductively, and contract that independent set B. Because B spans the union of J, for every subfamily K of the remaining groups the residual union rank is rank(union K + B)-|B| = rank(union K + union J)-|J| >= |K|. Inductively select the remaining representatives in the contraction and lift them. If no nonempty proper family is tight, choose any non-loop element of one group (its singleton union has positive rank), contract it and remove that group; each nonempty remaining family was originally proper and had rank at least |K|+1, so its residual rank is at least |K|. Again induction finishes. Necessity of the rank condition is immediate from independence. Graphic contraction may create parallel edges or loops, which are handled by this ordinary matroid rank argument. It produces the required spanning tree when the total count is n-1.
