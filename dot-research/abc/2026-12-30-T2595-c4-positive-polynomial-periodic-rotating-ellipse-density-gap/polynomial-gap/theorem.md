# Polynomial explicit positive density gap by geometric localization rather than graph expansion

This improves the previous explicit periodic density gap (which used an exponential graph-neighborhood bound). Fix aspect κ=a/b>1. Put

    A0=3√3/2,
    α=(κ²+3)²/(16κ) for κ≤√3;  α=9(κ+κ⁻¹)/16 for κ≥√3,
    μ=√α−1,
    R=κ+4,   L=ceil(4(R+1)+9)+1,
    η=μ/(2κ),
    h=min(1/20, η/(25L²)),
    ε=(h/20)²,
    δ_poly(κ)= ε/[A0 π(R+3)²] > 0.

Then a genuine periodic point set piercing all translates and rotations of the fixed closed ellipse must have density

    ab · density ≥ 2/(3√3)+δ_poly(κ).

This is a fully explicit and polynomial-sized improvement from the preceding exponential estimate. The displayed conservative improvement is of order (κ−1)^4 as κ↓1, and κ^(-7) as κ→∞; those are orders of this lower-bound formula, not a claim of sharp order of the true optimal gap. The same lower holds for open ellipses, and for every finite parallelogram center domain after periodization; choosing a sufficiently fine finite center/rotation mesh with inflation preserves a strict improvement, using the earlier precise containment argument.

## 1. Recall the verified local geometry

Normalize the initial fixed axial orientation to the unit disk. For the normalized periodic stock of density ρ let A0=3√3/2 and σ=A0−1/ρ. Genuine convex Voronoi cells lie in radius-one disks and their average side count is ≤6. Their nonnegative tangent slacks S_p from the previous proof have average ≤σ. Declare a cell good if S_p≤ε, otherwise bad. The good-cell argument proved that each good polygon has exactly six sides, its vertices lie within h of a regular unit-circumradius hexagon anchored at that owner, and a good owner has distance at least one to every other site. Across any actual chain of ℓ good-cell adjacency edges, the endpoint differs by at most 25hℓ² from a node of the ideal triangular lattice determined by the initial good cell. These estimates follow from the radial/angle area defect, side normal error≤4h, support distance error≤5h, actual neighbor vector error≤17h and adjacent ideal normal matching≤8h; see the preceding fully quantitative proof. Here h=20sqrt(ε)≤1/20, so all its local conditions hold. The number m_bad of bad cells per periodic fundamental domain is bounded by Nσ/ε where N is the number of sites in that domain.

## 2. Spatially find a root with a wholly good neighborhood

Instead of expanding the adjacency graph, enlarge every bad owner by a closed Euclidean disk of radius R+3. Their union in the quotient torus has area at most m_bad π(R+3)²: the image of each planar disk under the period quotient has area at most its original area, including all wrapping/overlaps. Thus if

    (σ/ε) π(R+3)² < A0−σ = 1/ρ,

the union occupies less than the full quotient area N(A0−σ). There exists an actual planar point x of distance strictly greater than R+3 from every bad owner (taking any representative of an uncovered quotient point). Since the normalized stock covers unit disks, choose a nearest actual site p0 within distance 1 of x. It is good, and every actual site in B_(R+2)(p0) is good by the triangle inequality. Translate p0 to origin.

For any site p∈B_R, choose a straight segment from the origin to a generic endpoint inside p's Voronoi cell at distance less than one from p. The path has length ℓ≤R+1 and can be chosen to cross edges but avoid vertices, by the same local finite geometry as before. All visited owners are within distance one from this segment, hence in B_(R+2), hence good. They are distinct by convexity of cells and are pairwise ≥1-separated by their goodness. Their disjoint open radius-1/2 disks lie in the closed 3/2-neighborhood of this straight segment, whose area is 3ℓ+9π/4 by a rectangle and two semicircles. Consequently the count of visited cells is at most 12ℓ/π+9 < 4(R+1)+9. The adjacency path length is therefore no more than L. This is a genuine one-dimensional tube packing estimate, not a bound by the number of abstract graph paths.

The preceding local geometric chain estimate now implies that every actual site p∈B_R lies within 25hL²≤η of some point of the one ideal triangular lattice anchored at origin.

## 3. The true empty ellipse and the explicit coefficient

The physical inverse image of that normalized ideal lattice has covolume A0 ab. The exact Bravais worst-rotation theorem gives an actually attained metric hole of radius at least √α=1+μ for some physical rotation. Translate the hole center by an ideal lattice vector into the normalized fundamental parallelogram at origin with two side lengths √3; its normalized distance from origin is at most 2√3. The normalized image of the closed physical ellipse about this center lies in B_R, since its radius about its center is at most a/b=κ.

If any actual stock site were in the image, the ideal lattice approximation in §2 is within normalized distance η, hence within physical ellipse metric distance κη=μ/2. The approximating ideal point is then within metric distance 1+μ/2<1+μ of the hole center, impossible. Thus the spatial-root condition in §2 contradicts universal closed-ellipse coverage. It follows that

    σ ≥ A0 ε/[ε+π(R+3)²].

Substitute ρ=1/(A0−σ) to obtain the displayed exact lower bound. This avoids exponential growth completely. Near κ=1, μ is Θ((κ−1)²), while R,L stay bounded, so the stated δ_poly is Θ((κ−1)^4). For large κ, μ=Θ(√κ), η=Θ(κ^(-1/2)), R and L are Θ(κ), h=Θ(κ^(-5/2)), ε=Θ(κ^(-5)), so δ_poly=Θ(κ^(-7)). Even at moderate aspects the actual coefficient is deliberately very small.

## 4. Actual exact controls

The independent replay adds a genuine periodic defect site per large fundamental triangle-lattice patch, verifies the finitely many affected Voronoi polygons by actual halfplane clipping, separates the exact unchanged good hexagons from genuinely bad polygons, and verifies both the spatial union-area budget and an explicit normalized root separated from all the bad cosets by the required radius. In a true good lattice patch it computes actual straight-segment intersections with six-sided Voronoi cells via exact interval clipping, checks the true owner-to-segment distances and pairwise separation, and checks the linear tube count for several paths. It evaluates rational conservative versions of δ_poly for seven actual aspect inputs, using a lower square-root margin and upper π=22/7 and √3<7/4. The exact local stability/chain controls remain in the preceding package.
