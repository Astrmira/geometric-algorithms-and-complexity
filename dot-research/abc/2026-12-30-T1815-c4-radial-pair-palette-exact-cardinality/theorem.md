# Almost one metric per direction for all pair traces on planar radial combs, despite linear strong nets

This is a separation between the number of different metric shapes needed to cover all pair traces and the size of a strong net for their full unrestricted ellipse family. It uses actual planar ellipses of arbitrary aspect and orientation, not a prescribed fixed-axis palette.

Let generic nonparallel nonzero planar directions d_1,...,d_n be given in their index order and take the sufficiently lacunary stock

    P={0} union {s^(2i) d_i : 1<=i<=n}.

A target pair of nonanchor labels must be a strict exact trace on the **whole** stock, so the anchor is missed. All shapes have free translation and radius; a palette is a finite collection of SPD metric shapes up to positive scalar, each of which can be used with any translation and radius. Write m for a palette size covering every target pair of nonanchor labels.

## Ordered angular extremum is exactly four, and three within one hemisphere

For a finite ordered list of pairwise nonparallel planar directions, consider the family consisting of any contiguous index interval intersected with any strict origin hemisphere. The largest length of an ordered list for which every pair of index labels is one such trace is exactly four.

Here is a small exhaustive proof of the upper, with full symmetries made explicit. As the origin-hemisphere normal sweeps a half-turn, every direction crosses its boundary once, in some order of the n projective lines. Thus the full hemisphere masks consist of an initial bitmask, successive single-bit flips in a permutation order, and the complements of these n masks in the second half-turn. All masks obtained on a boundary can be strictified by genericity (at most one zero direction). Rotate the starting normal to just before label 0's crossing; choose its opposite if necessary so the initial bit0 is zero. This reduction does not change the hemisphere mask family. Therefore n=5 has only 4!*2^4=384 sign/permutation cases to check, each with exactly ten chamber masks. For a pair (i,j) it suffices to test its minimal interval [i,j]; any longer successful interval also restricts to that one. The independent enumeration in replay.py checks every one of the 384 cases and none realizes every pair. A longer successful list would restrict to a first-five-label successful subsequence, impossible.

For n=4 the enumeration has 3!*2^3=48 cases, ten successful. An explicit witness has flip order (0,1,2,3), initial mask 6, and masks

    6,7,5,1,9,8,10,14.

It is realized by actual rational directions (-1,-1),(1,2),(1,3),(-1,-4), sweeping the normal from the downward vertical. A direct pair-interval test confirms all six pairs. Thus four is attained.

If all directions lie in a common open origin hemisphere, centrally project to an affine line; origin hemisphere traces become upper or lower rays on distinct scalar values. No ordered four-label scalar stock can isolate every pair by interval intersected with a ray. For the first and last labels to be isolated, both endpoint values must lie below both interior values or above both. In the first case an increasing pair of interior values creates a monotone triple with the first endpoint; a decreasing pair creates one with the last endpoint. Either triple has its middle value between the two endpoints and cannot isolate those endpoints. The second case reverses order. Three is attainable by a nonmonotone triple. This proves the common-hemisphere refinement directly.

## Exact palette lower bound

For every fixed normalized SPD metric Q, the ellipsoid radial-comb theorem gives a single possible exceptional direction label e_Q, determined by the maximum-eigenvector and the fixed generic stock. For every actual strict pair trace of that metric missing the anchor, if its endpoints are not exceptional, its nonexceptional mask is exactly an ordered hemisphere trace on the minimal endpoint interval, with at most that one exceptional label omitted.

Delete the union E of exceptional labels for all m metrics, so |E|<=m. Every pair among the remaining directions is realized by some metric and neither endpoint is in its exceptional label. Restricting the corresponding ordered hemisphere trace to the remaining subsequence yields exactly this pair on its minimal interval (the deleted exceptional label is irrelevant). Consequently the remaining angular ordered stock has the preceding all-pair property, so contains at most four labels. If all directions were in one hemisphere it has at most three. Hence

    m >= n-4,           and m >= n-3 in the common-hemisphere case.    (1)

This is independent of aspect ratio, orientation or center choices of the palette. It is a lower bound even on palettes covering only the nonanchor pair traces; covering additional traces cannot reduce the count. The anchor hypothesis matters: a pair trace on the whole stock really must miss zero.

## Upper: one fixed shape per early direction covers all its later pairs

For each i<n choose the single SPD metric Q_i with eigenvalue epsilon along d_i and one along its perpendicular, where epsilon=s^(4n+4) (sufficiently small s). Given any later j>i, choose rational g_{ij} negative on both d_i,d_j; since they are nonparallel, one may solve the two independent equations g dot d_i=g dot d_j=-1. Use the actual ellipsoid power

    F(x)=D+B dot x+x^T Q_i x,
    B=s^(2j-1) g_{ij},  D=s^(4j).

It is a genuine ellipse because Q_i positive, lambda_max=1, and its squared radius after completion of the square satisfies B^T Q_i^{-1}B/4-D>=||B||²/4-D>0 for small s. The anchor is strictly missed.

At label h, divide the power by the positive s^(2j-1+2h):

    g dot d_h + s^(2h-2j+1) d_h^T Q_i d_h + s^(2j-2h+1).

For h=j the last two terms tend to zero, giving a strict hit. For h=i, the tiny fixed eigenvalue makes the quadratic term tend to zero even after the early radial exponent, and the constant also tends to zero. Every other h<j is nonparallel to d_i, so its quadratic coefficient has a strictly positive uniform lower bound independent of epsilon; the quadratic term dominates the bounded linear sign and gives a strict miss. Every h>j is missed by the dominating positive constant term. All finite i,j,h are simultaneous for small s. Thus the n-1 **fixed** distinct shapes Q_i cover all nonanchor pairs, despite varying centers/radii.

One may take all n Q_i to additionally cover all anchor pairs. For {0,p_i}, choose center p_i/2 and the radius slightly larger than the common squared metric distance of the endpoints. Every other direction is nonparallel to d_i, so its perpendicular power stays positive and dominates the tiny epsilon endpoint radius; finitely many strict margins hold for small s. Hence the same stock has all pairs attainable with at most n metrics.

Furthermore take the last four angular labels to be any explicit successful four-direction ordered hemisphere bank and choose all earlier lines generic and different. The ordinary circle reverse transfer simultaneously realizes all ordered hemisphere interval traces at sufficiently small s, including every pair among the last four. Thus the n-4 early shapes plus one ordinary circle metric suffice for the nonanchor pair family:

    n-4 <= m <= n-3

on this chosen infinite family (n>=4, with the usual nontrivial at least one metric). This narrows the cardinality gap to an additive one without claiming its exact optimum. In the common-hemisphere construction one can analogously reserve three nonmonotone final labels, giving n-3<=m<=n-2. For arbitrary given generic angular order the uniform upper n-1 still holds.

The same actual stock has O(n/r) strong nets for all ellipse traces by the all-ellipsoid radial-comb theorem. Thus linear strong-net complexity coexists with an almost linear metric-palette cardinality requirement for merely covering pair traces. This is a fixed-stock family with high-precision radial coordinates; it is not the global varying-stock two-metric clique constant or a lower bound on the number of net labels needed for pairs.

## Independent finite exact control and quantitative choice

For the physical rational examples in replay.py, all directions are integer and nonparallel of maximum length <=100. Hence every nonzero pair determinant has magnitude at least one. Eta=1/(4*100) ensures at most one near-perpendicular label (two small projections would bound the determinant by <1/2). For any nonrepresentable signed direction mask containing zero in its convex hull interior, each supporting edge distance from zero is at least 1/(2*100), since its two signed integer points have nonzero determinant and distance between them <=200. Thus the radial transfer's uniform sufficient lambda bound follows directly from C=M+M³/eta²; the chosen s=10^-10 (lambda=10^-20) is amply below it. All actual metric matrices are rational SPD, and the replay checks literal strict powers for every pair, exact anchor misses for nonanchor witnesses, actual positive radius, and the circle witnesses for the reserved final four. The finite chamber enumeration is independent of the physical powers.
