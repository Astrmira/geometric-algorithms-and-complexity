# A3/A1. Sharp robust-exact union cost under arbitrarily small independent perturbations

## Scope and sharp bounds

For n>=3 strictly convex planar sites, consider exact nearest retrieval by strict greedy for every external query and every start. Edge weights for this section are their Euclidean lengths at the **nominal** stock. The nominal exact minimum graph is the full Voronoi-facet adjacency graph; the minimum exact graph required simultaneously for all realizations in independent position disks is their union over realizations, without a plane restriction. This follows from the preceding full-facet birth and union characterization. Plane robustness is a separate infeasibility question when diagonals cross.

Let L_nom and L_rob be these nominal and robust geometric graph costs. Then the exact finite-size suprema of L_rob/L_nom are
```
floor(n^2/4)/2                                      (all strict-convex stocks, cocircular allowed);
max((n-1)/2, floor(n^2/4)/3)                         (nominal general position, no four cocircular).
```
The lower examples can have uncertainty radii arbitrarily small relative to the nominal minimum point spacing, and even all realizations preserving the nominal strict-convex order type. In the general-position case the nominal stock can additionally have all pair distances distinct. Thus a quadratic cost blowup of robust exactness can be caused by arbitrarily small positional uncertainty. This compares fixed nominal weights of the required union graph, not worst-case length of its edges as they move.

## 1. Upper bounds via cut integration

The robust union is a subgraph of the complete graph K on n sites. For any generic line separating a sites from n-a, K has a(n-a) crossing edges. For a nontrivial cut of a strictly convex stock its hull cycle crosses exactly twice. Since the nominal full-facet graph contains the hull cycle, pointwise the complete cut count is at most floor(n^2/4)/2 times its crossing count.

If the nominal stock is in general position, its full-facet graph is a triangulation. Its cut count is at least two, and at least three whenever both sides contain two or more sites. To verify the latter, a cut with only two crossings would cross no internal diagonal, so the chord of the convex polygon cut out by the line lies in a single triangle. Its two crossing sides would both be hull sides, sharing an ear vertex of that triangle. Such a line cuts off just that single vertex on one side, contrary to both counts at least two. Thus for every nontrivial cut
```
Kcross/Tcross <= max((n-1)/2, floor(n^2/4)/3).
```
Integrate these inequalities over cut offsets along every unit direction, then over directions theta in [0,pi]: the integrated crossing count is the sum of absolute projected lengths, and the integral absolute projection of an edge is twice its length. This gives both stated cost upper bounds. (For n=3 both reduce to 1.)

## 2. Arbitrarily small perturbation can require the complete graph

For a strictly convex stock on a common circle of radius one, at any positive uniform movement radius delta, move a chosen pair of endpoints radially inward by the same tiny positive amount and leave every other site on the original circle. The smaller concentric circle contains exactly these two endpoints on its boundary and every other site strictly outside. This forces the full-facet edge between those endpoints in that realization. Doing this separately for all pairs proves G_delta=K. The same argument applies to any nominal stock within delta/4 of the cocircular stock pointwise: leave the other endpoints at the original circle positions and move the chosen pair inward from there by delta/2; every actual displacement from nominal is then <=3delta/4. Choose delta smaller than all desired separation and order-type stability clearances of the original stock, and choose the nominal perturbation sufficiently small as well. All realizations remain distinct and strictly convex in the same order, yet robust union is complete. For n>=4 no common plane exact graph exists, while the finite cost comparison here allows the crossing union.

## 3. Any convex triangulation can be realized arbitrarily near the cocircular stock

We give a direct lifting argument to control the general-position nominal triangulation. Given any triangulation T of a strictly convex polygon with vertices p_i on the unit circle, for each interior diagonal e choose a linear function ell_e vanishing on its supporting line, nonzero elsewhere. Set
```
f(x)= sum_e max(0,ell_e(x)).
```
This function is convex. A diagonal's line splits the polygon along that diagonal; no other triangle of its triangulation crosses it. Consequently f is affine on every triangle of T. Across the interior of each diagonal its own term gives a strict convex bend, while every other term is locally affine (their diagonal lines cannot cross it within the polygon except at endpoints). Let h_i=f(p_i). The piecewise-linear lifted interpolation of heights h_i is exactly f and is strictly convex across every interior diagonal.

Perturb each vertex radially to p_i(epsilon)=(1+epsilon*h_i/2)p_i. Its lifted Euclidean squared height is
```
||p_i(epsilon)||^2=1+epsilon*h_i+epsilon^2*h_i^2/4.
```
In the in-circle determinant for each pair of triangles sharing a diagonal, subtract the constant 1 from the lifted-height column and factor out epsilon. The resulting determinant tends to the determinant with original xy coordinates and lifted heights h_i, whose strict sign expresses the convex bend proved above. Thus for sufficiently small positive epsilon every local Delaunay inequality of T becomes strict for the radial perturbation, while the original polygon's orientation signs persist. The local-lift convexity criterion establishes that T is its Delaunay triangulation. Additional smaller generic perturbations avoid all four-site cocircularities and pair-distance equalities while preserving these strict local signs. Hence any desired triangulation is realizable in an arbitrarily small neighborhood of the original cocircular convex stock.

## 4. Sharpness with antipodal clusters

Take a cyclic group of a points in a narrow arc near one end of a diameter on the unit circle, and the remaining b=n-a near the opposite end. Let both arc diameters tend to zero at fixed n. The convex hull perimeter tends to 4, while the complete cost tends to 2ab (cross-cluster lengths tend to 2, same-cluster lengths tend to zero).

For the cocircular nominal stock the full-facet adjacency graph is just the rim polygon: the Delaunay subdivision has one empty co-circular face. Thus choose a,b as balanced as possible, giving nominal exact cost tend to 4, robust cost tend to 2 floor(n^2/4), ratio tending to floor(n^2/4)/2. Take independently chosen delta values arbitrarily small compared with the within-cluster separation.

For the general-position nominal stock choose a desired triangulation with minimal cross-cluster edges. When both a,b>=2, triangulate each cluster's own convex chain polygon with short diagonals and triangulate the intervening quadrilateral by one cross-cluster diagonal. Precisely the two cross hull sides and this one interior diagonal are long, so nominal Delaunay cost tends to 6. If one cluster is a single site, make it an ear with only the two cross hull sides long, giving nominal cost tend to 4. By the radial-lift realization just proved, realize either desired triangulation arbitrarily close to its base cocircular positions while still within delta/4 of them. Robust union remains K. Balanced clusters yield the ratio floor(n^2/4)/3 (when valid a,b>=2) and the singleton ear yields (n-1)/2. Taking the better construction matches the upper bound, including n=3. This establishes both exact finite-size suprema.

As an edge-count comparison alone, these examples also force the complete graph out of a nominal rim (n edges) or triangulation (2n-3 edges); the potentially quadratic length ratio is stronger, due to the contrast between short intra-cluster and long cross-cluster edges.

## 5. Exact independent controls

The replay constructs 33 rational two-cluster base-circle stocks, n=3,4,5,6,9,14, with singleton or balanced splits and arc scale exponents 4,32,96. It uses rational stereographic circle points scaled to an integer common radius, chooses the desired ear/three-cross-edge triangulation, and computes integer hinge heights from signed diagonal orientations. It makes tiny radial perturbation plus rational jitter, then checks all pair-distance distinctness, all triple orientations, every quadruple noncocircularity, and recovers *all* Delaunay triangles via the independent translated BigInt incircle determinant, exactly matching the desired triangulation. It checks each complete-graph pair's explicit inward-circle witness against its nominal movement disk, verifies pairwise disk disjointness and the minimum-separation-relative uncertainty bound (delta below 2^-126 of the nominal spacing), and checks order-type stability by the exact determinant/longest-side half-altitude criterion for every triple (both base and perturbed stock). It records rigorous rational lower ratios: sum of complete cross-pair horizontal displacements divided by Manhattan upper length of the nominal rim or chosen Delaunay graph. Across the banks: 27,552 full incircle comparisons, 957 complete-edge occurrence witnesses and 5,790 order-radius checks. Large integer coordinates are reconstructed deterministically by the replay and represented in the stored output by a compact rolling arithmetic checksum and scale digit count; small representative coordinates are explicit. No floating Delaunay, circle or length feasibility is used.

Files: A3-robust-complete-union-sharp-price-replay.js and `-data-1.json` plus `-data-2.json` (two consecutive case arrays; concatenate under "cases" to compare parsed Node output). Dependencies: A1-external-query-local-cell-factor.md and A3-robust-Voronoi-facet-birth-decision.md for exact full-facet union characterization, A3 robustness order-radius theorem for half-altitude criterion (or the elementary minimum strip-width argument), and the standard local convex lift proof supplied in A3-robust-external-Delaunay-annulus-threshold.md.
