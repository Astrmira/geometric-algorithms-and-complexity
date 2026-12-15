# Berlin52 exact strict-navigation regression

A finite positive control for the undirected Euclidean-plane strict-navigation contract, not an additional hardness claim. The selectable graph contains all unordered pairs of the published sites, with unit costs, crossings permitted, and no Steiner sites. For each ordered source/target pair, some selected neighbor must be strictly closer to the target. Distances are compared by exact squared Euclidean values.

The published [Berlin52 coordinates](https://github.com/pdrozdowski/TSPLib.Net/blob/master/TSPLIB95/tsp/berlin52.tsp) from [TSPLIB](https://comopt.ifi.uni-heidelberg.de/software/TSPLIB95/) are encoded as successive coordinate differences. The embedded 79-edge witness satisfies all 2,652 requests. Each singleton request forces its edge (39 distinct edges). Dropping redundant request rows and dominated unit-cost edges leaves 106 rows and 99 columns. The exact branch search bounds the remaining optimum by 40 from below and above. It branches on the edges of one uncovered row; mutually edge-disjoint rows each require a separate edge.

The same witness fails under TSPLIB-rounded distances at 32→17: its only exact-progress neighbor is 1, and the two relevant distances both round to 430. No claim is made about the rounded optimum. A separate three-point fixture exhibits exact optimum 3 at a tie and 2 after a small rational perturbation; this does not dispute the hardness theorem under its stated contract.

Run `python3 -B check.py | diff -u CHECK.txt -`, then `sha256sum -c SHA256SUMS`.
