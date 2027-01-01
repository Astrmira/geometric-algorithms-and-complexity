# Exact realization of all spherical convex critical contact sections, and a C² convex antipodal rigidity law

## Statements
Let C⊂R^D be any nonzero closed convex cone, D≥2, and Z=C∩S^{D−1}. Fix τ>0.

1. There exists a compact convex body K with C^{1,1} boundary M of reach EXACTLY τ such that the ordinary closed ball B(0,τ) has center distance exactly τ to M and
       M∩B(0,τ)=τ Z .
   Thus every spherical cone section appearing in the preceding critical reach topology theorem is genuinely realizable as a critical contact section, including arbitrary lineality, great spheres of every possible dimension, and the two-antipode disconnected case.

2. If C is POINTED (contains no nonzero line), one can choose K with C∞ smooth strictly convex boundary, again reach exactly τ and the prescribed contact set τZ. This includes arbitrary closed spherically convex contact sets lying in an open hemisphere, not necessarily smooth, and singleton contact sets. Their shape can be geometrically arbitrary within spherical convexity, even though the ambient surface is smooth.

3. Conversely, if K is a compact convex body with C² boundary of finite positive reach τ, the presence of an antipodal pair in a critical contact section (δ=τ) forces K to be a round ball of radius τ centered at the contact center. Therefore every critical ball intersection on any NONROUND compact convex C² hypersurface is contractible; in the contact-only case its spherically convex directions lie in an open hemisphere. Along with statement 2 and the round sphere case, this exactly characterizes all possible nonempty normalized contact sections over compact convex C² hypersurfaces: an arbitrary pointed closed convex cone section, or the WHOLE sphere (and nothing with a nonzero proper lineality). Statement 1 shows the extra cone sections are possible at C^{1,1} regularity, so the smoothness distinction is essential.

These are ordinary Euclidean ball intersections, with reach of the actual hypersurface, not solely one-sided convex-set reach or curvature estimates. The preceding classification T15455 (critical-radius section classification) supplies the necessary cone topology. This packet proves its physical converse and the smooth convex refinement; no assertion about unrestricted finite C5 H(16,3) or all-scale nets follows.

## 1. Every closed cone section from a convex parallel body at C^{1,1}

Use the negative polar cone
    D_0=C°={x: x·u≤0 for every u∈C}.
Take the compact convex set
    K_0=D_0∩B_closed(0,1),
and its parallel body K=K_0+τ B_closed(0,1). It is a full-dimensional compact convex body. Since 0∈K_0, the ball B(0,τ) is contained in K.

The boundary of this parallel body is precisely the distance level
    M={p: dist(p,K_0)=τ}.
Indeed K is the closed τ-neighborhood of K_0; points of smaller distance lie in its interior. At an equality point p, projection x=π_{K_0}(p) is unique because K_0 is convex. The unit vector n=(p−x)/τ is normal to K_0 at x in the supporting-vector sense: n·(y−x)≤0 for all y∈K_0. Moving further along this vector increases the distance to K_0, so p is a boundary point. The same vector n is the outward supporting normal of K there.

For clarity the regularity is genuinely C^{1,1}: squared distance to a nonempty closed convex set is C¹ with gradient 2(p−π_{K_0}(p)); the projection residual is 1-Lipschitz by the elementary firm nonexpansiveness inequality for projection onto a convex set. Thus squared distance is C^{1,1}, its gradient is nonzero at this positive level, and the C^{1,1} implicit function theorem gives a C^{1,1} embedded hypersurface there. This also covers lower-dimensional K_0. Equivalently the unique outward unit normal fields are Lipschitz since they equal the projection residual divided by τ on the level. We use a compact full-dimensional convex body so the hypersurface is connected for D≥2 (radial graph from an interior point), without boundary.

At each p∈M the open inner ball of radius τ centered at x=π_{K_0}(p) lies in int K and misses M. The outward open ball of radius τ with center p+τ n lies outside K by its supporting hyperplane at p. The two empty tangent balls yield
    |n·(q−p)|≤||q−p||²/(2τ)    for all q∈M.
Since this is a hypersurface, ±n are its only unit normal directions. The same nearest-point squared-distance expansion as in the earlier reach proofs gives unique projection onto M from every point at distance <τ. Thus the reach of the BOUNDARY M is at least τ.

For any u∈S^{D−1}, the point τu belongs to K and has distance to K_0 at most τ, because 0∈K_0. Equality (membership in M) holds exactly if zero is its nearest point in K_0, equivalently
    u·x≤0 for all x∈K_0
by the usual convex projection inequality. Since every vector of D_0 can be positively scaled into K_0, this is equivalent to u∈D_0°=C by the bipolar theorem for closed convex cones. All points of B(0,τ) strictly interior to that ball lie inside K and cannot lie on M. We have proved
    M∩B(0,τ) = τ(C∩S).
This set is nonempty by C≠{0}, so the center distance is exactly τ.

If Z contains at least two points, their common center zero has at least two nearest points at distance τ, hence reach≤τ, proving exactness. The only remaining nonempty case is a singleton Z, i.e. C is one ray with unit direction u. Then D_0 is the closed halfspace x·u≤0, so K_0 is a closed half-ball. Choose x on its rim, ||x||=1, x·u=0, possible because D≥2. The normal cone of K_0 at x contains both unit vectors x and u, which are distinct. Hence x+τ x and x+τ u are two distinct points of M at distance τ from x, as follows directly from convex projection's normal characterization. No boundary point is closer to x because x+τ B⊂K. Thus the reach is at most τ also in this singleton-contact case. Statement 1 is fully proved, including any proper lineality, lower-dimensional cone or cone equal to the whole ambient space (in the last case K_0={0} and K is the round τ-ball).

If an empty contact set is desired instead (not included in the theorem's nonzero C), take a compact convex polytope K_0 with zero in its interior, hence no contact with B(0,τ), and use one of its corners to certify reach exactly τ by the same multiple normal directions. No assertion of center distance exactly τ is then needed.

## 2. Smooth strictly convex realization for every pointed cone

We work on S^{D−1} and construct a nonnegative smooth support function g whose zero set is exactly Z, and all of whose derivatives vanish on Z. It will satisfy
    ∇²_S g + g I ≥ 0
as a quadratic form on sphere tangent spaces. Adding the support function τ of a radius τ ball makes this form strictly positive, producing the desired smooth strictly convex hypersurface.

### 2a. Smooth support pieces with flat zero directions
Since C is closed and pointed, its polar D_0 has nonempty interior. For an elementary justification, zero cannot lie in the convex hull of Z: a convex combination of nonzero elements summing to zero would force one of those directions and its negative into C, violating pointedness. Strictly separate zero from that compact convex hull; the negative separating vector has strictly negative dot product with every u∈Z, hence lies in int D_0. Conversely every nonzero C direction is accounted for by its unit direction.

Enumerate a countable family of closed balls B(a_j,r_j), r_j>0, contained in int D_0∩B_open(0,1), with centers/radii dense among those possible (rational centers/radii in the ordinary Euclidean coordinates suffice). Their support functions on the unit sphere are
    h_j(u)=a_j·u+r_j.
They have the following exact separating property. For every u∈Z, all h_j(u)≤0 since all those balls lie inside D_0. For any unit u∉C, there exists x∈D_0 with u·x>0 by the bipolar theorem. By adding a sufficiently small interior D_0 direction if needed and positively scaling, we may choose such x in int D_0∩B_open(0,1). One enumerated ball has positive support in direction u (take a ball near x), so at least one h_j(u)>0.

For each j choose a C∞ convex nondecreasing scalar function φ_j(t) that is zero on t≤0, strictly positive on t>0, with derivative increasing smoothly from zero to one over the interval (0,r_j/2) and equal to one beyond it. For instance integrate a smooth nonnegative monotone step cutoff flat at both endpoints and strictly between zero and one inside. Then
    0≤φ_j(t)≤max(0,t),
and for t≥r_j/2 it is t−b_j with 0<b_j<r_j/2. All derivatives vanish at t=0 from the flat positive-side transition.

Set g_j(u)=φ_j(h_j(u)). This smooth nonnegative function is zero exactly where h_j≤0, and all its derivatives vanish at each such direction (including h_j=0). Its spherical curvature matrix is
    ∇²_S g_j + g_j I
      = φ_j''(h_j) dh_j⊗dh_j
          + [ φ_j(h_j)−φ_j'(h_j)(h_j−r_j) ] I.          (1)
Here we used ∇²_S h_j=−(h_j−r_j) I, the spherical Hessian of a linear function plus a constant. Every term is nonnegative: if h_j≤0 they vanish; if 0<h_j≤r_j the bracket is positive since h_j−r_j≤0; if h_j≥r_j the bracket equals r_j−b_j>0 because φ_j is already linear. Hence (1) is positive semidefinite everywhere.

For completeness, a smooth sphere function g≥0 with this matrix positive semidefinite is indeed the support function of a compact convex body containing zero. Its positively homogeneous extension G(x)=||x||g(x/||x||), G(0)=0, has Euclidean Hessian away from zero equal to the displayed spherical matrix on tangential directions divided by ||x||, with zero radial row/column. It is therefore convex along all line segments avoiding zero. Along a line through zero its one-sided slopes at zero are −g(−u)≤g(u) because g≥0, so convexity holds globally. A continuous convex positively homogeneous function is the support function of its compact convex dual body (by the supporting subgradient/Hahn–Banach characterization); nonnegativity gives inclusion of zero and boundedness on the sphere gives compactness. Thus each g_j is an actual support function. The associated body lies in conv({0},B(a_j,r_j)) since its support function is at most max(0,h_j), although convergence below does not require this extra containment.

### 2b. Smooth convergent sum with precisely prescribed zero cone
Choose positive weights w_j small enough that the series Σ_j w_j ||g_j||_{C^m(S)} converges for every nonnegative integer m, using e.g.
    w_j=2^(−j)/(1+max_{0≤m≤j}||g_j||_{C^m})
with finite fixed derivative norms on the compact sphere. Then
    g(u)=Σ_j w_j g_j(u)
is C∞ with termwise derivative convergence of every order, is nonnegative, has ∇²_S g+g I≥0 by closedness of positive semidefinite forms, and by the separating property is zero EXACTLY on Z. At every point of Z every term and all derivatives vanish, so g and all derivatives vanish there as well. It defines a compact convex body K_0 containing zero by the preceding homogeneous support characterization. Since its support zero directions are exactly C∩S, the cone polar of K_0 is C.

Set
    h=τ+g,
and let K=K_0+τ B be the compact convex body with support h. Then ∇²_S h+h I≥τ I positive definite. The standard normal parametrization
    p(u)=h(u)u+∇_S h(u)
gives its entire boundary: this is the gradient of the homogeneous support function at u, which is unique since that support is differentiable, hence is its unique maximizing point in direction u. Every boundary point is supported by some unit u, so the parametrization is onto. Its derivative on tangential vectors is exactly the positive definite curvature matrix, so it is an immersion; it is injective because for distinct unit u,v the gradients of the convex homogeneous extension G of g satisfy monotonicity
    (∇G(u)−∇G(v))·(u−v) ≥0,
whereas equality of p(u)=∇G(u)+τu and p(v)=∇G(v)+τv would make that left side equal −τ||u−v||²<0. Thus p is a C∞ embedding with strictly positive principal radii of curvature, and the boundary is a smooth strictly convex hypersurface.

As a parallel body of K_0, its reach is at least τ by the unit-normal argument in §1. The same convex projection/support-zero identity gives
    ∂K∩B(0,τ)=τ Z.
For reach equality even for singleton Z, at any u∈Z we have g=0 and ∇²_S g=0, so the curvature matrix of h at u is exactly τ I. Therefore the principal curvature radii there all equal τ (the normal derivative is the inverse of the displayed matrix), forcing reach≤τ by the elementary second fundamental form bound derived from the normal guard. Alternatively if multiple contacts are present their center directly forces equality. Thus the reach is exactly τ and statement 2 is proved.

The constructed g can vanish to infinite order on an arbitrary spherical convex Z; no assumption that the boundary of Z itself is differentiable or tame is needed. However the POINTED assumption matters: if C has nonzero lineality, D_0 is lower-dimensional, so these full-dimensional interior balls are unavailable, and there is in fact an obstruction in C² convex surfaces, proved next.

## 3. Smooth convex rigidity at an antipodal critical contact

Let K be a compact convex body with C² boundary M and finite positive reach τ. We first show that it is a parallel body of its radius-τ inner core:
    K_0={x: x+τ B_closed(0,1) ⊆ K}.                      (2)
At any boundary point p with outward unit normal u, the open normal ball centered at p−τu of radius τ is disjoint from M by the reach normal guard at the endpoint radius (limit from smaller radii if desired). It contains p−εu for sufficiently small positive ε, which lies in the interior of K because p is a smooth boundary point and u is outward. This open ball is connected and misses the boundary, so it lies wholly in int K. Its closure lies in K, hence p−τu∈K_0. Thus K_0 is nonempty compact convex. For any unit direction u choose a support point p of K, whose outward normal equals u by C¹ boundary regularity; the preceding center inclusion gives
    h_{K_0}(u) ≥ h_K(u)−τ.
The opposite inequality follows from K_0+τ B⊆K by definition. Therefore equality holds for all supports, and K=K_0+τ B as claimed. This uses the actual two-sided reach of the boundary, not the automatically infinite reach of the convex body itself.

Suppose now B(c,τ) is a contact-only ball (δ=τ) that has two antipodal contacts c±τu on M. The center cannot be outside K, because convex projection onto K from outside is unique and lies on its boundary, ruling out two nearest boundary points. It cannot be on M because δ>0, so lies in int K. Its full closed ball B(c,τ) is contained in K and consequently c∈K_0 by (2). Translate c to zero. At contacts ±τu, any supporting hyperplane of K also supports the contained unit-scaled ball at that same point; hence the outward normals are ±u and support values h_K(±u)=τ. The parallel-body support identity therefore gives h_{K_0}(u)=h_{K_0}(−u)=0. In particular K_0 lies in u^⊥ and contains zero.

We show that for a C² boundary such a LOWER-DIMENSIONAL inner core must be a single point. Suppose instead that W=span(K_0−K_0) has dimension≥1. Select any unit v∈W and any point x∈K_0 maximizing the linear functional v. Pick a sequence x_j of relative interior points of K_0 converging to x (e.g. convex combinations with a fixed relative interior point). Because K_0⊂u^⊥ and h_K(u)=τ, the set K_0+τu is contained in the supporting face of K in direction u. Thus for p_j=x_j+τu the boundary contains a relatively open flat W-neighborhood of p_j, since x_j are relative interior. In particular v is tangent to M at p_j and the second fundamental form II_{p_j}(v,v)=0, witnessed by a local straight line segment in the face. Since M is C² its tangent spaces and second fundamental form are continuous, so at the limit p=x+τu,
    II_p(v,v)=0.                                         (3)

On the other hand the vectors u and v both belong to the convex normal cone of K_0 at x: the first is orthogonal to W and the second is a supporting functional there. Every convex combination of those vectors is in that cone, hence their unit combinations n(t)=cos t u+sin t v for 0≤t small also belong there. Convex projection gives dist(x+τ n(t),K_0)=τ. These are therefore actual boundary points of K_0+τB=K, giving a one-sided circular arc
    γ(t)=x+τ(cos t u+sin t v) ∈ M.
It passes through p at t=0 with unit tangent v in arclength parameter and acceleration −u/τ. The outward normal of the boundary at p is u because p lies in its u-supporting face. Taking the normal component of this arc's acceleration at p (a one-sided C² path in a C² boundary suffices by Taylor expansion in local charts) gives
    II_p(v,v)=−u/τ,
contradicting (3). Hence W has dimension zero, K_0 is a point (necessarily the translated center zero), and K is exactly the round radius-τ ball. This proves the claimed antipodal rigidity including flat-support faces and all lower-dimensional K_0 possibilities.

Consequently for any nonround compact convex body with C² boundary of finite positive reach, every critical contact direction set is pointed (no antipodal pair), and by the earlier critical cone classification lies in some open hemisphere and is a topological ball of dimension at most D−1. Every regular-center critical intersection is already a topological closed (D−1)-ball by that classification. Thus every nonempty critical ball section of such a nonround convex hypersurface is contractible. If the cone section is nonpointed at this smoothness, the only possibility is a round body, with the contact-only antipodal case precisely the centered radius-τ ball having contact set the whole sphere. Combined with §2 this characterizes all realizable nonempty contact directions for compact convex C² hypersurfaces. The proof also explains why the parallel-body constructions with a lower-dimensional inner core in §1 are C^{1,1} but cannot become C² while keeping the same nonround antipodal contact.

## Scope
The smooth realization is strictly convex and C∞ but not generally real analytic; arbitrary prescribed closed pointed spherical contact sets can have flat or nonsmooth boundary. The arbitrary-cone converse uses C^{1,1}, not C², and the C² obstruction is specifically for convex hypersurfaces; nonconvex smooth manifolds can have antipodal or lower-dimensional spherical contacts, as the earlier physical curve and tube constructions show. No universal finite hitting/trace bound is asserted solely from this continuum classification.