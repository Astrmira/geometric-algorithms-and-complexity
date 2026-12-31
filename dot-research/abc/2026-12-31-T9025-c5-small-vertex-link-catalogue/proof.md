# Complete labelled small vertex links in actual convex four-polytopes

The boundary link of any vertex of a simplicial convex four-polytope is a simplicial triangulated 2-sphere. For exact degree n=4,5,6,7 its full labelled triangular facet catalogue is respectively 1, 10, 195, 5712 complexes. This is an independent necessary-condition catalogue; arbitrary compatible abstract links need not be realizable by norm lifts, and this is not a solution of free H(16,3).

## Exact structural generation

In a simplicial triangulated 2-sphere on n≥5 vertices, a degree-three vertex v has a triangular link on three labels a,b,c. The triangle abc is not already a facet: otherwise the four triangles of the tetrahedron boundary would form a closed sphere inside the connected original sphere, which would force n=4. Remove the triangular star of v and fill its boundary abc with one triangle. This yields a triangulated sphere on n−1 labels; conversely stellar subdivision of any triangle gives exactly such a degree-three vertex. Thus all complexes having a degree-three vertex are obtained recursively from smaller catalogues.

The 1-skeleton of any simplicial triangulated 2-sphere has 3n−6 edges and each vertex degree at least three. At n=4 the tetrahedron is unique, n=5 forces a degree-three vertex, n=6 without a degree-three vertex has all degrees exactly four. Its complement is a perfect matching. Every triangle containing one vertex from each matching pair is a facet because these are precisely all eight graph triangles, giving the octahedron.

For n=7 without degree-three vertices, the degree sum 30 allows either one vertex of degree six and six of degree four, or two of degree five and five of degree four. The former is impossible: the degree-six vertex's link is a cycle of all other six labels; the complement of its closed star is a triangulated disk with the same six boundary labels and no interior vertices. The dual graph of this polygon triangulation is a tree, so it has an ear, a vertex with only its two cyclic neighbors inside the disk. Adding back the universal apex gives that vertex degree three, contradiction.

In the latter distribution, the complement graph has two degree-one vertices and five degree-two vertices, hence one path joining the two degree-one vertices plus zero or more disjoint cycles. On seven vertices the possibilities are P7, P4 + C3, P3 + C4, or P2 + C5. If the complement is P7, removing its central vertex leaves two P3 components with all cross edges present in the original graph, a K3,3 subgraph. If the complement is P4 + C3 or P3 + C4, again the original graph contains K3,3 using cross-component edges. Since the sphere graph is planar, only P2 + C5 is possible. The endpoints of P2 are nonadjacent apexes, the complement on the five other vertices is another five-cycle; in the original graph the apexes see the entire equator and the only ten graph triangles are apex plus equator edge. These are exactly the pentagonal bipyramid facets.

This proves completeness of the recursive generation for n≤7, independently of any low-mask filtering or SAT. Every generated complex is a genuine abstract triangulated sphere by repeated stellar subdivision and the explicit octahedron/pentagonal bipyramid bases.

## Independent exhaustive check

The generator recursively subdivides every labelled triangular face of every smaller sphere, retains the irreducible octahedra and pentagonal bipyramids, and deduplicates sorted triangle sets. A completely different verifier visits every graph with exactly 3n−6 of the C(n,2) possible edges; on each graph enumerates every exact edge-double-cover by graph triangles, applying an edge with minimum remaining branching factor. It tests the triangles around every vertex form one connected cycle, and all facets must number 2n−4. Every sphere is necessarily among these covers. The two methods' exact complex sets agree, not just counts. This verifier does not use planarity recognition, oriented matroid predicates, shape coordinates, or SAT.

| n | candidate edge graphs | immediate reject | exact-cover nodes | exact complexes | canonical JSON bytes | SHA-256 |
|---:|---:|---:|---:|---:|---:|---|
|4|1|0|4|1|36|99f8426a95c86507e4cf6d0ce359c51f08b1dbd9904a3a57d82790a06c5f948a|
|5|10|0|49|10|502|0d9c7f4c7e74e795bb2aae6760e40aebd5c05cdb0904a6446421dd80b00da676|
|6|455|240|1327|195|12872|99fc3135c98074b7d7a3034d0186f99d4fbe62f06bbf9bf0beab6041fb0cf8d8|
|7|54264|47040|52718|5712|468386|596dbb6a5fc551ca0b54b96fbf60d5dd197c2d9b5530bb42f5b3a1dafe38638b|

## Application to C5

For a known true degree n∈{5,6,7} of a low vertex v, its actual neighbors determine n labels; any physical convex affine-GP norm-lift gives a member of the exact catalogue under relabelling. A link triangle {a,b,c} corresponds precisely to a real facet {v,a,b,c}; a link edge {a,b} corresponds precisely to a real face triangle {v,a,b}. Positive link facets force all their true edges and true face triangles; missing link triangles and edges imply the corresponding low-containing facets/triangular faces are absent. Hence one may filter every candidate against proven E/A/T/Q facts, then infer facts shared by all surviving candidates. A common high-only true triangle can have exactly 2 incident physical facets, providing further cross-link capacity. No realization of a full global stock follows from nonempty local domains. New per-mask pipelines still running; this packet only proves and exactly verifies the complete local catalogue.

Counter to an earlier discovery mistake: the fifth or other isolated low vertices need not have degree seven. Every raw five-low mask fixes actual degree 5, 6 or 7; the catalogue used must have that precise size. Case63 was separately all degree seven. No uniform equality for all low vertices is permitted.
