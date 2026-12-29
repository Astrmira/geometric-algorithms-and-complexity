# General signed B5 planar old-clique coefficient 5/2, with strengthened additive constant

## Theorem

For the actual arbitrary-signed plane polar network with t paid pairs, arbitrary hidden comparisons, and no direct old-old wires,

    c(t) <= max{2t, floor((5t−4)/2)}.

This improves the previous general-signed 28/11 coefficient and even has a stronger additive constant than the earlier pure-poset-only 5/2 bound. The known exact c(t)=2t up to t=7 and the separately certified general bound c(8)<=17 remain stronger at these small budgets. This is not a proof of the full universal 2t conjecture.

The new finite-local lemma is: a reduced physical face with exactly three remaining old corners, no matching or auxiliary bridge side, and any positive number of S sides is impossible, for arbitrary signs and whether or not its boundary walk is simple. This removes the remaining long-face excess beyond the all-C-six exception without needing pure sign types. We combine it with the arbitrary-signed all-C saturation/deficit compensation theorem previously established in b5-general-twenty-eight-elevenths.

## 1. Exterior paths and Jordan separation for possibly nonsimple faces

Let Q be the connected, triangle-free actual reduced physical graph after normalization, suppressing degree-two old contact paths to S edges, removing hidden comparison wires, and adding auxiliary joining bridges if needed between hidden poles only. Consider a face F of Q, with its cyclic **dart-occurrence** boundary (a hidden vertex may occur more than once). No actual physical vertex lies in the open face because Q contains every hidden pole and all remaining old vertices. A hidden-only signed conflict path using no interior comparator of F lies in the complement of the open face: matching edges are retained Q edges, and an original comparator, whose interior avoids Q, lies in one complementary face. Call such a path exterior. A route from a required-negative pole to an old site appends its final direct C contact edge, which is also outside the open face.

The alternating-endpoint separation arguments apply to this occurrence order even if the face walk repeats vertices. To see this precisely, take a sufficiently small closed regular neighborhood of the finite connected embedded graph Q (vertex disks and edge bands). On the sphere this is a connected planar surface with a boundary circle for each face, lying strictly in that face and following its facial dart occurrences in their exact cyclic order. This follows by the usual local disk-and-band construction: the boundary walks through each corner of a vertex disk in the specified rotation; distinct turns form disjoint simple boundary curves. Connectedness of Q makes each complementary component of this neighborhood a disk (each Jordan boundary circle bounds the component not containing the connected neighborhood). In particular the selected boundary circle lies inside F and separates its disk from the rest of the sphere.

Every exterior route lies outside this circle. If two routes are physically disjoint, their endpoints are distinct actual vertices and neither route visits an endpoint of the other. Connect their four endpoints to tiny, chosen boundary occurrence arcs of this circle by noncrossing short curves in the corresponding vertex wedges of the open face. For distinct physical vertices, use disjoint vertex neighborhoods; the added curves do not meet another original exterior route because they lie inside the open face except at their prescribed endpoints. This extends the disjoint paths to arcs on the exterior disk of the simple boundary circle. If the designated four occurrences alternate, this is impossible by ordinary Jordan separation in a disk. This proof does not require a boundary occurrence to be the only occurrence of its physical vertex. If physical endpoints actually coincide, disjointness already fails and the signed intersection reasoning applies instead.

Whenever two exterior hidden-only paths intersect at a physical coordinate, signed concatenation or its reverse-complementation gives one of the two crossed pairings of exterior incompatibility routes (both consisting of subpaths of the exterior routes). This is the exact implication-path intersection criterion, not a claim for abstract unsigned paths. If one path ends in an old after a contact, the same reasoning applies to its hidden prefix. An intersection with its final C edge can only be at its hidden endpoint, already in that prefix; actual drawn edges cannot cross.

## 2. Occurrence-indexed necessary exterior relation

Suppose F has exactly three remaining old corners, no M or auxiliary bridge side. Consecutive S runs between successive old corners have lengths at most two, from the general no-three-consecutive-S facial theorem. If there is any S side, the length multiset, up to cyclic rotation and reversal of the three runs, is one of the nine triples

    (0,0,1), (0,0,2), (0,1,1), (0,1,2), (1,1,1),
    (0,2,2), (1,1,2), (1,2,2), (2,2,2).

Every gap between old corner occurrences consists of an old-to-hidden C side, its S run, then a hidden-to-old C side. There are n=3+S hidden-pole occurrences in cyclic order. Every consecutive pair of their negative requirements is feasible: it is either an actual S word or two contacts of their intervening old word.

The three old occurrences are necessarily three distinct actual old vertices, even if hidden pole positions repeat. If two adjacent old occurrences in the cyclic triple were the same actual old, for a zero-S gap the walk immediately reverses a C edge at its hidden endpoint (which has its additional matching edge, so degree>=2); for a one-S gap the same old would contact both endpoints of that S edge, and its full trace would be contained in the S trace; for a two-S gap the two consecutive S words and the old's outer-endpoint pair are mutually feasible pairs on the three required poles, whose majority witness makes the two S traces intersect. In all cases impossible. Since every two of the three old occurrences are cyclically adjacent, all are distinct. Similarly on a two-S run its three actual poles are distinct, because a loop is impossible and reversing the first S edge immediately at the middle pole (which has a matching edge) is impossible.

Index the hidden-pole occurrences by their cyclic positions i=0,...,n−1. Let E(i,j) be the Boolean existence of an actual exterior conflict route for the two poles' negative requirements. Consecutive boundary negatives are feasible, so E is false for neighboring positions, as well as i=j. The finite relaxation introduces an independent variable for each unordered nonadjacent pair of positions. We need not impose equalities for duplicated physical poles or coordinates: an actual graph defines a particular truth assignment (with any such equalities automatically satisfied), and omitting them only enlarges the relaxation.

We use four kinds of necessary constraints, as follows.

### A. Alternating exterior pairs

If a<b<c<d in cyclic hidden occurrence order with E(a,c) and E(b,d), their physical routes must intersect (otherwise Section 1's boundary-circle argument gives a forbidden pair of disjoint alternating arcs). If some actual endpoints are repeated, intersection is immediate rather than needing separation. Signed intersection gives

    [E(a,b) and E(c,d)] or [E(a,d) and E(b,c)].

Each E here refers to actual exterior paths formed from subpaths, so this is a statement about the same exterior relation, including occurrences whose actual vertices might coincide. Self-incompatibilities cannot occur in the actual bank; in the relaxation ignoring some of those extra exclusions is safe.

### B. A two-S run's outer conflict cannot be exterior

Let a--q--b be a run of two S sides. Its outer requirements a-negative and b-negative are incompatible (both S words share q, so if all three pairs were feasible, majority gives a simultaneous state of the two S words). Suppose E(a,b). Any E(q,h) from the middle occurrence q to any other position outside a,q,b would alternate with E(a,b). Intersecting them would force q-negative incompatible with a-negative or b-negative, both feasible. Thus no E(q,h) exists for any hidden occurrence h (neighboring a,b are already excluded; there is no other hidden position between them along this run).

The S(a,q) word and the old A immediately before a require a conflict from q-negative to some direct requirement of A, since they share a-negative and their traces are disjoint. This conflict route must be wholly exterior: otherwise its first interior comparator starts at a positive boundary pole h (no physical vertex lies in the open face), and the preceding exterior prefix gives E(q,h). That has just been excluded. Append the final contact wire to old A. Its exterior route and E(a,b) have alternating occurrence endpoints: the sequence contains A,a,q,b (in one order or its reverse). An intersection would again force q incompatible with a or b (the two boundary endpoint alternatives from signed concatenation), impossible. Thus they cannot exist together. This contradiction proves E(a,b) false.

The actual outer incompatibility nevertheless has a path. It must enter the open face. Its first interior comparator begins at a positive boundary pole h, and truncation to h yields an exterior route E(a,h), with h distinct from the outer endpoints (outer E false and self compatibility). Reversing and complementing the actual route gives an analogous exterior prefix from b. Hence each of a,b must have some exterior E neighbor other than the two forbidden outer endpoints. These are two OR constraints in addition to not E(a,b).

The first-interior truncation is valid for repeated boundary positions: the physical starting pole h is some occurrence on the face, and its exterior prefix is an actual conflict relation. If it has multiple occurrences one can use any of their E indices; the actual assignment satisfies their equalities. Matching edges do not lie inside the open face (Q retains them and here none is a boundary side).

### C. Mandatory conflicts to neighboring olds

For every nonempty S run, at its first edge a--q there is a required actual conflict from q-negative to some contact of the preceding old A, because S(a,q) and A share a-negative and must have disjoint traces. At its last edge r--b there is a required conflict from r-negative to some contact of the following old B. These give two route requirements per nonempty run, possibly the same source pole but with distinct targets.

For a route requirement with source s and target old O, let its Boolean variable e_{s,O} mean that an exterior realization exists; let the target's two boundary contacts be the occurrence positions p,q. If there is no E(s,h) for positions h outside {p,q}, then e_{s,O} must be true: an actual nonexterior route would have a first interior comparator, whose preceding prefix gives E(s,h), and if h is a target contact it can instead be truncated and that contact appended to give an exterior route. Further, E(s,p) or E(s,q) itself implies e_{s,O}, by appending that target contact wire directly.

Suppose e_{s,O} is true and some E(a,b) alternates with the source and target-old occurrences in the full facial order, including old vertices. Then the two exterior routes must intersect physically or share a coordinate as above. A signed concatenation at their intersection gives either E(s,a) plus an incompatibility of b with the chosen direct old requirement, or E(s,b) plus an incompatibility of a with that direct requirement. The first alternative is impossible if b is one of p,q, because every contact pair within O is feasible; the second is impossible if a is one of p,q. Consequently the following necessary implication holds:

    e_{s,O} and E(a,b) implies
       [E(s,a) and b not in {p,q}] or [E(s,b) and a not in {p,q}].

These tests use occurrence labels, so if some actual poles have additional identifications but not equal position indices, the relaxation may allow extra options; it never excludes a physical assignment. The exterior conflict prefix may end at any actual direct contact of the target old, not necessarily one of its two boundary contacts; no degree-three assumption is used.

### D. Opposite routes of a one-S run are not both exterior

If a run consists of a single S edge a--b between distinct old vertices A,B, its two mandatory routes are b to A and a to B. If both exterior their endpoints alternate in the facial occurrence order. Their hidden paths are disjoint: a signed intersection would force b incompatible with a contact of B or a incompatible with a contact of A (both impossible because the relevant old contains that source); the other sign-pairing would force a,b incompatible (their S word is feasible). The appended contact wires are also disjoint because A,B are distinct old vertices and the underlying hidden endpoints are on the disjoint routes. Thus the two alternating exterior routes would violate Section 1. Their existence variables cannot both be true.

## 3. Exact small finite replay

The companion script b5-general-three-old-exterior-replay.js generates the facial position order for each of the nine run multisets directly from the three gap lengths. It constructs Boolean variables for all nonadjacent hidden-occurrence pairs E and the two route requirements per nonempty run. Constraints A--D are encoded literally into clauses:

* (A) distributes the disjunction of two conjunctions into four necessary conditional clauses, with nonexistent E variables interpreted as false.
* (B) negates the relevant outer E and requires either endpoint's OR of nonouter neighbors.
* (C) adds the exterior-existence implication and each alternating-route implication.
* (D) forbids both exterior choices for the single-S run.

A short exhaustive truth-branch recursion applies unit clauses until no further forced assignment exists, rejects a falsified clause, and otherwise branches on both truth values of an unassigned variable appearing in an unfinished clause. If all clauses become satisfied it records a model (none occur). This is a complete exact finite verification of this bounded boundary-geometry logic; the largest system has 33 variables and 561 clauses. Its total 1,498 clauses over the nine systems are all unsatisfiable after just 113 branching/propagation nodes.

| S-run lengths | Variables | Clauses | Search nodes | Models |
|---|---:|---:|---:|---:|
| 0,0,1 | 4 | 11 | 1 | 0 |
| 0,0,2 | 7 | 31 | 1 | 0 |
| 0,1,1 | 9 | 38 | 3 | 0 |
| 0,1,2 | 13 | 84 | 3 | 0 |
| 1,1,1 | 15 | 93 | 9 | 0 |
| 0,2,2 | 18 | 170 | 7 | 0 |
| 1,1,2 | 20 | 181 | 11 | 0 |
| 1,2,2 | 26 | 329 | 23 | 0 |
| 2,2,2 | 33 | 561 | 55 | 0 |

The nine multisets are exhaustive up to dihedral symmetry because the dihedral group of three gaps realizes every permutation of the gaps. The logic is necessary for a true physical face even when vertices repeat, as justified in Section 1; no simple-boundary restriction or pure type restriction is imposed. Unsatisfiability therefore excludes all three-old no-M/no-bridge positive-S faces.

## 4. Arbitrary signed 5/2 capacity

For a normalized reduced face F, its exact joint weight is

    w_F = S_F + O_F − 2M_F = ell_F − O_F − 3M_F − B_F,

with B_F the even number of the auxiliary joining bridge darts. For a longer face, exceeding ell−4 is equivalent to O_F+3M_F+B_F<4. If a matching side occurs, this requires exactly one matching side and no old or auxiliary bridge side, hence at least four consecutive S sides, impossible. If no M side but an auxiliary bridge occurs, this requires B_F=2 and at most one old corner. Its two bridge darts split the face into nonempty closed subwalks, at least one using only S sides, impossible by the run bound and no immediate reversal of an S endpoint with its matching edge. This is the previously established bridge case.

Without M or auxiliary bridges, zero or one old corner cannot occur in a long face by the S-run bound. With two old corners, there are at most four S sides (two gaps each at most two), and the earlier general signed two-old face theorem excludes every positive-S case; zero S is a quadrangle. With exactly three old corners, Section 3 excludes all positive-S cases. Therefore **every long face has weight at most ell−4, except the all-C hexagon, which has weight three, exactly one above its excess of two**.

Apply the strengthened semantic-fiber normalization and comparison-aware all-degree-three hexagon saturation from b5-general-twenty-eight-elevenths (Section 1). These steps preserve a counterexample to the present integer piecewise candidate bound because its discrete slope is at least two. Every saturated all-degree-three hexagon has its full comparison triangle and compatible missing-pole words; its three olds have zero pure-C quadrangle corners by the direct Jordan forcing-region obstruction. With the notation there, P is the total actual pure-C quadrangle old corners, r+D their universal capacity, δ=r+D−P, and H=H_0+H_+ count all-C hexagons (all degree three versus at least one high-degree old). The established charge bound is

    H <= 2D+δ.

Indeed H_0<=R where R counts the distinct degree-three olds meeting them, losing one pure-C corner each; H_+<=2D+δ_hi by charging each such face to a high-degree old corner not pure-C; and R+δ_hi<=δ. The auxiliary joining bridges connect hidden poles only and change no old-corner counts.

Write X=(sum_F(ell_F−4))/2. The universal total face weight identity and the newly sharp long-face bound give

    2m+3r+D−4t <= P + 2X+H
                 <= r+D−δ + 2X+2D+δ,
    n=m+r <= 2t+X+D.

Euler gives n<=3t−4−D−X. Adding these inequalities,

    2n <= 5t−4.

This proves the announced general piecewise bound after normalization. As before all safe pair-elimination reductions delete at most two old sites per eliminated pair, the function max{2t,floor((5t−4)/2)} has integer slope at least two, and t=1 (or a direct elimination to zero) has the trivial sign-bank size bound. Hence the theorem holds for the original physical network.

No global algorithm, pure sign assignment, or t=8 finite bank characterization is needed for the coefficient improvement. The only new finite component is the nine explicitly bounded local occurrence-order systems. The main unresolved question remains the 2t ceiling in arbitrary budget.
