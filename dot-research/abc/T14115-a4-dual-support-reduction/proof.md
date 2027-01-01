# A4 — induced endpoint support reduction for genuine shaving dual obstructions

## 1. Statement and scope

For a strictly convex generic m-gon V (m≥5), its exact continuous shaving conjecture is equivalent to formal angle-deficit feasibility on the full chord arrangement, or to exterior angles on the inner K₂ core. In K₂ each eligible full-dimensional cell C has k_C corners, of which b_C lie on the K₂ boundary where exterior angles are forced π/2. At an inner crossing e, one color gets exterior angle x_e and the other opposite color gets 1−x_e (units π). If λ_C≥0 are arbitrary cell weights, the necessary and sufficient dual inequality for feasibility is

 Σ_{inner crossings e}|λ_{e,b1}+λ_{e,b2}−λ_{e,w1}−λ_{e,w2}|
                   ≥ Σ_C (4−k_C)λ_C,                                (D)

as proved in the overlay/path/curvature packet. All coefficients refer to actual physical cells. A strict violation is a true full-quota Farkas certificate. No such violation has yet been found for unrestricted continuous shaving; the previous local restricted-angle obstructions do not violate (D).

For any support set S of K₂ full cells define W(S)⊂V as follows:
* retain the two original endpoints of every original chord supporting a facet (side) of a cell in S;
* whenever such a side lies on an original singleton ear chord E_i=v_{i−1}v_{i+1}, also retain its isolated apex v_i;
* if fewer than five vertices result, add arbitrary original vertices until obtaining five.

**Reduction theorem.** If W(S) has a continuous shaving measure, then the original V's angle constraints on all cells of S are simultaneously feasible. Thus no original certificate of strict violation of (D) can be supported inside S. Equivalently every such true obstruction induces a smaller actual strictly convex generic polygon W(S) that itself lacks shaving.

This proves a structural lower bound on obstruction complexity. Earlier the continuous result holds for every m≤8 (integer even tie-free), so any actual strict violation must use a W(S) of size at least9. Further, in a *minimal-size* strictly convex generic infeasible polygon (if such exists), every true Farkas certificate support must retain **all m original vertices**, whence

                        m ≤ Σ_{C∈S}(2 k_C+b_C) ≤ 3Σ_C k_C.         (1)

If all cells in the support have k_C≤K for some fixed K, this gives |S|≥m/(3K). More generally total local facet/incidence complexity must grow at least linearly with m in a minimal counterexample. No assertion of an unrestricted cardinality lower bound without a face-size bound, or for nonminimal polygons that can inherit a smaller obstruction, is made.

## 2. Full-arrangement geometry under endpoint deletion

Let C be any eligible original K₂ cell of S. Its closed polygon is bounded by its k_C complete side constraints, each along an actual original chord. (It has no side on an original hull edge: K₂ lies strictly inside the original hull. Core boundary sides are ordinary original ear chords, which have been retained.) All these facet lines and their actual chord segments occur in the full chord arrangement of W(S), by the endpoint retention rule.

Every corner of C is the intersection of the relative interiors of two such retained chord segments with distinct endpoints, since the original stock is strict convex and simple-crossing. Thus its four segment endpoints lie in W. The corner lies **strictly inside conv W**: if the corner lay on a supporting line of conv W, both original endpoints of each of the two segments would have to lie on that supporting line, since a strict convex combination of points in a convex body reaches a supporting line only when both points maximize its linear functional. This would imply collinearity of four distinct original vertices, impossible. Consequently all corners of C and its full closure are in int conv W (convexity of the interior).

The full arrangement of W uses only a subset of the old chord lines, so no open interior of C is cut by a new line. Conversely all of the original full cell's facet lines are retained. These inequalities, taken on the known cell sides, already intersect to define the closed convex polygon C. Hence the W full cell containing a point of int C must be contained in C and must contain its whole interior, so is exactly the same full cell with the same geometric corners. This holds even for several selected cells sharing corners/sides. It is a full-arrangement statement, not an assertion that C remains an inner-ear-kernel cell of W. It may indeed become a zero-mass ear cell in the reduced geometry, which is harmless.

Original strict convexity and genericity are inherited by W, so no complications from collinearities or new triple chord concurrence arise. The only operation is deletion of vertices/chords.

## 3. Transfer of one global angle assignment

Suppose W has continuous shaving. Apply the full-arrangement angle theorem in W: at each interior simple crossing its two opposite sector angles agree and adjacent angles sum to1 (units π), and all full cell masses are nonnegative, including the forced-zero singleton ear cells.

Each corner of every selected C is an interior crossing in W of the same two retained chords, by section 2. Transfer the corresponding four sector angles from **one shared global W angle assignment** to that crossing of V. If multiple selected cells meet there, they all use the same angle variable and its appropriate sector; no inconsistent local selections are made.

A remaining requirement is compatibility at a crossing on the original K₂ boundary where the V angle is already prescribed to be 1/2. Any selected full cell C touching such a crossing has an incident original ear chord as one of its facets: at a simple entry crossing there are two inside core cells each touching an ear-line segment; at a K₂ corner its one inside cell touches the adjacent ear-line segments. By the retention rule the original ear chord E_i's two neighboring endpoints and its isolated vertex v_i all remain in W. The two endpoint neighbors remain the immediate neighbors of v_i in the reduced cyclic order (there were no intermediate original vertices to begin with). Hence this line is still a genuine singleton ear chord in W. The forced orthogonality theorem for singleton ears sets every crossing on it to angle1/2. Thus the transferred W angle agrees exactly with the prescribed V boundary angle. If other retained chords become ears of W, their forced angle is also a valid allowed angle in V (possibly at a free inner crossing); this causes no conflict.

At every remaining free crossing of V not incident to S, assign any allowed sector angle pair (for example 1/2,1/2). Keep all original V boundary prescribed values fixed. Since each selected C has exactly its W full arrangement geometry and each corner angle is identical, its assigned mass 2(k_C−2−sum corner angles) equals its *full W cell mass*, nonnegative by W feasibility. This includes cells that have become W ear cells: their mass is then zero, still the required selected-cell inequality. No claim is made for masses in unselected V cells.

Thus all quota constraints on S alone are feasible. If λ supported on S violated (D), its weighted selected-cell masses would be negative for every angle assignment (equivalence of (D) with the corresponding maximized weighted quota test), contradicted by this transferred assignment. This exact reduction is the conclusion.

## 4. Minimal-obstruction consequence

If the universal fractional ordinary conjecture fails at all, a minimal vertex count m≥5 of strictly convex infeasible stocks exists. Infeasibility here is failure of the general atomic/nonnegative measure version: the earlier theorem showed atomic-feasible stocks are closed relative to strict convexity, so atomic-infeasibility is an open condition and a generic strictly convex stock of the same size can be chosen by perturbation. (If only the stronger line-null version were to fail exclusively at degenerate triple concurrences, without failure of atomic feasibility, this step is not justified and no such minimal *atomic* counterexample is claimed.) At generic stocks atomic and line-null feasibility coincide by the smoothing lemma. All strict convex stocks through8 are continuous feasible, so such m≥9.

For this minimal generic infeasible stock, each strict dual obstruction has W(S)=V; otherwise its smaller generic reduced polygon is feasible by minimality, contradicting section 3. Each selected C contributes at most 2k_C original chord endpoints and at most b_C extra isolated ear vertices (each ear facet touches the core boundary and has boundary corners, so its number is at most b_C; one may charge each such side to a distinct starting corner around C). Padding to five is irrelevant here because any true obstruction already uses at least9 vertices. Taking the union bounds its size by the sum, which proves (1). The second inequality uses b_C≤k_C. This yields a linear lower bound on total face incidence complexity. It is independent of relative weights on support cells, but not a uniform lower bound on their number if cells have unbounded corner counts.

## 5. Exact physical support-transfer controls

verify.py uses the actual generic m13 stock of the earlier integer-gap/continuous-positive certificate; certificate.json is the same exact rational file retained verbatim. Construct the full physical chord arrangement and K₂ cells as in the paired-forest packet. For each single cell and each pair of neighboring eligible cells across a side, recover all its supporting chords from the exact endpoint-intersection incidences and retain W as in section 1. Check every original corner strictly inside the smaller hull by exact integer homogeneous orientation, every reduced chord lies wholly on one weak side of each selected cell and is not collinear with the entire cell, every facet endpoint retained, and every selected original ear facet's apex and two neighbors are still exactly the reduced consecutive triple. These establish the full-cell preservation and prescribed-angle transfer geometry directly. Overlaps always use the same W polygon.

There are 651 single-cell banks, 81,383 exact sign checks and 117 ear checks; 558 have retained vertex support size≤8, hence their supported quota systems are theorem-certified feasible even without using feasibility of the original m13 stock. There are 1248 adjacent-pair banks, 467,493 exact sign checks and 338 ear checks; 594 have support≤8. The detailed vertex support histograms are in replay.json. This verifier is not an empirical claim of universal W feasibility for support sizes≥9, nor does it produce a full-obstruction counterexample. All geometry and incidence tests are exact.
