# C5 H56: no four-diamond packing, by a simultaneous Delaunay star constraint

Take sixteen distinct sites in Euclidean 3-space, with minimum strong net size 12 for bounded open balls containing at least three sites. Write G for their exact pair graph and H for its complement. **If H is K4-free with 56 edges, it cannot contain four vertex-disjoint diamonds.** This includes degeneracies and is not an elimination of all H56 graphs.

## Endpoint-star lemma, independent of the census

For a nonedge uv of G, let W consist of all sites w for which uvw is an exact triple. **Every full cell of the unsplit Delaunay subdivision meeting the open segment uv contains all of W among its vertices.** Consequently each of {u}∪W and {v}∪W occurs in some full cell, possibly different. Here meeting includes contact on a cell boundary.

Indeed fix w. Deleting w makes uv an exact pair. By the [perpendicular-bisector argument](../c5-completion-flips/README.md), there is then a sphere through u,v with every other site except possibly w strictly outside. Equivalently there is an affine function L equal to squared norm at u,v and strictly below at all other sites except possibly w. Let p lie in the open segment and a full cell C containing p. The convex combination of the lifted cell vertices over p has height at most L(p), since the lifted cell lies on the lower hull whereas the chord of the lifts of u,v has height L(p). If C omits w, every such convex combination has height at least L(p), with equality only using u,v alone. Thus C contains both u,v. But the witness ball for uvw then cuts out precisely u,v on C. On cospherical vertices every ball trace is an affine cap, and a two-point cap must be an edge by cap connectivity. This contradicts the [unsplit pair graph identity](../c5-exact-pair-graph/README.md). This argument holds for each w simultaneously. Finiteness and closedness give a cell reaching u along a sequence of interior points tending to u, and similarly v. Any site lying in a cell is one of its vertices, by strict convexity of squared norm.

This strengthens the local counting constraint: one need not assume that a triangle of completions has specific neighboring *tetrahedra*. Instead the endpoint and completions must occur together in a full cell, tetrahedral or not. Subsets of W forced by the local guards suffice.

## Abstract graphs

By the [H56 core bound](../c5-h56-core/README.md), each join between diamonds has ≤7 edges. Their sum is 56−20=36, so each has ≥1. The maximum total of a triple of blocks is between 18 (twice 36 divided by four) and 21. Arrange such a triple A,B,C in order AB≥AC≥BC; the seven resulting triples appear in CHARTS.txt. Use all positive complementary sizes AD,BD,CD summing to the required remainder with no triple exceeding the maximum.

As in the [H57 four-packing search](../c5-h57-four-packing-generic-obstruction/README.md), fix mask 62 on each diamond and try every legal row-major join (≤2 contacts per row and column). Normalize AB under both internal automorphism groups and AC, AD each by the free group on its second block. Leave BC, BD, CD fully labeled. When AC,BC and AD,BD have identical sizes respectively, swapping C,D preserves the maximizing and sorting requirements. In that case impose lexicographic order on the two mask pairs. Cache compatible AD,BD pairs given AB and their sizes, and compatible CD masks given AC,AD and the size of CD. These are literal labeled restrictions on triples, not a quotient by new symmetries.

Use the inherited hereditary guards: common neighborhoods of size ≤5 inducing a matching with at most one edge at size five and none for adjacent endpoints; at most three [forced completions](../c5-h12-strength/README.md) for an H edge (sites other than its endpoints seeing at least two common H-neighbors), a triple independent and unique, adjacent pairs imposing [reciprocal obligations](../c5-reciprocal-diagonal-completions/README.md). At completion every four-set must touch at least 56−36=20 edges. The seven strata leave 331 labeled charts. Degree and codegree signatures are only buckets: iso.py discards a graph only on an exact bijection preserving all adjacencies. Eleven representatives remain.

## Full cells rather than a generic tetrahedralization

The sites span three dimensions by the pair-graph theorem. Use the [affine cap tests](../c5-h57-four-packing-degenerate-closure/README.md) on each representative. Enumerate every candidate full cell vertex mask C with at least four sites. Its induced G graph must be its polytope graph, so require minimum degree three, connectivity after deleting any pair of vertices and ≤3|C|−6 edges. Every five-set must contain an exact triple, which is G-connected. For every five-set at least one such triple T must have both its intersection with C and its complement in C connected if nonempty. If the only connected triple in a five-set contains an absent pair, any cell containing that pair thus contains the whole triple; cell.cpp uses this implication as an early filter. For tetrahedra the cap tests are automatic.

Recover the candidate facets of C as induced cycles whose vertex deletion leaves the other vertices connected. For a convex 3-polytope each facet has this property: its cycle has no diagonal edge and the opposite cap is connected. Conversely such a cycle separates the boundary sphere into two open disks; vertices on both sides would disconnect the remaining graph. A side with no other vertices cannot be divided by an edge because there is no chord, hence is a facet. Verify the cell Euler count and two facets per cell edge. No claim that passing these tests suffices is needed.

Select a set of full cells. Every G edge must occur and so must all endpoint-star targets from the lemma. Intersections of distinct cells on two vertices must be edges, and larger intersections must be common facets. No facet occurs more than twice. If F is the count of distinct selected facets and c the count of selected cells, Euler's formula for the subdivided convex hull requires

    16 − 64 + F − c = 1, hence F − c = 49.

For selected set Y and available set A, prune if F(Y∪A)−|Y|<49 or F(Y)−|Y∪A|>49. For an uncovered target with fewest choices branch by the first selected covering cell, excluding earlier choices. Remove incompatible cells and those using a twice-used facet. Once all targets are covered, try inclusion and exclusion on each remaining cell. Every representative fails; even the largest search uses 475,803 nodes. No triangulation of a nonsimplicial cell is assumed.

## Replay

Run `sh replay.sh` with C++17 and Python 3.10+ (omit -march=native as needed). CHARTS.txt gives ABC join trials, valid ABC charts, surviving five-join prefixes after CD-list screening, full trials and labeled survivors. REPS.txt gives H adjacency rows as bitmaps. The short geometry-only replay from these rows is:

    g++ -std=c++17 -O3 cell.cpp -o /tmp/c5-h56-cell
    /tmp/c5-h56-cell <REPS.txt >/tmp/c5-h56-cells.txt
    python3 -B euler.py REPS.txt /tmp/c5-h56-cells.txt | diff -u RESULTS.txt -
