# Intrinsic metric-medial-axis characterization of conic compatibility and polynomial contact traces

## Main results

Let Gamma be a fixed C² strictly positively curved planar oval with arclength-comparable law, and Q a fixed normalized physical SPD matrix. Transform the plane by an invertible linear map L with L^T L=Q, so physical shape-Q inscribed ellipses are ordinary Euclidean disks in the transformed convex body. Write R(c) for squared Euclidean distance of an interior transformed point c to the transformed boundary.

Call a point of the metric medial axis REGULAR TWO-CONTACT if its nearest boundary points are exactly two distinct contacts and both are NONFOCAL: for the transformed actual arclength curve gamma the second derivative of |gamma-c|² at each contact is strictly positive (equivalently radius×curvature<1). This is precisely the region of true geometrically strict double-contact shape-Q selectors.

We prove the intrinsic equivalence:

**Quadratic medial trace — strong conic atom equivalence.** There exists a genuine positive-arclength conic atom of Gamma for which Q has POSITIVE conditional intensity of true geometrically strict matched origins (at its own regular scalar index) if and only if the regular two-contact metric medial axis has a straight line L0 and a subset E⊂L0 of positive one-dimensional measure on which its squared radius function is the restriction of a real polynomial of degree at most two. The conic atom induced by such a trace has positive arclength at both contact branches, both contacts belong to it, and its true scalar conditional mark intensity is positive. In particular for a global regular SPD Q in the finite-group setting this is an intrinsic geometric characterization of membership in union_g U_g.

Furthermore, for each fixed given conic atom and Q with positive matched-origin intensity, its strong root-pair centers lie on one explicit AFFINE CANDIDATE MEDIAL LINE, and squared radius is a quadratic along that line. Positive compatible mark intensity is equivalent to positive line-length of its regular two-contact centers there whose nearest contacts lie on the actual conic support. (Q transformed round for that ellipse cannot have such positive regular two-contact intensity.)

We also prove a higher-degree one-way extension: if squared radius on a positive-length subset of a straight regular two-contact medial trace agrees with a polynomial of degree <=d, d>=2, then its two contact branches lie (at density/accumulation points of the trace) on an algebraic curve of degree <=2d-2. At least one irreducible algebraic component has positive actual arclength contact with the boundary, and cannot be a line. For d=2 this specializes to the genuine nondegenerate conic atom result. We do NOT claim the converse for arbitrary higher-degree algebraic boundary atoms.

This connects the exact shape-pressure compatibility regions to the intrinsic SQUARED-DISTANCE TRANSFORM and medial skeleton of one real convex body. A straight medial branch alone is insufficient: an explicit real-analytic strictly convex symmetric but nonconic oval has a regular straight medial segment and no quadratic positive-length trace there. The quadratic radius law is the substantive rigidity invariant.

## 1. Geometry of a strong shape-Q double contact is exactly a regular metric-medial point

Apply L=Q^(1/2) (or any equivalent invertible affine-normalizing map) and use transformed coordinates w. The transformed actual boundary is still a C² strictly positively curved convex oval; arclength comparability of the sampling law is preserved with possibly different finite constants. A normalized shape-Q quadratic becomes

    F(w)=|w|²+b·w+c0 = |w-c|²-r²,

where c=-b/2 and r²=|c|²-c0. If its two selected contacts are distinct and F=0 there, then r>0. If F>=0 on the entire actual boundary, the open disk of this center and radius does not meet the boundary. It nevertheless contains the midpoint of those two distinct contacts (strict convexity of the disk), which also lies in the actual body's interior (strict convexity of the body). A connected disk interior cannot cross from that interior to the exterior without meeting the boundary. Thus the entire disk interior lies inside the body, and the closed disk is inscribed. Its boundary contacts are exactly the nearest actual boundary points of c.

In particular geometrically strict double-contact F (positive away from its two selected contacts, positive arclength second derivative there) means exactly two distinct nearest contacts p,q and both nonfocal. Conversely such a regular medial center defines the disk polynomial with precisely those two weak/strong contact properties. The nonfocal condition has the familiar metric differential interpretation: at a nearest point gamma(t) parameterized by actual transformed arclength, the vector c-gamma(t) is along the inward normal of length r (disk inside), so

    d²/dt² |gamma(t)-c|²
          = 2 |gamma'|² + 2 (gamma-c)·gamma''
          = 2(1-r kappa(t)).

Thus strict positivity equals r kappa<1 and the nearest point is a nondegenerate local minimum. These statements hold in the actual transformed C² geometry, irrespective of how conic atoms were represented in original coordinates.

## 2. Local regular medial locus and its smooth two distance branches

Let c0 have exactly two distinct nearest nonfocal contacts p0,q0. Choose disjoint small actual arclength neighborhoods of them in the boundary, such that at c0 second derivatives of squared distance stay positive throughout these neighborhoods (C² continuity). On the compact complement its squared distance has a strictly larger value than the common minimum. For all c sufficiently near c0 these facts persist after small changes: any global nearest contact must lie in one of the two neighborhoods (far compact margin), and the derivative of squared distance with respect to arclength has strictly positive derivative there. The implicit-function theorem applied to the first derivative (C¹ jointly in arclength and center) and nonzero second derivative gives unique nearby stationary contacts p(c),q(c), C¹ functions of c, each the respective unique local minimum. They remain in the neighborhoods' interiors and nonfocal; thus the global nearest choices are exactly the lesser of these two distances, or both if equal, with no other contacts.

Define their squared distances R_p(c)=|c-p(c)|² and R_q(c)=|c-q(c)|². By stationarity the derivatives of p,q along their boundary tangents are orthogonal to their respective radius vector, so

    grad R_p(c)=2(c-p(c)),       grad R_q(c)=2(c-q(c)).

Both are C¹; their difference D=R_p-R_q has gradient at c0 equal to 2(q0-p0) nonzero. Its local zero set is therefore one C¹ curve by the implicit-function theorem, consisting of points with exactly the two nonfocal nearest contacts. This is the regular two-contact medial axis locally. Its tangent line is perpendicular to the contact chord q-p. In a small neighborhood of the regular center, the global squared boundary distance is precisely min(R_p,R_q). We will use these two smooth branches even if a straight line under inspection is not itself entirely inside that local medial curve.

The regular two-contact set is a Borel set (locally the described zero-curve subset of an open neighborhood where precisely these possible nonfocal contacts exist; take a countable local neighborhood cover), and R is continuous globally (distance to a compact boundary). Thus any set of points on a fixed line satisfying the regularity and a given polynomial radius equality is measurable. One may replace any proposed positive-measure subset by this full measurable set, or use a measurable positive subsubset when convenient.

## 3. A given conic atom and fixed metric have an affine candidate medial line

Fix one genuine conic atom C and a physical SPD Q for which the conic index is regular (ellipse not round in its canonical chart). At its fixed macro index s=I_C(Q), the true fixed-index double-contact formula for any correctly matched exact origin pair is, in a fixed canonical affine chart,

    F = k (ell_s(z)-a)^2 + G(z),

where k>0 fixed by shape Q, ell_s is a nonconstant linear-affine function in space fixed by s, a is the scalar origin variable of the chosen contact pair, and G is a quadratic independent of a. This is exactly the earlier true conic contact compatibility formula, not a restriction to the conic:

* for ellipse in the canonical unit circle, k=Delta, ell=n·z, a=c and G=mu(|z|²-1);
* for parabola at fixed parameter sum S, k=D>0, ell=y-Sx, a=-p q and G=lambda(x²-y);
* for hyperbola at fixed positive product P of raw parameters (fixed log index), k=A>0, ell=t+P y, a=p+q (raw parameters), and G=2(B-B0)(ty-1).

All fixed affine chart coordinate changes preserve the asserted linear-in-a affine coefficient and quadratic-in-a constant structure. Under the Q-normalizing metric transform w, the polynomial's spatial quadratic part becomes exactly |w|². Write ell(w)=v·w+c1 with v nonzero, and expand:

    F(w;a)= |w|² + (b0-2k a v)·w
                       + c2 - 2k c1 a + k a².

Its disk center is therefore c(a)=-b0/2 + k a v, AFFINE in the single origin variable along a fixed straight line, independent of origin values otherwise. Squared radius is |c(a)|² minus the displayed constant, hence a quadratic polynomial in a (and thus along unit-length coordinate on its center line). This fixed candidate line and quadratic depend on Q and C; they may describe invalid disks at some a values, but on actual geometrically strict marks they are precisely the true regular medial centers/radii by §1. No polynomial extension of Gamma outside the actual contacts was assumed; the true weak/strict condition tests the full oval.

On the fixed index fiber the conditional origin law is f_C(p)^3 f_C(s-p)^3 dp, with bounded density on its canonical compact parameter support. The a map is finite-to-one and has derivative nonzero away from pair coalescence: for ellipse it is cosine of the selected angle relative to n; for parabola the relative signed product is the quadratic p(S-p); for hyperbola in log coordinate the raw sum is exp(u)+exp(s-u). Restrict to ordinary local lifts and finite monotonicity pieces. Their only derivative zeros on the relevant fiber are the equal-contact cases; on every compact separated scope the derivative has uniform positive magnitude, as proved in the threshold theorem. Thus if geometrically strict marks have positive conditional intensity, their set contains a positive-parameter-measure subset away from coalescence on one monotone branch. Its a image has positive Lebesgue length by inverse Lipschitz, hence its AFFINE center image has positive one-dimensional length on the above candidate line. There it consists of true regular medial centers, and squared radius agrees with the one quadratic just computed. This proves forward quadratic-trace implication.

Conversely suppose a positive-length subset of this atom's candidate line consists of regular two-contact centers with their two contacts actually belonging to the given atom, at generic contact accumulation points, and its center/radius pair is the actual matched double-contact family. Then the inverse a coordinate gives a positive-length set of a values, hence positive conditional origin parameter measure on its finite monotone pieces. The arclength-comparable law has canonical atom density positive a.e. on its actual positive-arclength contact support: this is the law's lower bound against actual arclength and the nonsingular conic chart. Null exceptional contact-coordinate sets for either origin pull back to null p under p->s-p (ordinary or circular), and to null a on separated monotone pieces. Thus for positive-measure such origin sets f_C(p)^3 f_C(s-p)^3 contributes positive intensity. The disk's exact two nonfocal contacts establish geometric strictness. In fact the converse below shows one need not presume the matched family in advance: a positive-length line trace with both true contacts on a single conic determines the actual index/selector by their tangent jets almost everywhere.

The possible own-round ellipse case cannot contribute positive strong mark intensity: its true matched limiting polynomial would be a multiple of the conic equation, zero on the entire positive-mass conic contact set, not just two selected contacts. Thus any strong two-contact disk coming from such a positive-mass ellipse necessarily has its own nonround regular index.

## 4. Intrinsic converse: quadratic squared-distance on a straight regular medial trace forces a conic

Suppose a Euclidean line in the transformed convex body has a positive-length measurable subset E of regular two-contact medial centers on which its actual squared-radius function agrees with a polynomial P(t) of degree <=2. Rigidly translate/rotate the transformed plane so that the line is c(t)=(t,0), parameterized by Euclidean t. The relevant line segment is bounded since centers are interior to a bounded convex body. Its measure is the ordinary one-dimensional Lebesgue measure of E. We will reason at density/accumulation points of E, a full measure subset of E (ordinary one-dimensional density theorem). At every such point, t in E has exactly two distinct nonfocal nearest contacts, so §2 gives its two local C¹ squared-distance branches R_p,R_q.

Since R_p(c(t'))=R_q(c(t')) for all nearby t' in E, differentiating their difference ALONG THE LINE at t using an E sequence gives

    0 = derivative_t (R_p-R_q) = 2(x_q-x_p),

where x_p,x_q are the horizontal coordinates of the two contacts at t. Hence x_p=x_q, equivalently the line direction is tangent to the regular medial curve there. Note we did not assume the whole neighboring line interval is medial. The two C¹ restrictions to the line now have the same value and derivative at t, so their pointwise minimum R(c(t')) (the actual squared boundary distance near that point) is differentiable at t with that same derivative: both first-order expansions identical, their minimum shares the expansion. Since R(c(t'))=P(t') along the accumulating E sequence, this derivative equals P'(t). By the branch gradient formula of §2, each contact's horizontal coordinate is therefore

    x_p=x_q = t - P'(t)/2.

Their equal squared distance P(t) from center (t,0) then forces opposite true vertical coordinates

    y_p,y_q = ± sqrt(P(t) - P'(t)^2/4).                     (3)

The radicand is positive: both contacts distinct and same horizontal x, so neither can coincide at y=0; there are only the two opposite vertical possibilities.

In particular for quadratic P(t)=A t²+B t+C, (3) gives

    x=(1-A)t - B/2,
    y²=A(1-A)t²+B(1-A)t+C-B²/4.                            (4)

We record a useful sign constraint: the actual global squared distance to ANY compact plane boundary obeys

    R(t)-t² = inf_(z∈boundary) (|z|² - 2t z_x),

a concave function of t (infimum of affine functions). On three different points of E, this concavity together with equality to P(t)-t² implies A<=1: a strictly convex quadratic coefficient A-1>0 would violate the concavity inequality at the middle point expressed as a convex combination of the two exterior points. If A=1, equations (4) force x=-B/2 and y²=C-B²/4 constant. Since the two contacts distinct, this fixes the same two points off the line for all density points of E. At either such fixed point every disk center with that nearest contact must lie on its fixed actual normal line (first derivative zero and center inside), which intersects the horizontal center line in at most one point since the chosen contact is itself off that line. Thus at most one such center t exists, contradicting positive-measure E. Hence A<1.

Eliminate t=(x+B/2)/(1-A) in (4). Both contact branches lie on

    y² =
       [A/(1-A)] (x+B/2)² + B(x+B/2) + C-B²/4 .            (5)

This is a real conic equation of degree at most two. At the considered positive-measure set of density points, x is an injective affine function of t with nonzero slope; hence its image has strictly positive one-dimensional Lebesgue measure. Each contact branch in (3) therefore has positive actual arclength measure (orthogonal projection to x is 1-Lipschitz). An equation in this form that degenerates into one or two lines, or has only isolated real points/no relevant one-dimensional real curve, cannot contain a positive-arclength subset of a strictly convex oval (each line meets its boundary in at most two points). Thus (5) is a NONDEGENERATE genuine conic atom, in the transformed plane and, by invertible affine pullback, on the original physical Gamma. This also classifies the curvature sign of the radius polynomial's coefficient: A<0 yields the ellipse-type quadratic (negative x² coefficient on right), 0<A<1 the hyperbola-type, and A=0 the parabola-type if nondegenerate (the B=0 parallel-line case is excluded). A constant-radius squared polynomial on this line would correspond to two parallel lines, impossible for positive trace length on the given strict oval. These are exact local classifications, not a statement that every actual medial branch satisfies such a law.

We must still show this intrinsic conic atom yields POSITIVE CONDITIONAL origin intensity at the fixed metric Q, not merely positive arclength on the atom at unrelated scalar indices. Restrict the positive-measure density set of t to its own interior density points, and if desired to a compact local chart with the two vertical signs identified and away from y=0 (some positive subset exists since y²>0 and the trace finite). Each branch in (4) then gives an accumulating set of actual conic contacts for almost every considered t: x varies injectively with t and the branch formulas continuous, so nearby trace parameters in its density set give distinct approaching boundary-conic coincidences. Thus actual boundary tangent at each of these contacts agrees with that of the found conic, by the C² root-jet argument (indeed C¹ enough for tangent). The strong inscribed disk polynomial vanishes there and its actual tangent derivative is zero, hence also the conic tangent derivative zero. On the canonical conic this gives two distinct double roots. For parabola/hyperbola the exact double-root leading-coefficient Vieta formula then forces their sum to equal the metric shape's own finite scalar I_C(Q). For ellipse the same order-two harmonic formula forces that matched angular sum unless transformed Q is round for it. In that round case the circle restriction has trigonometric degree at most one and cannot have two distinct double roots without being identically zero (equivalently two circles tangent at two distinct points are the same circle); that would give infinitely many actual contacts on this positive-arclength atom, contradicting regular two-contact property. Thus for any of these conic types Q is regular for its own index and the matched sum condition is EXACT at a single fixed macro s=I_C(Q), not a variable-index parameterization.

At our positive trace subset t, x(t) invertible linear and both canonical contact coordinates lie on regular separated conic charts after restricting to a positive measure subpiece. Their contact arclength images therefore have positive measure, and any zero-arclength exceptional density/contact-support set in either branch pulls back to t-null (orthogonal x projection and its inverse-affine map suffice). Because the actual sampling law is arclength-comparable, its retained canonical density f_C is positive a.e. on the actual conic contact set. Hence for a positive-measure set of first canonical contact parameters p the other matched parameter q=s-p also has positive f_C, and both contacts are genuine strong for this metric disk. Their conditional mark intensity f_C(p)^3 f_C(s-p)^3 dp is strictly positive on a positive parameter-measure set. This proves the desired stronger converse: the found conic is a genuine positive atom with POSITIVE true conditional strong compatibility at that Q, not just a conic touching the boundary in some unrelated way.

Combining §§3–4 gives the quadratic trace equivalence. In the global finite-group setting, if Q regular for all maps then existence of this atom within the actual enumerated collection is exactly Q in the union of its U_g (for a complete atom collection); if only a subset of atoms is selected, restrict the trace's induced conic to that subset accordingly. Even if Q happens to be exceptional for some unrelated atom, the converse has established own-index regularity for the resulting atom, so its positive strong own-conditional statement still makes sense.

## 5. Higher-degree polynomial radius traces yield algebraic contact atoms (one-way theorem)

Let now P be any real polynomial of degree <=d, d>=2, agreeing with the actual squared radius on a positive-length straight-line subset E of the regular two-contact medial axis. The local two-branch derivative proof of §4 did not require degree two. Thus at the density/accumulation points of E we still have (3), or

    x=X(t):=t-P'(t)/2,
    y²=Y(t):=P(t)-P'(t)^2/4.

These are polynomials of degrees deg X<=d-1 and deg Y<=2d-2. X cannot be constant on the whole polynomial: then P'(t)=2t-constant would force the quadratic A=1 case already excluded by the fixed two nearest points' normal-line contradiction. Hence X is nonconstant, with derivative nonzero except finitely many points; restrict to a positive-measure piece of E on a monotone local interval away those critical points. Its x image has positive length (local inverse Lipschitz after a further compact restriction), and each branch in (3) therefore has positive actual arclength measure. If Y is constant, both branches lie on one or two horizontal lines, contrary to positive arclength of a strict convex boundary; hence that degeneracy does not occur. The Y(t) values on E itself positive because contacts are distinct.

We prove the claimed algebraic degree bound <=2d-2. Over the complex numbers eliminate t from

    X(t)-x=0,        Y(t)-y²=0.

Since X is nonconstant and both polynomial leading coefficients in t are nonzero constants (Y nonconstant also, as above), their resultant R0(x,y) is a polynomial whose affine zero set is precisely the existence of a common finite complex root t. This follows from the standard resultant criterion for univariate polynomials of fixed nonzero leading degrees. It is NOT the zero polynomial: at any fixed generic x the first equation has finitely many t roots, and only finitely many possible y-values satisfy the second, so not all pairs can be zeros. Take the squarefree reduced polynomial R_red with the same complex affine zero set. Every contact branch point lies in its real zero set.

For a generic affine line y=alpha x+beta, every intersection with that algebraic set has a finite preimage t, satisfying

    Y(t) - (alpha X(t)+beta)^2 = 0.

This is a nonzero polynomial for generic alpha,beta, of degree <=max(deg Y,2deg X)<=2d-2, hence at most 2d-2 distinct complex t solutions. Thus at most that many distinct affine intersection points. A reduced plane algebraic curve of total degree D has D distinct affine intersections with a generic line of nonvertical direction. To state the elementary justification here, choose alpha with leading homogeneous part nonzero in direction (1,alpha), and avoiding the finitely many directions for which an irreducible factor has identically zero directional derivative. For each factor its directional derivative then has smaller degree and no common factor; their joint zero sets are finite over C (by the elementary two-plane-curve finiteness/resultant or Bezout criterion). Different distinct factors likewise have finite intersections. Choose generic beta avoiding the finitely many projections of these exceptional points, so the line restriction has full degree D and no repeated roots. Thus D<=2d-2 by the degree bound on its preimages. If one of the possible degree cases is already linear/quadratic, the same reasoning or direct elimination suffices. We do not need any smoothness of Gamma beyond the C² contact branches used for (3) and the measure positivity.

The resultant has real coefficients since X,Y real; if desired take its real squarefree polynomial (equivalently product of conjugate factors), same degree bound for the complex reduced set. Therefore the actual real boundary contact sets of positive arclength lie on a real algebraic curve of degree <=2d-2; at least one of its finitely many irreducible real/algebraic components carries positive arclength by finite union, and no line component can do so by strict convexity. For d=2 this forces a genuine nondegenerate conic and agrees with §4. For d>2 this is a one-way degree bound on algebraic boundary atoms arising from polynomial radius line traces. It does not assert every algebraic arc gives a straight medial trace or any particular palette exponent beyond the proved conic case.

## 6. A straight medial segment alone is not a conic atom invariant

Take the explicit analytic C-infinity oval

    gamma_epsilon(theta)=(2 cos theta, sin theta + epsilon sin³ theta),

for a fixed sufficiently small nonzero epsilon (e.g. small positive), with theta in one circle turn. It is an embedded strictly positively curved oval by sufficiently small C² perturbation of the standard ellipse (or verify the nonzero curvature determinant uniformly from the ellipse at epsilon=0). It is symmetric under both coordinate axis reflections and central inversion. It is NOT a conic: if any nonzero quadratic vanished on a positive-arclength subset, analytic uniqueness would make the whole closed oval that conic. A compact convex smooth closed conic must be a nondegenerate ellipse, and its axis symmetries force its center at the origin and its axes aligned with these coordinate axes. Its axis intercepts would specify the equation

    x²/4 + y²/(1+epsilon)²=1.

But substituting the displayed gamma requires
    [1+epsilon sin² theta]²=(1+epsilon)²
at every nonzero sin theta, impossible for small nonzero epsilon and variable sin². Hence there are NO positive-arclength conic atoms.

At epsilon=0 with Euclidean metric, the center c=(0,0) is a regular two-contact medial point of the ellipse, with nearest points (0,±1), and nonfocal (radius 1, curvature at those minor-axis tips 1/4, so second derivative strictly positive). Their distance margin away from small tip neighborhoods is positive. For sufficiently small epsilon, by the same local positive second-derivative/far-margin argument as §2, the squared distance from 0 has exactly one nearest contact in each of these two neighborhoods and no others; their distances equal by reflection across the horizontal axis, and remain nonfocal. The local regular medial curve exists around 0. For every center c on the horizontal axis sufficiently close to 0, the two persisting local contact branches are reflected by that axis (reflection symmetry of the perturbed oval), their distances equal and no other minima intervene. Thus an OPEN horizontal segment belongs to the regular medial axis of this analytic nonconic oval. By our quadratic trace converse no positive-length subset of that segment can have squared radius agreeing with any fixed quadratic polynomial. So straight medial branches alone (which may be forced by ordinary reflection symmetry) do not predict positive conic atom pressure; the degree-two radius law is the essential invariant.

## Dependencies and scope

The exact shape-pressure terms refer to c4_open_compatibility_sharing_dichotomy_final / c4_full_sharing_dichotomy_shielded_private_hits_final (U_g), and the true ellipse/parabola/hyperbola double-contact formulas and origin threshold coordinates of c4_weak_strict_contact_local_pressure_final and c4_contact_threshold_absolute_continuity_final. The original actual physical conic/guard geometry provides the matched scalar index necessity at distinct double roots and arclength-comparable origin measures. All metric-medial and contact algebra steps are derived above.

The higher-degree polynomial-trace result is a separate geometric consequence; it does not assert any unproved new palette leading exponent for algebraic atoms of degree>2, nor that all medial branches are polynomial traces. The degree-two equivalence is exact for single-metric regular two-contact medial subsets and the true positive-intensity conic compatibility underlying the complete pressure theorem.
