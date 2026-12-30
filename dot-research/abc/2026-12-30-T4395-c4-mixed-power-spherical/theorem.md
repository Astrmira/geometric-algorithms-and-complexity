# Sharp spherical weak piercing for independently unequal axes AND independently unequal powers

## Theorem

For fixed dimension d>=2, let a_i>0 and 1<=p_i<=infinity be arbitrary, not necessarily ordered in the same way. The actual unconditional convex body is

    K={x: sum_(i:p_i finite) |x_i/a_i|^(p_i)<=1,
          |x_i|<=a_i whenever p_i=infinity}.

The infinity-coordinate convention is the closed rectangular constraint (the Hausdorff limit as that exponent tends to infinity). Allow all rigid copies of this single shape. Define

    a*=max_i a_i,   s=min(1,a*),
    T=max({a_i/p_i:p_i finite} union {0}),  W=max(1,T),
    w_i=a_i/W^(1/p_i)  (1/p_i=0 for infinity),
    X=s / product_i min(s,w_i).

Then the minimum arbitrary weak points hitting every copy that intersects the unit sphere S^(d-1) is exactly

    Theta_d(X).

The constants depend only on d, uniformly over axes and all independent exponents including mixed infinity coordinates. The order holds for strict-intersection and strict-hitting conventions as well. For any n-label sphere stock size and integer k, R=n/k, the worst weak heavy-range net has lower Omega_d(min(R,X)) and upper O_d(X). The lower uses a finite family of actual mutually disjoint bodies with strict circle/sphere contact. No matching O(R) high-dimensional upper is claimed here.

The effective contact scale T need not originate on the physically longest axis. For example lengths (100,20,tiny,tiny) and powers (128,1,16,1) have T=20 from the second axis, not 100/128. The thin contact widths must be ordered by w_i, not merely by a_i. This generalizes the previous common-p unequal-axis theorem: if all p_i=p then T=a*/p and W^(1/p) is uniformly comparable to max(1,a*)^(1/p), so it recovers its product order. With d=2 it agrees with the preceding independent-power planar single-shape law.

## 1. Erosion via ONE coordinate's power budget

Use r_i=c_d min(s,w_i) with c_d=1/(1000 d²) (or smaller). Every point x of the body is within Euclidean distance s/20 of the center of an actual inscribed orthogonal box of these prescribed half-widths, aligned with its original body axes.

For finite-exponent coordinates let f_i=|x_i/a_i|^(p_i), and

    e = sum_(i:p_i finite) (r_i/a_i)^(p_i).
    e<=d c_d/W,  T e <= d c_d s.

The first inequality uses r_i/a_i<=c_d W^(-1/p_i), p_i>=1. For the second, T/W<=1 if s=1; if s<1, T<=a*=s and W=1.

If sum f_i<=1-e, leave the coordinates unchanged initially. Otherwise some finite coordinate j has f_j >= (1-e)/d >=1/(2d). In this case reduce only this coordinate's contribution to f_j-e, keeping its sign and every other coordinate unchanged. This is positive since e<=1/(4d). Its actual magnitude changes by

    |x_j| [1-(1-e/f_j)^(1/p_j)]
        <= (2 a_j/p_j) (e/f_j)
        <= 4d (a_j/p_j)e <= 4d T e,

using 1-(1-u)^(1/p)<=2u/p when 0<=u<=1/2. Thus the resulting intermediate vector y has finite-coordinate score <=1-e. If there are no finite coordinates no such recession is necessary and e=0.

Now crop each magnitude down by r_i, flooring at zero: z_i=sgn(y_i) max(|y_i|-r_i,0). For the full axis-aligned box centered at z with widths r_i, the largest absolute value in each finite coordinate is max(|y_i|,r_i). Its maximum finite score is at most sum f_i(y)+e<=1. Each box-coordinate maximum is <=a_i because both |y_i| and r_i are <=a_i. This is a genuine closed box inside K. Total distance is

    ||z-x|| <=4d T e + sqrt(d)c_d s < s/20.

The same formula encompasses mixed box axes, unlike a global common-power shrink. Inside the box lies the actual Euclidean ellipsoid with half-axes r_i/2 and the same body frame; each point of this smaller ellipsoid is strictly interior to K, because it is strictly within every box coordinate.

At least one r_i equals c_d s. If W=1 use the largest physical axis. If W>1 choose a finite index j attaining T=W; then a_j=p_j W and w_j=p_j W^(1-1/p_j)>=1=s. These facts also identify the correct lower-bound anchor.

## 2. Universal fixed-axis grid on a sphere tube

Here is the independently reusable prescribed-axis stabbing lemma used earlier. In an m-dimensional world-coordinate subspace, an actual affine ellipse is written

    c + sum_(i=1..m) ell_i v_i z_i, sum z_i²<=1,

with ell_1>=...>=ell_m>0, ell_i<=s, bounded center coordinates O(s), the frame's smallest singular value >=1 and largest <=K for a predetermined dimension-step constant K. There exists a single universal strict piercing set of size O_(m,K)(product_i(s/ell_i)) for all such frames and centers in a fixed bounded cube; constants can also depend on the center bound.

Proof is induction on m. For m=1 a grid of spacing ell_1/8 pierces each interval. Otherwise draw world-coordinate hyperplanes of spacing ell_1/(8m) in each of the m free directions. The central segment c+t v_1, |t|<=ell_1/4, crosses an interior plane with coordinate j for which |v_1[j]|>=||v_1||/sqrt(m). Write c' for the crossing and t0 for its parameter. Project other axes along v_1 into that plane,

    v'_i=v_i-v_1 v_i[j]/v_1[j], i>=2.

The new frame's smallest singular value is at least 1: apply original frame to the full coefficient vector with first coefficient adjusted, which has norm at least the norm of the remaining coefficients. Its largest singular value is at most K(1+m K) by the triangle inequality. The section contains the genuine affine ellipsoid centered at c' with columns v'_i and reduced axes ell'_i=delta ell_i with delta=1/(8m K): longitudinal correction has magnitude <=ell_1/8, so original normalized first coefficient is strictly <3/8 and remaining squared norm <=delta². This is strict membership. Center bounds enlarge by at most a dimension-step fixed multiple of s.

Place the inductive universal set on every one of the O_(m,K)(s/ell_1) possible bounded-coordinate hyperplanes, with fixed new frame/center bounds. Each contributes O_(m,K)(product_(i>=2)(s/ell_i)) points; their product is the claimed cardinal. Although the successful coordinate plane depends on the actual target, the constructed union of grids does not. This proves the lemma.

For s<1 partition world space into cubes of side s meeting the sphere, of which there are O_d(s^(-(d-1))) by the volume of the distance-O(s) tube. In an enlarged cube around each, use the lemma with the known half-axes r_i/2 sorted in decreasing order (not necessarily the original physical order). Every body meeting that cube on the sphere has, by section 1, an eroded ellipse center in that enlarged cube. The same argument applies at s=1 (one bounded cube suffices). Multiplying the counts proves the pure upper

    O_d(s^(-(d-1)) product_i(s/r_i))
       = O_d(s / product_i min(s,w_i)) = O_d(X).

This construction strictly pierces even a body only tangent to the sphere.

## 3. Sharp lower: correct effective anchor and thin-coordinate chart

Choose anchor j attaining T if T>1; otherwise choose the physically longest axis. Relabel this anchor 1 for the purpose of the construction. For each unit direction u place the center at (1+a_1-epsilon)u, with that anchor radial and fixed 0<epsilon<min(a_1/2,1/4). Choose orthonormal transverse frame vectors v_i as specified below. The direction u is strictly inside its actual copy.

If x lies in this body, let L=x dot u =1-epsilon+t >0, t in [0,2a_1]. For finite transverse i and finite anchor,

    |x dot v_i|
        <= a_i [1-|1-t/a_1|^(p_1)]^(1/p_i)
        <= a_i min(1,p_1 t/a_1)^(1/p_i).
 
The second inequality is Bernoulli for t<=a_1 and trivial otherwise. If W>1 our anchor is finite and a_1/p_1=W, so dividing by L>=3/4+t and using t^(1/p_i)/(3/4+t)<=4/3 yields |x dot v_i|<=3 w_i L. Infinite transverse coordinates satisfy it because |x dot v_i|<=a_i=w_i. If W=1 the same inequality follows for every coordinate merely from |x dot v_i|<=a_i, even when anchor exponent is infinity. Hence in all cases

    |x dot v_i| <= 3 w_i L, i>=2.                                (C)

Ignore axes with w_i>1/(100d); omitting these factors in a product of max(1,1/w_i) costs only a dimension constant. Let I denote the thin indices (w_i<=1/(100d)) in order from thick to thin, i.e. nonincreasing w_i, regardless of physical axes. For direction parameters |y_i|<=1/(10d) on I set

    u(y)=(e_1+sum_(i in I)y_i e_i)/sqrt(1+sum_i y_i²),
    f_i=e_i-y_i e_1.

Perform Gram-Schmidt on the f_i in **reverse** I order, thinnest effective width first, yielding unit v_i. Each f_i belongs to the span of its own and previously normalized thinner directions. All nonthin v_i are the corresponding world basis vectors outside this subspace. Together with u they form an orthonormal frame (sign-flip any axis if needed for proper rotation, harmless for unconditional shapes).

For a point of this actual radial body, its projection onto the e_1/thin subspace is L u plus a remainder of norm <=3 sqrt(d)(1/(100d)) L < L/4 by (C). Therefore x_1>=L/2>0, even if nonthin coordinates are arbitrarily large. Moreover

    |x_i-y_i x_1| = |x dot f_i|
        <= sum_(h no thicker than i) |f_i dot v_h| |x dot v_h|
        <= 6d w_i L
    |x_i/x_1-y_i| <= 12d w_i.

Choose a rectangular y-grid with coordinate spacing 30d w_i and as many points as fit in each coordinate interval (one point if width too large). The product cardinal is Omega_d(product_(i>=2) max(1,1/w_i)); at most one of these bodies can contain any x by the mutually disjoint closed projective coordinate boxes in at least one grid dimension. Thus they are genuinely pairwise disjoint compact bodies. Every body strictly intersects the sphere at its direction. This is a geometric packing, not an averaged parameter bound.

If s<1 then W=1, all w_i=a_i<=s, and anchor is longest a_1=s, so the product excluding anchor is s/product_i a_i=X. If s=1 and W=1, anchor has w_1>=1; if W>1 we already proved w_1>=1. Thus for s=1 the product equals product_i max(1,1/w_i)=X. The disjoint packing lower matches the pure upper in all cases. If I is empty one body suffices because the omitted product is bounded dimension-only.

## 4. Finite lower and scope

Take min(floor(R),number of bodies in that packing), which is Omega_d(min(R,X)). Their strict direction contacts allow k distinct actual sphere labels per body in disjoint small neighborhoods. Add leftover labels to reach n. Every selected body is a heavy range, and no weak point can hit two different selected bodies. This proves the finite lower, with rational labels available from density of the rational stereographic sphere chart. The same pure upper works for finite stocks; the additional strong circle-component upper gives the matching min(R,X) in dimension two (for mixed partial-infinity coordinates, the extra strip boundary conditions add only a fixed finite number of components). No analogous unrestricted O(R) result is asserted in higher dimensions.

## 5. Independent exact control

The replay constructs actual sphere contact and rational rigid copies in dimensions 2 through 6, including mixed fractional powers and box coordinates. Rather than global normalized shrinking it explicitly allocates the extra score budget to a single finite coordinate, using directed exact algebraic-power root brackets. It checks the eroded box, actual recursive plane grid point inside an inscribed ellipse, and independently verifies strict membership in the true mixed body. The Gram-semidefinite checks are exact. Separate rational projection controls choose **effective-width order independently of axis order**. Four actual thin-chart lower banks verify strict interior contacts and cross exclusions with certified square/root power bounds, including three cases where the radial anchor is not the longest axis and cases where the thin-axis order changes. These finite controls verify the geometry; uniform theorem and disjointness follow from (C) and the projective proof.
