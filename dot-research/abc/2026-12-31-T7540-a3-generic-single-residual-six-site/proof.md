# A3: the six-site single-residual crossing survives generic perturbation

## Statement

The six-site threshold for a loss with one optimal residual edge, and the lower bound 2/√3 on its supremal residual-length ratio, both hold even when **all 15 unordered pair distances are distinct** and the stock is strictly convex. The lower bound is a limit; no equality of the ratio is asserted at a finite instance and the √2 upper bound is not closed. This is a separate construction from the earlier nearest-tie example.

## Fully integer witness

Take the cyclic list (112,53), (20,37), (−110,0), (−98,−108), (−2,−59), (110,0). Its nearest-neighbor indices, in this order, are 5,0,3,4,1,0; there is one mutual nearest pair 05 and the forced graph F={05,01,14,34,23} is a connected tree. All 15 pair distances differ. The only unpaid rows are 2→0,1,5 and 5→2,3,4. The edge 25 serves them all and crosses forced 14. Without 25 both sources must have distinct new incident edges. Their least available choices, 24 and 15, pay all six rows, are mutually compatible and do not cross F. Therefore

    U−W₀ = 220,    C−W₀ = √15145 + √9469 > 220.

The strict inequality follows on squaring the positive residual threshold. Each optimum edge set is unique: the alternative minimum spokes at each source are unique by the distinct pair distances. All inequalities needed for this conclusion are strict. A whole open neighborhood preserves the nearest choices, hull order, rows, both optimizers and the strict length gap. By the main chapter's no-loss theorem for ≤5 sites the generic six-point threshold is sharp.

## Family without distance ties approaching 2/√3

For every real N≥10000 take the following six sites in the listed order, multiplying each displayed x coordinate by √3:

    (N+1,2N−57), (10,N−18), (−N,0),
    (−N+6,−2N+2), (−1,−N−4), (N,0).

For the stated full range the strict increasing order of squared distances is

    05, 01, 15, 14, 34, 23, 24, 45, 12, 04, 13, 25, 02, 35, 03.

This is a short polynomial certificate, not testing at selected N: compute each squared length as the quadratic 3(x_i−x_j)²+(y_i−y_j)² in N before the x scaling. For each adjacent pair in the displayed list the larger minus smaller has nonnegative quadratic and linear coefficients in N−10000, and strictly positive constant term. The supplied verifier checks all 14 such identities by integers. The 20 consistently ordered orientation determinants have the same positive-on-the-tail certificates after stripping their common √3 scale. Thus the listed order is a strictly convex cyclic order with no collinear triples, globally on the tail. No limiting degeneracy is mistaken for a valid instance.

Apply the strict distance order at each target. The nearest-neighbor indices and unpaid rows are exactly those of the integer witness above. Both candidate solutions F+25 and F+24+15 serve all thirty rows by the specified order, again with 25 crossing 14 while the two alternative spokes are compatible. Each optimum without 25 must pay separately at both sources and the cheapest nonforced, non-25 incident edges are 24 and 15. Their squared lengths and the competing edge are

    |24|²=4N²+2N+19,   |15|²=4N²−96N+624,   |25|²=12N².

Each of the first two exceeds |25|²/4 on the full tail, so the unique unrestricted optimum chooses 25. The plane optimum chooses 24 and 15. Their residual-length ratio tends to 4/(2√3)=2/√3. Every actual finite stock has strict signs and comparisons; it has an open neighborhood with the same pattern, and the cost ratio is continuous there. Approximating each stock by a rational tuple closely enough to change its ratio by at most 1/N and uniformly clearing denominators gives all-integer, all-distances-distinct stocks with the same limiting lower bound. All claims concern the true Euclidean metric; no arithmetic-cost model is being optimized in place of it.
