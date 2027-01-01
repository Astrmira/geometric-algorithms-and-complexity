# Planarity and sharp linear capacity of first-order two-port assignments around any actual four-polytope edge

This theorem explains a broad geometric obstacle to improving the recursive linear-family construction by compressing two endpoints of a high-valence macro edge into about the square root of the number of old incidents. It uses the actual polar geometry, not an assumption that the old vertex stock is alternating.

## 1. Setup and main result

Let P be a full-dimensional convex four-polytope, and let e={u,v} be an actual edge with its two original vertex labels. Suppose each endpoint is replaced by a finite labeled cloud under a common infinitesimal first-order perturbation. Thus the clone coordinates at u are u+epsilon d_{u,i}+o(epsilon), and similarly at v, with fixed displacement vectors d. For each considered old facet incident to e, assume a unique strict port winner at each endpoint, meaning the designated clone uniquely maximizes the outward old facet covector dotted with its first-order displacement. The assumption is only required at the considered old facet normals. It is automatic in strict first-order constructions where the limiting covector is the old covector and the displacement inequalities are strictly separated at that order; ties resolved only at higher orders are not covered.

Make a bipartite ordinary graph G_e with the two clone groups as vertex classes and an edge ij for each distinct pair of simultaneous port winners at a considered old incident facet. Then G_e is planar. In particular with k_u,k_v available labels, its number of distinct realized pairs is bounded by
max(1, 2(k_u+k_v)-4).
When there are no considered facets, its pair count is of course zero. This scalar bound is sharp for k_u=2,k_v=m for every m≥2, in an explicit actual simplicial four-polytope normal ring.

For a linear family of one-per-parent actual refined tetra (any two selected fine tetra sharing at most one label), there cannot be two such fine tetra over considered old facets incident to e with the same port pair, so the same quantity bounds their number. This rules out arbitrary Cartesian-product compression of two first-order port groups around a high-valence old edge.

## 2. The exact dual polygon

Translate an interior point of P to the origin. The polar P* is a full-dimensional bounded convex four-polytope. The normal cone of edge e, normalized by n·u=n·v=1, is exactly its dual two-dimensional face
Q=P* intersect {n·u=n·v=1}.
The vertices of Q are the normalized outward covectors of the old facets containing e, by ordinary face duality of convex polytopes. All normalization factors are positive: a nonzero outward supporting covector has strictly positive support value because the origin is interior. Consequently this normalization changes neither port winners nor their comparisons. A nonempty subset of considered old incident facets inherits the cyclic order of the vertices of the convex polygon Q, including after deleting unconsidered vertices.

For any two different clone labels i,j at one endpoint, the score difference n·(d_i-d_j) is affine linear on the two-dimensional plane of Q. Along the boundary of a convex polygon, any affine linear function has at most two strict sign alternations cyclically; this follows because the intersection with its positive open half-plane and the intersection with its negative open half-plane each occupy one boundary arc, except when one is empty. In particular at any vertices where i or j is a strict winner, their reciprocal comparison signs are respectively positive or negative. It is impossible to have four distinct cyclically ordered positions with alternating winners i,j,i,j. No assumption is needed on ties at a third label's winning position, or at deleted positions.

Thus at each endpoint the partition of cyclic facet positions by winning clone is a noncrossing partition, in the precise sense no two distinct blocks have alternating members around the cycle.

## 3. Planarity of the joint catalogue

Place the considered cyclic positions on a strictly convex polygonal circle. The convex hulls of different blocks of one endpoint's winner partition are pairwise disjoint: foreign circle vertices cannot lie inside a block hull, and a crossing between chord segments from different blocks would give by their endpoints an alternating quadruple. For singleton or two-member blocks the same argument gives disjoint points or segments.

Draw a separate node for each nonempty block of the first endpoint inside its hull, connecting it by a star to its own boundary positions. These stars can be drawn pairwise disjoint, apart from shared centre within a block; singleton nodes can be placed infinitesimally just inside the disk. Draw the second endpoint's corresponding block stars on a different disk with the same boundary positions. Glue the disks along their boundary to form a sphere. At each position, the two stars meet and, after suppressing their common degree-two boundary vertex, create an edge between its two winning clone blocks. This gives a planar bipartite multigraph. Suppressing duplicate edges yields precisely the simple catalogue graph G_e, hence it is planar. Unused clone labels are isolated and can be added without changing planarity.

A simple planar bipartite graph on s≥3 vertices has at most 2s-4 edges when it has no loops or multiple edges, by the usual Euler bound (for a forest this also holds, and for disconnected nontrivial components one may join them by edges respecting bipartition before applying the bound). With s=2 there is at most one edge. Every used clone block belongs to at least one catalogue edge. This proves the stated exact upper. The result is stronger than just a run count. One can independently obtain the same bound from circular Davenport–Schinzel order-two: after compressing equal adjacent winners, a nonconstant word on k symbols with no cyclic alternating quadruple has at most 2k-2 cyclic runs, since cutting at one symbol and repeating the initial symbol at the end produces a linear ABAB-free word with no adjacent repeats, length at most 2k-1. The combined pair word changes at at most the sum of the two run-change counts.

## 4. Sharp actual catalogue

For any m≥2 choose distinct t_j=(2j-m-1)/(m+1), j=1,...,m, in (-1,1), and rational circle coordinates
x_j=2t_j/(1+t_j²), y_j=(1-t_j²)/(1+t_j²)>0.
The convex polygon Q with vertices (x_j,y_j) and (x_j,-y_j) has 2m vertices, contains the origin in its interior, and is simple. Consider the simple four-polytope Q times the square [-1,1]^2, and its simplicial polar P. The square vertex (1,1) produces a dual two-face Q times {(1,1)} in the product polar model, corresponding in P to the actual edge with endpoints e_3,e_4. Its cyclic incident-facet normals are exactly n=(x_j,±y_j,1,1), normalized at that edge.

At e_3 take two possible first-order displacement vectors (0,1,0,0) and (0,-1,0,0). Their winners distinguish the sign of y. At e_4 take m displacement vectors (2x_i,0,-x_i²,0), i=1,...,m. For the normal with x=x_j, its score at clone i is
2x_i x_j-x_i²=x_j²-(x_i-x_j)²,
strictly maximized at i=j. Thus every one of the 2m pairs occurs once, giving exactly K_{2,m}. This achieves the planar maximum 2(k_u+k_v)-4 on the available k_u=2,k_v=m labels. This assertion concerns the distinct pair catalogue. It does not claim that all corresponding fine tetra form a linear family, since they may share other macro labels along adjacent old facets.

## 5. Consequence for one-level linear transversal refinement

Let P now be simplicial, and consider a marked set of old tetra facets. Replace every old vertex a by a cloud of k_a≥1 distinct labeled clones. Suppose a collection of selected refined tetra, each using exactly one clone from each of the four labels of one marked old tetra facet, obeys strict first-order port selection at each such old facet, and is linear. (In particular unique strict selections allow at most one such refined tetra over the same old tetra.) Let G be any graph of old pairs hitting every old marked tetra, so a pair in G contained in such a tetra is an actual old polytope edge.

Charge each selected fine tetra to an old hitting pair in its macro tetra. For each old edge uv, the collection charged there is at most max(1,2(k_u+k_v)-4) by sections 1–3: otherwise some realized actual pair of clone labels repeats, violating linearity. It follows that the number of marked refined tetra is at most
sum_{uv in G} max(1,2(k_u+k_v)-4)
≤ 2 sum_a deg_G(a) k_a.
In particular if the old marked family has a bounded-maximum-degree pair cover, then this one-level linear refinement can have only O(sum_a k_a) tetra. Cyclic four-polytopes, whose entire facet family has a bounded-degree endpoint-adjacency pair cover, are one example. More generally for any fractional old pair cover x_e (nonnegative weights with total contained weight at least one per marked old tetra), the same counting weighted by x_e gives the upper sum_e x_e max(1,2(k_u+k_v)-4). This permits weighted clone sizes.

The result is a quantitative restriction on a strict first-order all-distinct-parent mechanism. It does not forbid ancestry patterns with repeated parents, refinements whose same-order displacement scores tie, different higher-dimensional normal cones, or the repeated-level construction of the preceding rank-one cylinder packet, which accumulates a linear number of cross tetra at each level and reuses the same labels in local copies. In particular it is consistent with the genuine Omega(N log log N) linear family over the whole recursive hierarchy. The original C6 four-polytope independence problem remains open.

## 6. Exact replay

The checker constructs genuine small four-polytopes from moment-curve and rank-one-cylinder stocks. It extracts their strict tetra facets by exact integer covector tests, and obtains each actual edge ring by the adjacency cycle of the incident tetra (an adjacent pair shares a ridge). For many rational integer clone displacement banks, it checks the endpoint cyclic no-ABAB property and the joint pair bound. The sharp controls explicitly construct the rational Q-polar vertices plus e_3,e_4,-e_3,-e_4, recover the actual edge rings and verify each K_{2,m}, m=2,3,5,8,12. No numerical support tests occur. Run node check.js and compare control.json.
