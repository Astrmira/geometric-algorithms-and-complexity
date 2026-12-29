# A single signed split is the exact minimal obstruction in the seven-pair K15 contact witness

**Setting and result.** Take exactly the seven-pair fifteen-old sign inventory of the preceding `b5-seven-splitting` witness. For any subset S of the seven pair vertices, expand just those vertices into their two physical poles, join each expanded pair by its matching edge, and attach the old incidence spokes to the correct signs. Leave every other pair contracted. As before all hidden comparison wires are deleted for this test.

**Theorem.** This partially split contact graph is planar if and only if S does not contain coordinate 6 (the seventh pair). Thus of all 128 possible partial splits, exactly 64 are plane and exactly 64 are not plane. The obstruction has a single-coordinate minimum: adding only the seventh physical matching edge and its sign-separated contacts is sufficient to destroy planarity, whereas all six other sign splits simultaneously preserve planarity. This proves that one local sign separation, not a collective interaction of several split operations, causes the earlier strict witness.

## Positive certificate for splitting the other six

Use old vertices 0,...,14. In increasing pair-label order assign two consecutive physical vertices to each expanded pair and one to each retained contracted pair, starting at vertex 15. When S={0,1,2,3,4,5}, this gives a 28-vertex graph with 46 edges (40 old contacts and six matching edges). The companion replay reconstructs this graph directly from the preceding sign words and provides its twenty oriented faces. Every directed edge occurs exactly once; each vertex's incident rotation is a single connected cyclic link; V-E+F=2. Thus the positive certificate is an actual spherical embedding, not a numerical planarity guess. Contracting any subset of its six matching edges gives the graph for every S that omits coordinate 6, so all 64 such subsets are plane.

## Negative certificate for splitting coordinate 6 alone

When S={6}, the first six pairs remain as contracted vertices 15,...,20 and the two physical poles of the seventh pair are vertices 21 and 22, joined by their matching edge. This gives a 23-vertex graph with 41 edges. It has a K3,3 minor with branch sets specified by integer masks, using bit i for original vertex i:

    Left:   131080, 4194304, 313860
    Right:  2097152, 1114545, 4096

All six branches are checked literally in this graph: nonempty, mutually disjoint and individually connected using only existing edges, with all nine required cross adjacencies. This establishes nonplanarity. If a larger split subset contains coordinate 6, contracting every other matched edge yields this nonplanar one-split graph as a minor. Planarity forbids that minor, so all 64 subsets containing coordinate 6 are nonplane.

A finite independent planarity inventory initially checked all 128 subsets and found the same unique inclusion-minimal obstruction; the two explicit certificates and elementary contractions now prove the entire classification without that planarity search. This is an exact statement about the given sign inventory's local physical splitting condition and not a resolution of the arbitrary seven-pair clique threshold. The preceding witness's exact K15 signed projection and nonplane full split remain unchanged.