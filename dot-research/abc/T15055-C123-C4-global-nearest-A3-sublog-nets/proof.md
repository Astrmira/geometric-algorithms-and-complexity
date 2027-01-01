# C1 threshold-window obstruction on C⁴ convex surfaces with only ordinary global A3 focal contacts

The global nearest-contact inverse of 310 allows a weaker geometric premise than the previously archived finite-type focal theorem T8695: it is enough to control GLOBAL nearest focal contacts, not every local stationary contact of every sphere. Here we also need only a C⁴ surface, using a C⁴ fixed tangent graph for the finite-jet analysis and a merely C² curvature-line chart for an exact mixed-power identity. Under bounded positive area density and polynomial thresholds, we obtain a vanishing full-log coefficient for this class of genuine C⁴ surfaces.

The mechanism is a two-coordinate argument: actual shallow negative components around a positive reduced quartic contact are bounded by fixed curvature-coordinate rectangles and contain actual inner rectangles of comparable area. This is a geometric statement about the true ball, not a rotated-rectangle proxy being treated as the ball.

## 1. Setting and statement

Let M be the compact C⁴ boundary of a convex body in R³, with nonsingular shape form everywhere (strictly signed nonzero principal curvatures). Let mu be a fixed probability law whose density relative to surface area on M is bounded above and below by positive constants. Let P_N be the first N points of an iid infinite sequence from mu.

Use the signed graph conventions of 310. A globally nearest degenerate focal contact is a pair (x,c), x in M, with r=|x-c|=dist(c,M)>0 such that the open sphere ball is disjoint from M and the tangent quadratic form I-(c-x) dot II_x is positive semidefinite singular. Assume:

(A) Every such contact is nonumbilic, so the singular form has rank one, and the corrected transverse-minimized quartic in equation (14) of 310 is STRICTLY POSITIVE. In a fixed principal tangent graph (u,v) at this point, if a is the signed radius, a kappa_1=1, lambda=1-a kappa_2>0 and the kernel is the u-axis, this says

    kappa_1²/4 - a g_1111/12 - a² g_112²/(4 lambda) >0.               (1)

By 310 or direct global minimality, g_111=0 at such a point. This is the usual ordinary positive A3 minimum condition on the reduced distance-power germ; only this explicit coefficient is used.

For any fixed b>0 with b<1/2, almost surely

    lim_{N->infinity}
      max_{N^b <= k <= N^(1-b)}
      tau_k(P_N) / [(N/k) ln(2+N/k)] = 0.                             (2)

The proof also applies along any polynomially lower-bounded threshold sequence k>=N^b with R=N/k->infinity, by the same subsequence argument (no single guard for all k is asserted). Here tau_k is the strong hitting number for actual unrestricted 3D ordinary balls, open or closed. The result excludes full logarithmic hardness in this polynomial threshold window on this class of fixed C⁴ carriers. It does not assert closure of the unrestricted finite-stock C1 question, nor a statement at k comparable to ln N.

For provenance, prior T8695-c1-smooth-finite-type-focal proved a stronger all-threshold asymptotic profile for a fixed nonumbilic chart with finite positive-transverse focal type, requiring a C^(m+2) curvature-line chart and the finite type condition at all relevant stationary contacts. This packet instead restricts to the stated iid positive bounded density and polynomial thresholds but uses only C⁴ intrinsic surface regularity and the global nearest-contact A3 premise. No priority concerning ordinary distance-function singularity classification is claimed.

## 2. Compact degenerate contact set and finite chart nets

Consider the set of all pairs (x,c) of globally nearest degenerate focal contacts. Any such center lies in the convex-body interior by section 4 of 310 (or its elementary convexity argument). The radius is uniformly bounded below by a positive curvature bound: at a singular tangent form one has |c-x| ||II_x|| >=1. Thus these pairs lie in a compact parameter region x in M, c in the compact body, r>=r_min>0, and the defining nearest-point, singularity and semidefinite conditions are closed. Consequently the contact pair set is compact. By assumption (A) its projection on M is a compact subset of the nonumbilic locus. If this pair set is empty the following finite curvature-chart collection can be empty; the nondegenerate chart argument still applies.

On the open nonumbilic locus of a C⁴ surface the two orthogonal principal line fields are C². They give C² curvature-line coordinate charts: choose local C² nonvanishing vector fields spanning these line fields and their ordinary C² flow-box first integrals (one constant along each transverse foliation); the two first integrals jointly have invertible differential. The C² local inverse is a coordinate chart X(x,y) whose x- and y-directions are principal and orthogonal. Shrink to fixed compact parameter rectangles strictly inside such chart domains. Choose finitely many of these curvature charts whose interiors cover the compact projection of all degenerate global contacts. Also choose finitely many ordinary C⁴ graph-type rectangular charts whose interiors cover all M. Each of these fixed charts has bounded and positive area Jacobian on its compact domain. The bounded positive density of mu gives upper/lower population mass proportional to planar area for every rectangle in a chart.

For each N,k set R=N/k and choose a slow factor G_R tending to infinity with G_R ln ln(4+R)=o(ln R), for example G_R=sqrt(ln(2+R)). Set h=ceil(k/G_R). In each fixed chart take a strong net of the actual stock labels in that chart, for its own AXIS-PARALLEL parameter rectangles containing at least h labels. The classical Aronov–Ezra–Sharir rectangle epsilon-net bound yields O((N/h)[1+ln ln(4+N/h)]) labels per chart, using the global N as an upper bound on chart-stock size (if the chart stock is smaller than h no net is needed). Reference: B. Aronov, E. Ezra, M. Sharir, Small-size epsilon-nets for axis-parallel rectangles and boxes, SIAM J. Comput. 39 (2010), DOI 10.1137/090762968. These are ordinary planar AXIS rectangle nets in fixed chart coordinates, not a theorem about arbitrary rotated rectangles. The labels lift back to their actual physical sites on M. Sum over the constant finite chart collection. Its union S_rect has size o(R ln R).

## 3. Uniform iid rectangle counts above the sampling scale

The probability event used here is elementary, and can be checked independent of any ball queries or adaptive contact neighborhoods. Almost surely for all sufficiently large N, in every one of the fixed chart coordinates of section 2 and every (open/closed/mixed) parameter rectangle A in that chart,

    (N mu(A))/2 - C ln(2+N) <= |P_N intersect A|
        <= 2 N mu(A)+ C ln(2+N).                                    (3)

The left and right sides refer to population mass and actual chart label count (the physical image of A).

For completeness take a deterministic rectangular coordinate mesh of spacing at most N^(-2) on each compact domain, including its endpoints. There are O(N^8) axis rectangles with endpoints at mesh values in a fixed chart. For each, its count is binomial with mean N mu(A). The lower/upper binomial Chernoff inequalities give probability <=exp(-c L ln(2+N)) of violating looser bounds with additive L ln(2+N), uniformly over all means: if the mean is below a fixed multiple of this additive term the lower bound is trivial and upper tail follows by domination by a binomial with that larger mean; if the mean is larger the standard multiplicative bound applies. Choose L large enough to union-bound all mesh rectangles and all fixed charts with total failure O(N^(-3)). For an arbitrary rectangle, sandwich by an outer closed mesh rectangle and an inner mesh rectangle strictly inside its nondegenerate edges (for a degenerate or too thin rectangle use empty inner). The population mass loss/gain is O(N^(-2)), since density in each chart is bounded and the difference lies in finitely many coordinate strips of that width. These sandwiches hold even when adaptive rectangle edges contain actual label ties. Absorb the O(1/N) expected-mass discrepancy into the additive constant. Borel–Cantelli yields (3) along all prefixes.

Also use the almost-sure regular counting premise of 309, with epsilon_N=(A ln(2+N)/N)^(1/2), proved there by manifold nets and binomial concentration. We work on the intersection of these two probability-one events; the data-dependent queries and all thresholds are handled uniformly by these actual-stock statements.

## 4. Contradict a persistent full-log-hard sequence using 310

Suppose (2) fails. There exist a fixed c>0 and a subsequence N,k in the specified regime such that the ball family has hitting number >=c R ln R. Pick p=ell ln R/k with small fixed ell>0 (depending on c and the guard constant in 308), so its combined guard S_cliff has size <=c R ln R/4. Let m=ceil(k/(ln R)^(1/2)), for example. Because k is polynomially lower bounded, p m->infinity, m/k->0 and m/(N epsilon_N²)->infinity. Thus 309 and 310 apply to this guard and every missed heavy query.

Now add S_rect from section 2. For sufficiently large N the total guard size is smaller than the assumed hitting number. Hence choose an actual k-heavy ball Q_N=B(c_N,r_N) missed by BOTH guards. The global small mass and nearest-contact arguments in 310 apply. The radii cannot tend to zero by 309. They cannot tend to infinity because the surface has nonsingular shape form everywhere (section 3 of 310). After taking a subsequence, the physical limiting ball B(c_*,r_*) has finite positive radius and empty open interior relative to M; its actual contacts are global nearest points. Its center is inside the convex body.

Every global contact of this limiting ball is either nondegenerate (positive definite tangent restricted power Hessian at the global minimum) or a degenerate focal contact as in (A). Each contact is isolated. For nondegenerate contacts this is the usual positive-Hessian Taylor bound at the minimum. For an A3 contact, use a fixed principal tangent graph u,v: the stationary minimum in the positive transverse direction exists, and the reduced one-dimensional power has zero value and derivatives of orders 1,2,3 at contact and strictly positive fourth derivative by (1); the transverse second derivative is positive. Therefore the restricted actual power is at least c(u^4 + (v-m_*(u))²) in a small neighborhood, and its zero is isolated. The full contact set is closed in compact M, so isolation of every contact implies the set is finite.

All actual hits of Q_N, not just the retained ones, eventually lie in any chosen union of small neighborhoods of these finitely many contacts. Otherwise compactness yields a hit limit outside the chosen union, contradicting uniform convergence to the nonnegative limiting power and the contact conclusion. Each neighborhood lies strictly in the interior of one of the fixed charts of section 2, with a smaller auxiliary tangent graph chart if needed below. Since limiting power is strictly positive elsewhere in its local compact neighborhood, the actual nonpositive power sets within it shrink to the contact as N increases. We can choose the small neighborhoods disjoint, and their local parameter domains with margins, so no relevant sublevel component meets a chart boundary for large N. We analyze the actual sublevels in each.

## 5. Nondegenerate contact: elementary inner and outer rectangles

At a positive-definite contact, take its fixed ordinary C⁴ chart. The actual nearby power in this parameter chart has uniformly positive definite Hessian on a small fixed convex parameter box, and a unique stationary minimum near contact by the usual implicit theorem. The value there is either nonnegative, or equals -D0 with D0>0. If nonnegative there are no strictly negative labels there and at most one admitted closed-boundary label (unique minimum). If negative, Taylor bounds about the stationary minimum imply that the entire local true nonpositive sublevel is contained in an axis square of side C sqrt(D0), and the true OPEN negative sublevel contains a concentric axis square of side c sqrt(D0). These fit inside the fixed chart eventually. Their planar areas, and hence their population masses, are comparable by constants independent of the varying actual query. Thus this contact supplies one outer rectangle covering its actual hits and one genuine inner rectangle of comparable area.

## 6. A3 contact: fixed tangent graph and finite-jet length-depth bounds

Fix an A3 limiting contact x_*. Work first in a FIXED principal tangent graph (u,v) centered there, which is C⁴. Then later use the C² curvature-line chart already selected at x_* in section 2. Denote the true ball power restricted to the fixed graph by f_theta(u,v), where theta=(c,r) varies near the limiting query parameter. At theta_* its Hessian has a zero u-direction and positive v-direction. At the true contact f_theta_*=0 and gradient=0. In a sufficiently small fixed graph box f_vv>=lambda>0 uniformly for all nearby theta. The implicit theorem provides the unique stationary transverse branch v=m_theta(u) on a common small interval. It is C³ in u and parameters. The reduced function

    g_theta(u)=f_theta(u,m_theta(u))

is C⁴ in u: g_theta'=f_u(u,m_theta(u)) and f_u is C³ with C³ composition, since f_v=0 at the branch. Its derivatives through order four are continuous uniformly near the base contact and parameters. The quartic coefficient of g_theta_* at zero is exactly the strictly positive corrected coefficient (1) (the minimizer shift to second order is the beta minimizing (13) of 310; ordinary Taylor or the implicit expansion gives this). Hence after shrinking the common interval and query parameter neighborhood, g_theta''''>=c_0>0 uniformly.

For the varying actual queries, all local true sublevel points approach the origin, as above. Therefore every connected interval K of g_theta<0 occurring here has both endpoints interior to the common interval with g=0 there, and its complete true vertical negative strip lies strictly inside the graph box. Rolle's theorem from the positive fourth derivative gives at most four zeros of g over the common interval and at most a fixed number of such components. Isolated admitted zeros g=0 yield at most one physical transverse minimizer each, at most four labels, as stocks are distinct. Vertical roots at points with g<0 are included in the nonpositive strip for the closed convention.

For a component K let l=|K| and D0=max_K (-g)>0. Its maximum is attained at an interior minimum of g on the closed interval. Taylor about this minimum, using zero endpoint value, shows D0<=C l² sup_K |g''|. As K approaches the limiting focal point and theta->theta_*, that supremum tends to zero because g_theta_*''(0)=0. Consequently

    D0/l² -> 0.                                                      (4)

We also have uniformly

    D0 >= c l^4,      sup_K |g'| <= C D0/l.                           (5)

Here is a C⁴ proof (no fifth derivative required). Expand g at the midpoint to its degree-four Taylor polynomial and rescale K to a fixed interval. Its fourth coefficient has magnitude >=c l^4 by the uniform fourth derivative lower bound. Norm equivalence for degree-four polynomials gives polynomial sup at least c' l^4. The Taylor remainder is o(l^4) uniformly by continuity of the fourth derivatives on the fixed compact parameter neighborhood and l->0. Thus the actual sup D0 is >=c'' l^4 and the polynomial sup is comparable above to D0. Fixed-degree polynomial derivative norm equivalence / Markov on the rescaled fixed interval bounds its derivative in original u by C D0/l. Taylor expansion of g' to its degree-three polynomial has remainder o(l³), which is smaller than C D0/l by the first bound. This proves (5). In particular there is a subinterval K' strictly inside K of length >=c l on which -g>=D0/2, by the derivative bound and the point attaining the maximum depth. At all actual nonpositive-power points over K, transverse convexity gives

    |v-m_theta(u)| <= C sqrt(D0).                                     (6)

These estimates derive only from the actual restricted graph power, not from an assumed ellipsoidal approximation to its sign.

## 7. Transfer stationarity to a fixed curvature-line chart

The curvature-line chart selected in section 2 at this contact is C², which suffices for this step. Orient/interchange its coordinates if needed so its x-direction at the limiting point is the u principal kernel direction and its y-direction is the v positive transverse direction. The local change of coordinates between the fixed tangent graph (u,v) and these (x,y) parameters is C². Write the inverse coordinates as u=u(x,y), v=v(x,y), and the forward as x=phi(u,v), y=psi(u,v). At contact u_y=0, phi_v=0, and v_y, phi_u are nonzero. On a sufficiently small fixed local neighborhood, v_y is bounded away from zero and the ratio zeta=u_y/v_y and phi_v are arbitrarily small, while all necessary first/second derivatives are bounded. Take an orientation with phi_u>0.

The physical power in curvature coordinates is F(x,y)=f_theta(u(x,y),v(x,y)). Its y-stationarity condition, at fixed (u,v), is equivalent to

    G_theta(u,v) = f_v + zeta(u,v) f_u =0.                            (7)

The derivative of G_theta with respect to v at fixed u is f_vv+zeta f_uv+zeta_v f_u, uniformly positive in this small neighborhood: f_vv>=lambda, zeta small, f_uv bounded and f_u small near the limiting stationary contact. By the C¹ implicit theorem this gives a C¹ branch v=tilde m_theta(u) on a common small interval, agreeing with the original contact at theta_*. Both this branch and m_theta lie in the same local box. Since at m_theta(u) the expression (7) equals zeta g'(u), the uniform positive derivative and the mean value theorem give

    |tilde m_theta(u)-m_theta(u)| <= C |g'(u)|,
    |f_u(u,tilde m_theta(u))|+|f_v(u,tilde m_theta(u))|
             <= C |g'(u)|.                                           (8)

The second estimate follows from f_u(u,m_theta)=g' and bounded f_uv, and from (7), or directly from bounded f_vv. The derivative of tilde m_theta is uniformly bounded by the ordinary implicit formula, since all first derivatives of (7) are bounded and G_v uniformly positive. Therefore, after shrinking the fixed local box so phi_v is sufficiently small, along this branch x(u)=phi(u,tilde m_theta(u)) has derivative bounded above and bounded below by a positive constant. Its x-coordinate is strictly increasing. (This can also be seen from tilde m_theta'(0)=0 at theta_*, because f_uv=0 and f_u=0 there.) Thus it represents a genuine curvature-coordinate stationary vertical branch y=m_c(x).

The curvature-coordinate mixed identity needs only C² regularity. For X(x,y) in curvature coordinates, X_x dot X_y=0 and its vector-valued second fundamental form satisfies II(X_x,X_y)=0. Hence X_xy is tangential, and there exist bounded continuous coefficients Gamma_1,Gamma_2 such that X_xy=Gamma_1 X_x+Gamma_2 X_y. For every actual Euclidean squared-norm power F restricted to X, differentiation gives exactly

    F_xy = Gamma_1 F_x+Gamma_2 F_y,                                   (9)

since the extra 2 X_x dot X_y term is zero. No C³ curvature-coordinate derivative is needed. On our neighborhood F_yy is uniformly positive, by its value at limiting contact and continuity. Along y=m_c(x), F_y=0, so differentiation and (9) give

    m_c'(x) = -Gamma_1 F_x/F_yy.

The chain rule and (8) bound |F_x| by C|g'(u)| along the branch. Integrating over the x-image of K, using the monotone bounded Jacobian x'(u) and (5), yields

    variation of m_c over x(K) <= C integral_K |g'(u)| du
                                <= C D0.                            (10)

There is no assumed finite oscillation count for the C² curvature-coordinate branch itself.

The true power value at this curvature stationary root differs from the fixed graph reduced value by at most C |g'(u)|²: it is evaluated at the same u, and Taylor in v about its fixed stationary m_theta(u) with (8) bounds the increase. By (4),(5),

    0 <= f_theta(u,tilde m_theta(u))-g_theta(u)
          <= C D0²/l² = o(D0).                                      (11)

On K' from section 6, the true curvature stationary value is thus <=-D0/3 for sufficiently large N.

## 8. Actual enclosing curvature rectangle and comparable inner rectangle

For any local nonpositive-power graph point (u,v) over K, (6),(8) show its distance in v to the curvature stationary root with the SAME u is at most

    C(sqrt(D0)+D0/l) <= C' sqrt(D0),

since sqrt(D0)/l->0 by (4). The coordinate change is Lipschitz on the fixed local box. Thus its curvature y-coordinate differs by O(sqrt(D0)) from the stationary branch, whose full variation is O(D0) by (10); its curvature x-coordinate differs by O(sqrt(D0)) from x(u), whose full span is O(l). As sqrt(D0)=o(l), the entire actual local nonpositive strip over K is contained in an AXIS-PARALLEL rectangle in the FIXED curvature parameter chart of side lengths O(l), O(sqrt(D0)). This is an outer rectangle covering the actual query hits. Its coordinates tend to the base contact so the rectangle lies inside the fixed chart.

On the x-interval x(K') of length >=c l, the true stationary minimum is <=-D0/3 by (11). Bounded F_yy and F_y=0 on the branch show that for each x in this interval, every y within c' sqrt(D0) of m_c(x) has strictly negative true power (use the quadratic Taylor upper bound, choosing c' small). By (10) the entire stationary center variation is O(D0)=o(sqrt(D0)), so a single common y-interval of length c'' sqrt(D0) fits inside all these true negative vertical intervals. Its product with a closed interior subinterval of x(K') of length c''' l is an actual axis-aligned rectangle strictly inside the OPEN ball, and lies in the fixed curvature chart. Its planar area is >=c l sqrt(D0), comparable to or larger than a fixed constant times the outer rectangle's area. Because the actual fixed-chart population density is bounded both above and below, the inner rectangle's population mass is at least a fixed positive fraction of the outer rectangle's population mass.

This resolves the orientation problem of simply using a tilted fixed tangent rectangle: both actual rectangles are in the prechosen curvature-coordinate chart. The C⁴ estimates were carried out in a separate principal tangent graph, while the mixed identity and the center drift used only the C² curvature chart. No definability, finite derivative order beyond four, or exact finite-radius trace approximation was assumed.

## 9. Contradiction with the fixed rectangle nets

There are finitely many limiting contacts. Each nondegenerate contact contributes at most one nonempty component of actual local sublevel as in section 5. Each A3 contact contributes a uniformly bounded number of components as in sections 6–8. The possible boundary-only isolated contact rows in these neighborhoods contain only O(1) actual labels (at most four per focal graph interval and one per nondegenerate chart). Therefore for sufficiently large N, among the actual chosen query's >=k hits some one component has at least c_* k actual hits, where c_*>0 depends on the finite limiting contact set and component bound, not on N.

Its outer rectangle contains at least c_* k labels. By (3) and k/log N->infinity, the outer rectangle has population mass at least c'_* k/N. Its actual inner rectangle has comparable population mass by section 5 or 8. Apply (3) again: it contains at least c''_* k actual labels for all sufficiently large N. Since G_R->infinity, this exceeds h=ceil(k/G_R) eventually, regardless of the particular fixed positive constants that arose only after the limiting query was chosen. The preconstructed rectangle net in this exact fixed chart must hit that inner rectangle. That label lies strictly inside the actual original query ball, contradiction to Q_N missing S_rect.

The contradiction holds for any sequence of thresholds in the stated polynomial window violating (2), on the common probability-one stock counting event. Thus (2) follows. This is an actual strong-net asymptotic obstruction on the specified C⁴ surface class with global A3-only nonumbilic degenerate nearest contacts. It is not a general assertion that every C⁴ surface is of this type (global focal contact singularities can be more complicated), nor an effective uniform constant over all such surfaces, nor a full general C1 closure.

## 10. Nonvacuity and a genuinely C⁴ open class

The contact hypothesis (A) is not vacuous. Here is a direct verification for a triaxial ellipsoid, and an openness argument that produces genuinely nonanalytic C⁴ examples. This example is an elementary quadratic geometry control; the theorem above does not depend on it.

Let M={x:x^T D x=1}, D=diag(A^(-2),B^(-2),C^(-2)), with A>B>C>0. A globally nearest contact of an interior center z has z=x-t D x for some t>0: this is ordinary stationarity, with the sign forced by the outward supporting plane of the convex ellipsoid. For EVERY y on the ellipsoid the actual distance-power increment is

    |y-z|²-|x-z|² = (y-x)^T (I-tD)(y-x).                              (16)

This follows by expanding both squared distances and using the exact quadratic constraint 2 Dx dot(y-x)+(y-x)^T D(y-x)=0. Global nearest minimality forces t<=C². Indeed if t>C² and x has nonzero third coordinate, reflect that coordinate while keeping the first two; the right hand side of (16) is strictly negative. If x_3=0, the third coordinate axis is tangent to the ellipsoid at x, with negative quadratic form under I-tD, so a sufficiently short true surface curve in that tangent direction decreases distance, again impossible.

For t<C² the matrix in (16) is positive definite and the contact is nondegenerate. At t=C² it is PSD with kernel the third axis, strictly positive on the first two coordinates. Its restriction to T_x M is singular iff x_3=0. In that degenerate case the transverse tangent direction and normal direction are horizontal, the kernel is the third axis, and the rank-one restriction implies the contact is nonumbilic (otherwise the actual shape-induced restricted form would vanish in both tangent directions).

At such a contact write the fixed principal tangent graph as above, using u along the third axis, e_t horizontal transverse tangent, and nu horizontal unit normal. On u=s, v=beta s² the actual horizontal displacement, divided by s², tends to beta e_t+(kappa_1/2)nu, because the graph height has leading term kappa_1 s²/2. The vertical direction is exactly the kernel of (16). The horizontal quadratic form is uniformly positive definite for this ellipsoid, hence for each beta the fourth-order coefficient of (16) is at least a positive constant times |beta e_t+(kappa_1/2)nu|² >= c kappa_1²/4 >0. Minimizing over beta gives the strictly positive corrected coefficient in (1). All globally nearest degenerate contacts satisfy (A). The nearest contact identities also give the explicit equatorial degeneracy set x_3=0, t=C² (the contact sphere is globally empty by (16)). The earlier archive contains additional triaxial focal controls; no priority claim is made for this example.

Property (A) is OPEN under sufficiently small C⁴ perturbations among compact embedded strictly positively curved convex boundaries. To prove it, suppose a sequence converging in C⁴ via embeddings to a surface with (A) has a violating globally nearest degenerate contact pair (x_j,c_j). Each c_j is interior as above, so parameters are uniformly bounded. Curvature boundedness and singularity bound radii uniformly below by a positive constant. Extract a limit (x,c); uniform convergence of the embedded surfaces and actual distance functions passes the global nearest and positive radius conditions to the limit, and C² convergence of the tangent forms passes PSD singularity. It is thus a degenerate global nearest contact of the original surface. There it is nonumbilic with positive transverse curvature and strictly positive corrected quartic. The simple principal direction, the transverse coefficient and all the graph derivatives in (1) vary continuously in this C⁴ neighborhood (up to signs of the principal axes, under which (1) is invariant). Hence the nearby contacts are nonumbilic and have strictly positive corrected quartic, contradiction. Compactness covers all such violating pairs; this does not claim a uniform bound across arbitrary unrelated surfaces.

In particular let the ellipsoid be perturbed as the level surface
    x^T D x + eta chi(x) |x_1|^(4+alpha) = 1,
where 0<alpha<1, chi is a smooth compactly supported function equal to 1 near a chosen equatorial-in-x_1 point with x_3 nonzero, and eta is nonzero and sufficiently small. The perturbation is C⁴ with bounded Hessian and not C⁵ in x_1 near that point. For small eta the defining function remains uniformly strictly convex (its Hessian is a small bounded perturbation of 2D), the level gradient is nonzero, and its compact regular level bounds a strictly convex body with positive curvature. The level embeddings converge in C⁴ to the ellipsoid by the implicit theorem. Near the specified point the surface is explicitly a graph in x_3 with the non-C⁵ term under a positive square root, hence is genuinely not C⁵ as an embedded surface (the graph projection would be a C⁵ diffeomorphism if the surface were C⁵). These give nonanalytic, genuinely C⁴ instances of the hypothesis (A) and conclusion (2), not just analytic examples covered by stronger regularity assumptions of older results.

## 11. Independent controls and provenance

The exact rational control tests actual ellipsoid nearest-contact power differences, the reflected-coordinate and nearby tangent-coordinate negative witnesses, and true fourth-order positive powers under second-order horizontal shifts. It also checks the key algebraic peak inequalities on an explicit quartic stationary envelope and true inner/outer rectangles in the fixed meridian/parallel curvature coordinates of an oblate ellipsoid, by an exact physical squared-power comparison with u^4+v². The general local two-coordinate rectangle transfer is proved analytically above; the controls do not replace that proof. The local two-coordinate rectangle transfer is proved analytically above; empirical strip examples are not asserted to substitute for its proof. We make no claim of external open-problem priority.
