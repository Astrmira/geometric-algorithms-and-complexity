# All three missing-request insiders cannot jointly repair the strict 48 roster

## Statement

Use the same literal rational 21-point strict 48 stock in cert.txt and zero-based Latin roster Q_(7i+j)={i,7+j,14+(4(i+j) mod 7)}. Missing Q_27={3,13,15}. We have already proved that this stock cannot be repaired by changing any one or any pair of point positions. The present theorem concerns the especially natural third possibility:

**Even allowing the three missing-request insiders A_3=3, B_6=13, C_1=15 to move jointly, arbitrarily anywhere in R^3, while all other 18 physical points are fixed, does not realize all 49 strict ordinary-ball requests.**

The scope is this particular triple of this bank, not every triple of sites and not a global bound on the roster. The literal 432 signed dependency support inventory allows 242 possible size-three hitting sets (190 containing 15 and 52 not containing 15). The theorem excludes one of those 242.

## Cone criterion and charts

For the 18 fixed sites, take the 49 pointed cones K_Q of sphere powers f_v(x)=a||x||^2+b·x+d, a>=0, with fixed inside signs nonpositive and fixed outside signs nonnegative. Exactly enumerate all rank-four active constraints among 19 hyperplanes, by primitive signed cofactor normals. There are 3,876 four-tuples, 492 distinct retained rays and 658 ray memberships. Exact checking verifies that every enumerated four-tuple has rank four and exactly four zero constraint evaluations; in particular the fixed physical points affinely span, the cones are pointed, and rays exhaust all extrema. The sum of all compatible rays is strictly signed on the fixed labels and has a>0 for each query. Their compact level section under sum of all defining nonnegative functionals is a bounded polytope, so every cone vector is a nonnegative combination of these rays.

For three candidate positions x_1,x_2,x_3, let sigma_i=-1 for membership in Q, +1 otherwise. Project each compatible ray to (sigma_1 f_v(x_1),sigma_2 f_v(x_2),sigma_3 f_v(x_3)). A strict ball exists iff a nonnegative combination of these projected vectors has all coordinates positive: necessity by ray decomposition, sufficiency by adding a tiny strictly fixed-compatible ray sum to restore all fixed strict signs and a>0 without losing any strict moving sign, then scaling to a monic power. Even when all three desired labels move, at least one of their values is strictly negative, so the radius squared is genuinely positive.

Use the same two compact coordinate charts for arbitrary actual x: either z=x when ||x||<=1, or z=x/||x||^2 for ||x||>=1. In the inverse chart the power sign equals that of d||z||^2+b·z+a, since this equals ||z||^2 f_v(x) at nonzero z. Overcover chart 1 also at the artificial z=0, and retain the common ||z||=1 boundary. Hence the eight chart products of three closed unit cubes cover all finite real positions. Exact minimum-norm tests may reject boxes with min||z||^2>1. No artificial z=0 or boundary is used affirmatively.

For every closed cube and desired sign, evaluate exact maximum of the signed transformed separable quadratic by endpoints and (when concave and present) the stationary point. As in the two-site proof, scale the bound by e² max(1,4|a|)max(1,4|d|), where e is that box's common integer denominator. All coordinate scaling is independent of the ray, and the ray-specific factor is the same positive scalar for all three coordinates, even with different charts. Taking coordinate-wise upper bounds enlarges the projected cone feasibility; if this enlarged cone misses the strict positive orthant, the entire closed product box is impossible. The integer formula in check.py uses exact signed extrema, including concave inverse-chart powers.

## Exact three-dimensional dual control

A necessary condition for three positive coordinates is positive feasibility of every two-coordinate projection of the same ray cone. The two-dimensional determinant criterion (or equivalent nonnegative functional interval test) therefore cheaply rejects many product boxes. Every failed two-coordinate projection is independently verified with the exact dual interval test.

For the truly three-dimensional condition, a sufficient certificate of impossibility is a nonzero vector lambda∈R^3_{\ge0} with lambda·p<=0 for every projected upper-bound ray p. A vector with three strictly positive coordinates would give strictly positive scalar product with such lambda; hence no nonnegative ray combination can do so. The alternative separation theorem also shows this certificate exists whenever the cone misses the strict orthant, but only its explicitly verified sufficient direction is needed for our calculation.

Normalize the dual vector's coordinate sum to one, yielding an ordinary simplex triangle, and intersect its polygon successively with each linear half-plane lambda·p<=0. Work with integer projective barycentric vertices and normalize by positive gcd. When edge endpoints P,Q have scalar evaluations t,s with opposite signs, the new boundary point is |s|P+|t|Q, since it has zero scalar evaluation and is a positive projective combination of the two endpoints. Retain vertices with evaluation <=0. Duplicate normalized vertices may be removed, and closed degenerate segment/point intersections are retained. This is exact half-plane clipping, including zeros. On a reported rejection, the code extracts a nonzero nonnegative vertex of the remaining dual polygon and verifies ALL original row inequalities for that vector independently. Thus any mistaken failure to find a dual certificate could only result in fewer boxes rejected, never in an unverified exclusion.

## Exhaustive nine-dimensional cover

As before, for each site and each chart, independently octree-partition the root cube to depth 3; reject when outside the unit ball or any query's ray list has no strictly usable sign. The retained cubes cover every potentially feasible coordinate. Exact total rejected plus retained volume fraction is one.

Form all Cartesian products of the retained three-site depth-3 cubes for each of eight chart products. At a product box reject if a site cube is outside the unit ball, any query's two-coordinate projection has no strictly positive vector combination, or any query supplies a verified three-coordinate dual certificate. Otherwise split the largest-side cube of the three in all three coordinates, yielding eight closed product children covering their parent; recurse. A safety ceiling raises an unresolved exception rather than treating unresolved boxes as excluded. At successful exhaustion the total leaf volume exactly equals the initial union-of-product-root volume; every box was rejected by a validated condition. The algorithm covers an entire continuous nine-dimensional search, rather than testing finitely many point placements.

For the three original insiders, the first site's inverse-chart coarse region is empty, and the other four potentially nonempty chart products are exhausted as follows:

| charts | joint boxes | rejected leaves | genuinely 3-coordinate rejection | maximum total depth |
|---|---:|---:|---:|---:|
| 000 | 105432 | 92378 | 807 | 21 |
| 001 | 41324 | 36246 | 623 | 19 |
| 010 | 37288 | 32702 | 1133 | 18 |
| 011 | 36204 | 31731 | 134 | 20 |

Totals 220,248 product boxes, 193,057 rejected leaves, with 2,697 genuinely three-coordinate dual rejections. The four empty-chart cases contribute no boxes. Coarse and full volume equalities are exact. The upper-bound ray scaling, nonnegative dual vector checks, and continuous chart/box coverage ensure that no strict configuration is lost. This proves the stated three-insider theorem. No conclusion for other triples follows.

## Reproduction

Run python3 check.py, reading stock from cert.txt. It reconstructs the same 432 signed baseline conflicts and exact cone rays, half-plane clipping and all octree partitions. The final DONE JSON line contains all eight chart-product counts, per-query failure histograms, and exact leaf-depth distributions. The program accepts a different size-three hitting set as comma-separated indices, but no theorem is claimed unless that run exhausts all products. The only default triple is 3,13,15. All geometry uses integer or Fraction arithmetic.
