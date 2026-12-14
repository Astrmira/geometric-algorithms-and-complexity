# H52: all 26-edge ten-sets have minimum degree five

In the [H52 setting](../c5-h52-nine-site-cap22/README.md), the 22-edge nine-sets and the 26-edge ten-sets each have at most four forms, listed in CORES.txt (first four and last four rows). We assert necessity only. In particular every 26-edge ten-set has degree list (6²,5⁸); its eight-sets span at most seventeen edges by pair deletion.

Use the [K4,5 exclusion](../c5-h52-no-k45/README.md) and the [prefix closure/linking proof](../c5-h53-top34/README.md). These tests apply on the induced H-labels of the original sixteen-site set, not on pair traces recomputed after deleting sites. For nine sites use the same ordered-block generation at 22 edges, minimum degree at least two since an eight-set spans at most twenty edges by averaging seven-set bounds. For ten sites take the nine rows of the previous classification. Run closeF followed by lin with all forced triangles and the actual prefix size; remove any graph with four vertices sharing at least five neighbors. In particular the old ten-core row 0 with two degree-four twins fails linking on its own, without adjoining any outside site.

Consequences for the 33-edge twelve-set problem:

* Every 29-edge eleven-set has minimum degree at least three. If it contains a degree-three vertex, deleting this vertex gives one of the four ten-cores. Thus every other degree is at least five; also every eight-subset avoiding the vertex spans at most seventeen.
* In a 33-edge twelve-set any adjacent degree-four vertices x,y leave such a ten-core after deleting both. Thus there can be no other degree-four site, no degree-five neighbor of either, and no common degree-six neighbor. In fact every remaining site v has degree precisely five or six **plus** its number of contacts into {x,y}, with the higher alternative occurring exactly twice. The two exceptional sites are determined by the core, not chosen independently.
* Given any 26-edge ten-core, each of its six exterior sites has at most three contacts because of the eleven-site bound. As at least fifteen contacts are needed, there are at least three sites with three contacts. They induce a triangle-free graph: a triangle gives a thirteen-set with 38 edges. An edge among them is exactly an extension by an adjacent degree-four pair as above, and any single such site produces the degree-three eleven-set of the first item.
* Every 22-edge nine-set admits at most three contacts from any individual outside vertex. Four would give a 26-edge ten-set of minimum degree at most four; more violates the ten-site cap.

Run `sh replay.sh` with sibling packets present. The counts are nonempty nine-site strata (index, descending list, full and accepted counts), then input and kept counts at nine and ten sites.
