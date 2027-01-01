# Candidate universality for translates of smooth positively curved convex bodies

## Statement and prerequisites

Assume the separately submitted parabolic-parameter recursion theorem from the unit-ball proof: for all c>=1,k>=2 there is a finite strict non-c-colourable exact-k trace hypergraph for ranges
    f(x,y,z)=x²-2a y-a² z-2u x+C<0, a>0.
A further consequence is as follows.

For EVERY convex body K in R³ with C^4 boundary and everywhere strictly positive principal curvatures, the primal heavy chromatic number of its translates is infinite. Indeed for all c,k we can choose a finite stock and a finite collection of translates, all containing one common interior point, with the above non-c-colourable exact-k strict traces. The dual heavy chromatic number of the translates of K is also infinite even for stabbed translates. For d>=3 the same statement holds for a C^4 convex body in R^d with everywhere positive curvature, using a 3D section.

This is an analytic extension, not a claim about polytopes or arbitrary nonsmooth convex bodies. No external priority claim. The spherical fixed-radius case has its own separate exact native control and proof. A genuinely nonellipsoidal convex body is independently tested in the companion actual control below.

## 1. A normal-circle curvature coefficient

Fix a unit vector e in R³. Choose orthonormal n_0,m_0 spanning e-perpendicular and parametrise the circle of unit outward normals perpendicular to e by n(t)=cos(t)n_0+sin(t)m_0. Positive curvature, strict convexity and compactness give a unique support point q(t) of K with outward unit normal n(t). The Gauss map is a C³ diffeomorphism (local invertibility from positive shape operator; global bijectivity from strict convexity and every support direction), so q(t) is C³ periodic. The second fundamental form of the C^4 boundary is C², and e is a tangent vector at every q(t). Define
    A(t)=II_{q(t)}(e,e)>0.
Take the sign convention in which the second fundamental form of a convex boundary with the outward normal is positive, or equivalently the graph below. This is a positive C² periodic function.

Because A is positive,
    integral_0^{2pi} (A(t)+A''(t)) dt = integral_0^{2pi} A(t) dt > 0.
Hence at some t_0 one has κ=A(t_0)+A''(t_0)>0. Recenter the circle parameter so that t_0=0 and set n=n(0), m=n'(0). Write A_0=A(0), A'_0=A'(0), and v=A_0 n+A'_0 m. The exact scalar
    B(t)=A(t)-n(t)·v=A(t)-A_0 cos t-A'_0 sin t
satisfies B(0)=B'(0)=0 and B(t)=κ t²/2+o(t²). In particular B(t)>0 for all small nonzero t of either sign. No assumption of constant curvature is made.

## 2. Fixed-curvature-normal model and genuine translations

We first explain the local geometric meaning of the auxiliary ranges
    G(x,w)=A(t)x²-2n(t)·w-2U x+C<0,
where w belongs to the fixed plane e-perpendicular and t,U,C are finite real parameters.

For the boundary at q(t), in orthogonal tangent coordinates ξ∈T_{q(t)}∂K and outward normal coordinate η, the local interior of K-q(t) is the strict hypograph η<φ_t(ξ) with
    φ_t(ξ)= -(1/2)II_{q(t)}(ξ,ξ)+o(||ξ||²)
as ξ→0. This follows from the C² graph Taylor expansion in a coordinate chart tangent at q(t). The region is inside on the side of negative normal because n(t) is the outward support normal and K is convex.

For a common small δ>0 put the actual stock points at
    P_δ(x,w)=δ x e-δ² w.
Choose the actual translate
    K-q(t)+δ d e+δ² s n(t),
    d=U/A(t),  s=(A(t)d²-C)/2 .
The local coordinates of P relative to the translated contact point have tangent component δ(x-d)e-δ² proj_{m(t)} w and outward normal coordinate -δ²(n(t)·w+s). All relative points tend to 0, so use the correct local chart of the original body K. Multiplying the signed hypograph residual (η-φ_t(ξ)) by 2/δ² yields
    A(t)(x-d)^2-2n(t)·w-2s+o(1)
     = A(t)x²-2n(t)·w-2U x+C+o(1).
The mixed tangent terms involving the m component are O(δ³), the m-square term O(δ^4), and the Taylor remainder o(δ²) on the finite stock. This remains true if x=d, when the leading e displacement is zero. Thus for every finite strict auxiliary realisation, a common sufficiently small positive δ makes all the ACTUAL translates' strict containment signs exactly match the G-signs. We do not change body shape or size.

## 3. Blow-up of the coefficient curve to the parabolic model

Take the finite strict parabolic-parameter trace realisation from the unit-ball theorem. For a common small ζ>0 define new feature coordinates
    w=(x²/2) v + (κζ² z/4)n+(κζ y/2)m .
For each given model witness a>0,u,C, use t=ζ/a, B=B(t)>0, U=B u and C'=B C in the auxiliary G model above. Since all a are fixed positive and finite, all t tend uniformly to zero. Direct division by B shows
    G(x,w)/B
      = x²-2u x+C
        - [κζ² cos(t)/(2B)] z
        - [κζ sin(t)/B] y.
Using B(t)=κ t²/2+o(t²) and t=ζ/a, the two displayed coefficients tend respectively to a² and 2a. Thus G/B tends to the original score f, simultaneously over the finite stock and witnesses. Their strict signs persist for one sufficiently small common ζ>0. Then apply §2 with a further common sufficiently small δ>0. Every required exact-k edge is now a true trace of a translate of the ONE fixed convex body K. Distinctness holds since the original model stock has distinct x coordinates (the leading e coordinate δx is unchanged). This gives all c,k and proves the primal theorem.

All witness parameters t may be kept arbitrarily close to zero, so their contact points q(t) lie arbitrarily close to q(0). Choose a point -η n strictly inside K-q(0) for some small η>0 (the inward normal local graph and strict hypograph prove this). Interior inclusion persists under translations sufficiently close to the translation by -q(0). First choose ζ so small that all q(t) are sufficiently near q(0), then choose δ so small that the finite d,s corrections are sufficiently small. Hence every actual witness translate contains the same point -η n strictly. This proves the stabbed primal statement.

For the dual of K, apply the proved primal theorem to -K, which has the same regularity and curvature assumptions. For each primal stock point p use the translate K+p as a dual vertex, and for each witness translate -K+c use query point c. The relation p∈-K+c is exactly c∈K+p, preserving strict signs. The primal stock tends to zero; fix any point in int K. For sufficiently small stock this point belongs to all K+p strictly. Thus even stabbed translates of K have infinite dual heavy chromatic number.

## 4. Higher-dimensional consequence

If K⊂R^d has the same smoothness/positive curvature assumptions and d>=3, choose any affine 3-plane L meeting int K and use the section K∩L. At every boundary point in L, the orthogonal projection of the original outward normal onto direction(L) is nonzero: otherwise the supporting hyperplane containing that boundary point would contain L, including its point inside K, contradiction. The implicit function theorem therefore gives a C^4 boundary for the 3D section. Its second fundamental form on a tangent vector v in L equals the original second fundamental form divided by the norm of that nonzero normal projection, hence is strictly positive. The 3D theorem applies. Translations within the direction of L satisfy (K+c)∩L=(K∩L)+c exactly, so the original body and its section have the same selected trace on the constructed stock lying in L. Shared intersections in the section give shared intersections in the full body. The same dual argument applies.

## 5. Direct nonellipsoidal native control

The smooth body
    K_4 = {(X,Y,Z): X²+Y²+Z²+X^4 <=1}
is compact with C^∞ boundary and everywhere positive curvature: its defining function has positive definite Hessian diag(2+12X²,2,2), and the gradient does not vanish on the level set 1. It is not an ellipsoid (its axis section in the XY plane obeys X²+Y²+X^4=1, not a quadratic equation). Along the circle X=0 it has A(t)=1 in the e=X direction, and the support point is exactly (0,n_1,n_2) for unit n in the YZ plane.

In fact the previous exact unit-ball physical control can be reused with the SAME actual stock and translation vectors c, replacing every ball by K_4+c. The genuine membership residual is exactly the unit-ball power plus (P_X-c_X)^4. Both terms are rational-plus-one-radical in the existing encoding; the quartic term is nonnegative rational. Thus actual translate signs can be independently replayed without approximating the boundary or a signed distance. This constitutes a concrete nonellipsoidal control of the general smooth-body mechanism.

This theorem improves the 2025 survey's discussion of colouring of translates in higher dimension, in a separate smooth uniformly positively curved category from the older non-2-colourability result for polytopes (survey Theorem 3.9). It does not assert a result about polytope translates or about all convex bodies with arbitrarily nonsmooth/degenerate curvature.
