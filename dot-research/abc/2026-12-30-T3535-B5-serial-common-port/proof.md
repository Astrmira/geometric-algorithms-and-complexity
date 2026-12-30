# Signed planar serial composition and a stronger fixed-template palette lower bound

## Model and statement

Use the original circular B5 signed physical model: all old terminals on the marked rim of a disk; hidden vertices occur in disjoint matched pairs; comparator edges may join old to hidden or hidden to hidden, but no old-old comparator; all actual edges admit a planar disk embedding. Every old terminal forces literals by following an initial comparator and then alternating a matching edge and a comparator edge. No old terminal forces both poles of any pair. Two old terminals conflict exactly when their force sets contain complementary literals. All claims here concern this ordinary geometric representation model.

Take any r≥1 such realizable signed stocks G_i, each in a disk with two distinct distinguished old **ports** a_i,b_i. Assume a_i and b_i conflict in the i-th stock. Every other old terminal belongs to one of the two rim intervals determined by a_i,b_i; call the sequence from a_i to b_i in the chosen orientation the top list and the other sequence from b_i to a_i the bottom list. These lists can be empty or variable length. No restrictions are imposed on the internal topology, hidden comparison cycles, ordinary demand graph, or overlaps of old force sets in an individual stock.

The serial composition has old terminals a=a_1, b=b_r, and all nondistinguished old terminals of every stock, in cyclic order

  a, top_1, top_2, ..., top_r, b, bottom_r, ..., bottom_2, bottom_1.

It has an actual signed realization with paid budget

  t = sum_i t_i + (r−1),

where t_i is the paid budget of the given local realization, not necessarily its optimum. Its exact demand graph is described as follows:

1. a,b conflict.
2. Restricted to {a,b} and the internal old terminals of block i, the demand graph is exactly that of G_i, identifying a_i with a, b_i with b.
3. For two internal old terminals x in block i and y in block j, i<j,

   x conflicts with y  iff  x conflicts with b_i locally AND a_j conflicts with y locally.

In particular, the operation preserves every local induced demand graph including both global ports, while generating a completely specified cross-block demand relation. It is a serial gluing of actual signed geometry, not a disjoint union or abstract graph identification.

## Proof: construct the physical stock

For i=1,...,r−1 turn the old terminal b_i and the old terminal a_{i+1} into two new hidden poles of a single matched pair. Retain every original comparator edge incident at those terminals, with endpoint now the corresponding pole. Join the two poles by one new matching edge. These are the only new paid pairs, and they are mutually disjoint. Retain a_1 and b_r as old terminals. All original matched pairs and every original comparator edge remain.

For actual planarity, place the local disks in series, by orientation-preserving homeomorphisms if needed, with a_i at the left and b_i at the right, and their top/bottom rim lists as above. Use disjoint small boundary arcs around the ports, containing no other old root. Join adjacent disk boundaries by a narrow rectangular tube meeting precisely those two boundary arcs. The union along the chain is a topological closed disk; the joined old port points now lie in its interior. Inside the tube insert the new matching edge between them, leaving the old disk's comparator fan unchanged on its interior side and adding one edge in the former exterior wedge. No other wire passes through the tube. All other old roots remain on the outer rim. The cyclic order follows by tracing the upper and lower boundary of the chain, giving the displayed sequence. One can equally verify the physical embedding using the corresponding plane rotation at each changed port: insert the new matching neighbor in the wedge previously occupied by the exterior rim. Hence the claimed paid budget and physical disk embedding are exact.

## Proof: no unary and the exact conflict formula

An alternating walk from an old terminal x to an old terminal y starts and ends with comparator edges and alternates comparator and matching edges. It contains at least one matching edge because there are no old-old comparator edges, and it cannot pass through an old terminal internally because an internal old terminal has no matching edge. Such a walk exists iff x,y force complementary literals: if the walk exists, cut it at any matching edge, producing the force path of x to one pole and the reversed force path of y to its mate. Conversely concatenate a force path from x to a literal, its matching edge, and the reverse of a force path from y to the mate. This holds whether or not visits repeat. In particular an alternating old-to-itself walk exists exactly when its old root has a unary conflict.

Call the new matching edges the seams. Traversing a seam takes an alternating walk from one local stock to its adjacent neighbor in the serial chain. The sequence of traversals of a walk, if any, is a walk on the path of local stocks. **It cannot reverse direction.** Otherwise consider the first change of direction. At that change, two consecutive seam traversals in the seam sequence cross the same seam in opposite directions, with no intervening seam. Between those two matching-edge traversals the physical walk starts at the next stock's former old port, leaves it along one local comparator, follows only original internal edges of that local stock, and returns to the very same former port along a comparator before crossing the seam matching back. Reinterpret the port as its original old terminal in that stock. This is an alternating old-to-itself walk there, contradicting its no-unary hypothesis. The argument is valid even if the local stock contains cycles or the walk has repeated vertices. Thus the seam sequence is monotone (all rightward or all leftward), with each seam traversed at most once.

Consequently a walk between two internal old terminals belonging to the same stock cannot leave that stock and return; their conflict relation is exactly the local one. A walk between an old terminal and itself also cannot use any seam, and without a seam it would violate its local no-unary. So all old roots in the composite have no unary.

For x internal in block i and y internal in block j, i<j, a walk must cross seams i through j−1 in increasing order. Its first segment is a local alternating walk x→b_i, each intermediate block contributes a local alternating walk a_k→b_k, and the last segment is a_j→y. These segments start and end with comparators when the local ports are interpreted as original old terminals. Conversely, if all those local conflicts exist, concatenate one witness walk from each stock, inserting the paid matching seam between consecutive local segments. The result is an alternating walk from x to y. The intermediate local a_k–b_k demands hold by assumption, giving precisely clause 3. The same concatenation proves global a→b since all local port pairs conflict. A walk from global a to an internal x in block i exists iff a_i→x locally, because all earlier port passages exist; likewise from x to global b iff x→b_i locally. This includes the first/last blocks and r=1. It completes clause 2.

No force-set or path uniqueness assumptions were used. This construction is exact for any local stocks meeting the model and port-edge assumption.

## Strong palette consequence with common global ports

Recall two realizable six-root stocks on cyclic order 0,1,2,3,4,5:

  H_0 = K_6 minus {05,12,34};
  H_1 = K_6 minus {01,23,45}.

Their explicit 18-paid-pair physical realizations (15 crossings, three private pairs) were established in the separate fixed-template palette archive. Use ports a_i=0,b_i=3, which conflict in both H_0,H_1. Relabel the four internal roots x_i=1, y_i=2, u_i=4, v_i=5 inside each block. The serial gluing yields for every bit word β∈{0,1}^r a realizable graph J_β on exactly n=4r+2 old roots in cyclic order

 a, x_1,y_1, ..., x_r,y_r, b, u_r,v_r, ..., u_1,v_1,

with paid stock of 19r−1. All J_β have the same labelled cyclic order. Clause 2 of the gluing theorem says the induced graph on the six roots {a,x_i,y_i,b,u_i,v_i} is exactly H_{β_i}, in that cyclic order. The rest of the graph is not assumed disjoint; its cross-block edges are precisely the serial formula. Every J_β is connected because its common old ports conflict, and every other root of the complete tripartite local stock conflicts with at least one of the ports. (The bound extends to n not of this form by adding isolated terminals in an unused rim interval. If connectedness is desired there also, attach the extra old roots as a small disjoint hidden star opposite a, producing only their incident conflicts with a.)

In any **fixed complete-terminal template** (the earlier definition: all unordered terminal pairs drawn as proper pseudosegments, then nondemand curves removed and switch signs freely chosen), consider the actual crossing order of the demanded arc a→b with the two demanded crossing arcs x_i→u_i and y_i→v_i. The six-root diameter forcing lemma applies to the induced graph regardless of additional edges or other crossings. To reiterate it in these labels: for both H_0,H_1 the a→b crossing with x_i→u_i must put x_i on the entering sign and u_i on its mate; the a→b crossing with y_i→v_i must put v_i on the entering sign and y_i on its mate. The opposite signed relationships would force the missing edges of the corresponding local H. If x_i→u_i crosses the a→b route first, the first entering literal implies the second, forcing x_i–y_i, absent in H_0. If y_i→v_i crosses first, analogously v_i–u_i is forced, absent in H_1. Thus H_0 requires y_i→v_i first, H_1 x_i→u_i first. Propagation on the a→b route holds even if other crossings lie between the two.

Every fixed template has a single vector of these r relative crossing order bits on the shared a→b arc. It therefore supports at most one J_β. All 2^r graphs are realizable by the serial construction with identical terminal cyclic order. It follows that **any universal fixed full-template palette for all realizable n-terminal circular demand graphs must have size at least**

  2^{floor((n−2)/4)}  (n≥6).

This strictly strengthens the disjoint-block bound 2^{floor(n/6)} asymptotically; the stronger subfamily can be connected and all order bits are witnessed on one physical demanded route of the normal form. The fixed-template palette for just the displayed family J_β is exactly 2^r, since the earlier necessary-and-sufficient pseudosegment normal form plus unrestricted completion theorem yields at least one complete template for each individually realizable member. The exact bound is a structural barrier to a small shared geometry palette, not a statement that a graph-specific physical layout cannot be found, not an optimal paid-price theorem, and not a broader computational-complexity statement.

## Independent native controls

The replay embeds the entire explicit graph, full rotation, and demand edges of both six-root bases directly. It also creates arbitrary contiguous bipartite star stocks, with variable top and bottom list lengths and randomly isolated internal old vertices, and verifies their actual plane signed rotations and their ground-truth conflict graph. For each serial composition it relabels the actual physical poles, changes the two former port fans into the two poles of each seam, joins them by a matched edge, and reconstructs the entire marked-rim rotation. It checks every matching edge, every actual dart, Euler characteristic and connectivity of the physical rim graph, every old root's no-unary closure and every pair projection against the analytic formula. It separately checks all old-port and local induced relations from the global projection (not merely the pairwise formula used to select expected edges).

The run tests all 510 binary words for 1≤r≤8, and 120 independently mixed serial stocks of 1–8 components, with 315 independently generated true star controls. In total: 630 compositions, 3,456 actual paid seam pairs, 17,396 composite old roots, up to 43 at once, 256,624 exact projection comparisons, 19,090 no-unary checks (including standalone inputs), 85,634 local restrictions, 194,623 cross-block formula checks, 32,272 port checks, and 565,250 physical rotation darts. The 510 binary composed graphs are all connected, with 3,586 independently checked forced diameter bits and no duplicate bit word within any fixed r. The largest paid composed stock has 151 pairs. All numeric data are native deterministic JSON, with an exact source and manifest. The analytic argument, not an exhaustive finite cutoff, gives the arbitrary-size composition and palette lower bound.
