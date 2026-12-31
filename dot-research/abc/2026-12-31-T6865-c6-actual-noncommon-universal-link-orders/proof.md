# Actual inscribed universal matchings without a common global cyclic link order

## 1. Geometric meaning and a structural equivalence

Let P be a uniform (all five homogeneous affine rows independent), simplicial neighborly four-polytope. An edge E is universal if its join with every other vertex is a triangular face. The edge figure of E, also called the quotient by E, is then a convex polygon with all remaining vertices represented. Its cyclic vertex order is obtained directly from the actual tetrahedral facets containing E: each such facet contributes one polygon edge consisting of its two remaining labels.

Suppose its vertex set is partitioned into m disjoint universal edges E_0,...,E_{m−1}. In this situation every pair of the matched edges in fact joins to a tetrahedral facet. We give a short argument to separate the structural prerequisite from the finite computation.

Any six vertices in affine general position have a unique affine Radon dependence (all coefficients nonzero). By neighborliness each sign side has at least three labels: a sign side of size one or two would be an actual vertex or edge whose convex hull meets a disjoint convex hull, impossible for a strict exposed face. Hence all six-vertex circuits have signs three plus and three minus. If a,b are the two vertices of a universal edge, they cannot have the same sign in a six-vertex circuit containing them: the third label on their sign side would form a triangular face with a,b, again contradicting Radon intersection. Thus they have opposite circuit signs. Equivalently, for every four other vertices R, the two determinants with ordered rows R followed by a and R followed by b have the same nonzero sign. Indeed these are, up to a common sign and one opposite cofactor sign, the two coefficients of the unique dependence on R,a,b. Geometrically a,b lie on the same side of every hyperplane through four other labels.

Now quotient by another disjoint universal edge E'. Its link is a convex polygon whose vertices include the projected a,b and all remaining labels. Contraction of the rank-five homogeneous configuration by the two rows of E' gives the rank-three homogeneous quotient; a positive affine slice gives the polygon. A separation of the projected a,b by the line through two other projected vertices would lift to a sign separation by the affine hyperplane through E' and those same two vertices, just proved impossible. In a convex polygon of at least four vertices, two nonconsecutive vertices are separated by the line joining one vertex on each of the two intervening open boundary arcs. Therefore a,b are consecutive in the quotient by E', so E∪E' is a true tetrahedral facet. The triangle quotient case is immediate. Conversely, if the entire stock of 2m vertices is paired and every union of two matching edges is a true tetrahedral facet, each matching edge is universal because each other vertex belongs to some other edge of the matching. The stock is neighborly since any two vertices lie within at least one such facet. Thus this complete paired-facet question on a uniform stock is naturally precisely a universal perfect-matching question.

In the link of E_i, each disjoint E_j appears as one consecutive two-vertex bead. Collapsing these pair beads gives an **unoriented cyclic order** \(\pi_i\) of the other m−1 macro labels. A tempting additional premise is that all \(\pi_i\) are obtained by deleting i from a single unoriented global cyclic order on m labels. Such a premise would simplify various interval-star independence arguments. It is false, already for a genuine rational inscribed stock of ten vertices.

## 2. A strict physical counterexample at m=5

Take the rational unit-sphere coordinates listed as stock 5 in witnesses.txt, from Moritz Firsching's actual inscribed neighborly polytope coordinate catalogue (source details below). The universal perfect matching is
\[
 E_0=(0,1),\quad E_1=(2,3),\quad E_2=(4,5),
       \quad E_3=(6,7),\quad E_4=(8,9).
\]
All ten matching-edge unions are actual strict tetrahedral facets; the stock is uniform, genuinely on S³, and has the 35 tetrahedral facets of a neighborly 10-vertex four-polytope. The lists of link beads extracted from its literal facet adjacencies, written up to arbitrary rotation and reversal independently at each link, are
\[
\begin{array}{c|l}
 i&\pi_i\\ \hline
0&(1,2,3,4)\\
1&(0,2,3,4)\\
2&(0,1,3,4)\\
3&(0,1,2,4)\\
4&(0,1,3,2).
\end{array}
\]
All \(4!/2=12\) unoriented cyclic orders of labels 0,...,4 can be checked by fixing label 0 first and retaining only the direction with the second label less than the final label. The counts of surviving global orders after imposing the successive link restrictions i=0,1,2,3,4 are respectively 4,2,1,1,0. Equivalently the first three restrictions already force the unoriented standard order (0,1,2,3,4), but the last distinguishes it. Thus there is no common global cyclic order. This is an obstruction to assuming a common order for arbitrary physical complete macro matchings; it is not an abstract link graph, not a numerical near-contact, and not a proof that arbitrary orders are physically realizable.

## 3. Exact catalogue controls and provenance

I used the actual primary rational coordinate catalogue:
- Moritz Firsching, author catalogue page https://firsching.ch/polys/inscribe/ ;
- Firsching, *Realizability and inscribability for simplicial polytopes via nonlinear optimization*, https://arxiv.org/abs/1508.02531 ;
- coordinate file https://github.com/mo271/polytope-data/blob/main/inscribe/neighborly/neighborly10_4inscribed.txt , Git blob SHA edd23e79293c9fede2fa52a2e6d144c7900769bb, 431 literal rows;
- upstream repository license Apache-2.0, https://github.com/mo271/polytope-data/blob/main/LICENSE ; a copy of the upstream license accompanies the six unmodified source-coordinate lines in witnesses.txt. Source coordinates were obtained from the public catalogue, not constructed here. The matching extraction, common-order property and independent exact audit are the present work. The upstream coordinate file is left unchanged. The standard Apache-2.0 attribution applies to its literal coordinate subset only.

The independent check.js reads rational coordinates, clears denominators separately in each row with a positive multiplier, checks every norm equality exactly, and computes all \(\binom{10}{5}=252\) homogeneous five-row determinant signs with fraction-free integer Bareiss elimination. A four-set is an actual facet exactly when every appended outsider determinant has the same nonzero sign (correct the sorted-row sign by the insertion parity). The check verifies exactly 35 strict tetrahedra, all 45 edges, and all 70 triangular ridges each of degree two for each stock. An edge is universal exactly when its number of containing facets is 8: its link is a cycle of length at most 8, so equality means all other vertices occur. Enumerate all perfect matchings of these actual universal edge graphs by recursive pairing of the first unmatched vertex; for every matching also independently check its ten pair-facets against the exact facet set. For each matched edge traverse its literal eight-vertex link cycle from its least vertex, collapse the consecutive pair beads, and exhaust all 12 global dihedral representatives. No geometric inequality uses floating point.

The six literal counterexamples in the companion witnesses.txt are catalogue indices 5,41,70,124,128,397. They all have one universal perfect matching and fail the common-order test. The full 431-stock catalogue control yielded 9 stocks with a perfect matching, 10 matching inventories (one stock has two), all ten with every required pair union a true facet, of which 6 have no common link order and 4 have one. The complete audit counted 108,612 exact nonzero five-minors, 15,085 facets, 90,510 strict outsider signs, 19,395 edge checks and 30,170 ridge incidences counted as distinct triangles per stock. For independent reproduction run

    node check.js witnesses.txt

for the six embedded exact source rows, or retrieve the pinned full public coordinate file and run

    node check.js neighborly10_4inscribed.txt

The expected outputs are witness-results.json and full-catalog-results.json (compare parsed JSON for whitespace-independent equality). The source catalogue counts are finite controls, not an inference about larger sizes.

## 4. Scope and next question

The counterexample establishes that a common cyclic order of all link polygons cannot be assumed for arbitrary genuine universal perfect matchings, even on the inscribed sphere. The old projective quartic macro bank has such a common order for a more special geometric reason, its shared real macro parameter; its interval-star result remains valid. This packet does not yet give an unbounded family with strongly varying link orders or an independent-number improvement. A possible next direction is to construct large inscribed universal matchings whose link rotation system cannot be decomposed into a small number of common linear orders, then analyze whether local selector parametrizations along their actual normal cones can exploit the variation. Actual pair-support geometry and independent-set density would still have to be proved.
