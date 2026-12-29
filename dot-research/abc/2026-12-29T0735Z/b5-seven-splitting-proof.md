# The seven-pair limit of contracted contact planarity: pole splitting creates a K3,3 minor

**Scope.** The free-placement polar model forbids old-to-old direct wires, gives each paid variable two distinct physical signed poles with a matching edge, and allows comparisons between poles from different pairs. A necessary condition for a physical plane realization is that deleting all hidden comparisons and contracting the seven matching edges leaves a plane old-to-pair contact graph. For up to six paid pairs this contracted graph condition sufficed to exclude a clique of size 2t+1 in the preceding exhaustive proofs. We now give a strict natural counterexample to extending that *particular necessary-condition argument* unchanged to t=7.

**Theorem.** There is a seven-pair contact-sign inventory on fifteen old terminals with exact K15 projection in an abstract unrestricted (not necessarily plane) polar network. It has 40 direct contacts, exactly the planar bipartite Euler cap; its contracted old-to-pair incidence graph genuinely has a planar spherical quadrangulation. Yet the physical contact graph obtained by splitting every pair into its two poles, including the seven matching edges but still deleting all hidden-to-hidden comparisons, is nonplanar and has an explicit K3,3 minor. Thus neither contact cost nor actual planarity of the unsigned contracted graph suffices as the geometric obstruction at seven pairs. This is not a positive planar K15 realization and does not settle c(7).

## 1. Literal sign inventory and exact projection

Index the seven pair variables 0,...,6. The local allowed sign bank W is the set of 7-bit words excluding zero-zero on each of these thirteen coordinate pairs:

    (4,5), (3,5), (2,5), (1,6), (3,4), (2,4), (2,3),
    (0,6), (0,5), (0,4), (1,3), (1,2), (0,1).

Its allowed mask in increasing integer-corner order is hexadecimal ecc0a000a00000008880800080000000, with exactly sixteen corners. Let the old contact words be:

    ***1*00
    ****0*0
    ***0**0
    **0***0
    **11110
    *0***0*
    *1***01
    *0**0**
    *1**0*1
    0**0***
    1**0**1
    0*0****
    1*0***1
    *0**11*
    0*11***

A specified bit s contacts the pole which is negative when the hidden variable sign equals s. Each of the fifteen traces W∩Q_i is an individual distinct allowed corner (the sixteenth unused corner is 127). The exact physical abstract graph uses one comparison wire between the poles positive when the two corresponding sign coordinates equal zero for each of the thirteen forbidden pairs. In the companion replay, the literal unsigned physical graph and complementary-pole signed arcs are reconstructed, and reachability from each old source is evaluated. All 210 ordered comparisons between different old terminals occur and none reaches its own negative sink. This verifies precisely K15 in the base model's signed reach criterion, not merely abstract pairwise incompatibility of sign traces.

## 2. The contracted graph is plane, even saturated

Number old terminals 0,...,14 and contracted pair vertices 15,...,21. The literal contact words give 40 edges, with no old direct wire. Euler's simple bipartite planar cap is 2(15+7)-4=40. The replay supplies all 20 oriented quadrilateral faces of a sphere embedding of this very graph. It verifies each directed edge occurs exactly once, the incident edge rotation at every vertex is one cyclic link, and V-E+F=2. In particular, this is a positive planar certificate, not just passage of an edge-count inequality or a heuristic graph checker.

## 3. Splitting the poles destroys planarity

Expand each contracted pair vertex into the two physical poles with labels 15+2j and 16+2j, joining them by their required matching edge. Attach each old terminal to the specified pole label s according to its contact word. Do not add any of the thirteen hidden comparison wires yet. This 29-vertex 47-edge contact-only physical graph has a K3,3 minor. Here is the complete literal branch set certificate, as integer masks with bit i denoting original vertex i:

    Left branches: 138412033, 67108880, 268698880
    Right branches: 33554496, 1677832, 25305250

The replay reconstructs the 29-vertex graph, checks all six branches nonempty and pairwise disjoint, checks each is connected using only the original graph's edges, and checks all nine cross adjacencies. Therefore planarity would contradict the elementary K3,3 obstruction even before any hidden comparison wires were added. Adding the needed comparisons cannot restore planarity.

The witness was found by exact finite contact-pattern testing after the earlier six-pair proof, and the explicit minor certificate was independently acquired by edge-contraction search with fixed seed. Neither search is needed for verification: every asserted feature of the witness is checked by the literal signs, face rotations and minor branch sets in the short replay.

**What this does and does not establish.** For t=6 all 1,238 surviving unsigned contact inventories in the proof had K3,3 minors already before splitting pair vertices, so checking their contracted graph was enough. At t=7 at least one relevant 15-label inventory has a genuinely plane contracted graph but not a plane expanded graph. A valid seven-pair proof must go beyond that earlier obstruction, for example retaining the actual polarity rotation and checking the pair expansion or the inter-pair comparisons. This one witness does not rule out other seven-pair sign inventories with physical plane embeddings, and does not prove or disprove c(7)=14.