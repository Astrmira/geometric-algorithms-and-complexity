# H52: every eight sites span at most nineteen missing pairs

Take the [sixteen-site H52 setting](../c5-h52-nine-site-cap22/README.md). We exclude an eight-set A spanning twenty edges. More is impossible by averaging the seven-site bound. This does not exclude nineteen or prove attainment.

## The complementary cut

Every exterior vertex adds at most two contacts by the nine-site bound 22. The opposite eight-set therefore spans 16 through 20 edges. Its minimum internal degree is at least two since the full minimum degree is at least four (fifteen-set cap 48). Every two vertices together touch at least ten edges (fourteen-set cap 42). These full caps follow from the [thirteen-site bounds](../c5-h52-q38/README.md), the [fourteen-site exclusion](../c5-h52-q37-max43/README.md) at Q=37 and the [regular exclusion](../c5-h52-regular14/README.md) at Q=36.

Repeat the [eight-set canonical census and paired search](../c5-h52-q36-e32-eight/README.md) with degree floors and pair budgets as above. The induced ceilings on sizes 8 through 16 are now 20,22,26,29,33,37,42,48,52. For each opposite graph with e edges require exactly 32−e contacts. No assumption that H has Q=36 or E=32 is made. There are 179,39,9,2,1 cores at sizes 16 through 20 edges, and 255 cases of the opposite graph plus degree vector. The 7,370 labels give 7,348 classes; 15 survive [forced closure and 11 survive linking](../c5-h53-mid32/README.md).

## Branching only on mandatory completions

Process those eleven with clsplit.cpp. For a missing pair ab keep a bitmask F[ab] of vertices x whose triple abx is already forced; initialize by two common H neighbors of the three vertices. The following are precisely the local forced constraints of the [closure proof](../c5-h54-tight33/README.md):

* reject more than three completions, or three containing an H edge, or a repeated saturated three-mask on two distinct pairs;
* two completions x,y forming an H edge force the reciprocal completions a,b of xy. Reject a conflicting earlier completion.

A five-set has to contain an exact triple, which must be connected in the exact-pair graph G. If it contains a G triangle, ignore that set entirely (a relaxation). Also omit sets already covered by the initial mandatory triples. For every remaining set record every connected triple, represented uniquely by its missing pair ab and center x. At each node propagate the constraints above and recompute each uncovered list, ignoring options that would immediately violate the size, independence or reciprocal constraints. An empty uncovered list is impossible, and a singleton forces its triple. Iterate to stability. If not all lists are covered, take a shortest unresolved list and try **every** one of its triples as an additional requirement, one per child. No mutual exclusivity is assumed. A true realization would survive at least one child. A leaf covering all lists merely passes; there are no such leaves here.

Run `sh replay.sh` beside the sibling proof packets. Counts give nonempty core strata in increasing edge count; case count, label count and visits by depth; raw, isomorphism, closure and linking totals with two legacy fields; then for each zero-based REPS row the initial list count, recursive calls, maximum depth and pass bit. **All eleven pass bits are zero**, with at most 351 nodes per graph and depth at most fourteen.
