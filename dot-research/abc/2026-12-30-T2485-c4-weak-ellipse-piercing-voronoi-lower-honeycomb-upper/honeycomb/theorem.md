# Honeycomb boundary sampling improves weak piercing density in the long-ellipse regime

Let E be a fixed planar ellipse of semiaxes a≥b>0, allowed arbitrary rotations and translations of its center. All hitting sets here are weak (arbitrary planar points) and the target ellipses are open. This is a refinement of the earlier two perpendicular rectangular lattice construction, not a claimed sharp global covering density or a strong ε-net theorem.

Tile the plane by congruent regular hexagons of inradius d, circumradius/side length s=2d/√3. The genuine triangular lattice of cell centers yields this tiling: for a flat-top circumradius s, center generators are (3s/2,√3s/2) and (0,√3s); the six nearest neighbors have distance √3s. Their perpendicular bisectors bound a hexagon of radius s and inradius d. All other center distances are at least 3s, so no other bisector cuts the hexagon. These are the center Voronoi cells and tile the plane. Shared edges and vertices are counted once.

For an ellipse center c in a hexagonal cell, let u be its major-axis direction and v perpendicular. Let

    m=max{ |u·n| : n is one of the six outward edge unit normals },

so √3/2≤m≤1 because the three unoriented normal directions are equally spaced modulo π. For the opposite supporting lines of a maximizing normal, the two distances along ±u sum to 2d/m. Therefore the nearest actual exit q of the line c+R u from the cell is at distance L≤d/m from c: the line may leave earlier via another edge, which only improves this bound. At q choose an incident hexagon edge. Let its unit normal be n_e and tangent e, put h_e²=a²(u·n_e)²+b²(v·n_e)², and let t be the normal offset of the exit edge from c. Then

    t=L |u·n_e|,    t/h_e ≤ L/a,    h_e ≤ sqrt(a²m²+b²(1−m²)).

If d/(√3/2)<a the exit q lies strictly inside the ellipse. From the independently proved ellipse line-chord identity (half-length ab/h_e times sqrt(1−t²/h_e²)), the actual open chord along the infinite exit edge line has half-length at least

    w(m)= b sqrt((z−d²/a²)/(z[λ²+(1−λ²)z])),
    z=m²∈[3/4,1],  λ=b/a.                            (1)

Indeed t/h_e≤d/(am) and the h_e upper bound give precisely (1). The bound remains valid for a cell-boundary center (L=0), including a line through a vertex. If q is a vertex it is a sampled point already.

Take d²=3a²/7. The function (z−D)/(z[λ²+(1−λ²)z]) for D=d²/a² has derivative with numerator `D λ²+(1−λ²)(2Dz−z²)`, nonnegative up to at most one positive critical point and nonpositive afterward. Thus its minimum on [3/4,1] is at an endpoint. At z=1 it is 4/7; at z=3/4 it is 12/[7(3+λ²)], the smaller value for λ>0. Every exit edge chord therefore has guaranteed half-length

    w = b sqrt(12/[7(3+λ²)]).                         (2)

Subdivide each actual hexagon edge into an integer k=floor(s/(2w))+1 equal intervals, sampling endpoints and all internal division points. Spacing s/k is strictly smaller than 2w. If the open chord contains an endpoint of the exit edge, that sampled vertex hits the ellipse. Otherwise its actual intersection with the edge contains the entire open chord (possibly with an endpoint on its boundary), since q on the edge is strictly inside and neither edge endpoint is inside. Its length ≥2w then guarantees an interior sampled point. Thus the honeycomb sample hits every open translate and rotation, including all boundary-center cases.

Each hexagonal cell has six edges shared by two cells and six vertices shared by three, so the periodic sample has density `(3(k−1)+2)/A_hex`, where A_hex=2√3 d². Equivalently there are 3(k−1)+2 distinct sample classes in a center-lattice fundamental cell (the same count follows by finite tiling patches and boundary-order correction). Using k≤s/(2w)+1 yields

    density ≤ 1/(2 d w)+1/(√3 d²)
            = [7 sqrt(3+κ^(-2))/12 + 7/(3√3 κ)]/(ab),   κ=a/b.    (3)

As κ tends to infinity the leading constant is 7/(4√3)=1.010362..., improving the two perpendicular rectangular-grid constant 3√2/4=1.060660.... This is independent of how rapidly the minor width tends to zero. Relative to the proven fixed-orientation Voronoi lower 2/(3√3 ab), the large-region, large-aspect ratio of the two bounds is 21/8, instead of 9√6/8. We do not claim this is optimal among all periodic point sets. For moderate aspect use the better preceding square/rectangular grids as well; the endpoint-subdivision term in (3) is important before the asymptotically thin regime.

For a finite compact convex center region D, every ellipse's chosen sampled point lies within Euclidean distance a of c. Retain just the network points in D+aB. Any global translation phase of the periodic sample still covers every orientation. Averaging the count over one period cell gives the product of the exact density `(3(k−1)+2)/A_hex` with area(D+aB), so some phase realizes at most its floor. The usual planar convex Steiner formula gives area D+a perimeter D+πa² (degenerate center domains can be treated directly as their Minkowski neighborhoods). This is a finite-region bound; for a long ellipse on a domain of small diameter, the previously established projection-skeleton bound is often much sharper than the area-plus-boundary density estimate.

`replay.py` uses exact arithmetic in Q(√3) for genuine regular hexagons with rational circumradius close to 2a/√7, with conservative rational chord lower bounds for each tested a,b. It checks the six real nearest-neighbor Voronoi halfplanes and the other-neighbor exclusion, exact nearest principal-line exits, the quantitative axial direction bound, actual rational-angle ellipse powers at all sampled points, and the exact finite hex edge count/density. The samples are physical points of the genuine honeycomb, not a surrogate rectangle or artificial sign matrix.
