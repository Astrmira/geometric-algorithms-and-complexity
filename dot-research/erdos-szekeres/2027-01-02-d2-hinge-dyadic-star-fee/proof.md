# D2 anchored equality: a sharp dyadic star-cost invariant and ordered DP

This is a rank-sensitive necessary condition for the actual two-zero-anchor D=2 equality stocks from the previous equality-realization packets, not a general solution of the ES stretch conjecture. It also gives the exact optimal cap for an abstract prefix-code relaxation and a new ordered normal form for its weighted spanning star partitions.

## 1. Actual code constraint

Let G have nonempty color classes A,B and no isolated vertices. Start with the actual sign realization from d2-hinge-all-equality-graphs: old pairs have distinct x and y, x-order and y-order differ precisely by inversions A→B of G, all other old pair slopes are positive; add remote high anchors with zero fees. Write u_i^+ for the maximum number of edges of a positive-slope cup ending at old i and v_i^+ for the corresponding positive-slope cap starting at i. In the minimum-fee anchored table t_i=1+u_i^++v_i^+. Suppose old mass is one (total mass three with the anchors).

Process all positive edges in increasing slope order. Keep at each old vertex two initially zero integer ranks. For edge i→j update the incoming cup rank at j by max(old, rank at i+1), and the outgoing cap rank at i by max(old, rank at j+1). This is the usual dynamic program (equal slopes of nonincident pairs can be processed in either order; general position excludes incident ties). Append one corresponding letter H or V to that vertex's word for each unit increase in its two respective ranks. After a processed edge the two vertices' rank vectors are strictly opposite ordered in their two coordinates. Their words therefore cannot be prefix-comparable: prefix-comparability would make both letter counts weakly ordered in the same direction. Appending letters preserves incomparability. Final word lengths are u_i^++v_i^+=t_i−1.

Every same-color pair has a positive edge, so each color's words separately form a prefix-free family. Each color's Kraft sum is at most one. Their sum is exactly two by old mass one, hence both are complete. Represent words by their half-open binary intervals in [0,1); each color separately partitions the interval, and interval lengths are l_i=2^(1−t_i). If cross-color intervals intersect, they are nested; their words are prefix-comparable and so the pair cannot be a positive edge. Thus every cross-color intersection is an edge of the actual G.

The overlay of two complete dyadic interval partitions has a particularly rigid graph. If a partition interval contains two or more intervals of the other partition, each contained interval only intersects it; conversely, if it lies in one larger interval, it is a leaf. Equal intervals give an isolated pair. Thus the intersection graph is a vertex-spanning disjoint union of stars supported on G. Here a star has a center and k≥1 leaves, and an isolated edge may be oriented either way. Its center length is the sum of its leaves' lengths. This is much stronger than merely asking for a Hall matching when the fees are nonuniform, and is necessary in this actual anchored equality architecture.

Conversely, in the *abstract code relaxation* (not a claim of geometric realizability), any spanning star forest supported on G together with positive dyadic power-of-two lengths satisfying center = sum of leaves, total length one in each color, gives two complete prefix partitions with overlap exactly that forest. First lay the star centers' lengths as a complete dyadic root partition; this is possible by placing lengths in decreasing order, so every start is a multiple of that interval's length. Inside each center interval subdivide into the leaf lengths, again in decreasing order. Each color now tiles [0,1), and the only intersections are precisely the star edges.

## 2. Exact rounded cost and optimal abstract fee cap

Put p_2(k)=2^ceil(log2 k) for integers k≥1. Define

    C(G)=min over vertex-spanning star forests S supported on G of
          sum over stars in S of p_2(number of leaves).

There always exists such a forest, since a maximum matching can be augmented to a star forest by attaching every unmatched vertex to an arbitrary matched neighbor. No matched edge's two endpoints can both receive unmatched leaves, since the resulting length-three augmenting path contradicts maximum size. Isolated matched edges are allowed.

If the maximum old fee is at most T in actual anchored equality, each color's intervals have integer dyadic lengths after scaling by B=2^(T−1). Each leaf has length at least one; each center is a power of two at least its number of leaves. Center lengths across all stars partition [0,B), hence C(G)≤B. Thus

    T ≥ 1+ceil(log2 C(G)).

This bound is exact for the abstract two-partition relaxation. Given an optimal star forest, start each center capacity at p_2(k). Let B be any power of two at least C(G). While the capacity sum is below B, double a smallest capacity c. All current capacities and B are multiples of c; the positive remaining gap is at least c, so there is no overshoot. The finite integer sum eventually reaches B. A power-of-two capacity at least k can be split into exactly k positive powers of two: start with a single interval and split a nonsingleton leaf until k pieces. The resulting dyadic lengths realize the desired forest as in Section 1, with no old fee above T=1+log2 B.

In particular, if G has |A|=|B|=2^d and one demands uniform fees d+1, actual anchored equality requires a perfect matching in G: all intervals have identical length 2^(−d), so every overlap is an isolated matching edge. Perfect matching is sufficient for the abstract relaxation; its sufficiency for physical geometry at that fee is not claimed here.

The simple graph-only estimates, with n=|A|+|B| and maximum matching size ν, are

    max(|A|,|B|) ≤ n−ν ≤ C(G) < 2(n−ν).

Indeed any spanning star forest has s≤ν stars and n−s leaf incidences; p_2(k)≥k. The maximum matching star forest described above has exactly ν stars, and p_2(k)<2k. The rounded cost matters at the bit level: the disjoint union of one 3-leaf star and one 5-leaf star, oriented into opposite colors if desired, has n−ν=8 but C=4+8=12. The unrounded bound would allow T=4, whereas abstract exact minimum T is 5. This is a family of true BPGs, and prior packet establishes realizability at equality with some fees, not necessarily the abstract optimal fee.

## 3. Ordered normal form for the rounded-cost optimum

Assume now G is a bipartite permutation graph with strong A/B orders a_1,...,a_m and b_1,...,b_l: if i<i', j<j' and edges a_i b_{j'}, a_{i'} b_j exist, then both uncrossed pairs a_i b_j,a_{i'} b_{j'} also exist. The neighboring indices form intervals with nondecreasing lower and upper endpoints. An *ordered* star forest partitions the two color orders into corresponding consecutive blocks, with one member in at least one side of each block; the blocks occur in the same order on both colors.

**Theorem.** C(G) always has an ordered minimizing forest.

First take any star forest on a remaining suffix of both color orders. If the earliest a_1 is a center with k leaves, it can be made adjacent to exactly the first k B labels without changing any star size. For a missing earlier b_j among the first k, choose an actual leaf b_h with h>j. If b_j is a leaf of another A-center a_i, i>1, exchange these leaves, because the crossing edges a_1 b_h, a_i b_j imply a_1 b_j,a_i b_h. If b_j is itself a B-center, every A-leaf a_i of its star satisfies i>1. Those same crossing constraints give a_i b_h for each such leaf and a_1 b_j. Replace its center by b_h without changing its leaves, and replace b_h by b_j in a_1's star. Repeating increases the number of first-k B labels until that block is exact. There is a symmetric exchange if b_1 is a center. An isolated edge can always be designated as whichever endpoint is convenient.

It remains to handle the case where neither earliest vertex is a center. They are leaves in distinct stars. Write these stars as B-center b_0 with n A-leaves (including a_1), and A-center a_0 with m' B-leaves (including b_1). Split the A-leaves into n_e≥1 early and n_l≥0 late relative to a_0, n=n_e+n_l. Split the B-leaves into m_e≥1 early and m_l≥0 late relative to b_0, m'=m_e+m_l. The strong-order property gives all early-A/early-B pairs and all late-A/late-B pairs, since each is the uncrossing of a leaf-to-center and a center-to-leaf edge. It also gives the center-center pair a_0 b_0 from the crossing of the earliest A/B edges. Thus the rectangle groups A_e×(B_e∪{b_0}), (A_l∪{a_0})×B_l, etc., have all the edges described below. By symmetry suppose m'≥n.

- If n_e≤m_e+1 and n_l≤m_l+1, assign the n_e early A singly to the first n_e B labels in the combined B order, and the n_l late A singly to the last n_l B labels. Those pairs are guaranteed by the complete early and late rectangles with b_0. The first/last sets do not intersect since m'+1≥n+1. The remaining m'−n+1 middle B labels all meet a_0 and form its star. This replacement is ordered within the union and its cost is n+p_2(m'−n+1)≤p_2(n)+p_2(m').

- If n_e>m_e+1, use two complete rectangles A_e×(B_e∪{b_0}) and (A_l∪{a_0})×B_l. The first has larger side n_e, the second larger side m_l, since m'≥n implies m_l≥n_l+2. Both sides of each rectangle are nonempty. Any complete bipartite K_{a,b} with a≤b has an ordered star partition of cost at most p_2(b): split capacity p_2(b) into a powers of two, then choose a positive integer number of leaves at most its capacity for each center with total b (possible since a≤b≤p_2(b)). Form consecutive leaf groups. Hence the two rectangles have combined cost at most p_2(n_e)+p_2(m_l)≤p_2(n)+p_2(m'). Their block order is consistent on both colors.

- If n_l>m_l+1, mirror the preceding argument: use A_l×(B_l∪{b_0}) and (A_e∪{a_0})×B_e, comprising the early and late blocks in that order. The inequalities ensure m_e≥n_e+2. The combined cost bound is the same. Both deficit cases cannot occur because n≤m'.

These cases produce, on the union, a no-more-expensive ordered star partition. Its first star contains both globally earliest a_1,b_1, so at least one can now be designated center. Keep the rest of the original forest outside the two-star union unchanged. Apply the first exchange to obtain an actual earliest consecutive prefix block of the full remaining graph. Remove that block and induct (the induced suffix orders retain the strong-order property, and the remaining chosen forest spans all remaining labels). If both suffixes empty, end; if only one suffix empty, no spanning star forest exists, which cannot arise in this inductive construction from an existing forest. Starting with a minimizer proves the theorem. The proof does not assume an unweighted optimal forest is optimal for the rounded objective.

## 4. Exact prefix DP

Let D(i,j) be minimum rounded cost of an ordered partition leaving suffixes a_i,...,a_m and b_j,...,b_l. Set D(m+1,l+1)=0, and D(i,l+1)=D(m+1,j)=∞ if the other suffix is nonempty. Enumerate as first block:
  * a_i as center of the next k≥1 B labels, all adjacent, adding p_2(k)+D(i+1,j+k);
  * b_j as center of the next k≥1 A labels, all adjacent, adding p_2(k)+D(i+k,j+1).
Take the minimum. The isolated-edge transition is duplicated if k=1 is included in both directions, harmless. Adjacency tests can use the ordered consecutive neighborhood endpoints; check both first and last label. There are O(ml) states and O(m+l) candidate transitions each, giving O(ml(m+l)) arithmetic time and O(ml) states. Reconstructing the chosen forest and dyadic partitions is direct. The theorem makes D(1,1)=C(G), not merely an ordered upper bound.

Ordinary strong-order representation of BPG is known (Spinrad–Brandstädt–Stewart, 1987). Related prior fixed-size star-partition algorithms include "Partitioning Perfect Graphs into Stars" (arXiv:1402.2589, later J. Graph Theory); the optimized objective and ordered variable-size normal form here are stated and proved directly. No claim of comprehensive literature priority is made.

## 5. Independent controls and scope

verify.py enumerates every unrestricted star and compares a subset exact-cover oracle with the prefix DP. It also independently computes maximum matching, reconstructs exact integer dyadic intervals and checks actual intersections equal exactly the chosen star forest. It exhausts all monotone intervals with complete coverage for m,l≤5 and random m,l≤6. A separate earlier exploratory oracle had 78,108 small random BPG comparisons; the frozen replay is the fully specified independent control, not the exploratory count.

All claims about optimal fee cap are abstract unless explicitly marked necessary for the actual anchored minimum-fee equality architecture. Actual equality at unbounded fees was proved for every such G in the previous packet. Whether this optimum can be attained by real planar stocks, or stronger physical obstructions appear, remains a separate question. In particular this theorem does not prove the general D2 weighted inequality or the ES conjecture.
