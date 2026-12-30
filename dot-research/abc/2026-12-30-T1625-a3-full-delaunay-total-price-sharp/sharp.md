# A3. Sharp finite-size total-length loss of the full Delaunay/external-exact graph

## Theorem

For n>=3 distinct Euclidean planar sites in strictly convex position, let L_D be the total Euclidean length of the Delaunay graph (the required full-facet graph for exact external-query navigation, or any Delaunay triangulation in general position). Let OPT be the minimum total length of an undirected graph strictly navigating all ordered pairs of database sites, either with or without the no-crossing requirement. Then
```
L_D / OPT <= n-1.
```
For every fixed n this upper bound is a sharp supremum, even on stocks with all pair distances distinct, no three collinear and no four cocircular, whose optimal comparison graph may be taken plane. Thus the universal total-price loss of restricting to the full Delaunay graph is not merely unbounded over n: its exact worst finite-size factor is n-1, asymptotically linear with leading coefficient one. The claim concerns the full graph required for exact external-query navigation, not an optimal subset of Delaunay edges used only for site navigation, and not the previously studied residual extra-edge price.

## Upper bound

Every site-navigating graph is connected, since one can follow strict progress to any fixed target. Its total edge length is at least the diameter Delta of the stock (a path joining two diameter sites has length at least Delta). Its total edge length is also at least half the perimeter P_hull of the convex polygon: double a spanning tree of the graph to obtain a closed walk visiting all vertices, of length at most twice the graph cost. By repeatedly bypassing repeated vertices with triangle inequality one obtains a Hamiltonian tour no longer than this walk. On strictly convex vertices, crossing edges of a tour can be uncrossed by a two-edge reversal, strictly reducing length; the only noncrossing Hamiltonian cyclic order is the boundary order. Hence P_hull<=2 OPT. This reasoning does not assume the navigating graph is plane.

The Delaunay triangulation consists of all hull sides and at most n-3 interior chords, each of length at most Delta. Therefore
```
L_D <= P_hull+(n-3)Delta <= 2 OPT+(n-3)OPT=(n-1)OPT.
```
For a degenerate Delaunay complex, the full Voronoi-facet adjacency graph is a subgraph of a Delaunay triangulation, so the bound for that required adjacency graph follows as well. The n=2 case has the lone edge and factor one.

## Parabolic all-distinct-distance extremizing family

Fix n and choose an integer M arbitrarily large. Set
```
X_0=0, X_i=M+i-1 for 1<=i<=n-1,
L=(M+n)^3,
p_i=(L X_i,X_i^2).
```
These n sites are in strict convex position because the graph of the strictly convex parabola has positive consecutive triple orientations, and all increasing triple orientations are positive. There are no three collinear. Both coordinates increase strictly. Thus buying just the path in increasing index order gives strict progress for every ordered source/target pair (toward a larger or smaller target, both absolute coordinate differences decrease at the next adjacent site), and the path is a plane boundary chain. Its total length is at most the sum of its positive coordinate increments,
```
OPT <= L X_{n-1}+X_{n-1}^2.
```
This holds for both unrestricted and plane optimum. The construction does not assert that this path is the unique length optimum.

For any triple a<b<c of its X coordinates, plug the parabola into the algebraic equation of its circumcircle. The resulting quartic has leading coefficient one and zero cubic coefficient:
```
X^4+(L^2-2 center_y)X^2-2L center_x X+constant
=(X-a)(X-b)(X-c)(X+a+b+c).
```
The fourth root is d=-(a+b+c)<0, since a>=0 and b,c>0. The expression is negative exactly on (d,a) and (b,c), which is exactly the circle interior. Hence the circle is empty of other stock points iff a=X_0 and b,c are consecutive in the stock. In particular no four are cocircular. The Delaunay triangulation is precisely the fan with all n-1 rays from p_0 and all remaining consecutive hull sides. Each ray from p_0 to p_i has length at least L X_i, so
```
L_D >= L sum_{i=1}^{n-1} X_i >= (n-1)L M.
L_D/OPT >= (n-1)M / (M+n-2+(M+n-2)^2/L) -> n-1
```
as M grows with n fixed. By the universal upper bound this yields the exact stated supremum.

All pair distances are distinct, not just the circle signs. The squared distance for i<j is
```
(X_j-X_i)^2 [L^2+(X_i+X_j)^2].
```
If the integer coordinate differences differ, the leading L^2(Delta X)^2 terms differ by at least L^2, whereas every remaining term is at most 4(M+n)^4 < L^2 for M+n>2. Thus their order cannot tie. If the coordinate differences agree, the coordinate sums differ for distinct unordered pairs; their positive squared sums separate the distances. This verifies general position with respect to all distance ties as well.

## Exact replay

The independent replay constructs the integer-coordinate stocks for n=3,4,5,8,13,20 and M=2^h with h=8,16,64,256. It enumerates every triple and tests all other sites by the exact translated 3x3 incircle determinant, independently comparing its sign to the four-root factorization. Every empty triple is exactly one fan triangle; their union has 2n-3 edges and all predicted rays. It also verifies every ordered path-progress row, no pair-distance equality, positive triple orientations and rigorous rational lower ratios from the coordinate length bounds. Across 24 banks: 1,260 distinct distance-pair entries, 2,520 strict ordered rows, 5,988 triple orientations, 90,176 exact incircle comparisons, all agreeing. No floating point length or Delaunay implementation is used. Files: A3-Delaunay-full-length-sharp-finite-n-replay.js, A3-Delaunay-full-length-sharp-finite-n-data.json.

This is an independent total-price result for the full external-exact adjacency graph. The earlier A3 residual counterexample showing that restricting unpaid completions to Delaunay edges can cost arbitrarily much at four sites concerns a different objective and remains separate.
