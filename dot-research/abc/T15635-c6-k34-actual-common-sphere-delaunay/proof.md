# C6: explicit twelve-point common-sphere ordinary Delaunay realization of K(3,4), closing the complete-rectangle threshold

## Theorem and exact threshold

There is a genuine rational inscribed neighborly four-polytope on twelve vertices, with a single safe projection pole on the same sphere, making every one of the 18 rectangle quadruples of the complete bipartite host K3,4 a strict exposed tetrahedral facet and a genuine strict nondegenerate ordinary Delaunay tetrahedron after stereographic projection to rational points in R³. All 54 actual facets, all 792 affine five-point signs, and all 18 selected tetrahedron supports/determinants are certified from literal exact coordinates.

Combined with the preceding unrestricted convex impossibility of K3,s for s≥5 and the general density impossibility when both sides are ≥4, this gives the exact threshold for complete bipartite hosts with at least two rows and columns:
- K2,s (and transpose) is ordinarily Delaunay realizable for every finite s≥2, by adjacency of column atoms on the three-dimensional polynomial moment curve.
- K3,3 and K3,4 (and transposes) are ordinarily Delaunay realizable (prior K3,3 packet and this packet).
- Every other complete K_(r,s) with r,s≥3 is impossible already as true convex four-polytope facets.

The trivial four-label K2,2 is a single tetrahedral ordinary Delaunay set; a full-dimensional 4-polytope itself needs at least five labels. This exact threshold is a complete original finite/unbounded class theorem for the selected complete rectangle hypergraphs, distinct from the general arbitrary-host or C6 asymptotic independence question.

## Discovery and exact bank

The preceding saturated K3,4 abstract sign census reduced the potential configurations to 104 uniform rank-five sign tables across six active-base frames. Restricting the surviving tables to any eleven labels by deleting one of the three nondistinguished-column labels gives 54 labeled facet lists in 27 isomorphism classes. A bounded discovery scan of the public rational inscribed neighborly N11 catalog in the final 936 entries found an exact facet-isomorphic coordinate bank at ID13586. Its required remaining point belonged to one of the chirotope extensions from frame19N, at the seventh zero-based solution record (index6) in that frame. A linear separation feasibility search for the last vertex gave strict interior points of its arrangement cell on both sides of the unit sphere; the segment intersects the sphere inside the same strict cell, and rational stereographic approximation retained all determinant signs. The resulting literal rational S³ point was then independently checked by all 792 exact integer affine determinants, without using the floating numerical search as evidence. Only this actual bank is needed for the theorem.

Original primary coordinate source of the eleven old vertices:
https://github.com/mo271/polytope-data/blob/main/inscribe/neighborly/neighborly11_4inscribed.txt
Git blob e908cc96dcf1d3a8fa24459959fbbff3522c3a59, data ID13586, project by Moritz Firsching. The Apache License 2.0 is included unchanged. The twelfth point is a new rational S³ site at label7 in row-major graph labeling. bank.json lists all twelve exact homogeneous integer sphere rows, the new common pole, the complete target five-point sign table and the complete 54 target facets. Coordinates are directly interpreted as (X1,X2,X3,X4)/D for each row (D,X1,X2,X3,X4) with D>0.

The common safe projection pole is the rational unit vector represented homogeneously by
 (12879345076, −1780000000, −4385200000, −9632000000, 7120654924).
To discover it, intersect the positive closed affine halfspaces of all 18 selected facets with the box [−2,2]^4. An exact feasible vertex of that bounded polyhedron was found by solving four active support hyperplanes; its squared norm is >1. The barycenter of the twelve sites is strictly in all selected halfspaces and lies in the unit ball's interior. Along a segment from it to that feasible outer point, the unique sphere crossing is strict in every selected support form. A rational approximation on S³ before reaching the support boundaries gave the displayed pole, whose unit norm and all 18 strict outside-cap signs are verified exactly. Neither a numeric search nor the halfspace enumeration is needed as a premise for the exact pole claim: the literal pole and signs suffice.

## Exact independent reproduction

Run node check.js alongside bank.json. The script uses only integer BigInt homogeneous coordinates, the fraction-free Bareiss determinant, and rational orthogonal rotation followed by stereographic projection. It verifies:
- Twelve exact unit sphere norms, all distinct site labels, and the exact pole unit norm.
- All 792 five-point affine determinants nonzero, with every sorted sign exactly equal to the stipulated surviving chirotope (no global reversal in this concrete bank).
- For all 495 possible four-label sets, all eight outsider determinant signs (3,960 exact tests), with precisely 54 actual supporting facets, and exactly the 54 target facet label sets.
- All 18 full row-pair × column-pair rectangle quadruples among those true facets.
- The common pole strictly on the same side of each of the 18 selected supporting hyperplanes as all its stock outsiders. In the S³ surface this is precisely the condition of being outside all selected outward caps, not just an absence of coplanarity with those facets.
- Rotate the pole to e4 by the explicit rational orthogonal matrix [I−xx^T/(1+z),−x;x^T,z] for its affine coordinates (x,z). Its homogeneous implementation uses integer denominator W(W+Z) for pole row (W,X,Z). Every projected point has strictly positive stereographic denominator, producing a literal rational ordinary spatial stock; control.json lists all twelve homogeneous rows.
- Every projected spatial determinant for each of 495 four-point sets is nonzero. All 792 projected paraboloid-lifted five-point determinants nonzero.
- For each selected tetra T the spatial determinant is nonzero and every outsider's actual lifted determinant times that spatial determinant is strictly positive, giving 144 exact strict ordinary Euclidean sphere-power signs. The identity follows by eliminating the affine interpolant of squared norm on the four spatial contacts; the remaining last coordinate is precisely the signed power of its unique positive-radius Euclidean circumsphere.

In addition, the genuine geometric face lattice confirms the nontrivial predicted saturation structure: the three-row triangle is an actual face for columns 0,1,2 and absent in column 3; in each row the induced 2-complex is exactly the three triangles on column triples 013,023,123, i.e. the specified outer distinguished triangle disk with fourth-column center. All 36 unmarked tetrahedral facets have exactly two marked triangular ridges, and their unmarked induced dual graph has four nine-cycles.

This is a full exact actual common-sphere/ordinary Delaunay proof, not a conjecture, a PL configuration, a combinatorial oriented matroid, or a numerical near-solution. The earlier abstract-sign census and linear feasibility discoveries are only provenance. No catalog completeness assumption is needed for this positive result; literal controls suffice. The open forest-link universality for arbitrary sparse hosts and the original polynomial independence suppression in dimension four are still distinct open problems; the exact complete-bipartite class is now closed.
