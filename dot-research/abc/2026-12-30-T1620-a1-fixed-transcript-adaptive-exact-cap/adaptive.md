# A1. Exact adaptive-distance decision cap for a fixed planar noisy transcript

## Scope

Given a finite planar stock P of n distinct known sites, a fixed nearest-site tie priority, and a transcript specifying each site's admissible squared-distance interval [L_i,U_i], determine the minimum hard cap of exact distance calls needed for zero-error nearest-label retrieval on the compatible query set C. The intervals may come from arbitrary relative (or additive) noisy readings. C may also be intersected with a known query domain specified by a finite intersection of rational closed halfplanes and disks (or no additional domain). This includes bounded convex rational polygons, disks, and degenerate segments or singleton domains. We use rational coordinates and squared interval/radius data; a rational positive-definite metric on planar coordinates is equivalent after a linear map. The optimization is conditional on the given transcript, not a uniform worst-case cap over all possible transcripts or a claim about how many noisy calls are needed.

The result is an exact polynomial-time decision and probe policy for cap 0,1,2 or3. The proof uses only interval union/intersection and roots of linear or quadratic univariate polynomials. In particular adaptivity can strictly improve the hard cap over any fixed pair of probes, even in a genuine three-site h-separated, convex h-covered planar stock.

## 1. Decision tree characterization

Let label(q) be the preferred nearest label, including fixed priorities at ties. For each first site i and label a define
```
J_{i,a}={ ||q-p_i||^2 : q in C, label(q)=a }.
```
The cap is zero just when at most one label occurs (empty C is inconsistent input and can be reported separately). The cap is at most one iff for some i the J_{i,a} for different a are pairwise disjoint: the first squared exact radius then identifies its unique label.

For distinct sites i,j let R_{ij} be reflection across their line. Two exact distances at i,j determine q up to precisely this reflection; identical reflected points cause no ambiguity. Define the set of bad first radii
```
B_{ij}={ ||q-p_i||^2 : q and R_{ij}q in C,
                         label(q) != label(R_{ij}q) }.
```
For a chosen first probe i and observed radius square z, selecting j as second probe suffices exactly when z is not in B_{ij}. Thus an adaptive policy with cap at most two exists iff
```
for some i, intersection over j!=i of B_{ij} is empty.
```
For a feasible z simply choose a j whose set does not contain it, compute its exact distance, then among the at most two compatible reflections return their common label. A radius with a unique label needs no second read. The condition is necessary: if every intersection is nonempty, for each possible first site i fix one radius z_i in the intersection. For each possible distinct second site j choose a witnessing reflected pair for z_i in B_{ij}. Every deterministic policy chooses some i and, after receiving z_i, either j, a repeat, or no further exact calls; one of these actual pairs defeats it. A repeat or early stop cannot give more information than any distinct second probe. This finite testimony also rules out randomized zero-error hard cap two: intersect the probability-one sets of successful seeds for all these queries, which would produce a deterministic policy succeeding on the whole finite bank. Analogous finite witnesses establish the one-call and zero-call lower conditions. If repeated noisy reads are allowed, their original responses can be held fixed throughout the lower argument; the upper policy does not need additional relative reads.

Three exact calls always suffice: if the stock affinely spans the plane, use an affine basis of three sites and subtract squared distances to recover q. If collinear, two distinct site distances determine every remaining site distance by the same affine identity; if smaller, trivial. This proves the cap characterization.

## 2. Computing the radius sets by a linear lift

Translate p_i to the origin and write z=||q||^2 for the first exact radius square. For each fixed desired label a, impose the transcript/domain inequalities and label inequalities, including strict inequality whenever a would lose a distance tie to the compared label. They are all affine in q with a right hand side affine in z. For instance
```
L_k <= z-2 p_k.q+||p_k||^2 <= U_k,
2(p_k-p_a).q <= ||p_k||^2-||p_a||^2
```
for report bounds and label comparison; the latter uses < when dictated by tie priority. Each disk constraint similarly becomes affine, and halfplane constraints are already affine. Reflection across the line of p_i,p_j is a rational orthogonal linear map in the translated coordinates, preserving z. Thus for any pair of labels a,b with a!=b, the conjunction of compatible q with label a and compatible reflected q with label b has exactly the same form, using reflected centers and normals. Take the union of the resulting radius sets over the possible pairs a,b to obtain B_{ij}; with just one desired label it gives J_{i,a}.

It remains to handle a planar polyhedron with parametric rows
```
v_s.q <= b_s+c_s z
```
with some rows strict, and to find all z in [L_i,U_i] for which that polyhedron contains a point q with norm squared z. Insert the box |q_x|,|q_y|<=1+U_i without changing any such circle point. In rational positive-definite coordinates use a larger rational box bounding the radius-U_i metric ellipse; e.g. q_x^2 <= U_i (M^{-1})_{xx}. This ensures boundedness for every z. All computations below also apply with the rational positive-definite inner product.

For a fixed z, write P_z for the closed polyhedron obtained by relaxing all strict rows, and S_z for the actual possibly partly open subset. Every nonempty bounded P_z has a vertex at the intersection of two independent active lines, including in lower-dimensional cases: a vertex whose active normals span at most one dimension could move a little in either direction along their common kernel while preserving inactive slack, contradiction. Thus all its vertices are among candidate intersections of two constraint lines. Their coordinates are affine functions of z because the normals are fixed. Their feasibility is a conjunction of linear inequalities in z.

S_z is nonempty iff P_z has a feasible vertex and for each strict row some feasible closed vertex has positive slack in that row. Necessity holds since a linear slack achieves its maximum on a vertex. Sufficiency follows by averaging one such witness per strict row: all slacks are nonnegative and each required strict slack is positive in at least one averaged vertex. (With no strict rows any feasible vertex suffices.) If S_z is nonempty it is dense in P_z, by taking convex combinations of a point of P_z and one point of S_z. This handles strict zero-normal rows, lower-dimensional faces, and strict facets that happen to be forced active; no general-position assumption is used.

## 3. Exact circle intersection and open endpoints

For any fixed z with S_z nonempty, the minimum norm squared over P_z is attained either at the origin if feasible, at a vertex, or at the orthogonal projection of the origin onto an active constraint line. The latter candidate is also affine in z; in a rational metric M it is M^{-1}v_s (b_s+c_s z)/(v_s^T M^{-1}v_s). The closest point in a nontrivial segment/point is covered by these candidates too. The maximum norm squared is attained at a vertex; strict convexity of squared norm rules out a nonextreme maximizer. These are all finite O(M_0^2) candidates, where M_0 is the number of linear rows.

For a candidate q(z)=q_0+z q_1, the feasibility conditions are first-degree in z, and N(z)=||q(z)||^2-z is second-degree. Its closed-feasible radius interval is the intersection of all weak linear rows; its actual-feasible radius interval further intersects the strict linear rows. Compile interval unions as follows:
- Nonemptiness of S_z: union of closed feasibility intervals of vertices, intersected with, for each strict row, the union over vertices of their closed feasibility intervals where that row's slack is strictly positive.
- Existence of an actual point in S_z of norm squared <=z: union over the minimum candidates (vertices, origin, nonzero-line projections) of closed-feasible intervals where N(z)<0, plus their actual-feasible intervals where N(z)=0.
- Existence of an actual point in S_z of norm squared >=z: same, but over vertices alone and use N(z)>0 or actual-feasible equality.

The strict inequalities on the first terms allow approximating a closed witness by actual points using density. At equality the actual candidate is necessary (unique minimum for squared norm on a convex set; all maxima at vertices) and sufficient. Thus these two unions are exact, including unattained infima/suprema. Their intersection with the nonemptiness set is precisely the circle-intersection radius set: along the segment between actual <= and >= witnesses in convex S_z, the continuous squared norm takes the value z. The reverse implication is immediate. This includes tangent circles, singleton radii, and radius zero.

All interval sets above are finite unions of open, closed, half-open and singleton intervals with endpoints rational or quadratic algebraic numbers. Obtain them by isolating the roots of the corresponding linear or quadratic polynomials (constant/zero cases separately), sign tests between consecutive roots and at roots, then interval union/intersection with exact endpoint comparisons. No cylindrical decomposition or numerical angular discretization is required. A comparison of two degree-two real radicals is exact by sign-aware squaring.

## 4. Complexity

Let M_0=O(n+m), where m is the number of domain constraints. There are O(M_0^2) affine candidates and O(M_0^3) candidate-row tests; each feasibility interval is the intersection of linear inequalities, hence one interval or empty. Each candidate's norm sign set has constant-sized interval representation. Each strict row's union requires sorting O(M_0^2) interval endpoints. Intersecting all strict-row unions yields at most O(M_0^3) relevant endpoints; even naive successive merging costs O(M_0^4). Thus one desired-label or desired-two-label radius projection can be computed in O(M_0^4 log(2+M_0)) exact arithmetic/comparison operations. All J sets use O(n^2) such projections; all ordered B sets use O(n^4). The other interval unions and intersections are dominated by a conservative O(n^4 M_0^4 log(2+nM_0)) bound. With rational data only rational coefficients and constant-degree real algebraic endpoints appear; the standard exact sign-with-squaring comparisons use polynomial bit length. Evaluating against an exact measured real radius uses the same exact-real comparison model as chapter 15. This is ordinary geometric decision for two adaptive scalar probes, not an unrestricted search algorithm.

## 5. A true adaptive advantage with h coverage and separation

Use rational weighted coordinates (x,y) mapping to actual Euclidean (x,sqrt(3)y). The three sites are
```
p0=(0,0), p1=(1,0), p2=(1/2,1/2)
```
(an actual equilateral triangle of side h=1). Its centroid O=(1/2,1/6) has squared circumradius 1/3. Let Omega be the actual Euclidean disk of squared radius 4/3 around O. Every point at radius r<=2R is within angle 60 degrees of a vertex direction, so its squared nearest distance is <=r^2+R^2-rR<=1. This is a genuine convex h-covered, exactly h-separated stock. Use nearest tie priority 0,1,2, relative error epsilon=1/2, and fixed relative reports with squares 59/100,85/100,58/100 at the three sites respectively. The actual squared annular interval is [S_i^2/(1+epsilon)^2,S_i^2/(1-epsilon)^2].

The exact radius-set calculation proves every one of the three unordered fixed probe pairs is bad somewhere, with strict unique nearest candidates. Explicit rational reflection pairs (weighted coordinates), for first/second pair, are:
```
(0,1): (3/32,-5/16) <-> (3/32,5/16), labels 0,2.
(0,2): (-1/32,3/4) <-> (73/64,23/64), labels 2,1.
(1,2): (0,5/16) <-> (33/32,21/32), labels 0,2.
```
All six actual queries and their relative reports are checked exactly, and both labels in each pair are unique. Thus no nonadaptive fixed pair can retrieve the nearest label on the whole compatible set.

But after probing site 2 first, its two bad squared-radius sets are disjoint, separated by the rational number 3/8: every interval of B_{2,0} begins strictly above 3/8, and every interval of B_{2,1} ends strictly below 3/8. The exact interval certificate is in the replay data. For example the lowest endpoint of B_{2,0} is 17/45, and the highest endpoint of B_{2,1} is 41/50-sqrt(11532153515625)/7593750 (<3/8). Therefore if the first squared radius is <=3/8 choose site 0, otherwise choose site 1. This adaptive two-call policy works on the whole compatible query region with all ties handled. Other first-site bad intersections are nonempty, and no one-call policy is possible. The strict advantage is thus on an actual continuous query domain with one and the same transcript, not an artifact of a finite bank.

## 6. Exact replay and independent geometric cross-check

The replay computes all J and B intervals for seven transcript banks, including equilateral small noise (cap2), large noise (cap3), the particular closed-threshold epsilon=1/3 uniform report transcript (cap1, not a universal threshold assertion), the preceding adaptive advantage, a degenerate line domain (cap1), singleton exact annuli (cap0), and a two-site curved domain (cap2). It uses exact BigInt rational and quadratic-algebraic operations. Across these banks: 204 projected polyhedra, 23,180 affine candidates, 2,743 nonempty feasible candidate ranges.

Independently, for 1,977 fixed-radius tests (rational interior sample radii and rational interval endpoints), it bypasses the polyhedron-extremum projection and directly intersects every constraint line with the actual metric circle, sorts the exact directions, and tests every boundary direction and every open arc by a rational ray between consecutive directions. All 77,590 exact direction checks agree with recorded interval membership. Four axis directions ensure no angular arc is ambiguous. It also checks 87 actual rational compatible queries against their direct nearest labels, including eight direct bad reflection-pair instances; all memberships agree. For the adaptive advantage it confirms all ordered B sets nonempty, empty bad intersection at first site 2, the rational split 3/8, and the three explicit unique-label reflection witnesses.

Files: A1-fixed-transcript-adaptive-exact-probe-cap-replay.js, A1-fixed-transcript-adaptive-exact-probe-cap-data.json. Native Node replay produces the complete interval and witness JSON. No sampling is used for the universal interval projection or the adaptive policy certificate; the fixed-circle and rational-query tests are independent finite controls.
