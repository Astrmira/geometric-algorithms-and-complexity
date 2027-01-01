# C6: Parallel free-square elimination depth for bounded forest-link components

## Statement

Consider any finite regular square complex K with each square a simple 4-cycle of distinct vertices and intersections of cells are subcomplex faces. Assume each cellular vertex link is a forest, and every connected component of every vertex link has at most k edges, with k≥1. Isolated link vertices allowed. For the C₄ rectangle square complexes from the previous packets, these hypotheses hold after deleting bad roots with local cycles and k+1-edge local trees (with the harmless indexing adjustment in the earlier statement).

**Theorem.** All squares can be eliminated by parallel rounds of free-square/free-side removals in at most ceil(k ln(max(1,S)))+1 rounds, where S is the initial number of squares. If k≤2 then every square has a free side already at the initial stage, so one round suffices whenever S>0. In each round we may remove all squares possessing free sides simultaneously, choosing one free side per removed square. None of that square's other three sides is removed in that same round. Thus reversing a whole batch, each square's attachment path of three other sides belongs to the complex *before* adding that batch.

This is an exact combinatorial statement. It supplies a bounded dependency depth for the earlier constructive PL embedding but does not itself claim a polynomial triangulation size of that embedding, straight-line realizability, or any metric / convex theorem.

## Proof

At any stage discard for counting purposes all graph edges and vertices unused by any remaining square; they are retained in the complex. Let S_t be the number of remaining squares, E_t the number of their incident sides, and C_t the sum over all their vertices of the numbers of nonempty connected components of the corresponding link graphs (here even isolated link nodes of this subcomplex would contribute a component, but every incident side participates in at least one square). All link graphs are subgraphs of the original forests, so each is a forest and its components still have at most k edges. Count the link nodes and edges globally:
Σ_v |V(link(v))|=2E_t [one link node at each endpoint of each side],
Σ_v |E(link(v))|=4S_t [one link edge per square corner].
Forest Euler identity therefore gives
C_t=2E_t−4S_t.
Moreover C_t≥4S_t/k because every component has at most k link edges.

Let F_t count free sides, i.e. sides that belong to exactly one remaining square. Summing side incidences gives
4S_t ≥ F_t+2(E_t−F_t)=2E_t−F_t,
so F_t≥C_t≥4S_t/k.
Each square accounts for at most four free sides. Thus at least S_t/k distinct squares have a free side. Select one such side for every one of these squares and delete their open cells and these selected open sides simultaneously. Each free side belonged only to its own removed square, so chosen sides are distinct, none belongs to any other square, and in particular the other three sides of each removed square all survive this round. Every vertex remains. The remaining object is a subcomplex with unchanged forest/component-size hypotheses.

Consequently after each nonempty round S_(t+1)≤S_t(1−1/k). For k≥2 this is at most S_t e^(−1/k), so after ceil(k ln(max(1,S)))+1 rounds the bound on remaining square number is strictly less than one, hence zero. For k=1 every link edge is isolated as a component, so every side of every square is free.

More strongly if k=2, consider a corner of any square. It gives a link edge whose two link nodes represent the two incident sides of that square. If neither side is free then each of those link nodes has degree at least two, implying a connected link subtree with at least three edges (the given edge plus distinct edges meeting its two ends). This violates the component-size bound k≤2. Thus at every corner at least one of its incident sides is free, so every square indeed has a free side immediately (in fact at least two free sides are needed to cover its four corners). One simultaneous batch removes them all as claimed.

## Structural relevance

In the random sparse rectangle construction, for fixed ε>0 one can delete o(N) additional graph labels so every local base forest component has bounded size: deleting roots with any tree of k+1 edges is allowed when (2(k+1)+1)ε>1/2 (previous packet). For any such fixed k, the global PL embedding proof can be organized by reversing O(k ln S) batches instead of an arbitrary long serial collapse. At each original edge one can fix a cyclic order of its incident squares, opposite at the two endpoint links. Forest links admit every prescribed local plane rotation (choose a planar tree embedding respecting rotations, then position its directions on a link face), so this gives a compatible preplanning of attachment sectors. These observations suggest controlled-subdivision algorithms, but no numerical PL-size bound is proved here. No original tetra is claimed straight.

The exact checker enumerates the same complete 3×3 and 4×4 sparse-rectangle controls, computes each initial maximum base-link component edge count, and verifies the forest Euler identity, free-side lower bound, simultaneous reverse attachment property, and k≤2 one-round conclusion at every stage.
