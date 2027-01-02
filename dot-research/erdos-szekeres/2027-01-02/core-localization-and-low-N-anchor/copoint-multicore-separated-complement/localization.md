# Adaptive rank-code localization for the entire interior-core union

This is a consequence of the multicore separated-complement theorem. In any strict pair-consistent three-order stock S, with arbitrary raw adjacent compatibility P12 shape, let B be the union of all interior cores of that theorem and T=S\B. The complement T is separated by a strict d cut: low T has no ordinary1 edge, high T has no ordinary2 edge. Regard the same cut as a partition of the entire S into L,H (allow an empty full side only if necessary in a trivial one-root case).

The union B is an upset for the F0 order “higher a and lower c.” In an ordinary1 comparison z→x, pair consistency requires a_z>a_x (c and d increase), while c_z<c_x; thus z F0-dominates x. Therefore if z were outside B, x would also be outside B (otherwise its dominator z lies in the upset). For a comparison wholly inside L this would be an ordinary1 pair of T's low block, forbidden. Hence every ordinary1 edge wholly in L has its first root in B.

Dually in an ordinary2 comparison y→w, c_w<c_y and a_w>a_y, so w F0-dominates y. If its end w were outside the upset, its start y would also be outside. That would be an ordinary2 pair within T's high block. Thus every ordinary2 edge wholly in H has its last root in B.

If T has only one of the two ordinary colors (or has one root), the needed full cut can also be constructed without referring to a nonempty-block partition of T. Consider all ordinary1 edges of S whose first root is outside B, and all ordinary2 edges whose last root is outside B. Both endpoints of any such edge belong to T by the upset argument. The separated-complement theorem says the minimum d among the first family's ending roots strictly exceeds the maximum d among the second family's starting roots whenever both families exist. Choose any strict full-S cut in that gap. If the first family is absent, put the cut before the final root of S (high singleton). If the second is absent, put it after the first root (low singleton). No boundary equality is required and n≥2 gives nonempty full blocks.

Now use the standard positive-rank pair code on L:
  (ordinary2 chain ending at x, ordinary0 chain starting at x).
It belongs to the raw pair degree diagram counted by P20(L), via the shared a cut at x. Equal codes cannot be comparable ordinarily in roles2 or0, because ending rank respectively starting rank changes strictly along the corresponding comparison. Thus every equal-code class is an ordinary1 chain, of arbitrary finite length. Keep only its last root for each code. Every removed root starts an ordinary1 edge to a later root of that class and consequently belongs to B by the selected cut. The remaining roots have injective codes.

Similarly on H use (ordinary0 ending rank, ordinary1 starting rank), a cell of P01(H). Equal-code classes are ordinary2 chains; retain the first root of each class. Every other root of the class ends an ordinary2 edge inside H and lies in B.

Therefore the raw pair rank-code counts on the chosen cut can miss roots only through collisions whose discarded representatives all belong to the union of the genuine geometric cycle cores, irrespective of their sizes and overlaps. The local wrong-color chain lengths may exceed two in this general theorem. The claim is not that the number of discarded representatives is bounded by the sum of the core ranks. That additional payment is the substantive counting difficulty; stronger raw-count or weighted transport inequalities are still needed.

The earlier one-interior “core cut” theorem is the special case of one rectangle, where every equal-code class contains at most two roots if the cut is taken within the unique overlap interval. The arbitrary-shape result needs no rank-two argument.

A finite replay can use the same generated stocks and all cyclic rotations from multicore check.js: choose the cut between the outside-edge extrema (or the singleton boundary options), independently compute all actual ending/starting ranks and verify the selected duplicate roots lie in the computed union. The proof, including the treatment of empty outside-edge families, is self-contained.
