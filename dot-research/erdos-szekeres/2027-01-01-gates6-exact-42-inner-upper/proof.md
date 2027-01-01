# Six outer vertices, two three-edge gate arcs: exact strengthened finite bound of 42 inner points

## Scope and result

Consider a real planar general-position stock P=H∪Q with six actual outer convex-hull vertices H=(v_0,...,v_5) numbered counterclockwise and χ(P)=6. Assume every entire line through two inner points intersects the two boundary chains v_0→v_3 and v_3→v_0 once each. Equivalently these lines all strictly separate v_0,v_3; no line contains a hull vertex by general position.

The existing two-gate construction of main experiments/erdos_szekeres_20261231/gates.md gives 54 possible distinct path labels for the inner points and the old elementary exclusion leaves at most 52. We strengthen this restricted case to

    |Q|≤42,  |P|≤48.

This is not the desired ES bound |Q|≤26, nor a statement for arbitrary six-outer-point sets. It is an exact new partial upper bound for the specified 3+3 gate model. It follows by generating a self-contained family of 334 inclusion-minimal forbidden occupied-label sets and independently verifying a DRAT proof that at least twelve labels must be omitted. A twelve-omission witness for this particular finite hypergraph is also checked; it is not asserted geometrically realizable.

## 1. Original gate path labels and new local options

Apply exactly the already proved gate scan in gates.md with p=q=D=3, K=6. It assigns each inner point a distinct monotone lattice path from (0,3) to (4,7) inside the band 1≤Y−X≤5. Denote its four numbers of vertical steps before its successive horizontal steps by z=(z_1,...,z_4), 0≤z_1≤...≤z_4≤4. The band condition is precisely

    1≤3+z_i−i,  3+z_i−i+1≤5   (1≤i≤4).

This gives 54 possible paths. The path's ordered vertices from start to finish are explicitly reconstructed by check.py. Let t=0,...,8 be the vertex position along that path.

Assign each inner-inner edge its **forward orientation** from entry on the first chain to exit on the second chain. All forward directions lie within one open half-circle, so they give a common increasing projection order, as proved in gates.md. Let entry edge have index a∈{0,1,2} and exit b∈{3,4,5}. Its strictly right-side outer vertex set is {v_(a+1),...,v_b}. Every line through two inner points must leave at least two outer vertices on either side when χ(P)=6: otherwise two inner points replace the single outer vertex on the smaller side in a polygon of size seven (gapcycle.md). Thus 2≤b−a≤4.

At the forward event x→y, the gate scan gives after-event path vertices satisfying

    a≤X_x<X_y<b≤Y_y<Y_x<6+a.                            (1)

This is equation (3) of gates.md. Take the integer cell (i,j)=(X_x+1,Y_y−3+1), so X_x=i−1 and Y_y=j+2. The gate path-label definition implies w_i<j≤z_i when x has label z and y has label w. Indeed the source at X=i−1 has Y≥j+3, so before its ith horizontal step it has made at least j vertical steps; the target at Y=j+2 has X≥i, so before its ith horizontal step it had at most j−1 vertical steps.

We enumerate as possible options for oriented label pair x→y all tuples (i,j,a,b,l_x,h_x,l_y,h_y) satisfying:

* 1≤i,j≤4 and w_i<j≤z_i;
* 0≤a≤2, 3≤b≤5, 2≤b−a≤4;
* the source path has at least one vertex position t with X_x=i−1 and j+3≤Y_x<6+a, also a≤X_x;
* the target path has at least one vertex position t with i≤X_y<b and Y_y=j+2, also b≤Y_y.

The intervals [l_x,h_x] and [l_y,h_y] are the min/max such path positions t. They contain every actual after-event vertex position with the selected labels and gates. These conditions imply (1), and omitting further physical restrictions only enlarges the option list. Thus every actual edge orientation and gate event has a listed option. For every unordered pair of distinct path labels at least one orientation has options; if exactly one does, that forward direction is forced whenever both labels are occupied. There are 874 such forced directions out of 1,431 label pairs. Only these forced-direction pairs are used below; the others are discarded.

## 2. Forced actual turns with a shared vertex

Suppose two forced-direction edges, possibly traversed backward, meet consecutively in a path x→y→z on distinct labels. Their **forward** events share y, and we compare their angular order in the common forward half-circle. When forward angle increases at a fixed point, both gate indices a,b are nondecreasing (the two hull-boundary intersections move counterclockwise), and the positions along its assigned monotone path are also nondecreasing. This is part of the gate scan proof, independent of direction of traversal.

For any two options p,q of those two forward edges, extract the corresponding intervals of their event positions along the shared path at y. If the path traverses an edge backward, swap which forward endpoint is the shared one. Let these intervals be [l_1,h_1], [l_2,h_2]. Before/after order is necessary as follows:

* first forward event earlier than second requires a_1≤a_2, b_1≤b_2, l_1≤h_2;
* first forward event later than second requires a_1≥a_2, b_1≥b_2, l_2≤h_1.

If one gate coordinate increases and the other decreases, the options cannot coexist at that shared point. We discard just those impossible option combinations. More generally the two displayed tests are only necessary, so allowing any combination passing one of them never excludes a real configuration. If across all option combinations one temporal order is impossible, the other one is forced. Both impossible would forbid the triple; in this finite stock none arise at this test.

Forward directions at a shared vertex are distinct by GP. For the actual traversed edges, a strict left turn occurs exactly when their forward angles increase if both traversals have the same orientation status (both forward or both backward); if one is reversed and the other forward, a left turn occurs exactly when their forward angles decrease, since one adds a half-turn to its direction. This is why comparing both gates and path-event position yields exact forced left/right turns even for mixed-direction paths. Our enumeration yields 6,512 ordered forced turns.

## 3. Two genuine types of forbidden occupied configurations

**Outer arc.** For each forced oriented edge, take the union across its possible options of right-side hull-vertex sets. For a backward traversal use the complements in the six outer vertices. Every actual side set must be contained in this union. For a path whose successive turns are forced left, take the union of these edge masks; if it fits in a proper contiguous cyclic outer vertex interval G of size g≤5, then the actual path with distinct labels has ≤g−1 edges by the convex hull arc lemma in gapcycle.md. That lemma uses precisely the true right-side outer sets contained in G; our use of a larger containing set is valid. When the path has ≥g edges, the path's labels cannot all be occupied. We enumerate all such left-turn paths up to six edges, stopping a branch once a forbidden set is produced or its union contains all six outer vertices. This truncation only omits potential restrictions. There are 28,718 visited path states, producing 22 distinct forbidden label sets (4 of size five, 18 of size six).

**Common endpoints.** Enumerate forward forced-left and forced-right paths of three or four edges, using the same forced-turn comparisons. Two such paths sharing their ordered endpoints cannot both exist if their total edge count exceeds six: by the common projection they are a true cup and cap. Their internal vertices are disjoint if realized, and the union is a convex polygon with the total edge count as its vertex count. If the enumerated paths happened to share some internal labels, simultaneous genuine realization is already impossible by opposite-chain signs. Thus either way the union of their labels is forbidden if the two lengths add to more than six. This goes beyond the earlier full-4+4 ribbon test; 4+3 and 3+4 are also forbidden. We enumerate all such paths/endpoint matches and union with the outer arc sets. The total distinct forbidden sets number 397: 4 size five, 18 size six, 334 size seven, and 41 size eight. Remove supersets of an already forbidden set to obtain 334 inclusion-minimal sets.

These are only sufficient-for-obstruction tests on the **actual** gates, paths and turns. No assumption on arbitrary non-forced orientations, unscanned edges, or nonexistent candidate labels is imposed.

## 4. Exact finite exclusion and independent replay

Associate one Boolean variable to each of the 54 path labels, true meaning omitted from the actual stock. Each forbidden occupied-label set yields a positive disjunction requiring at least one omitted member. Encode at most eleven omissions by a deterministic forward threshold counter: s(i,k) is an auxiliary lower-bound flag that at least k omissions have occurred among indices 0,...,i. Propagate the current true omission to k=1, the preceding threshold forward, and a preceding threshold k−1 plus current true omission to threshold k. Forbid the final threshold 12. These clauses are necessary for any actual ≤11 omissions (choose flags equal to true counts), and any >11 omissions necessarily force the forbidden final flag. The rebuilt formula has 1,608 clauses.

CaDiCaL 3.0.0 under python-sat 1.9.dev28 generates the attached DRAT trace. The solver is not trusted for the result. The self-contained check.py regenerates all 54 paths, every forced direction, option list, forced turn, path obstruction, all 334 minimal forbidden sets, and the identical deterministic CNF using only Python standard library. Its independent watched-literal RUP/RAT implementation then replays the attached proof line by line. Every one of 38,848 additions is verified by reverse unit propagation (zero RAT uses); 34,960 deletion records are applied; the final empty clause is reached at record 73,808. The raw proof is 2,918,145 bytes, SHA-256 c371762c02387ab7a2314085e3bdbf923802659cb926e283b657ea349f96a9f0. The compressed base64 proof is split into manifest-listed pieces; concatenating in numeric order reconstructs proof.b64, which check.py accepts. No SAT package or optimizer is required for replay.

An explicit twelve-omission stock of **labels** meets all 334 hyperedges, as checked by check.py. Thus the finite hypergraph hitting number is exactly twelve, independently of whether that label witness has any physical realization. The actual stock's omitted set must be a hitting set, so it omits at least twelve of the 54 labels and |Q|≤42. This is the promised rigorous partial bound.

The original six-outer-point ES target 32 total points would require at least 28 omitted labels, not just twelve. Other necessary geometric constraints and stronger encodings remain needed.
