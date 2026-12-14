# C5 H57: four disjoint diamonds force a single abstract graph, impossible in general position

In the original sixteen-point bounded open-ball C5 model, let H be the
complement of the exact-pair graph G. Assume H is K4-free, has 57 edges,
and contains four vertex-disjoint diamonds. There is only **one**
remaining isomorphism class under the earlier hereditary necessary
conditions. This class is not realizable if the sites are in general
position (no four coplanar and no five cospherical). Whether a degenerate
Delaunay subdivision can realize it is not settled here. Other packing
classes and K4-containing H57 are separate.

## Exhaustive abstract graph step

The four diamond internals give 20 edges, so the six joins total 37.
Each join has size at most seven: the
[eight-join theorem](../c5-h58-four-diamond-packing/README.md) gives
at most 56 total edges for any eight-join, without assuming H58.
Each join therefore has size at least two. Triple totals over the
four triples sum to 74, so some maximum triple totals at least 19;
its total is at most 21. Increasing/decreasing tie choices of block
labels give the four sorted maximal triples
(7,7,5), (7,6,6), (7,7,6), (7,7,7).
The previous four-block replay applies with total join size 37,
minimum join size 2, and the genuine H57 four-site touch requirement
21 (57 minus the induced 12-site cap 36). It keeps all same-node
symmetries and never compares a partially assigned graph to a stronger
H58 constraint. It gives five complete labeled charts. ISO.json lists
explicit isomorphisms of each to the first one; verify.py checks
the maps and the complete allowed triple-stratum roster exactly.

## General-position elimination without a coordinate solver

The [pair graph theorem](../c5-exact-pair-graph/README.md) identifies G
with the unsplit Delaunay graph. In general position all full cells are
tetrahedra. The candidate graph has only 35 complete four-vertex
subgraphs, so the Delaunay tetrahedra must be a subset of these 35.
Let t be their number and b the number of boundary vertices in this
triangulation of the convex hull. Its boundary is a triangulated
2-sphere, hence has 2b−4 triangles. The total triangle count is
2t+b−2 by face incidence. Euler's equation for a 3-ball with 16 vertices
and 63 edges therefore gives t=50−b. As b≤16, t≥34: only the full set
of 35 and each of its 35 one-deletion subsets need testing.
None has the necessary simple boundary. The checker uses three
independent necessary conditions: the Euler boundary vertex count,
two boundary triangles per boundary edge, and a single cycle in the
boundary link at each boundary vertex (a link consisting of disconnected
cycles fails even if all its vertex degrees are two).

These tests are purely combinatorial. We do not triangulate a degenerate
Delaunay cell for free (a refinement can insert diagonals not present in
the exact-pair graph). The surviving abstract isomorphism class is not
asserted to be realizable.

    g++ -std=c++17 -O3 -march=native check.cpp -o /tmp/c5-h57-four
    /tmp/c5-h57-four | diff - CHECK.txt
    python -B verify.py | diff - VERIFY.txt
    sha256sum -c SHA256SUMS
