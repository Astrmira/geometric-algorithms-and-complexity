# B1 supplement: complete native cubic enumeration through order 18

**Result.** In the class of connected nonbipartite simple cubic graphs with pairwise distinct open neighborhoods, the minimum order at which the half-batch representative parameter satisfies q_min ≥ 3 is 20. The witness is the independently certified G(10,2). The census below covers every smaller permitted order (a cubic graph has even order).

| Order | All connected simple cubic | Eligible q_min = 1 | Eligible q_min = 2 | Eligible q_min ≥ 3 |
|---:|---:|---:|---:|---:|
| 4 | 1 | 1 | 0 | 0 |
| 6 | 2 | 1 | 0 | 0 |
| 8 | 5 | 3 | 0 | 0 |
| 10 | 19 | 12 | 2 | 0 |
| 12 | 85 | 60 | 4 | 0 |
| 14 | 509 | 378 | 23 | 0 |
| 16 | 4060 | 2934 | 413 | 0 |
| 18 | 41301 | 31240 | 3994 | 0 |

We enumerate all connected simple cubic graphs up to isomorphism before testing any representative-cost claim. The following generation proof does not depend on a downloaded catalogue.

**Rooted inputs for bridges.** Cutting a bridge in a connected simple cubic graph produces two connected simple components, each with one distinguished degree-two root and every other vertex degree three. Their orders are odd and are at least five, by the handshake lemma and simplicity. A new graph formed by joining any two such roots is connected, simple and cubic. At order at most 18 both component orders are at most 13. The compact BFS enumerator starts at the root. At each numbered vertex it introduces fresh vertex labels consecutively and tries every feasible set of already discovered future neighbors, adding the exact number of fresh neighbors needed for the degree. Each connected rooted graph admits such a BFS labeling, so this enumerates all rooted inputs (before applying root-preserving isomorphism deduplication).

**Bridgeless inputs.** K4 is the order-four seed. In a triangle-free graph, remove a nonbridge edge uv and smooth its degree-two endpoints. Smoothing retains connectivity. Neither endpoint has adjacent other neighbors, because that would form a triangle; no other neighbor is shared by u and v, so the two replacement edges cannot coincide. The result is simple and cubic at order n-2. Reverse by subdividing two distinct old edges once and adjoining their subdivision vertices.

If there is a triangle with three distinct outside neighbors, contract it; the result is again connected simple cubic at order n-2. The reverse expansion replaces a vertex by a triangle, distributing its three original neighbors one per new vertex.

If a triangle does not have three distinct outside neighbors, either the graph is K4 or a fourth vertex adjacent to exactly two triangle vertices makes a diamond K4 minus one edge. The diamond's ports, namely its two vertices of internal degree two, each have one external neighbor. In a bridgeless graph the external neighbors cannot coincide, since their common neighbor's unique edge to the remaining graph would be a bridge. If those distinct outside neighbors are nonadjacent, replace the diamond by one edge between them, producing a connected simple cubic graph at order n-4. If the outside neighbors are adjacent, remove their connecting edge instead and smooth its two endpoints: the connecting edge lies on a cycle through the diamond. The new edge at one endpoint joins a diamond port to the endpoint's third neighbor. This edge did not already exist, since the port's original neighbors are its two full-degree diamond centers and the endpoint being removed; the third neighbor cannot be a diamond center. The new edge at the other endpoint also did not already exist. They cannot coincide since an endpoint's third neighbor cannot be the opposite diamond port, whose degree is already filled. This gives the same n-2 reduction.

These operations prove exhaustiveness by induction, allowing smaller graphs to have bridges. The code independently validates every full distance matrix match before declaring graphs isomorphic (distance one is adjacency); a distance fingerprint is only a bucket key. For rooted inputs the map must also fix the root. The counts of all connected simple cubic classes agree with the published [House of Graphs catalogue](https://houseofgraphs.org/Cubic) and [Brinkmann, Goedgebeur, and McKay's independent generation](https://dmtcs.episciences.org/en/articles/551).

**Representative test.** First filter to the promised connected nonbipartite class with no repeated open neighborhood. Enumerate independent sets I by inclusion/exclusion, rejecting if even the undecided vertices cannot dominate an uncovered vertex. For maximal I and each allowed A, evaluate every integer conditional optimum by an independent maximum-independent-set deletion recurrence on H minus the marked neighbors. Encode all columns hit by the candidate row D as a bit mask. One row succeeds iff its mask is full, and two rows succeed iff their union is full. No numerical comparison or random generator is used. The enumeration in the companion 20-vertex obstruction note uses an independently implemented path/cycle formula and produces its q_min=3 upper and lower certificates.

To replay: g++ -O3 -std=c++20 augment.cc -o augment; ./augment 18. Smaller arguments 4,6,...,16 are convenient controls. The census does not imply a bound beyond these enumerated orders, excluding all smaller obstructions only in the stated graph class.
