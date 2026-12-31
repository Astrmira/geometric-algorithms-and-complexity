# A4: a fixed physical 13-site stock where convexifying only hidden heights provably destroys the pair budget

## Theorem (restricted but exact)
There exists a genuine 13-label configuration of points (x_i,y_i,z_i) in R³ with distinct projections, no three collinear projections, no four coplanar points, and unit weights, whose maximum downward containing-pair depth is exactly 4. Its only non-lower-exposed labels are 2 and 9 (zero-based).

Keep **all horizontal projections fixed and the eleven originally exposed heights fixed**, and allow the heights of labels 2 and 9 to change arbitrarily. Then **every configuration in which all thirteen labels are strictly lower exposed has maximum containing-pair depth at least 5**. A physical all-exposed stock with depth exactly 5 under these restrictions exists. Hence the best possible all-exposed depth with these fixed data is exactly 5. This rules out not only one particular lowering path but any adjustment of only the two originally hidden heights that attempts to keep the four-label cap budget and expose everyone. It does **not** restrict simultaneous changes of the other eleven heights or the horizontal projections, and does not improve the unrestricted global weighted delta_down constant.

There is additionally a simple local failure: lowering label 2 just under its supporting lower triangle, while preserving all other heights, already raises max depth to 5 and removes no original strict exposure. Lowering label 9 alone just under its lower triangle preserves depth 4. Either order of these two infinitesimal exposure steps yields depth 5. Thus even the full local lower-envelope convexification strategy fails regardless of order on this stock.

## 1. The original stock and independent cap oracle

The exact integer rows are in both replay sources. This is the same exploratory 13-site physical stock from the non-through-pair depth packet, now studied as an independent convexification obstruction. Shallowness counts among all 78 unordered pairs: 31 of depth two, 27 of depth three, 20 of depth four. Lower exposed labels: 0,1,3,4,5,6,7,8,10,11,12.

For a generic stock with no three projected sites collinear and no four spatial sites coplanar, all finite downward cap traces can be enumerated exactly by taking each plane through three actual labels, the set strictly below it, and any subset of its three tied labels. Such a trace is realized strictly because the three boundary residuals can be varied independently in the three affine plane parameters, retaining all other strict comparisons. Conversely any strict cap-trace sign cell in the 3D plane parameter space is the interior of a convex polyhedron. Its closure has no lineality since the three-dimensional normal vectors (x_i,y_i,1) span R³, so a full-dimensional nonempty cell has a vertex. Exactly three boundary planes meet at every vertex by genericity. Thus the above list exhausts all strict traces. All original closed caps can be strictified by increasing their intercept little enough to preserve every excluded label. For a triple i,j,k the sign of label l's height relative to the triple plane is the sign of the spatial orientation determinant det[(p_j−p_i),(p_k−p_i),(p_l−p_i)] divided by the projected oriented area det[p_j−p_i,p_k−p_i]. This gives an exact BigInt inventory, including singleton exposure and pair minima, without any floating tolerances or numerical optimization.

## 2. Exact local first-exposure obstruction

Two strict lower supporting triangles are (4,6,8) under label 2 and (1,4,5) under label 9. Their barycentric coordinates are strictly positive and the corresponding heights, in the original integer coordinate units, are
    h2 = 232154375455767870404783 / 3093767346795693,
    h9 = 652643543580425346454 / 24571566004941.
Each triangle plane is strictly below every unrelated actual label. The projection of each moved label lies in the strict interior of its triangle, so lowering its height just below that supporting plane exposes it strictly without changing the local lower triangulation elsewhere.

For exact certification of the phrase "just below", local-replay.js checks all 715 spatial quadruple determinants in each of three boundary configurations: only height 2 set equal to h2, only height 9 set equal to h9, or both set equal. The only zero determinants are exactly the intended four-label circuits (2,4,6,8) and/or (1,4,5,9). Every other determinant is affine in the changed heights. The replay computes its sensitivity bound and shows that independent displacements in (0,1] below each applicable threshold in raw coordinate units retain its nonzero sign. Each zero circuit contains exactly one moved label, so its sign after displacement is independent of any other displacement and does not vanish. We evaluate the representative displacement 1/2. Consequently these are the true entire small-displacement chambers, not merely one floating point example.

The independently enumerated exact profiles F_k (#pairs of depth at most k) are:
| changed heights | F2 | F3 | F4 | maximum depth | newly exposed |
|---|---:|---:|---:|---:|---|
| none | 31 | 58 | 78 | 4 | none |
| 2 only | 32 | 57 | 76 | 5 | 2 |
| 9 only | 31 | 58 | 78 | 4 | 9 |
| both | 32 | 57 | 76 | 5 | 2,9 |

In all four cases every old exposed label remains exposed. The particular depth-four pairs (6,9) and (11,12) become depth-five when 2 is moved, including when both are moved. The two supporting triangles do not contain the other moved label. Their strict supporting comparisons remain positive under the other small displacement by the same determinant checks, so either order of exposure reaches the same all-exposed chamber. This also gives a concrete F3 monotonicity failure, 58 to 57, with no old exposed labels lost.

## 3. Full two-height all-exposed domain, not just local moves
For any heights and fixed generic projections, an interior projected label i is strictly lower exposed iff its height is strictly smaller than every barycentric height interpolation at its projection from a triangle of three other labels whose projected interior contains it. Indeed the lower convex envelope of the other labels at that projection is the minimum of those triangle interpolations: solve the linear optimization over barycentric coefficients, whose extremal feasible points have at most three nonzero terms, necessarily exactly three by the generic projections. Strict inequality below this envelope gives strict affine separation from all other sites by a genuine nonvertical downward plane, and the converse follows by taking convex combinations of any supporting scores. Projected hull labels are automatically exposed; there are no such triangles for them. This establishes all-exposed as an open convex polygon in the two free height coordinates, with **416 explicit strict affine inequalities** generated solely from the actual projected containing triangles and fixed other heights.

Multiply each inequality by the absolute nonzero projected area, giving integer coefficients in two variables. Single-variable constraints bound both coordinates above and bounded below (exact attaining constraints and rational bounds in summary.json); start with the exact corresponding rectangle, then clip by all inequalities. The closed intersection is the closure of the strictly feasible polygon: the replay supplies interior points and verifies strict satisfaction at every cell representative, and a nonempty strict feasible set allows interpolation of any boundary point toward an interior point. The resulting exact domain has 4 vertices. Thus no artificial truncation of vertical ranges is used.

Every lifted quadruple determinant is affine in the two variable heights. A determinant of four fixed labels is nonzero by the original generic stock. A determinant involving at least one moved label is a nonconstant affine polynomial because every projected triple is noncollinear. Within each open cell cut by these determinant-zero lines, all quadruple signs are fixed, hence all cap trace inventories and pair depths are fixed by Section 1. Only **45** such lines cross the open domain. Exact rational clipping of the convex polygon by each line splits cells with vertices on both strict sides, retains the unchanged cell otherwise, and yields **367 full-dimensional cells** in total (366 splits). For every cell, its rational vertex centroid is strictly within its interior: a full-dimensional convex polygon has vertices on both strict sides of any line cutting it, and all its vertices cannot lie on any supporting line. Verify that centroid against every strict exposure inequality and every orientation determinant.

This checks all generic strictly all-exposed stocks with the allowed two free heights. A nongeneric all-exposed counterexample with depth four would imply a generic one: pick a witnessing cap for each pair, strictify their finite traces, then perturb only the two moved heights sufficiently slightly to preserve all those finitely many cap signs and the open strict exposure inequalities. Avoid the finitely many nonconstant determinant-zero lines. Thus exhaustive open-cell checking suffices even at parameter boundaries between arrangement cells. Boundary points of the all-exposed polygon itself are not strictly exposed and are correctly excluded.

## 4. Exact exhaustive results
For each centroid compute the signs of all 715 spatial quadruple determinants by integer arithmetic on rational heights, then derive all 286 triple planes' 10 other-label signs using sorted-index permutation parity and their projected-area signs. Enumerate every subset of the three tied labels with total cap count at most four. The exact numbers of each cell's pair count F4 are:
| F4 | number of full-dimensional cells |
|---:|---:|
| 74 | 40 |
| 75 | 142 |
| 76 | 140 |
| 77 | 45 |
| 78 | 0 |

Overall 262,405 exact spatial determinant signs, 1,049,620 triple-plane score-sign reads, 371,037 actual shallow cap masks, 152,672 strict all-exposure inequality checks. Every representative indeed makes all 13 labels exposed, confirmed independently in the rebuilt cap oracle. The exact best F4=77; the local both-moved stock already supplies max depth exactly five. Since any generic all-exposed adjustment misses at least one pair from the 4-label cap inventory and any nongeneric all-exposed adjustment preserving all pairs would survive to a generic one, the theorem follows.

The full replay emits the exact domain, all 45 line coefficients, all 367 rational representatives together with their actual missing pairs, and histogram. summary.json equals the result excluding cellData, and cells-1/2/3/4.json concatenate to the cellData array in order. These are reproducible real geometry controls, not an approximate search. The local replay is separate, and its data verifies the original stock and both first-exposure steps.

## Limits
The example establishes a real failure of fixed-other-site convexification, not that no all-exposed stock on these same horizontal projections exists after changing all heights, and not that hidden sites are necessary at the unrestricted optimum. The earlier all-exposed Delaunay edge bound remains correct within its model. The obstruction motivates a proof that deals genuinely with hidden labels rather than asserting they can always be lowered away.
