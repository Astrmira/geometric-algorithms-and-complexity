# Seven-site boundary-edge triangular cap collisions are impossible

This completes the noncollinear cluster case for centers in the relative interior of an edge of the exterior limiting convex hull. The cap theorem `c4-boundary-edge-triangle-cap.md` reduced that case to exactly three inner labels, with leading triangle bottom edge horizontal and inward apex. Here the two-owner crossing graph excludes even that three-label cap when there are four external labels. Exterior labels can themselves coalesce. No new numerical global ratio bound is claimed.

Use the same orientation convention: exterior hull edge line y=0, cluster center c=(0,0), let L denote any outside label with limiting direction along negative x, R along positive x, and U any outside label whose limiting y is positive. At least one of each type exists. The leading cap's bottom-left and bottom-right vertices are labels 0 and 1; its upper apex is 2; the leading triangle is CCW. The actual 0--1 base tends to a horizontal segment direction and the apex remains strictly above that base. The cap theorem showed strict visibility of each U direction at both bottom corners, so both nonhorizontal edge outward normals have positive products with U, while the horizontal bottom edge's outward normal has negative product.

## 1. The actual bottom edge cannot lie below an outside boundary point

Take any R label r and the bottom-left physical label p_0. An empty ellipse through p_0,r cannot have bounded gradient n at p_0 along any subsequence: strict visibility of R would then give a limiting outward support normal at the bottom-left leading vertex with positive x-component, impossible since its normal cone consists of vectors with nonpositive x. Thus ||n|| tends to infinity, and by the cap theorem its normalized gradient tends to upward (its unit outward support normal nu=−n/||n|| tends downward).

Let d=r−p_0, tending to the nonzero rightward displacement. Let w be the unit perpendicular to d chosen tending to upward. Write q=p_1−p_0=alpha d+beta w. The two leading bottom points are horizontally separated in this same rightward direction, so alpha>0, alpha tends to zero, and beta=o(alpha). Emptiness at p_1 and equality at r require

    0 <= n dot q + q^T Q q
       = −alpha d^T Q d + beta n dot w + q^T Q q.

If beta<=0, this right side is strictly negative for sufficiently small scale: n dot w>0, uniform ellipticity makes the first term negative of order alpha, and q^TQq=O(alpha²). Contradiction. Therefore p_1 lies strictly above the chord p_0--r, i.e. orient(0,1,r)<0. For a left external label L apply the identical argument to the bottom-right physical label p_1 and the other bottom label p_0: the far chord points left, n again tends upward after normalization, p_0 lies strictly above that chord, and orient(0,1,L)<0. This reasoning does not assume how fast the far boundary sites approach their limiting edge or how large the empty ellipse becomes.

Hence **every L or R external site lies strictly below the actual line of the bottom edge 0--1**. Every actual chord from an L to an R lies strictly below that line throughout the horizontal extent of the shrinking inner triangle: its endpoints are on opposite sides in x, and the difference of the two affine line heights is positive at both exterior endpoints. The two bottom vertices lie on the higher line and the apex lies strictly above it. Therefore all three mixed orientations orient(i,L,R) are positive (L before R in label order). This conclusion is stronger than the weak limiting sign constraints.

## 2. Same-ray shielding, now using the bounded-gradient apex

The previous radial shielding lemma in `c4-seven-interior-collinear.md` used a bounded-gradient inner label. Here label 2, the non-bottom apex, has bounded ellipse gradients for all remote endpoints by the cap theorem. So the identical radial shielding proof applies:

* two external sites with distinct limiting centers on the same ray from c are impossible (the nearer is strictly inside the limiting ellipse through the apex and the farther);
* if two external labels share a limiting center on some ray, their unit mutual separation cannot have a subsequence parallel to that ray (otherwise the farther one cannot have an empty ellipse to the apex, by the strictly positive radial gradient at the far endpoint, and arbitrarily small radial separation toward c places the nearer label strictly inside).

Consequently for any two same-sector U labels, or any two L labels or two R labels, the unit direction of their joining line, after a subsequence, has a limiting line that does not pass through c. For distinct nonparallel limiting directions the same conclusion is immediate; if the centers coincide, it follows from the nonradial split just proved. The normalized signed height of c relative to the external line is strictly nonzero. Therefore the three actual inner labels have the same mixed orientation sign against that pair for sufficiently small t. This covers arbitrary relative rates of disappearance of all segment lengths.

If two external labels both lie in the L direction sector (analogously R), their limiting centers must coincide on that ray. The normalized line through them has nonzero signed height at c. Any outside site on the opposite boundary ray R lies strictly on the same side of that normalized limiting line as c, since the vectors from the repeated left limiting center to c and to the right limiting center are positive multiples. Their mixed pair signs at the three inner labels and orientation sign at the opposite boundary site are therefore identical at sufficiently small scales.

## 3. Only twelve crossing words

With four outside physical labels there are, up to reflecting left and right, two type patterns:

    (L,L,R,U) or (L,R,U,U)

for labels 3,4,5,6 respectively. Reflection and relabeling preserve the two-owner crossing question; the three inner labels are always restored to CCW bottom-left, bottom-right, apex order.

The pure inner triple orientation 012 is positive. The mixed two-inner triple table is fixed by the leading cap plus section 1:

* pair 01 has negative sign against L or R, positive against U;
* for pairs 02 and 12, both signs are positive against L and both negative against R (leading y-height difference);
* against U, pair 02 is positive and pair 12 negative, by strict side-edge visibility from the cap theorem.

For one-inner / two-outer triples, encode the three signs of pair ab as a bitmask W_ab (bit i is orient(i,a,b)>0), and list pairs in lexicographic order 34,35,36,45,46,56. L-R pairs have W=7 by section 1; L-U pairs have W=0, R-U pairs W=7 by strict limiting cross products of the directions. Repeated type pairs have W in {0,7} by section 2. The exterior triple signs T are in order 345,346,356,456.

In the L,L,R,U pattern, the only free choices are W_34=0 or 7 and sign T_346=±1. The triple 345 has the same sign as W_34 (same line, opposite boundary label), and triples 356,456 are positive because each is L,R,U in that order with c strictly between the limiting L and R. Thus exactly these four conservative words can occur:

    W=(w,7,0,7,0,7), T=(2[w=7]−1,t,+1,+1), w∈{0,7}, t∈{−1,+1}.

In the L,R,U,U pattern one has W_56=0 or 7; exterior triples 345,346 are positive, and triples 356,456 may initially be either sign. The eight conservative words are

    W=(7,0,0,7,7,w), T=(+1,+1,t1,t2), w∈{0,7}, t1,t2∈{−1,+1}.

The integer crossing-graph replay computes all 21 site-pair vertices and completely checks these 12 words. Every word in the first group has an explicit odd five-cycle; six of the eight words in the second group also have one. The only two possible bipartite words left are

    (w,t1,t2)=(0,+1,+1) or (7,−1,−1).

Both are physically impossible. The normalized limiting line through the two U labels has **strictly nonzero signed height at c**, as proved in section 2. These two bipartite words require both L and R actual sites to have the sign opposite to all three inner sites with respect to that line. At the limit, the two external signed heights may become zero, but both are still weakly opposite to the strict signed height of c. Since c is strictly inside the segment between the limiting L and R centers, its signed height is a positive convex combination of those two heights. This is impossible even allowing one or both external heights to vanish. Thus the two formal bipartite words cannot arise.

## 4. Result and exact replay

Run `python3 c4-seven-boundary-edge-cap-replay.py`. It recovers all 12 words with direct integer orientation signs, obtains ten explicit odd five-cycles, and verifies every cycle edge is a proper crossing. The two remaining words are precisely the impossible signed-height words above. Results are in `c4-seven-boundary-edge-cap-result.json`. An independent JavaScript scan using a broader chart and later applying the cap-base and same-ray orientation restrictions produced the identical two residual words before the analytic convexity contradiction.

Together with the pure cap theorem this excludes every full-dimensional first-scale collision cluster at a center in the relative interior of an edge of the two-dimensional exterior limiting convex hull in a seven-site bounded-ratio two-owner cover. Actual hull-vertex centers, leading collinear clusters, and collinear exterior hulls remain distinct open degeneration cases.
