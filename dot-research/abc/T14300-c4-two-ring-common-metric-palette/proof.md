# A two-ring common-metric Delaunay palette: ceil(n/4) metrics cover K_n in the plane

## Statement and attribution

For a finite planar point stock P and one ordinary symmetric positive definite matrix Q, let D_Q(P) have an edge ij if an ellipse with quadratic part Q has precisely p_i,p_j on its boundary and all other stock points strictly outside. Its straight-line graph is contained in the Delaunay triangulation of the stock in this constant metric. Define m(n) as the minimum, over all n-point stocks and all finite constant SPD palettes, of the minimum palette size whose union of these strict pair graphs is K_n. We prove
  m(n) <= ceil(n/4), for n>=5.
For n=4 a strict K4 stock also exists in a single metric; our construction uses n=2k with even k>=4 and arbitrary subsets thereafter. Stocks may be taken in general position.

The two-ring straight-line decomposition and geometric thickness upper bound are classical: M. B. Dillencourt, D. Eppstein, D. S. Hirschberg, *Geometric Thickness of Complete Graphs*, Journal of Graph Algorithms and Applications 4(3), 5–17 (2000), Thm 2.1; primary PDF https://jgaa.info/index.php/jgaa/article/download/paper23/2936. Their layers are planar straight-line edge sets, not necessarily Delaunay under any common metric. Our assertion is the stronger metric realization of a suitably separated and rotated two-ring construction, with ONE common SPD matrix per layer (not a different ellipse quadratic part per edge). We do not claim the exact minimum m(n) here. In particular geometric thickness is a valid lower bound, and the cited work establishes an asymptotic coefficient at least (3-sqrt(7))/2 on geometric thickness; n/6 would not be a possible asymptotic metric palette upper.

## Construction

Fix k=2m even >=4. The k outer points O_j lie on the unit regular k-gon. Choose a fixed vector v with nonzero projections onto all the finitely many directions perpendicular to the radial vectors O_i (0<=i<m). Let the center of the inner polygon be d=delta v, delta>0 tending to zero, and its radius r=delta^{3/2}. Thus delta² << r << delta. Rotate its regular k-gon by a fixed small angle alpha relative to the outer polygon, so that every one of the m limiting projection directions of the outer diameter axes has distinct scalar projections of the inner vertices, and its angular order pattern is a consistent rotated copy across layers.

In layer i, choose orthonormal coordinates (x,y) with V=O_i=(0,1), V'=O_{i+m}=(0,-1), and x perpendicular to that radial direction. Write d_x,d_y for the inner center. Set epsilon=(2/3)|d_x|>0 and use the scalar u=x+epsilon y. This is a linear shear, with y still the second coordinate. The projection direction is slightly tilted by a positive amount, tending to zero. The projections of V,V' are +epsilon,-epsilon; the inner cluster has scalar u=sign(d_x)*(3/2)epsilon+o(epsilon) uniformly. It lies just outside the interval between these two outer points, within the consecutive outer projection interval immediately to its positive or negative side. All other outer projected x-levels stay a positive fixed distance from zero. For sufficiently small delta the outer projections are all distinct: any leading x-level tie is between opposite y values and the positive shear separates them. The inner projections are distinct by the fixed rotation, with all gaps >=c_k r for some c_k>0. Both conclusions hold simultaneously for all finitely many layers.

## Zigzag decomposition on a regular polygon

For an even regular polygon of k vertices, sort by a generic projection whose minimizing angular direction lies strictly between two neighboring vertices and not at their midpoint. Let j0 be the more closely aligned of the two. The sorted indices alternate between the nearest vertex and successive vertices on the two sides of the minimizing direction. If the nearest side is the left one, the order is j0,j0+1,j0-1,j0+2,j0-2,...; if it is the right one, the mirrored alternating order holds. Adjacent pair index sums modulo k are consequently the two successive residues 2j0 and 2j0+1 (or the reversed version 2j0-1,2j0), with m-1 edges of the even residue and m edges of the odd residue. The path consists exactly of all pairs with these two sums. Rotating the projection by 2pi/k rotates labels by one and shifts both pair-sum residues by 2. For m such projection directions the m pairs of consecutive residues partition the k residues, so these paths partition the entire complete graph of the regular polygon. Projection directions here are rotations of the same limiting directions with small positive tilts; the stable order type near each limiting axis is exactly such a pattern. The fixed inner rotation similarly keeps its order type stable and consistent. Hence the m outer paths and m inner paths respectively cover all intra-ring pairs.

We now show that each layer's outer path, inner path, AND every edge from either V,V' to any inner vertex has a strict supporting quadratic polynomial with common rank-one quadratic part u².

## Consecutive path edges except one

For consecutive scalar positions a<b with no intervening stock projection, f(u,y)=(u-a)(u-b) is precisely zero at the selected two points and strictly positive at all others. All consecutive inner vertices have this property since no outer projection lies in the inner cluster. All consecutive outer vertices have it except the single interval containing the whole inner cluster. In particular V,V' form a valid consecutive outer edge because the inner cluster lies outside their pair interval.

## The exceptional consecutive outer edge

First assume the cluster has positive projection. Its interval lies between V (u=epsilon) and A, the next outer point in positive u order. At epsilon=0, the positive minimal nonzero x level of the regular outer ring is s>0, with y levels ±c for c>=0 (one vertex if c=0). Because of the positive shear, A is the lower point (s,-c), with u_A=s-epsilon c; its symmetric mate A', if distinct, has u_A'=s+epsilon c.

Let L(u) be the affine function interpolating y through V and A. Use
 f=(u-epsilon)(u-u_A)+lambda (y-L(u)),
 lambda=-(3/4)s epsilon.
This is exactly zero on V and A and has the required common rank-one quadratic part. All strict outside signs follow from explicit asymptotics:
* For every inner vertex u=(3/2)epsilon+o(epsilon), y=o(1), the product term divided by epsilon tends to -s/2, and (y-L(u)) tends to -1. Thus f/epsilon tends to s/4>0.
* At A' with c>0, the product term divided by epsilon tends to 2sc, and y-L(u) tends to 2c. Thus f/epsilon tends to sc/2>0. If c=0 no distinct A' exists.
* At V', the product term divided by epsilon tends to 2s, and y-L(u) tends to -2; the correction is positive, giving strict margin.
* For every other outer point its limiting x is neither 0 nor s and the limiting product x(x-s)>0, by the minimality of the positive nonzero level s.

If the inner cluster has negative projection, reflect (u,y) into (-u,-y). The regular outer polygon is centrally symmetric because k is even, and the preceding argument applies to the opposite diameter endpoint and exceptional interval. On undoing reflection the quadratic part is unchanged. All margins are strict for small enough delta.

## Cross edges from V,V' to every inner vertex

For an arbitrary inner vertex p and either v0=V or v0=V', put
 f(u,y)=(u-u_p)² + lambda(y-y_p),
 lambda=-(u_v0-u_p)²/(y_v0-y_p).
The polynomial is exactly zero at p and v0. Here |lambda|=O(delta²), because each relevant projection is O(delta), and the denominator tends to ±1. At any other inner vertex q,
 f(q) >= c_k² r² - C delta² r > 0
since r/delta² tends to infinity. At every outer vertex other than the diameter endpoints, the scalar projection is a fixed nonzero distance away from u_p in the limit, so the squared term dominates the O(delta²) correction. At the opposite diameter endpoint, lambda(y-y_p)>0 by sign (top and bottom are on opposite sides of the small inner y values), so strictness holds. This proves all 2k cross edges in the same layer.

## One common genuine SPD per layer

All these supporting polynomials share u² as quadratic part. Finitely many pairs and stock outsiders are involved in each layer, so choose a single sufficiently small eta>0. For a support f with endpoints p,q, replace it by
 f_eta(u,y)=f(u,y)+eta(y-y_p)(y-y_q).
It remains exactly zero at p,q, strictly positive at every other site, and its quadratic part is exactly u²+eta y² for every support in the layer. This is positive definite because u,y are independent linear coordinates. Completing the square gives a genuine ellipse; the radius is strictly positive since two distinct points lie on its boundary. Thus all selected edges share one ordinary SPD metric for this layer, with different centers/radii allowed. The eta can be different between layers.

The m layers' intra-ring paths cover all intra-ring edges. Their opposite pairs V,V' partition the outer vertices, so every cross pair between the rings is included in at least one layer. Total stock size n=2k=4m and palette size m=n/4. For other n>=5 delete vertices from a construction on 4 ceil(n/4) points. Deletion preserves strict pair traces. A sufficiently small generic perturbation of the whole finite stock preserves every strict outsider inequality: for each support, adjust its linear terms continuously to enforce the two endpoint equalities (two independent affine constraints since endpoints distinct), leaving its SPD quadratic part unchanged. Strictness is open and there are finitely many constraints. Thus general position is available.

## Exact native controls

The packet contains nine actual rational stocks k=4,6,...,20 (n=8,...,40), 54 common positive definite layer metrics, 2,964 covered pairs and 87,768 strict outsider checks. Each layer's chosen eta is a positive rational smaller than half the necessary minimum margin ratio for all its generated support polynomials. Every equality and strict inequality is checked with Fraction arithmetic; covers of both intra-ring complete graphs and the entire K_n are checked literally. Candidate rational points were suggested by high precision regular polygons, but the checker does not need trigonometry or mpmath and depends only on the exact rational packet. These controls are not a substitute for the all-k construction proof above.
