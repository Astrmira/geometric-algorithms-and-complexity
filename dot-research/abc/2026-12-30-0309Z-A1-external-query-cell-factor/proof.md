# A1. All-start external-query approximation: exact cell factor and arbitrarily poor three-site navigation

## Model and exact distinction

Let P be n distinct sites in R^d with a finite directed graph G (an undirected edge supplies both arcs). For a query q anywhere in Euclidean space, strict greedy navigation may make any step to an outgoing neighbor strictly closer to q, terminating if no such neighbor exists. We take the worst final distance relative to the true nearest-site distance, over all starting sites and all strict-greedy choices, with q not itself a site. This is distinct from progress for queries that are database sites. Write m for the number of directed arcs. The single-site instance has factor 1.

For a site s put
```
V_G(s) = intersection over u in N(s) of {q : ||q-s|| <= ||q-u||}.
```
This is a closed convex polyhedron, with s in its interior. It is exactly the set of queries for which s is a legal strict-greedy terminal. Conversely every q in the cell is realized by beginning at s. Thus the square of the worst factor is
```
F_G^2 = sup_{s,t in P; q in V_G(s), q not in P} ||q-s||^2 / ||q-t||^2.
```
Taking maximum over all t replaces the denominator by the true nearest-site distance. For a fixed pair s,t, t=s contributes 1. If there is any different site t in V_G(s), the factor is infinite: take q=(1-epsilon)t+epsilon s, with positive epsilon tending to zero and avoiding the finite site set. Conversely if every t different from s lies outside V_G(s), each distance delta_st=dist(t,V_G(s)) is strictly positive. This condition is exactly the usual all-ordered site-to-site strict navigation row condition. It is sufficient for a finite factor for a given finite configuration, not for a uniform constant independent of geometry.

Exact nearest-neighbor search for every external query and every start is equivalent to the following outgoing-edge test: from every s, include the neighbor u of each full (d-1)-dimensional facet shared with u by the true Voronoi cell of s. Indeed the true Voronoi cell is the intersection of those nonredundant facet inequalities. Conversely, in the relative interior of a full facet choose a point avoiding all other bisectors through s, possible because the bisectors for distinct u are distinct hyperplanes. There all other site inequalities are strict. If the corresponding outgoing arc is missing, a small move across that facet remains within V_G(s) but is strictly closer to u than to s, and can also avoid the finite sites. The minimal edge set to augment any existing graph into exact external-query navigation is therefore explicit. For undirected graphs the necessary pairs are symmetric. These are full-facet neighbors, not all weak Delaunay pairs: the four sides of a square suffice, both weak diagonals are unnecessary.

## A three-site family with unbounded external loss despite exact optimal navigation

For epsilon=2^(-h), h>=4, consider the three noncollinear sites
```
t=(0,0), s=(1,0), u=(1-epsilon/2)(3/5,4/5).
```
Their three pair lengths are distinct with ||su||<||tu||<||st||=1: the middle inequality is equivalent to 1< (6/5)(1-epsilon/2), which holds. In any undirected all-site navigating graph, both su and tu are forced, since s and t respectively must progress to their nearest site u. These two edges by themselves satisfy every strict row: for the only nonadjacent pair, u is strictly closer to either target than the opposite endpoint. Thus the path s-u-t is an optimal all-site navigation graph both by edge count and by positive total length, and it is plane and strictly convex.

For q=(0,-epsilon), the unique nearest site is t. Nevertheless s is a strict-greedy local stop because
```
||q-u||^2 - ||q-s||^2
= (1-epsilon/2)^2 - 1 + (8/5)epsilon(1-epsilon/2)
= (3/5)epsilon - (11/20)epsilon^2 > 0.
```
The ratio is sqrt(1+epsilon^2)/epsilon >= 1/epsilon, arbitrarily large even at n=3. The claim is about external queries; no ordinary site-to-site theorem is contradicted.

## Dimension-free margin bound

If V is any convex subset of Euclidean space containing s and q, and t is outside V at distance delta>0, then
```
||s-q|| / ||q-t|| <= ||s-t|| / delta.
```
To see this, project t orthogonally onto the segment sq. If its foot is interior, the altitude h>=delta, and twice the triangle area gives ||sq|| h = ||st||||qt|| sin(angle t), so the claim follows. If its foot is at or beyond q, the angle q is right or obtuse and ||sq||<=||st||, while delta<=||qt||. If its foot is at or beyond s, similarly ||sq||<=||qt|| and delta<=||st||. The degenerate case s=q is immediate. This proves the bound for all finite q, even for unbounded V.

Let L=||s-t|| and let an outgoing u improve distance to the site t by at least eta L, where 0<eta<=1 is uniform over ordered s,t. The distance from t to the closed halfspace closer to s than to u is
```
(L^2 - ||u-t||^2)/(2||u-s||) >= (L-||u-t||)/2 >= eta L/2,
```
using the triangle inequality. Since V_G(s) is contained therein, delta_st>=eta L/2. Thus the external factor is at most 2/eta, independent of n and d. No such uniform margin is implied by strict navigation alone, as the example above shows.

## Exact planar factor in O(nm) real arithmetic/comparisons

Handle a missing ordered strict site row first by returning infinity. With no missing row, n>=2 implies each local cell has at least one bounding line. Translate s to the origin. For each outgoing neighbor write v=u-s, A=||v||^2>0, and choose d=(-v_y,v_x). The part of its bisector lying in V_G(s) is parameterized by
```
x=v/2+z d, with 2 w.d z <= ||w||^2-w.v for every outgoing vector w.
```
These linear scalar inequalities define a closed interval (possibly empty, point, ray, or whole line), whose endpoints are rational for rational coordinates. Compute it by scanning all neighbors. The aggregate work is O(sum deg(s)^2)<=O(nm). These bisector parts cover the whole boundary. For every t different from s put w=t-s. Along a nonempty interval the squared ratio is
```
N(z)/D(z) = (A z^2 + A/4)/(A z^2 + E z + A/4 + K),
E=-2 d.w, K=||w||^2-v.w.
```
The denominator is positive throughout because t is outside the local cell. Its derivative vanishes exactly at the roots of 4E z^2+8K z-E, unless E=K=0 and the function is constant. Evaluate finite endpoints, all real stationary roots inside the closed interval, and limit 1 at an unbounded endpoint. Each candidate has algebraic degree at most two for rational inputs.

Why boundary suffices: for fixed t≠s the quotient tends to 1 at infinity and is continuous on V_G(s). Any value strictly bigger than 1 has an attained global maximum; a maximizing interior point would be stationary. For q different from s,t, the gradient equation of the log ratio is (q-s)/||q-s||^2=(q-t)/||q-t||^2, impossible by injectivity of inversion. At q=s the value is zero. Thus maxima above 1 occur on the boundary. A true global maximizer above 1 cannot be any other data site (the strict rows exclude them from the cell), and the indicated t is a nearest site there. If none exceeds 1 the exact factor is 1: every terminal is a true nearest site, and queries near any site demonstrate equality. Degenerate repeated bisector intervals, endpoints and equal maxima need no tie assumptions. The arc scans plus O(n) target computations per interval give O(nm); recognizing missing site rows costs O(nm+n^2), and with a sparse failure we may test empty outgoing rows first and otherwise m>=n. This is a real-arithmetic bound, not a bit complexity assertion.

For rational inputs all decisions can be implemented using exact rational and real-quadratic algebraic arithmetic: cross-field comparisons require at most two squared comparisons with sign bookkeeping. The necessary Voronoi-facet edge set is also computable by the same line clipping with every other site as a neighbor (or a separate efficient Voronoi construction); calculating it is not part of the O(nm) bound of the factor algorithm.

## Independent exact replay

The companion JavaScript replay needs no libraries and uses exact BigInt rational and quadratic-field values, with sign-first cross-radical comparison. It constructs 55 small random directed/repaired-undirected/facet-or-deletion stocks and one explicit cocircular square, and checks 10,421 independently sampled rational local-stop comparisons; 22 stocks have infinite factor, 34 finite, and 13 exact factor one. In addition it checks seven members of the analytic three-site family using integer rescaling, h=4,8,16,32,64,128,256: all have strict site navigation, distinct distances and exact finite factors at least the analytic lower bound. Across finite stocks and family members it clips 451 local bisector parts and evaluates 3,773 exact finite candidates, including 1,235 in-interval stationary roots. Every winning local stop is checked against all outgoing inequalities and the true nearest-site inequalities. The rational sample checks are controls, not the universal proof.

Files: A1-external-query-local-cell-factor-replay.js and A1-external-query-local-cell-factor-data.json. Run the replay under Node and compare parsed JSON to the archived data. This is a geometry-only external-query strengthening and model distinction, not a new assertion about general optimization complexity or the previously solved score-box robustness problem.
