# Arbitrary planar convex bodies: complete pure weak piercing law from the two long-axis cap-width functions

## Main theorem

Let K0 be any fixed compact convex body in R² with nonempty interior. No boundary smoothness, strict curvature, symmetry, finite number of sides, or algebraicity is required. Fix the coordinate scaling direction and take D=diag(a,b), a>=b>0, then allow arbitrary rigid rotations and translations of this one prescribed shape DK0.

Normalize the first-coordinate support interval of K0 to [0,L] by translation, L>0. For 0<=t<=L write its vertical cross-section as [l(t),u(t)] and its width as w(t)=u(t)-l(t). Define

      t_a = min(L/4, 1/a),
      g(a) = min( w(t_a), w(L-t_a) ) >0.

Then the minimum number of arbitrary plane weak points meeting every rigid copy of DK0 intersecting the unit circle is exactly of order

      Theta_K0( 1 + 1/(b g(a)) ).                                 (P)

Implicit constants depend only on the fixed K0 and chosen scaling coordinate, uniformly a>=b. The same holds if the intersecting bodies must contain an interior circle point and weak piercing requires interior membership. This is a **complete pure weak scale characterization** for arbitrary fixed planar convex bodies. It subsumes the earlier ellipse sqrt(a)/b, lp cap-power, smooth quadratic cap, and polygon end-face dichotomy, but also covers shapes with width profiles not comparable to any power.

Furthermore, for any n distinct circle labels and threshold 1<=k<=n, R=n/k, the worst full weak net has lower

      Omega_K0( min(R, 1+1/(b g(a))) ),

with upper from pure piercing O_K0(1+1/(b g(a))). Whenever the fixed planar shape has a uniform finite bound J on number of components of a circle intersection across the relevant rigid/scaled family (e.g. fixed polygons, ellipses and fixed degree algebraic boundaries), the circle interval net of size O_J(R) combines to give the matching minimum order. For an arbitrary possibly infinitely oscillatory convex body we do not assert such a component bound or an O(R) second upper.

## 1. End slicing facts without regularity

Convexity makes l convex and u concave on [0,L]. They are finite continuous including endpoints: convex l is lower semicontinuous by compactness of sections, and its chord inequality against the endpoint gives complementary one-sided upper bound; u analogously. Their difference w is nonnegative concave. It is positive throughout (0,L) because the body has interior (e.g. interpolate a positive-width interior slice toward both ends). Cross-section endpoints may have vertical segments or unique points; profiles can have infinite slope at endpoints.

Choose any support point q=(0,y0) on the left face, y0 in [l(0),u(0)]. For (t,y) in K0, the chord inequalities imply

      l(t) <= l(0)+C_K t,   u(t) >= u(0)-C_K t.

Hence

      |y-y0| <= w(t)+C_K t.                                       (1)

For t<=L/2, concavity gives w(t)>= (2t/L) w(L/2) >=c_K t, so

      |y-y0| <= C'_K w(t),     0<=t<=L/2.

This remains true at a width-positive support segment, since its own vertical span is w(0), or at a unique support tip with w(0)=0. On t>L/2 simply use bounded global height |y-y0|<=C_K. Mirror the construction at the right end by replacing t with L-t.

For a with 1/a<=L/4, put tau=1/a. Two further direct concavity bounds are important:
* if t>=tau, w(t)<= (t/tau) w(tau), from concavity along [0,t] and w(0)>=0;
* if t<=tau, w(t)<= ((L-t)/(L-tau)) w(tau)<= (4/3) w(tau), from concavity along [t,L] and w(L)>=0.

Therefore for t<=L/2,

      w(t)/(1+a t) <= C w(1/a),

and for t>L/2,

      C_K/(1+a t) <= C_K/a <= C'_K w(1/a),

using again w(1/a)>=c_K/a. We use exactly the analogous inequalities looking into the right support from its own end. These facts require neither curvature nor a finite slope.

## 2. Sharp lower by true outward support-inset direction family

For a large enough that tau=1/a, choose the support end whose inward cap width at depth tau equals g(a) (the smaller of the two). Orient it radially outward on the unit circle so its inward horizontal coordinate t becomes the radial depth direction. The transverse orientation can be chosen with proper rotation (when using the right support turn through pi and reverse both coordinates).

To ensure a genuinely **strict** sphere intersection regardless of local tangent cone, take fixed z0 in int K0 and q_in=(1-delta)q+delta z0 with 0<delta<=c_K/max(1,a), where q is the chosen support point. Translate the scaled rotated body so D q_in maps to the unit circle point u. This point is interior. Express all other x in that actual body in the radial/tangent frame at u, with t the normalized horizontal distance into the chosen end. Their radial projection is

      x·u = 1-O_K(a delta)+a t >=3/4+a t

after choosing c_K small. The transverse magnitude is <= b |y-y0|+C_K b delta, since the strict-inset translation only shifts from q by the latter bounded amount. Divide by x·u. By section 1, and delta<=C/a<=C_K g(a) (the cap lower bound at tau),

      |x·v|/(x·u) <= C_K b g(a).                                 (2)

As the radial direction u rotates around the unit circle, a fixed potential weak hitting point in the plane which belongs to such a body has positive radial projection and angle within arctan(C_K b g(a)) of u. Hence the set of directions it can hit is contained in an arc of length O_K(min(1,b g(a))). Covering all directions requires Omega_K(max(1,1/(b g(a)))), equivalent to the pure lower claimed.

This is actual support-inset membership, not an approximation by a wedge or strip. The same bound works when the support is not a single point, because (1) used any q within its face.

For a in any fixed bounded interval (including a<=1), t_a belongs to a fixed compact subinterval of (0,L/4] away from 0 and g(a) is bounded above and below by positive body-dependent constants. The same radial family has crude global transverse bound C_K b and radial projection>=3/4, giving Omega_K(1+1/b), equivalent to the displayed formula in this regime.

The finite heavy lower is also immediate, in a particularly strong form. Select up to c_K/(b g(a)) evenly separated radial directions, or just one direction when this number is small, with spacing greater than twice the angle bound in (2). Their actual strict-inset bodies are pairwise disjoint, since any point hitting two would lie within the stated angular distance of both directions. There are Omega_K(max(1,1/(b g(a)))) such disjoint bodies. Take min(floor(R), available count) of them. Put k distinct actual circle labels in each of their strict contact neighborhoods, adding remaining labels arbitrarily. Every such body is heavy, and a weak point hits at most one. This forces Omega_K(min(R,1+1/(b g(a)))) weak points. The clouds may be chosen rational along the circle because all contacts are strictly interior.

## 3. New upper erosion triangle for every arbitrary planar convex body

Now consider largish a, chosen above a fixed threshold A_K so that aL>=4 and 1/a<=L/4. Let p=(x,y) be any point of the actual unrotated scaled body DK0, where x in [0,aL]. Choose the horizontal extreme farthest from x (left or right), whose separation is at least aL/2. Pick any body point q on that far end. The chord p q lies in the body. Along this chord travel horizontally exactly 1 toward q, reaching p_c=(x',y_c). This is a **horizontal coordinate difference of one**, not arc length. Then x' is at distance at least 1 from both scaled horizontal extremes: the nearer extreme is moved away from, and the far end was at distance >=2. The chord's physical slope has magnitude

      |q_y-y|/|q_x-x| <= b H_K/(a L/2) <= C_K,

where H_K is the fixed normalized vertical diameter and b<=a. Consequently |y_c-y|<=C_K; no slope bound for the upper/lower profiles themselves is used.

The vertical slice at x' has physical length

      U(x')-L(x')=b w(x'/a)>=b min(w(1/a),w(L-1/a))=b g(a),

by concavity of w on the central interval. It contains p_c. Let r0=min(1,b g(a)). Choose a vertical subsegment of this slice of length r0 containing p_c (at an endpoint is allowed). Both its endpoints q1,q2 are within vertical distance <=r0 of y_c. Therefore the triangle T=conv{p,q1,q2} is wholly inside the actual K, with base length r0, horizontal altitude exactly 1, area r0/2, and every side length bounded by C'_K (all three points lie within constant distance of p). Its inradius is twice its area divided by its perimeter, hence at least c_K r0. Its incenter (or any equivalent interior centroid with smaller guaranteed ball) is within C'_K of p.

Thus for **every** p of this actual scaled body, including degenerate sharp tips or contact where side slopes diverge, there is a nearby actual Euclidean ball B_r(z) fully contained in the body with

      r=c_K min(1,b g(a)),   ||z-p|| <= C_K.                       (3)

The constants are uniform a,b; the triangle construction is the only ingredient. The erosion E_-r is convex. If a is further increased above a body-dependent threshold so that aL/2>C_K+2, then for an arbitrary contact p and its nearby erosion point z, one horizontal extreme body point is at distance at least aL/2 from z and has its own erosion substitute z' within C_K by (3). The eroded segment from z toward z' has length at least 1; truncate to length say 1/2. It stays inside the erosion, and within a fixed bounded disk of the original circle contact.

Take a universal horizontal/vertical line grid of fixed mesh 1/8 covering this bounded region (side/count constant depending on K0). Sample each line at spacing r (or less) in that region. Every such eroded segment crosses a grid line since its length exceeds a grid-square diameter, and its crossing has a sample within r/2. That sample lies strictly in the original rigid body; rotation did not affect ball erosion or segment length. The total cardinal is O_K(1/r)=O_K(1+1/(b g(a))). This proves the pure universal weak upper for all sufficiently large a.

For smaller a in a fixed bounded range, the body contains an interior Euclidean ball in normalized coordinates of some fixed radius rho>0. After scaling, this gives an inner oriented ellipse with axes rho a,rho b at a center within O_K(a) of any sphere contact. If a<=1 cover the unit circle by O(1/a) patches of radius O_K(a); in each use the previously established bounded-region prescribed-axis piercing lemma at scale a, cost O_K(a/b) per patch. This yields O_K(1/b). For 1<=a<=A_K one bounded region suffices; the same lemma gives O_K(1/b) (use a fixed enlarged comparison scale). Since g(a) is bounded between two body-dependent positive constants in the bounded-size regime, these are precisely the desired pure upper up to constants. This completes (P) including all axes and strict convention.

## 4. Consequences: arbitrary non-power cap laws, not just existing smooth/polygon classes

For example take any continuous concave nondecreasing w:[0,1]->[0,infinity) with w(0)=0 and w(t)>0 for t>0; let K0={(t,y):0<=t<=1, l(t)<=y<=l(t)+w(t)} with any affine drift l. This body has a unique left tip and right vertical support edge of positive length. For large a, g(a)=w(1/a), so the pure weak number is exactly Theta_K(1+1/[b w(1/a)]). Hence the following genuinely differing cap profiles determine the scaling:

* w(t) comparable to t (pointed polygonal cap): large factor a/b.
* w(t) comparable to sqrt(t) (elliptic/quadratic curved tip): sqrt(a)/b.
* w(t) comparable to t^(1/p) (higher or lower power contact): a^(1/p)/b.
* w with a positive endpoint width on both sides: no large-axis growth, 1/b.
* A genuine fixed infinitely edged convex profile with w(0)=0, w(2^-m)=1/m for all m>=2, linear interpolation between these rational knots and constant w=1/2 for t>=1/4. The successive slopes as t decreases are 2^(m+1)/(m(m+1)), nondecreasing for m>=2, so w is concave and continuous at 0. At t=1/a it is comparable to 1/log a, giving exact pure weak order 1+(log a)/b.
* Similarly w(2^-m)=1/m² for m>=4, constant after 1/16. The slope ratio as m increases is 2(2m+3)m²/[(m+2)²(2m+1)]>=1 for m>=4, so it is concave and gives pure weak order 1+(log a)²/b.

If one tip is flatter and the opposite tip sharper, **the smaller cap width governs**: e.g. min(the log profile,2(1-t)) remains concave and takes linear width at the right tip, so a/b, not log a/b, is the pure rate. These examples are actual fixed convex bodies, not an a-dependent selection of body for each aspect. Continuous concave width functions can supply far more gradual growth, demonstrating that a single exponent model is insufficient for general convex geometry.

## 5. Exact controls

The companion replay uses four fixed rational piecewise-affine profile functions (some with infinitely many rational breakpoints accumulating at a tip): sqrt-comparable profiles with w(4^-m)=2^-m, log and squared-log profiles above, and an asymmetric left-log/right-linear cap given by their minimum with 2(1-t). An affine vertical drift is added. At five horizontal scales up to a=2^40, exact rational profile queries yield the actual g(a); the log profile has g=1/40, the squared-log g=1/1600 there, whereas sqrt g=2^-20 and mixed right-linear g=2^(1-40).

For actual rational contact points of each scaled body, the replay explicitly constructs both the chord point at horizontal distance one and a subsegment on its true vertical slice, with base length r0. It uses each triangle's rational centroid and checks by exact squared cross products that a disk of radius chosen proportionally to r0 lies inside **all three triangle sides**. A second such true eroded point is constructed near the far horizontal extreme. Under exact rational rotations/translations to genuine circle contacts it selects a line-grid crossing of the truncated eroded segment, rounds to the actual sample, and verifies strict membership by the original infinite-profile body's rational vertical interval, not any approximating polygon. Separately, actual radial strict-inset body points are checked against the cap aperture inequality. The exact piecewise profiles are evaluated at their real infinite sequences of knots (only finite rational queries are needed). These are actual non-power geometric controls, not evidence for a power fit.
