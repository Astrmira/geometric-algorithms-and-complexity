# C6: four residual axis-axis conflicts share one coplanar orientation mechanism

The latest actual 61-full HJ(4,3) bank has only four shared-label conflicts, all other 1826 pair conditions strict. We isolate a common local geometry in its underlying proper straight stock. This is a diagnosis and an asymptotic sector restriction, not a proof that the four conflicts cannot be repaired.

## Exact four triples and existing separator signs

Every conflicted pair consists of two straddling singleton-axis lines, and its shared word also lies strictly internally on the synchronized doubleton line with the union of the two wildcard masks. The three directions are coplanar at that old straight point.

The exact triples (shared word; first axis, second axis, synchronized line) are:
- 20; 4,20,32 (masks 1,2,3);
- 40; 8,24,32 (masks 1,2,3);
- 25; 9,42,54 (masks 1,4,5);
- 37; 25,45,58 (masks 2,4,6).

Orient the old two axis directions from the old line endpoint orders, and let n be their cross product. For each of the two actual strict axis-doubleton separators in the new full tetrahedron bank, orient its normal to be positive on the axis's exclusive vertices and negative on the synchronized line. Both normals have **strict negative dot product with n**, at each of all four triples. Thus the two existing oriented separator sectors place the axes on the same orientation side of the synchronized line relative to the old common plane. The exact checker extracts normals from the full-61 positive certificate oracle, verifies common old-label straddling and coplanarity, and evaluates these dot products with integer arithmetic. This conclusion is about the current actual separator orientations and the underlying proper straight stock; it is not a claim that all actual normals are identical to n.

## Coplanar three-line sector lemma

In a convergent full-tetrahedron thickening sequence centered at a fixed common label, choose for each straddling line a chord crossing its original longitudinal coordinate as in the preceding weak-sign proofs. Its nonzero transverse residual after subtracting the common vertex is normalized to a unit q_i. For any pair of straddling lines, take a normalized strict separating normal oriented positive on one and negative on the other. Every subsequential limit of that normal is perpendicular to both old directions; since distinct coplanar directions span their common plane, this limit is an orientation of the common plane normal n.

If the two axis–doubleton separator sector signs are both negative relative to n (or both positive), the corresponding limiting chord projections for both axes are nonpositive (respectively nonnegative) under n, and the synchronized line's projection is nonnegative (respectively nonpositive). In order for the axis-axis pair to be separated as well, its limiting chord projections must have opposite signs when both are nonzero. Therefore **at least one axis's normalized transverse residual has zero common-plane normal projection**. If both axis projections are nonzero, their strict separation necessitates opposite signs and hence at least one of the previous axis–doubleton oriented separator sectors must flip. Conversely if one flips and both axes have opposite nonzero common-normal projections, the synchronized line must have zero common-plane normal projection, because its two pair sign constraints point opposite ways. This transfers the necessary first-order degeneracy from an axis to the synchronized line.

The conclusion is a weak limiting necessity for arbitrary perturbation orders along the stated sectors. It does not imply that an actual sector-preserving multi-order repair is impossible: an axis can have zero limiting normal projection and be resolved at higher order. It also does not imply a sector flip guarantees global feasibility. Rather it explains why trying to obtain a strict leading-axis separation while retaining both old sector signs can be structurally mismatched. The old 60-without-body saddle construction used precisely the second alternative (opposite axis curvatures, synchronized curvature in the old plane) with higher-order correction.

For the final four residual triples, the exact sector signs are all the first alternative. Their candidate axis-doubleton sector flips involve no body line and none of the 78 internal 13-star pairs. Hence a local two-pair reoptimization can deliberately change one such sign while retaining all other currently valid body, full-star and disjoint pair constraints, then require all pair conditions in the new bank anew. This is a targeted research strategy, not a new positive result.

Run node check.mjs; result.json gives the four exact cases and dot numerators. The source recomputes all full-stock pair strict certificates before extracting the cases (1842 assertions). No unverified geometric sign estimate is used.
