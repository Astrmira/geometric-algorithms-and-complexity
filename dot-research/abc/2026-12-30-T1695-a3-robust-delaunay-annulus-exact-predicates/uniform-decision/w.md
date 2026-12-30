# A3. Uniform annulus / cocircularity feasibility by exact boundary-line clipping

## Statement

For a finite rational planar stock P with n>=2 distinct sites, and a given nonnegative rational width s, decide whether some Euclidean annulus of width at most s contains all sites (arbitrary center, nonnegative inner radius). Equivalently, is there a finite center c with
```
W(c)=max_i ||c-p_i|| - min_i ||c-p_i|| <= s?
```
This admits an elementary exact O(n^4) real-arithmetic/comparison decision algorithm, using only rational operations, linear interval clipping and quadratic minimization. A positive decision yields a rational center. The method distinguishes actual finite attainment from an infimum only at infinity. With s=2 delta it decides precisely the equal-weight four-site cocircular-perturbation condition in the preceding robust plane exact-Delaunay theorem, provided delta is inside the stable order cell (the adjusted sites are then distinct and noncollinear). No general weighted-annulus optimization is claimed here.

## 1. Nearest/farthest cells

Fix distinct farthest site p_i and nearest site p_j. The set P_ij of centers satisfying these weak comparisons against every other site is a closed convex polyhedron defined by at most 2n-2 affine halfplanes (distance squares cancel the quadratic center term). On it,
```
W(c)=||c-p_i||-||c-p_j|| >=0.
```
These polyhedra cover the plane, with ties permitted; if every distance is equal, any distinct pair qualifies. Each nonempty cell is a proper subset of the plane because p_i,p_j are distinct.

We prove a key reduction: if a cell contains any feasible c with W(c)<=s, then some finite center on the cell's boundary is feasible as well. Lower-dimensional cells are already contained in boundary lines, so consider an interior point c of a two-dimensional cell. If c=p_j or W(c)=||p_i-p_j||, every cell point satisfies W<=this last value by the triangle inequality, so choose any boundary point. Otherwise let v=(c-p_j)/||c-p_j|| and follow the ray farther from p_j, q=p_j+t v, t>=||c-p_j||. As long as this remains in the same cell, the distance difference is nonincreasing:
```
W(p_j+t v)=||t v-(p_i-p_j)||-t,
```
and triangle inequality gives the monotonicity directly. If it ever exits the cell, the first boundary point is feasible.

If the ray stays in the cell forever, v is a recession direction and the limit is L(v)=(p_j-p_i).v (unit v). This limit is strictly less than W(c) except in the previously handled max-distance collinear case. Indeed if p_i-p_j is not parallel to v, its nonzero perpendicular component gives ||t v-(p_i-p_j)||>|t-(p_i-p_j).v|, so W(c)>L(v). If parallel and L is negative, such a ray contradicts W>=0; if positive, W attains the full site separation. Consequently the recession case here has L(v)<W(c)<=s.

For every unit recession direction w, the same limit L(w) is nonnegative, as a ray beginning at any feasible center remains inside the cell. The recession cone of a proper planar polyhedron is a wedge, halfplane, line, ray or {0}. A nonnegative linear functional on its unit angular arc attains its minimum at an extreme direction: the restriction is a cosine with second derivative equal to minus its nonnegative value, hence concave on the arc. For the line/ray cases test the corresponding directions. Thus an extreme recession direction w satisfies L(w)<=L(v)<s. There exists a boundary ray with direction w: among rows whose normal has zero dot product with w, constrain the coordinate perpendicular to w and choose a finite endpoint of their allowed interval (at least one nonzero such row exists at an extreme direction); then move far enough in direction w to satisfy all remaining rows whose dot product with w is negative. This gives a cell boundary ray. Along it W tends to L(w)<s, so a sufficiently far *finite boundary point* is feasible. This proves the reduction, including the case where an annulus infimum is never attained (then equality at that unattained width does not produce a feasible point).

## 2. Boundary decisions by rational quadratic minimization

For each affine constraint line v.c=b of P_ij, parametrize c=o+t d, where o=v b/||v||^2 and d is a nonzero perpendicular vector. Clip this line against every cell inequality using a rational one-dimensional linear scan. If nonempty it yields a closed interval I, possibly a point, ray or whole line; infinite endpoints are allowed. The corresponding squared distances
```
A(t)=||o+t d-p_i||^2, B(t)=||o+t d-p_j||^2
```
are quadratic with equal leading coefficient ||d||^2. The width condition sqrt(A)-sqrt(B)<=s is exactly
```
L(t)=A(t)-B(t)-s^2 <=0
OR
L(t)^2-4s^2 B(t) <=0.
```
Indeed if L<=0 it holds without further tests; otherwise square the positive inequality L<=2s sqrt(B). L is affine, so the second polynomial is quadratic. A rational linear or quadratic polynomial has nonpositive values in closed interval I exactly when its minimum is <=0 or it is unbounded below there. Evaluate the finite interval endpoint(s), the clamped vertex for an upward quadratic, the direction of unbounded decrease for a linear or downward quadratic, and the constant case. All comparisons are rational. For unbounded decrease a finite rational witness can be chosen by a sufficiently large coefficient-based rational parameter (or repeated doubling; bit time is polynomial). Every accepted finite center is rational, and a minimum/maximum radius interval for it follows from its actual distances. The two polyhedral support-line decisions are equivalent to the width condition, so the boundary reduction proves exact correctness.

There are O(n^2) ordered cells, O(n) candidate boundary lines each and O(n) clipping operations per line. All remaining decisions are constant-size. Thus the stated O(n^4) real-arithmetic bound (and polynomial bit time with rational inputs) holds for decision. One or zero sites are trivial.

The same reduction gives a finite algebraic *infimum* characterization: along each clipped line, check finite endpoints, distance-zero points (if any), stationary roots of
```
(A')^2 B - (B')^2 A = 0,
```
whose degree is at most two because degrees four and three cancel for the equal leading coefficients, and limits along unbounded rays. Extraneous roots from squaring are harmless if actual width values are compared, since they are still actual candidates. If the stationary polynomial is identically zero, away from distance-zero/derivative-zero cuts the derivatives are either equal (constant difference) or opposite in sign (monotone until a derivative zero); endpoints, the derivative-zero cuts and infinity limits suffice. Boundary rays realize the minimum recession value. This yields the exact infimum as the least of finitely many algebraic expressions of bounded degree, with attainment decided by the boundary test above. The companion replay implements the rational-threshold decision, not a general cross-radical exact minimizer comparator.

## 3. Relation to four-site robust perturbations

For common movement radius delta, a circle through adjusted endpoints of every site exists exactly when its own center has max distance minus min distance at most 2 delta (take a radius in the intersection of their radial intervals). For delta below the order-type degeneration radius, disjointness and noncollinearity ensure the chosen adjusted points form a genuine positive-radius circumcircle, so this decision is exactly the local annulus feasibility predicate from the robust-Delaunay theorem. In a degenerate stock outside that order cell, the decision still concerns a finite containing annulus but does not by itself promise distinct adjusted sites. In particular four distinct collinear points have infimum width zero at infinity, but no finite zero-width annulus; every positive width is feasible. The algorithm treats that endpoint correctly.

## 4. Exact controls

The replay has 73 rational threshold banks: five analytic axis diamonds (including a-b=2^-128) tested below, exactly at, and above their minimum width a-b; rectangle, three-site, noncyclic-four and collinear endpoint degeneracies; and 50 arbitrary four-site stocks at rational thresholds. It evaluates the actual width condition at every rational returned center, independently of the clipped cell inequalities. For the random stocks an additional 6,000 independently sampled rational centers test that any feasible sampled center is recognized by the exact decision. All 73 results agree with their analytic/endpoint expectations where prescribed. Aggregate: 412 ordered cell attempts, 2,333 clipped-line attempts, 881 nonempty line intervals, 1,754 polynomial minimization tests, 45 feasible threshold outcomes. The collinear zero-width decision is negative, tiny positive widths have rational finite witnesses. No floating angles or square roots occur. The proof establishes the universal rational decision, and the sample-center tests are only finite controls.

Files: A3-uniform-annulus-width-exact-decision-replay.js and A3-uniform-annulus-width-exact-decision-data.json.
