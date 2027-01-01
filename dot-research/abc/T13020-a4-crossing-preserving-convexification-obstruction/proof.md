# Five-point obstruction to convexifying a lifted stock while preserving crossing orders

The preceding exact A4 blocker-hypergraph characterization says that all lower-visible lifted sites have pair depth given solely by a bipartite lower-crossing graph; hidden endpoints add triangle blockers. A natural proof strategy would be to move the lifts vertically so all sites become lower-visible, while preserving every projected crossing's relative lifted height order. This would delete only triangle blockers, so could not increase any pair depth. Unfortunately the strategy is false, already on five generic projected points.

**Theorem.** There is a rational lifted stock of five labels with no three projected points collinear and no four lifted points coplanar such that no new height vector on the same horizontal projections preserves all strict crossing-height orders and makes every site lower-visible. Five is the smallest possible size for this obstruction. The negative result persists on an open neighborhood of the displayed stock.

Use labels 0,...,4, projections and heights

    p₀=(7,2),   z₀=32;
    p₁=(−3,−9), z₁=54;
    p₂=(4,0),   z₂=86;
    p₃=(8,−1),  z₃=28;
    p₄=(−10,0), z₄=12.

All exact computations can be performed by the signed area minors of projected quadruples.

## 1. Three affine circuit forms

For a projected quadruple in convex position, its unique affine dependency has two positive and two negative coefficients. Dividing the positive and negative coefficient sides by their common total, their affine combinations give the intersection of the two diagonals. The signed circuit evaluation on any height vector is therefore the common positive multiplier times the lifted height difference between those crossing segments. Preserving the relative crossing order is equivalent to preserving the strict sign of this linear form.

On the projected quadruples {0,1,2,3} and {0,1,3,4}, take the following oriented circuit vectors (zeros on other labels):

    r₀=(-43,-11,41,13,0),
    r₂=(155,53,0,-167,-41).

They each have two positive and two negative entries, sum zero, and satisfy Σ_i r_j(i) p_i=0 exactly. Their evaluations on the displayed original heights are

    r₀·z=1920>0,    r₂·z=2654>0.

Hence any new heights z' preserving these two actual crossing comparisons must satisfy r₀·z'>0 and r₂·z'>0.

On the projected triple {0,1,4}, point2 is strictly inside, with barycentric coefficients (126,28,13)/167. Define the circuit

    r₁=(126,28,-167,0,13).

Its evaluation is 167 times [interpolated triangle height at p₂ − z₂]. If label2 is strictly lower-visible at z', its lifted height must be below the triangle interpolation, so r₁·z'>0. Indeed any affine exposing plane that is equal to label2 and strictly below all others is strictly below that convex combination. The actual original heights instead satisfy r₁·z=−8662, so label2 is hidden above this triangle. The underlying triangle has strict barycentric positions as stated.

## 2. Exact infeasibility certificate

The three circuit vectors satisfy the following completely explicit identity in R⁵:

    167 r₀ + 41 r₁ + 13 r₂ = 0.

All three multipliers are positive. Thus no real z' can have strictly positive evaluation on all three vectors. The two preserved crossing orders alone already prohibit lowering label2 below its containing triangle. In particular they prohibit making every site lower-visible. This is a finite Farkas-type certificate with integer arithmetic, not a floating-point infeasibility report.

The obstruction uses strict inequalities and two convex quadrilateral sign configurations plus one projected interior triangle. Small perturbations of the projection keep all these Radon signs. Circuit dependencies persist in the same 2-dimensional affine dependence space for five generic projections; the positive linear dependence of the three circuit rays remains positive by continuity because both spanning coefficients are strictly positive and the two selected crossing rays are independent. The corresponding original height signs also persist under small perturbation. Thus the counterexample is robust on an open neighborhood, not a degenerate height coincidence.

For n≤3 every projected point is a hull vertex under the genericity hypothesis, hence lower-visible for any heights. For n=4 either all projections are convex position, again all lower-visible for any heights, or one is interior to the triangle of the other three. In the latter case there is no crossing of disjoint projected segments at all, so no crossing signs to preserve; choose any strictly convex quadratic height function, making every site lower-visible. Therefore five is minimal for this particular obstruction.

## 3. Scope

This disproves a stronger transformation strategy, not the extremal conjecture that some all-visible (or convex) stock might minimize the weighted max pair depth δ↓. A different stock could change projection coordinates or crossing orders in favorable ways while preserving or decreasing its maximum depth. We show only that preserving all crossing relations while eliminating every hidden triangle does not always have a feasible height deformation at fixed projection. The preceding exact blocker hypergraph identifies both mechanisms so this failure is geometrically transparent.
