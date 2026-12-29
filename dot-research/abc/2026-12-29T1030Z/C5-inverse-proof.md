# C5 — Inversion and essential centers: complete local cone criterion and upper/lower correction

The stock P is finite and consists of distinct points of Euclidean R^3. For the simplicial cone and upper/lower triangulation statements we assume n≥6, no four coplanar, no five cospherical. Every finite closed-ball trace can be made strict by a slightly enlarged radius. A **missing pair** vx is one which is not an exact two-point ball trace. A completion (center) a of vx is a third point for which {v,x,a} is an exact ball trace.

The monograph's main-branch 07-pair-cores.tex, Lemmas pair-completions and pair-glue, already give the ≤3 completion bound, the piercing/triangle/injectivity property for three completions and the corresponding Delaunay cells. We do not claim those as new. What follows is an independent inversion-convex-hull characterization, a complete local signed-circuit condition for any prescribed set of one, two, or three completion centers, and an additional **complement trace capacity** that relates the upper and lower Delaunay triangulations.

## 1. Exact inversion equivalence and essential points

Translate v to 0 in physical coordinates and invert the other points as
```
u_p=(p−v)/||p−v||²,    Y={0} ∪ {u_p:p∈P\{v}}.
```
Here 0 is a synthetic point, not a physical site. A strict ball containing v has score a·(p−v)+b−||p−v||² with b>0. Divide by ||p−v||² at p≠v to obtain b||u_p||²+a·u_p−1. This is positive exactly **outside** a sphere in the inverted space whose interior strictly contains synthetic 0. Conversely any strict enclosing ball in inverse space containing 0 strictly gives such a physical ball through the inverse formula: a quadratic ||u||²+α·u+β with β<0 may be divided by −β to make constant −1. Thus a trace containing v is precisely v joined to those real inverse sites outside a ball strictly containing 0.

A point can be omitted from a ball containing a finite stock exactly when it lies outside the stock's convex hull (strict separation by a plane, then approximate the plane on this finite stock by a sufficiently large ball). It follows that vx is missing exactly when u_x belongs to conv(Y\{u_x}).

Suppose vx is missing. Call y∈Y\{u_x} **essential** if deleting y takes u_x outside the convex hull of the remaining points. Then
```
a is a physical completion of vx   ⇔   u_a is essential.        (1)
```
Necessity: the inverse ball containing all other sites and 0 but omitting u_x and u_a cannot contain the convex hull of the retained stock and omit u_x unless u_x is outside that convex hull. Sufficiency: a strictly separating affine functional for u_x and the retained stock also separates u_a, since u_x was in the convex hull of that stock together with u_a. A sufficiently large ball realizes precisely this halfspace dichotomy, including 0 on its strictly inside side; inverse back.

An explicit large-ball approximation of the finite strict halfspace {z: n·z<t}, ||n||=1, uses center −R n and squared radius R²+2Rt (after translating if necessary). The inside inequality is n·z<t−||z||²/(2R); all fixed strict signs agree for sufficiently large positive R. In particular no ideal sphere/halfspace is being counted as a ball.

General position is inherited by Y: any four real inverse images coplanar would imply an original sphere through v and those four sites (or, if the plane includes 0, an original coplanarity including v). Four coplanar inverse points including synthetic 0 likewise imply four coplanar original sites. Consequently all relative three-vector determinants below are nonzero.

Since u_x is in the convex hull, Carathéodory and general position give a strict containing tetrahedron with four other labels. A label is essential iff it belongs to every such tetrahedron (apply Carathéodory again after its deletion). The essential set therefore has size ≤4. In fact it has size ≤3: if all four vertices of a containing tetrahedron were essential, choose any other label (exists for n≥6). The ray starting at u_x and going away from that label strikes a boundary face of the tetrahedron. Hence u_x is in the convex hull of that additional point and at most three vertices of the tetrahedron, replacing an essential vertex. Contradiction.

This gives a self-contained alternate proof of the known three-completion ceiling, with synthetic 0 included as a possible essential point. The following criterion provides more detailed local sign constraints.

## 2. General prescribed-essential cone criterion

Fix a nonempty nominated subset E of k independent relative vectors, 1≤k≤3, from Y\{u_x}, all relative to u_x. Write U=span(E), W for every surviving relative vector not in E. Assume genericity as above. Project W to R^3/U. A positive circuit is a nonempty inclusion-minimal support of W whose projected vectors have a strictly positive linear combination equal to zero. A circuit's lifted sum lies in U; define its coordinates in the basis E, up to positive scale.

Then E is a subset of the essential labels iff:

* there exists at least one positive circuit of projected W;
* **every** such circuit has its lifted sum strictly in the negative coordinate cone of E (all k coordinates negative).

Furthermore, when the conditions hold, the other essential labels are exactly the intersection of all these circuit supports.

Proof. Essentiality of E guarantees a containing convex representation using every label in E, with strictly positive coefficients (e.g. a containing tetrahedron). Its remaining W sum is a nonzero vector z_0 in U with all k coordinates strictly negative. In any nonnegative combination of W with projection zero, the lifted sum z cannot be zero (this represents u_x using W alone); if any coordinate is nonnegative, the line segment from z_0 to z reaches the boundary of the closed negative cone, with some coordinate zero and the others ≤0. This is a nonnegative combination of W. Adding the appropriate nonnegative E coefficients represents u_x without at least one essential label; contradiction.

Conversely, every nonzero nonnegative combination of W whose projection is zero decomposes into a positive sum of positive-circuit combinations: select a minimal positive dependency in its support, subtract a maximal nonnegative multiple to remove at least one support label, and iterate. Such a minimal dependency admits a one-dimensional positive relation (else vary along an independent relation until some coefficient vanishes). If every circuit lifts strictly negatively, so does every such combination, and if at least one exists, adding the opposite E coordinates constructs a containing convex representation. Every containing representation must have a nonzero W combination (E independent), and so must use all of E. For labels outside E, any circuit yields a containing representation with exactly E plus that circuit; and every containing representation decomposes into such representations. Hence the other essential labels are precisely the intersection of their supports.

In generic dimension three this reduces to particularly transparent complete local rules:

* **One center a**: project the remaining relative vectors along A=u_a−u_x to a plane. No projected vector is zero, and no pair is collinear (by the three-vector determinant condition). Positive circuits are exactly triples y,z,w whose projected triangle contains the origin strictly: det(A,y,z), det(A,z,w), det(A,w,y) have identical nonzero signs. It is necessary and sufficient that at least one such triple exists and **every** such triple forms, with a, a tetrahedron strictly containing u_x. The intersection of these triples gives every other essential label.
* **Two centers a,b**: divide every other inverse label (including synthetic 0) into W_+,W_- according to the strict sign of det(A,B,w), where A=u_a−u_x, B=u_b−u_x. They must both be nonempty. Every cross-class pair y,z must form, with a,b, a tetrahedron strictly containing u_x. Conversely these two conditions suffice for both centers. The only other essential labels are singleton sign classes, because the positive circuits are all pairs crossing these classes. This is a full O(n²) signed-tetrahedron condition for each nominated double center; it is not a relaxed pair-capacity test.
* **Three centers a,b,c**: all other inverse labels must lie in the strictly negative cone of the three relative vectors. Equivalently every remaining inverse label y (including 0) forms, with a,b,c, a tetrahedron strictly containing u_x. Conversely this property suffices for all three physical centers. With n≥6 there is no fourth essential label.

Each test is expressible by strict homogeneous determinants on inverse rational coordinates. For a real label y, multiplying the inverse homogeneous row (1,u_y) by the positive squared distance ||y−v||² gives (||y−v||²,y−v). Thus the relevant four-row inverse orientation signs can also be evaluated directly by ordinary original lifted five-row determinants involving v; inverse determinants involving synthetic 0 reduce to original spatial orientations. This is an exact geometric condition, not a sampled ball search.

## 3. Synthetic essential point and a new complement capacity

For a missing physical pair vx,
```
synthetic 0 is essential   ⇔   P\{v,x} is an exact ball trace.   (2)
```
Necessity: essentiality of 0 means u_x lies outside the convex hull of all the other real inverse labels. Strictly separate u_x (positive) from those labels (negative) by h(u)=A·u+B. Since u_x originally lay in their convex hull with 0, h(0)=B>0. Multiplying by ||p−v||² gives A·(p−v)+B||p−v||², a sphere test (negative inside) through v that strictly includes all the retained original sites and excludes x. Its radius is positive as some retained site is strictly inside. Shrink this radius slightly to exclude v while preserving all other signs.

Conversely a strict complement ball excludes v, so its score has b<0 after translating v to the origin. On inversion its positive-score region is an ordinary ball (b||u||²+a·u−1>0) containing all retained inverse labels and excluding both 0 and u_x. Hence u_x is outside the retained convex hull, giving essentiality of 0.

Counting synthetic 0 along with the actual essential labels gives
```
|C(vx)| + 1{P\{v,x} is a true ball trace} ≤ 3.                 (3)
```
This is stronger than the known cap in the presence of a complement trace: a missing pair whose complement is a ball trace has at most two centers. Equation (2) also shows the synthetic essential condition is symmetric between the two inversion endpoints, although the inversion coordinates differ.

## 4. Upper Delaunay interpretation and aggregate correction

First, a missing pair vx with an exact complement must have both endpoints on the ordinary convex hull of P. Indeed, with C=P\{v,x}, the complement ball implies neither v nor x belongs to conv C. If, for example, v∈conv(C∪{x}), a strict affine separator of v from C must also separate x from C. Large-ball approximation then gives an exact ball for vx, contradiction. Thus both are hull vertices.

For two hull vertices individually, each can be excluded by a ball containing all others (large-ball approximation); the empty omission is also possible. If both can be simultaneously excluded, use these four orthants of the excess squared-distance score restricted to the two contacts, always keeping the others strictly inside. The convex hull of the four score vectors contains 0 (otherwise a supporting linear functional contradicts the opposite orthant). Their convex combination with 0 scores on the contacts gives a sphere through the endpoints, strictly enclosing all other sites. Conversely a strict enclosing contact sphere yields the two-point omission by slightly shrinking it. This proves that, among hull pairs, exact two-point omissions are precisely the edges of the upper (farthest-point) Delaunay complex. Ordinary exact pairs, by the same argument with singleton inclusions and strict exclusion, are the edges of the lower (nearest-point) Delaunay complex.

In generic position the upper and lower complexes are projected simplicial triangulations from the hull of lifted (p,||p||²) in R^4. The upper uses exactly the physical hull vertices, whereas all physical sites occur in the lower; every vertex in the upper is physically extreme because a point which is a convex combination of others has strictly smaller lifted height than that combination. The upper and lower share precisely the physical hull edges. To see necessity, an edge appearing in both gives identical upper and lower fiber height along its entire projected segment. The vertical fiber above any point of the interior of conv P has positive length: choose one interior point in the full-dimensional lifted polytope and extend the line from its projection through the desired interior projection to a point still in conv P; a positive-weight convex combination of a short vertical interval at the first point and a lifted preimage of the latter gives a nontrivial interval at the desired projection. Thus the shared edge must lie on the boundary; with triangular physical hull facets this is a physical hull edge. Conversely a strictly exposed hull edge is on both complexes via the boundary projection, or perturb a supporting affine separator into sufficiently large empty and enclosing contact spheres.

It follows from (2) that the synthetic-essential missing unordered pairs are **exactly** the interior edges of the upper triangulation. If h is hull size, m is the number of exact pairs (lower edges), and T^+ is the upper tetrahedron count, then the number c^+ of these pairs is
```
c^+=T^+−h+3.
```
This is the standard simplicial-ball Euler identity with h vertices all boundary. Each induced-path exact triple has a unique missing pair, so summing (3),
```
# exact path triples ≤ 3(binomial(n,2)−m)−c^+.                 (4)
```
For generic P, every exact triple is connected in the lower trace graph, hence other exact triples are exactly lower Delaunay triangles. In particular this is an additive correction to the standard missing-pair capacity for true geometric inventories. It can be nonzero even when many pairs are exact.

## 5. Exact independent controls

The six integer 16-site stocks reused from the deletion-cavity packet are supplied with the full exact pair and triple inventory from the signed lifted-circuit constructor. The combined audit has two independent paths: (i) inversion, exact BigInt relative-vector orientations, full containing-tetrahedron enumeration, essential intersection, and all nominated single/double-center circuit checks; (ii) direct Cramer contact-sphere enumeration, with explicit rational perturbation witnesses checking each pair, triple, and 14-point complement trace (all sixteen strict signs and positive radius), independent upper/lower tetrahedra and edges. Completeness of Cramer enumeration follows since any full-dimensional pointed feasible score-sign polyhedron has a vertex, and generic score vertices have precisely four independent contacts. The two independent paths are compared, including every synthetic-essential unordered missing pair.

Totals: 1,440 ordered endpoint pairs, 566 ordered missing pairs; 655,200 strict inverse orientation determinants; 1,965,600 containing-tetrahedron tests (45,224 contained), 7,924 essential-site checks; all 7,924 single-center candidates with 2,884,336 projected triple tests (521,252 positive circuits); all 51,506 double-center candidates with 1,819,560 cross-class pair tests. There are 548 true oriented single centers, 264 true nominated double centers, 52 oriented saturated pairs. The double-center controls include 162 singleton-class cases and 102 balanced-class cases. Synthetic 0 is essential in 20 ordered cases; independent Cramer upper triangulations have exactly ten interior edges across six stocks, identifying precisely those ten missing unordered pairs. The Cramer audit checks 174,720 raw power signs and 24,208 strict witness signs; 140 complement-pair traces (including pairs that are not missing), 274 exact path triples. All identities and inequalities agree.

**Scope.** The cap of three physical centers was already known; these are exact cone-characterization and upper/lower correction results, not a new proof of the unrestricted H(16,3) value. They sharpen candidate tests only under the stated geometry. For extremal H16 existence, genericity may be assumed without loss: a small generic perturbation preserves each strict original trace, so preserves the absence of a safe-five omission, although it may create more traces and may alter exact pair counts. No claim that the restricted complement capacity alone excludes all candidates.
