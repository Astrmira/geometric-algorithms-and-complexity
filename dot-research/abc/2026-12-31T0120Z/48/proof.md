# C7: a new true 48-of-49 seven-label affine roster in R³

This follows the independently certified 47-row example of the same research campaign and raises the free lower bound to 48. All 21 original labels occur as distinct actual three-dimensional rational points. At these new locations exactly 48 of the 49 requests are ordinary strict open Euclidean ball traces. Only (3,6) is missing.

Index the 21 sites as three consecutive groups A_i, B_j, C_k, each indexed modulo seven. The query (i,j) selects exactly A_i, B_j, C_(4(i+j) mod7), with no relabelling, omitted site, height substitution, exterior cap, or complement of a ball. In certificate.json the first scale is D=10^11, sites are integer triples P representing P/D, and the 48 row records give query, integer center C and positive squared-radius numerator R. The actual ball has center C/D and squared radius R/D².

The independent standard Python integer replay evaluates all 1,008 signed comparisons \(R-\|P_u-C\|^2\) for the three requested sites and \(\|P_u-C\|^2-R\) for every other site. Every signed slack is strictly positive. The least is 8,557,768,518,431,757,995, at denominator D². This verifies real ordinary open balls on the entire 21-site bank and is the complete positive proof.

Each site may also vary independently by at most h=1/5000 in every coordinate, keeping all witnessed centers and radii unchanged. For v=P_u−C the signed squared-value perturbation is bounded by \(2Dh\|v\|_1+3D^2h^2\). The independent replay subtracts this quantity from every slack and the minimum remains positive, 1,486,114,837,831,757,995. The construction therefore gives a genuine full 63-coordinate box of positive 48-row realizations, not a numerical boundary configuration.

For the single missing request (3,6), negative.json gives four ordered inside/outside comparisons (a,b) with positive exact rational weights summing to one. Their weighted vector differences vanish and their weighted squared norm difference is strictly negative:
\[
 \sum w(P_b-P_a)=0,\qquad \sum w(\|P_b\|^2-\|P_a\|^2)<0 .
\]
Any ordinary ball isolating that request would require all four inside sites in the comparisons to be strictly closer to its center than the corresponding outside sites. Summing their weighted squared-distance differences cancels the center and contradicts the negative constant. This proves the fixed new bank's answer is exactly 48, not a free upper bound.

The unrestricted seven-label affine-roster optimum is now either 48 or 49. No exclusion of 49 at other locations is claimed.

## Discovery

The independently certified 47-row source stock supplied the warm start (it was itself derived from the monograph's pinned 46-row stock). I again optimized normalized site vectors on S³ jointly with affine cap separating normals, assigning the same fixed pole to the excluded side of every requested cap. Trial one targeting the previous missing (4,3) succeeded after four positive-margin stages; independent LP refits accepted all 48 designated rows, with normalized cap-margin minimum greater than 0.0006. Converted each selected cap to an ordinary Euclidean ball by its strictly excluded pole coefficient as in the earlier 47 proof. The present integer/rational certificate independently rounds and checks these sites and balls, and is authoritative regardless of numerical optimizer behavior.
