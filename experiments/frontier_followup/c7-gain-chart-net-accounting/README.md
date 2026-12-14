# C7 exact exchange accounting at the known gain chart

For the fixed 135-site reference and 621 prescribed triples, the
previous near-pole chart plus its specific inversion attains **exactly
22** strict ball traces: 21 old traces, one gain (53,80,107), and 529
old losses. Net change −528. This closes the earlier 599 fixed-grid
rejections with literal rational obstructions, rather than a numerical
rejection or an argument from only one lost trace.

More strongly, on that canonical chart there are **exactly 25** labels
individually feasible as generalized spherical sides (inside, outside,
or halfspace). The three extra labels are (3,30,57), (6,33,60) and
(11,38,65). Thus every single Möbius post-map finite at the sites
has at most 25 strict traces. This does not assert simultaneous
attainment of all 25. The upper bound 25 holds throughout the closed
parameter cube of sup radius 2^-76 around the witness b, while the
fixed inversion still gains (53,80,107). So even allowing exchanges,
that entire neighborhood cannot approach 551. This is not a bound
on other positive charts or arbitrary movements of the sites.

## Exact witnesses and upper bounds

With X0 the reference positions centered at the four-anchor centroid,
write d_i=1+A_i·b. For each of 596 labels in pure.json two supports
are supplied. Their original affine dependency weights c vanish in
sum and first moment. Orient the first support positive for requested
sites, negative for outsiders, and reverse for the second. Under
positive denominators the reweighted c_i d_i preserves these signs,
has zero sum and annihilates X0_i/d_i. A strict ball of the indicated
orientation would force the squared gap Σ c_i ||X0_i||²/d_i negative.
Both checked gaps are strictly positive. An affine separator also
contradicts affine dependence. This rules out both orientations and
hence every Möbius pullback. For sup perturbation e=2^-76 the verifier
checks d_i>2e||A_i||_1 and subtracts the reciprocal error bound
2e||A_i||_1/d_i² termwise in absolute value. It separately checks the
fixed gain sphere with a coordinatewise variation bound U_i on each
projected point, using 2||X_i−C||_1 U_i+3U_i² for squared-distance error.

For each complementary label in generalized.json the exact score
w||X||²−2v·X, with [v_1,v_2,v_3,w] given, is smaller on all three
required sites than on any outsider. w=0 gives a halfspace. The signs
w>0 and w<0 give interior and exterior respectively. On a finite
configuration strict halfspaces also admit strict finite balls.
Exterior sides can individually be inverted at an interior nonsite
point. The pole need not be common across these positive controls.

For the fixed inversion, reconstruct the exact 135 rational images,
translate by the first site and verify the prior 22 reported centers.
The 599 other labels have supports in fixed.json; multiply each row
(point,1,squared norm) by its own positive denominator before computing
cofactors. A signed combination annihilating the first four columns
with nonnegative last column rules out the requested strict ball
without a search bound on centers. In each classification both lists
are checked disjoint and exhaustive against the authenticated roster.
The earlier finite-grid search suggested active constraints only;
the checker does not trust its answers.

Run with prior SITES.json, WITNESS.json, FAST.jsonl and POSITIVE-CENTERS.json
from the affine-anisotropy, positive-projective-counterexample, full-both
and pole-loss packets respectively:

    python -B verify.py /path/SITES.json /path/WITNESS.json /path/FAST.jsonl /path/POSITIVE-CENTERS.json | diff - CHECK.txt
