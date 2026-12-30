# B5: one connected old-tree face, demand cover two, unbounded exact corner price

## Statement

For every integer k≥1 there is a fixed embedded old scaffold that is a tree (one face), with active old roots independent in the scaffold, and a desired connected C4-free bipartite tree H on the active roots, such that τ_V(H)=2 but the exact minimum paid price is k+2. No new direct old-old comparison is allowed. Hence even for connected demand trees with vertex cover two, the paid price cannot be bounded in terms of the number of distinct incident faces per root when active articulation roots may have repeated occurrences in a single face.

This is a strict necessity for using corner occurrences rather than face IDs in the general C4-free corner-cover theorem. It does not contradict the earlier bound for active roots with unique occurrences in each face.

## Construction

The old scaffold before spacing is the star with center x and leaf order (at x in the indicated cyclic orientation)
                  y, t_0, b_1, t_1, b_2, t_2, …, b_k, t_k .
Subdivide every scaffold spoke once by a distinct inactive old root. The center x and all leaves are active. Since the subdivided tree has no edges with both endpoints active, the active set is independent. Add the usual private matching leaves if the physical realization needs them; ignore these leaves when describing the original star's sectors (or include them as extra repetitions that do not change the relevant sectors). The old graph has a single face, and in its regular-neighborhood boundary contour the active slots occur in the alternating sequence
             y, x, t_0, x, b_1, x, t_1, x, …, b_k, x, t_k, x .
Every original leaf has one occurrence; x has 2k+2 distinct corner occurrences. The prescribed extra demands are the double-star tree
       {x t_i : 0≤i≤k} ∪ {y b_j : 1≤j≤k} ∪ {xy}.
It has 2k+3 active roots and 2k+2 edges, is connected and acyclic, and is bipartite. The set {x,y} covers it; x t_0 and y b_1 are disjoint, so τ_V(H)=2.

## Optimality

Use the general embedded C4-free exact corner-cover theorem (the preceding owner-contraction proof). It suffices to analyze every ordinary noncrossing embedding of these demand edges extending the old scaffold. The single old-tree face is a disk after regular-neighborhood collar surgery; the only choices for a demanded edge endpoint are its old root's actual collar occurrences.

The leaf y and the blockers b_j each have exactly one occurrence. The k fan chords y b_j are noncrossing and split the disk into k+1 sectors. For an arbitrary noncrossing realization of the fan (not necessarily straight segments), it has the same separation: the boundary interval from y to b_1 contains t_0, intervals from b_j to b_{j+1} contain t_j, and the last interval from b_k back to y contains t_k. These are distinct complementary sectors. There is no way to join a boundary t_i to an x occurrence in a different sector without intersecting the interior of some y b_j chord. Since all four endpoints are distinct, such intersection is prohibited in an ordinary plane embedding. Every x occurrence lies in exactly one of those sectors, since it is not any fan endpoint. Consequently the k+1 demanded edges x t_i must use different x corner occurrences. In fact each permitted x slot is one of exactly the two adjacent to t_i in the active slot cyclic order.

In the corner-split graph of *any* such embedding, the k+1 edges x t_i are therefore pairwise vertex-disjoint (both their x-corner and leaf endpoints are distinct). The edge y b_1 is also disjoint from all of them. This is a matching of size k+2 in the corner-split graph, so every vertex cover and every paid realization require at least k+2 pairs.

For an exact upper bound, draw the blockers as a straight fan in the collar disk. For each i attach x t_i from the x occurrence immediately preceding t_i in the listed contour. These demanded edges use adjacent active slots, so none crosses the fan or another selected chord. Attach xy using the chosen occurrence immediately after y (the same one used for x t_0). Again these are adjacent slots. Select the unique y corner and the k+1 chosen x corners as the vertex cover; all blocker, target and xy demands are covered. Transfer each selected corner fan to a private matched pair using the exact corner construction. This is a real plane signed augmentation with k+2 paid pairs, preserving the old scaffold and projecting exactly to H. Thus p=k+2.

The proof is all-size and purely geometric. The divergence p/τ=(k+2)/2→∞ occurs despite a single distinct face incident at every old root. The relevant parameter is actual corner multiplicity at x, not the number of faces.

## Replay

Standalone Node replay tests k=1,…,50. It independently computes all x slots compatible with the fixed blockers, obtaining exactly two allowed slots per target and verifying their pairwise disjointness. For k≤10 it explicitly enumerates all compatible target-slot assignments and all noncrossing xy slots, independently evaluating the corner vertex cover by augmenting-path matching; all minima agree with k+2. For every k it constructs the real physical subdivided star, actual face walk revisiting x, separate private paid pole pairs in the selected exact corners, all private old matching leaves, and verifies every incidence/dart, Euler sphere identity, independent exact old literal reachability, and exact paid count. Native 50 stocks, 1,375 paid pairs, 366,850 original old pairs, 16,050 physical edges, 32,100 physical darts, 361,550 additional slot-root pair checks, 22,100 disjoint-slot tests, 81,920 exhaustive tiny assignments. Wall 1.245s, Node 24.24.0 exit0.

A previous independent exploratory probe sampled 140,000 small tree scaffolds and demand stocks, with 106,858 feasible and 6,008 strict corner premiums. This exploration is not needed for the proof and is retained separately if wanted.
