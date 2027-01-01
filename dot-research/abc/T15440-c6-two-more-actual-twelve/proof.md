# Two further actual ordinary Delaunay rectangle hosts at twelve labels

As an addendum to the exact-through-eleven / partial-twelve active census, the active forest-link hosts [11,23,31] and [15,23,27] (3×5, twelve labels) are realized by actual rational S³ stocks with common safe projection poles, and therefore by actual rational ordinary Delaunay points in R³, with all ten and nine prescribed rectangle tetrahedra respectively strictly empty and nondegenerate.

The enclosed literal point banks were constructed by inserting a single rational S³ point into Moritz Firsching's rational inscribed neighborly 11-vertex four-polytope coordinate banks IDs9 and2 respectively. Source:
https://github.com/mo271/polytope-data/blob/master/inscribe/neighborly/neighborly11_4inscribed.txt
(blob SHA e908cc96dcf1d3a8fa24459959fbbff3522c3a59)
Author data page: https://firsching.ch/polys/inscribe/
The data repository's Apache License 2.0 is included unchanged. The two concrete added sphere points, permutations and projection poles are fully specified by bank.json. The discovery search was bounded over up to eight old coordinate banks and 240 insertion candidates, and no inference is drawn from a failed search or a missing catalog.

Reproduction: run node check.js next to bank.json. The checker regenerates the full bounded active census and uses the exact previously described label mapping, unit sphere conditions, actual strict facet signs, outside-pole signs, rational Householder reflection and stereographic projection, and integer paraboloid lifted sphere-power signs. In each actual 12-point bank it verifies all 792 five-point S³ affine determinants and 495 projected spatial tetra determinants nonzero. Total 19 safe-pole checks and 152 strict outsider comparisons in each of S³ and R³ coordinates. This does not rely on catalog completeness, only the literal exact witnesses.

Together with the preceding through-eleven / partial-twelve packet and the independent crossed-pair-clique common-sphere construction (which resolves [10,10,15,15] and [10,31,31]), this covers 26 of 27 canonical active twelve-label classes with both sides ≤5, plus all side-six path hosts. The only residual active twelve-label class not covered by those results is [11,11,13,13] with ten marks; no impossibility is claimed. This is a finite-state advance for actual ordinary Delaunay rectangle hypergraphs, not a proof of general geometric universality or the C6 original asymptotic small-independence problem.
