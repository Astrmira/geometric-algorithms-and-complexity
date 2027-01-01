# C4 eight-point ordinary ellipse dual-metric complete-pair contrast: whole chart (4,123), and global strict lower 39.800049

## Result

For the real ordinary strict two-metric complete-pair geometry of eight distinct planar sites, let g8* denote its minimal possible contrast, as in the original definition and the complete seven-class, 1057-coordinate-order necessary atlas. All stocks in the remaining necessary chart (4,123) have a single strictly uniform contrast lower bound above 39.800049. The exact finite minimum of the proven log-cap lower certificates is specified in the manifest. Its displayed exponential is about 39.80004905188978, and the exact rational comparison to an outward upper log(39800049/1000000) has positive remaining log margin about 1.303761762e-9. Neither the floating display nor a numerical optimizer is used as a proof.

Combining with the independently established complete exclusion of 1055 other necessary charts strictly above 39.802, and the complete exclusion of chart (4,117) strictly above 39.802, yields the global strict interval

  39.800049 < g8* < 39.8014705967588398852416461277368721995.

The upper is the previously independently verified rational strict actual stock in chart4/123. This is **not** a proof that the algebraic isolated local minimizing KKT root equals the global infimum, and is not a statement about unrestricted general-position families outside the stated original C4 eight-point problem. No local Taylor box or guessed optimum is needed for the lower bound.

## Coverage of the remaining chart

The previous exact rank/rectangle method is reused. For each axis the seven strictly positive consecutive coordinate gaps are ranked in any total nonincreasing order, with ties broken arbitrarily. Normalize a maximal gap to 1 separately on each axis. There are 7!×7!=25,401,600 total rank pairs. The full checker constructs all 5040 rank permutations per axis, independently verifies 33 ordinary exact rational dual supports, and computes the actual rank domains of their used rank rows:

* For a finite ratio of two interval differences, the exact sharp upper bound on a nonnegative rank cone follows from its threshold rays. For a fixed row's bound, reconstruct its bit mask of all full rank permutations satisfying it, without assuming the row applies outside its original prefix.
* Maximal-gap normalization and product rows are handled by their exact rank domains (in the selected 33 ordinary supports no product row is actually needed). Intersect all required axis masks for each ordinary support. The original prefix is independently checked to be contained in the resulting rectangle.
* The other 18 rectangles are the exact prefix domains of 14 (proper) rank-prefix trees and four entire full-rank trees (indices 14–17 in the manifest). Independently verify each tree as described below. Their root prefixes give their complete rank rectangles. The checker bitwise-unions all 51 rectangles across all 25,401,600 rank pairs and requires exactly full zero-uncovered coverage.

The four final full ranks are the combinations
 x = (6,0,5,4,3,1,2) or (6,0,5,4,3,2,1),
 y = (6,0,2,1,3,4,5) or (6,0,2,1,3,5,4).
In particular the first of these contains the actual known local algebraic minimizing stock. Its complete subtree has 29 exact leaves and 28 binary splits; the other three have respectively 26/25, 10/9, and 6/5. All are whole full-rank cones, not selected points or subpaths.

## Exact interval-cone cover and supports

For each rank-root prefix, construct the exact nonnegative cone of compatible gaps using its threshold-ray generators. A homogeneous interval ratio branch imposes q sum(gaps[a:b]) <= p sum(gaps[c:d]) on one axis and imposes the reverse inequality on the other child. The two closed children cover every physical parent point, including equality. Intersect exact rational cones by retaining feasible rays and forming opposed-sign ray pairs; remove non-extreme rays by exact active-normal rank 6. The earlier independently audited general interval cone theorem guarantees completeness of these generators. The checker confirms every path descriptor is valid, every child is reached, every listed leaf/branch is reached exactly once from its root, and every branch has both complementary children. There are no omitted, pending, infeasibility-only or assumed local-box leaves.

Each interval tree leaf uses the literal rational dual support over necessary signed log-minor/flag relations, geometric and rank rows, exact cone-ray interval-ratio bounds, and optionally the stronger exact reverse log-sum chord rows. The latter hold because for A=B+D and finite positive l<=B/D<=u, the convex function log(1+exp t)−(p/q)t attains its maximum on [log l,log u] at an endpoint:
 q log A−p log B−(q−p)log D <= max_{r in {l,u}} (q log(1+r)−p log r).
The checker derives l,u from the exact reconstructed cone, chooses its deterministic rational slope, and outward-rounds the logarithmic constant. The slope approximation cannot affect correctness: the inequality is valid for every p/q in [0,1]. Mode 0 leaves use the original interval ratio bank, modes 1 and 2 the secant extension bank. Only the previously audited rank product-row descriptors (axis 0 or 1) occur anywhere in this final corpus; no new mixed determinant or speculative physical ratio rows are used.

Every one of the 211 exact terminal supports (33 ordinary +178 interval) is checked by exact rational elimination: reconstruct all row indices, verify strictly positive weights, cancel every non-cap coefficient, and check rational lower objective strictly exceeds the outward rational upper log(199/5). The independently computed finite minimum is also compared to the stronger rational lower 39800049/1000000. Each of the 18 full binary trees has all leaves verified; collectively 178 leaves,160 branches,52,184 positive weights, in addition to the 33 ordinary supports' 9,735 weights, for 61,919. This is a finite universal cover of the full original order chart, not an approximate discretization or a local lower.

## Replay and scope

All file references in the manifest carry bytes and SHA-256. Standard library only:
  python3 check.py
To distribute exact independent replay:
  python3 check.py --mode ordinary
  python3 check.py --mode group --group 0 1 2
  ...
  python3 check.py --mode group --group 14 15 16 17
or python3 check.py --mode groups. Ordinary mode verifies all ordinary duals and exact rank union, with group domains conditional on their separate entire-tree replays. Group mode verifies each requested tree completely. 'all' verifies all rows and trees and the entire bitset cover, and checks the exact rational minimum equals the manifest's value. No numerical solver is needed. The previous chart-exclusion packet and actual upper witness must be retained/cited to infer the stated global interval.
