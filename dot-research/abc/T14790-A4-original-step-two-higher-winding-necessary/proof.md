# Original A4 fractional shaving can require higher-winding atoms: sharp real 15-gon obstruction

## Scope

The exact star representation of A4 from T14665 says a line-null nonnegative carving on the inner ear core exists iff the dual step-two chain Z^(2)=Σ_i[i,i+2] is a nonnegative sum of admissible core odd-stars Z_S. Each individual star has auxiliary dual winding at most d=(|S|−1)/2. Integer A4 can use only d≤2 stars (triangles/pentagrams). It was natural to hope fractional A4 could also always use only these bounded-winding atoms. We give an exact counterexample to that strengthening, while original A4 itself has a positive solution on this actual stock.

A literal near-regular strictly convex rational 15-gon admits fractional A4, but every positive carving must assign mass to some actual chamber with |ES|≥7. On this stock:
* minimum possible maximum occupied winding parameter d is **exactly 3**;
* minimum possible total mass on all higher support chambers |ES|≥7 is **exactly 2/7**.
The two objectives have separate witnesses (the mass-minimizing witness uses d=5). These are exact statements about the original r=2 physical cone, not a universal negative result or universal minimal maximum bound.

## 1. Explicit rotational separating functional on an actual near-regular stock

certificate.json gives literal integer vertices of the 15-gon. Their strict determinant convexity, simple crossings and all 1456 actual full open arrangement cells are reconstructed by the verifier. Its K₂ comprises 1276 actual core cells. Their edge-support sizes are:
 s=5: 300; s=7: 360; s=9: 315; s=11: 210; s=13: 90; s=15: 1.
There are no ordinary viable s=3 core cells on this actual stock. This is not inferred from an idealized regular geometry; every support is computed from the actual fan triangles.

Define a cyclic rotation-invariant oriented dual edge functional λ: the value of [a,a+l] for 1≤l≤7, indices mod15, is
  l:             1    2     3     4     5     6    7
  λ_l:           0   −2   −18   −34   −35   −21   −7.
For l≥8 define λ_l=−λ_{15−l} by orientation reversal. It follows that λ(Z^(2))=15·(−2)=−30.

Exact evaluation on all actual admissible core stars gives:
  s=5 : {0:180, 15:60, 30:60}
  s=7 : {−45:60, −30:90, −15:90, 0:90, 15:30}
  s=9 : {−90:105, −75:75, −60:90, −45:45}
  s=11: {−105:210}
  s=13: {−105:90}
  s=15: {−105:1}.
In particular every triangle/pentagram available core atom has nonnegative λ, while target is negative. Hence no positive fractional carving with max d≤2 exists. This also independently certifies integer carving impossibility on this stock, since all integer occupied stars would have d≤2 by the general winding/occupancy theorem.

Furthermore any nonnegative carving weights w_C satisfy
             −30 = Σ_C w_C λ(Z_C) ≥ −105 Σ_{|ES|≥7} w_C,
because all higher stars have λ≥−105 and all lower stars λ≥0. Thus the total higher atom mass is at least 30/105=2/7.

## 2. Exact small-maximum-winding positive witness

The following five support subsets S and rational weights are interpreted as adding the listed weight at the unique actual chamber of **each** of the 15 rotations S+t modulo 15. Each listed rotation is independently checked present in the actual K₂ and each weight positive; if any support orbit repeated a label-set the contributions would add (these listed orbits happen to be disjoint full orbits).
   (0,1,2,3,8): 4/15
   (0,1,2,3,9): 2/15
   (0,1,2,5,12): 1/15
   (0,1,2,3,5,7,12): 2/15
   (0,1,2,4,13): 2/15.
These 75 actual core chambers have weight total 11=m−4. Their exact star-chain sum is the target Z^(2), verified coordinate-by-coordinate. The largest support size is 7, d=3, and their high atom mass is 2. Every original vertex triangle load is directly checked using its number of hull sides and actual rational chamber representatives (34125 exact physical membership checks). Thus this is an actual fractional A4 carving with max occupied d=3. Together with Section 1, the minimum max winding is exactly 3.

## 3. Exact minimal high-support mass witness at the same stock

Use these six full rotation orbits, likewise with the listed weight at each rotation's actual core chamber:
   (0,1,2,3,7): 26/105
   (0,1,2,3,9): 4/105
   (0,1,2,4,9): 8/105
   (0,1,2,4,10): 22/105
   (0,1,2,5,12): 1/7
   (0,1,2,3,4,5,6,8,9,11,13): 2/105.
Their exact weight total is again 11; star chain equals target, and all 90 actual core representatives satisfy the required original triangle load equality (40950 direct exact tests). Only the final orbit has higher support size, namely 11, d=5; its total weight is 15·2/105=2/7. This attains the separating-functional lower bound. No symmetry assumption on arbitrary competitor solutions was used in the bound, so equality proves the global high-support-mass optimum on this specific physical stock.

## 4. Consequences and limits

This establishes a strict separation inside the exact original A4 fractional geometry: nonnegative pentagram/triangle star tilings are not sufficient universally even when unrestricted positive carving exists. A proof of continuous A4 cannot simply restrict to those bounded local atom types. The same stock has genuine exact positive solutions, so it is not a negative answer to the original fractional conjecture. The minimal maximum winding of all polygons may grow with m or stay bounded above 3; no such universal threshold is asserted.

All support and λ evaluations are exact integer homogeneous geometry and finite rational star calculations. The compact rotational witnesses were discovered by numerical LP on full orbit columns only, not certified by optimizer status. Verification enumerates every actual open cell, uses each listed rotated support's physical membership, verifies all λ inequalities and full triangle law; thus neither the nonexistence nor the sharp minima rely on floating-point approximation or ideal regular coordinates. Strict simple arrangement makes the same support incidence and bounds valid for sufficiently small convex perturbations of this literal stock.