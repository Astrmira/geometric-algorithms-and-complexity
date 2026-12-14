# The remaining H57 four-diamond class fails even with Delaunay degeneracies

The [preceding exact H57 enumeration](../c5-h57-four-packing-generic-obstruction/README.md)
leaves one abstract K4-free missing-pair graph with a packing of four
diamonds. It already rules out that graph in general position. Here we
force every full Delaunay cell to be a tetrahedron **without** assuming
general position, so its earlier Euler obstruction applies in full.

Planar exact-pair graphs cannot meet the required net number by the
[pair-graph theorem](../c5-exact-pair-graph/README.md), so the sites span
three dimensions. The unsplit Delaunay subdivision has exact-pair graph G.
If a full cell has vertex set C, the graph induced by G on C is exactly
its polytope graph. No diagonal of this cell can be an edge elsewhere:
the face-to-face intersection property would make that segment an edge
of the cell itself. Hence G[C] is 3-connected by [Balinski's theorem](https://msp.org/pjm/1961/11-2/pjm-v11-n2-p03-s.pdf),
has minimum degree at least three, and satisfies the planar edge bound
|E(G[C])|≤3|C|−6.

A ball restricts to an affine threshold on C, since these vertices
are cospherical. Strictness can always be arranged by choosing the
radius squared between the maximum included and minimum excluded for
an exact trace. For a strict affine cap on polytope vertices, the cap
and its complement both induce connected subgraphs when nonempty:
perturb to unique objective values without changing membership, then
use improving incident edges to reach the unique maximum or minimum,
respectively. Thus for any exact triple T, G[T] is connected by the
pair-graph lemma and any Delaunay cell C must permit connected
G[T∩C] and G[C−T] whenever they are nonempty.

Every five-site set contains an exact triple: its eleven-point
complement is not a strong net; slightly perturb the witness center,
then shrink to its first three sites. For each potential C of size
at least five, the independent replay checks the necessary
min-degree, edge-count and deletion-connectivity bounds, then finds a
five-site set for which **no** triple passes the cap conditions.
There are 16,725 candidate cells passing those graph bounds and zero
passing the cap check. No planarity algorithm or coordinate optimizer
is used.

Consequently all full cells have four affinely independent points.
The earlier exact Euler and boundary-link check for the 35 possible
tetrahedra now rules out any subdivision. This excludes the final
abstract H57 maximum-four class, but is not a separate exclusion for
other diamond packing counts or a construction attaining any lower bound.

    python -B cap-short.py | diff - CAPS.txt
    sha256sum -c SHA256SUMS
