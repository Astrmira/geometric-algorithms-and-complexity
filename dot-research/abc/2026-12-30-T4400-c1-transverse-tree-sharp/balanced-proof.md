# Cross-node chord transversality gives linear strong ball nets, without coordinate-spread assumptions

## 1. Model and statement

Let P be the distinct labelled leaves of a finite rooted cluster tree in R³. Every internal node v has at least two and at most b children, a positive scale σ_v, and one centre a_i for each child. Assume σ does not increase down the tree. All leaf positions and all descendant centres under child i lie in the closed Euclidean ball of radius λσ_v about a_i. Distinct child centres at v have separation at least κσ_v. At each node include all unit chords (a_i−a_j)/|a_i−a_j| in its dictionary. Suppose every matrix formed by three unit chord rows, selected from three distinct internal nodes, has smallest singular value at least ζ>0. No restriction is imposed on triples from a single node. We may take ζ≤1, and require 0<λ≤κζ/100.

A node is partial for an actual ball if its leaf stock contains both a hit and a miss; a partial-branch node has at least two partial children. For every ball B, **the partial-node tree has at most q=b(2b−1) nodes at each depth**, and after at most one initial chain, each of at most b subtrees has at most two partial-branch nodes over its entire remaining depth. This is independent of coordinate precision, the depth, and the ball radius. The ball may be open or closed.

If the leaf weights are 1 and all children have equal stock sizes (in particular a complete b-ary tree), with N leaves there are strong nets of size O_b(N/k) for every integer threshold k. More generally the same bound with constant O_{b,β}(1) holds for arbitrary positive weights summing to N if every child of every internal node carries at least β times its parent's mass, for fixed β>0; a leaf with weight≥k may itself be selected. The nets can be chosen nested as k decreases. No general statement without these geometric and mass-balance assumptions is made.

## 2. Transition to a small common-normal patch

If the query already contains all leaves, one whole root suffices; if empty it is irrelevant. At a node v, while r<κσ_v/8, where r is the ball radius, any two leaves in different children have mutual distance at least (κ−2λ)σ_v>2r, so at most one child can be hit. Thus until the first node v with r≥κσ_v/8, follow a unique intersected child. If there is no such node, the trace terminates as a full subtree or a singleton. We may suppose r>0; r=0 can contain at most one distinct leaf.

At the transition node v, there are at most b intersected children. Full ones stop. Fix any partial one, with root centre a₀ and all its leaf and descendant centre positions inside distance δ₀=λσ_v of a₀. Because it is partial, | |a₀−c|−r |≤δ₀, where c is the query centre. Here δ₀≤8λr/κ≤r/2. Put n=(a₀−c)/|a₀−c|.

For any partial-branch node w in this subtree, choose two partial children with centres a,b. Partiality gives | |a−c|−r |, | |b−c|−r |≤λσ_w. As σ_w≤σ_v, these errors are at most r/2. Therefore
    | |a−c|²−|b−c|² |≤4r λσ_w.
Subtract the exact identity
    |a−c|²−|b−c|² = 2(a₀−c)·(a−b) + |a−a₀|²−|b−a₀|².
The final difference has magnitude at most 2δ₀|a−b|. Since |a−b|≥κσ_w, the associated unit chord u satisfies
    |n·u| ≤ (4r λ/κ + 2δ₀)/(2(r−δ₀)) ≤ 20λ/κ.
Three partial-branch nodes would provide three distinct-node chord rows and a unit vector n with |Mn|≤20√3 λ/κ < ζ, contradicting transversality.

Consequently the partial tree in each posttransition child contains at most two branching nodes, with at most b partial children per branch. Its maximum level width and number of terminal chains are ≤1+2(b−1). Including the at most b children at transition and the single initial chain gives q=b(2b−1). Equality/tangent misses cause no difficulty: only non-strict distance inequalities were used.

## 3. From a partial-tree bound to strong nets

For equal leaf counts in a complete b-ary tree, every maximal full subtree is either the root or the child of a partial node. There are at most bq such maximal full subtrees per depth. If M is the largest mass among them, geometric summation of possible full masses (powers of b) shows the total query mass k_B≤(b²q/(b−1)) M. Thus one full subtree has mass at least k_B/C_b. For every k pick one representative from each inclusion-minimal subtree with mass at least k/C_b; such subtrees are disjoint and any larger subtree contains one. Their total number is at most C_b N/k. For nested nets, use dyadic thresholds and at each level retain the representatives of all coarser levels. For integer k choose the dyadic threshold k' with k/2<k'≤k. The resulting sequence is nested, and summing the geometric bounds over dyadic thresholds ≥k' increases the constant by at most four. This avoids any need for canonical representatives in unbalanced weighted trees.

For arbitrary variable branching and β-balanced positive masses, each full subtree not equal to the root has a partial parent. The whole partial tree can be partitioned into at most q+1 root-to-terminal chains, with the initial chain ending at the transition. Along any one chain that has at least one full child, take the first partial parent that has a full child. Its mass is at most M/β, because that full child has mass at least β of the parent's. Every full child attached later on this same chain belongs to that parent subtree. Hence the total full mass attached to this chain is at most M/β. Sum over the O_b(1) chains: k_B≤C_{b,β} M. Leaf representative construction proves the same O(N/k) bound, including arbitrarily unequal leaf masses subject to child balance. Empty, singleton, and full-root traces are covered separately.

## 4. Nonvacuity and relation to earlier work

For every finite tree one can choose a finite rational child-offset configuration at each node such that every triple of distinct-node chords is independent: choose node offsets generically in open balls, avoiding finitely many nonzero determinant polynomials. After these directions are fixed, choose λ sufficiently small and realize centres recursively with rapidly decreasing scales. The normalized chord dictionary does not change when node-specific offsets are scaled; thus the required ζ is a positive minimum (not uniform over arbitrarily many nodes). This can be done with exact rational coordinates without any prescribed lower precision. Even if one node's ≥5 centres are deliberately co-spherical, generic choices at every other node achieve the condition, so same-node affine or spherical degeneracies are not excluded.

This differs logically from a same-level global five-centre inverse bound in the monograph's separated-menu arguments: the control is on pair differences across distinct nodes at arbitrarily disparate depths, not on every five co-spherical centre candidates at one level. It gives a depth-free bound on *total branching* in one common-normal patch, not merely a bound on width at each level. It does not prove the unrestricted C1/C3 all-scale question; the transversality and balance hypotheses are substantial. In particular, a nested one-sided comb with unbalanced child masses is not covered by Section 3. The threshold-wise linear bound implies O(N log N) sum over the polynomial window, but not for arbitrary free 3D stocks.

## 5. Exact controls

The companion replay constructs finite rational physical trees using integer-coordinate direction dictionaries. The absolute determinant bound for each distinct-node triple proves a valid lower singular bound using the max Euclidean chord norm and the other singular values ≤√3. All leaf and descendant centre memberships in containers and separations are checked exactly, and actual open/closed ball traces computed using integer squared distances. Pair-supported sphere centres and root co-spherical controls test the geometric lemma independently. One forced dictionary yields exactly two actual partial-branch nodes within a single posttransition patch, showing that the bound two is attained rather than vacuous. The outer ball there has rational centre and radius vastly larger than the entire stock. The replay is finite evidence only; the theorem is proved in Sections 2–3.
