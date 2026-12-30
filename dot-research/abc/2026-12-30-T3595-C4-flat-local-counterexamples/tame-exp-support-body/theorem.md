# A definable infinitely flat congruent-body counterexample with a uniform finite intersection bound

This strengthens the local counterexample in ../c4_asymmetric_flat_curvature_local_counter/theorem.md by showing that it can meet the separate fixed finite distinct-intersection hypothesis. It remains a counterexample to the **local colored triple exclusion only**, not an unrestricted strong-net lower or a disproof of linear union/nets for this body.

## 1. Explicit compact C-infinity definable body
On 0<phi<pi define
  s(phi)=exp(-1/phi^4-1/(pi-phi)^2).
Set s(0)=s(pi)=0 and extend pi-periodically. Both endpoint germs are infinitely flat, so s is C-infinity on the circle and real analytic on every open interval between multiples of pi. Take epsilon>0 small enough that the support function
  h(phi)=1-epsilon s(phi)
has positive values and positive curvature radius
  rho(phi)=h(phi)+h''(phi)=1-epsilon(s(phi)+s''(phi)).
This is possible by compactness; choose epsilon so epsilon sup|s+s''|<1/4 and epsilon sup|s|<1/4. As usual p(phi)=h n+h' t, p'=rho t, gives a genuine strictly convex regular closed body with curvature k(phi)=1/rho(phi), where n,t are unit normal and counterclockwise tangent. The support property follows also directly: derivative of n(psi) dot p(phi) is rho(phi) sin(psi-phi), so its unique maximum is at phi=psi. The body has central symmetry because h is pi-periodic.

The boundary is definable in R_an,exp: on compact [0,2pi] use two copies of the explicit piecewise s formula, with exp and rational operations on each open interval and the zero endpoint definitions; h' is definable via the derivative limit formula (or explicit formula), and the trigonometric factors in p are restricted analytic on this compact interval. No definability of an indefinite integral is presumed, because the support parametrization is explicit. The structure R_an,exp is o-minimal by the established van den Dries–Miller / van den Dries–Macintyre–Marker theorem (references in ../c4_congruent_analytic_ominimal_finiteness/theorem.md). It is not polynomially bounded, so the earlier C-infinity definable linear theorem's flat-germ condition does not apply.

## 2. Asymmetric curvature behavior and the same true local triple construction
Near phi=0 on the positive side let t=phi>0 and exponent u(t)=t^-4+(pi-t)^-2; on the negative side use t=-phi>0 and the period, so u(t)=t^-2+(pi-t)^-4. In each case the function is e^-u, with u=t^-p+O(1), p=4 or p=2 respectively, and bounded derivatives of the added analytic term at t=0.

Direct differentiations give
  (s+s'')/s = 1+(u')²-u'',
  derivative_t(s+s'')/s = -u'-(u')³+3u'u''-u'''.
As t→0+, the leading terms are p² t^(-2p-2) and p³ t^(-3p-3), respectively, with positive coefficients; bounded derivatives of the additional analytic term contribute lower orders. Thus eta=s+s''>0 and eta strictly increases with t on each sufficiently small side. Since
  k-1=epsilon eta/(1-epsilon eta),
near the infinitely flat curvature minimum at phi=0 the curvature has exactly the needed asymmetric rates:
  k(t)-1 ~ c_+ t^-10 exp(-1/t^4),       t→0+,
  k(-t)-1 ~ c_- t^-6 exp(-1/t²),        t→0+,
where c_+,c_->0. Both approach zero to infinite order, but the right side decays vastly faster. On each one-sided small patch the curvature is strictly monotone away from the minimum, and k' is bounded and tends to zero.

Use the actual congruent placement construction of ../c4_asymmetric_flat_curvature_local_counter/theorem.md, with these rates replacing the pure exponential germs. In its upper tangent graph choose A normals 2Delta, 1.5Delta and Delta/4 at x1<x2<x3. Rotate B by Delta>0 tending to zero, align at the intermediate tangent normal 7Delta/4, then solve the strict secant-slope equation by a small horizontal translation and choose a vertical translation to match x1,x2. The local chart remains valid uniformly, since positive smooth curvature and pose continuity give fixed domain/slope margins; the horizontal shift estimate below tends to zero faster than Delta.

The same exact differential identity g''=A(x)g'+D(x) holds for the graph difference, with bounded coefficient A(x) and D=(1+p²)^(3/2)[k(phi_A-Delta)-k(phi_A)]. On [x1,x2], both normal arguments are positive and k is strictly increasing, so D<0. By the rate above and monotonicity its magnitude is at most
  E_Delta=C Delta^-10 exp(-1/(16 Delta^4)).
The tangent-aligned graph has g'(x_ref)=0, giving secant-slope discrepancy O(Delta E_Delta); the secant slope strictly increases with horizontal translation with derivative bounded below by positive curvature, so an actual shift O(Delta E_Delta) matches it, followed by the vertical intercept shift. On the matched interval, g' has exactly one downward zero because any zero has g''=D<0, giving g'(x1)>0 and g'(x2)<0 with magnitude O(Delta E_Delta). Thus the first two crossings are simple.

On the full interval after x2 up to x3, the negative part of D is O(E_Delta). In the subinterval of normals phi_A∈[Delta/3,Delta/2], the second body's initial normal argument is negative of magnitude at least Delta/2, giving k(phi_A-Delta)-1>=c exp(-4/Delta²), while k(phi_A)-1 <=C Delta^-10 exp(-16/Delta^4) is negligible. Hence D>=c' exp(-4/Delta²) there. That subinterval has length Theta(Delta) and distance Theta(Delta) from x3 because the positive-curvature graph normal derivative is bounded above and below. The exact twice-integrated first-order equation from the preceding packet now gives
  g(x3) >= c'' Delta² exp(-4/Delta²) - C' Delta² E_Delta >0
for all sufficiently small Delta, because the exponential gap dominates every fixed polynomial factor. Since g'(x2)<0, there must be a third crossing after x2 before x3. A tiny final vertical regular-value translation preserves the four strict alternating graph sample signs and makes three crossings proper. Their arclength span tends to zero. Both A normal angles and B relative normal angles at the first two crossings are strictly positive: A angles >=1.5Delta and B differs from A physically by O(Delta E_Delta), then subtracts Delta. All three A crossings have positive normals. Reverse the enumeration to produce first-two A and last-two B in the same strictly monotone positive color interval, the claimed localized violation.

The previous packet provides the exact graph identity, secant-shift argument, and integrated sign estimate in full detail for pure endpoint rates. Here only the displayed rate bounds change, and their extra polynomial factor is absorbed by the strict exponential gap. No conic approximation or unrealized local Taylor graph is used; the body is defined by its actual globally convex support function and all placements are rigid.

## 3. Uniform distinct-intersection count despite the flat critical point
Assume two rigid placements of this body share a nontrivial boundary arc. Their outward normals along it are equal (positive curvature forces the same interior side), hence the curvature functions agree there after subtracting their relative physical rotation Delta:
  k(phi)=k(phi-Delta)
on an open normal-angle interval. Reduce Delta modulo pi to delta∈[0,pi) using central symmetry.

If delta is nonzero, choose a nonempty subinterval avoiding multiples of pi in both arguments. Modulo pi it lies in either (delta,pi) or (0,delta). In the first case both analytic germs give an identity on all of (delta,pi) by real-analytic continuation. Letting phi approach delta from above would then express the **right** flat nonconstant germ k(t) near 0 via the function k(delta+t) analytic across t=0, impossible: every derivative of k(t)-1 at 0 is zero but it is nonzero for t>0. In the second case extend the identity throughout (0,delta); letting phi approach delta from below similarly analytically extends the **left** flat nonconstant germ near 0. Thus delta!=0 is impossible. For delta=0, the rotations differ only by an integer multiple of pi and the centered body is centrally symmetric, so the two copies are translates of the same oriented shape; sharing even one boundary point with the same outward normal forces their translation to be zero (unique support point for that normal). Hence shared arcs occur only for geometrically identical placements.

An infinite common-point set of two distinct placements is impossible in this definable family: its preimage under the body's support boundary parametrization is an infinite definable subset of a compact real interval (apart from repeated endpoint labels), so o-minimality gives an interval and hence a shared boundary arc, just excluded. Finally the definable rigid-pose relation
  {(a,p): p∈∂K∩T_a(∂K), ∂K!=T_a(∂K)}
from the uniform-finiteness companion packet has finite fibers for every parameter. Actual o-minimal cell decomposition therefore gives a fixed finite bound M0 on their cardinalities. This uses genuine uniform finiteness, not just pairwise finiteness.

We have thus isolated the missing hypothesis: the body is fixed C-infinity, strictly positively curved, definable and has a uniform finite distinct-intersection bound, yet its asymmetric infinitely flat critical point defeats the local same-color triple exclusion. It lives in the non-polynomially-bounded R_an,exp setting, consistent with the preceding positive theorem for polynomially bounded definable smooth shapes. It supplies no contrary conclusion about the global asymptotic nets of this body.

## 4. Control
The replay verifies by exact symbolic rational differentiation the leading coefficients p²,p³ of the two endpoint profile factors for both p=4 and p=2. It also verifies the strict exponential-vs-polynomial asymptotic comparison using e^x>=x³/6: for inverse Delta=N>=16 the exponent gap N^4/16-4N²>=N^4/32, so N^10/e^gap<=6·32³/N²→0. This is an analytic construction control, not numeric approximate boundary intersection counting. The actual three sign-changing intersections and finite M0 follow from the strict inequalities and definable-fiber proof above.
