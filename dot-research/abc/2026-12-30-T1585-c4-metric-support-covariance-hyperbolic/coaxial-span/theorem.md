# Exact minimum metric spread on a fixed planar stock

## General open-interval palette theorem

Let a finite nonempty target family have actual strictly feasible positive-scale parameter supports I_i=(a_i,b_i) in (0,infinity), each a nonempty open interval, with 0<=a_i<b_i<=infinity. Define

    A=min_i b_i, B=max_i a_i.

Let h be the minimum number of positive parameters stabbing all intervals. The minimum-right-endpoint greedy rule is exact even for continuous open intervals: if the smallest remaining finite right endpoint is b, select a rational/real point just below b above all remaining lower endpoints strictly below b (finitely many), which stabs exactly those intervals. Any next remaining interval starts at or above b, so the successively chosen earliest-ending intervals form a pairwise disjoint lower-control family. If all remaining right endpoints are infinite, choose above all their lower endpoints and finish.

For every integer k>=h the infimum of max(rho)/min(rho) over palettes of size at most k is exactly

    1                        if B<A,
    B/A                      if B>=A.                    (1)

The first case includes A=infinity or B=0, and is attained by a single member of the common interval (B,A). In the second A,B are positive and finite; all stabbing palettes have some point <A (stabbing an interval ending at A) and some point >B (stabbing an interval starting at B). Thus the ratio is strictly >B/A. Conversely take any h-point feasible palette. Replace ALL its points below A by one value approaching A from below but above each replaced point, and all points above B by one value approaching B from above but below each replaced point. Every interval hit by a replaced lower point remains hit because that interval has upper endpoint >=A; every interval hit by a replaced upper point remains hit because its lower endpoint <=B. Keep all intermediate points. The new palette still has at most h points and its ratio approaches B/A. Thus (1) is the exact infimum, not attained when B>=A, including B=A. For k<h there is no feasible palette.

In particular, when B>=A, **two parameters suffice if and only if every interval satisfies a_i<A or b_i>B**. Necessity follows from the required lower and upper points. Sufficiency follows by choosing a single common parameter sufficiently close below A to hit every interval whose lower endpoint is <A, and analogously near above B. This formula separates cardinality from spread: once enough metrics are allowed, allowing more metrics cannot improve the spread infimum.

The result applies to any finite trace subfamily with nonempty interval support under a free-radius coaxial law, not to an arbitrary rotating or fragmented palette. It assumes continuous availability of all positive rho (a discrete prescribed palette has a different spread optimization). An empty target family or any empty support is handled separately.

## Exact intervals of planar pair traces in O(n^3 log n) total arithmetic time

Fix a planar stock of n distinct sites, arbitrary real coordinates, and metrics Q_rho=diag(1,rho), rho>0, with translations and free positive radius. A strict pair trace {p_i,p_j} exists iff an ellipse has both points on its boundary and all other sites strictly outside. One direction follows by a tiny radius increase; for the other, begin with a strict pair trace, shrink radius to the more distant pair member j, and homothetically shrink this ellipse about its boundary point j. The shapes are nested, all outsiders remain strictly out, and by continuity the other distinct member i first reaches the boundary before the positive radius tends to zero. This covers all pair traces without a general-position assumption.

With d=p_j-p_i, v=(-d_y,d_x), write the metric center z=Q_rho c as

    z=Q_rho(p_i+p_j)/2+t v.

The two sites have equal power. The strict outsider power difference for k is exactly

    C_k+rho R_k-H_k t>0,
    C_k=(x_k-x_i)(x_k-x_j),
    R_k=(y_k-y_i)(y_k-y_j),
    H_k=2 v dot (p_k-p_i).

A positive H gives an affine upper bound on t; a negative H gives a lower bound; H=0 gives a direct scalar strict inequality in rho. Thus apart from the direct constraints, feasibility is

    max lower-affine-functions < min upper-affine-functions.

The maximum of affine functions is convex and the minimum is concave, so strict inequality gives one open interval, possibly empty or unbounded. If a side is absent, it imposes no additional restriction. The direct constraints and rho>0 intersect this with another interval. The lower and upper envelopes are constructible in O(n log n) real arithmetic/comparisons by sorting slopes and maintaining a stack of breakpoints (max envelope uses increasing slope, min its sign reversal). Both have O(n) pieces. Merging their sorted breakpoints and solving a strict affine inequality on each overlap gives the exact interval endpoints in O(n) further operations; the union of positive pieces is an interval by the just-proved concavity, so discarding individual breakpoint values does not change the infimum or supremum. With rational sites the endpoints are exact rational or infinity. For all O(n^2) pairs this costs O(n^3 log n) arithmetic operations. An independent O(n^2)-per-pair Fourier–Motzkin control checks every endpoint by comparing every lower/upper pair directly.

Apply (1). If any pair support is empty, no finite palette covers all pairs. Otherwise greedy gives the exact minimum number of metrics, and (1) gives the exact squared axis-ratio spread infimum for every feasible cardinality. The two-metric clique decision and the fixed-stock infimum are then obtained without numerical optimization. The physical axis-ratio quotient is sqrt(max rho/min rho), since an ellipse under diag(1,rho) has horizontal/vertical semiaxis ratio sqrt(rho). This result optimizes a fixed stock only, not the global varying-coordinate eight-site problem.

## Physical control on the previous strict eight-site stock

Use the eight integer sites from the earlier strict G=19901/500 witness (reproduced in replay.py). Independently compute all 28 exact pair intervals twice, determine A,B and unique/possibly tied extremal pairs, and choose actual rational rho_-<A,rho_+>B such that their quotient is strictly below the square of a rational G chosen above sqrt(B/A). For each pair select its containing interval and construct its rational t and actual center, then check positive radius and every outsider strict power difference using the original geometry. The replay reports the exact new bound. The finite strict margins imply an open neighborhood of actual metric values. No global lower-bound shift is implied by this fixed-stock optimization.
