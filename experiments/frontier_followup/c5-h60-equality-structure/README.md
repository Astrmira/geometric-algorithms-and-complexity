# C5: new structure at the 60-pair-trace equality frontier

Under the original C5 hypothesis — sixteen distinct sites, bounded
open balls, minimum strong net size 12 for balls with at least three
sites — let H be the complement of the exact two-site trace graph.
The prior unconditional floor 60 says |E(H)|≤60. This packet gives
two necessary conditions **at equality**, not a strict improvement
of that universal bound.

1. If H is K4-free, **every diamond has a vertex-disjoint diamond**.
2. If H contains a four-clique, every four-clique has at least five
   exterior vertices attached to it fewer than twice. With deficit
   budget six, the remaining (nondouble-count, zero-count) profiles
   are (5,0),(5,1),(6,0).

## The 31-edge diamond-free attachment boundary

By the inherited 31-edge diamond-free induced 12-set cap, an entirely
diamond-free H would have ≥32 exterior edges after deleting a
maximally dense four-block (≤4 internal and ≤24 crossing). Thus it
has a diamond. For *any* diamond A, the complement on twelve sites
has ≥31 edges, since the diamond contributes five edges and its cross
degree is ≤2 per exterior vertex by the greedy W5-free lemma.
If that complement is diamond-free, it has exactly 31 edges and
each of its twelve vertices attaches to exactly two of A.

The exact greedy three-four-block census for the 31-edge residual
uses all nine eligible internal block types (including the empty
one). Both relevant greedy maxima are verified. Only the final
two blocks' join is quotiented by their internal automorphisms;
the first two labeled joins remain exhaustive. All inherited
common-neighbor, W5, size-five matching, forced-completion and
completing-triangle injectivity restrictions are applied. There are
**288 labeled survivors across 7,155,840 assembled charts**, not
necessarily 288 nonisomorphic graphs. Keeping the entire residual
graph fixed, assign each vertex any of the six two-attachment
masks, checking inherited graph constraints on every prefix.
**All fail** after 9,216 nodes. In this extension no
"absence of two other disjoint diamonds" hypothesis is used, so
this proves the conclusion for every chosen diamond.

## K4-containing low-deficit cases

For a fixed H four-clique, let u be the count of exterior vertices
with fewer than two neighbors in it, and z the number with no
neighbor. The induced-12 cap 36 and the ≤2 cross degree imply
u+z≤6. The exterior must have 30+u+z edges. The prior category
bounds exclude u≤2 also at this edge count. For u=3,4 enumerate
all double-attachment label cores and all internal graphs of the
remaining vertices, allowing 0/1 anchor neighbors with the fixed
z budget. The mixed-edge cap and remainder search are exactly
the construction in the 60-floor proof. With a fixed internal
bad-vertex graph the code additionally upper-bounds each future
mixed degree by the already chosen bad vertex's known mixed
degree and their mandatory number of shared bad neighbors
(codegree ≤5); this is only a necessary cutoff. Every eligible
u=3,4 profile has zero survivors (the receipt lists all seven
(u,z) cases). This says nothing yet about the three higher-deficit
profiles or realizability.

Replay: compile df31.cpp, allattach.cpp and k60.cpp with C++17 -O3.
Compare df31 output (trim trailing spaces) to RESIDUAL31.txt, pipe that residual census to
allattach and compare to CHECK-ATTACH.txt. Run k60 at (3,0),(3,1),
(3,2),(3,3),(4,0),(4,1),(4,2) and compare the concatenation to
CHECK-K.txt. The preceding 60-floor proof supplies its stated
geometric restrictions; no coordinate-fitting hypothesis used.
