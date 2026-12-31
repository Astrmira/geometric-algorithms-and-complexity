# True dynamic Delaunay cavities: removed edges are dual cycles, and every old-edge death has a 3-blocker certificate

This is a rigorous local dynamic geometry result behind the separate *unproved* edge-persistence strong-net conjecture. It applies to actual Euclidean Delaunay graph updates, not HNSW or a general ANN implementation. It does not prove any upper bound on free C1–C3 strong nets.

## 1. Exact finite interior-insertion topological count

Let S be a finite GP stock in real R³ with full affine span. Insert an actual point x strictly inside conv S, all GP conditions maintained on S∪{x}. (A sufficiently distant generic enclosing scaffold may be used to enforce the interior condition for a given finite input, with scaffold edges then included in the count.) Let C be the union of the actual old Delaunay tetrahedra whose genuine open circumspheres contain x; these are the deleted tetrahedra. Let v denote the number of actual new Delaunay neighbors of x, and i the number of old-old Delaunay edges lost by the insertion. Let T be the number of deleted tetrahedra. Then
              T = v+i−3,
              cycle rank of the cavity dual adjacency graph = i.           (1)
In particular when no old-old Delaunay edge is lost, the true cavity's dual graph is a tree, no matter how large the cavity or how high the actual new degree.

If S consists of exactly four old sites, its single physical tetrahedron is deleted for any interior insertion x (the tetrahedron lies in its strictly convex circumball, and x is interior). The replacement has four tetrahedra; T=1,v=4,i=0 and the single-node dual graph is a tree, so (1) is immediate. Assume |S|≥5 for the lifting argument below, making the lifted GP convex hull full-dimensional in R⁴.

For completeness, lift s to (s,||s||²) in R⁴. The old Delaunay tetrahedra are the genuine lower hull facets. The lift of x is strictly below the old lower hull over its own horizontal coordinate, by strict convexity of squared norm. Because x is interior to conv S, it sees no upper (or vertical side) old facets: in the fiber over x there is an old convex combination with greater height, and every old upper facet bounds it from above. A lower facet is strictly visible from the new lifted point if and only if its true open circumsphere contains x. The closed visible patch of a convex polytope from an exterior point is a ball (perspectively project toward a separating hyperplane); GP ensures its horizon is a triangulated two-sphere. The lower-hull projection is injective onto its underlying Delaunay subdivision, so the cavity C is a triangulated three-ball. The new lower facets cone the new lifted point to exactly the horizon triangles, giving the actual Bowyer–Watson replacement of the deleted tetrahedra by the tetra fan from x to the boundary of C. This can also be seen directly from the hull update. All old lifted stock points remain lower hull vertices, supported uniquely by the tangent hyperplane of the paraboloid at each point. Consequently C has no old interior vertices: otherwise such a vertex would be removed from every incident old tetrahedron and could not belong to the new fan on its boundary. Every vertex of C is a boundary vertex, precisely one of the v new Delaunay neighbors.

The old-old edges that disappear are exactly the internal cavity edges: boundary edges survive in the new fan; edges outside C remain unchanged; an internal edge cannot reappear as a new edge between two old vertices because the replacement tetrahedra cone boundary triangles with x. Let i be their count. The triangulated cavity boundary two-sphere has v vertices, 3v−6 edges and 2v−4 triangles. So the full cavity has v vertices, 3v−6+i edges and F triangles. Every tetra contributes four face incidences, interior faces count twice, boundary faces once, whence F=2T+v−2. Euler for the three-ball gives
         1 = v−(3v−6+i)+(2T+v−2)−T = T−v−i+4.
Thus T=v+i−3. Its dual adjacency graph has T vertices and one edge per interior triangular face, of which there are F_int=2T−v+2. It is connected because C is a triangulated ball. Its first cycle rank is F_int−T+1=T−v+3=i, proving (1).

The statement is about an interior insertion in GP. Hull-exterior insertion without a scaffold needs a corresponding treatment at infinity and is not asserted to satisfy the identical literal count. The exact relation (1) alone does not bound the intersection complexity of cavities for multiple insertions: a collection of individually tree-shaped cavities can have complicated joint overlaps.

## 2. Every genuine edge obstruction has a three-site physical certificate

For any two distinct real stock points u,v, every possible center of a sphere through them lies in their affine perpendicular-bisector plane. Write
                 c=(u+v)/2+s f+t g
with f,g two independent actual vectors perpendicular to v−u. A third point w is not strictly inside that sphere exactly when the affine half-plane constraint
                 2 f·(w−u) s + 2 g·(w−u) t ≤ (w−u)·(w−v)              (2)
holds. These are genuine Euclidean power comparisons, no ideal feature approximation. The pair is a true Delaunay edge if and only if the intersection of these physical halfplanes over all other sample labels is nonempty, since such a center gives an actual empty sphere through both and conversely an incident Delaunay simplex supplies an empty witness.

For a full-dimensional GP stock, every blocker normal in (2) is nonzero: an identically zero slope would mean three collinear physical sites. No two blocker normals are parallel, since their having linearly dependent projections to the perpendicular plane would place the two blockers and u,v in one actual affine plane. Thus any one or two blocker halfplanes have nonempty intersection. If the true pair is not a Delaunay edge, Helly's theorem in the two-dimensional bisector plane implies an infeasible set of at most three constraints; it therefore has exactly three actual blocker labels. Conversely any such triple certifies the obstruction globally. This is an exact five-physical-point obstruction in GP.

For three blockers, write their two-coordinate normals a_j and scalar offsets b_j by (2). The infeasibility certificate takes the explicit form
          λ=(det(a_2,a_3),det(a_3,a_1),det(a_1,a_2)),
          change overall sign if necessary so λ_j>0;
          Σ λ_j a_j=0 and Σ λ_j b_j<0.                          (3)
The first is the planar determinant identity. The second is precisely a positive Farkas contradiction. Necessity follows from affine infeasibility and the nonparallel GP normals, forcing three positive participating coefficients. No numerical LP or generic algebraic inference is needed for this verification.

This also proves that an old existing edge lost on inserting x has a blocker triple including x and two old physical sites. An obstruction triple omitting x would already have destroyed the same edge before insertion. In fact EVERY such obstruction triple in S∪{x} must include x for this previously existing edge. More generally old-old edge presence is monotone nonincreasing as points are inserted: adding constraints cannot create a feasible bisector center.

This identifies geometric Delaunay update instability by constant-size actual physical witnesses, together with the topology in (1), suggesting a connection to the distinct-conflict-atom entropy. It does not assert that all persistent-edge configurations admit small strong nets, nor that the number of these blocker triples directly controls global net size.

## 3. Independent exact physical verification

check.js regenerates five genuine GP integer stocks with an enclosing tetrahedral scaffold. It independently computes all candidate true circumsphere centers and squared radii by integer Cramer calculations, then enumerates actual stepwise Delaunay updates. Across 2,365 candidate tetrahedra and 39 true interior insertions, it checks 187 deleted and 348 created tetrahedra, 52 actually removed old-original edges (including scaffold edges where relevant) and 252 actual insertion-neighbor edges. All 39 sphere Euler/boundary checks, true removed-edge identities, all-vertices-on-boundary checks, dual connectivity checks and exact cavity cycle counts agree; 522 actual boundary edge multiplicity tests and 12 genuine tree-cavity cases.

Separately it computes physical pair-center constraints using exact integer perpendicular vectors and enumerates all admissible actual blocker triples. Across 1,326 actual pair edge/nonedge comparisons with the independently computed Delaunay graph, it finds 1,577 exact positive Farkas obstruction triples. Each of the 52 deleted edges has at least one real certificate, and every one of the 134 triples blocking those previously existing edges includes the actual inserted label. These are exact geometric controls, not validation of the separate strong-net persistence conjecture.
