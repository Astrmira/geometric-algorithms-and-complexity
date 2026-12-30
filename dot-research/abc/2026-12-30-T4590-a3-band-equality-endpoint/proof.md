# A3: rigid exact band endpoint and matching reduction at squared-norm spread h²/2

## 1. Statement

Let P⊂R² be distinct true Euclidean sites, h=min_{x≠y}||x−y||>0, and suppose
    max_P ||x||² − min_P ||x||² = h²/2.
This is the isotropic equality endpoint of the preceding sharp off-level band navigation theorem. All points are exposed vertices by that theorem's positive linear functional lower bound. Thus (for at least three points) they are in strictly convex position, and the original Euclidean distance matrix has strict Kalmanson four-point inequalities.

The boundary cycle may fail strict site navigation at this endpoint; the real four-point tie obstruction in the earlier band packet demonstrates this. Nevertheless all such failures have a RIGID classification, and the original unrestricted all-rows optimization still reduces to a single weighted matching after forced edges, even though the strict circular quasiconcavity from the previous no-crossing theorem may fail.

Let b=min_P||x||. A failure of strict circular quasiconcavity means four distinct cyclic sites target p and outer-middle-outer u,x,v satisfying
    ||x−p|| ≤ min(||u−p||,||v−p||).
Such a failure is possible only when p,x are antipodal sites on the inner circle of radius b and u,v are the uniquely determined two outer-circle satellites of x described below:
    x=(0,−b), p=(0,b),
    u,v=(±sqrt(h²−(h²/(4b))²), −b+h²/(4b))
after rotation of coordinates. They have squared norm b²+h²/2 and distance h to x; all three distances to p equal 2b. They are the ACTUAL two cyclic neighbors of x in the full stock. If b=h/2, these four points are the entire stock. Otherwise for each such target p, ALL other sites are strictly closer to p than this three-point plateau. No different quasiconcavity failures for this target can occur.

For n≥5, declare x exceptional if it is the middle site of any such failure. Each exceptional x has exactly one exceptional target, its antipode p; its two adjacent marks are already paid by forced edges, and it needs at most the single residual row x→p. Every other source is handled by its two adjacent marks as usual. All nearest-forced edges are rim edges; after buying them and removing already paid marks/exceptional rows, EVERY site has at most one remaining required mark. Thus every physical residual edge covers at most two remaining marks, so the exact unrestricted optimization is a single maximum-saving matching as in the preceding packets.

We do not prove C=U at this equality endpoint for n≥5 here. Below the endpoint it follows from the hereditary boundary navigation theorem. The endpoint matching theorem remains an exact result despite the exceptional rows, not an assertion that the actual hull cycle navigates.

## 2. Equality conditions force one antipodal pattern

The earlier isotropic band proof applied to each source x uses the linear functional H_x(y−x)=−x·(y−x). Write f(y)=||y||²/2, δ=h²/4, δ_+(x)=max f−f(x), δ_−(x)=f(x)−min f. For any site chord Δ_y=y−x, the exact quadratic identity gives
    H_x(Δ_y) = ||Δ_y||²/2 − (f(y)−f(x)).
The source-dependent curvature bounds are
    (1/2−δ_+(x)/h²)||Δ_y||² ≤ H_x(Δ_y)
                              ≤ (1/2+δ_−(x)/h²)||Δ_y||².
The effective source ratio is
    K_x=(1+2δ_−(x)/h²)/(1−2δ_+(x)/h²) ≤2,
with equality if and only if f(x)=min f. (The fraction strictly increases with δ_+ on [0,h²/4].)

Suppose p,u,x,v in cyclic order violate strict quasiconcavity as above. On that actual four-site convex quadrilateral, the hull edges at x go to u,v, and p−x lies in the interior of their positive cone (strict convexity, since p is opposite). Write p−x=α_u(u−x)+α_v(v−x) with α_u,α_v>0. No strict distance progress to p gives
    Σ α_y ||y−x||² ≥ 2||p−x||².
The band positive-cone bound from the preceding theorem gives
    Σ α_y ||y−x||² ≤ K_x||p−x||² ≤2||p−x||².
Thus all these inequalities are equality, K_x=2 and x has min norm b.

Equality on the upper H_x bound for target p gives f(p)=f(x), since δ_−(x)=0. Equality on the lower H_x bound for EACH positively used edge to u,v yields both f(y)−f(x)=δ and ||y−x||²=h²: the slack terms δ−[f(y)−f(x)] and (δ/h²)(||y−x||²−h²) are individually nonnegative and δ>0. Equality of the weighted sum of nonpositive progress quantities (both coefficients positive) also forces each distance tie to p. This uses the actual GLOBAL h and δ, so applies to every quadruple even if its own minimum separation or band width would otherwise differ.

The points u,v are distinct intersections of the circle centered at 0 of squared radius b²+h²/2 and the circle centered at x of radius h. The radius b cannot be zero: then any other site has norm at most h/√2<h. Their perpendicular bisector is the line through 0,x. Since p is equidistant from u,v and of the same norm b as x, with p≠x, we must have p=−x. In coordinates x=(0,−b), p=(0,b), the displacement y−x of either satellite has vertical component h²/(4b) (from norm difference h²/2), and transverse component ±sqrt(h²−(h²/(4b))²). Thus the stated pattern is necessary and UNIQUE for a given x. Conversely any such four actual sites exhibit the displayed strict Q violation, because their two distances to p tie with x's.

## 3. The satellites are immediate neighbors; complete target-row shape

The stock contains x,p and both satellites, so 0 is strictly inside their true convex quadrilateral (the two diagonals meet inside), hence inside the full hull. Its cyclic order is the polar order about 0. Let y be one satellite at angular deviation θ>0 from x, on either side; its radius is R=√(b²+h²/2). For a station of radius r∈[b,R] with polar angle 0<φ<θ on that side, its squared distance to x is
    b²+r²−2br cos φ < b²+R²−2bR cos θ = h².
Indeed the expression is strictly increasing in angle 0<φ<π and nondecreasing in r≥b. Thus no such station can exist by the definition of h. Two distinct stations cannot lie on the same ray from interior point 0 of a strictly convex vertex stock (the nearer would not be exposed). Hence the satellites are precisely the immediate cyclic neighbors of x.

As ||p−x||=2b≥h, b≥h/2. If b=h/2, for any site w distinct from x,p, the minimum of squared distances to these two poles must be at least h². In the displayed coordinates
    min(||w−x||²,||w−p||²)
      = ||w||²+b²−2b|w_z|
      ≤ h²−h|w_z|,
because ||w||²≤b²+h²/2=3h²/4. Equality forces w_z=0 and ||w||²=3h²/4, so w is exactly one of the two satellites. Thus only the four pattern points exist in this case.

If b>h/2, fix a target p in a failure and its unique antipode x. Every other site w not among {p,x,u,v} has distance to p STRICTLY less than 2b. For otherwise cut the order at p: select w on its side of x and the satellite on the other side of x; together with x this violates strict Q. The classification above would force w itself to be a satellite, contradiction. Thus the two satellites and x form the only equal-maximum plateau in this target row, and are consecutive. Every triple violation with middle x has the satellites as its outer points; there are no violations elsewhere. A target not belonging to any failure has a strict circularly quasiconcave row as in the preceding theorem. In particular all rows satisfy the NON-STRICT quasiconcavity d(t,middle)≥min(d(t,outer1),d(t,outer2)): any counterexample even with strict reverse would be one of the classified ties.

## 4. Nearest edges and one residual demand per site

For n≥5, each nearest-other-site to any target t is an adjacent rim label. If a nonadjacent v were nearest, using the two immediate cyclic neighbors of t as the outer labels would give a strict-Q failure with middle v. By classification t would be its antipodal p, and v would be one of the maximum plateau labels at distance 2b; because n≥5, some other site exists strictly closer to t, contradiction. Thus all forced nearest edges are rim, and each source has at least one adjacent mark paid.

If x is exceptional, its two neighbors are exactly the satellites at distance h, so both edges are forced (global h is the smallest possible chord). Its exceptional row x→p is unpaid by these adjacent helpers because both are tied at the same distance 2b. Every other potential helper except these two is strictly closer to p than x by §3, so any nonneighbor incident chord pays the exceptional row.

To see that all rows reduce as stated, recall for convex positions the strict improvement set of any fixed s,u is a contiguous interval in the order cut at s (bisector halfplane intersection). If helpers covering the two adjacent marks fail at some intermediate target t, choose the helper a covering the first and helper b covering the last; because their intervals omit t, a precedes t and b follows t. In the order cut at t, b,s,a are in order and violate strict Q:
    d(t,s) ≤ min(d(t,a),d(t,b)).
Thus s must be an exceptional source and t its unique antipode p. There can be no other unserved row when the two marks and, if present, the exceptional row are covered.

After buying forced edges and removing paid demands:
- a nonexceptional source has at most one unpaid adjacent mark;
- an exceptional source has both adjacent marks already paid and at most its one antipodal row unpaid.
So at most one residual required mark/row per vertex remains. Every edge can pay at most two such rows, one at each endpoint, even though an exceptional row is not an adjacent-direction mark.

The same exact maximum-saving matching proof from the previous packet applies: compute cheapest single edges c_m and cheapest common edges c_mn for residual required marks/rows, and subtract maximum sum of pair savings c_m+c_n−c_mn from Σ c_m. Any matched solution expands to actual edges, and conversely assigning each paid row to an optimum gives a partition into singles/pairs. This applies to arbitrary nonnegative rational prices or exact real length arithmetic, with the same bit-comparison caveat as before. The four-site b=h/2 degenerate endpoint count is trivially finite (and the original monograph's C=U through five sites already covers it separately).

For n≥5 the new exceptional row has no fixed CW/CCW assigned orientation. Thus one cannot simply apply the previous same/opposite-orientation crossing argument to it. We deliberately leave the equality C=U at this band endpoint unclaimed.

## 5. Independent exact controls

The replay constructs actual rational inner-circle poles and outer-circle satellites from rational sine/cosine, adds actual rational points on either circle subject to the exact global h-separation constraint, and also places multiple rotated exceptional quartets in one stock. It verifies the actual band ratio, strictly convex order, every quadruple violating strict Q and its exact antipodal/satellite identities, the full nearest-rim/mark classification, and every subset of incident helpers against the marks-plus-exceptional-row equivalence. Weighted matching on remaining rows is compared with independent complete ordered-row optimization for small genuine stocks. No finite no-crossing search is used to assert the open equality at this endpoint.


Exact replay: 36 stocks, 24 with multiple exceptional sources, 7,440 ordered triple checks, 60 strict-Q failures and exceptional sources, 26,880 incident helper subsets, 186 forced edges, 215 residual marks, 72 independent complete-row versus matching exact price comparisons; 33,330 assertions. The two integer price controls per stock include a scaled floor-square-root length proxy and a non-geometric arbitrary cost: the theorem itself is valid for exact Euclidean lengths and the controls do not claim equality with plane price.
