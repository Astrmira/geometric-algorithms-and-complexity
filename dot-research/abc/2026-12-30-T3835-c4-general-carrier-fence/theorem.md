# The sharp tangential weak fence on a general fixed smooth convex carrier

## 1. Statement and assumptions

Let Gamma be the boundary of a fixed compact planar convex body with nonempty interior, parametrized as a regular embedded C² closed curve. Curvature may vanish, including entire flat arcs or infinite-order flattening; no positive global lower curvature bound is assumed. Let ellipses have prescribed exact aspect kappa>=1, arbitrary translation, rotation and uniform scale.

There is a fixed ambient fence of size O_Gamma(kappa log(2+kappa)) that pierces every such ellipse with at least three distinct boundary contacts with Gamma, and also every limit of such ellipses under same-aspect scaling as used to strictify finite traces. In particular it handles all ellipse traces with at least two separated cyclic runs. The complete-class weak 1/R-net for any finite stock on Gamma therefore has size
    <=ceil(R)+O_Gamma(kappa log(2+kappa)).
For each fixed Gamma and kappa the worst leading weak constant as R grows is 1, by disjoint tiny singleton ellipses. In addition, for every such fixed Gamma the minimum ambient piercing size for ALL prescribed-aspect ellipses with exactly four distinct proper intersections with Gamma is
    Theta_Gamma(kappa log kappa) as kappa→infinity.
The lower uses a local positive-curvature arc, which exists on every regular closed convex C² boundary even when curvature is degenerate elsewhere. The upper and lower constants may depend on Gamma's geometry. No bound uniform over changing supports is implied, and the pure >=three/four-contact fence is distinguished from the weak epsilon-net problem where heaviness matters.

This extends the complete circular fence classification in ../c4_circle_pure_four_cross_fence_sharp and the prior radial upper. Unlike its exact circle lower, this version works on an arbitrary nonconic fixed smooth carrier. It does not use a support or law whose regularity is lost as kappa varies.

## 2. Uniform local geometry on the fixed convex carrier

Parametrize Gamma by unit-speed arclength p(u), with outward normal N(u), tangent T(u), and continuous nonnegative curvature k(u) with p''(u)=-k(u)N(u) in the counterclockwise convention. Compact embeddedness and regularity imply there is a fixed small physical scale a0>0 such that any points within distance O(a) of a carrier point, a<=a0, lie on one short local graph patch of the carrier, and their cyclic arclength distances are O_Gamma(a). Indeed distant parameter arcs have positive spatial separation by compact injectivity; in a small parameter interval tangent directions vary by less than a fixed small angle, so projection on the starting tangent gives a bi-Lipschitz coordinate. The curvature upper bound implies slope derivative bounds O_Gamma(1) in these charts. The carrier has a uniform tubular neighborhood: the normal map
    (u,r) -> p(u)+r N(u)
is locally invertible for |r| sufficiently small because the tangent factor is 1+r k(u) (bounded away from zero), and global injectivity at a sufficiently small uniform radius follows by compactness and local invertibility (a sequence of collisions at r→0 would converge to the same carrier parameter). The image contains a neighborhood of the curve by these same local charts. We use the base arclength and signed normal offset coordinates in this tube. This remains true where k=0.

Any three noncollinear carrier points in one of these short charts have triangle circumradius at least c_Gamma>0. To see it, order their abscissas in the local graph. Its Lipschitz first derivative with constant C_Gamma bounds the difference of consecutive chord slopes by C_Gamma times the full horizontal span. Therefore the sine of their turning angle is <=C_Gamma times that span, while the extreme chord length is at least the span. Menger curvature (twice sine of turning divided by extreme chord length) is bounded, proving the lower circumradius bound. A collinear triple cannot be three boundary contacts of a nondegenerate strictly convex ellipse, so no issue with infinite circumradius arises in the use below.

## 3. Small three-contact ellipse is nearly tangential; uniform fence upper

Take a true ellipse E of major semiaxis a, minor b=a/kappa, a<=a0, with >=3 distinct carrier boundary contacts. Their distances are <=2a, hence within a short graph patch as above. Affinely normalize E to the unit circle. For the contact triangle with circumradius Rtriangle>=c_Gamma, the transformed circumradius is exactly 1. If phi_i is the acute angle of each triangle chord with E's unoriented major axis, the ratio of circumradii obtained from the product-of-three-sides/area formula gives
    product_i sqrt(1+(kappa²-1) sin² phi_i) = a kappa / Rtriangle.
Thus a kappa>=c_Gamma. For kappa>=2 at least one chord satisfies
    |sin phi_i| <= C_Gamma a^(1/3) kappa^(-2/3) <= C'_Gamma a,
because a kappa>=c_Gamma. Chord directions in this short carrier patch differ from the tangent direction at any of the contacts by O_Gamma(a), by the curvature upper bound. Therefore the ellipse major direction v is within O_Gamma(a) of the carrier tangent at one contact p. This argument does not require a carrier curvature lower bound or a particular order of intersections on ellipse branches. If kappa<2 the lower bound a>=c_Gamma/kappa makes the small-scale range empty after decreasing a0; the coarse fence below suffices.

Let z=c+u v, |u|<=a/2, be the actual central major segment of E. From the contact p, center displacement decomposes into components of magnitudes <=a along v and <=b normal to v. Since v is nearly tangent at p, |(z-p)·N(p)|<=C_Gamma a²+b<=C'_Gamma a², using b=a/kappa<=a²/c_Gamma. Also ||z-p||=O(a). In the local carrier graph the vertical height at tangent displacement O(a) is O_Gamma(a²), so the distance of z to Gamma is O_Gamma(a²). For sufficiently small a0, the segment lies entirely in the fixed tubular neighborhood. Its base arclength coordinate differs from p's by O_Gamma(a), so the base tangent stays nearly parallel (up to sign) to v. Along the segment, differentiating z=p(u_Gamma)+r N(u_Gamma) gives
    du_Gamma/dt = (v·T(u_Gamma))/(1+r k(u_Gamma))
where t is physical axial displacement. Its magnitude is bounded below by an absolute positive constant after decreasing a0, and it has consistent sign. Thus the central segment sweeps a base arclength span at least c'a, while remaining within signed normal offset C_Gamma a².

Take dyadic s=(c_Gamma/kappa)2^j up to a0. For a∈[s,2s] choose fixed normal lines along the carrier at base arclength mesh <=c's/4; there are O_Gamma(1/s) of these. Sample points on each normal line within signed-offset interval [-4 C_Gamma s²,4 C_Gamma s²] at pitch <=s/(4kappa). The central major segment crosses at least one of the selected normal fibers, and its crossing lies within the sampling extent. That point has elliptical norm <=1/2. A nearest radial sample is within Euclidean s/(8kappa)<=b/8, hence has actual elliptical norm <=5/8<1. It is a strict interior piercer. Point count per scale O_Gamma((1/s)(1+kappa s))=O_Gamma(kappa), since s>=c_Gamma/kappa. Number of small scales O_Gamma(log(2+kappa)).

For larger a>=a0, cover the entire fixed Gamma with a constant (Gamma-dependent) number of squares of side a0, and apply the previously established homothetic local fence O(kappa) at each cell. Any such ellipse with a contact touches one of these cells. Thus all the three-contact ellipses are pierced within the asserted cost.

The same upper pierces the original finite-trace ellipses after arbitrary tiny strictifying scale perturbations: if a trace has at least two separated cyclic runs on a finite stock on Gamma, the strict sign table has at least four alternating boundary-crossing gaps along Gamma. Each contains a distinct zero by continuity. Select three distinct contacts of the strictified ellipse; for its small-axis case the estimates above are uniform. Passing to the original ellipse as scale tends to its given value, take a convergent contact subsequence on compact Gamma. The bounds a>=c_Gamma/kappa and major alignment relative to that limiting true carrier contact persist. Reapply the actual central-segment/tube proof in the original shape, yielding a STRICT interior piercer even if its crossings coalesce or coincide with other query boundary pieces. The large-axis fence uses just touching. Therefore the fence handles all missed-by-single-interval-net traces at zero margin. Balanced circular rank marks of size ceil(n/ceil(n/R))<=ceil(R) pierce all heavy single-run traces; use them plus this ambient fence. The matching linear lower for fixed kappa uses floor(R) distinct carrier sites and disjoint sufficiently tiny same-aspect ellipses around them.

## 4. Actual noncircular four-cross chord-tip family on a positive-curvature patch

Total exterior turning of a convex closed regular curve is 2pi, so continuity of curvature ensures some open arc has k(u)>=k_min>0. Choose a fixed compact interior subarc of positive length from it, leaving spare room on each end. All constants below depend only on this patch. We may take symmetric arclength endpoints p(m-h), p(m+h) with m uniformly in this chosen interior interval, h∈[s,2s] small enough that both endpoints stay within the larger strictly curved patch.

Let c(m,h) be their midpoint, v(m,h) the unit chord direction in order of increasing arclength, a(m,h) half their chord length (comparable to h), and w(m,h) its perpendicular pointing outward. Take the actual ellipse with center c, major direction v, semiaxes a and b=a/kappa. In centered chord coordinates (t,y) the carrier segment between endpoints is a positive concave graph y=g(t) over [-a,a], with g(±a)=0 and
    c1 (a²-t²) <= g(t) <= c2 (a²-t²).                   (1)
Indeed its small slopes and continuous positive curvature give g'' bounded between negative constants; compare to quadratics with those second derivatives and the same zero endpoint data. Uniformly as h→0, g''(t)=-k(m)+o(1) on the entire chord chart, by tangent alignment and curvature continuity.

The two endpoints are actual ellipse boundary points and are proper transverse crossings because their ellipse gradients point along ±v while graph tangent has a nonzero v component. A point of the same carrier segment lies inside the ellipse precisely when
    g(t) <= (1/kappa) sqrt(a²-t²).
Near either endpoint the ratio H(t)=g(t)/sqrt(a²-t²) tends to zero, by (1). If a kappa is sufficiently large (choose s>=C_Gamma/kappa), then H(t)>1/kappa for all |t|<=a/2, by the lower bound of (1). The two interior crossing roots near the endpoints are proper, not merely zeros: write g(t)=(k(m)/2)(a²-t²)+e(t), with |e(t)|<=o(1)(a²-t²), |e'(t)|<=o(1)a by integrating the uniform g''+k(m)=o(1) and its zero endpoint differences. Then
    H'(t)=[g'(t)(a²-t²)+t g(t)]/(a²-t²)^(3/2).
The baseline numerator is -(k(m)/2)t(a²-t²); the error is at most o(1) a(a²-t²). On |t|>=a/2 and small enough h, its sign is therefore strictly opposite to t. There is exactly one transverse interior crossing in each of (-a,-a/2) and (a/2,a). All four boundary crossings are actual and distinct. No other carrier intersections can occur: every point of the tiny ellipse is within O(h) of p(m), so by embeddedness lies in this same local graph chart if on Gamma; its chord coordinate is restricted to [-a,a], exactly the above segment by monotone local projection. Thus every member of this family belongs to the EXACTLY-four-proper-contact class for all h>=C_Gamma/kappa sufficiently small.

## 5. Pointwise probability bound via distance to Gamma and monotone chord offset

Let s be a dyadic scale starting at C_Gamma/kappa and with 2s<=s0 (s0 sufficiently small fixed for the preceding constructions). Sample m uniformly on the fixed interior arc interval and independently h uniformly in [s,2s]. Write E(m,h) for the actual chord-tip ellipse.

Fix any ambient point z and set D=dist(z,Gamma), a nonnegative distance. Suppose z is contained in one sampled ellipse. In its chord coordinates let (t,y) be z's coordinates and U=sqrt(a²-t²)>=0. Then |y|<=U/kappa. By (1) and the graph comparison with a nearest carrier point,
    c1 U² <= g(t) <= |y| + C_Gamma D <= U/kappa + C_Gamma D.
The middle inequality is elementary: a nearest carrier point is within O_Gamma(s) of p(m), so in the same local graph extension; its graph abscissa differs from t by <=D and height differs from y by <=D; use the bounded local graph slope. Solving the quadratic inequality yields
    U<=C_Gamma(kappa^-1+sqrt(D)),
    |y|<=C_Gamma(kappa^-2+sqrt(D)/kappa)=:D_z.              (2)
Also D<=|y|+g(t)<=C_Gamma s² because b<=C_Gamma s². Thus an eligible scale necessarily satisfies s>=c_Gamma sqrt(D).

Every m for which any h in the scale hits z has p(m) within O_Gamma(s) of z, hence also within O_Gamma(s) of one chosen nearest carrier point (D is fixed and <=C s² for eligible scales). The local chord-to-arclength bound confines all these m to a parameter set of length O_Gamma(s). This uses no unique nearest point assumption for probability; any fixed nearest point suffices by the triangle inequality, and compact embeddedness prevents other remote parameter pieces in the tiny ball.

Fix such an m. The key exact signed minor coordinate is
    y(z;m,h) = (z-c(m,h)) · w(m,h).
It is a strictly monotone function of h on the entire scale interval, with derivative >=c_Gamma h. To check this for C² alone, the uniform symmetric Taylor expansions as h→0 are
    c_h=(T(m+h)-T(m-h))/2 = h p''(m)+o(h) = -k(m)h N(m)+o(h),
    (p(m+h)-p(m-h))/(2h) = T(m)+o(h),
    derivative_h of that last vector = o(1).
For the last identity use T(m+h)+T(m-h)=2T(m)+o(h), and p(m+h)-p(m-h)=2h T(m)+o(h²), in the quotient derivative; the leading terms cancel. Normalizing the chord vector shows v_h=o(1), w_h=o(1), with v→T and w→N. All remainders are uniform on the compact interior arc. Because one h in the bin may hit z, we have ||z-p(m)||=O(s), hence ||z-c(m,h)||=O(s) for EVERY h in that bin. Therefore
    partial_h y = -c_h·w + (z-c)·w_h
                = k(m) h + o(h) >= c_Gamma h
on [s,2s] for all sufficiently small s0. This is the genuine monotone line-displacement mechanism; it holds although the chord direction changes and does not assume the carrier is circular or its curvature derivative exists.

For fixed eligible m, the condition |y(z;m,h)|<=D_z from (2) confines h to length O_Gamma(D_z/s), with relative probability <=min(1,C_Gamma D_z/s²). Multiply by the O_Gamma(s) fraction of eligible m (their sampling interval has fixed positive length):
    Pr_s(z∈E(m,h)) <= C_Gamma D_z/s
                   <= C_Gamma (1/(kappa² s) + sqrt(D)/(kappa s)).        (3)
If a scale violates s>=c sqrt(D), its probability is zero. This is the same geometric sum as on the circle but obtained by local graph curvature and true line displacement.

## 6. Sharp multiscale lower

Use dyadic list s=(C0_Gamma/kappa)2^j with 2s<=s0. For all sufficiently large kappa it has L=Theta_Gamma(log kappa) scales and every sampled ellipse has exactly four proper Gamma intersections by Section 4. Sum (3) over this list: the first geometric term sums O_Gamma(1/kappa); the second either vanishes if D=0 or sums O_Gamma(1/kappa) since only s>=c_Gamma sqrt(D) contribute. Selecting scales uniformly makes the measure of sampled ellipses containing any fixed z at most C_Gamma/(kappa L). A finite piercing set H hits all sampled actual ellipses only if |H| C_Gamma/(kappa L)>=1 by union bound. Therefore all four-proper-crossing ellipses require Omega_Gamma(kappa log kappa) piercing points. The upper of Section 3 applies to this family, giving matching order. No general-position stock is required for this pure hitting problem, and the result is not falsely translated into a lower of that order for an arbitrary heavy query family.

## 7. Noncircular exact controls

replay.py independently constructs actual chord-midpoint ellipses on a strictly curved noncircular quadratic graph y=-x²/2, using rational symmetric graph-coordinate endpoints m±h, actual major a=h sqrt(1+m²), minor a/kappa and true rotated principal direction (1,-m). It certifies four genuine simple intersections by factoring the actual conic restriction into the endpoint factor (u²-h²) times a quadratic with one interior root on each side, checks proper exact root intervals, genuine membership scores at rational probes, the minor-coordinate deficit bound, and exact signed chord-offset derivative in this model. There are 180 actual chord ellipses, 360 strict interior root brackets, 5,400 actual rational membership tests and 5,400 independent signed-offset derivative identities, including 360 strict included probes. The graph chart is a noncircular local control; the analytic Sections 2–6 apply on the full compact general carrier, including the C² and positive-curvature-patch assertions.
