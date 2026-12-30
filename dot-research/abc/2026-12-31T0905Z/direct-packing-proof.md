# Direct deterministic transfer s ≤ 1502 L(V), without the square-root rate loss

This strengthens the earlier conditional-leading-one transfer. The new counting inequality is unconditional: for n-point GP Euclidean stocks P and V=n+1, if s is its number of strong missing pairs and L(V) is the maximum cardinality of an edge-disjoint triangular-face family in convex simplicial 4-polytopes in general position on at most V vertices, then

  **s ≤ 1502 L(V).**

The external hypothesis (P), L(V)=o(V²), still has not been independently kernel-verified or fully mathematically audited: it is recently claimed by Laughing Bear, Hexagonmath 2612.09366v1, which explicitly reports no human check. The elementary inequality here is independent of the external theorem. If (P) is accepted, unrestricted b3(P)=(1+o(1))n² follows as in previous package, now directly with no square-root loss of a quantitative rate. No unconditional (P), finite H(16,3), or global leading coefficient is newly asserted from the external source alone.

## Original convex Q and the core triangle union

Use exactly the original inscribed convex 4-polytope Q with finite physical lift rows V_i and North as in the preceding proof. Q is simplicial by affine/general sphere GP, and its edges between two finite labels are exactly true physical pairs. In particular a strong missing pair pq is NOT an edge of Q: if a supporting linear functional of the homogeneous rows exposed exactly pq, it would have positive value at N and at every other label, and hence correspond to a bounded empty-contact sphere through p,q with all other physical points strictly outside; a small threshold expansion gives a true strict pair.

Each strong pair pq has blocker triangle S=abc and two actual old Delaunay tetrahedra S+p,S+q that are facets of Q. Distinct cores use disjoint tetrahedral facets, so there are exactly 2s used facets. Let T_core be the set union of all their triangular faces. Both facets of each core are included; the common triangular ridge S occurs in both, so the union has at most 7 triangles per core, and |T_core|≤7s even if different cores have further shared faces. Every such triangle is an actual triangular face of Q, not a triangle of a hypothesized flipped triangulation. Each lies in at most two of the used tetrahedra, since it lies in exactly two facets of the original Q.

Mark an edge high or low by an arbitrary partition of the actual edge set of Q for the next argument. Write H for the high set and H_v for the set of high neighbors of v. Let A be the number of all-low triangular faces in T_core. Define W to count wedge occurrences in T_core: a wedge is a distinguished triangle corner v whose two incident edges in that triangle are both high. If a triangle has k high edges, it has binom(k,2) wedges (0 for k=0,1; 1 for k=2; 3 for k=3). Mark a triangle regular if it has exactly one high edge, and a used tetrahedron regular if all four of its triangular faces are regular. The total incidences of high edges on the four faces of a tetrahedron equals twice its number of high edges.

## Irregular core count with parity improvement

For any irregular tetrahedron, the sum over its four faces of

  1_{face all-low} + number of high wedges of that face

is at least two. Indeed every nonregular triangular face contributes at least one. If there are at least two such faces, done. If exactly one face is nonregular, let its high-edge count be k∈{0,2,3}; the other three faces contribute 3 high-edge incidences. Their total 3+k must be even, since each high edge belongs to exactly two faces. Thus k=3, and the exceptional face contributes three wedges. This proves the claimed at-least-two bound, including every parity case.

Call a core irregular if either of its two used facets is irregular. Choose one such facet from every irregular core. They are all distinct. Its weighted face contribution is at least two. Each triangle of T_core occurs in at most two chosen used facets; therefore the total of these contributions is at most 2(A+W). The number s_bad of irregular cores satisfies

  s_bad ≤ A+W.                                                       (2)

This is sharper than merely charging an irregular facet to an irregular triangular face once.

## Simultaneous planar graph of wedges and regular-core owner drawings

Each regular tetrahedron has exactly two high edges because its four faces each have one high-edge occurrence, each high edge counts twice. They are opposite edges (otherwise two high edges lie in a common triangular face). For a regular core both old tetrahedra are regular. Its common blocker triangle S=abc has one and only one high edge, say ab. The matching condition at the two old tetrahedra implies cp and cq high. Assign the core to c; p,q∈H_c. Also, ca,cb are LOW.

Fix a vertex c of Q. The vertex link is a planar triangulated two-sphere. Draw the following graph on H_c, using that original link:

1. For each wedge of a core triangle at c, include the actual link edge joining its other two vertices. Both vertices are high neighbors of c. The triangles are a set, so distinct wedges at c give distinct link edges.
2. For each regular core assigned to c, draw its owner edge pq along the two paths from p to the relative-interior midpoint of ab to q, within the two corresponding link triangle faces pab and qab. Both endpoints are high neighbors of c. These triangles each have one high-neighbor vertex (p or q) and two LOW-neighbor vertices a,b. Different regular cores use distinct old facets, so their paths use disjoint open link faces. They cannot cross the same midpoint of a link edge, since that edge has only two incident link faces and both would be used. Paths meet only at common original endpoints.

The two types of drawn graph edges do not intersect except at common endpoints. A wedge edge is an actual link edge between two high-neighbor vertices. A regular-core path lies in the interior of two link triangular faces, apart from its endpoints and the crossed midpoint of ab. That crossed edge has two LOW-neighbor endpoints a,b, so it cannot be an included wedge edge; no actual link edge crosses the interior of either triangular face. Nor can a regular-core owner pq duplicate a wedge edge: pq is a missing pair, hence not an original Q edge and not an original link edge. Different strong cores have different owner pairs. Thus the combined graph is an ordinary SIMPLE planar graph on the high neighbors H_c. This is the critical joint count, not two separate planar budgets.

Summing its edge bound 3|H_c| over all c gives

  W + s_good ≤ 6|H|.                                                 (3)

Here W includes every wedge of every distinct triangle in T_core (an all-high triangle contributes one link edge at each of its three vertices); s_good is the number of regular strong cores. Combining (2) and (3),

  **s ≤ A+6|H|**                                                     (4)

for ANY coloring of actual Q-edges high/low, independent of degree thresholds.

## Choose high by local core-triangle degree, yielding a direct linear transfer

Now choose an integer threshold D≥3 and mark a Q-edge high iff it is in at least D distinct triangles of T_core (NOT its degree in the full polytope). The sum of these local triangle degrees over all edges equals 3|T_core|≤21s. Hence D|H|≤21s.

Every all-low triangle in T_core has its three edges contained in at most D−1 triangles each. Greedily choose it for an edge-disjoint triangle family, deleting all triangles sharing at least one of its three edges. At most 3(D−1)−2 = 3D−5 distinct triangles are deleted: sum the three incident-triangle counts and subtract the two extra copies of the chosen triangle itself (extra overlaps only decrease the union). The resulting family consists of actual triangular faces of convex Q and is edge-disjoint. Thus A≤(3D−5)L(V). From (4),

  s ≤ (3D−5)L(V)+126s/D.

Take D=252 to absorb s/2 on the right. This proves s≤2(756−5)L(V)=1502 L(V). The constant is not claimed optimal. In particular an o(V²) bound on L implies s=o(n²) with exactly the same order of magnitude. By the established b3 identity and physical moment-curve lower bound, this would prove the unrestricted asymptotic leading coefficient 1; general non-GP stocks follow by arbitrarily small strict-trace-preserving perturbations.

For comparison, without the parity and joint-link drawing improvement, the previous separate planarity charges give s≤2A+18|H| and choosing local triangle degree D=756 gives s≤9052 L(V) (or 9072 using the coarser greedy 3D bound). The new joint charge is the best proved in this package.

## Exact replay and actual scope

Use the same 38 actual coordinate stocks and independently reconstructed full strict ball traces, physical lift facets and all strong cores as the preceding conditional-leading-one package. The new script forms T_core directly from its two old facets per core, checks |T_core|≤7s and the local triangle-degree sum, enumerates every wedge at its specific corner, verifies every irregular-used-facet parity contribution, reconstructs every good-core path in the correct actual link, checks its crossed edge ab has low-neighbor endpoints, checks the owner pair absent from the original graph and not duplicated by an induced wedge edge, and verifies the UNIFIED planar edge bound at each blocker. All computations exact BigInt geometry and integer combinatorial counts. Local degree mode checks thresholds D=3,4,5,6,7,8,9,10,12,14,16,20,24,32,64,252, with the direct s≤1502 times actual greedy witness at D=252.

Across 38 stocks, 219 strong cores use 438 distinct old facets and 1,326 distinct core triangles. Local-marking tests give 3,504 core-threshold checks, all irregular in these specific finite controls; 17,482 low triangles, 1,729 multi-high triangles, 3,143 wedge occurrences, 4,988 greedy selected occurrences (all sums over test cases). Thus the core-degree transfer itself is fully tested but the regular-core branch is vacuous at these local thresholds on this bank.

To exercise the crucial regular-core branch and simultaneous wedge drawing nonvacuously, additional tests on the SAME literal physical stocks use (i) full original edge degree threshold6, giving one actual regular core in mixed-sign lex-16-2-scale13, and (ii) a deliberately selected arbitrary high/low coloring wherever at least one strong core exists, making the first core's two tetrahedra regular and marking all edges outside those two as high. Mode(ii) is a structural check of the arbitrary-color theorem (4), not a new physical degree assertion. It yields 30 good regular cores and 3,014 wedge occurrences; e.g. weighted-chain-24 one good core assigned to blocker 4 with two owners, 22 high neighbors and 156 total wedge occurrences on the stock. The independent exact verifier checks (2), the combined drawing/count (3), and (4) in all modes. Of course finite controls do not prove the external packing theorem.

Manifest and input sources are identical to the preceding package; exact replay/results are provided here. External source's model/quantifier/provenance static audit is also in that package. No independent kernel rebuild was performed, so retain conditional status of (P) and the sharp global leading coefficient.
