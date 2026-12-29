# Exact positive extension of a noncyclic spherical regular-neighborly family

_C5 construction tool. This gives explicit larger noncyclic complete true Delaunay stocks, not yet a superlinear excess construction._

The preceding radial-weighted-sphere/nonregular package proved (a) arbitrary uniform weighted heights on any affine-GP inscribed stock can be exactly realized by real Euclidean balls after sufficiently small radial motion; (b) literal noncyclic n=8,9 regular complete positive controls; (c) a different freely complete geometric extension to n=19 is nonregular already at n=10 by an exact positive Farkas obstruction. Here we introduce an exact extension test and follow a different strictly regular positive branch to n=15.

## 1. Exact strict admissible height interval for a proposed new sphere direction
Let U_i=d_i(1,u_i), d_i>0, be exact homogeneous rows of n distinct rational unit-sphere points in affine GP. Suppose there are real (rational for construction) heights w_i such that all five-point weighted circuit inequalities for complete pairhood hold strictly: for each five-set, write its affine circuit with positive on its two-site Radon side and negative on its three-site side, and require lambda.w<0. This is the necessary and sufficient weighted complete pair criterion from the preceding note (necessity by applying a strict separating affine-weighted functional to the dependence; sufficiency from a missing pair's two-dimensional strict exclusion halfplanes and Helly, reducing to a 5-point circuit). All old affine GP and all weighted five-minors are uniform.

Propose a new distinct rational unit-sphere point v/d with homogeneous row V=(d,d u_new), and require all old four-candidates plus new remain affine GP. For each old four-set A let M be their 4x4 homogeneous row matrix and D_A=det M !=0. Let alpha_j=det(M with row j replaced by V)/D_A be the coefficients expressing V in the old four-row basis, and beta_j=alpha_j d_j/d its physical affine barycentric coefficients (sum one). All beta_j are nonzero by the new affine GP requirement. All five physical points are extreme by unit-sphere strict convexity, so the unique affine circuit on the old four plus new is 2-versus-3. Written with coefficient +1 at new, it has coefficients −beta_j on the old four. Hence exactly one or exactly two of the beta_j are negative. If one is negative, the new label is on the positive two-side and the required strict inequality is
\[
 w_{\rm new}<\sum_{j\in A}\beta_j w_j.
\]
If two are negative, reverse the circuit orientation to put the two old labels on the positive two-side, so the required inequality is
\[
 w_{\rm new}>\sum_{j\in A}\beta_j w_j.
\]
Thus all new constraints amount to one open real interval: its lower endpoint is the largest interpolated height over the two-negative-beta cases, and its upper endpoint is the smallest over the one-negative-beta cases (an empty side means the respective infinite endpoint). If this interval is nonempty, take a rational height inside it, e.g. its midpoint when finite. Every old requirement persists; every new five-point requirement is satisfied by construction. Therefore the expanded weighted stock has a complete regular true-pair graph, and radial physicalization makes it an exact actual complete Euclidean Delaunay stock. If the interval is empty there is no compatible height with *these fixed old heights*; it is not in general a nonregularity proof for the underlying enlarged stock, since the old heights could be changed. The computation is exact rational arithmetic, without invoking an approximate optimizer.

The preceding radial realization uses p_i=(1+epsilon w_i)u_i with epsilon=1/(10^5 M^6) for M the largest common-row-denominator and denominator-times-height magnitude (include 2). It preserves every affine and augmented weighted five-minor sign. It also preserves all exact weighted trace subsets, not just edges.

## 2. Positive finite noncyclic extension chain
Starting from the certified n=9 regular noncyclic sphere stock from the preceding note, we searched for nearby rational directions of each existing point; the exact interval criterion selected a different branch than the old nonregular extension. We found strictly nonempty intervals for each new direction at n=10,11,12,13,14,15. The exact rational midpoint heights can increase rapidly in bit length; for the frozen controls we replaced each prefix's height vector by a 12-decimal-digit integer-scaled approximation and independently verified every corresponding strict five-circuit inequality exactly by BigInt. No numerical solver output is trusted in the final certificate. Because these compressed height vectors are allowed to differ on old labels, the frozen result is a family of literal independently certified prefixes, not a claim that all frozen rounded heights agree on their common labels. A further extension search at n=16 did not find a compatible point in the tested directions; no impossibility is asserted.

These are genuine affine-noncyclic convex-position stocks: their physical hull degrees lack the two universal hull vertices required by cyclic C(n,3). Their exact complete geometric triangulations are checked independently from the rational base by all affine determinants and all 2/3 circuits, candidate tetrahedra with no forbidden Radon triangle, actual boundary facets, shared-face opposite sides, and six-volume equality. The exact radial point coordinates are then constructed via the universal small epsilon and a common integer scaling. For every physical prefix the replay checks every physical affine-four and lifted-five sign against the exact weighted signs, independently solves every contact equation in the weighted stock and every actual physical monic circumsphere by integer Cramer's rule, compares all contact/noncontact signs, and independently constructs a strict rational sphere inequality for each distinct three-ball trace. The actual true Delaunay tetrahedron list agrees precisely with the independently enumerated complete geometric triangulation.

The verified physical prefix counts are
  n=9 : b2=36, b3=49, t=21
  n=10: b2=45, b3=64, t=28
  n=11: b2=55, b3=81, t=36
  n=12: b2=66, b3=100, t=45
  n=13: b2=78, b3=121, t=55
  n=14: b2=91, b3=144, t=66
  n=15: b2=105,b3=169, t=78.
In particular these are complete true Delaunay graphs of noncyclic affine order type in increasing sizes, and b3=(n−2)^2 exactly. They provide genuine physical bases for seeking positive excess by weighted perturbations without restricting the affine order to the moment curve. The counts do NOT exceed its baseline, and the finite chain is not a proof of an arbitrarily extensible construction.

Totals across the seven physical stocks: {"physicalAffine":4242,"weightedLift":7924,"physicalLift":7924,"contactZero":33936,"power":39620,"triples":728,"strictWitnesses":728,"strictMembership":9296}. The exact complete geometry and physical counts are in summary.json, with all literal rational direction and integer weight parameters in input.json, and fully generated integer physical coordinates in the coordinate shards. The standalone replay regenerates all physical coordinates directly from input, so no large-coordinate shard is needed to run the proof.

Run node replay.js input.json > results.json. The complete geometric and physical trace checks are exact BigInt; no floating point evidence enters the asserted positive controls.
