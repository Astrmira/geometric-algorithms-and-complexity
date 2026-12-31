# C6: a genuinely more separated proper nonprojective straight HJ(4,3) stock

The earlier proper straight stock that escapes both seven-direction obstructions (profile [1,6,6,1]) was a useful base for actual body-inclusive full tetrahedral constructions, most recently the separate 61-full/4-conflict and 57-proper banks. Its intrinsic geometry, however, has very small disjoint-segment gaps and nearly parallel shared directions. We now give a second exact proper straight stock with quantitatively much wider separation in an affine-invariant metric, as a new starting architecture. It does not itself reduce the four conflicts in the previous full-tetrahedron bank or imply any simultaneous thickening of the new stock.

## 1. Exact new stock

Use the established dual-plane normal form with integer
  r=(0,321867,880733,1000000),
  K_0=(794644,254250,−48894),
  K_1=(747775,152423,−20706),
  K_2=(162005,−383073,508237),
  K_3=(155673,−399272,563714),
  A_i=Σ K_i.
For each word (i,j,k), its homogeneous point is the common intersection of
  (1,−K_{i,2},−K_{i,3},−r_i),
  (1,−K_{j,2}+A_j,−K_{j,3},−r_j),
  (1,−K_{k,2},−K_{k,3}+A_k,−r_k)
in the same coordinate convention as the earlier proper stock; indices 2 and3 here denote second and third components of the displayed triples. The actual 64 finite distinct points, all 61 four-label line collinearities, all distinct line supports, every endpoint order, every one of 1830 actual segment-pair intersections, and six binary pair-cube sign formulas are exactly verified by check-stock.mjs (2522 assertions). There are zero incorrect intersections. Its all-equal straddling profile is again [1,6,6,1], with omitted masks 4 at 111 and 3 at 222. The earlier sharp-six normal-form theorem's obstruction remains relevant; this is a metric-quality improvement, not a way around the sharp straddling bound.

A bounded numerical search maximizing minimum actual physical segment separation and shared-direction angle after covariance normalization found the candidate. All assertions of properness or quantitative improvement here follow from the fixed rational computations, not from random-search tolerances.

## 2. Affine-invariant distance and angle metric

For a distinct finite three-dimensional stock P of 64 labels let C be its sample covariance matrix (divide centered sum of outer products by 63). It is positive definite, as checked by exact principal minors. Equip displacement vectors with Mahalanobis norm ||v||_C²=v^T C^{-1}v. This is the Euclidean norm after covariance whitening, and under any nonsingular affine reparameterization of the stock it is invariant; it prevents arbitrary axis stretching/scaling from manufacturing the separation improvement. Define g(P) as minimum distance between the closed segments of any two disjoint-label combinatorial lines in this norm (1458 pairs). Define s(P) as minimum absolute sine of the angle between directions of any two combinatorial lines sharing a label (372 pairs), again in this inner product. We compare g² and s² exactly, and display their square roots only for readability.

To avoid computing irrational whitening transforms, clear all homogeneous denominators with a common positive integer D, so every point is X_i/D for integer X_i. Set S=ΣX_i and M=64 Σ X_iX_i^T−S S^T. Then C=M/(64·63·D²). With H=adj(M), inner products of actual displacement vectors X/D and Y/D are (64·63/det M) times the integer X^T H Y. The determinant/principal minors prove positive definiteness. The common positive scalar cancels in angle ratios and in optimizing the relative segment parameters.

For directions u,v and separation w=c−a of two segments, define dd=<u,u>, ee=<v,v>, de=<u,v>, dw=<u,w>, ew=<v,w>, ww=<w,w> using the integer H inner product. Their squared distance is min over 0≤s,t≤1 of
  ww+s² dd+t² ee−2s dw+2t ew−2st de.
The exact checker considers the interior stationary point when dd·ee−de²>0 and both parameters are within the box, and the four one-dimensional edge minima with their parameters clipped to the interval. For the interior stationary point its numerator is ww·(dd ee−de²)−ee dw²+2 de dw ew−dd ew², divided by dd ee−de². On a boundary edge the minimizing rational quadratic has the elementary corresponding expression; the checker uses only integer comparisons and rational minima. These cover every possible box minimum by convex quadratic minimization, including parallel directions (boundary suffices). Apply the scalar 64·63/det M at the end. The sine squared for a shared pair is (dd ee−de²)/(dd ee). Taking exact minima over all pair lists gives g² and s² as rational numbers and records the attaining pair/parameters.

## 3. Exact comparison

The old starting stock is the previous properly verified bank with K=((96,26,−5),(83,95,−17),(6,−9,48),(8,−1,56)), r=(0,299314,866675,1000000). The new bank above gives:

- old g ≈0.0036491531059723993, new g≈0.14698498223655632 (distance ratio about 40.28);
- old s≈0.01941921444126231, new s≈0.16091731480563565 (sine ratio about 8.29).

The source computes and stores exact rational g², s² and exact rational squared ratios; no floating comparison is needed. It verifies explicitly that new g²>100 old g² (therefore distance >10 times) and new s²>16 old s² (sine >4 times). The stronger numerical approximations above are evaluations of those rational quantities, not the basis of the theorem. Both stocks have all 1458 positive intrinsic disjoint-segment minima and 372 distinct shared direction angles checked. The exact metric comparison has 3666 integer/rational assertions.

This is evidence of a materially more robust *geometry* for starting a thickening. It is not an exact claim that a larger separation radius guarantees a full HJ(4,3) tetrahedral embedding. In particular the old 4-conflict actual full bank and 57 proper subfamily remain separate and unchanged.

## Replay

check-stock.mjs / stock.json: fixed new rational normal-form point bank, all 1830 proper segment comparisons, 2522 assertions.
check-metric.mjs / metric.json: exact all-pair covariance-normalized squared gap and angle comparison old versus new, 3666 assertions, exact rational minima/ratios and minimizing pair records. The source uses closed-form integer rational candidates and does not require floating covariance eigendecomposition.
