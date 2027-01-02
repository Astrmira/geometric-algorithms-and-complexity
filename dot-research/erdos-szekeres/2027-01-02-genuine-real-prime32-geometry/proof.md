# A genuinely realizable completely one-local-module-prime 32-point opposite-gate no-seven stock

**Theorem.** There exists an explicit integer-coordinate Euclidean stock of 32 distinct points in general position with exactly six convex hull vertices H0,...,H5, opposite hull gates H0,H3 strictly separating every pair of the 26 inner points, and no convex heptagon, that has **no nontrivial one-local interior module of any size**. This includes the entire inner set, not only its proper subsets. The stock contains two distinct hull-chord sign types among its interior points.

A nontrivial one-local module here is a subset B of inner points with |B|≥2, such that for every pair of distinct exterior labels a,b outside B, the orientation sign χ(a,b,p) is independent of p∈B. This weak condition is required for collapsing a single group B to one representative, keeping all other labels singleton, while preserving their one-local triple signs. The theorem therefore gives an actual Euclidean extremal-size obstruction to any universal proof strategy requiring a first nontrivial one-local interior module in every six-hull opposite-gate no-seven 32 stock.

The theorem is strictly stronger than the preceding genuine 32-point stock having no proper nontrivial inner module but one whole-inner module: this new stock has zero modules even when the whole inner set is allowed. It is also stronger in realization scope than the preceding abstract nonstretchable prime32 examples. It does not by itself rule out all simultaneous multi-family partitions with weaker cross-family requirements, establish a universal ES(7) upper bound, or give an actual 33-point counterexample.

## Coordinate proof

The complete actual integer coordinate list (not merely signs or a numerical fit) and all sorted triple signs are in stock.json. The stock was constructed from an actual 32 integer stock by repeated exact rational point-cell moves and multipoint relocations, using an exact Boolean module-count objective and true geometric realization constraints. To eliminate the preceding whole-inner module it used an actually realizable new hull-chord type, then returned to 32 points, and removed the final two pair modules by exact geometric relocation. Its final validity is independent of this search path.

The independent standard-library verifier checks all 4,960 signed integer determinants, and every one is strictly positive after multiplying by its recorded orientation sign. The minimum signed determinant has 334 bits; maximum absolute coordinate size has 1,472 bits. Thus all determinant decisions use exact integer arithmetic with no rounding or degeneracy ambiguity. The only directed support edges are H0H1,H1H2,H2H3,H3H4,H4H5,H5H0, proving the precise convex hexagonal hull. It checks all 325 strict interior pair separations by the two opposite gates. Its independent convexity recursion classifies each four-subset by exact signed triangle containment and then enumerates the convex subsets by hereditary four-subset feasibility. The counts at sizes 0 through 7 are

    (1, 32, 496, 4960, 17802, 25727, 12521, 0).

In particular a convex six exists and no convex seven exists.

## Complete module obstruction

Sort the 26 inner labels by their strict H0 angular order (the independent verifier gives the full order in replay.txt). Every nontrivial one-local interior module B must be a contiguous interval in this order: if B contains two inner points p,q and misses r strictly between them, then the exterior pair H0,r has different orientation signs against p and q. This immediately violates the module condition. Every possible nontrivial module is therefore among the 325 contiguous intervals of lengths from 2 to 26, including the whole inner interval.

For **each** of these 325 intervals the independent verifier finds an exterior pair i,j and members p,q of the interval such that χ(i,j,p)≠χ(i,j,q). All 325 explicit distinguishing witnesses are in module-witnesses.json, with the interval bounds in the H0 order, outside and inside label indices, and the two opposite signs. The checker independently reconstructs the witnesses and compares them exactly against that file. This excludes every possible nontrivial module, not merely some sampled choices or the proper intervals.

The whole inner interval fails for a particularly direct reason: comparing its sign vectors against every hull-label pair gives exactly two distinct types, with multiplicities 25 and 1. Their full fifteen-coordinate signed vectors are recorded in replay.txt and evaluated from the actual integer points.

Run `python verify.py` in this directory. The actual coordinate evidence, independent no-heptagon and hull/gate verification, and all 325 full module witnesses are self-contained. No external solver, numerical feasibility, network, earlier scratch data or abstract whole-stock realization claim is needed.
