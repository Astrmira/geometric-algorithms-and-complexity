# Exact hyperbolic chamber algorithm for a fixed rational exact-pair stock

**Scope.** C4 only. This is an exact geometric algorithm for a *fixed rational planar point stock up to common affine transformation*, with two freely chosen positive-definite quadratic forms, or equivalently two axis-aligned metric forms after a common invertible linear transformation of the stock. It does not optimize two *fixed coordinate-axis metrics on the unchanged stock*; that is a smaller choice of metrics. Nor does this optimize over all possible point stocks and settle g*_8. It determines the exact optimum for each fixed stock and provides a much simpler inner optimization for future global geometric searches.

Let P consist of N distinct rational planar sites, no collinear triple. A form Q defines the source exact-pair graph (a pair is an exact ellipse trace in Q for some center and scale). We ask whether two forms can have complete union, and if so the infimum quotient of their axis ratios after simultaneous diagonalization.

**Theorem.** Let m be the number of crossing pairs of disjoint segments in the complete straight-line drawing, and let k be the number of nontrivial connected components of its crossing graph. If this graph is not bipartite, the two-form complete union is impossible. Otherwise enumerate its 2^(k−1) colorings up to exchange of forms (if no crossings, one coloring). For each coloring there is an exactly computable pair of open convex hyperbolic polygons P_+,P_-; both must be nonempty. The infimum ratio for that coloring is
```
g_inf = exp(dist_H(closure P_+, closure P_-)).
```
It is 1 if the closures share a finite or ideal point; otherwise their positive distance is the minimum of a finite list of vertex-vertex, vertex-geodesic perpendicular, or ultraparallel geodesic-geodesic perpendicular candidates, each tested to have feet in the actual two closed chambers. For rational original sites the square of the hyperbolic cosine of the distance is a rational number h. In particular
```
g_inf = sqrt(h)+sqrt(h−1),   (g_inf+1/g_inf)^2=4h,
g_inf^4+(2−4h)g_inf²+1=0.
```
Thus each fixed stock's optimal quotient is either infeasible or algebraic of degree at most four, and the optimum over finitely many colorings is obtained by comparing rational h. The algorithm uses O(m³) rational arithmetic operations per coloring (fixed-dimensional polygon checks, not counting extraction of crossing inventory), with polynomial bit-size rational operations. The strict feasible ratios form an open upward ray when there are crossings. This result does not constrain the algebraic degree of the critical value when the coordinates themselves vary.

## 1. Every crossing preference is a hyperbolic halfspace

By the source crossing criterion, a segment containing no other site is an exact pair in a positive form precisely if its interpolated lifted height is strictly smaller than every segment crossing it. Thus if two exact-pair graphs cover the complete graph, their crossing graph must admit a consistent two-coloring: the two crossing segments occur in opposite layers and any segment with a crossing has a forced unique layer under the chosen coloring. Conversely if all crossing comparisons have the oriented winners of such a coloring in the two forms, every segment is an exact pair in at least one form (isolated crossing-graph vertices impose no comparison). This is the source's pair criterion, applied after any common invertible coordinate change, preserving strictness.

Normalize each positive form's first diagonal to one,
```
Q=[[1,U],[U,C]],   V=sqrt(C−U²)>0.
```
For any crossing pair its lifted comparison is linear in U,C:
```
D(U,C)=a+b U+c C.
```
Coefficients are rational determinants from the original x²,2xy,y² lift heights. Strict comparison reversal assigns D>0 to one layer and D<0 to the other (after possibly multiplying the row by −1). The determinant comparison at a crossing is a nonzero scalar multiple of the trace pairing between Q and the difference of two positive rank-one segment interpolation covariance matrices at the crossing point. Indeed if its barycentric parameters on the two segments are t,u∈(0,1), the interpolant minus the height at the common crossing is t(1−t) times the segment quadratic length, respectively u(1−u) times the other. The two crossing directions are nonparallel. The difference of their rank-one covariance matrices is nondegenerate indefinite, since its determinant is minus a positive constant times their squared cross product. Consequently ac−b²/4<0.

Use the standard future unit hyperboloid model of the upper half-plane:
```
p=(T,X,Y)=((1+C)/(2V),(1−C)/(2V),U/V),
<T,X,Y; T',X',Y'> = TT'−XX'−YY'.
<p,p>=1, T>0.
```
Then D/V is the Lorentz pairing <p,n> with rational normal n=(a+c,c−a,−b); its norm 4ac−b² is strictly negative. Thus each strict preference is an open hyperbolic halfplane bounded by a proper geodesic. For a coloring orient all these normals in the same layer convention. Define
```
P_+= {p:<p,n_i>>0 for all i};
P_-= {p:<p,n_i><0 for all i}.
```
They are hyperbolic-convex open polygons, possibly unbounded or empty. The normalized positive-matrix distance is exactly the source formula: for two forms p,q, cosh d=<p,q>=(C+C'−2UU')/(2VV'). Common simultaneous congruence gives one form isotropic and diagonalizes the other; its positive eigenvalue ratio is g², so d=ln g. This explains both the metric interpretation and why the stock must be allowed a common affine coordinate transformation when the optimum pair's axes differ from the original axes.

## 2. Exact open feasibility and finite/ideal touching

Use the Klein coordinates (x,y)=(X/T,Y/T) in the open unit disk. Each chamber is the intersection of finitely many rational linear strict halfplanes with that disk. Its nonemptiness is decidable exactly in fixed dimension: intersect the corresponding closed halfplanes with the box [−1,1]^2. Enumerate all valid pairwise line intersections, the vertices of this closed compact convex polygon. If the polygon has no two-dimensional interior, strict feasibility fails. Otherwise its vertex centroid obeys all original nontrivial inequalities strictly. Compute minimum squared Euclidean distance to the origin over this polygon by testing the origin, all vertices, and the orthogonal projection of the origin onto each supporting line if that projection lies in the polygon. These include every possible closest point. If the minimum is <1, mix the closest point with the strict vertex centroid by a sufficiently small positive rational amount to obtain a rational point satisfying all strict inequalities and lying in the open disk. If the minimum is ≥1, no interior-disk point exists. Since the original affine inequalities are nontrivial (proper geodesics), the full-dimension condition and interior centroid argument are valid. This gives an exact finite rational feasibility procedure.

When both open chambers are nonempty, their closures in the closed Klein disk are the intersections of their non-strict halfplanes with that disk: combine any boundary point with one strict interior point to approximate it. Thus they share a finite or ideal point iff the simultaneous rational equations <p,n_i>=0 in Klein coordinates have a common solution in the closed unit disk. This can be checked by linear intersections and rational squared norm comparison (all coincident lines give a geodesic meeting the disk). A common finite point gives distance infimum zero. A common ideal point also gives zero: within each convex chamber take a geodesic ray from an interior point toward that shared ideal point. After an upper-half-plane isometry sending it to infinity the rays are vertical, and their distances at common heights tend to zero. With no shared finite/ideal point, the positive minimum is achieved at two finite closure points. Indeed a bounded-distance sequence escaping to the ideal boundary in one chamber forces the other sequence to escape to the same ideal point, as follows directly from the Klein cosine-distance formula
```
cosh d(x,y)=(1−x·y)/sqrt((1−||x||²)(1−||y||²)).
```
Different limiting ideal points or one interior point force this expression to diverge. Compactness inside the disk handles the remaining case and yields an attained finite positive minimum of closure distances.

## 3. Exact feature list and rational squared cosine

If that positive minimum is attained, both feet lie on chamber boundaries (otherwise move slightly along the connecting geodesic to reduce distance within an open chamber). A chamber boundary finite point either is a vertex, where two distinct nonparallel boundary lines meet, or lies in the relative interior of a geodesic edge. At an edge-interior minimum the connecting geodesic is perpendicular to the supporting geodesic line, by first variation or direct minimization of the Lorentz product along the geodesic. Thus the three feature types in the theorem are exhaustive.

All can be computed with rational unnormalized future rays. Write < , > for the Lorentz product. Let N(n)=<n,n><0 and P(p)=<p,p>>0 for a future point ray. With n rational, all following raw vectors rational:
- Finite vertex of geodesics n,m: take any rational nonzero vector Lorentz-orthogonal to both, e.g. Euclidean cross product of Jn,Jm with J=diag(1,−1,−1). It is finite precisely if its Lorentz norm >0; choose future sign. Keep it only if it belongs to the chamber.
- Orthogonal projection of point p to geodesic n:
```
q_raw = −N(n) p + <p,n> n.
```
It is a future timelike ray on the geodesic and normalizing gives its perpendicular foot. Keep if in the target chamber.
- Common perpendicular of two ultraparallel geodesics n,m iff
```
<n,m>² > N(n) N(m).
```
Its two feet rays are obtained by projecting m onto geodesic n and n onto geodesic m using the same raw formula, choosing each future sign (their norms positive by this strict inequality). These are the unique perpendicular feet. Keep if both are in the respective chambers.

For two vertex features simply pair all valid vertices. For vertex-edge project to every target boundary geodesic and check its chamber. For edge-edge test all pairs of supporting lines and their feet. A candidate may lie at a vertex as well; that only duplicates a valid distance. No candidate outside the actual polygons can lower the computed minimum, because all feet are checked exactly by their original homogeneous halfspaces. Exhaustiveness follows from the boundary argument. For every retained pair of rational future rays p,q the squared cosine is literally
```
h = <p,q>²/[P(p)P(q)] ∈ Q.
```
Taking its minimum is equivalent to distance minimization. This proves the exact quartic expression for g. In particular an optimal metric pair in the closure has rational (U,C) coefficients before determinant normalization, since the inverse chart is U=Y/(T+X), C=(T−X)/(T+X) for rational p. Approximating these feet from the strict chambers by rational Klein mixtures gives true strict exact-pair forms at quotients arbitrarily close to the infimum. Monotonicity under increasing metric separation follows directly from the linear crossing comparisons after simultaneous diagonalization (the same argument as the source critical-ratio ray). When there are crossings the two strict chambers are disjoint; an infimum at positive distance cannot be attained in the open chambers; if the infimum is one then g=1 is also impossible with a reversal. If there are no crossings, one metric already works.

The enumeration takes at most O(m²) geometric candidates of each feature category (there are O(m) vertices of a planar convex polygon), with O(m) tests per candidate. Vertex generation and initial strict feasibility use O(m²) pair intersections, each tested against O(m) halfplanes. All determinants, rational inner products, normalized ray tests and rational convex mixtures have polynomial bit size in the input size; no transcendental function is required for decisions. Square roots and exponentials appear only in the final display of the algebraic quotient. Fixed stock colorings are finite; the worst count is 2^(k−1), and for the full K8 candidate geometries already isolated the crossing graph is connected.

## 4. Exact independently tested instances

`c4-fixed-stock-hyperbolic-replay.py` implements the complete algorithm, including strict Klein feasibility, shared ideal/finite checking, exact crossing graph coloring, all candidate feature feet and rational distance comparison. It uses the three integer K8 stock witnesses already frozen, a source K6 stock, a convex quadrilateral and an odd-crossing pentagon. For the three K8 stocks it independently computes the exact fixed-stock optima (decimal brackets below are checked by rational comparisons, not numerical optimization):
```
older g655 stock: 456.77305 < g_inf < 456.77306, edge-vertex minimum;
older g78 stock:   77.76259 < g_inf <  77.76260, vertex-vertex;
best g40 stock:    39.82640 < g_inf <  39.82641, vertex-vertex.
```
The active boundary crossing pairs at the best stock are L: (0,5)/(1,7) and (0,6)/(2,3); H: (0,1)/(3,7) and (4,7)/(5,6). They are exactly two active geodesics at each foot of this fixed-stock minimum. The squared hyperbolic cosine is computed as an exact Fraction (176 numerator/173 denominator decimal digits), not inferred from the displayed decimal. K6 and the quadrilateral have shared boundary and infimum one; convex pentagon's crossing graph fails bipartiteness and the full pair cover is impossible.

For all feasible stocks the script additionally constructs strict rational forms by Klein mixtures and independently obtains exact-pair ellipse centers with positive radius slack through each feasible segment: this latter calculation uses direct affine lift-plane slope bounds and solves the general SPD center equations. All tested stocks have the required full pair union, including 28/28 in each of the three K8 cases. The printed results are not the basis for the algorithm's correctness.

Run `python3 c4-fixed-stock-hyperbolic-replay.py`; no external script, LP solver, or numerical optimization dependency. Exact output in `c4-fixed-stock-hyperbolic-replay.txt`.
