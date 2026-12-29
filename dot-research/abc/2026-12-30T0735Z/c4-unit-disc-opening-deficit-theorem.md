# Exact unit-disc opening deficit of a near-critical ellipse: joint curvature-degeneracy and clearance scale

This refines the directed singleton shape order and the four-site failure witnesses by an exact metric-geometry quantity. Normalize the desired smaller ellipse K to the closed Euclidean unit disc. Rotate or exchange axes so the comparison ellipse L has semiaxes 1≤A≤B. (If A<1 there is no contained K translate at all.) Let
    D=L⊖K={c:c+K⊆L}, U=D+K.
The opening U is exactly the union of all contained unit discs; a singleton witness using L transfers to K whenever its target lies in the interior of U.

**Theorem.**
If B≤A², the unit disk is a Minkowski summand and U=L. If B>A²,
    d_H(L,U)=Δ=B−1−sqrt((B²−A²)(A²−1))/A
             =(B−A²)²/[A²(B−1+sqrt((B²−A²)(A²−1))/A)].              (1)
The Hausdorff gap is maximized at the long-axis tips. This formula also applies at A=1, where D={0}, U=K and Δ=B−1. Thus, in the regime of A,B bounded and close to critical, writing e=B−A²>0 and h=A−1≥0,
    Δ ≍ e²/(h+e).
The nondegenerate A>1 fixed limit is quadratic in curvature excess, while at A=1 the opening defect is linear. This is an exact finite-geometry refinement; it does not by itself give a strong epsilon-net size.

If the designated singleton in a successful translated L witness has Euclidean distance to its boundary >Δ in the K-normalized chart, then it can also be isolated by a K translate strictly inside L. More generally depth >1 also trivially suffices since the K disk centered there fits. Hence a singleton failure must lie within min(Δ,1) of the L boundary. The Δ bound is sharp in order in the near-critical cases below. We do not claim its global equality with the maximum obstruction depth for very elongated L.

## Erosion support function

Write unit normal n=(cos θ,sin θ), u=|sin θ|, C=B²−A², and H(u)=sqrt(A²+C u²), the support of L. A point c belongs to D iff
    c·n <= h_L(n)−1 for every unit n.
Assume A>1 and B>A² and put
    u_c=A sqrt(A²−1)/sqrt(C) ∈(0,1),
    y0=sqrt(C(A²−1))/A.
The support of D is exactly
    h_D(n)=H(u)−1       if 0≤u≤u_c,
           y0 u        if u_c≤u≤1.                               (2)
At u_c, H=A² and H−1=y0 u_c, H'=C u_c/A²=y0, so the piecewise function and its θ-derivative agree. On the side branch, the radius of curvature in support coordinates is
    h_D+h_D''= A² B²/H³−1 >= B²/A⁴−1>0.
On the tip branch h_D is the support of the tip point (0,±y0), so h_D+h_D''=0. The C¹ piecewise smooth function has nonnegative curvature measure, hence is a convex support function by the direct support-curve argument in c4-singleton-shape-order-phase-theorem.md. It lies below H−1 everywhere: on the tip branch H(u)−1−y0u is convex in u, with derivative zero and value zero at u_c.

Thus the body with support (2) is contained in D. In the converse direction the side support bounds are imposed by the erosion inequalities themselves. For the upper tip cone, every unit n with n_y≥u_c is a nonnegative linear combination of n±=(±sqrt(1−u_c²),u_c). Those two imposed inequalities give c·n≤y0 n_y. Reflection supplies the lower tip. Hence D has precisely this support function. When A=1, horizontal width forces c_x=0, and the contained unit disc's point (1,c_y) gives 1+(c_y/B)²≤1, so c_y=0.

Independent direct calculation of the top center: a unit disk centered at (0,y) lies in L iff the maximum over v∈[−1,1] of
    (1−v²)/A² + (v+y)²/B²
is at most one. In the failing case its highest feasible y is y0 above; the quadratic concave vertex v=y0 A²/C=u_c lies in [0,1] and its value is exactly one. At the curvature-safe case B≤A² the top tangent disk fits at y=B−1, agreeing with zero opening gap.

## Exact Hausdorff gap and joint precision order

The support of U equals h_D+1. There is no support gap on the side branch; on the tip branch the gap is
    H(u)−1−y0u.
This is convex in u on [u_c,1] with zero at the left endpoint. Its maximum is at u=1, giving Δ=B−1−y0. Squaring and subtracting,
    (B−1)²−y0²=(B−A²)²/A²,
which proves (1). For compact convex sets the Hausdorff distance is the supremum of the absolute support gap (equivalently, the least t such that both sets lie in one another's t-neighborhoods); here U⊆L. If A=1, the same gap is max h_L−1=B−1.

The denominator of (1) lies between A²(B−1) and 2A²(B−1), and B−1=(A−1)(A+1)+e. Thus for A in a fixed bounded range including one, there are absolute/bounded-range constants in Δ≍e²/(h+e). This explicitly captures the transition as h and the curvature excess both vanish, including h=0.

Any p with distance r>Δ to ∂L satisfies n·p≤h_L(n)−r<h_U(n) uniformly, so p lies strictly inside U. The Minkowski interior argument gives a contained unit disk with p strictly inside. Therefore arbitrary outsider stock strictly excluded by L is also excluded by K. Depth >1 suffices directly, since centered K fits.

Near criticality the order of the depth bound is attained: for 0<η<Δ, the axis point p=(0,B−η) lies outside U. If η≤A²/B, its nearest L boundary is the top point and its depth is exactly η. Indeed the minimum support gap H(u)−(B−η)u over u∈[0,1] is at u=1, since H'(u)≤C/B=B−A²/B≤B−η. For A fixed >1 and e→0, or A=1 and e→0, Δ≪A²/B. Taking η=Δ/2, the finite-outsider compactness construction blocks all K translates containing p while L strictly realizes the singleton. This proves the sharp near-critical target-depth scales without optimizing the cardinality or all exclusion margins. The explicit four-site local witness from the previous note also attains order e² depth and strict power cover gap in any bounded nondegenerate A>1 regime: curvature excess κ−1=e/A², choose t² comparable to κ−1 with a small constant; then both local protrusion and cover margins are of its squared order. Do not equate the sharp point-depth scale with the margin to every outsider site in the degenerating A=1 regime.

## Exact controls

The companion script proves/replays the algebraic curvature and gap identities, evaluates both support branches at many rational unit normals using exact algebraic comparisons, checks the transition normal, nonnegative curvature, toe-cover cone coefficients and direct top-center circle containment. It includes the rational example A=5/4,B=13/4 with y0=9/5 and Δ=9/20; a series approaching B=A² at A=2; a joint A→1 and e→0 series; and the exactly degenerate A=1 case. These finite controls supplement the analytic all-shape theorem. The normalized clearance statement is affine-meaningful: transform both original ellipses so K is the unit disk before measuring Euclidean distance.
