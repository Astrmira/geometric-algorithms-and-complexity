# C5: at least 63 exact pair traces

In the sixteen-distinct-site Euclidean three-space C5 setting with bounded open balls and minimum strong net size 12 for balls that contain at least three sites, let $G$ be the graph of exact two-site ball traces and $H$ its complement. Then **$|E(G)|\ge63$**.

The previous [62 lower bound](../c5-h59-k4-outer-closure/README.md) gives $|E(H)|\le58$. It remains only to exclude a 58-edge $H$. The exact finite certificate covers all possibilities:

| Case for a 58-edge $H$ | Elimination |
|---|---|
| Contains a four-clique | [H58 outer-attachment proof](../c5-h58-outer/README.md) |
| K4-free; maximum packing of vertex-disjoint diamonds at most one | [Diamond-free and unpaired-diamond proof](../c5-h58-diamondfree/README.md) |
| K4-free; maximum packing two | [Two-diamond completion proof](../c5-h58-packing-two-complete/README.md) |
| K4-free; maximum packing three | [Three-diamond completion proof](../c5-h58-packing-three-complete/README.md) |
| K4-free; maximum packing four | [Four-diamond packing proof](../c5-h58-four-diamond-packing/README.md) |

Here a diamond is an induced $K_4$ with one edge removed; in the K4-free branch no alternative induced convention matters. A 16-site graph packs at most four disjoint four-site diamonds. Both middle cases use necessary geometric and graph constraints, including the [eight-set bound](../c5-h58-r17-and-seven-join/README.md), except where an individual subproof explicitly uses fewer. The two independent enumerations dispose of all cases; none treats a passing partial graph as a realization.

Consequently $|E(H)|\le57$, and $\binom{16}{2}=120$ gives the claim. The result is a universal conditional lower bound. Neither attaining 63, an optimal bound, nor existence of a 16-site configuration with this exact net requirement is established.
