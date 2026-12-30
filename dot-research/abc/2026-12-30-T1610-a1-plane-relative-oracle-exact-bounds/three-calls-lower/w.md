# A1. Three exact distances are necessary in the separated plane for relative error >1/3

## Model and result

Use the hidden-query oracle of chapter 15 (paper/geometric-transversals/chapters/15-noise.tex): exact site geometry, bounded convex region covered by sites to distance h, relative error epsilon at any adaptive noisy call, exact scalar distance calls. Require an h-separated planar stock. For every fixed epsilon>1/3 (epsilon<1), there is such a stock for which no zero-error nearest-site retrieval method with hard cap two exact calls succeeds, regardless of unlimited noisy calls. The hard cap is consequently exactly three throughout this regime (three exact distances to an affine basis determine the query or all site distances, as in the main theorem). This strengthens the known low-error cap two, but does not identify the exact transition between those regimes.

## Equilateral symmetric construction and adaptive indistinguishability

Scale h=1, take vertices p0,p1,p2 of an equilateral triangle of side one, centroid O and circumradius R=1/sqrt(3). Let Omega be the closed Euclidean disk of radius 2R about O. This disk is covered to distance one: for each q at radius r in [0,2R], some vertex direction is within 60 degrees of q-O, so its squared distance is at most r^2+R^2-rR. The convex quadratic has maximum 3R^2=1 at the interval endpoints (the other endpoint gives R^2). The stock is exactly one-separated.

For each choice of distinct first and second probed sites i,j, write k for the omitted vertex. Choose a small tau>0 and take
```
q_base=O+tau(p_k-O).
```
It lies on the perpendicular bisector of p_i p_j, strictly nearer to p_k than the other vertices. Its reflection across the line p_i p_j has p_i,p_j tied nearest, with p_k strictly farther. At tau=0, q_base=O, all its distances are R, and the reflected point has distances R,R,2R. In particular all these points are in the interior of Omega for sufficiently small tau. Use one common relative response value S=4R/3 at every site. At tau=0 the intervals for distances R and 2R both contain S strictly when epsilon>1/3:
```
(1-epsilon)2R < 4R/3 < (1+epsilon)R.
```
(The other interval endpoints are weaker.) For all three choices of omitted vertex sufficiently small tau preserves these strict relative inequalities for the base query and its reflection.

The first exact radius |q_base-p_i| is the same for every ordered pair i,j by symmetry, and its preservation is important for adaptive two-probe algorithms. Rotate q_base by an arbitrarily small nonzero angle around its first vertex p_i, defining q_+. Let q_- be its reflection across the line p_i p_j. This preserves the common first radius and the pair's equality of the exact distances to p_i and p_j. For a sufficiently small perturbation, q_+ still has unique nearest vertex p_k, q_- still has p_k strictly farther than both other vertices, both queries remain in the interior of Omega, and every relative response can still be S. Avoid the finitely many rotations on this circle for which p_i,p_j distances are tied; now q_- also has a unique nearest label, different from p_k. Since there are only six ordered pairs, these choices can be made simultaneously with the same first radius. This produces a bank of twelve actual queries with strict nearest labels.

Give fixed noisy reply S at every call. If an algorithm chooses first exact site i, return the common radius. Whatever different second exact site j it chooses next, there is the associated pair q_+, q_- with those same exact values and different nearest labels. If it stops early or repeats site i, any pair with first site i already gives ambiguity. Hence no deterministic method with hard cap two can succeed at all queries. The same finite bank rules out randomized zero-error hard cap two, by intersecting the probability-one sets of successful random outcomes over the bank (with the fixed relative oracle replies). Nothing relies on a site-distance tie or a query outside the convex h-covered region.

This proof does not assert a hard example at the closed threshold epsilon=1/3, where common transcript slack disappears.

## Exact replay

The companion replay works in rational weighted coordinates (x,y) representing the actual Euclidean point (x,sqrt(3)y), so every squared distance is x^2+3y^2 and equilateral vertices have rational coordinates. A rational metric-preserving rotation matrix using a half-angle parameter t rotates the base query around the first site, and the metric projection formula reflects across the line of the first two probes. The replay verifies all strict nearest labels, common first radius squared, equality of the second exact radius squared within each associated pair, all common relative intervals for S^2=16/27, and inclusion within the radius-squared 4/3 disk. It has six epsilon banks, 36 ordered pairs, 72 actual queries and 432 exact relative compatibility inequalities. One bank has epsilon=1/3+2^-128. All results are exact BigInt rational comparisons; the universal proof uses strict continuity rather than any finite numerical threshold.

Files: A1-plane-relative-oracle-three-calls-lower-replay.js, A1-plane-relative-oracle-three-calls-lower-data.json.
