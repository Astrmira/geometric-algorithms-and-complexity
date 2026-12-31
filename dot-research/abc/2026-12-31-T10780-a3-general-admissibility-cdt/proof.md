# Arbitrary-stock admissibility and constrained Delaunay completion (A3)

## Exact statement and scope

Let P be a finite set of n≥3 distinct planar sites, no three collinear. Distances may tie and sites may be cocircular. A plane edge set E consists of straight segments between sites with no proper crossings. Call su visible through E if its open segment has no proper crossing with E; an edge belonging to E is visible. General position ensures that a segment cannot run through a distinct site, overlap another segment, or meet another edge interior at a noncrossing endpoint (except identical segments). For strict station navigation, every ordered pair s,t of distinct sites must have an incident neighbor u ≠ s with |u−t| < |s−t|. Total edge length is the original A3 objective, but the theorem here is about feasible edge sets.

For a candidate segment e=ab, admissibility is the following finite-chord test: for each ordered pair v,t∈P such that vt and ab have a proper crossing (interiors meet transversely), require min(|a−t|,|b−t|)<|v−t|. There is no obligation for t=v, and target t is a station. The original convex-stock chord test is the special case of this definition (opposite open arcs of a convex polygon).

For arbitrary plane E, the following are equivalent.

1. E can be extended to a plane strict navigating graph on exactly P.
2. For every ordered pair s≠t of sites, some strictly improving site u is visible from s through E.
3. Every e∈E is individually admissible.
4. Every constrained Delaunay triangulation of P retaining E is strictly station navigating.

Consequently an individual straight edge is contained in some plane strict navigating graph iff it passes this test. Every subset of individually admissible edges can coexist iff it is plane. In particular, every inclusion-maximal plane subset of the admissible edge library is strict navigating. This does not imply that every maximal subset is length optimal, nor that unrestricted length and plane length are close for arbitrary stocks.

## A. Failed chord creates an irremediably blocked row

Suppose e=ab fails the test, with v,t such that vt properly crosses ab and min(|a−t|,|b−t|)≥R=|v−t|. Let D be the closed disk of center t and radius R. The crossing lies in the interior of D. Since both a,b are outside or on its boundary, ab spans the entire chord where its supporting line meets D. This is crucial: merely separating the two points by the infinite line is insufficient.

Take v* closest to t among P in the open half-plane opposite t across the supporting line. It exists because v is there, and |v*−t|≤R. A strict improvement u for v* toward t lies in the open disk of radius |v*−t|≤R. It cannot be on v*'s side by minimality, and cannot be on the line because the only sites there are a,b and neither improves. Hence u lies strictly on t's side. The segment v*u crosses the supporting line at an interior point of D: v*∈D, u∈int D, and the crossing is a proper convex combination. The full chord lies in ab, and its interior is in the interior of ab. Thus v*u crosses e properly. No improving site can be visible through E containing e. In particular (1) or (2) implies (3). Strict inequality in the test handles ties without perturbing distances.

We will also use the following local reformulation. If u improves s toward t (where t∈P) and e crosses su properly, e must have an endpoint strictly improving s toward t, provided e is admissible. Otherwise let R=|s−t| and apply the same full-chord argument to D: both endpoints are outside/on D while the crossing is inside D. The center t lies strictly on one side of the line (if on the line, it is one of a,b, already an improving endpoint, since s≠t). At least one of s,u is on the opposite side, within D, so the nearest opposite-side site v* again yields an irremediably blocked row. In particular v*t properly crosses e, both endpoints at least |v*−t| away; contradiction to the chord test.

## B. Strict visible progress by nested triangles

Fix an admissible plane E and ordered s≠t. Start with an arbitrary improving site u, for example u=t. If su visible, done. Otherwise let e be the first crossing along su, at p. By A some endpoint a of e improves strictly. Let K=conv(s,p,a). No three sites collinear, triple s,p,a is noncollinear: p lies strictly between s,u and is also inside e, while e crosses su transversely. Every point of K other than s belongs to int D for D of center t and radius |s−t|: p and a are inside the open disk and s lies on its boundary. The side sp has no proper E crossing by firstness; the side pa is contained in E and has no proper E crossing by planarity.

If sa is not visible, choose its first proper blocker f at p'. As f crosses the relative interior of sa properly, one ray of f enters int K. It cannot exit through sp (an E crossing before p on su), pa (a crossing of E edges), s or a (a line through these vertices and the proper crossing on sa would coincide with sa), or p (p is interior to e, and distinct E edges cannot intersect there, under the assumptions). Thus the ray ends at an endpoint b of f in int K. This can alternatively be seen by the segment exit rule for a closed convex triangle. No site can be in the interiors of sa or pa other than their given endpoints, and all possible touches at a corner have just been excluded; no unhandled boundary case remains.

The next triangle K'=conv(s,p',b) is contained in K, excludes its extreme vertex a (p' is strictly interior to sa and b interior to K), and retains the two protected sides sp', bp'. All points of K' other than s improve strictly. The integer number of sites in the closed triangle decreases at least by one. Repeating therefore ends at a visible improving site. This proves (3)⇒(2). The argument did not depend on a chosen triangulation or removal of prescribed edges.

A secondary geometric bound is that if initial improving helper u was blocked first by e, the resulting visible helper v belongs to K and hence |sv|≤max(|sp|,|sa|)<|su|+|e|. If the original helper was already visible take v=u. This is a visibility-level bound; its translation into a comparable CDT edge length is not asserted.

## C. Visible improvement is locally inherited by any CDT

We use the classical constrained empty-circle property: a triangle of a constrained Delaunay triangulation has no site strictly inside its circumcircle visible from any point of its interior (visibility here is with respect to constraints E). See CGAL 2D Triangulations, Constrained Delaunay Triangulations https://doc.cgal.org/6.1.1/Triangulation_2/index.html and ETH Computational Geometry lecture 6 https://ti.inf.ethz.ch/ew/courses/Geo22/lecture/gca22-6.pdf . A CDT exists for a planar straight-line constraint set on a noncollinear finite P (triangulate retaining E, then flip unconstrained non-Delaunay diagonals). No new claim is made for this classical theorem.

In fact, for every query t∈R², if u∈P\{s} is a visible improving site for source s (|u−t|<|s−t|), then some CDT neighbor improves. If su already a triangle edge done. Otherwise no-three-collinear implies ray su lies strictly within the wedge of a triangle sab incident to s: it starts in the convex hull, cannot lie on an incident edge unless u is that neighbor, and enters a unique triangle interior. Translate s to 0, write u=αa+βb with α,β>0; let c be the circumcenter of sab, so 2c·a=|a|², 2c·b=|b|². If neither neighbor improves, 2t·a≤|a|² and 2t·b≤|b|², hence 2t·u≤2c·u. But u improves, i.e. |u|²<2t·u, so |u−c|<|c|: u lies strictly inside the circumcircle of sab. Choose an interior point on the initial segment of su. From there u is visible, since the subsegment lies on su and su has no proper crossing with constraints. Under general position it cannot touch a constrained endpoint distinct from s,u, nor overlap any constraint. This contradicts the constrained empty-circle property. Therefore an incident neighbor improves. With (2) this proves (4), which directly implies (1).

The external-query version of this local CDT lemma is valid, but the equivalence with finite station-chord admissibility in sections A–B uses that t is a station. Do not extend it to arbitrary query families.

## D. Corrected half-plane nearest-neighbor formulation

For each e=ab and target t∈P\{a,b}, consider its perpendicular foot on ab's supporting line. If the foot lies in the relative interior of ab, require every v on the opposite open half-plane to satisfy |v−t|>min(|a−t|,|b−t|). If the foot is outside or at an endpoint, no requirement. This is equivalent to admissibility: a failing properly crossed chord spans the full disk chord, so its foot is in the relative interior. Conversely if the foot is interior and some opposite-side v obeys |v−t|≤min endpoint distance, the endpoints are outside or on the corresponding disk, and the foot strictly inside unless the radius is too short to reach the line. Opposite-side v ensures the radius is strictly greater than perpendicular distance. Thus ab spans the disk chord and vt crosses it properly. A direct exact implementation can use squared distances and orientation, with foot test 0<(t−a)·(b−a)<|b−a|².

Without the foot condition this is false even for four sites: a=(0,0), b=(2,0), v=(-3,-1), t=(-3,1). The remote segment vt is on the opposite half-plane but disjoint from finite ab; the latter passes all actual crossing checks. Likewise allowing collinear edges through sites invalidates the stated model; no-three-collinear isn't removed here.

## E. Independent exact controls (not the proof)

check.js uses exact integer orientations and squared distances, BigInt incircle determinant predicates, homogeneous rational triangle-shrink predicates; compares the finite chord, the foot-restricted half-plane test, exhaustive visible station rows and CDT edge rows. Random plane sets and admissible-only subsets, triangulated and flipped to strict locally Delaunay. Includes cocircular integer stocks, ties, the remote-line negative example, and query-point grid tests of the stronger local wedge lemma. It exercises every blocked improving helper and exact containment/decrease of nested triangles for each sampled admissible E.

all-plane-check.js exhaustively enumerates plane edge subsets of twenty deterministic GP small stocks; compares individually-admissible iff joint visible navigation and tests every inclusion-maximal admissible subset directly for station navigation. Counts are deterministic controls, not distinct geometric classification. Native replay: node check.js and node all-plane-check.js, compare emitted summary with control.json and all-plane-control.json.

The original convex chord formulation is in repository paper/geometric-transversals/chapters/19-length.tex. This note extends its equivalent local edge test to arbitrary GP planar stocks; it is an independently derived precise extension/completion theorem. No priority claim is made concerning standard CDT visibility/empty-circle properties or existing greedy geometric graph literature. The A3 all-stock length residual optimum is not closed by this theorem.
