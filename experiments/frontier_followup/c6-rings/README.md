# Closing the pockets: maximally edge-connected obstructions in C6

For arbitrary r≥3 and b₁,…,bᵣ≥1 there are rational straight-line panels with unrestricted affine support dimension **four**, cyclic support dimension **six**, and high-load components of orders **5bᵢ+1**, each **4-edge-connected and at least 3-vertex-connected**. Thus the gap survives the maximum possible edge connectivity of simple quadruple components. It does not require a two-edge bottleneck. This is an infinite family, not arbitrary 4-regular graphs or prescribed endpoint data.

## One facet closes a chain

Use the rational guarded sewing lemma from [open pockets](../c6-open-pockets/README.md), including its preservation of all host edges. Use only its two-sided P3 template, copied here for replay. In local facet order starting at zero, its left boundary labels 0,1 occur respectively in facets 1,4 and the right boundary labels 6,7 in facets 0,2. These four centers are distinct. Internal adjacency is K5 minus the disjoint edges (1,4),(0,2); each port label has one local use.

Concatenate b such pockets with the two right guards identified in order with the next two left guards, exactly as for open pockets, **without** end caps. The first left and last right guards remain distinct. Repeat with separate lists for all components and concatenate all lists into the initial cyclic spine. Select one additional tetrahedron per component: the union of its first left guard pair and last right guard pair. This is an initial cyclic facet, mixed for b≥2 and pure for b=1. It survives every sewing directly: none of its four vertices is ever an endpoint of an operated edge. All P3 selections survive by the same two-guard locality induction as before. In particular there is no geometric identification of distant endpoints, and different components are not linked by this closing step.

The new tetrahedron gives a center z joined to the two free left and two free right centers. Every label now occurs twice, different centers share at most one, and the graph consists of b blocks K5 minus a matching of size two, linked by two independent edges at each interface, with z closing the chain. This gives 5b+1 centers and 10b+2 labels.

## Connectivity proof

For b=1 the graph is K6 minus a perfect matching (the octahedral graph), since z misses just the fifth center. It is 4-vertex-connected since removing three vertices leaves at least three with just a matching missing. Thus arbitrarily many components can simultaneously attain maximum vertex and edge connectivity. For the rest take b≥2.

Every block remains connected after deleting at most two vertices: at least three vertices remain, with at most a matching missing. When z survives, each deleted block vertex destroys at most one external edge. The quotient cycle of blocks and z has two links at every interface, so at most one interface disappears and connectivity persists. When z is deleted, at most one further vertex disappears, leaving every interface of the residual chain nonempty. Conversely deleting z and both endpoints on one side of an interior chain interface disconnects the chain. This proves vertex connectivity exactly three.

For edge connectivity each cut has even size by 4-regularity. Splitting any block costs at least three internal edges: a singleton has at least three neighbors and a 2:3 split retains at least four crossing edges. Thus a two-edge cut cannot split a block. A nontrivial union of whole blocks and possibly z crosses at least two doubled interfaces in the quotient cycle, again excluding a two-edge cut. A single vertex witnesses sharpness at four.

## Physical and cyclic conclusions

Put the centers at generic rational plane points and join the indicated edges. Distinct slopes and no unintended triple concurrence follow by the finite-polynomial avoidance argument of the open-pocket construction. Add one private point per line. For M total centers and L=2M labels this gives M quadruples, choose(L,2)−6M ordinary crossings and L singletons. Tetrahedra, all host edges and all vertices expose the required sets; the same rational interior translation and unit-level normalization give strict affine scores. Ordinary crossings alone exceed 3L−6, excluding lower dimension by planarity. At least three all-even components exclude cyclic five (some component must avoid both endpoints, forcing a cycle of transitions in a linear order); cutting one Euler tour per component supplies the cyclic-six certificates as before.

Replay `python -B check.py | diff -u CHECK.txt -`. The adapted open-pocket checker verifies P3, replays the full simultaneous host at (1,1,1) and (2,2,2), and independently tests all vertex deletions through the first separator and exact rational incidences at (1,2,3,4). The proof, not finite testing, gives the unrestricted size statement.
