# Narrow one-axis rotation family, arbitrary relative clearance: exact affine-line transfer to spherical prolate bodies

## Corollary of the positive-thickness affine-flat nerve transfer, strengthened orientation geometry

In any ambient dimension d>=3, prescribe any nonzero angular aperture beta>0 and any inner homothetic factor xi in (0,1]. For every C there is a rational finite spherical stock and one common prolate ellipsoid with positive half-axes (a,b,...,b), a=1/4, such that

* every selected query has center on a label and its long axis lies **exactly in one common coordinate plane**, within angle beta of one fixed direction; the orientations require only rotations about one fixed axis (in that coordinate plane);
* each selected query contains k labels strictly in its concentric factor-xi homothet, hence is heavy even after that prescribed shrink; piercing points are allowed anywhere in the full unshrunk ellipsoid;
* the weak piercing number of these actual queries is greater than C n/k.

For arbitrarily large instances the corresponding strong lower with the same orientation and inner margin restrictions is Omega(R log R), using the recent strong-line theorem cited in the previous transfer; the standard VC upper matches along that sequence. Thus even an arbitrarily tight but nonzero one-parameter rotation window and any fixed relative clearance do not yield a uniform linear finite weak bound across thin shapes. The aspect ratio is allowed to grow, as required; this is not an assertion about one fixed positive minor axis. For xi=1 the statement is the strict unshrunk case. The previous transfer's exact incidence/nerve/fractional-hitting conclusions also hold here.

## 1. Make actual source line directions nearly parallel

Start from a finite rational planar stock and its designated rational line family from the previous transfer (using Alon 2012 Theorem 1.3 for the weak lower, or Hoshen–Samotij 2026 Theorem 1.1 for the separate strong lower). Each designated line meets the stock. A rational invertible affine map preserves exact traces, concurrency, and weak/strong piercing numbers. In particular for a finite family of equations alpha x+beta0 y=gamma choose rational c avoiding the finitely many values for which beta0-c alpha=0; if alpha=0 the condition is automatically satisfied. Under

    (x,y) -> (x+c y, delta y)

with rational delta>0, every line direction has horizontal component nonzero, and slope -delta alpha/(beta0-c alpha). Choose sufficiently small delta so the absolute slopes of **all** these lines are less than min(1/100,beta/10). Their unoriented long-axis directions can be sign-chosen to point right, then each angle from e1 is <beta. This is an exact affine transform, not a projection removing any incidences. Similarly any finite family of ell-dimensional direction subspaces of R^m can be made graphs over the same ell-coordinate plane by a generic rational coordinate change, then compress all other coordinates to make the graph slopes as small as desired. Only the planar line special case is needed for the one-angle conclusion here.

Include all (now transformed) pair intersection points together with the stock as candidate set. Let M>=1 be an integer bounding all their norms, B>=1 bound the absolute integer line coefficients after clearing rational denominators in this *flattened*, but not yet uniformly shrunken, instance. Let Q>=1 be the common rational denominator of stock coordinates. Fix a rational xi0 in (0,xi], say xi/2<xi0<=xi. Choose

    lambda=xi0/(10^6 B³ Q M²), eta=lambda M,
    a=1/4, b=128 eta²/xi0.

Uniformly scale the flattened configuration by lambda and stereographically map its labels/candidates to the small sphere cap about S=(0,0,-1); coordinates are rational. All scaled planar points have norm <=eta. For a flattened line alpha x+beta0 y=gamma, its lifted plane normal is n=(alpha,beta0,lambda gamma) and passes through north, as before. Choose query center C to be the lift of a label on that line.

## 2. A genuinely horizontal long axis, not the sphere tangent direction

The long axis is the **horizontal vector**

    e=(beta0,-alpha,0),

sign-chosen so e_1>0. It lies in the lifted plane's direction space because n dot e=0. Its angle from e1 is exactly the scaled planar source direction angle. Consequently the body orientation is realizable using only a rotation in the first-two-coordinate plane, with angle in the prescribed window (all minor widths equal). Unlike the earlier tangent-line variant, it has zero vertical tilt exactly, for every label position. This is important for a truly one-angular-parameter orientation restriction.

Let p and q be any two scaled planar points on the same line, of norms <=eta, and write c0 for their common planar unit-normal projection. Then |c0|<=eta. Under the stereographic lift J, the horizontal difference in that normal direction has magnitude

    |2 c0/(1+||p||²)-2 c0/(1+||q||²)| <= 2 eta³,

since | ||p||²-||q||² |<=eta². The vertical difference has magnitude at most 2 eta² (use z(r)=-1+2r²/(1+r²)). Hence the distance of J(p)-J(q) to the horizontal long direction is at most

    sqrt((2 eta³)²+(2 eta²)²) <= 3 eta²   (eta<=1).

Its total length is at most 4eta. Thus every intended line-stock incidence and every candidate common point has normalized squared prolate score bounded by

    (4 eta/a)²+(3 eta²/b)²
      = (16 eta)²+(3 xi0/128)² < xi0² <= xi².

The first term is tiny because eta=lambda M<=xi0/10^6. So all actual needed points are strictly inside the prescribed inner homothet, not merely the unshrunk body. This uses finite positive physical axes and no curvature approximation. The same elementary estimate holds for any original affine flat, with the common orthogonal projection c0 now a vector rather than scalar; the ell long directions can all be taken horizontal, spanning precisely the original direction subspace, and the ellipsoid has the remaining axes b.

## 3. No incompatible hit or spurious trace, even on the unshrunk body

Every physical prolate ellipsoid point has distance at most b from its lifted plane, since the only long axis is within the plane. Its center is within distance 2eta of S, so every such point satisfies X_z<-1/2. The stereographic projection of a weak point, divided by lambda, therefore has original flattened-line residual of magnitude <=2Bb/lambda. With the choices above,

    2 B b/lambda = 256/(10^6 B² Q),
    12 B³ b/lambda = 1536/(10^6 Q) < 1.

The first bound is <1/Q, excluding all off-line stock labels even from the *unshrunk* physical bodies. The second is the contradictory upper bound for the integer pair/triple inconsistency circuit (coefficient sum <=6B² and right-hand nonzero integer magnitude >=1). Hence every physical simultaneous unshrunk-body hit corresponds to a consistent set of source lines. Conversely a representative of any consistent source subfamily lifts to a strict point in ALL the factor-xi0 inner ellipsoids. It follows that the entire nerve, the stock traces, ordinary and fractional hitting are exactly preserved both for the inner and for the outer chosen family. In particular a weak point allowed outside the stock, or inside only the large unshrunk range, cannot defeat the imported weak line lower.

For d>3 use exactly the same first three coordinates and extend with more thin axis widths b; projection to the original three coordinates decreases quadratic score. Thus the orientation family is still rotations only in the same horizontal 2-plane in any d>=3. If desired perturb stock to affine general position with rational points on the full sphere and translate centers correspondingly, holding all orientations fixed. Finite strict trace and inner margins persist for sufficiently small displacement, and the circuit residual calculation remains strict with b replaced by b+maximum displacement. A formerly concurrent lifted candidate is still strictly in all relevant inner homothets by continuity. Centers remain actual stock labels, and the angular restriction remains exact. Note that no lower here is asserted for a fixed aspect ratio or for beta=0. We may always shrink lambda further to allow arbitrarily large actual aspect ratio even for extremely small beta.

## 4. Exact independent controls

The replay uses three actual rational combinatorial-line stocks, preserving all line incidences under the rational shear and flattening. It uses explicit angle bounds 1/64, 1/1024 and 1/65536 radians and inner homothetic factors 1/2, 1/16 and 1/128 respectively. For every designated line it checks a truly horizontal rational major direction, exact tangent-plane projection and slope constraint. The quadratic scores of all intended rational spherical labels and all concurrent representative lifts lie strictly below xi²; all outside labels are excluded even from the full body. The actual positive-thickness residual bound and all pair/triple incompatible integer circuits are checked, with independent rational weak points near lifted candidate points. The unbounded-order statement imports the cited line lower theorems, not these small finite stock counts.
