# Complete bipartite join of nontrivial cliques: all feasible circular orders and exact paid price

## Statement

Let L contain a>=2 disjoint old groups and R contain b>=2 disjoint old groups. Group i has k_i>=2 distinct old roots which form a clique. Two old roots in different groups are demanded adjacent precisely when their groups are on opposite sides L,R. Thus same-side distinct groups are anticomplete. The group sizes need not be equal. Fix the cyclic order of all old roots on one disk boundary. Use the actual signed physical matching/comparator model with no direct old-old comparisons, as in the preceding B5 work; all old traces must be nonempty.

Then:

1. A circular order is physically realizable if and only if each old clique group is one contiguous circular block.
2. For a feasible order, read the side L/R of each consecutive group block around the circle. Let rho be the number of circular L runs (equal to the number of R runs; equivalently half the number of side transitions). The exact minimum actual paid price is

                         sum_i (k_i - 1) + rho.

For uniform groups of size two this is t(K_{a,b}[K2])=a+b+rho. This strictly extends the previous four-group cycle price: a=b=2 yields 5 or 6 according to the side order. The argument relies only on the three earlier actual forced-sign/crossing lemmas and the proved SCC-run rank. Both sides having at least two groups, and each group having at least two old roots, are essential for the stated proof; singleton groups or a side consisting of one group are not asserted.

## 1. Every group's roots must be consecutive

Fix any group A, say on L, and take an internal edge A0-A1 of two distinct roots of A. No demanded edge C-D, where C belongs to another L group and D belongs to R, can have alternating boundary endpoints with A0-A1. Indeed the crossing-support lemma would require some actual coordinate on which A0 and A1 force opposite signs and C and D also force opposite signs. The force sign of C would then conflict with one of A0,A1, contrary to C being nonadjacent to both.

Remove the entire group A from consideration. The complete bipartite demand subgraph between the old roots of the other L groups and the old roots of R is connected and nonempty on both sides (a>=2,b>=2). Therefore all these remaining old roots must lie on the same open boundary arc between A0,A1. Otherwise the connected subgraph contains an edge C-D whose endpoints lie on the two open arcs, giving the excluded alternating pair. This is true for every choice of A0,A1 within A. If the roots of A occurred in at least two distinct circular runs, one could choose a root in each of two such runs with at least one other-group old root on each open arc between them, contradiction. Thus A is one contiguous old block. Repeat for every group.

The converse will follow constructively in Section 5.

## 2. Distinct group-active coordinates require the sum of clique ranks

Say a paid coordinate is group-active for group A when both its signs are forced by roots of A. The previously proved active clique rank theorem gives at least k_A-1 such coordinates for each group A.

No coordinate can be group-active for two same-side groups, since an opposite sign on a nonneighbor pair would be an extra conflict. Suppose it is active for two opposite-side groups A,B. Choose one root of each sign in each group. Name them A0,A1 and B0,B1 in their induced rim order A0,A1,B0,B1 (possible by the block property); they form a clique. Because the opposite force sets on any clique are circular intervals, their sign pattern must, up to global sign flip, be +,-,-,+; the alternating pattern is impossible by the interval theorem.

Let C be another group on B's side, guaranteed by b>=2. Its roots are all nonneighbors of the two oppositely forcing B roots, so no C root forces either sign of this coordinate. They are all neighbors of A's roots, however. Since A,B,C are distinct contiguous group blocks, C lies on one of the two intervening open arcs between the selected blocks: either from A1 toward B0, or from B1 toward A0. In the first case, cut the demand-neighbor list at A0, which forces +. Its opposite-force set includes A1 and B0 but has C roots between them in the linear list, contradicting the interval theorem. In the second case use A1 (forcing -); its opposite-force set includes B1 and A0 with C roots between. Other old roots in the blocks do not affect this contradiction, since the unforced C neighbors explicitly separate two forced opposite-sign neighbors. Thus no coordinate is active in two different groups.

Consequently there are at least sum_i(k_i-1) distinct group-active coordinates.

## 3. Every cross-side edge is also covered by a nongroup-active coordinate

For an arbitrary old root x in L group A and old root y in R group B, choose another R group C and any root z of C (b>=2). Let u,v be the first and last old roots of A along its contiguous block; these are distinct because k_A>=2. The four old roots u,v,y,z are distinct, with u,v consecutive in their induced order. Therefore one of the two pairs of demanded edges (u-y,v-z) or (u-z,v-y) has alternating boundary endpoints. (The one used is precisely the crossing pairing of the two consecutive A anchors with the two exterior anchors.)

By crossing-support necessity, there exists one paid coordinate d at which both crossing edges separately have opposite forced signs. As y,z lie in different same-side groups and are nonneighbors, they must force the same sign, say -. Thus u,v both force +, the opposite sign.

All roots of A between u and v in its block are demand neighbors of y. In the linear demand-neighbor order cut at y, u and v enclose the whole A block on the arc not containing y. The force-sign interval theorem at y therefore makes every root of A force +. In particular this coordinate covers the prescribed cross edge x-y, even if x was not one of the two extremal anchors.

No group can be active at d. Group A is entirely forced +. Each other L group is anticomplete to A and hence cannot force -, so cannot be active. R groups B and C are each anticomplete to one of the other - forcing roots z,y; any further R group is anticomplete to both. Thus no R group forces + on any old root, and no R group is active. This also shows that the nonempty opposite force sets of d are confined to their respective sides. More generally any coordinate that is not group-active, yet has both force sets nonempty, has one sign entirely among L and the other entirely among R: if a sign occurred in both sides, a root of the opposite sign would be nonadjacent to one such root unless it lay in the same group, which would make that group active.

This proves every cross-side old demand edge has at least one covering coordinate outside the group-active inventories counted in Section 2.

## 4. At least rho nongroup-active coordinates by circular alternation rank

Choose one representative old root from each of the 2rho consecutive side runs. In their induced circular order, the representatives alternate L and R; every consecutive pair is therefore a cross-side demand. Count the 2rho directed consecutive pairs of this cyclic representative list, allowing the two directed occurrences of the same unordered pair when rho=1. Section 3 shows that every such pair is covered by a nongroup-active force rectangle.

For a distinct nongroup-active rectangle pattern (A,B) (unordered opposite force sets, neither empty), let r(A,B) denote its number of per-sign runs on the full induced circular order of old roots in A union B. The SCC-run theorem shows that at least r(A,B) actual paid coordinates have this identical rectangle pattern, all of which are nongroup-active. Distinct unordered rectangle patterns have disjoint coordinate inventories.

If a consecutive pair of representatives is covered by this rectangle (opposite signs), it supplies a sign change of the rectangle on the representative subsequence restricted to A union B. It is a consecutive pair in this subsequence as well, because it was already consecutive in the full representative cycle. Distinct covered directed pairs contribute distinct directed sign changes, including the two directions in the two-vertex case. Restricting a cyclic two-symbol word to a subsequence cannot increase its sign-change count. Hence this pattern covers at most 2r(A,B) of the directed consecutive demands. Sum over the distinct nongroup-active patterns, with all repeated equal patterns counted only once for coverage:
  2rho <= sum_patterns 2 r(A,B) <= 2 * (number of actual nongroup-active coordinates).
Therefore at least rho coordinates outside the group-active set are required. Combining Sections 2 and 4 proves the claimed lower price. No assumptions about budget minimality, pairwise independent models, or the pattern geometry of a particular construction are used.

## 5. Exact physical construction for every block order

Read the circular side runs of group blocks (2rho of them). Use rho paid pairs p_i,q_i arranged in a physical cyclic polygon of alternating poles p_0,q_0,...,p_{rho-1},q_{rho-1} (if rho=1 use just the single matching edge). Physical polygon edges alternating with the matching edges are comparators q_i OR p_{i+1}, cyclically. These force all p_i equivalent and all q_i equivalent, and both master signs are feasible. Assign one pole h to each successive side run in circular order; the selected sign alternates with the side. Each group's private gadget below will force exactly its run pole h as its master-side requirement.

For a group of size k>=2, use k-1 private matching pairs a_j,b_j for j=1,...,k-1. Distinguish a_j as the zero sign and b_j as the one sign of this private coordinate. Add clauses h OR b_1 and a_j OR b_{j+1} for 1<=j<k-1. Number the group's old roots G_0,...,G_{k-1} in its boundary block order. Give G_0 the direct requirements h,b_1; give G_j for 1<=j<k-1 requirements a_j,b_{j+1}; give the last root G_{k-1} just a_{k-1}. These are all actual old contacts. Each gadget has exactly k-1 paid private pairs.

In any model the private sign bits form a nondecreasing binary sequence: a_j OR b_{j+1} forbids bit j equal to 1 and bit j+1 equal to 0. If h is false, its first clause forces b_1 true and then all b_j true; no old word in this group is satisfied (G_0 explicitly needs h, all other roots need some a_j). If h is true the first clause is automatic, all k threshold sequences are available, and exactly one of the k old words is satisfied by each threshold. Therefore all k roots force h and are pairwise conflicting. Conditional on a chosen master sign, gadgets in different groups are independent: those on a compatible side can choose their threshold independently, and gadgets on the incompatible side can choose their forced all-one sequence. Every old root is feasible, old roots in different same-side groups are compatible, and all cross-side old pairs conflict. Thus the required exact graph is realized, with no additional conflicts.

### Actual noncrossing embedding

Use separated angular sectors for each side run around the outer disk. Place the core poles at a common smaller radius along the center ray of each run. For rho>=2 their alternating matching/comparator polygon is a genuine simple inner polygon; for rho=1 the two opposite poles are joined by a straight matching edge. Take the outer roots of a run in a narrow open angular sector about its pole ray, so the region extending outward from that pole to the run's boundary arc lies away from other runs and from the core polygon except at its own tip. For each group block in that run, reserve the smaller sector-shaped disk bounded by the rays/segments from the common pole h to just before and after the group's old boundary arc. These group disks are disjoint in their interiors, and meet only at the common tip if neighboring groups share a pole. All old roots are on their assigned group disk's outer boundary arc. Such wedges can be chosen by splitting the actual fan of noncrossing rays toward consecutive boundary points of the same small arc. Radial outward projection separates them from the inner polygon.

Each group gadget has a concrete disk embedding with its only shared pole h at the tip. One explicit model in a rectangle has h=(0,2), the kth old roots at (4j+1,0) for 0<=j<k, private b_j=(4j-1,2) and a_j=(4j+1,2) for 1<=j<k. The horizontal interior spine is h-b_1-a_1-b_2-a_2-...-b_{k-1}-a_{k-1}, with comparator and matching edges exactly as described. The old contacts for each G_j lie in its own nonoverlapping interval below that spine; no edges cross (successive contact wedges touch only permitted endpoints). Take the rectangle left boundary through h and its bottom through the old roots, its top strictly above the private spine and right edge strictly beyond the last root, so all private poles are interior. Map this rectangle as a disk to the group's reserved wedge, taking h to its tip and old roots in the prescribed order along its arc. The internal graph remains an actual noncrossing embedding. All groups' embeddings glue at shared tip poles, whose occupied wedges and core incidences do not cross. This is a topological embedding on the prescribed disk, with no new old-old edge. The result works for arbitrary fixed rim placements having that circular order.

The independent variable-size integer-coordinate controls give a second actual straight-segment realization of these same local gadgets: inside each outer group fan, match poles along a scaled inner convex chain of the ordered old roots, and join its neighboring poles by the threshold comparators. The replay checks every hidden and nonincident old vertex strictly inside every rim edge, and every physical segment intersection exactly by integer determinants and closed-segment bounding boxes. It also verifies actual comparator rows and old pair traces. These finite straight-coordinate checks supplement, rather than replace, the general disk construction.

The total paid count is rho core pairs plus sum_i(k_i-1) private pairs, attaining the lower. This also proves every group-contiguous circular order is physically feasible.

## 6. Scope and relation to earlier results

For all groups of size two this recovers the pair blowup and in particular the four-cycle prices 5/6. The separate simpler pair-only construction using a private internal pair and direct shared-pole contacts for both old roots is also valid; its varied run-length integer replay is included as an independent control. For larger cliques, directly contacting the common core pole with every old root could obstruct internal conflict paths by separating them into distinct fan chambers. The actual threshold-chain gadget avoids that problem: only the group's first old root directly contacts h, while the remaining roots force it through the private physical spine.

No statement here concerns more than two quotient sides, a side with just one group, groups of size one, direct old comparisons, or free-placement price.
