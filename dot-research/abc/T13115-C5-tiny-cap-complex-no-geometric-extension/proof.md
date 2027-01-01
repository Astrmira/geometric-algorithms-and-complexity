# Eight tiny integer sites: four strictly ordinary three-point traces whose embedded triangles cannot extend to ANY same-vertex geometric triangulation

## Theorem

There exists a stock of eight distinct affine-general-position ordinary sites in R³, all three coordinates in [-4,4], and four actual strict exact-three-point ball traces, such that their norm-lift triangles in R⁴ form a properly embedded 2-complex yet cannot all be faces of ANY geometric triangulation of the convex hull of the same eight lifted vertices. No regularity assumption on the triangulation is made. Even just four disjoint required diagonal edges (one from each of the four cap triangles) admit no extension without additional vertices.

The lifted hull is a combinatorial 4-crosspolytope; every proper subset of these four triangle requests DOES have a regular extension by the previously established independent matching peeling theorem. Thus this is a sharp four-request minimal obstruction within the actual example. The obstruction is open under sufficiently small perturbations of the eight original points, since all ball powers and the finite exact affine orientation signs used below are strict. This refutes the previously proposed general conjecture that the complete actual cap-triangle complex always extends to a nonregular triangulation. It does not rule out adding Steiner vertices, and does not close free H(16,3).

## 1. Tiny actual integer coordinates and four ordinary balls

Label original points:
0=(2,-3,-3)
1=(-3,3,-4)
2=(-2,-2,3)
3=(3,4,3)
4=(-1,0,0)
5=(2,0,2)
6=(2,0,-1)
7=(-1,-1,-1).

Let V_i=(p_i,|p_i|²,1) be augmented parabolic lift, and H_8=(0,0,0,1,0) the ordinary pole. All 126 determinants of five among the nine augmented vectors are nonzero integers (minimum absolute value1), verified by independent exact SymPy and Bareiss computations. This implies lifted and original affine GP (in particular any original coplanar four would give zero determinant with the pole). The four required actual balls, with strict signed powers R²−|p_i−center|² in label order:

 T=046, center=(13/4,3,−13/4), R²=303/8;
 powers=(1/4,−7/4,−215/4,−9/4,1/4,−1/4,89/4,−5/4).

 T=135, center=(3,20,6), R²=875/2;
 powers=(−347/2,25/2,−161/2,345/2,−29/2,41/2,−25/2,−137/2).

 T=026, center=(8,−20,0), R²=877/2;
 powers=(209/2,−455/2,11/2,−343/2,−85/2,−3/2,3/2,−9/2).

 T=347, center=(−5/2,15/4,7/4), R²=265/8;
 powers=(−221/4,−3/4,−7/4,5/4,55/4,−5/4,−35/4,3/4).

Thus these are actual bounded ordinary balls with exactly the three specified inside labels and strict exclusion of every other label. Their triangular faces require respectively the pair edges (0,4),(1,5),(2,6),(3,7), a disjoint perfect matching of the eight vertices. Because the original lift stock is convex GP and strict cap separation is geometric, the four triangles (and all other strict exact cap triangles) meet only in common faces, as in the prior proper-intersection theorem. The pairs themselves are geometrically disjoint.

## 2. Five exact Radon dependences forbid six competing simplices

A signed row of coefficients w on six distinct augmented vectors gives affine dependence if Σ w_i V_i=0. If its negative side is a required pair e and positive side four other labels Q, both normalized convex combinations coincide, so segment conv(e) intersects conv(Q) although disjoint labels. Any same-vertex geometric triangulation containing e therefore CANNOT contain any simplex with Q among its vertices (otherwise the two disjoint faces intersect improperly). This is a geometric obstruction to even nonregular triangulation, independent of height lifting.

Use these five primitive integer rows, with labels and weights listed in their increasing order:
 A: labels(0,1,2,3,4,7), weights(899,183,147,−546,3943,−4626), negative e=37, positive Q=0124.
 B: labels(0,1,2,5,6,7), weights(330,87,−876,1475,−2039,1023), negative e=26, positive Q=0157.
 C: labels(0,1,2,4,6,7), weights(−445,57,189,−1475,546,1128), negative e=04, positive Q=1267.
 D: labels(0,1,3,4,5,7), weights(29,−51,63,94,−147,12), negative e=15, positive Q=0347.
 E: labels(0,1,3,5,6,7), weights(36,−321,438,−881,47,681), negative e=15, positive Q=0367.

Direct integer arithmetic verifies each row annihilates all five columns of augmented lifts V_i; weights have the stated signs. In a proposed triangulation containing all four required matching edges, these consequently forbid six 4-simplices:
 01247 (contains Q of A);
 01257 (Q of B);
 01267 (Q of C);
 01347 (Q of D);
 01357 (same Q of B);
 01367 (Q of E).
No numerical LP or triangulation enumeration is required for this local contradiction.

## 3. Forced boundary simplex, unmatched interior ridge: no triangulation whatsoever

Use determinant det(V_i:i∈(J,j)) with J an ordered four-element facet candidate and last row V_j; all nonzero by GP. For J=F=(0,1,2,7), its four outside labels and determinants are
 j=3: 7886, j=4:1092, j=5:4078, j=6:2950.
Every value positive: F is a true strict supporting tetrahedral hull facet. Any geometric triangulation on these eight vertices must include at least one maximal 4-simplex containing F (exactly one on its interior side); the four possibilities are add3,4,5,6. Three alternatives 01247,01257,01267 are forbidden by rows A,B,C. Hence the triangulation necessarily contains U=01237.

Now R=(0,1,3,7) is a tetrahedral face of U. Determinants with outside labels:
 j=2:−7886, j=4:294, j=5:188, j=6:3524.
R is not a hull boundary facet: actual vertices lie strictly on both sides. Its relative interior lies in the interior of the convex hull (any supporting plane through a relative interior point of R would support all four labels, impossible by the two-sided signs). Thus in any triangulation R must have a neighboring maximal simplex on the opposite side from U, which has extra label2 and negative sign. The only possible opposite extra labels are4,5,6. The neighboring candidates 01347,01357,01367 are forbidden by D,B,E respectively. Contradiction. This argument proves no ANY geometric triangulation (not just regular, not just the triangulations considered by a solver) can contain the matching edges, hence none can contain the four actual strict ball-trace triangles.

Notice how little is needed: four ordinary balls, five rational/integer Radon dependences, and two determinant-side tables. The obstruction is independent of every other trace.

## 4. Full trace census, crosspolytope and independent exhaustive checks

The convex hull of the eight finite lifts has exactly the 16 facets obtained by picking one member of each opposite pair (04,15,26,37), verified by integer support determinants of all four-label sets. Thus actual hull is combinatorial 4-crosspolytope. Its volume×24=19338, opposite difference determinant −19338 in that pair order. By the earlier volume and matching-peeling theorem, any proper subset of the four opposite pairs admits a regular triangulation. A strict ordinary trace triangle containing a missing opposite pair has only that one non-hull edge; all its other edges are original hull edges. By the earlier exact cap-edge extension equivalence, any proper subset of the four above actual triangles admits a regular triangulation (the same proof of edge sufficiency works for any subset of actual cap triangles). Four requests are therefore minimal for THIS obstruction, not merely four arbitrary edge labels.

The complete exact ordinary trace family consists of35 triples. It is independently recomputed two ways:
 - enumerate every separating chamber extreme ray through four of the nine augmented vectors including the pole, assign anchor signs, rationally perturb, reconstruct and distance-check actual ball witnesses for all35;
 - use Gordan's strict alternative directly for the signed augmented vectors: an exact strict cap T exists iff there is NO sign-conformal positive dependence with one side contained in T and other side contained in its complement including pole. Every circuit has six labels (all five GP), extract by exact signed cofactors. Enumerate all84 six-label circuits on the nine augmented vectors and test all56 triples. This gives identical35. The second checker independently verifies the four simple ball distance-power lists, all five Radon row relations, determinant-side table and blocked six candidates.

For independent full geometric triangulation enumeration, use finite (no pole) 28 Radon circuits and all 56 potential 4-simplices. Exactly21 compatible with the four required edges, equivalently with all35 actual trace triangles, since no full three-label cap can be one side of a 3/3 Radon crossing. There are15 distinct forbidden four-label sides. The exact clique/volume search over all compatible simplex sets has6348 recursion nodes, zero complete triangulations extending the cap complex. This is independent confirmation of the much simpler hand-verifiable forced-ridge contradiction above; not needed as the proof. All35 exact rational ball witnesses are recorded; the simple four are enough for the theorem. No claim about other point counts, allowing additional Steiner vertices, or arbitrary geometric embedding of triangles.

## 5. Independent physical replicate with larger coordinates

A second physically independent realization from a much smaller perturbation of the eight spherical crosspolytope sites has integer coordinates of size about10^6. The same general obstruction occurs with other diagonal repair labels (047,156,246,357) and a forced different boundary/inner ridge. Exact augmented GP, all35 ordinary traces, 21 eligible simplex candidates, zero complete extensions, and direct forced-ridge contradictions independently replay. Its raw 52KB certificate is split into fixed fragments in this manifest. We use the tiny integer stock as the principal human-readable theorem, not the numerical discovery of the larger one.

## 6. Meaning

This example defeats a natural proposed reduction of ordinary 3-point ball-trace hypergraphs to triangulation face complexes even if one fully abandons regularity. The actual cap triangles are correctly embedded, and all four required diagonals are pairwise nonintersecting—local geometric compatibility is not sufficient for extendability. The missing adjacency at one inner tetrahedron explains the global obstruction. The narrower matching/circuit coherence result and diagonal-topology theorem remain valid for triangulations that do exist. Future H16 theory must account for cap complexes not even extendable to a triangulation of their own labelled convex lift. It does not follow that a cap complex has no larger triangulation with new vertices, and no universal H(16,3) result is asserted.
