# Nonuniform honeycomb edge sampling for thin rotating ellipses

The setting is weak piercing of all open translates and rotations of a **single planar ellipse** with semiaxes a≥b>0; piercing points need not be input centers. This is a small but rigorous constant improvement of the preceding honeycomb construction; we make no claim of global optimality.

Tile the plane by regular hexagons of inradius d, with edge length 2ℓ=2d/√3. The opposite endpoints of the principal-axis line through any ellipse center c in its hexagon have total separation no more than the length of the longest chord through either endpoint. Let q be the nearer exit (distance L from c), and frame its edge as x=d, y∈[-ℓ,ℓ]. If q is a vertex we can sample it directly. Otherwise q=(d,y).

The farthest squared distance from q to this hexagon is

    4d²+(ℓ+|y|)².

Indeed the convex squared-distance function is maximized at a vertex. The opposite two vertical-edge vertices give this maximum; the two axial-tip vertices (0,±2ℓ) have squared distance ≤d²+9ℓ²=4d²; the same-edge vertices give ≤4ℓ². The half-chord length bound for L thus yields

    L² ≤ d² z_*(y),     z_*(y)=1+(1+|y|/ℓ)²/12.

Also L≤d/p, with p=|u·n_e| where u is the major-axis unit vector and n_e the edge normal. This is because the two distances to the parallel opposite supporting lines sum to 2d/p, and the actual nearer exit can only be earlier. If p=0, exiting at this edge is possible only for a boundary center; a center on a boundary can itself be taken as q with L=0. For p>0 set z=1/p². Let D=d²/a²<3/4, λ=b/a. Since z_*≤4/3, q lies strictly inside the ellipse. This also holds for boundary centers. The actual chord halfwidth w along the edge's supporting line satisfies

    w²/b² ≥ z (1-D min(z,z_*))/(1+λ²(z−1)).         (1)

To see this, the ellipse support h in the edge normal has square a²p²+b²(1−p²), the signed normal distance t of q from c has absolute value Lp, and t²/h²≤L²/a²≤D min(z,z_*). The chord halfwidth identity gives w²=a²b²(1−t²/h²)/h². If p=0 and L=0 then w=a, so the following weaker bound is still valid:

    w²/b² ≥ min{1-D, z_*(1-D z_*)/[1+λ²(z_*−1)]}.   (2)

For z≥z_*, the factor z/(1+λ²(z−1)) is nondecreasing; for 1≤z≤z_*, the derivative of z(1−Dz)/(1+λ²(z−1)) has numerator (1−λ²)−2D(1−λ²)z−Dλ²z², decreasing for positive z. Thus the minimum occurs at an endpoint. These arguments prove (2).

Divide each half-edge into m equal zones. For zone j put s_j=1+(1+j/m)²/12 and

    f_j=min{1−D, s_j(1−D s_j)/[1+λ²(s_j−1)]} >0.
    k_j=floor(ℓ/(2m b sqrt(f_j)))+1.

For any actual q in that zone, the preceding endpoint-minimum argument over 1≤z≤s_j gives w≥b sqrt(f_j), whether or not z_*(q) is at the farther edge of its zone. Subdivide each zone into k_j equal intervals; sample all endpoints of these intervals, including every zone boundary and vertices. This hits the open ellipse: if the actual chord contains a zone endpoint then it is sampled, otherwise q lies strictly inside the zone and ellipse, the entire open chord lies inside this zone (allowing coincident boundary), and its length ≥2b sqrt(f_j) strictly exceeds the sample spacing. A center anywhere on a cell boundary is dealt with identically by taking q=c on any incident edge; no division by p is required then.

The periodic sample density is exactly (6 sum_j k_j−1)/(2√3 d²), since a complete edge contains 2 sum_j k_j−1 interior points and each hexagonal cell has 3 shared edges and 2 shared vertices under periodic counting. Consequently

    density ≤ [ C_m(D,λ) + (6m−1)/(2√3 D κ) ]/(ab)
    C_m(D,λ) = [1/(2 sqrt(D) m)] sum_{j=1}^m f_j^(-1/2),
    κ=a/b.

In the thin limit λ→0, m=16 and D=9/20 give

    C_16(9/20,0) < 126/125 = 1.008,

strictly improving 7/(4√3)=1.010362971... from uniform honeycomb boundary sampling. The rational exact bound is checked by rounding each reciprocal square root up to a multiple of 10^(-12), rounding sqrt(D) down, and comparing the resulting rational sum to 126/125. The asymptotic improvement is modest and the O(m/a²) boundary-point overhead matters for finite aspect ratio; use the minimum of the earlier grid, uniform honeycomb and this nonuniform honeycomb bounds. No uniform claim is made that m=16 improves every positive aspect ratio.

For a finite compact center region C, take only the network points in C+aB (the closed a-neighborhood) after translating the whole periodic network by one phase. Every ellipse still has at least one retained hit; phase averaging gives a phase with at most floor(density·area(C+aB)) points. If C is compact convex the area is area(C)+a perimeter(C)+πa² (with the usual segment limiting convention).

The reference replay is dependency-free Python exact rational arithmetic in Q(√3). It includes the rational thin-limit comparison, actual flat-top regular-hexagonal cells (their neighboring Voronoi geometry was previously replayed, and each actual edge/vertex geometry is also checked here), rational rotations, actual nearest principal-axis exit q and actual farthest-vertex distances, the componentwise support/chord inequalities and actual sampled point with strict ellipse power <1 in the selected zone. It also verifies explicit finite aspect-ratio count comparisons versus the uniform honeycomb and older two-grid construction.
