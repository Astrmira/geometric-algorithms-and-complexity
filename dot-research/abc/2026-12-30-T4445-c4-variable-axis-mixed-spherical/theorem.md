# Sharp spherical variable-axis palette, independent longitudinal/transverse powers

## Theorem

Fix d>=2, nu=d-1, and one exponent vector P=(p_1,...,p_d), where each p_i belongs to [1,infinity]. For finite coordinates use the power-sum body, and for infinity coordinates the independent closed box constraint, as in the preceding mixed-power theorem. Allow every a,b in

    b0<=b<=a<=A,
    half-axes (a,b,...,b),

with arbitrary rigid rotation/translation, and no restriction on which transverse exponents agree. Put

    H=min(1,A),
    p=p_1, q=min_(i>=2) p_i,
    M_i=max(1,A/p)^(1/p_i)  for i>=2,
    D=q+ln p,
    Z=product_(i>=2) max(1,M_i/b0),
    X=Z + log^+(H/b0)/(b0^nu D).

Use A/p=0 when p=infinity; 1/infinity=0; when p or q is infinity D=infinity and the last term is zero. The minimum arbitrary weak points piercing every allowed body that intersects the unit sphere is

    Theta_d(X)

with uniform constants depending only on d, independently of axes and all mixed powers. The same order holds for strict interior contacts and strict piercing.

For n distinct sphere stock labels and threshold 1<=k<=n, R=n/k, the worst finite weak net has lower Omega_d(min(R,X)) and upper O_d(X). In d=2 the explicit uniform circle-component upper also shows the matching Theta(min(R,X)). In arbitrary dimension we do not assert the additional O(R) upper.

In particular with all finite exponents equal to p, the new pure palette order is

    Theta_d(product_(i=2..d) max(1,max(1,A)^(1/p)/b0)
              + log^+(H/b0)/(p b0^(d-1))),

since the product differs by a dimension-only factor and q+ln p is comparable to p. Compared with the fixed-shape unequal-axis theorem, this exposes the genuine dimension-dependent multiscale penalty and its mixed-power suppression. The sources of lower bounds are actual direction families and a common finite stock across all dyadic sizes; no high-dimensional strong-net extrapolation is used.

## 1. Upper: common eroded axes in each size band

Recall from the mixed fixed-axes theorem the following slightly more general erosion calculation. For actual axis lengths a_i, choose any r_i<=c a_i, and let

    e=sum_(i:p_i finite) (r_i/a_i)^(p_i),
    T=max({a_i/p_i:p_i finite} union {0}).

If e<=1/(4d), every original point can move to the center of an inscribed oriented box with half-widths r_i by distance at most

    4d T e + sqrt(sum r_i²).                                    (E)

If the score exceeds 1-e, choose a finite coordinate with normalized contribution >=1/(2d), decrease just that coordinate's score by e, then clip all coordinate magnitudes down by r_i as necessary. The normalized contribution change incurs at most 4d T e displacement by the bounded logarithmic recession inequality; the full box then adds at most e to the finite score. Infinity-coordinate clipping preserves their box constraints. This is the earlier proof, but (E) allows different chosen r_i shared across sizes.

If every point of a body is within s/20 of such a box center where each r_i<=s, an ellipsoid with half-widths r_i/2 centered there lies strictly inside the actual body. The previous recursive prescribed-axis piercing lemma in fixed world-coordinate cubes gives O_d(product_i(s/r_i)) points per bounded cube of size O(s), independently of the orientation. Its construction projects along the longest inner elliptical generator to a crossed coordinate hyperplane, retaining a constant-shrunk affine ellipse in that section, and repeats. Covering the sphere contact tube by O_d(s^(-(d-1))) cubes gives a single universal strict piercing grid of size

    O_d(s / product_i r_i).                                    (G)

All centers, grids and axis widths are fixed before selecting the target. At s=1 use one bounded cube.

### Small sizes a<=1

Suppose b0<=H. For finite p,q use bands s<=a<=min(p 2^q s,H), with first s=b0 and consecutive lower ends multiplied by p 2^q. Their count is O(1+ln(H/b0)/D). If either p or q is infinity take one band, with s=b0, covering all small sizes.

Choose for the whole band r_1=c s, r_i=c b0 (i>=2), c=1/(1000 d²). For any actual (a,b) in band, r_i<=c a_i, and e<=d c<=1/(4d). Since T<=a, the (possibly absent) finite major term obeys

    T (c s/a)^p <= c s.

For a finite transverse exponent p_i, its part of T e has at most the larger of the two possibilities

    b (c b0/b)^(p_i) <= c b0 <= c s,
    (a/p)(c b0/b)^(p_i) <= 2^q s c^(p_i) <= 2c s.

The latter possibility occurs only if both p is finite and a finite transverse coordinate exists, so q is finite and the finite band multiplier applies. More precisely T=max(a/p,b/q) ignoring the absent terms; replacing b/q by b is an upper bound. Thus T e<=2 d c s and (E) is <s/20. This remains valid for the single-band infinity cases where the corresponding finite term is absent. By (G) one common band needs O_d(b0^(-nu)) points, because its radial inner width is c s and the nu others c b0.

The aggregate small cost is O_d(b0^(-nu)[1+ln(H/b0)/D]) when nonempty. Its baseline b0^(-nu) is subsumed by Z since b0<=1 then and every M_i>=1.

### Large sizes a>=1

Use s=1, shared radii r_1=c and r_i=c min(1,b0/M_i). Again all r_i<=c a_i. The finite radial contribution has T(c/a)^p<=c. For transverse finite p_i, when T arises from a/p,

    T(r_i/b)^(p_i) <= (A/p) c^(p_i)/M_i^(p_i) <=c.

When T arises from b/q, simply T(r_i/b)^(p_i)<=b(r_i/b)^(p_i)<=r_i<=c. Hence T e<=d c and (E) is <1/20. By (G) this one common grid has O_d(Z) points. Both regimes cover all allowed sizes, proving O_d(X). The argument does not invoke any finite stock or boundary margin.

## 2. Baseline sharp lower from a single actual shape

Use the shape a=A,b=b0. Its pure law from the preceding independently mixed fixed-axes proof gives Theta_d(Z). To check the formula, if A<=1 all M_i=1 and the fixed-shape formula is b0^(-nu)=Z. If A>=1 and T=max(A/p,b0/q) is realized by A/p, or T<=1, the major width contributes factor one and transverse widths are precisely b0/M_i. If instead T=b0/q>max(1,A/p), then b0>=T>1, so every effective width (including the actual longest one) is at least 1, and Z=1 as well. The same inspection covers missing finite terms. Thus the earlier geometric disjoint-body lower also yields finite Omega_d(min(R,Z)) for any n,k.

## 3. Aggregate true geometric aperture lower of the multiscale term

It suffices to treat b0<=1/(100d) and both p,q finite: if b0 is larger but <=H<=1 the extra logarithmic term is at most a dimension constant times Z; infinity cases have no such term. Choose dyadic major sizes

    a_j=2^j b0 <=H, j=0,...,L-1,
    L=1+floor(log_2(H/b0)),

with minor b=b0. At each direction u use radial major-axis center (1+a_j-epsilon)u with common epsilon=min(b0/100,1/4)>0. The direction contact is strictly interior to its real body. For any possible weak point x in a chosen body,

    t=x dot u-(1-epsilon) in [0,2 a_j],
    h=||x||-(1-epsilon)>=t>=0,
    h<=t+sqrt(nu)b0 <= C_d a_j.

For finite transverse p_i, the actual normalized power inequality gives

    |x dot v_i| <= b0 [1-|1-t/a_j|^p]^(1/p_i)
                 <= b0 min(1,p t/a_j)^(1/p_i).
 
For an infinity transverse coordinate it is bounded by b0. Define v=min(1,p h/a_j) (the symbol v for this scalar is distinct from the transverse frame vectors). Divide by radial projection x dot u >=3/4+t. It follows that

    |x dot v_i|/(x dot u) <= 3 b0 v^(1/p_i),

with infinity factor 1. At h=0 the only possible x has zero transverse components; the inequalities still apply.

Use the full nu-coordinate projective direction chart y_i in [-1/(10d),1/(10d)], u(y)=(e_1+sum y_i e_i)/sqrt(1+sum y_i²). As in the previous thin-first chart, set f_i=e_i-y_i e_1 and Gram-Schmidt in **increasing p_i order**, i.e. smallest (thinnest effective) exponent first, including infinity last. This order is fixed across all h and a_j because v<=1 and b0 is common. Each f_i belongs to the span of its own and smaller-p frame directions. Every coordinate aperture is <=3b0<=3/(100d), so the projected remainder has length <(x dot u)/4 and x_1 >=(x dot u)/2>0. The same triangular bound yields

    |x_i/x_1 - y_i| <= 12d b0 v^(1/p_i), i>=2.                  (C)

Thus the true parameter box of possible y for one weak point x at size a_j has measure at most C_d b0^nu v^sigma, where sigma=sum_(i>=2,p_i finite)1/p_i lies in [1/q,nu/q]. Since h<=C_d a_j when possible, sum the bound only for a_j>=h/C_d. For h>0 terms with a_j<=p h saturate; there are O_d(1+ln p) of them. For larger a_j, the geometric tail has sum at most C_d(1+1/sigma)<=C_d q. At h=0 the parameter set has zero volume, as q is finite. Therefore any weak point covers across all sizes aggregate y-volume at most

    O_d(b0^nu (q+ln p)).

Every one of the L sizes has to be fully pierced over the same fixed positive-volume y-cube. Hence any pure weak piercing set has size Omega_d(L/(b0^nu D)). Together with baseline Z this matches X. The bodies may overlap; the proof bounds actual per-point aggregate parameter volume.

## 4. Finite heavy lower on one non-isotropically sampled chart

For the multiscale part it is important **not** to distribute all R directions isotropically when transverse powers differ. Assume b0<=1/(100d), finite p,q, and R>=B=b0^(-nu), since otherwise the baseline geometry already gives Omega_d(R) (Z>=B). Pick a transverse coordinate i* with exponent q, the thinnest coordinate in (C) whenever v<1.

In every other chart coordinate take N0=floor(1/b0) equally spaced parameter values in the fixed interval [-1/(10d),1/(10d)]. In the distinguished coordinate use N1=floor(R/N0^(nu-1)) equally spaced values. Their Cartesian product has

    m=N1 N0^(nu-1) in [R/2,R].

If nu=1 the product has only the distinguished coordinate with N1=floor R. All m directions are distinct. For each direction put k distinct physical sphere labels in a sufficiently small neighborhood of that strict radial contact, **simultaneously** inside all L actual dyadic bodies of its own direction. Such neighborhoods exist because all finitely many contact memberships are strict; take disjoint neighborhoods across directions. Add remaining labels arbitrarily. Every one of the mL chosen bodies is an actual heavy range.

For a fixed weak point use (C). In nondistinguished coordinates, aperture halfwidth is bounded by C_d b0, so at most O_d(1) of their N0 equally spaced values can occur. In the distinguished coordinate at most

    1+C_d N1 b0 min(1,p h/a_j)^(1/q)

values fit. Multiplying gives an O_d(1) factor for all nondistinguished coordinates, not an additive error per coordinate. Sum over the sizes where h<=C_d a_j, as above: saturation plus the 1/q-power geometric tail gives aggregate at most

    O_d(L + N1 b0 D) = O_d(L + m b0^nu D),

because N0 is comparable to 1/b0. At h=0 the finite distinguished-coordinate aperture is zero; the count is still at most the additive L times a dimension constant. Every weak point can therefore hit at most this many of the mL required real heavy bodies. The required number is

    Omega_d(m L/(L + m b0^nu D))
       = Omega_d(min(R,L/(b0^nu D))).

Combining with the single-shape finite lower in section 2 yields Omega_d(min(R,X)), with the earlier trivial/baseline cases included. All chosen label neighborhoods are open, so one can use rational sphere labels. The generally nonisotropic direction sampling is essential to this simple count: high-power wide transverse windows may remain broad across many scales, but we put no extra stock density in those coordinates.

## 5. Scope and controls

The theorem concerns a single longitudinal axis and an equal-minor-axis **size palette**, with arbitrary independent powers fixed in the body frame. The fixed-shape result permits unequal minors; this multi-size statement does not claim arbitrary independently varying minor axes have the same multiscale order. It also does not assert the extra high-dimensional O(R) finite upper. The arbitrary mixed exponent-set result in the plane is separate.

The independent replay constructs actual varying-axis rotated-body erosions and shared recursive coordinate-plane grid points in dimensions 3–5, using exact rational or certified algebraic power brackets. It verifies every selected radius vector is common across the actual axes in its size band, checks strict true body membership of the recursively chosen point, and exact Gram-semidefinite controls. For three distinct mixed-power finite charts, direction densities are deliberately concentrated in the smallest-transverse-power coordinate, while every selected label is a rational point of the same sphere stock, strictly inside all its corresponding dyadic bodies. Independent actual weak-point body scores and projective box constraints test the per-point counting geometry; separate exact aperture controls evaluate the multiscale product-volume and thin-coordinate counting sums. These are actual finite controls, not an inference of the uniform theorem.
