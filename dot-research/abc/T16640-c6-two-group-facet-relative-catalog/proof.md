# C6: Exact finite two-group 2+2 facet palette census and a sharp cut-cover counterexample

These are actual full supporting-facet computations, not abstract pair graphs. The asymptotic original 4D facet independence question is still open. The finite census does not assert any global balanced relative-independent lower bound or universal classification beyond the available source records.

## Definitions

For a simplicial 4-polytope and a partition of its 2k vertices into equal nonempty groups A,B, let F_22 be its ACTUAL tetrahedral facets with exactly two labels in each group. Put
    r(A,B)=max min(|S_A|,|S_B|),
where S_A⊂A,S_B⊂B and no F∈F_22 is contained in S_A∪S_B.
A cut-cover of the marked crossing bank means a binary coloring on A and another binary coloring on B such that every 2+2 facet contains an A pair of different A colors OR a B pair of different B colors. Such a cover implies r(A,B)≥ceil(k/2), by choosing the largest color class independently in each group, but is substantially stronger.

## 1. Actual finite catalog

Source: the rational inscribed vertex data published by Moritz Firsching in the public repository https://github.com/mo271/polytope-data, under inscribe/neighborly:
* neighborly8_4inscribed.txt, Git blob c070b77d60422feb085008756c1a780e945932f9, 3 records.
* neighborly10_4inscribed.txt, Git blob edd23e79293c9fede2fa52a2e6d144c7900769bb, 431 records.

See Firsching, Realizability and inscribability of polytopes via nonlinear optimization, https://arxiv.org/abs/1508.02531, and Miyata–Padrol, Enumerating neighborly polytopes and oriented matroids, https://arxiv.org/abs/1408.0688, for the source context. The asserted counts below are exactly over these available rational realized records and their equal bipartitions, up to complementation (fix label 0 in A). No claim about larger catalogs or a global characterization is made.

The independent checker parses the rational coordinates into homogeneous integers, verifies exact unit-sphere identities, enumerates all actual tetrahedral facets by their homogeneous support cofactors and strict outsider signs (also checking all five-point affine determinants), checks the neighborly facet count N(N−3)/2 and each pair's actual incidence. It enumerates every equal bipartition. Actual strict linear separability is decided exactly by the six-point Radon circuits: if the two convex hulls intersect, a minimal affine dependence aligned with the two groups has support at most d+2=6, and affine GP forces support exactly six. Conversely any such aligned circuit certifies intersection. Thus a partition is strictly separable iff none of the actual six-point circuits has its positive and negative label sets across the two sides. No numerical LP or eyeballing the label order is used.

For each partition the checker enumerates all S_A,S_B, tests every actual 2+2 facet, and gets the exact maximal balanced size r(A,B). For the cut-cover test, enumerate all A binary assignments modulo global complement. Any actual facet whose A pair is monochromatic requires its B pair to receive different colors. The resulting B graph must be bipartite; exact BFS tests this condition. This is necessary and sufficient for that A assignment and hence decides the cut-cover question.

### Results

N=8, k=4: all 3 source types, 105 equal bipartitions; distribution r=2 in 93 partitions, r=3 in 12. There are 66 strictly linearly separable partitions, with r=2 in 54 and r=3 in 12. All these 66 admit a cut-cover. Exactly one partition across the catalog has all facets type 2+2 (source type id 2, with 8 universal edges, the cyclic type); its relative r=2.

N=10, k=5: all 431 source types, 54,306 equal bipartitions; distribution r=2 in 8, r=3 in 54,096, r=4 in 202. There are 19,395 strictly linearly separable partitions, with r=3 in 19,193 and r=4 in 202. Among these, 64 do NOT admit any cut-cover. Exactly four source types have an equal partition in which every facet is 2+2, each with one such partition modulo complement: ids 0,23,124,246. Their numbers of universal edges are respectively 10,8,7,7, so the latter three are not the cyclic type. Each has relative r=2 for its all-2+2 partition. This does not assert that every weak 2-coloring of their facet hypergraphs has that "2+2" balance, nor a classification for arbitrary N.

In particular the finite strictly separable minimum is ceil(k/2) for k=4,5, but the stronger cut-cover statement is already false at k=5. The absence of a smaller strictly separable r in these finite cases is NOT a universal lower bound.

## 2. Simple actual cyclic counterexample to cut-cover

There is no need for a numerical realization or type catalog to show the stronger failure. Take P_i=(i,i²,i³,i⁴), i=0,...,9, the actual cyclic 4-polytope, and
    A={0,1,2,5,6}, B={3,4,7,8,9}.
They are strictly linearly separable: the cubic polynomial
    -(t-2.5)(t-4.5)(t-6.5)
is positive precisely on A and negative precisely on B, and is the restriction of an affine functional of the moment coordinates.

Every facet of cyclic4 is the union of two disjoint cyclic boundary adjacency pairs. Here the four cross-group adjacency edges (2,3),(4,5),(6,7),(9,0) are pairwise vertex-disjoint. The union of any two is an actual 2+2 facet. If a cut-cover exists, the four ordered binary pairs (A endpoint color, B endpoint color) on these adjacency edges must all be distinct: two equal codes would form a facet with both same-side pairs monochromatic. Thus there must be exactly two 0 and two 1 bits on each side's four cross-edge endpoints.

Also, the union of any within-A adjacency edge and any within-B adjacency edge is an actual 2+2 facet. Therefore either every within-A adjacency edge crosses the A color cut or every within-B adjacency edge crosses the B color cut; if not, pick one monochromatic adjacency edge from each side.

But the first alternative forces the endpoints 0 and 2 in A to have the same binary color (the path 0–1–2), while the A adjacency endpoints 5 and 6 have opposite colors. Thus among the four cross-edge A endpoints 0,2,5,6 the color multiplicity is 3:1, impossible for the required four distinct codes. The second alternative similarly forces B endpoints 3,4 opposite and 7,9 equal (path 7–8–9), again 3:1. Contradiction.

All 15 actual 2+2 facets in this explicit moment-curve example are independently enumerated in the checker. The exact relative maximum is r=3, e.g. S_A={0,1,2}, S_B={4,7,9} contains no one of them. Thus the cut-cover failure does not imply failure of a linear balanced relative-independent threshold.

## 3. Replay

Download the two public source files exactly at their stated Git blob checksums. The checker verifies each Git blob SHA before parsing (SHA1 of "blob "+byteLength+"\\0"+file content), then independently computes all support, circuit, relative-independent and binary cut-cover results. The finite catalog coordinates themselves need not be duplicated in this packet, since the exact public sources are specified. control.json includes the complete integer homogeneous coordinate list and facets of the first actual catalog cut-cover failure, and the explicit rational cyclic counterexample's entire 2+2 bank.

Replay:
    node check.js neighborly8_4inscribed.txt neighborly10_4inscribed.txt > actual.json
    cmp actual.json control.json

Scope: this actual-facet finite census and explicit exact counterexample concern a concrete two-group route toward the original C6 problem. No count of arbitrary nonlisted or higher-N geometry is inferred, and no polynomial suppression of full-facet independence is claimed.
