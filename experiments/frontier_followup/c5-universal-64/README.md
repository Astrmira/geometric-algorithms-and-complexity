# C5: a universal lower bound of 64 exact pair traces

Under the original C5 hypotheses of sixteen distinct points in
Euclidean three-space, bounded open balls, and minimum strong net
size 12 for traces containing at least three sites, there are
**at least 64 exact two-site traces**. This is not a claim of
attainment or existence of a configuration with these hypotheses.

Let G be the graph of exact pair traces and H its complement.
The [63 lower bound](../c5-universal-63/README.md) gives at most 57
edges in H. If H has 57 edges, the following cases exhaust it:

| Case for H57 | Exact elimination |
|---|---|
| Contains K4 | [H57 clique-anchor enumeration](../c5-h57-k4/README.md) |
| K4-free, maximum packing of disjoint diamonds zero or one | [H57 no-diamond/unpaired-diamond enumeration](../c5-h57-diamondfree/README.md) |
| K4-free, maximum packing two | [weighted single-anchor and exact e5/e6/e7 replays](../c5-h57-packing-two-complete/README.md) |
| K4-free, maximum packing three | [H57 three-diamond enumeration; every survivor repacks four](../c5-h57-packing-three-complete/README.md) |
| K4-free, maximum packing four | [unique abstract class excluded by Delaunay cells and affine caps](../c5-h57-four-packing-degenerate-closure/README.md) |

The last case **includes degeneracies**. The
affine-cap argument rules out every candidate non-tetrahedral full
Delaunay cell without perturbing positions. The only abstract graph
left by the four-packing enumeration has 35 possible tetrahedra, and
Euler and boundary-link checks rule out all subsets large enough to
triangulate it once full cells are forced to be tetrahedra. Thus
this final step uses actual three-dimensional geometry, not just
further adjacency pruning or an assumption of general position.

So |E(H)|≤56 and |E(G)|=120−|E(H)|≥64. The previously proven ≥63
case includes H≥58 and is not assumed through an H57 search
threshold. In particular all H57 four-site touch thresholds are 21.
