# Exact 2t clique capacity for two monotone-chain sign banks, at arbitrary sizes

**Setting.** The free-placement polar network has two opposite physical poles per paid variable, matching edges, inter-pair comparisons and no direct old-to-old wires. Suppose its productive hidden sign bank is exactly the Cartesian product of two independent monotone threshold chains, on a and b variables respectively, with a,b>=1 and total t=a+b. Each chain consists of all bit words of the form 0...01...1, one for every cut position. No restriction on sizes a,b is imposed.

**Theorem.** Within this sign-bank class, the largest old clique is exactly 2(a+b). In fact for each individual pair of positive chain lengths a,b, there is a fully physical planar realization of K_{2(a+b)} with exactly that hidden sign bank. This generalizes the earlier two-row construction (one chain of length t-1 and a one-variable row bank) to arbitrary positive lengths of both chains. The upper bound uses only the unsigned contact incidence augmented by the two chain paths, so it does not depend on possible signed splitting details. The construction satisfies full signed physical planarity. No equality for general non-product banks is asserted.

## 1. Trace grid and necessary augmented plane graph

Index the threshold states of the a-chain by its cut i=0,...,a (the number of leading zeros), and those of the b-chain by j=0,...,b. Their allowed sign bank is the integer cut grid

    {0,...,a} × {0,...,b}.

A nonempty old contact word selects an inclusive interval of cut indices in each chain: a specified bit of a chain variable is a lower or upper bound on its cut. Intersect all such bounds. The old trace is therefore an axis-parallel nonempty rectangle

    [l_A,r_A] × [l_B,r_B]

in this grid. Different old terminals of a clique have pairwise disjoint nonempty rectangles. By deleting redundant old contact wires we may keep just the strongest actual lower and upper restriction in each chain, if they are nontrivial. This is the implication-antichain deletion normal form from the preceding theorem, preserving the exact old projection. On a chain interval, the minimum number of contacted variables is two minus the number of its two global endpoints that the interval contains. Thus for a rectangle its minimal contact count d is four minus the number of global grid boundary sides it touches (both opposite sides if it spans that axis).

The hidden bank is unforced, with singleton distinct literal implication classes: within a chain, consecutive same-sign implications generate the monotone order, and across the two chains there are no implications because the sign states are independent. By the earlier cover-wire theorem, the physical comparison wire for every consecutive pair of variables in a chain is mandatory. Equivalently their actual comparison realization contains a chain path after contraction of matching edges, irrespective of redundant comparisons. Delete other hidden comparisons. The resulting **augmented unsigned incidence graph** is plane: it consists of all pair-coordinate vertices, the two path edge sets of consecutive chain coordinates, and the old-to-pair contact edges corresponding to the actual rectangle restrictions. This is a graph minor/subgraph of the physical plane network. Its contact-only subgraph is simple bipartite, so for a clique of n old sites we have the necessary budget

    sum_i d_i <= 2(n+t)-4.

The augmented graph is retained in the following reductions precisely to justify contraction of consecutive threshold coordinate blocks.

## 2. The proper rectangle core: the four-corner bound

First suppose no old rectangle spans either entire axis. Each interval is then proper and contains at most one of its two global endpoints. Every old rectangle has contact count at least two. More importantly a rectangle of count exactly two must touch one boundary in each axis, so it contains one of the four global grid corner cells. Because the old rectangles are disjoint, at most four of them have contact count two. All other rectangles require at least three contacts (four if they touch no outer boundary). Thus

    sum_i d_i >= 3n - 4.

Together with the plane contact budget, this gives 3n-4<=2(n+t)-4, hence **n<=2t**. This elementary bound is sharp in the sphere construction below, where exactly four corner rectangles cost two and all other boundary cells cost three.

## 3. Remove spanning strips without losing the augmented plane condition

A rectangle spanning the full a-axis is a horizontal strip: its b-interval must be disjoint from the b-interval of *every other* old rectangle, since all nonempty a-intervals meet the full a-axis. In a disjoint family a horizontal and a vertical spanning strip cannot coexist (they meet in at least one cell), except for the trivial sole full-grid rectangle. If the family consists of only horizontal strips, its size is at most b+1<=2t, already within the claimed bound.

Suppose instead there are s>=1 horizontal strips and other rectangles. Remove all s such old words and remove the b-cut rows occupied by their b-intervals. The strips have disjoint nonempty row intervals, so the number R of deleted rows is at least s. There is at least one retained row because every other rectangle is nonempty and avoids the deleted rows. Order the retained rows increasingly and identify them with a compressed chain's cut indices 0,...,b', where b'=(b+1-R)-1=b-R. Every remaining rectangle's b-interval maps to an inclusive interval of this compressed order; since it was disjoint from the strips, its entire trace maps bijectively to that reduced rectangle. Thus the retained traces remain nonempty and exactly disjoint.

Here is why the reduction preserves the necessary augmented **unsigned** planarity, rather than merely the combinatorial grid. On the retained cut rows, each original b-chain variable's sign predicate is either constant (if its threshold lies entirely before or after the retained cut range) or the threshold between two consecutive retained rows. All original variables inducing the same surviving threshold are a contiguous block along the original b-chain path. Delete constant endpoint coordinates. Contract each contiguous block of identical-threshold pair vertices along their chain edges to a single new pair vertex. The consecutive edges between blocks form the compressed chain path. These deletion/contraction operations are available in the augmented plane graph from Section 1. Remove the s old strip vertices and their edges; map each remaining contact to its surviving threshold, deleting contacts to constants and merging duplicated incidences. This gives the new contact-chain graph as a graph minor/subgraph, hence plane. Redundant remaining contacts can again be reduced to the interval's necessary strongest bounds. This argument is exclusively unsigned after contracting the original matching edges; it does not make an invalid claim of preserving a sign-separated physical pole embedding under threshold identification.

The symmetric vertical strip reduction works in exactly the same way. After the horizontal step the other chain retains length a and the compressed b-length is b-R. The new counts n',t' obey

    n'=n-s, t'=t-R,
    n'-2t' = n-2t +2R-s >= n-2t+s.

Thus a hypothetical counterexample n>2t remains a strict counterexample after every strip removal, with strictly growing excess and decreasing t. Repeat as long as a spanning strip exists; a compression can create new strips, and those are handled by the next step. The process is finite.

If both remaining chain lengths are positive and no spanning strips remain, Section 2 contradicts n'>2t'. If one length is zero, all remaining traces are disjoint integer intervals in the other chain, whose number of cut positions is t'+1. For t'>=1, n'<=t'+1<=2t', again a contradiction. If t'=0, the product bank has a single cell and at most one nonempty disjoint trace. Starting at t>=1, at least one strip reduction would have been necessary to reach zero, and the excess would have increased by at least one on top of the initial positive integer excess; thus n'>=2, impossible. This excludes every hypothetical counterexample and proves the upper bound for arbitrary chain lengths.

## 4. Physical planar lower construction for every positive a,b

Take the four corner cut cells, all 2(a-1) noncorner cells along the two a-direction boundary edges, and all 2(b-1) noncorner cells along the two b-direction edges. There are exactly 2(a+b) such cells in the cut rectangle. For each chosen cell (i,j), create one old terminal whose necessary contacts fix exactly that cut in each chain. At a chain extreme only one contact is needed; at an interior cut the two contacts fix the last leading zero and first trailing one. Every resulting trace is a distinct singleton cell, so all are nonempty and pairwise disjoint. The actual chain comparison bank is unforced and all old disjoint traces give the exact old clique serving paths by the signed-reach equivalence proved earlier; alternatively one can explicitly travel along each chain's signed implications to compare two different cut indices. Singleton positive feasibility excludes self-reaches.

We give a full plane signed physical construction rather than relying on the grid alone. Along each chain place a spine of the actual poles in the order

    (negative pole of first variable, positive pole of first variable,
     negative pole of next variable, positive pole of next variable, ...).

The spine edges alternate pair-matching edges with the consecutive monotone comparison wires. Its two endpoints are exactly the poles contacted at the corresponding extreme cuts. (The convention that a contact word bit denotes the sign making its contacted pole negative gives the same order with labels 1,0,1,0,... .)

The four corner old terminals connect the two endpoints of the a-spine to the two endpoints of the b-spine to form one eight-edge boundary cycle of alternating corner old vertices and extreme poles. Use this cycle as the equator of a sphere. Inside its first disk draw the entire a-spine between the two opposite a-endpoints. For every internal a-cut create one top old terminal attached to the b-top endpoint and the two a-poles at that cut's gap; similarly create one bottom old terminal attached to the b-bottom endpoint and the same a-pole gap. These are two noncrossing fans in the two regions bounded by the spine and the upper/lower boundary walks of the disk. In the other disk draw the b-spine between its opposite b-endpoints, with analogous fans from the a-left and a-right endpoints to its internal cut old terminals. No new corner terminals are needed on the second disk. All spokes and matching/comparison edges are precisely the intended physical contacts; the two spines never cross because they lie in opposite disks.

For an explicit spherical face certificate, in either disk let p_0,...,p_{2m-1} be the spine pole order of its m-variable chain. Let h be the opposite chain's extreme fan pole, and o_0,...,o_m the corresponding old cut row, including its two boundary corner old sites. On this side of the spine the faces are the m pentagons

    (o_i,p_{2i},p_{2i+1},o_{i+1},h),   i=0,...,m-1,

and the m-1 triangles

    (p_{2i-1},p_{2i},o_i),   i=1,...,m-1.

For the opposite side of that same spine reverse every such face list, using its other fan pole and its other old row. This gives one disk with the indicated equator boundary orientations. In the second disk choose orientations so that its two fan poles are the a-left and a-right endpoints in reversed equatorial order; its boundary darts then exactly reverse those of the first disk. The replay reconstructs these literal face lists and tests every edge dart and vertex rotation. The combined sphere has n=2t old sites, 2t hidden poles, t matching edges, t-2 hidden comparison wires and 6t-4 contacts (the four corners cost two, all other boundary cells cost three). Thus V=4t, E=8t-6 and F=4t-4, with V-E+F=2. This is a full physical embedding and exact K_{2t} projection.

The earlier one-chain-plus-binary-row witness is just the b=1 special case; no internal cut old terminals lie on the second disk's b-spine in that case. For a single chain alone (the other length zero), the maximum number of disjoint cut traces is t+1, achieved by the ordinary one-row spine; the two-positive-length theorem is the new exact 2t class.

## 5. Exact finite controls

The standalone replay constructs the literal physical graph and spherical face certificate for all 144 pairs of lengths a,b=1,...,12. It verifies every directed edge occurrence, every cyclic vertex link, Euler characteristic, the exact contact costs, and all signed reaches. In total it checks 107,328 ordered old-to-old comparison demands with no self-reaches. The largest control (a=b=12) has t=24 paid pairs and an exact planar K48 realization with 96 physical vertices, 186 edges and 92 faces, well beyond the fixed-budget exhaustive upper theorems.

Separately it enumerates all disjoint inclusive rectangle families on the four small cut grids with a,b∈{1,2}, totaling 6,120 families, and 1,000 deterministic larger random disjoint packings. The strip reduction explicitly removes occupied cut rows, relabels surviving intervals, checks exact disjointness and excess inequality, and iterates the symmetric procedure. It verifies 2,174 strip-compression steps, 6,603 no-strip four-corner deficit tests and 366 one-axis interval tests. The planarity preservation in the upper proof is an elementary graph-minor argument along actual chain edges, not an empirical claim that all those generated rectangles have planar contact graphs.

**Scope.** This is an exact arbitrary-size subclass result, not another fixed-budget enumeration. It proves the conjectural 2t threshold for every product of two independent monotone threshold chains, and realizes the threshold for any positive chain lengths. Three or more independent factors or sign banks with non-chain propagation structures are not resolved here.