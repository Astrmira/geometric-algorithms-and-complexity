# C6: exact facet deficits when all ridges are triangles or quadrilaterals

This completes the small-face end of the [local missing-pair
bound and four-polytope budget](../c6-ridge-defect-facet-budget/).
For a k-vertex three-polytope F with all faces triangular or
quadrilateral, the exact minimum number b(F) of vertex pairs
in no common proper face is

    binom(k,2)−3k+6−Q(k),
    Q(k)=min(k−2, floor(3k/2)−6) − 1{k=9}.

The three-dimensional local result is exact for every k≥4.
Its four-dimensional consequence is an improved certificate
when the **selected facets** have only triangular or quadrilateral
ridges. It says nothing about the existence of general
four-polytopes with transversal ratio approaching one and
no simplex facet.

## Counting and the nine-vertex exception

Write t and q for the counts of triangles and quadrilaterals
and e for the edge count. Euler and 3t+4q=2e give

    t=2k−4−2q,  e=3k−6−q.

Thus q≤k−2 (t≥0) and q≤floor(3k/2)−6 (e≥ceil(3k/2)).
Each quadrilateral has two diagonals and no pair can be a
diagonal of two different faces. So b(F)=binom(k,2)−e−2q.

For k=9, q=7 would make every face a quadrilateral. The graph
of a sphere quadrangulation is bipartite: every cycle has even
length by counting its enclosing face boundaries mod 2. Its
larger side then has ≥5 vertices, each of degree ≥3. Those
degrees count distinct edges, but there are just 14. Thus q≤6.

## Realization for every k

* k=4,5,6,8: tetrahedron, square pyramid, triangular prism,
  and cube give respectively 0,1,3,6 quadrilaterals.
* k=7: delete a single edge of the octahedral graph. This
  preserves 3-connectivity: after removing at most two vertices,
  the starting graph is complete multipartite with at least four
  vertices and parts of size at most two; every cut has at least
  two edges. The modified graph has four degree-four vertices
  and two degree-three vertices. Its polyhedral dual has seven
  vertices and four quadrilateral faces.
* k=9: insert a vertex in a face of the cube and join it to three
  consecutive corners of that face. The old quadrilateral becomes
  one quadrilateral and two triangles, giving six quadrilaterals.
  Adding a vertex with three distinct neighbors preserves
  3-connectivity, hence this planar graph is polytopal.
* For k≥10 let G be the wheel on a rim of size s≥4, or that wheel
  plus one diagonal in the disk of its outside rim face. These
  are 3-connected planar graphs with respectively 2s or 2s+1
  edges. Their radial graph (vertices and faces of G, joined
  by incidence) has exactly e(G)+2 vertices and all faces
  quadrilaterals, one per edge of G. It is 3-connected: after
  removing up to two primal vertices use primal connectivity
  with surviving face nodes on each primal edge, and every face
  still has a vertex; after removing up to two face nodes use
  the symmetric argument with the polar dual. With one of each
  removed, the surviving primal graph is connected, and each
  of its edges still has at least one incident face node.
  Steinitz's theorem applies. See [Komuro–Ando–Nakamoto](https://doi.org/10.1016/j.disc.2005.12.016)
  for the quadrangulation framework; the above size interpolation
  requires only the elementary radial construction.

## Four-dimensional charge

Insert the local minimum for b into the preceding exact
four-dimensional identity. In the random-priority certificate
there, when k≥8 and every selected facet has ≥k vertices and
only 3/4-gonal ridges, the resulting incidence-budget denominator
L is at least

    L = k−6+8/k + (1/9) 1{k=9}.

In fact the charge divided by facet size s is at least
s−6+8/s + (1/9)1{s=9} for s≥8, increasing through every
integer s≥8. The independent-set guarantee is the same beta
integral with D=(n−3)/L. This improves its leading asymptotic
constant for monodisperse fixed-size facets compared with
L=(k−3)/2, and uses only the local ridge sizes of the
selected family. The equality constructions here are **local**
three-polytopes, not claimed to extend to extremal global
four-polytopes.

Run `python3 -B check.py | diff -u CHECK.txt -` and
`sha256sum -c SHA256SUMS`. Exact face/edge checks include
the small exceptions and radial examples of both parities.
