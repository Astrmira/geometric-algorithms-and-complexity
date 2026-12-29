# No normalized signed S seven-cycle: separate the two physical Jordan-disk projections

## Result

In the safely normalized actual arbitrary-signed plane B5 clique network, the graph S of suppressed degree-two old words contains **no simple seven-cycle** as a subgraph. More generally the following necessary two-disk signed-relation model applies to any simple S cycle whose literal vertices lie on distinct paid pairs. For length seven its complete finite verification excludes all nine side-mask types, with zero inconclusive. Thus the previous forbidden S triangles, C5, K2,3, theta and overlapping squares are supplemented by C7. This result does not exclude longer cycles or settle the general 2t capacity.

The distinct-paid-pair condition for C7 follows from the earlier short S-distance theorem b5-support-forbidden-bundles: any two distinct vertices of a seven-cycle have S distance at most three, hence distinct physical paired coordinates. The proof is valid in the full clique, not only if the cycle is a face.

## 1. Cut the actual plane network along a simple S Jordan cycle

Let p_0,...,p_{n−1} be the actual hidden contact poles on a simple S cycle (with the degree-two old vertices retained on the physical edges if desired). Its actual boundary is a simple Jordan curve. We assume these n hidden poles have distinct paid coordinates. Each matching edge of one of these coordinates exits the cycle into exactly one of its two complementary open disks; its other actual pole is strictly inside that disk. Every other paid pair has both its poles inside one of the disks: a matching edge cannot cross the Jordan cycle, whose vertices belong to the stated n distinct pairs. A hidden comparison wire, which does not cross the physical old contact paths or matching edges, lies entirely in one of the two disks except possible endpoints on the cycle. Ignore all old vertices and old contact edges except the S cycle's boundary for this necessity argument. The hidden bank concerns only matching signs and hidden comparison constraints.

Represent the boundary coordinate by a Boolean u_i, with u_i=1 meaning p_i negative and u_i=0 meaning p_i positive. For each disk d form the side-local feasible bank W_d projected onto these n boundary bits. It retains all hidden pairs wholly in that disk and uses all comparisons drawn in that disk; the n boundary variables are shared conceptual coordinates between the disks even if a corresponding physical mate lies in the other disk. A complete boundary assignment extends to the original hidden bank exactly when it belongs to both W_0 and W_1: interior variables of the two disks are disjoint, so their local extensions can be combined, and all actual crossings of the boundary are accounted for by these shared coordinates. No comparators between the two disk interiors are possible.

The side-local bank is a projection of a satisfiable binary forbidden-pair constraint bank. Every boundary sign is individually feasible in this local bank because the original normalized global bank has both signs feasible. By the exact closed-literal-union argument of b5-general-faces, a partial assignment extends to the local underlying bank if and only if all pairs of its assigned sign requirements are compatible there. Therefore W_d is characterized exactly by its forbidden pairs of distinct boundary coordinates: a complete assignment is feasible if and only if it violates none of these pair incompatibilities. We do not assume that any relation satisfying the subsequent necessary constraints is sufficient for physical realizability.

Write F_d(i,a;j,b), a,b in {0,1}, for incompatibility in W_d of requirements u_i=a,u_j=b. These are symmetric pairs on distinct coordinates. The same-variable opposition is already intrinsic and need not be a variable.

**Side availability.** If the mate of p_i lies outside disk d, the only actual pole of that coordinate present in this disk is p_i. Comparison wires involving it can only forbid simultaneous positive signs at their physical endpoints. Changing p_i from positive to negative therefore removes constraints on this disk and cannot invalidate a feasible local assignment to the others. As each boundary sign individually is feasible, no nontrivial forbidden pair in W_d may contain the negative requirement u_i=1 when this mate lies outside d. The positive requirement u_i=0 can occur on either side. The replay introduces F_d variables precisely for pairs of sign requirements passing this availability test.

## 2. Necessary implication and alternating-path constraints within a side

At every side, because every sign is individually feasible, a feasible sign requirement i=a cannot be incompatible with both signs of a different coordinate j. The replay forbids F_d(i,a;j,0) and F_d(i,a;j,1) both true. Also exact binary implication concatenation gives

    F_d(i,a;j,b) and F_d(j,1−b;k,c)  implies  F_d(i,a;k,c)

on three distinct boundary coordinates. The two antecedents imply i=a forces j=1−b, which forces k=1−c. These are necessary even if a consequent F variable is unavailable on the side (then the antecedents cannot coexist).

Every side-local incompatible pair has a genuine physical conflict route in the respective closed disk, connecting its two actual boundary poles p_i,p_j, independently of which signs a,b are required. In detail take an exact implication path in the side-only comparison bank from the first required sign to the opposite second. If the initial requirement is negative (u_i=1), its mate is in this disk by availability, so start at p_i along that matching edge and follow the signed comparison/matching path. If the requirement is positive (u_i=0), start directly at p_i, omitting an unnecessary initial match. At the other end, if the target requirement was negative, finish via its inside matching edge at p_j; if it was positive, stop at p_j instead of traversing an unnecessary final match. All intermediate coordinates of the signed path have their mate in that disk: a boundary coordinate whose mate is in the other disk has comparison arcs starting only at its physical p_i-positive sign, and arcs ending only in its p_i-negative sign, so cannot be an intermediate signed vertex. Thus the described path follows actual physical wires entirely on this side. Positive feasibility rules out visiting both signs of a coordinate in a simple directed implication path, as before.

Consider four distinct boundary indices a<b<c<d in cyclic order, and any four required signs on those coordinates. If that side's F_d pairs interlace on (a,c) and (b,d), their actual disk routes must meet. If vertex-disjoint, one can perturb finitely many nonendpoint boundary touches slightly into the disk, and ordinary Jordan separation of alternating arc endpoints prohibits the two disjoint curves. On meeting, either equal-sign concatenation or opposite-sign reverse-complementation yields one of the two alternative pairings of side-local signed incompatibilities,

    (a,b) and (c,d), or (a,d) and (b,c),

with each endpoint retaining its required sign. The sides of all signed paths remain the same because they are subpaths in the same local comparison bank (reverse complement uses the same comparison arcs, with the complementary choice of matched endpoint). The relation is an implication about actual sign pairs, not an inference from planarity of an unsigned contact graph. In particular if a needed pair is unavailable on this side, that alternative cannot be used.

The script enforces this implication by distributing its disjunction of two conjunctions into four ordinary clauses for every four alternating boundary indices and every possible sign pattern. All above tests are necessary, not a sufficient realization characterization.

## 3. The S-cycle's feasible-state requirements

The n S words on the cycle are exactly the n adjacent two-negative conditions u_i=u_{i+1}=1, with indices cyclic. Each must have a feasible witness in W_0 intersect W_1, and no state in that intersection can satisfy two of them, since old traces are disjoint.

Enumerate all 2^n boundary assignments. For each assignment with two or more adjacent negative pairs, forbid its simultaneous membership in W_0 and W_1 by the clause saying at least one selected-sign pair F variable on one of the two sides is true. (If there is no such permitted variable, the empty clause is a contradiction.) For a state having precisely one adjacent negative pair, it is a possible witness for that S word. Introduce a witness selector for each such state; a chosen selector requires every side-local forbidden pair involving its selected signs to be false. Require at least one selector true per S word. The selectors do not prescribe possible actual hidden extensions; those exist when both exact projected local banks allow that state. We need no selector for states with no adjacent negative pair.

In an actual clique all these Boolean requirements are satisfied by its true two local pair relations and one selected witness per S word. Extra restrictions, including actual realizability of the sides, internal coordinate budget, or other old words of the clique, are entirely absent from this necessary relaxation. Thus unsatisfiability of the finite model for every matching-side choice excludes the S cycle in any larger physical clique, not just one on that boundary's n pairs.

## 4. Complete C7 verification

For n=7, the side of every boundary mate is one of two choices. Dihedral cyclic relabelings of the cycle and swapping the names of the two sides are true symmetries of every preceding condition. The replay canonically minimizes the n-bit side mask under all rotations, reversal, and global side complement, giving exactly the nine representatives

    0,1,3,5,7,9,11,19,21.

There are 64 boundary states with at least two adjacent negative pairs, and five candidate single-edge witness states per S word. The script constructs every available side-pair variable, selector, and constraint literally from these masks and the finite sign assignments. It uses a complete exhaustive Boolean branch recursion: propagate unit clauses, reject any falsified clause, or branch on both truth values of an unassigned variable in an unfinished clause; if every clause is satisfied, return its model. It records the explicit finite search limit and marks any exceeded limit inconclusive. The actual run is:

| Side mask | Variables | Clauses | Search nodes | Model |
|---:|---:|---:|---:|---|
| 0 | 140 | 5174 | 823 | none |
| 1 | 134 | 4148 | 585 | none |
| 3 | 130 | 3478 | 281 | none |
| 5 | 130 | 3476 | 589 | none |
| 7 | 128 | 3146 | 101 | none |
| 9 | 130 | 3478 | 701 | none |
| 11 | 128 | 3146 | 331 | none |
| 19 | 128 | 3148 | 375 | none |
| 21 | 128 | 3144 | 1131 | none |

Totals: 1,176 variables across nine independent cases, 32,338 clauses, 4,917 branch/propagation nodes, zero models, zero inconclusive. The replay is standalone, uses exact Boolean/integer logic, and has no solver dependency, actual geometric input data, or numerical predicate. The bounded local calculation is about seven boundary signs (14 possible literal polarities), not about unrestricted problem solving.

By the model's necessity proof, no actual normalized S seven-cycle exists.

## 5. Even-cycle positive controls and scope

The same side-local relaxation is satisfiable on a four-cycle and a six-cycle with alternating mate sides. These are not merely abstract controls: place the S cycle's p_i on a circle and the degree-two olds on its subdivided boundary arcs. Place all even-indexed mates immediately inside on a smaller concentric polygon, connect their respective physical matches radially; place odd-indexed mates immediately outside on a larger concentric polygon and connect their physical matches radially in the exterior spherical disk. For n=4 connect the two even mates by one comparison and the two odd mates by one; for n=6 connect each three-mate side group into its own triangle. These triangles (or segments) and their radial matching branches have plane drawings in their respective disks, with no crossing. Each comparator forbids the simultaneous p_i-negative and p_j-negative requirements of its two same-parity indices. Thus at most one even and one odd negative can occur. Each proposed S word has a witness with just its adjacent two negative requirements, and no feasible state can satisfy two S words. The exact replay finds the corresponding pair prohibitions and feasible witness assignments for masks 5 at n=4 and 21 at n=6. All other even-cycle side masks are rejected by this same finite model in those two controls.

This confirms actual physical realizations of the positive C4 and C6 subgraphs, not an inference from a relaxed model. The present C7 theorem relies on the distinct-paid-coordinate property, automatic for a normalized seven-cycle but not necessarily for longer cycles. It is not a claim that all odd cycles, or cycles longer than six, are impossible.
