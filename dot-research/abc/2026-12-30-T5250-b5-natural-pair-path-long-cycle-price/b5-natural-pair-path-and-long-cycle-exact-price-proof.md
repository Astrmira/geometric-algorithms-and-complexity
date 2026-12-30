# Exact natural circular price of pair path and cycles

## Statement

Use the actual signed hidden-pair planar model in a single disk, with distinct old roots on the rim, all comparisons physically embedded inside it and no direct old-old comparisons. Each old root has a nonempty trace in the satisfiable hidden bank. The demand graph is precisely the conflict graph of those traces.

For a path of r>=3 two-old groups G_0,...,G_{r-1}, require each group to be an edge and each pair of consecutive groups to be joined by all four cross edges; no edges between other groups. In the natural circular order G_0,G_1,...,G_{r-1}, with the two roots of every group consecutive, the minimum number of actual paid pairs is

  t(P_r[K_2]) = 2r-2.

For the analogous cycle of r>=5 groups in the natural cyclic order, the minimum is

  t(C_r[K_2]) = 2r.

The earlier independent all-orders feasibility theorem for standalone pair strips/cycles says these natural and reverse orders are all the feasible orders of C_r[K_2] when r>=5. Thus the cycle price covers every feasible order in that range. The path theorem here deliberately does not cover all its nested orders. For r=2 the path is simply K4 and has price 3. The cycle r=4 is excluded because its opposite groups have two common neighbor groups, unlike longer cycles.

## 1. A crossing-support lemma for any fixed rim demand graph

For a required old conflict edge xy, let S(xy) denote the paid coordinates on which x and y force opposite signs. This set is nonempty by the binary-clause pair-consistency and actual conflict-path bridge. Every actual simple conflict path between x and y visits only coordinates in S(xy): its two endpoint requirements force opposite signs on every visited matching coordinate, by the implication prefix and reverse-complement suffix.

For two demand edges xy and uv with four distinct alternating endpoints on the prescribed disk rim,

                         S(xy) ∩ S(uv) ≠ ∅.

Indeed if the two supports were disjoint, choose any two actual simple conflict paths. They are coordinate-disjoint and physically disjoint, since their endpoints are distinct roots and no old root occurs internally, contradicting the disk Jordan crosscut property. This is stronger than just checking whether four endpoints induce the required crossing-completion edges. It is a condition on the actual forced-sign codes. It applies regardless of the hidden comparator SCC structure.

## 2. One distinct group-splitting coordinate per group

Within each group the two old roots conflict, so some paid coordinate has opposite signs forced by its two roots; call that coordinate splitting the group.

A coordinate cannot split two nonneighbor groups, since their old roots have no cross conflicts and a split gives both signs. Nor can it split two adjacent groups in the present natural orders. To see the latter, write those consecutive groups in rim order A0,A1,B0,B1. All four form a clique. By the previously proved forced-sign interval theorem, the opposite force sets on this clique must be circular intervals. If a single coordinate splits both groups, after possibly reversing its sign the only permitted sign pattern across the four consecutive roots is +,-,-,+; the alternating pattern +,-,+,- violates the interval condition already on this K4.

If there is a preceding neighbor group C of A not adjacent to B, then its roots cannot force either sign of the coordinate, as B has both signs and C has no edge to B. But the H-neighbor list of A1 in clockwise order starting after A1 contains B1, then the two C roots, then A0 (ignore any nonneighbors in between). Both B1 and A0 force +, whereas the intervening C roots do not. This violates the interval condition for A1 forcing -. If instead there is a following neighbor group D of B not adjacent to A, the symmetric argument at B0 uses its neighbor order B1, D roots, A0. At least one of these situations exists for every adjacent group pair in a path r>=3. Both exist in a cycle r>=5. Hence the r group-splitting demands require r distinct paid coordinates.

The argument uses whole-word force signs; no assumption about how the old contacts are directly wired is made.

## 3. One distinct nonsplitting separator coordinate for every internal path group or cycle group

Take three consecutive groups A,B,C around a center B. The four roots A0,B0,B1,C0 occur in that cyclic order. The demanded edges A0-B1 and B0-C0 have alternating endpoints. The crossing-support lemma produces one coordinate at which each of those two pairs forces opposite signs. A0 and C0 are nonneighbors, hence must force the same sign at this coordinate, say +. Consequently both B0 and B1 force -.

This coordinate cannot split B since its two roots have the same sign. It cannot split A or C because they are nonneighbor groups and each contains a root forcing +. It cannot split any other group either: if a group splits at a coordinate, it must be adjacent or equal to every group with any forced sign there. In a path, the only group adjacent-or-equal to both A and C is B. In a cycle of length at least five, their unique common neighbor group is also B. These facts follow directly from the quotient path/cycle's graph distances. Thus the separator coordinate does not split any group at all.

More precisely the opposite (-) sign is supported only in B: any other group with that sign must be adjacent-or-equal to both A and C, so cannot exist. The (+) sign can be supported only in A or C (or B, whose two roots already force -). It has a root in both A and C. Such a coordinate cannot serve as a separator for another center group. Its one sign's support spans the two groups A,C, while its opposite sign is confined to B; another center would need two distinct extremal groups on one sign and both roots of its own group on the other, forcing the same B. This also covers the cycle case: the uniqueness of the common neighbor of A,C for r>=5 is essential.

Count one distinct nonsplitting separator for every r-2 internal path groups, or for all r cycle groups. These are disjoint from the r splitting coordinates in Section 2, yielding t>=2r-2 and t>=2r respectively. Both lower proofs are analytic and do not assume budget minimality, active rank saturation, or a finite stock search.

## 4. Matching true construction

Use one private paid pair d_i^0,d_i^1 for each group i. Its two roots directly require respectively d_i^0,d_i^1, and no other old root contacts these private pairs; no hidden comparator is incident to them.

For a path, give each internal group i=1,...,r-2 one more paid pair p_i,q_i. Both roots of group i directly require p_i. Both roots of endpoint group 0 require q_1; both roots of endpoint group r-1 require q_{r-2}. Add a comparator (q_i,q_{i+1}) between every consecutive pair of internal groups. For a cycle, every group gets its own p_i,q_i with both roots requiring p_i and comparators (q_i,q_{i+1}) cyclically.

All desired conflicts are immediate: private pairs split each group; adjacent internal groups would set both endpoints of their comparator false; an endpoint and its internal neighbor require opposite poles of the same paid pair. There are no additional conflicts. For any nonadjacent old pair, or any single old word, assign the explicitly required signs on the private pairs and separator pairs. They are consistent. Set all unforced separator pairs to q and all unforced private pairs arbitrarily. The only way a comparator q_i OR q_j could fail would be if both p_i and p_j were explicitly required; that would be precisely an adjacent internal-group demand, absent in the pair being extended. Therefore the chosen word(s) extend to a full model. This exact row argument does not rely on empirical pair tests.

### Genuine disk embedding of the path

Place the old roots of group i at (12i+4,0),(12i+8,0) along the boundary of a rectangle, all ordered from left to right. Put internal p_i=(12i+6,4), q_i=(12i+6,12). The q_i comparator spine is horizontal, above all p_i old contacts, and the vertical matching edges p_i-q_i are disjoint. The two endpoint contacts attach to q_1 and q_{r-2} through the left and right flanking wedges; their interiors are strictly outside the other groups' fan regions and meet the spine only at the appropriate endpoint q. For the left end this follows, for example, by linear interpolation: the segment from the rightmost old endpoint at x=8 to q_1 at x=18 has x<18 for y<12, and remains strictly left of the left p_1 fan edge from x=16 at y=0 to x=18 at y=4 for 0<=y<=4; the other endpoint ray lies further left. The right end is the mirror image. When r=3 both endpoint fans meet the same interior q from opposite sides, also without intersection.

Each group's two old spokes have a common tip (its p_i for internal groups or its neighbor's q for endpoints). In the open triangle between the two spokes and the boundary old edge, put the two private poles using barycentric weights (3/4,1/5,1/20) and (1/5,3/4,1/20) on (old0,old1,tip). Each old root attaches to its corresponding private pole and the two private poles are matched. This simple three-edge private chain lies in that triangle and meets the fan only at its terminal old roots. The triangles for different groups have disjoint interiors, since the fans themselves are disjoint aside from an allowed common endpoint tip. Thus the entire claimed graph consists of actual noncrossing segments in the rectangle, with all old vertices on its rim and all hidden poles strictly inside. A disk homeomorphism places any prescribed old rim points of this cyclic order while preserving the actual embedding.

### Genuine disk embedding of the cycle

Place group i's two old roots at unit circle angles alpha_i +/- delta, alpha_i=2pi*i/r and delta=pi/(3r). Put p_i and q_i on the alpha_i radial ray at radii 3/4 and 1/4. The q_i form a simple inner convex polygon, whose edges are the cyclic comparators and meet radial p_i-q_i matching edges only at their inner endpoints. The fan triangle from p_i to the two old roots lies in its isolated angular sector of width 2delta<2pi/r, and lies outside the inner polygon (its projection on the center radial unit vector is >=3/4, since cos(delta)>3/4 for r>=5). Distinct such sectors have disjoint interiors. Add each private three-edge chain in its own fan triangle using the same barycentric weights as above. Every actual edge is noncrossing and all old roots lie on the one circle. As before the circular order is the only fixed-rim topological requirement.

The independent construction replay uses scaled integer rectangle coordinates, and very close integer approximations of the circular arrangement. For the circular controls it checks each hidden and nonincident old vertex strictly on the inner side of every prescribed rim edge, using exact integer determinants; for all stocks it checks nonincident segment disjointness and no overlap of incident edges using exact integer determinants and bounding boxes. It also checks all old pair conflict/compatibility by actual row extension, and explicitly enumerates all hidden Boolean rows for the smaller stocks. The analytic construction is not dependent on the finite coordinate approximations.

## 5. Scope

This closes the natural path price at every size and the longer cycle price at every feasible circular order, not the arbitrary nested path price or the special four-cycle. The all-order path feasibility theorem and its exact order/sign counts are separate, and the previous two-order P3 exact price remains valid. The crossing-support lemma itself is general for the original no-direct distinct-rim physical model.
