# A4 — overlay matching, universal paired path covers and necessary branching

## 1. Scope and graph model

Use the preceding paired-forest theorem for generic strictly convex m-gons. Inside K₂ the checkerboard-colored cell adjacency graph has quadrilateral bounded faces at all inner chord crossings. Each crossing e has four incident cells, alternating black/white; opposite cells have the same color. The two diagonals join their respective opposite same-color cells, creating plane graphs B,W with common paired edge set E. Every bounded face of either color graph corresponds exactly to one K₂-interior cell of the other color; boundary cell vertices lie on or access the exterior. Choosing one of the two colors at each crossing and requiring both chosen color graphs to be forests gives a complementary pair. As proved in the preceding packet every component of any such pair contains a K₂-boundary cell.

A continuous shaving solution is equivalent to a distribution of these complementary pairs with expected own-color degrees

                    E d(v) ≥ l_v = 2 − b_v/2,

where b_v counts the boundary corners of cell v (zero for every interior cell). At a feasible allocation the exact mass M_v in that cell is 2(E d(v)+b_v/2−2). This remains an open existence question in general. The present packet gives an equivalent ordinary bipartite matching formulation with extra expected-degree constraints, a universal path-cover construction, and a rigorous reason *path covers alone* can never suffice in larger polygons. No claim that ordinary Hall matching conditions suffice for quotas.

## 2. Overlay matching and rooted orientation equivalence

Construct a bipartite graph with left vertices all inner crossings E and right vertices all K₂ cells. Join a crossing to its four incident cells. Call a matching admissible if it covers every crossing and every interior cell; each boundary cell is covered at most once (possibly not covered). Every admissible matching represents a complementary pair with an explicit choice of boundary root per component.

To see this, at crossing e matched to one cell v, select the color diagonal joining v to its opposite cell o_e(v) and orient it from v to that opposite endpoint. Every cell has outdegree≤1, and every interior cell has outdegree exactly1. If either selected-color graph has an undirected cycle, the outdegree restriction forces that cycle to be directed: on k cycle vertices its k edges require k outgoing incidences, at most one per vertex, so exactly one each and they form a directed cycle. A simple such cycle encloses at least one bounded face of the full graph of that color, hence at least one interior opposite-color cell. The opposite selected diagonals cannot cross the cycle because the only paired edges crossing it were not selected in the opposite color. Thus every opposite-color vertex strictly inside the cycle has outdegree one (it is interior) and must point to another opposite vertex still inside. Finitely many vertices then force an opposite-color directed cycle strictly inside the first. Iterate: strictly nested disjoint-sector cycles would be infinite in a finite graph, contradiction. Thus both selected graphs are forests. In every component of a forest on k vertices the k−1 edges are oriented with each outdegree≤1, hence exactly one vertex has outdegree0. It is an unmatched boundary root, since all interior vertices were matched. (Loops or repeated arcs are absent in this simple generic geometric arrangement; the argument also treats length-two cycles in a plane multigraph by their enclosed bounded face.)

Conversely any complementary forest pair permits choosing one boundary root in every component (the rooted-component theorem) and orienting toward it in the tree. Every selected edge determines the matching of its crossing to its child endpoint. Exactly one edge per crossing, no vertex has more than one outgoing edge, every interior vertex has one, so this is an admissible matching. An isolated component must be boundary and its lone vertex is unmatched. This proves the combinatorial equivalence with chosen roots independently of angle magnitudes.

Let p_{e,v} be a fractional matching in the overlay:

                   p≥0,   ∑_{v incident e}p_{e,v}=1  (all e),
                   ∑_{e incident v}p_{e,v}=1 (interior v),
                   ∑_{e incident v}p_{e,v}≤1 (boundary v).       (M)

The ordinary bipartite matching polytope is integral (standard network-flow/matching integrality); the equality constraints above are saturated row/column capacity faces. Thus every such p is a distribution of admissible matchings. Conversely any such distribution yields (M). Its expected selected-color degree at each cell v is

                   d_p(v)=∑_{e incident v}(p_{e,v}+p_{e,o_e(v)}). (Q)

Indeed the selected edge touches v precisely when either v or its opposite cell was matched to that crossing. Combining the preceding rooted equivalence and the angle/forest theorem gives a new exact formulation: universal continuous shaving is equivalent to feasibility of (M) and d_p(v)≥l_v for all v. No assertion that these extra inequalities preserve matching integrality; the earlier actual m=13 integer gap disproves that kind of rounding in general.

### Exact weighted dual criterion and simplification.

For any nonnegative vertex weights λ_v, define the maximum weighted own-color degree over admissible matchings. Its matching objective weight on incidence (e,v) is λ_v+λ_{o_e(v)}, by (Q). The quota vector l is feasible in expectation iff all such weighted maxima are at least ∑_v l_v λ_v. This is finite convex separation: the convex hull of degree vectors plus the coordinatewise nonpositive cone is closed, and failure to contain l is separated by a nonnegative normal. Equivalently the finite-dimensional distribution LP dual gives this same test.

The standard weighted matching dual uses unrestricted potentials α_e at crossing equalities, β_v unrestricted at interior cell equalities and β_v≥0 at boundary upper capacities. It minimizes ∑α_e+∑β_v subject to α_e+β_v≥λ_v+λ_{o_e(v)}. Eliminating α gives the necessary and sufficient test

 ∑_e max_{v incident e}(λ_v+λ_{o_e(v)}−β_v)+∑_v β_v ≥ ∑_v l_v λ_v

for every nonnegative λ and admissible β. Ordinary Hall feasibility alone (λ=0) is insufficient on its face to imply this stronger test.

There is a useful simplification special to our already established angle/forest equivalence. In the *unrestricted angle box* 0≤x_e≤1, the maximum weighted degree is simply a sum of maxima of the two opposite-cell pair weights at each crossing. Quota feasibility in that box (by the same convex separation) is equivalent to

 ∑_e max(λ_{b1}+λ_{b2}, λ_{w1}+λ_{w2}) ≥ ∑_v (2−b_v/2)λ_v
                                  for every λ≥0.                 (F)

But a feasible degree allocation in the angle box was already proved to lie in both forest polytopes, hence it has a matching distribution. Conversely any matching distribution is an angle allocation. Thus (F) already suffices; if the matching quota system is infeasible, it has a witness to the above matching dual with β=0 (optimize the linear box independent pair choices). This is a reduction of the weighted dual test, not a replacement by ordinary Hall.

Algebraically, if k_v is the full number of corners of cell v (inner crossing corners plus boundary corners b_v), (F) is equivalent to

 ∑_{e} |λ_{b1}+λ_{b2}−λ_{w1}−λ_{w2}| ≥ ∑_v (4−k_v)λ_v.          (L1)

The conversion uses max(a,b)=(a+b+|a−b|)/2 and counts each inner corner once. The universal conjecture is thus also a discrete signed-curvature versus alternating L1 variation inequality on actual chord cells. It is not proved here for arbitrary λ.

### Local restrictions on a possible dual obstruction.

No two triangular K₂ arrangement cells share an edge. First every K₂ triangular cell is wholly interior: any boundary segment on ear line E_i has its neighboring arrangement side lines through the original apex v_i (including adjacent ear chords, which also pass through v_i). The two other lines could not close a triangle inside K₂ since they meet at v_i outside it. Generic boundary-touch cells touch a true boundary segment. Next if an interior triangle shares an edge L₁ between its crossings with L₂,L₃, the other two sides of a triangular neighbor across L₁ would have to follow L₂,L₃ away from their unique mutual crossing at the triangle's third corner. They cannot meet again on the opposite side. Thus the neighbor is nontriangular. In particular at any crossing incident triangular cells belong to the same color (at most two opposite sectors); adjacent sectors share a segment and cannot both be triangles.

Consequently (L1) is automatically true for nonnegative λ supported only on triangles: no opposite-color triangle terms cancel at a crossing, so left side equals exactly 3∑_{triangle v} λ_v, while right side is ∑ λ_v. It is also automatically true for λ supported only on nontriangular cells, since the right side is nonpositive. Any obstruction must use both types and cancellations on adjacent sectors.

More quantitatively, write Λ=∑_{triangle v} λ_v, and for a nontriangle v let a_v count its inner crossings having some triangular cell of the opposite color. At a crossing containing triangle weight, all such weight has the same sign in the alternating sum; nontriangle weights of that same color only increase its contribution. Opposite-color nontriangle weights can reduce it by at most their sum. Crossing contributions without triangles are nonnegative. Thus LHS(L1)≥3Λ−∑_{nontriangle v} a_v λ_v. Failure would require

                  ∑_{nontriangle v} (a_v−(k_v−4))λ_v>2Λ.

This is a necessary mixed local-support obstruction test, not sufficiency. The generic physical search of stock shapes through m14 found feasibility with all triangular masses zero even simultaneously (exploratory LP, not theorem). Because no triangles share an edge, any local crossing switch reducing a triangle's mass and the mass on its opposite cell increases only nontriangular adjacent cells; it never increases a neighboring triangle. This is further structural information for transport; it does not prove the existence of the required opposite-cell spare mass.

## 3. A universal actual paired path cover from a direction

Let n be any generic direction vector not orthogonal to any original chord, so the projection x↦n·x has a unique minimum and maximum vertex on every convex arrangement cell. At an inner crossing x, consider its line through x orthogonal to n. Of the four open local sectors, exactly two opposite sectors are not intersected by the two rays of that line. Select their same-color diagonal (equivalently their cells lie on strictly supporting sides of this orthogonal line at x). This chooses a true paired-edge color at every crossing.

Precisely, for each convex cell C, a corner is selected in this manner exactly when it is an extremum (min or max) of n·x on C. A ray through a vertex enters the interior of C iff one of its two incident edge directions lies on each side of the ray's full line; if both are on the same side, the line is a strict support at that vertex. Under generic direction neither neighbor lies on the line, and convexity implies these are exactly the two support extrema. The two selected opposite cells at an inner crossing lie on opposite sides of that supporting line, one maximizing and the other minimizing projection there. Orient their selected diagonal edge from lower cell to higher cell; any fixed strict cell representative's projection then strictly increases on that edge. Every cell thus has at most one outgoing edge (its maximum crossing) and at most one incoming (its minimum crossing), and every interior cell has exactly one of each. Boundary extrema might be on the fixed core boundary, not inner crossings; those degrees can be smaller. Strict projection increase excludes directed cycles; a degree≤2 undirected cycle here would be directed (because at each of its vertices there is at most one incoming and one outgoing), hence also impossible.

So every generic direction gives actual complementary paired **directed path** covers of the two graphs (isolated boundary cells allowed), with each interior cell on a path and degree exactly2. Match each crossing to its source cell; this is an admissible overlay matching directly. This yields many physical matchings, and is an explicit solution of ordinary Hall conditions (M) for every eligible arrangement. It does not by itself solve the expected quotas at boundary cells.

## 4. Branching is unavoidably extensive, not a purely path problem

Every boundary cell of K₂ is strictly contained in at least two length-two maximal caps. Indeed along any retained ear edge E_i, every relative-interior point of the joining segment [v_{i−1},v_{i+1}] lies strictly in both length-two caps with starts i−1 and i, because one endpoint of that segment is included and the other is an immediately excluded boundary endpoint or included. At a K₂ corner the corresponding three consecutive caps are strict as established earlier. A cell whose closure touches the core boundary thus has near such a boundary point these same strict signs, and its whole interior (constant cap signs) has them. This argument does not count merely intersecting closures as strict cap hits.

For any feasible ordinary shaving measure, all m length-two cap masses equal one (for m≥5 except trivial small-size degeneracy, and here take m≥9 so they are nontrivial). Since every boundary cell is counted at least twice, its total mass M_B obeys 2 M_B≤m. Consequently the interior-cell mass is

                         M_I ≥ (m−4)−m/2 = (m−8)/2.                (R)

For a valid paired-forest distribution, on interior cells b_v=0 and M_v=2(Edeg(v)−2). Therefore

                        ∑_{interior v}(Edeg(v)−2)≥(m−8)/4.        (B)

No complementary forest has an isolated interior vertex by rootedness. For a particular drawn pair, let B_int=∑_{interior v}(deg(v)−2)_+ be its interior branch units and L_int count its interior leaves (degree1). Then ∑(deg−2)=B_int−L_int and (B) gives the rigorous necessary expectation E[B_int−L_int]≥(m−8)/4. In particular expected branch units are Ω(m), not just a possible single defect. Individual leaves or branching are allowed, and (B) does not assert a pointwise number of branches in every forest realization.

Any distribution supported on path covers has interior degrees ≤2, so cannot meet (B) once m≥9. Even if all its interior cells lie on full paths of degree exactly2 as in section 3, the resulting formal mass there is zero and (R) makes boundary-only measure insufficient. Thus the path construction demonstrates Hall feasibility and provides structured witness matchings, but must be enriched by a genuinely branching mechanism to reach shaving.

## 5. Native exact controls

verify.py reconstructs the earlier physical m=13 generic crossing graph, exact rational angle structure and K₂ colored graph from certificate.json. It checks all 150 generic integer projection directions (t,t²+1), t=1…150, using exact Fraction projections at actual cells and intersections. Each has precisely one of the two diagonal selections at each of the 598 inner crossings; every inner vertex has one incoming and one outgoing edge, every cell degree≤2, all directed edges strictly increase projection of strict cell centers, and all crossing-source incidences give distinct sources per cell and a matching covering all interior cells. 89700 exact matching edge checks, 547 interior cells; total 6600 path components and 1350 isolated boundary instances across these directions. The actual feasible fractional certificate has boundary mass 5040326/952487, interior mass 3532057/952487 and expected net interior branch units 3532057/1904974, exceeding the general lower bound 5/4. These are exact checks, not approximation and not a claim of universal quota feasibility. Standard-library graph and Fraction code only.
