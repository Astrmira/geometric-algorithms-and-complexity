# A3. Global-Delaunay subset restriction has linear total-price loss even on strictly convex stocks

## Theorem

For n>=4 strictly convex planar sites let OPT be the minimum total Euclidean length of any strict all-ordered site-navigation undirected graph, either unrestricted or plane. Let OPT_D be the minimum length under the additional restriction that purchased edges lie in the full global Delaunay graph on all sites. Then the worst finite-size ratio satisfies
```
ceil((n-1)/2) <= sup OPT_D/OPT <= n-1.
```
The lower bound holds with all pair distances distinct, no three collinear and no four cocircular; the comparison graph realizing the small cost is plane. In particular the worst ratio is linear in n, even when the Delaunay edges are optimally selected rather than the whole triangulation being purchased. The upper is the preceding full Delaunay length theorem for convex sites (the full graph is a feasible plane navigation graph). This does not claim the sharp fixed-n coefficient for the subset problem, nor an external-query approximate-cost lower bound.

## Narrow radial arc

Take t=(0,0). Put m=n-1 other sites a_1,...,a_m at distinct increasing angles on a unit-circle arc of width delta>0, all angles in (0,delta), with delta<pi/2. The stock is strictly convex in cyclic order t,a_1,...,a_m: the arc sites are strictly exposed by their radial supports, t is exposed on the other side, and no three are collinear (a line through t cannot contain two distinct rays of this arc).

The Delaunay triangulation is the fan from t. For any consecutive arc pair a_i,a_{i+1}, its circle with t is centered on their bisector unit direction at radius 1/(2 cos(g/2)), where g is their angular separation. A point on the unit arc is inside that circle precisely if its dot product with the center exceeds 1/2; every other arc site is strictly farther in angular distance from the bisector than g/2 and hence strictly outside. Thus all n-2 fan triangles have strictly empty interiors. Their union is already a triangulation of the convex polygon, so the global Delaunay graph consists exactly of all t-rays and all consecutive arc sides. The other arc points may be mutually cocircular at this base configuration, but each required Delaunay triangle has strict empty-circle slack.

The arc path a_1,...,a_m strictly navigates all ordered pairs restricted to the arc: its chord lengths to a fixed arc target increase strictly with angular distance (<pi), so the next step toward that target is strictly closer.

Now slightly change the radial distances away from 1 on alternate sites: every odd-index a_i has radius less than both of its neighboring arc sites (one neighbor at either endpoint), and every even-index site has radius larger than the adjacent odd ones. Choose all radii distinct (e.g. distinct sufficiently small negative offsets on odd indices and positive offsets on even indices) and call b the uniquely nearest arc point to t. All convexity, fan empty-circle and arc-path strict-progress inequalities persist for sufficiently small changes, since there are finitely many and they were strict at the base. Further arbitrarily small generic perturbation of arc coordinates (holding t fixed) preserves all these strict requirements and avoids all equal pair distances, all collinear triples and all cocircular quadruples: the degeneracies are finitely many nonidentically zero polynomial equalities. Rational positions can be used throughout. As delta tends to zero with n fixed, take radial changes/perturbations tending sufficiently rapidly to zero to maintain all conditions. Thus every arc radius tends to one and the arc diameter tends to zero.

## Forced long edges in the Delaunay-restricted optimum

For each odd-index arc site a_i, its only global Delaunay neighbors are its adjacent arc neighbors (if present) and t. Both arc neighbors are farther from t than a_i. Therefore in order to navigate the ordered pair a_i->t using only Delaunay edges, one must buy the long edge a_i t. These are ceil(m/2) distinct forced edges of lengths tending to one. In particular
```
OPT_D >= sum_{i odd} ||a_i-t|| -> ceil(m/2)
```
as a lower bound. The exact Delaunay fan itself is a feasible graph, so the restricted optimum is finite.

## Small plane unrestricted alternative

Buy the arc consecutive path, every spoke from b to another arc site, and the single long edge b t (count duplicate edges only once). This graph is plane: the convex rim sides cannot cross any internal chord, and all additional chords/spokes share the endpoint b. It navigates every ordered row:
- Between arc sites, the already-valid arc path suffices.
- From any other arc point toward t, b is strictly closer to t; b has the direct edge to t.
- From t toward any arc target, b is strictly closer, because the entire arc diameter is small compared with the radius of each arc point.

Its total length is at most ||b-t||+2(m-1) times the arc diameter, tending to one as delta tends to zero at fixed n. Thus for both unrestricted and plane OPT the ratio's supremum is at least ceil(m/2)=ceil((n-1)/2). This is a true total-price effect despite allowing optimal Delaunay edge selection and despite having a cheap noncrossing alternative. It is separate from the prior four-point theorem of unbounded *residual* Delaunay loss, where total ratio can tend to two, and the later theorem on purchasing the entire exact-external Delaunay graph.

## Exact independent controls

The replay starts from rational circle arc points via inverse stereographic coordinates ((1-u^2)/(1+u^2),2u/(1+u^2)), scales to integer common denominator, applies sufficiently small alternating rational radial factors and tiny rational coordinate jitter. Every accepted stock is checked explicitly rather than assuming a tolerance: all increasing orientations strictly positive, all pair distances unique, no four cocircular, every arc path row strict, each predicted fan circle empty by translated BigInt incircle determinant, and every odd arc radius strictly below its adjacent arc radii. It recovers the actual Delaunay fan from all empty triples, verifies that each listed forced odd vertex has exactly one improving Delaunay neighbor for target t (namely t), and checks every global row of the alternative plane graph and every pair of its nonincident edges for proper crossing. A rigorous rational lower price ratio is obtained by lower bounding forced t-ray lengths by their positive x coordinates and upper bounding alternative edges by Manhattan length.

Across 18 banks, n=4,5,6,9,13,18 and angular parameters up to 2^-64 (radial perturbations much smaller), it has 47,064 exact incircle checks, 1,788 strict ordered rows of the alternative graph, 1,449 plane-edge-pair checks and 78 forced long Delaunay edges. The replay stores exact integer stocks and scale, all fan triangles, forced labels, b and alternative edge set, plus rational length-ratio lower bound. Files: A3-Delaunay-subset-total-linear-loss-replay.js and `-data-1.json`, `-data-2.json`, `-data-3a.json`, `-data-3b.json` (two six-case arrays followed by two three-case arrays; concatenate under "cases" to compare exact Node output).
