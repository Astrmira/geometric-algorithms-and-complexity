# Actual proper HJ(4,3) tetrahedron family of 60 (new best)

## Exact result

A 64-point rational stock in R³ realizes 60 of the 61 named HJ(4,3) tetrahedra as a genuine proper family. All 60 tetrahedra have nonzero volume, and all 1,770 unordered pairs are certified by exact separating planes (1,408 disjoint-label pairs and 362 one-shared-label pairs). The retained line IDs are every zero-based ID from 0 to 60 except 9.

The SAME stock evaluated on all 61 named tetrahedra has 61 nonzero volumes, 1,829 of 1,830 strictly certified pairs, including all 1,458 disjoint-label pairs and 371 one-shared-label pairs. Its unique actual conflict is line pair (9,25), shared label 41. Four exact positive-dependence circuits of difference rays certify that this pair intersects beyond the shared point. Thus it is an actual proper 60-subfamily, not a proper full 61 embedding. This improves our previous best 59 and preserves every one of the preceding 1,828 positive pair constraints, repairing precisely (4,32; shared label 20). No general all-n closure is claimed.

## Discovery method

Start from the prior short rational 59 stock. Rescale its first coordinate by 1/1,000,000 and fix the first two coordinates (XY). Let the 64 third coordinates be independent optimization variables. For any pair of projected tetrahedra, compare vertical fiber heights using the finitely many triangle-pair intersection vertices (see prior weak additive-order checker for exact geometry equivalence). For any proper pair, its strict fiber order over the overlap is fixed by its old geometry. Impose these signs as linear inequalities, and impose original nonzero signed volume directions as linear inequalities in heights. Try the two possible orders of residual pair (4,32), leaving (9,25) unconstrained. A floating-point preliminary LP found a positive margin about 2.911e−7 for one orientation. This is candidate discovery only: numerical clipping and rounding used here are not themselves proof. Round its heights to denominator 10^12, keep exact original projected X,Y fractions, and independently audit actual 3D convex hulls. All 1,828 old positives and (4,32) pass. Then round all coordinates to the common denominator 10^7, and independently re-audit. The shorter rational stock again has exactly the same single residual pair. Rounding to 10^8 also succeeds; coarser denominator 10^6 or 10^5 fails more pairs. All claims above rely exclusively on exact final audit.

## Exact certificate logic

Write each homogeneous point as integer vector (x,y,z,w), w>0, and form a primitive signed direction from P to Q by reducing Q_xyz P_w−P_xyz Q_w by its positive gcd. For two disjoint tetrahedra A,B, a normal n whose dot product with every direction from a B vertex to an A vertex is strictly positive proves their convex hulls strictly separated: every A vertex projection exceeds every B vertex projection. For tetrahedra sharing one vertex p, require n dot (A_other−p)>0 and n dot (p−B_other)>0 for all other vertices, then the plane through p strictly separates both sets except that shared vertex. The certificates are explicit integer normals with strictly positive exact margins. Nonzero determinants of three primitive edge directions certify nonzero actual tetra volumes. All 64 labels have distinct rational coordinates. The checker regenerates all 61 HJ lines from their variable masks and contexts, verifies every supplied normal and its exact margin, and independently recomputes the normal via the sum of all feasible oriented cross-product rays of the dual cone. Recomputed records match. For the unique residual pair, the four recorded positive circuits involve signed rays from both tangent cones, with strictly positive weights whose exact sum of signed directions is zero in R³. Each tangent cone is pointed because its tetra is full-dimensional; their common nonzero vector obtained by summing the two sides can be scaled by a sufficiently small positive real to lie in both tetrahedra beyond p. These are explicit genuine negative controls, not just failure to find a normal.

## Files and replay

- bank.json: SHORT rational homogeneous point coordinates, all 61 named lines, exact determinants and count, four residual positive circuits, selected60 indices, and certificate manifest.
- selected60.json: separate actual 60-line proper subfamily, full points and all 60 line labels/determinants. Its certificates are the 1,770 records in cert files with neither index 9.
- discovery-bank.json: longer exact-height stock, LP floating candidate heights for provenance, and rounding-bank controls.
- cert-00.json through cert-09.json: all 1,829 positive full-bank pair normals with margins, ray counts, shared label.
- check.js: standalone native Node exact replay. Run node check.js [directory containing files].
- control.json: expected replay summary (11,625 exact assertions, including explicit selected60/full61 distinction).

Only the single named line 9 is deleted for the selected60 result; line 25 alternatively could be deleted because their pair is the only conflict.
