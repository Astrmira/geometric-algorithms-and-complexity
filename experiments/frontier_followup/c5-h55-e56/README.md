# C5 H55: balanced cuts and the middle joins

Consider sixteen distinct sites in Euclidean three-space, open balls with
at least three sites, minimum strong net 12. Let H be the complement of
the graph of exact two-site traces. Suppose H is K4-free with 55 edges.
**Then H packs at least three disjoint diamonds.** Indeed the [lower
packing exclusion](../c5-h55-lowpacking/README.md) forces two, and the
search here leaves zero survivors with maximum packing exactly two.
This is not an exclusion of larger packings.

Choose disjoint diamonds A,B minimizing the number e of edges between
them, under the hypothesis of maximum packing exactly two. By the
[endpoint eliminations](../c5-h55-minjoins/README.md) it suffices
to check e=5 and 6. Write R for the eight remaining sites and E for
its H count. R is diamond-free and E≤16. A+R and B+R each pack at
most one diamond. Every vertex outside either diamond has at most
two contacts into it. Let d_A(v) be two minus the contact count of
v in R to A, with d_A(U) the sum on U and d_A=d_A(R); similarly B.
Use the [weighted inequality](../c5-h58-packing-two-complete/README.md)
and the [four-site touch bound](../c5-h55-linking-cap/README.md) as
in the endpoint eliminations:

    d_A+d_B=E+e−13,   d_A,d_B≤e−1,   |d_A−d_B|≤e−3.

The last bound improves to e−4 for E=11 or E≥13: the integer weighted
upper bound E+2(16−d_A)≤42 and its B analogue are then both strict
by the equality cases. These imply the deficit budgets in acc.cpp.

## A cut condition before any attachment is known

For any four sites S in R write t for its internal H count and c
for its cut to R minus S. Its touch (edges incident to the set,
counting internal edges once) is at least 22. Thus

    d_A(S)+d_B(S) ≤ t+c−6.

Adding this to the complementary inequality gives E+e−13≤E+c−12:
**every balanced cut of R has at least e−1 edges**. The same local
bound applies to any partial nonnegative sum of the deficits.
Another useful inequality for any four-set U in R+A is

    d_B(U ∩ R) ≤ touch_{R+A}(U)−14,

because U sends at most 8−d_B(U ∩ R) to B. Reverse the roles as well.

## Exhaustiveness and replay

As in [minjoin.cpp](../c5-h55-minjoins/minjoin.cpp), generate R from a
densest four-set and its complement. Use the same C++ guards as in
[the H56 search](../c5-h56-packing-two-complete/README.md). Drop duplicate
R only by full adjacency isomorphism. After the cut test, enumerate
all R-to-one-anchor rows over eleven possible masks at each vertex,
quotient by that anchor's internal automorphisms and keep R labeled.
Reject hereditary local violations and two disjoint diamonds in
the side; save the mixed touch constraints for pairing. Pair in
increasing total side deficit, permitting equal or identical sides.

Try every labeled join passing the two-contact caps, common-neighbor
constraints and K4 ban. A bitset filters these joins: for every pair
x,y of R sites the two contact masks and the xy adjacency determine
the induced ten-site graph once the join is specified. Demand its
local guards and that any visible diamond disjoint from an original
anchor has at least e contacts to that anchor. These contacts are
final and the bound follows from the choice of A,B. Cache by sorted
pair of masks and adjacency; exchanging the sites preserves the test.
The pre-join sixteen-site chart also undergoes hereditary guards,
and four-set touch tests using actual R degrees and anchor degrees
augmented by the upper bound two, subtracting only present internal
edges. At completion check all local guards, no triple packing, and
all touches with actual degrees. No coordinates are searched.

Run `sh replay.sh` with GNU C++17/libstdc++ (bitset set-bit iteration).
The counters count labeled search objects, not full isomorphism orbits:
charts before R deduplication, reps after, cut after balanced conditions,
active for some deficit-compatible side pair, nodes for side DFS, pairs
after mixed touch restrictions, pair-safe after pre-join filters,
worlds after expanding the remaining joins, final-safe at the end.
