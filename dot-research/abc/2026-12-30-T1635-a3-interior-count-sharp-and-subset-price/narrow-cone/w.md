# A3/A1. Narrow-cone paths give sharp external-query approximation; exact-versus-approximate total price

## Theorem 1. Narrow-cone path

Let distinct planar Euclidean sites p_0,...,p_{n-1} occur in an order whose successive nonzero increment vectors all lie in one fixed cone of aperture alpha<pi/2, with 0<=alpha. Buy the undirected path in this order. It strictly navigates every ordered site pair, and for every external query, every strict-greedy terminal from every start is a sec(alpha)-approximate nearest site. For each fixed 0<alpha<pi/2 this factor is a sharp supremum already for a three-site plane path, with strictly convex and all-distinct-distance points and a strict local stop.

For site navigation, choose the adjacent step along the index direction toward a different target. Its displacement u and the remaining displacement v are in the same cone (or both in its reversed cone), with v possibly zero. Therefore ||v||<||u+v||, since u is nonzero and their dot product is nonnegative. This proves strict progress.

For external-query guarantee, translate any source s to zero. Write t=u+v for a different target, with u the adjacent path neighbor along its index direction. Every local stop at s lies in the closed halfplane
```
H={q: q.n <= ||u||/2},   n=u/||u||.
```
If alpha=0 the stock is on a line in sorted order; its adjacent-neighbor cells are the exact Voronoi cells, so factor one follows directly. Otherwise put lambda=sec(alpha)>1. The queries for which s is worse than lambda times the distance to t form the open Apollonius disk of center c=lambda^2 t/(lambda^2-1), radius R=lambda ||t||/(lambda^2-1). It does not intersect H precisely when the signed distance from c to the boundary is at least R, namely
```
lambda^2(t.n) - (lambda^2-1)||u||/2 >= lambda||t||.
```
The left hand side equals
```
((lambda^2+1)/2)||u|| + lambda^2(v.n)
 >= lambda||u|| + lambda||v||
 >= lambda||t||.
```
Here the first term uses (lambda-1)^2>=0 and v.n>=cos(alpha)||v||, since u and the sum v lie in the same convex cone of aperture alpha. The argument is equally valid in the reverse cone. Thus every local stop avoids each target's open bad disk, and the nearest-target ratio is <=lambda. Ties on the supporting halfplane or bad disk boundary are safe because strict greedy and weak approximation use the stated inequalities.

For sharpness take A=cos(alpha)>0, B=sin(alpha)>0, s=(0,0), u=(delta,0), t=(delta+A,B) with delta>0 small. The two link vectors have aperture exactly alpha. Take external query q=(delta/2-delta^2,1/B). It is strictly closer to s than to its sole neighbor u. As delta tends to zero the squared ratio against t tends to
```
(1/B)^2 / (A^2+(1/B-B)^2)=1/A^2=sec(alpha)^2.
```
Indeed 1/B-B=A^2/B and A^2+B^2=1. This limit is greater than one, so for small delta, t is the unique nearest site while s is a strict local stop. The distances of these three sites are delta,1,sqrt(1+2delta A+delta^2), distinct for delta<1; they are noncollinear. This proves the sharp supremum.

## Theorem 2. Exact versus any fixed lambda>1 external-query price on convex sites

Fix n>=3 and any finite lambda>1. On strictly convex planar stocks, let OPT_lambda be the least total length of an undirected graph whose strict-greedy terminal is lambda-approximate for every external query and every start, either with or without a plane drawing restriction. Let OPT_exact denote the full exact-external-query optimum (the full Voronoi-facet adjacency graph, equal to the Delaunay triangulation in general position; see the independent A1 external-local-cell theorem). Then
```
sup OPT_exact / OPT_lambda = n-1.
```
The supremum holds with all distances distinct and no three collinear or four cocircular, for both choices of plane or unrestricted comparison optimum.

Upper: a finite external-query factor implies strict progress to every database target. If some different database t lies in s's closed local halfplane cell, queries along the segment from t toward s still lie in that cell, and their ratio against t diverges as they approach t (avoid the finitely many database points). Thus OPT_lambda >= ordinary site-navigation OPT. The preceding independent total Delaunay price theorem gives OPT_exact <= (n-1) OPT. For strictly convex sites, the exact facet graph is plane and has no greater length than a triangulation, so the same upper holds in both comparison models.

Lower: use the parabolic integer family of the preceding theorem
```
X_0=0, X_i=M+i-1 (1<=i<=n-1),
L=(M+n)^3, p_i=(L X_i,X_i^2).
```
Every path increment has slope (X_i+X_{i+1})/L between zero and K=2X_{n-1}/L. Thus the path cone aperture is at most arctan K and Theorem 1 gives an external factor at most sqrt(1+K^2), tending to one as M grows. For any fixed lambda>1 it is eventually lambda-feasible. Its length remains at most L X_{n-1}+X_{n-1}^2, while the unique full Delaunay fan costs at least (n-1)L M. Consequently the lower ratio tends to n-1, matching the upper. All general-position and distance-distinctness checks of the parabolic family were already proved in the preceding theorem. This result does not concern restricting a site-navigation subset to Delaunay edges; it compares true exact versus approximate external nearest retrieval.

## Exact controls

The replay independently checks the precise bad-disk exclusion inequality for all ordered pairs, after squaring positive sides, and exact local-stop ratios for finite rational query samples. It includes 48 small random narrow-cone paths, 24 sharp two-link banks across six rational unit direction pairs and delta=2^-h (h=8,16,64,256), plus 12 parabolic fan paths (n=3,5,10,20, M up to 2^128). The sharp banks have a strictly local stop and unique true nearest t, with exact squared ratio below and tending to lambda^2. The parabolic banks certify lambda^2=1+(2Xmax/L)^2 and the rational lower length ratio of the preceding theorem. Across all 84 stocks: 3,110 strict row and bad-disk-exclusion checks, 2,717 ordered cone-angle checks, 3,264 local-stop comparison checks (3,260 strict). No floating angle, square root or distance comparison is used. Files: A3-narrow-cone-external-approx-sharp-replay.js, A3-narrow-cone-external-approx-sharp-data.json.

Dependencies: A1-external-query-local-cell-factor.md (external local cells/facet exactness) and A3-Delaunay-full-length-sharp-finite-n.md (parabolic fan, distance general position, sharp full length upper).
