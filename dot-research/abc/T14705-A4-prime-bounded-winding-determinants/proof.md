# Large prime degrees with triangle/pentagram supports only

This is an exact supplement to T14685. It isolates collective denominator complexity from the maximal allowed winding of individual selected stars. All selected physical chambers in the new examples have |ES|∈{3,5}; equivalently all selected dual odd-stars are genuine triangles or pentagrams, with winding at most 2, even though the primitive degrees are far larger than 2.

For the original generalized pebble semigroup of line-null k-fold configurations, the previous packet proves the exact criterion: a positive normalized rational solution w on physical star columns A_I with A_I w=∂D and independent columns has prime integer scaling D=lcm reduced denominators of w. Any decomposition with smaller positive integer degree a would use a subset of its support and must have counts a w by column independence, forcing D|a, contradiction. This supplement uses exactly the same rigorous criterion, not a search failure or estimate.

The supplied literal near-regular rational convex polygons and exact normalized weights in certificate.json give:

|m|all full chambers|selected columns|primitive degree|absolute rank minor determinant|selected max winding|actual total physical points|
|---|---:|---:|---:|---:|---:|---:|
|8|91|19|15|15|2|90|
|9|154|26|18|18|2|126|
|10|246|32|19|38|2|152|
|11|375|42|78|78|2|702|
|12|550|52|304|304|2|3040|

These supplement the earlier m7 degree8 example with selected max winding2. All stocks strictly convex, all support cells actual, all primitive degrees verified by exact integer star-chain equation and every original vertex triangle's physical load. The standard-library checker independently computes support subsets via exact physical fan triangle membership and reconstructs the star columns, verifies the reduced denominators, positive counts, full-rank minor and selected maximum winding exactly. It uses no optimization solver; LP objective search was discovery only. Direct original triangle membership checks total 1064+2184+3840+6930+11440=25458. The rational representative can be replaced by distinct points for each multiplicity in its strict open chamber. These are real configurations, not abstract matrices.

The m12 example alone demonstrates irreducible degree 304 from components of winding at most two, independent of any large individual support. This is a robust structural obstacle to bounding prime degrees by local winding, and gives a natural reason to investigate collective determinant growth. We do not assert these are maximal, that isolated local prime winding bounds fail for every geometry, or asymptotic exponential lower bounds from the finite examples. We also do not claim that these prime sets have A4 uniform edge-near masses; generalized pebble semigroup and uniform carving are distinct constraints.

Iga JMM 2005 preliminary semigroup abstract and Iga–Maddox 2007 §6 p.700 broad higher-k question are the external context, with earlier semigroup/freeness priority credited as in the prior star-chain packet. The new exact bounded-star prime witnesses are a concrete scoped structural result.