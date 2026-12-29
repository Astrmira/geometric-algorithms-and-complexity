# C5 — sharp signed-cap unlocking for a minimal nonface; exact 4D triangle/wedge structure

These statements concern ordinary convex geometry of finite convex-position stocks. A strict signed cap is a set selected by one affine open halfspace, with all other points strictly outside. In particular the paraboloid lifts of ordinary R³ points are convex-position R⁴ sites, and their signed caps contain all ordinary ball traces. The results below sharpen the geometry of the larger signed-cap family; they do not solve unrestricted H(16,3).

## 1. Projection characterization and exact sharp bounds in any dimension

**Theorem.** Let P be a full-dimensional convex-position stock in R^d, d≥2. Let T⊂P be an affinely independent minimal nonface of k vertices, 2≤k≤d: T is not the exact vertex set of a proper face, but every proper nonempty subset of T is. Write O=P\T, and project R^d along the affine span of T to a vector space Y=R^{d−k+1}, choosing the collapsed affine span to be the origin. Then:
1. 0 lies in conv π(O), and T is not an exact strict cap.
2. For v∈O, T∪{v} is an exact strict cap if and only if 0∉conv π(O\{v}). Thus the strict cap single-vertex unlockers of T are exactly the essential elements of an origin-containing projected convex hull.
3. If |P|=d+2, the number of unlockers is at most d−k+2. If |P|≥d+3, it is at most d−k+1. Both bounds are sharp for every displayed d,k and every allowable n, even for points on a sphere with all (d+1)-tuples affinely independent.

**Proof of the projection equivalence.** Because T is not a face, aff(T) must intersect conv(O): otherwise a compact convex hull disjoint from the affine subspace has a strict affine separating form constant on the subspace, so T would be exactly a face. Such an intersection must actually lie in conv(T). Indeed write an intersection point as an affine combination of the k affinely independent T vertices. If some coefficient is negative, moving all negative terms to the convex-combination side and renormalizing gives equality of a convex combination of the positive-coefficient proper subset A⊊T and a convex combination of points outside A. This contradicts A being a face: its exposing affine functional equals the supporting value on A and is strictly lower on every vertex not in A. Thus no intersection with aff(T) can lie outside conv(T). This argument holds just as well after discarding any elements of O, since the proper subsets A remain faces of the original P. The original intersection projects to 0∈conv π(O), and also obstructs strict separation of T from O.

Suppose T∪{v} is a strict cap. Its convex hull is disjoint from conv(O\{v}); in particular conv(T) is disjoint. If 0 belonged to conv π(O\{v}), there would be a point of conv(O\{v}) on aff(T), necessarily in conv(T), contradiction.

Conversely if 0∉conv π(O\{v}), strict separation of the origin gives a linear form l with l(π(w))<0 for every w∈O\{v} and l(0)=0. Since 0∈convπ(O), necessarily l(π(v))≥0 (the separating form would otherwise be negative on every point of an origin-containing hull). A threshold strictly between the largest negative value and zero then includes exactly T and v. This is an affine halfspace pulled back to P.

For k=2, a missing edge of a convex-position stock is precisely the minimal nonface situation. The projection collapses its endpoint line. Convex position alone prevents an outside convex combination from meeting the line outside the open segment: otherwise an endpoint would lie in the convex hull of other vertices. This is the elementary pair special case.

**Bound and strict improvement for an extra point.** Put q=d−k+1. By Carathéodory, an inclusion-minimal support B⊆O for 0∈convπ(B) has at most q+1 points. Every essential point must be in B. If |B|≤q there is nothing more to show. Otherwise π(B) is an affinely independent q-simplex with 0 in its relative interior (minimality gives strictly positive barycentric coefficients; since q+1 independent sites in R^q, this is full interior). If any extra projected point y=π(w), w∈O\B, is zero, all B elements can already be omitted from that singleton representation. Otherwise follow the ray from 0 in direction −y until it first meets the simplex boundary at x. That boundary point is in a facet missing at least one vertex b of B. The origin lies on the segment [y,x], so belongs to the convex hull of π(w) and that facet. Therefore b is not essential; at most q of the original q+1 support vertices can still be essential. An extra outside point exists whenever n−k>q+1, i.e. n≥d+3. This proves both bounds; it does not require the projections of all other points to be in general position.

**Sharpness on spheres for every n.** In orthogonal subspaces U,V of dimensions k−1 and q=d−k+1, take a centered regular (k−1)-simplex T in U and a centered regular q-simplex B in V, both with unit circumradius. All d+2 points lie on the unit sphere and are exposed vertices. T's projection along U is 0; π(B)=B contains 0 in its interior. Every proper subset of T is an exposed face of the original polytope: choose an exposing linear form on U taking a positive constant on that subset and lower values on the other T vertices, extending it by zero on V. For n=d+2, deleting any one of the q+1 B vertices removes 0, so all are unlockers. For n>d+2, add all extra distinct unit-sphere sites sufficiently close to one fixed B vertex b_0. For every other b∈B, the convex hull of B\{b} and all sufficiently close new points at b_0 remains strictly separated from 0. The deleted b_0 can be replaced by a sufficiently close extra point because 0 was strictly interior to the simplex B. Thus exactly q other original B vertices remain essential, and no extra vertex is essential (B itself suffices). Proper faces of T retain their supporting strict gap. Arbitrarily small generic spherical perturbations preserve these strict conditions (for proper face equalities, adjust the exposing affine form continuously on their independent vertices). Full affine GP is available since finitely many (d+1)-tuple determinant zeros have empty interior on independently varied sphere points. Hence all bounds are sharp.

Stereographic projection from any pole not equal to one of these unit-sphere sites identifies their homogeneous affine rows with the paraboloid lift rows in R^{d−1}, via an invertible homogeneous change of coordinates and positive row multipliers. Equality, sign, strict cap and face incidence conditions are preserved. In d=4 this directly gives actual lifted integer/rational 3D physical controls (after sufficiently small rational approximation preserving GP and strict incidence). This is a signed-cap result: some caps could correspond to exterior rather than interior balls in a given chart.

## 2. Nonfacial true triangles in a 4D convex hull

For any convex-position full-dimensional GP P in R⁴ write K=conv P, a simplicial 4-polytope. Its signed-cap pairs are exactly the edges:
* An exposed edge is a strict pair cap, shifting its threshold slightly.
* A pair of distinct vertices is affinely independent, each singleton a face; if not an edge the theorem's k=2 argument makes it noncap.

If a strict three-cap has all three pairs edges, then it is a triangular face. Otherwise T would be a minimal nonface of size three, impossible to be a cap by Section 1. Conversely a triangular face is always a strict three-cap. For any strict cap, its induced graph in the hull 1-skeleton is connected: perturb the exposing functional to distinct scores while preserving membership; from every nonmaximal vertex its tangent cone generated by incident edges contains an edge of strictly increasing score, otherwise it would already be the global maximum. Repeated increasing edges lead to the unique maximum, and all stay in the cap. Hence a strict three-cap has at least two of its three pairs edges. Combining the two observations, every nonfacial strict three-cap has exactly one missing edge (a nonedge endpoint pair), and is precisely that missing pair augmented by one of its unlockers from the theorem.

For n≥7, every missing edge has at most three such unlockers (sharp). Let r be the number of nonedges, W the number of nonfacial true triples. The simplicial 4-polytope boundary has f_2=2 f_3 (every triangular face in exactly two tetrahedral facets) and Euler f_0−f_1+f_2−f_3=0. Therefore
    f_2=2 f_1−2n=n(n−3)−2r,
    s_3=f_2+W=n(n−3)−2r+W,    0≤W≤3r.
In particular s_3≤n(n−3)+r. If K is all-edge-neighborly (r=0), then signed-cap exact triples are **precisely the triangular faces**, and there are exactly n(n−3) of them (208 for n=16). Finding a five-set avoiding all signed-cap triples then reduces to finding a five-vertex set containing no triangular face in this class. The count alone does not settle whether such a set always exists.

For ordinary R³ points, lifts (p,||p||²) are always exposed vertices by their strictly supporting tangent functional, and lift GP makes K simplicial. Thus this characterization applies to the signed-cap upper family of physical ball triples. Ordinary bounded-ball exact pairs are a subfamily of these signed-cap edges and need not in general be identical.

## 3. Independent exact physical controls of the sharp bound

Eight literal integer 3D stocks, obtained from proposed nearby spherical coordinates by integer rounding, independently verify sharpness in d=4 for k=2 and k=3, each n=6,7,10,16. In each stock T is the first k labels. The exact four-dimensional hyperplane catalogue on actual lifts (all 4-contact orientations and strict signs) independently proves:
* all sites are exposed, every proper subset of T a face, T neither face nor strict cap;
* k=2 unlockers count 4,3,3,3, with the actual labels [2,3,4,5] at n=6 and [3,4,5] at n≥7;
* k=3 unlockers count 3,2,2,2, with labels [3,4,5] at n=6 and [4,5] at n≥7.

The independent second audit computes all five-lift determinants and six-lift affine circuits. Any circuit blocking T must have positive side exactly T, since proper subsets are actual faces. The intersection of all its opposite-side masks is precisely the essential set: after removing a point v outside T, a circuit blocking T remains iff one of those opposite masks omits v. The enlarged cap feasibility is also independently classified by every circuit of the full stock. Both methods agree exactly for all eight stocks. Aggregate 4160 hyperplanes and 46470 strict off-hyperplane signs, 9294 five-lift determinants, 16452 six-circuits, 82260 residual equalities, no zero determinants (see results for per-stock counts).

## 4. Exact controls of the structure on the latest 16-stocks

The same exact signed hyperplane catalogue verifies the hull edge/facet inventory, exact signed pair/triple lists, and unique missing-edge association for every nonfacial true triple, on:
| stock | edges | nonedges r | facets | triangular faces | true signed triples | nonfacial W | max per nonedge | safe five count |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| original 32-hole physical |87|33|71|142|201|59|3|32|
| original 22-hole physical |87|33|71|142|206|64|3|22|
| original 16-hole physical |88|32|72|144|208|64|3|16|
| latest 14-hole physical |87|33|71|142|209|67|3|14|
| free R⁴ relaxation |86|34|70|140|210|70|3|14|

The first four are the previously frozen permanent signed-cap/Möbius orbit controls. The last is an actual rational four-dimensional convex-position stock found by a shallow-hyperplane event walk without imposing a sphere constraint, with distinct convex vertices; **it is not a physical 3D-ball stock**. A radial projection to S³ then stereographic projection to R³ yields a true 15-hole physical stock with 207 bounded-ball triples, not the relaxed 210. Both are independently verified: the free 4D stock has 1820 contact-hyperplane checks,21840 off-contact signs,4368 five-row determinants,8008 six-circuits,40040 zero residuals. The exact 4D halfspace and circuit classifiers agree. This illustrates why free convex hull results cannot be confused with inscribed/physical results.

## 5. Replay

The input records all eight physical sharp controls and all five actual lifted or free-4D stocks. replay.js uses BigInt hyperplane and affine determinant arithmetic. results-sharp.json stores both independent classifications and circuit opposite-side witnesses; results-structure.json contains full face, edge, wedge and unlocker inventories for the five actual 16-stocks. The free-4D and radial comparison is in relaxation.json. All labels and masks literal. No general arbitrary H(16,3)=11 conclusion is implied.
