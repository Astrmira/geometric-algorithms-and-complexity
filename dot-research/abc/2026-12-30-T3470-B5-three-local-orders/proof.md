# Fixed-rim B5: exact three-arc local order realization

## Scope and notation

This is a structural theorem about ordinary plane pseudosegment arrangements in a closed disk, with prescribed cyclic order of marked terminal points on the rim. It applies to the pseudosegment normal form of the preceding signed reachability result, but the geometric theorem below is independent of the existence of the original signed network. In the B5 application we use only actual no-old-old comparator stocks with no unary self-conflict. No assertion about efficient search, general complexity classes, or B2 is made.

Let E be an arbitrary simple graph on distinct cyclically ordered boundary points 0,...,n−1. Each edge i={a_i,b_i} is oriented from its lower to its higher label. Distinct edges define *crossing neighbors* precisely when their four distinct endpoints alternate on the rim. We prescribe an arbitrary total order L_i of all crossing neighbors of each i. We seek a family of simple proper arcs (interiors in the open disk) for E, with intersections exclusively:
- common old endpoints of incident edges;
- one transverse interior crossing for each alternating pair;
- no triple interior crossing, no tangencies, no shared interior segment, and no other intersections.

Thus incidence at a shared old terminal is allowed and must not be mistaken for an interior crossing.

For distinct edges i,k define s(i,k)∈{0,1} as follows. Choose the source a_i unless a_i is an endpoint of k; in that case choose b_i. The chosen terminal is distinct from both k endpoints because i≠k. Set s(i,k)=1 if the chosen terminal is strictly between a_k and b_k in the linear order, and 0 otherwise. If i shares a boundary terminal with k, they are noncrossing. In any proposed arrangement, the whole open i arc must then lie on the side of k containing its other terminal; this explains the special source convention.

For a crossing pair i,j and any third distinct edge k, define

  S(i;j|k) = s(i,k) XOR [ k appears before j in L_i ].

If k does not appear in L_i the indicator is zero. When k does appear, only one crossing of k is permitted so this is precisely the side of k occupied by the proposed point i∩j.

## Theorem: local side equations are sufficient

The prescribed family of orders is realized by an actual arrangement of proper arcs of the stated kind if and only if for every crossing pair i,j and every k distinct from both,

  S(i;j|k)=S(j;i|k).                 (1)

In particular, the global geometric feasibility of these intersection orders is equivalent to feasibility of all restrictions to three arcs.

### Necessity

Each properly embedded simple arc ∂ divides the disk into two sides, by the Jordan crosscut theorem. The side marked 1 is the side incident to the open rim arc from its lower to its higher endpoint in increasing cyclic order. Along the interior of i its side relative to k starts at s(i,k). If i crosses k it flips exactly once, at the prescribed unique crossing, and otherwise it never flips. At the actual crossing i∩j, i and j must be on the same side of k, since interior triple intersection is forbidden. This proves (1), including cases where k shares an old terminal with either arc.

### Face lemma

For any already-realized family of such arcs, every component of the complement in the open disk is the interior of a closed Jordan disk. The closed faces may share vertices or boundary segments with other faces, but the boundary of *each single face* is a simple closed curve (possibly piecewise topological arcs), not a repeated-corner walk. Furthermore, the face is uniquely determined by its side vector with respect to all arcs.

Prove by induction on the size of the realized family, in any insertion order. The starting disk is a closed Jordan disk. Along the next arc P all successive sign vectors relative to the old arcs are distinct: each crossed arc changes its own bit exactly once, no other bit changes, and no bit changes twice. A point at a crossing is on a face boundary, and an open segment between consecutive crossings lies in an old face. The old face lemma identifies faces uniquely by the sign vectors, so P visits any one old face at most once. Its segment in that closed face is a proper crosscut with distinct endpoints on the closed face boundary. This remains true if one endpoint is a common old terminal, since P interiors are proper and any other endpoint of this segment is either a distinct crossing point or the other distinct terminal. At an old shared endpoint the segment enters a sector incident to that face; there is no second occurrence of a corner in its boundary by induction. Each crosscut divides one closed Jordan disk into two closed Jordan disks, by applying the planar Jordan/Schoenflies theorem, and the two new open faces have opposite sides of P. For untouched faces there is a constant P side. Distinct old faces remain distinguished by their old side vectors; the two descendants of a split face by the new bit. This proves both properties. If desired one may work entirely piecewise linearly, replacing the initial disk by a convex polygon with the marked terminals and inserting polygonal crosscuts in polygonal faces.

### Construction by induction

Start with the empty family and insert arcs in an arbitrary fixed order. Suppose all earlier arcs already have their crossings in the correct restricted order and satisfy the face lemma. Let the next arc be P, and let Q_1,...,Q_d be its prescribed crossing-neighbor order restricted to the earlier arcs.

For each Q_j choose x_j in the relative interior of the unique current subarc of Q_j where the new Q_j∩P crossing belongs, using the given order on Q_j restricted to earlier neighbors plus P. This is a nonempty open subarc between two successive existing crossing points or old endpoints. It contains no old crossing or old terminal. These x_j are distinct from one another: they lie on different old arcs and avoid existing crossing points. It is immaterial where in this open subarc we choose the point.

Define the intended side-vector sequence v_0,...,v_d, starting with all s(P,Q) and flipping each Q_j bit at step j. For any old S≠Q_j, the side of x_j relative to S is exactly S(Q_j;P|S), since the existing order on Q_j is correct and the new crossing is inserted in its prescribed slot. Equation (1), with crossing pair P,Q_j and third arc S, equates this to S(P;Q_j|S), the common S bit of v_{j−1},v_j. Since x_j is in the open segment of the old arc Q_j, it is incident to exactly two local open faces, one on each side of Q_j. Their full side vectors must be v_{j−1},v_j, in some order. By the face lemma these are unique actual faces. There is no unspecified global choice of face.

The same is true at the initial terminal of P for v_0, and the final terminal for v_d. Here we must handle other earlier arcs with that terminal. Their order in the interior fan at a common terminal is forced by the cyclic order of their other terminals: two proper arcs with the same first terminal and distinct other terminals, otherwise disjoint, cut off consecutive boundary intervals in the same order. This follows immediately by applying the one-arc Jordan separation to the other arc. Therefore the sector of the new P determined by its other endpoint lies on the required side of every earlier arc incident there. Arcs not incident to that terminal have a small neighborhood of it entirely on one side, given by its own position on the rim. Thus v_0 labels a sector incident to the initial terminal. At the final terminal the same construction gives v_d: every required crossing toggled exactly once, and alternation implies the endpoint is on the opposite side exactly for crossing neighbors; incident arcs never toggle and take the side of the other terminal. A terminal with no earlier incident arc has the single interior sector. This also covers d=0.

Every sign vector v_0,...,v_d is distinct, so the old faces they identify are distinct. For each consecutive pair in the list

  a_P, x_1,...,x_d, b_P

connect the two boundary points by a simple proper crosscut in the unique face with the corresponding vector, in its open interior except for the endpoints. These endpoints are geometrically distinct. Existing old crossings and unrelated old terminals are avoided because they are on face boundaries. We can arrange the very short endpieces at each x_j to enter from the two opposite Q_j sides as a transverse crossing; at old shared endpoints choose the prescribed fan sector. This follows either from a small local disk or piecewise linear replacement. Different segments of P lie in different open faces, so they have no mutual interior intersection. Their concatenation is the desired simple proper arc, crossing each Q_j exactly once at x_j and no other old arc. All existing order prescriptions remain correct, including at crossing Q_j. The face lemma is preserved. Induction proves sufficiency.

All restrictions to three arcs are necessary. If each such restriction is realizable then (1) follows by necessity on that triple, and sufficiency gives the whole arrangement. If fewer than three arcs exist, all allowed orders are vacuous or singleton, and the same induction applies.

### Explicit elementary forms

The side equations are often easier than separate crossing-order rules. On a three-arc restriction with zero or one crossing, there is no nontrivial relative crossing order; it is always realizable by slightly generic straight chords of a convex rim. With exactly two crossings, both involve one arc P, and the other arcs Q,S are disjoint except possibly for a shared old terminal. The order of Q,S along P is forced by the side equations (equivalently by the order of the two nonshared rim endpoints on one common side of P). With three crossings, the six endpoints can be cyclically written i,j,k,i',j',k' for the three arcs ordered by their smaller endpoint. Orient in that endpoint order. For each arc ask whether its two crossing neighbors occur in increasing index order. The three Boolean answers are all equal, yielding exactly two valid patterns. This is checked directly by (1) and corresponds to the two possible sides of the three-crossing triangle. These triple laws, together with the requirement that each L_i is a total order, replace a global genus/Euler test.

## Corollary: exact signed local-order characterization of fixed-rim B5

Use the preceding hyperbolic pseudosegment normal-form theorem (the separate proof archive on the global signed canonical paths / ideal polygon development). It reduces an actual realizable signed demand graph, with all old points on the rim, to a family of the pseudosegments above and a switch orientation at each crossing. Each oriented demand arc passes through a signed literal of the crossing pair; it continues through the complementary pole via the matching edge. At a crossing of two arcs, the signs of their entering literals can be either equal or opposite. Both choices are physically splittable in the tiny crossing disk: the two entering flags assigned to each matching pole are adjacent in the four-arm alternating rotation. Different crossing disks are disjoint. An isolated uncrossed arc is represented by a private pair. Comparator edges connect the exit pole of the previous crossing to the entry pole of the next along each arc, with its old endpoint comparator at the two ends.

For each pair of crossing arcs choose the switch bit, and for each demand arc choose a total order of all its crossing neighbors. Require (1) for every triple. From these combinatorial variables build the finite signed literal network just described. Demand exactness means that propagation of every old root's initial literals through comparator implications never forces both poles of the same pair and that two distinct old roots conflict exactly when the corresponding edge belongs to E. These last conditions are checked in the **full** signed network, not merely along individual demand arcs. In particular the local side equations alone do not guarantee absence of unwanted conflicts.

Necessity comes from the previous independent pseudosegment normal form plus (1). For sufficiency, the present theorem realizes every locally consistent prescribed crossing order by actual disjoint-sector plane arcs; split them with the chosen switch bits into the physical adjacent pole fans. The signed literal projection is exactly that of the finite prescribed network, so its no-unary/edge-exactness properties give an actual plane B5 realization. This gives a complete purely combinatorial characterization by switch bits, per-route total orders, triple side equations, and exact signed propagation. It does not claim an efficient search method or that earlier coarser necessary switch/order/suffix/fan tests were sufficient. In particular it does not turn this ordinary geometric representation problem into any broader complexity-class statement.

## Independent replay

The independent Node program enumerates intersection orders for all demand graphs on 3–5 terminals and on 6 terminals whenever the product of factorials of crossing-neighbor counts is at most 128. It also samples orders on random demand graphs with 6–12 terminals. For each order it compares (1) against a direct Euler rotation system with an explicit spacer marked rim, prescribed cyclic fan at each old root, and the four crossing flags ordered by their terminal labels. Since the rotation graph is connected through the rim, this independently tests genus zero for precisely the prescribed combinatorial arrangement. For every positive order, a second procedure truly constructs the arrangement by face boundary subdivisions and cuts. It computes all actual face side vectors after each insertion using a dual BFS that forbids traversal across the relevant old arc, verifies their uniqueness, chooses the exact face by predicted vector, subdivides the old edge in both incident faces, and cuts distinct actual faces. The resulting crossing orders, single-visit face boundaries, full rotations at old roots and crossings, and every dart are checked. This second construction does not use Euler as its decision rule. See source and deterministic native output. No skipped six-terminal order bank contributes to exclusion. 
