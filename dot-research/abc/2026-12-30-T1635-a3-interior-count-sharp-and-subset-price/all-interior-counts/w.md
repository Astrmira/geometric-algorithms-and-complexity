# A3. Sharp total-length ratio n+k-1 for every prescribed interior count

## Theorem

Let n>=3 Euclidean planar sites have no three collinear, with exactly k strictly interior sites (0<=k<=n-3). Let L_D be the total length of their full Delaunay triangulation (in general position it is also the unique required exact external-query adjacency graph), and OPT the minimum total length of a strict all-site navigating undirected graph, either plane or unrestricted. Then
```
L_D / OPT <= n+k-1.
```
For every fixed n,k the bound is a sharp supremum, including in the class with all pair distances distinct and no four cocircular. Moreover the same exact supremum holds for the ratio between full exact external-query adjacency length and the optimum undirected graph giving factor lambda for *all* external queries and all starts, for any fixed finite lambda>1, plane or unrestricted.

This strengthens the earlier strict-convex sharp n-1 theorem and covers every intermediate interior parameter (for k=n-3 the factor is 2n-4). It is about full Delaunay/exact-external cost, not the cost of an optimal subset of Delaunay edges or the separate residual no-crossing premium.

## 1. Upper: integrate sharp crossing counts over projections

Let h=n-k be the number of convex hull vertices. A triangulation has T=2n-h-2=n+k-2 bounded triangular faces. For any line missing all vertices, a triangular face has either zero or exactly two edges crossing the line properly. If E is the number of crossing edges and H the number among them on the convex hull boundary, then counting face-edge incidences gives
```
2E-H <= 2T.
```
The convex hull boundary crosses such a line either zero or two times, so E<=T+1=n+k-1. This holds for any triangulation and hence any subgraph thereof, including the full Voronoi-facet adjacency graph even at cocircular degeneracies. The finite exceptional cut positions through a site have measure zero.

For any unit projection direction w and scalar r, count the edges whose endpoint projections straddle r. Integrating their count over r gives the sum of absolute projected edge lengths. It is at most (n+k-1) times the stock's width in direction w, by the line-crossing bound. Integrate over directions with angle theta in [0,pi]. Each fixed edge of length ell contributes integral 2 ell to the absolute projections. For the convex polygon boundary the sum of absolute projected side lengths in direction w is exactly twice the width: its two chains between projection extremes are monotonic in projection. Integrating the polygon sides shows integral of the directional width equals its perimeter P_hull. Therefore
```
2 L_D <= (n+k-1) P_hull.
```
Every site-navigating graph is connected and has cost at least P_hull/2 (double a spanning tree, shortcut repeated vertices, then uncross a Hamiltonian tour to the convex hull circuit, or bound its closed-walk projected variation by twice each hull width). This yields L_D/OPT<=n+k-1. Any graph of finite external-query approximation factor must also navigate each ordered site pair: a different site t in s's closed local cell gives unbounded external loss on the segment approaching t. Thus its optimum cost is at least the connected/site-navigation optimum, giving the same upper for every finite lambda. All these bounds are valid for either plane or unrestricted denominator.

## 2. Unified lower construction

Fix n,k and let m=n-2 be the number of right-cluster sites. Take integer b tending to infinity, M=b^2, N=M+n, epsilon=N^-4. There are two left sites
```
A=(0,0), B=(b,-1)
```
and m right sites with X_i=M+i-1 for i=1,...,m. Put T=X_{k+1} and
```
p_i=(X_i, -epsilon(X_i-T)^2).
```
The right chain is a very shallow strictly concave parabola. Its upper hull chain is A, p_{k+1},p_{k+2},...,p_m: p_{k+1}=(T,0), all earlier right points are strictly below the line A p_{k+1}, and the subsequent chain has strictly decreasing slopes, starting below the zero slope A p_{k+1}. The lower hull is A,B,p_m. To see every earlier right point strictly above segment B p_m, write f(x)=-epsilon(x-T)^2. At X_i<X_m this lower segment has height
```
f(X_m) - (X_m-X_i)(1+f(X_m))/(X_m-b).
```
Here f(X_i)-f(X_m)>=-epsilon n^2, and the second term in magnitude is >=(1-epsilon n^2)/(M+n)>epsilon n^2, since epsilon n^2 <= N^-2. Also A B has negative slope and B p_m positive slope. The upper/lower polygon is thus strict, and exactly p_1,...,p_k are interior. This includes k=0 and k=m-1.

### No monochromatic Delaunay triangle

There are only two left sites, so a monochromatic triangle would consist of three right sites. We show that every such circle strictly contains B. Shift x by T so the right parabola is y=-epsilon x^2. For three right abscissas a,c,d, the circle equation evaluated on this parabola has quartic factorization epsilon^2 product over four roots a,c,d,-(a+c+d), since the cubic coefficient vanishes. Let e_j be their elementary symmetric sums. Their sum is zero, hence e_2=-1/2 times their squared sum <=0. The circle equation is x^2+y^2-2C_x x-2C_y y+C=0, so comparing coefficients gives
```
2C_y=epsilon e_2-1/epsilon,  2C_x=epsilon^2 e_3,  C=epsilon^2 e_4.
```
At B in the shifted coordinates, x_B=b-T has magnitude <N, y_B=-1. The circle power there is
```
x_B^2+1 - epsilon^2 e_3 x_B + epsilon e_2 - 1/epsilon + epsilon^2 e_4.
```
Every root has magnitude <=3N, so |e_3|<=108N^3, |e_4|<=81N^4. The displayed quantity is at most
```
N^2+1+189/N^4-N^4 <0
```
for the chosen large b. Thus B is strictly inside every right-only circumcircle. Since all right triple orientations are nonzero, this containment remains strict under sufficiently small perturbations. With fewer than three right sites the assertion is vacuous.

### General position and the long-edge count

Make an arbitrarily small rational perturbation of all sites, keeping:
- exact convex hull vertex set and all k strictly interior sites;
- strict B-in-circle inequalities for each right-only triple;
- increasing x order A,B,p_1,...,p_m, and every path increment slope within [-2/b,2/b];
- coordinate perturbation magnitudes tending to zero as b grows.

All of these are open strict requirements at the base stock (slopes were already within [-1/b,1/b] for b>=2: the first is -1/b, second at most 1/(M-b), and right slopes are bounded by 2epsilon n). Such rational perturbations can avoid all triple collinearities, quadruple cocircularities, and pair-distance equalities: each forbidden degeneracy is a nonidentically zero polynomial equation in the site coordinates and there are finitely many; the complement is dense open and contains rational points arbitrarily close to the base. This proves existence without relying on a numerical tolerance.

The generic Delaunay triangulation now has T=n+k-2 triangular faces, each mixed (containing at least one left and one right vertex), because the left cluster has size two and B lies inside every right-only circumcircle. A vertical cut between the clusters crosses two hull sides and exactly two edges per triangle by the mixed-label property. Thus its crossing-edge count is exactly T+1=n+k-1. Each such Delaunay edge has x-displacement at least M-b-o(1), yielding
```
L_D >= (n+k-1)(M-b-o(1)).
```

### A cheap strictly navigating and external-approximate path

Buy the path in increasing x order A,B,p_1,...,p_m. It is plane, as its successive edges have disjoint open x intervals. The increment slopes lie within [-2/b,2/b], so their vectors lie in a convex cone of aperture alpha<=2 arctan(2/b), tending to zero. By the preceding narrow-cone path theorem this gives strict progress between all sites and external factor at most sec(alpha), which tends to one. Hence for each prescribed lambda>1 this path is eventually lambda-feasible. Its Manhattan length is at most its x span plus its total vertical variation,
```
L_path <= X_m+2+2epsilon n^2+o(1)=M+O(n+1).
```
Indeed the unperturbed vertical path descends by 1, rises by at most 1 to p_1, and then rises to height zero and falls with total variation <=2epsilon n^2; choose per-point perturbations tending to zero for fixed n. The Euclidean length is no larger. Thus for either strict site navigation or any fixed external lambda>1,
```
L_D / OPT >= L_D / L_path
 >= (n+k-1)(M-b-o(1))/(M+O(n+1)) -> n+k-1.
```
This proves the claimed sharp supremum for each fixed n,k, together with the projection upper bound.

## 3. Exact independent controls

The replay constructs 45 banks with n=3,4,6,9,13,18, each distinct k among 0,floor((n-3)/2),n-3, b=2^8,2^32,2^128. It scales the displayed rational base points to integral coordinates and makes tiny integral jitter in that scale (exact rational perturbations in physical coordinates). It verifies all pair distances distinct, no three collinear, no four cocircular; no accepted result is based solely on the jitter's size. The exact monotone-chain hull confirms precisely right labels 1..k are interior. Every right-only triangle's translated BigInt incircle determinant at B has the strict inside sign. Enumeration of all Delaunay faces by exact incircle determinant finds exactly n+k-2, every face mixed, and precisely n+k-1 distinct crossing edges. The path's slopes, pairwise cone inequality, every strict site row and every target open-disk exclusion inequality for the stated lambda^2 are exact comparisons. Each bank serializes perturbed integer stock with scale, hull, Delaunay faces, rational lower price ratio, and narrow-cone lambda squared. Aggregate: 141,000 incircle comparisons, 6,876 right-only triangle controls, 5,166 strict progress and external halfspace exclusions, 4,764 cone angle comparisons, 555 certified crossing edges. No floating geometry is involved.

Files: A3-Delaunay-full-length-sharp-all-k-replay.js, and under the same prefix `-data-meta.json`, `-data-1.json` through `-data-5.json` (five consecutive arrays of nine cases; attach as "cases" under the metadata object for parsed Node comparison). Dependency: A3-narrow-cone-external-approx-sharp.md for the exact cone theorem, and A1-external-query-local-cell-factor.md for the exact-external facet graph characterization.
