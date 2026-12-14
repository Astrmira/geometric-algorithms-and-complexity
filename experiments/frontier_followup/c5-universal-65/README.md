# C5: at least 65 exact pair traces

Let P be sixteen distinct points in Euclidean 3-space. Assume the minimum
strong net for bounded open balls containing at least three points of P
has cardinality 12. Then **at least 65 different two-point subsets of P
are exact open-ball traces**. No generic-position assumption is made.
This is a universal lower bound, not a construction attaining 65.

There are 120 unordered pairs. Write H for the missing-pair graph.
The [previous floor of 64](../c5-universal-64/README.md) implies e(H)≤56;
the [corrected H57 two-packing replay](../c5-h57-packing-two-complete/README.md)
includes both attachment budgets. To improve the floor, suppose e(H)=56.

* If H contains a four-clique, use the [H56 clique exclusion](../c5-h56-k4/README.md).
  All low exterior profiles, including the last six-single/six-double
  case, are exhaustively excluded. At high exterior size seven charts
  remain before geometry: three isomorphism types, each ruled out by
  unsplit Delaunay endpoint-star constraints. No perturbation of a
  degenerate configuration is assumed.
* Otherwise its maximum number of disjoint diamonds is an integer
  between zero and four. [Zero and one](../c5-h56-diamondfree/README.md),
  [two](../c5-h56-packing-two-complete/README.md),
  [three](../c5-h56-packing-three-complete/README.md), and
  [four](../c5-h56-four-packing-star/README.md) were all excluded, with
  negative receipts and exact integer checks in the respective packets.

Both exhaustive branches contradict e(H)=56, hence e(H)≤55 and
120−e(H)≥65. The next 55-edge missing-pair boundary and attainment
of the bound remain separate questions.
