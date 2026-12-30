# An asymmetric infinitely flat curvature extremum breaks the local colored triple exclusion

## Scope
This is an actual C-infinity strictly convex positive-curvature fixed body and a sequence of rigid congruent placements with arbitrarily short proper three-crossing clusters violating the colored front/back hypothesis of the finite-order theorem. It shows that its finite-order curvature hypothesis cannot simply be deleted from that **local geometric lemma**. It does not disprove linear nets or linear union complexity for this body, does not yield a superlinear hitting lower, and does not claim a uniform finite distinct-intersection bound for all placements of this body. The already established analytic/polynomially bounded linear theorems are untouched.

## 1. Construct a real convex body with an asymmetric flat curvature minimum
Choose a positive C-infinity pi-periodic curvature function k(phi), 1<=k<=2, agreeing on |phi|<=1/5 with
  k(phi)=1+F(phi) for phi>0,       F(phi)=exp(-1/phi^4),
  k(phi)=1+G(-phi) for phi<0,      G(t)=exp(-1/t²),
  k(0)=1.
The flat functions match all derivatives at zero. Smooth cutoff continuation between this local patch and the rest of a pi period gives such a positive function (for example extend the additive nonnegative local bumps by a smooth cutoff). The derivative bound |k'|<1 holds on the local patch: for G on 0<t<=1/5 use G'=2u^(3/2)e^-u, u=t^-2>=25, and e^u>=u³/6; for F use F'=4u^(5/4)e^-u, u=t^-4>=625 and the same bound. Curvature is strictly monotone downward on the negative-angle patch and upward on the positive-angle patch, but its derivative and all higher-order jets vanish at phi=0.

Put rho=1/k. Use outward normal n(phi)=(-sin phi,cos phi) and its unit tangent t(phi)=(-cos phi,-sin phi). Define the boundary
  p(phi)=p(0)+ integral_0^phi rho(s)t(s) ds.
It is a smooth closed curve because rho is pi-periodic and t(s+pi)=-t(s). For any given normal n(psi), derivative of n(psi) dot p(phi) equals rho(phi) sin(psi-phi), positive as phi approaches psi from the preceding half-circle and negative on the next half-circle. Thus the support maximum is uniquely at phi=psi. In particular the closed curve is a strictly convex regular boundary, with outward normal n(phi), arclength derivative rho and geometric curvature exactly k. Let K be its convex hull. This is a genuine smooth body, not a formal curvature jet. Its local increasing curvature interval (positive phi near zero) is the chosen color.

Near this upper graph the tangent slope f'(x)=tan phi and
  dx/dphi=-rho(phi) cos phi,   f''(x)=-k(phi)(1+f'(x)²)^(3/2).
This coordinate convention makes the normal angle strictly decrease with x.

## 2. Congruent placements with two prescribed intersections
Choose any Delta with 0<Delta<=1/100. Let A be K in its fixed pose. Denote by x1<x2<x3 the horizontal coordinates of its boundary points of outward normals 2Delta, (3/2)Delta, Delta/4 respectively. All are in the local patch. Along that patch |dx/dphi| is between 1/3 and 1, hence x2-x1<=Delta/2, x3-x1<2Delta.

Rotate K by Delta to obtain B0 and translate it so that its boundary point of original normal phi_ref-Delta, phi_ref=(7/4)Delta, coincides with A's point of normal phi_ref. Their global normals at that point coincide, so their upper graph values and slopes agree at the corresponding x_ref∈(x1,x2). Both graphs exist for global normal angles in [-1/10,1/10], because these relative angles remain in the original |phi|<=1/5 patch. At least a fixed x margin separates the whole short interval [x1,x3] from B0's chart endpoints: from phi_ref to either ±1/10 the x distance is at least (1/10-phi_ref)/3>0.027, while any target x is within 2Delta<=0.02 of x_ref. Small horizontal shifts of magnitude <=Delta/10 thus remain within the chart. Their slopes are bounded in magnitude by tan(1/10)<0.11.

We use the proved exact upper-graph curvature differential identity. For a translated version B having the same rotation Delta, with upper graph h_B, set g=f_A-h_B and p=f_A'. Then
  g''=A(x)g'+D(x),
  D(x)=(1+p²)^(3/2)[k(phi_A(x)-Delta)-k(phi_A(x))],
where the bounded coefficient A comes from the change of the H_Delta slope function between p and p-g'. On this chart |A|<=4: differentiating H_Delta(s)=(1+s²)^(3/2) k(arctan(s)-Delta), use |s|<=0.11, k<=2 and |k'|<=1. The positive prefactor in D is between 1 and 2. Integrating factors over any subinterval of [x1,x3] therefore lie between 1/2 and 2, because |A|<=4 and length <2Delta.

For x∈[x1,x2], phi_A∈[(3/2)Delta,2Delta], so both phi_A and phi_A-Delta are positive. F is strictly increasing there. Thus
  -2 exp(-1/(16Delta^4)) <= D(x)<0.
Write e0=exp(-1/(16Delta^4)). For the initial tangent-aligned B0, g0'(x_ref)=0. Integrating the first-order equation in g0' either way on [x1,x2] gives sup |g0'|<=2Delta e0. In particular the secant slopes of the two initial graphs across [x1,x2] differ by at most 2Delta e0.

Now horizontally translate B0 by s and let its corresponding secant slope be
  H(s)=(h_B0(x2-s)-h_B0(x1-s))/(x2-x1).
Its derivative equals (h_B0'(x1-s)-h_B0'(x2-s))/(x2-x1)>=1, by the upper graph strict curvature bound -h_B0''>=1 on the chart. Therefore the target A secant slope is exactly attained for some |s|<=4Delta e0 by the intermediate value theorem. This shift is <Delta/10, since e0<1/40 for the chosen Delta; graph domains verified above remain valid. Finally translate vertically so the graphs agree at x1. The matching secant makes them also agree at x2. This constructs an actual rigid congruent B with g(x1)=g(x2)=0. All normal conditions and the exact differential formula hold after both translations (only the graph B argument changes; D depends on A and the fixed Delta).

On [x1,x2], at every zero of g' we have g''=D<0 strictly. Hence each such zero is a strict downward sign crossing of g'; there can be at most one, and by Rolle there is one. In particular g'(x1)>0 and g'(x2)<0: an endpoint zero would force the single crossing there and one strict derivative sign on the interval, inconsistent with equal endpoint graph differences. Thus x1 and x2 are genuine simple graph crossings; g is positive immediately between them and negative immediately after x2. The integrating-factor estimate from the interior g' zero gives |g'(x2)|<=2Delta e0.

## 3. Strict existence of a third crossing on the positive-color side
For x∈[x2,x3], A's phi lies between Delta/4 and 3Delta/2, hence positive. Because k_B evaluated in D is always >=1 and F(phi_A)<=e0, the negative part satisfies D(x)>=-2e0 on this whole interval. In the subinterval J where phi_A∈[Delta/3,Delta/2], the B reference-normal angle phi_A-Delta is negative with magnitude between Delta/2 and 2Delta/3. Therefore
  k(phi_A-Delta)-k(phi_A) >= exp(-4/Delta²)-exp(-16/Delta^4)
                            >= (1/2) exp(-4/Delta²).
The same positive lower holds for D. The subinterval J has x-length at least Delta/18 (normal interval length Delta/6, dx/dphi magnitude >=1/3), and every t∈J lies at x-distance at least Delta/36 before x3 (normal gap >=Delta/12).

Let E(x,t)=exp(integral_t^x A(s)ds), between 1/2 and 2 on this interval. Since g(x2)=0, integrate twice the exact first-order formula for g':
  g(x3) = g'(x2) integral_x2^x3 E(x,x2) dx
          + integral_x2^x3 D(t) [integral_t^x3 E(x,t) dx] dt.
The first (negative) term is >=-8Delta² e0. The negative part of the second term is >=-16Delta² e0 (use interval length <2Delta, E<=2 and D>=-2e0). Its positive contribution from J alone is >=(Delta²/2592) exp(-4/Delta²). Thus
  g(x3) >= (Delta²/2592) exp(-4/Delta²)-24Delta² exp(-1/(16Delta^4)) > 0.
The final inequality is strict for all 0<Delta<=1/100: it suffices that exp(1/(16Delta^4)-4/Delta²)>24*2592=62208, while at Delta=1/100 the exponent is already 6,210,000 and grows as Delta decreases. (The scalar replay checks this and the earlier exponential/prefactor bounds with rational elementary inequalities; no underflowing approximate exp evaluation is used.)

Since g is negative immediately after x2 but positive at x3, there is a third sign-changing intersection in (x2,x3). We need not assume it is already transverse. Choose four ordered nearby x samples of signs negative (just before x1), positive (between x1,x2), negative (just after x2), positive (at x3 or slightly before it), retaining all strict sign values. A further arbitrarily small vertical translation of B corresponds to subtracting a tiny regular value from g. Such values exist by the elementary one-dimensional Sard theorem for C¹ functions on a compact graph interval (critical values have measure zero); alternatively choose any regular value outside the critical value set small enough to preserve the four signs. Thus one obtains three distinct proper transverse crossings in the indicated three disjoint intervals. The first two can be kept arbitrarily close to the original simple x1,x2 by restricting the sign neighborhoods, and the third remains within the positive normal range. All are actual intersections of the same fixed body under rigid placement.

## 4. Color violation and shrinking span
At x1,x2 the physical B normal differs from A's by at most |g'|<=2Delta e0 (normal angle is arctan of slope with derivative <=1). Its relative normal angle subtracts Delta. As A normal phi_A>=3Delta/2 there, both B relative angles remain strictly positive, by a margin >=Delta/2-2Delta e0>0. This remains true for close crossings after the final regular-value translation. All three A normals are positive, since they lie in the normal interval from at least Delta/4 to slightly above 2Delta, and B's first two x-ordered crossings are positive in its own frame. Enumerate the triple in the reverse x direction. The first two A intersections are in the positive curvature-monotonic interval, and the last two B intersections are in that same relative color interval. This is exactly the forbidden local front/back configuration in the preceding finite-order lemma. The A arclength span is O(Delta) because dp/dphi=rho t and rho<=1; hence arbitrarily short clusters occur as Delta→0.

This is a concrete reason the finite-order moment proof cannot automatically cover infinite-order asymmetric flat extrema. It is not a global net lower, nor a contradiction of any linear theorem proved under finite-order or polynomially bounded definable hypotheses.

## 5. Control
replay.py is an exact rational check of the explicit scalar bounds for Delta=1/100,1/200,1/500,1/1000, including the strict comparison between the positive and negative ODE integrals and local derivative/integrating-factor reserves. The actual real body, rigid pose and third-crossing existence follow analytically from the integrals and the strict secant root argument above, not from an approximate plotted crossing or a numerical membership test. No claim of rational coordinates for this exponential-flat body is made.
